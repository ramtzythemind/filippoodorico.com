"use client";

import { useEffect, useRef } from "react";

/**
 * Animated Earth horizon rising from the bottom of the viewport.
 * Uses the Apollo 17 Blue Marble (public domain) with a soft atmospheric rim.
 */
export function EarthHorizon() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.src = "/earth.jpg";

    let raf = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      t += 0.0025;

      ctx.clearRect(0, 0, w, h);

      // Deep space
      const space = ctx.createLinearGradient(0, 0, 0, h);
      space.addColorStop(0, "#020308");
      space.addColorStop(0.55, "#05060e");
      space.addColorStop(1, "#0a1020");
      ctx.fillStyle = space;
      ctx.fillRect(0, 0, w, h);

      // Subtle stars
      ctx.save();
      ctx.globalAlpha = 0.6;
      for (let i = 0; i < 80; i++) {
        const x = (Math.sin(i * 12.9898) * 0.5 + 0.5) * w;
        const y = (Math.cos(i * 78.233) * 0.5 + 0.5) * h * 0.7;
        const s = (Math.sin(t * 0.8 + i) * 0.5 + 0.5) * 1.4 + 0.4;
        ctx.fillStyle = i % 7 === 0 ? "rgba(255,214,168,0.7)" : "rgba(220,230,255,0.55)";
        ctx.beginPath();
        ctx.arc(x, y, s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      if (img.complete && img.naturalWidth) {
        // Earth slice from bottom, gently breathing
        const breathe = Math.sin(t * 0.6) * 12;
        const earthH = Math.min(h * 0.42, 420) + breathe;
        const earthY = h - earthH * 0.55;

        // Atmospheric glow
        const glow = ctx.createRadialGradient(w / 2, h + 40, 40, w / 2, h, earthH * 1.1);
        glow.addColorStop(0, "rgba(120,180,255,0.35)");
        glow.addColorStop(0.4, "rgba(80,140,220,0.12)");
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.fillRect(0, h - earthH * 1.2, w, earthH * 1.2);

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(w / 2, h + 80, w * 0.85, earthH * 0.9, 0, Math.PI, 0, true);
        ctx.clip();

        // Draw the Earth photo, slightly parallax-shifted
        const scale = Math.max(w / img.naturalWidth, (earthH * 1.6) / img.naturalHeight) * 1.05;
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        const dx = (w - dw) / 2 + Math.sin(t * 0.3) * 8;
        const dy = earthY - dh * 0.35;

        ctx.drawImage(img, dx, dy, dw, dh);
        ctx.restore();

        // Soft atmospheric rim
        const rim = ctx.createLinearGradient(0, h - earthH * 0.6, 0, h);
        rim.addColorStop(0, "rgba(140,200,255,0.0)");
        rim.addColorStop(0.5, "rgba(100,170,255,0.08)");
        rim.addColorStop(1, "rgba(40,80,140,0.25)");
        ctx.fillStyle = rim;
        ctx.fillRect(0, h - earthH, w, earthH);
      }

      raf = requestAnimationFrame(draw);
    };

    const onLoad = () => {
      resize();
      draw();
    };

    img.onload = onLoad;
    if (img.complete) onLoad();

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
      style={{ background: "#020308" }}
    />
  );
}
