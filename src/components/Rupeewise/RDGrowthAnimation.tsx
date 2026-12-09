import { useEffect, useRef } from "react";

export default function RDGrowthAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let animationId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const coins = Array.from({ length: 32 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 5 + Math.random() * 9,
      speed: 0.15 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
    }));

    const drawCoin = (
      x: number,
      y: number,
      radius: number,
      rotation: number,
      alpha = 1
    ) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(rotation);

      const gradient = ctx.createLinearGradient(
        -radius,
        -radius,
        radius,
        radius
      );
      gradient.addColorStop(0, "#fff3b0");
      gradient.addColorStop(0.45, "#eabf45");
      gradient.addColorStop(1, "#9b6418");

      ctx.fillStyle = gradient;
      ctx.strokeStyle = "#ffe7a0";
      ctx.lineWidth = 1.5;

      ctx.beginPath();
      ctx.ellipse(0, 0, radius, radius * 0.75, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#71450c";
      ctx.font = `bold ${radius}px Arial`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("₹", 0, 1);
      ctx.restore();
    };

    const draw = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      const centerX = width * 0.5;
      const centerY = height * 0.49;
      const scale = Math.min(width, height) / 750;

      const glow = ctx.createRadialGradient(
        centerX, centerY, 10, centerX, centerY,
        Math.max(width, height) * 0.6
      );
      glow.addColorStop(0, "rgba(16,185,129,0.12)");
      glow.addColorStop(0.55, "rgba(16,185,129,0.035)");
      glow.addColorStop(1, "rgba(0,0,0,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.translate(centerX, centerY);

      const orbitRadius = Math.min(width, height) * 0.29;

      ctx.beginPath();
      ctx.arc(0, 0, orbitRadius, 0, Math.PI * 2);
      ctx.setLineDash([5, 12]);
      ctx.strokeStyle = "rgba(52,211,153,0.23)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);

      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const x = Math.cos(angle) * orbitRadius;
        const y = Math.sin(angle) * orbitRadius;
        const pulse = 0.5 + 0.5 * Math.sin(frame * 0.035 - i * 0.5);

        ctx.beginPath();
        ctx.arc(x, y, (3 + pulse * 3) * scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(52,211,153,${0.3 + pulse * 0.5})`;
        ctx.fill();
      }

      const centerGlow = ctx.createRadialGradient(
        0, 0, 5, 0, 0, 120 * scale
      );
      centerGlow.addColorStop(0, "rgba(16,185,129,0.3)");
      centerGlow.addColorStop(1, "rgba(16,185,129,0)");

      ctx.fillStyle = centerGlow;
      ctx.beginPath();
      ctx.arc(0, 0, 120 * scale, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 7; i++) {
        const y = 42 * scale - i * 13 * scale;

        ctx.beginPath();
        ctx.ellipse(0, y, 88 * scale, 15 * scale, 0, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? "#b77c1f" : "#e6b844";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,229,155,0.7)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      drawCoin(0, -43 * scale, 27 * scale, Math.sin(frame * 0.018) * 0.12);

      ctx.fillStyle = "#d1fae5";
      ctx.font = `600 ${13 * scale}px Arial`;
      ctx.textAlign = "center";
      ctx.fillText("MONTHLY SAVINGS", 0, 91 * scale);
      ctx.restore();

      for (let i = 0; i < 8; i++) {
        const progress = (frame * 0.004 + i / 8) % 1;
        const x = width * 0.12 + (centerX - width * 0.12) * progress;
        const y =
          centerY + 150 * scale -
          102 * scale * progress -
          Math.sin(progress * Math.PI) * 90 * scale;

        drawCoin(x, y, 10 * scale, frame * 0.025 + i, 0.2 + progress * 0.8);
      }

      const graphX = width * 0.12;
      const graphY = height * 0.76;
      const graphWidth = width * 0.76;
      const graphHeight = height * 0.18;

      ctx.beginPath();

      for (let i = 0; i <= 100; i++) {
        const t = i / 100;
        const x = graphX + t * graphWidth;
        const y =
          graphY -
          Math.pow(t, 1.8) * graphHeight -
          Math.sin(t * Math.PI * 5 + frame * 0.025) * 5 * scale * t;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.lineWidth = 3 * scale;
      ctx.strokeStyle = "#34d399";
      ctx.shadowBlur = 18;
      ctx.shadowColor = "#10b981";
      ctx.stroke();
      ctx.shadowBlur = 0;

      const endpointX = graphX + graphWidth;
      const endpointY = graphY - graphHeight;

      ctx.beginPath();
      ctx.arc(
        endpointX, endpointY,
        (5 + Math.sin(frame * 0.08) * 2) * scale,
        0, Math.PI * 2
      );
      ctx.fillStyle = "#a7f3d0";
      ctx.fill();

      coins.forEach((coin, i) => {
        const x = coin.x * width +
          Math.sin(frame * 0.009 + coin.phase) * 18 * scale;
        const y =
          ((coin.y * height - frame * coin.speed) % height + height) %
          height;

        drawCoin(
          x, y, coin.size * scale,
          Math.sin(frame * 0.012 + i) * 0.15,
          0.12 + 0.2 * (0.5 + 0.5 * Math.sin(frame * 0.02 + i))
        );
      });

      const labels = ["MONTH 01", "MONTH 06", "MONTH 12", "SAVING GROWS"];

      labels.forEach((label, i) => {
        const x = width * (0.12 + i * 0.23);
        const y = height * 0.15 + Math.sin(frame * 0.025 + i) * 7;

        ctx.fillStyle = "rgba(167,243,208,0.55)";
        ctx.font = `${Math.max(9, 11 * scale)}px Arial`;
        ctx.textAlign = "center";
        ctx.fillText(label, x, y);
      });

      animationId = requestAnimationFrame(draw);
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="h-full w-full opacity-75" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/25" />
    </div>
  );
}
