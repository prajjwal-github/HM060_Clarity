"use client";

import { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import NET from "vanta/dist/vanta.net.min";
import { useTheme } from "@/context/theme-provider";

// Helper function to convert HSL string "H S% L%" to a hex number
const hslToHex = (hslString: string): number => {
  if (!hslString) return 0x000000;
  const [h, s, l] = hslString.split(" ").map(val => parseFloat(val));
  const sDecimal = s / 100;
  const lDecimal = l / 100;
  
  const c = (1 - Math.abs(2 * lDecimal - 1)) * sDecimal;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lDecimal - c / 2;
  
  let r = 0, g = 0, b = 0;
  
  if (0 <= h && h < 60) {
    r = c; g = x; b = 0;
  } else if (60 <= h && h < 120) {
    r = x; g = c; b = 0;
  } else if (120 <= h && h < 180) {
    r = 0; g = c; b = x;
  } else if (180 <= h && h < 240) {
    r = 0; g = x; b = c;
  } else if (240 <= h && h < 300) {
    r = x; g = 0; b = c;
  } else if (300 <= h && h < 360) {
    r = c; g = 0; b = x;
  }

  r = Math.round((r + m) * 255);
  g = Math.round((g + m) * 255);
  b = Math.round((b + m) * 255);

  return (r << 16) + (g << 8) + b;
};

const getThemeColors = () => {
    if (typeof window === 'undefined') {
        return {
            color: 0x673ab7, // Default dark primary
            backgroundColor: 0x0f0f1b, // Default dark background
        };
    }
    const computedStyle = getComputedStyle(document.documentElement);
    const primary = computedStyle.getPropertyValue('--primary').trim();
    const background = computedStyle.getPropertyValue('--background').trim();

    return {
        color: hslToHex(primary),
        backgroundColor: hslToHex(background),
    };
};

const VantaBackground = () => {
  const [vantaEffect, setVantaEffect] = useState<any>(null);
  const vantaRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const themeColors = getThemeColors();
    const effect = NET({
        el: vantaRef.current,
        THREE: THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        points: 10.0,
        maxDistance: 20.0,
        spacing: 15.0,
        ...themeColors,
      });
    setVantaEffect(effect);

    return () => {
      if (effect) effect.destroy();
    };
  }, []);

  useEffect(() => {
    if (vantaEffect) {
      const themeColors = getThemeColors();
      vantaEffect.setOptions(themeColors);
    }
  }, [theme, vantaEffect]);


  return <div ref={vantaRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

export default VantaBackground;
