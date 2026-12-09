
import { useEffect, useRef } from "react";

export default function LumpsumInvestmentAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const particles = Array.from({ length: 65 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      size: 1 + Math.random() * 2.5,
      speed: 0.15 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.2 + Math.random() * 0.5,
    }));

    const draw = () => {
      time += 0.012;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.48;
      const scale = Math.min(width / 700, height / 420, 1.15);
      const coinRadius = 65 * scale;

      // Ambient glow
      const glow = ctx.createRadialGradient(
        cx, cy, 5, cx, cy, 230 * scale
      );
      glow.addColorStop(0, "rgba(16,185,129,0.17)");
      glow.addColorStop(0.55, "rgba(16,185,129,0.06)");
      glow.addColorStop(1, "rgba(16,185,129,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Floating particles
      particles.forEach((p) => {
        const x = p.x * width + Math.sin(time * p.speed + p.phase) * 16;
        const y = ((p.y * height - time * 12 * p.speed) % height + height) % height;
        const alpha = p.alpha * (0.65 + Math.sin(time * 2 + p.phase) * 0.35);

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(110,231,183,${alpha})`;
        ctx.fill();
      });

      // Rising graph in the background
      ctx.save();
      ctx.beginPath();

      const graphPoints = 55;
      for (let i = 0; i <= graphPoints; i++) {
        const progress = i / graphPoints;
        const x = width * (0.12 + progress * 0.76);
        const curve = progress * progress;
        const wave = Math.sin(progress * 17 - time * 2) * 5;
        const y = height * 0.83 - curve * height * 0.42 + wave;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = "rgba(52,211,153,0.55)";
      ctx.lineWidth = 2 * scale;
      ctx.shadowColor = "#10b981";
      ctx.shadowBlur = 14;
      ctx.stroke();
      ctx.restore();

      // Graph glow underneath
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(width * 0.12, height * 0.83);

      for (let i = 0; i <= graphPoints; i++) {
        const p = i / graphPoints;
        const x = width * (0.12 + p * 0.76);
        const y = height * 0.83 - p * p * height * 0.42 +
          Math.sin(p * 17 - time * 2) * 5;
        ctx.lineTo(x, y);
      }

      ctx.lineTo(width * 0.88, height);
      ctx.lineTo(width * 0.12, height);
      ctx.closePath();

      const area = ctx.createLinearGradient(0, height * 0.4, 0, height);
      area.addColorStop(0, "rgba(16,185,129,0.14)");
      area.addColorStop(1, "rgba(16,185,129,0)");
      ctx.fillStyle = area;
      ctx.fill();
      ctx.restore();

      // Orbiting rings
      ctx.save();
      ctx.translate(cx, cy);

      [1.65, 1.95, 2.25].forEach((factor, index) => {
        ctx.save();
        ctx.rotate(time * (index % 2 === 0 ? 0.35 : -0.25));

        ctx.beginPath();
        ctx.ellipse(
          0, 0,
          coinRadius * factor,
          coinRadius * factor * 0.38,
          index * 0.55,
          0, Math.PI * 2
        );

        ctx.strokeStyle = `rgba(52,211,153,${0.3 - index * 0.06})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        const angle = time * (index % 2 === 0 ? 1 : -1) + index * 2;
        const px = Math.cos(angle) * coinRadius * factor;
        const py = Math.sin(angle) * coinRadius * factor * 0.38;

        ctx.beginPath();
        ctx.arc(px, py, 4 * scale, 0, Math.PI * 2);
        ctx.fillStyle = index === 1 ? "#fbbf24" : "#6ee7b7";
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 16;
        ctx.fill();

        ctx.restore();
      });

      ctx.restore();

      // Central glowing coin
      const pulse = 1 + Math.sin(time * 2.2) * 0.035;
      const radius = coinRadius * pulse;

      ctx.save();
      ctx.translate(cx, cy);

      ctx.shadowColor = "rgba(16,185,129,0.7)";
      ctx.shadowBlur = 45 * scale;

      const coinGradient = ctx.createRadialGradient(
        -radius * 0.35,
        -radius * 0.4,
        3,
        0, 0,
        radius * 1.4
      );

      coinGradient.addColorStop(0, "#fef3c7");
      coinGradient.addColorStop(0.28, "#fbbf24");
      coinGradient.addColorStop(0.7, "#d97706");
      coinGradient.addColorStop(1, "#92400e");

      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fillStyle = coinGradient;
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.lineWidth = 5 * scale;
      ctx.strokeStyle = "#fde68a";
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.83, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(120,53,15,0.45)";
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      ctx.fillStyle = "#78350f";
      ctx.font = `bold ${radius * 1.12}px Arial`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("₹", 0, 2 * scale);

      ctx.restore();

      // Growing coin stack at the bottom right
      const stackX = cx + 145 * scale;
      const stackBase = cy + 105 * scale;
      const stackCount = 4 + Math.floor((Math.sin(time * 0.8) + 1) * 3);

      for (let i = 0; i < stackCount; i++) {
        const y = stackBase - i * 10 * scale;

        ctx.beginPath();
        ctx.ellipse(
          stackX, y,
          23 * scale, 7 * scale,
          0, 0, Math.PI * 2
        );

        ctx.fillStyle = i % 2 === 0 ? "#d97706" : "#fbbf24";
        ctx.fill();

        ctx.strokeStyle = "rgba(255,243,199,0.7)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Floating rupee symbols
      ctx.save();
      ctx.font = `bold ${19 * scale}px Arial`;
      ctx.textAlign = "center";

      for (let i = 0; i < 5; i++) {
        const angle = time * 0.55 + (i * Math.PI * 2) / 5;
        const x = cx + Math.cos(angle) * 145 * scale;
        const y = cy + Math.sin(angle) * 85 * scale;

        ctx.globalAlpha = 0.45 + Math.sin(time + i) * 0.2;
        ctx.fillStyle = "#a7f3d0";
        ctx.fillText("₹", x, y);
      }

      ctx.restore();

      // Growth label
      ctx.save();
      ctx.textAlign = "center";
      ctx.font = `600 ${11 * scale}px Arial`;
      ctx.fillStyle = "rgba(167,243,208,0.8)";
      ctx.fillText("ONE INVESTMENT • LONG-TERM GROWTH", cx, height * 0.94);
      ctx.restore();

      animationId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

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
      <canvas
        ref={canvasRef}
        className="h-full w-full"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
    </div>
  );
}
