"use client";

import { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import NET from "vanta/dist/vanta.net.min";
import { useTheme } from "@/context/theme-provider";

const VantaBackground = () => {
  const [vantaEffect, setVantaEffect] = useState<any>(null);
  const vantaRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (!vantaEffect) {
      setVantaEffect(
        NET({
          el: vantaRef.current,
          THREE: THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: theme === 'dark' ? 0x673ab7 : 0x3f51b5,
          backgroundColor: theme === 'dark' ? 0x1a1a2e : 0xf0f0f5,
          points: 10.0,
          maxDistance: 20.0,
          spacing: 15.0,
        })
      );
    }
    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect, theme]);

  useEffect(() => {
    if (vantaEffect) {
      vantaEffect.setOptions({
        color: theme === 'dark' ? 0x673ab7 : 0x3f51b5,
        backgroundColor: theme === 'dark' ? 0x0f0f1b : 0xf5f5fa,
      })
    }
  }, [theme, vantaEffect]);

  return <div ref={vantaRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

export default VantaBackground;
