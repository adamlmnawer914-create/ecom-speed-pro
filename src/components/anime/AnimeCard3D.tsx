"use client";

import React, { useState } from "react";

interface AnimeCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export default function AnimeCard3D({
  children,
  className = "",
  maxTilt = 7,
}: AnimeCard3DProps) {
  const [style, setStyle] = useState<React.CSSProperties>({
    transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)",
    transition: "transform 0.35s ease-out",
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: `perspective(1000px) rotateX(${(-y * maxTilt).toFixed(2)}deg) rotateY(${(x * maxTilt).toFixed(2)}deg) translateZ(6px)`,
      transition: "transform 0.1s ease-out",
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)",
      transition: "transform 0.35s ease-out",
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={className}
    >
      {children}
    </div>
  );
}

export function triggerAnimeBurst(e: React.MouseEvent, color = "#10b981") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("anime:burst", {
      detail: { x: e.clientX, y: e.clientY, color },
    })
  );
}
