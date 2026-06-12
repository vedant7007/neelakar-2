"use client";

import { useEffect, useRef } from "react";

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Skip on touch devices
    if ("ontouchstart" in window) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const points: { x: number; y: number; age: number }[] = [];
    const mouse = { x: w / 2, y: h / 2 };
    let animId: number;

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const handleMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      points.push({ x: e.clientX, y: e.clientY, age: 0 });
      if (points.length > 50) points.shift();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      if (points.length < 2) {
        animId = requestAnimationFrame(draw);
        return;
      }

      // Age all points
      for (let i = points.length - 1; i >= 0; i--) {
        points[i].age += 1;
        if (points[i].age > 40) {
          points.splice(i, 1);
        }
      }

      if (points.length < 2) {
        animId = requestAnimationFrame(draw);
        return;
      }

      // Draw smooth curve through points
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);

      for (let i = 1; i < points.length - 1; i++) {
        const xc = (points[i].x + points[i + 1].x) / 2;
        const yc = (points[i].y + points[i + 1].y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
      }

      // Last point
      const last = points[points.length - 1];
      const secondLast = points[points.length - 2];
      ctx.quadraticCurveTo(secondLast.x, secondLast.y, last.x, last.y);

      // Gradient stroke — fades from tip to tail
      const gradient = ctx.createLinearGradient(
        points[0].x, points[0].y,
        last.x, last.y
      );
      gradient.addColorStop(0, "rgba(62, 117, 135, 0)");
      gradient.addColorStop(0.5, "rgba(62, 117, 135, 0.15)");
      gradient.addColorStop(1, "rgba(62, 117, 135, 0.3)");

      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();

      animId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMove);
    animId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[9999] pointer-events-none"
      style={{ mixBlendMode: "multiply" }}
    />
  );
}
