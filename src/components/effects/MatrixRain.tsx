"use client";
import { useEffect, useRef, useCallback } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const CHARS =
  "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ";

function randomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)];
}

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const prefersReduced = useReducedMotion();

  const draw = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      columns: number[],
      width: number,
      height: number,
      fontSize: number
    ) => {
      // Very subtle fade — creates long trails
      ctx.fillStyle = "rgba(10, 15, 13, 0.08)";
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < columns.length; i++) {
        const char = randomChar();
        const x = i * fontSize;
        const y = columns[i] * fontSize;

        // Lead character is brighter
        const brightness = Math.random();
        if (brightness > 0.95) {
          ctx.fillStyle = "rgba(174, 246, 199, 0.6)";
          ctx.shadowColor = "rgba(174, 246, 199, 0.4)";
          ctx.shadowBlur = 8;
        } else if (brightness > 0.8) {
          ctx.fillStyle = "rgba(91, 130, 102, 0.4)";
          ctx.shadowBlur = 0;
        } else {
          ctx.fillStyle = "rgba(41, 73, 54, 0.3)";
          ctx.shadowBlur = 0;
        }

        ctx.font = `${fontSize}px monospace`;
        ctx.fillText(char, x, y);

        if (y > height && Math.random() > 0.98) {
          columns[i] = 0;
        }
        columns[i] += 0.5;
      }
      ctx.shadowBlur = 0;
    },
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();

    const fontSize = isMobile ? 14 : 16;
    const colCount = Math.ceil(window.innerWidth / fontSize);
    const columns = Array.from({ length: colCount }, () =>
      Math.floor(Math.random() * (window.innerHeight / fontSize))
    );

    if (prefersReduced) {
      ctx.fillStyle = "rgba(10, 15, 13, 1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      draw(ctx, columns, canvas.width, canvas.height, fontSize);
      return;
    }

    const targetFps = isMobile ? 12 : 20;
    const interval = 1000 / targetFps;
    let lastTime = 0;
    let visible = true;

    function onVisibility() {
      visible = !document.hidden;
    }
    document.addEventListener("visibilitychange", onVisibility);

    function animate(time: number) {
      animFrameRef.current = requestAnimationFrame(animate);
      if (!visible) return;
      if (time - lastTime < interval) return;
      lastTime = time;
      draw(ctx!, columns, window.innerWidth, window.innerHeight, fontSize);
    }
    animFrameRef.current = requestAnimationFrame(animate);

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [prefersReduced, draw]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0"
      style={{ opacity: 0.4 }}
      aria-hidden="true"
    />
  );
}
