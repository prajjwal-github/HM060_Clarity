"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import type { IOptions, RecursivePartial, Container } from "@tsparticles/engine";
import { loadFull } from "tsparticles"; 
import { useTheme } from "@/context/theme-provider";

interface ParticlesBackgroundProps {
  id?: string;
  preset?: 'default' | 'calm' | 'celebrate';
}

const ParticlesBackground = ({ id = "tsparticles", preset = 'default' }: ParticlesBackgroundProps) => {
  const [init, setInit] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadFull(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesLoaded = useCallback(async (container?: Container) => {
    // Container is loaded
  }, []);

  const options: RecursivePartial<IOptions> = useMemo(() => {
    if (typeof window === 'undefined') {
        return {};
    }
    const computedStyle = getComputedStyle(document.documentElement);
    const primaryHsl = computedStyle.getPropertyValue('--primary').trim();

    const baseOptions: RecursivePartial<IOptions> = {
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        interactivity: {
            events: { onHover: { enable: true, mode: "repulse" } },
            modes: { repulse: { distance: 50, duration: 0.4 } },
        },
        particles: {
            color: { value: `hsl(${primaryHsl} / 0.2)` },
            links: {
                color: `hsl(${primaryHsl} / 0.2)`,
                distance: 150,
                enable: true,
                opacity: 0.5,
                width: 1,
            },
            move: {
                direction: "none",
                enable: true,
                outModes: { default: "bounce" },
                random: false,
                speed: 0.5,
                straight: false,
            },
            number: { density: { enable: true }, value: 80 },
            opacity: { value: 0.5 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 3 } },
        },
        detectRetina: true,
    };

    switch (preset) {
        case 'calm':
            return {
                ...baseOptions,
                particles: {
                    ...baseOptions.particles,
                    number: { value: 40 },
                    move: {
                        direction: "top",
                        enable: true,
                        speed: 0.3,
                        straight: true,
                        outModes: { default: "out" },
                    },
                    links: { enable: false },
                }
            };
        case 'celebrate':
             return {
                ...baseOptions,
                particles: {
                    ...baseOptions.particles,
                    number: { value: 50 },
                    move: {
                        direction: "top",
                        enable: true,
                        speed: {min: 0.5, max: 1.5},
                        straight: false,
                        random: true,
                        outModes: { top: "destroy", default: "out" },
                    },
                    size: { value: { min: 2, max: 5 } },
                    opacity: { value: {min: 0.3, max: 0.8} },
                    links: { enable: false },
                }
            };
        case 'default':
        default:
            return baseOptions;
    }
  }, [preset, theme]);

  if (init) {
    return (
      <Particles
        id={`${id}-${preset}`}
        key={`${theme}-${preset}`} // Force re-mount on theme/preset change
        options={options}
        className="fixed top-0 left-0 w-full h-full -z-10"
        loaded={particlesLoaded}
      />
    );
  }

  return null;
};

export default ParticlesBackground;
