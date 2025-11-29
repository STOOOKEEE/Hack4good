"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function AnimatedLogo({ size = 28, color = "#fff" }) {
  const pathRef1 = useRef(null);
  const pathRef2 = useRef(null);
  const pathRef3 = useRef(null);

  useEffect(() => {
    const paths = [pathRef1.current, pathRef2.current, pathRef3.current];
    
    // Infinite rotation animation
    gsap.to(paths, {
      rotation: 360,
      duration: 8,
      ease: "none",
      repeat: -1,
      transformOrigin: "center center",
      stagger: {
        each: 0.15,
        repeat: -1,
      },
    });

    // Subtle scale pulse
    gsap.to(paths, {
      scale: 1.05,
      duration: 2,
      ease: "power1.inOut",
      repeat: -1,
      yoyo: true,
      stagger: {
        each: 0.3,
      },
    });

    return () => {
      gsap.killTweensOf(paths);
    };
  }, []);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer ring */}
      <circle
        ref={pathRef1}
        cx="50"
        cy="50"
        r="45"
        stroke={color}
        strokeWidth="2"
        fill="none"
        strokeDasharray="20 10"
        opacity="0.6"
      />
      
      {/* Middle ring */}
      <circle
        ref={pathRef2}
        cx="50"
        cy="50"
        r="32"
        stroke={color}
        strokeWidth="2.5"
        fill="none"
        strokeDasharray="15 8"
        opacity="0.8"
      />
      
      {/* Inner X shape */}
      <g ref={pathRef3}>
        <path
          d="M35 35L65 65M65 35L35 65"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
      
      {/* Center dot */}
      <circle cx="50" cy="50" r="4" fill={color} />
    </svg>
  );
}

export default AnimatedLogo;
