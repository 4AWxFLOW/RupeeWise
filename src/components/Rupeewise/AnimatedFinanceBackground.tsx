
import { useEffect, useRef } from "react";

export default function AnimatedFinanceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let offset = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Dark green ambient glow
      const glow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        10,
        width * 0.5,
        height * 0.45,
        width * 0.8
      );

      glow.addColorStop(0, "rgba(0, 180, 90, 0.13)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Moving chart grid
      ctx.strokeStyle = "rgba(0, 255, 140, 0.09)";
      ctx.lineWidth = 1;

      const gridSize = 65;

      for (let x = -gridSize; x < width + gridSize; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x + (offset % gridSize), 0);
        ctx.lineTo(x + (offset % gridSize), height);
        ctx.stroke();
      }

      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Animated candlestick bars
      const candleCount = Math.ceil(width / 28);

      for (let i = 0; i < candleCount; i++) {
        const x = i * 28 - (offset % 28);
        const wave = Math.sin(i * 0.55 + offset * 0.008);
        const center = height * 0.52 + wave * height * 0.12;
        const candleHeight = 12 + Math.abs(Math.sin(i * 1.7)) * 38;
        const rising = Math.sin(i * 2.1 + offset * 0.012) > 0;

        ctx.strokeStyle = rising
          ? "rgba(0, 255, 140, 0.45)"
          : "rgba(255, 90, 90, 0.25)";

        ctx.fillStyle = rising
          ? "rgba(0, 255, 140, 0.22)"
          : "rgba(255, 90, 90, 0.13)";

        ctx.beginPath();
        ctx.moveTo(x, center - candleHeight);
        ctx.lineTo(x, center + candleHeight);
        ctx.stroke();

        ctx.fillRect(
          x - 4,
          rising ? center - candleHeight : center,
          8,
          candleHeight
        );
      }

      // Animated rising financial graph
      ctx.beginPath();

      for (let x = 0; x <= width; x += 4) {
        const progress = x / width;
        const y =
          height * 0.57 -
          progress * height * 0.19 +
          Math.sin(x * 0.009 + offset * 0.025) * 35 +
          Math.sin(x * 0.021 + offset * 0.018) * 13;

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = "#00ff91";
      ctx.lineWidth = 2.5;
      ctx.shadowColor = "#00ff91";
      ctx.shadowBlur = 18;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Glowing moving point
      const pointX = (offset * 2.2) % width;
      const pointY =
        height * 0.57 -
        (pointX / width) * height * 0.19 +
        Math.sin(pointX * 0.009 + offset * 0.025) * 35 +
        Math.sin(pointX * 0.021 + offset * 0.018) * 13;

      ctx.beginPath();
      ctx.arc(pointX, pointY, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = "#00ff91";
      ctx.shadowBlur = 22;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Floating digital particles
      for (let i = 0; i < 45; i++) {
        const x = (i * 137 + offset * (0.25 + (i % 3) * 0.12)) % width;
        const y =
          (i * 83 + Math.sin(offset * 0.015 + i) * 25) % height;

        ctx.beginPath();
        ctx.arc(x, y, 1.3, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 255, 145, 0.5)";
        ctx.fill();
      }

      offset += 1;
      animationFrame = requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/20 via-transparent to-green-950/20" />
      <canvas ref={canvasRef} className="absolute inset-0 opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
    </div>
  );
}
