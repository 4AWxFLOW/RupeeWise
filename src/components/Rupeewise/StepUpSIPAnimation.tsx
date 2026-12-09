
import { useEffect, useRef } from "react";

export default function StepUpSIPAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let time = 0;

    const particles = Array.from({ length: 65 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 2.5 + 0.5,
      speed: Math.random() * 0.35 + 0.08,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawCoin = (x: number, y: number, radius: number, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.shadowColor = "#34d399";
      ctx.shadowBlur = 18;

      const gradient = ctx.createRadialGradient(
        x - radius * 0.3,
        y - radius * 0.3,
        1,
        x,
        y,
        radius
      );

      gradient.addColorStop(0, "#bbf7d0");
      gradient.addColorStop(0.55, "#34d399");
      gradient.addColorStop(1, "#047857");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(209,250,229,0.8)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#064e3b";
      ctx.font = `bold ${radius * 0.95}px Arial`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("₹", x, y + 1);
      ctx.restore();
    };

    const draw = () => {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      const centerX = width * 0.78;
      const centerY = height * 0.55;
      const scale = Math.min(width / 1200, height / 800, 1);

      // Soft background glow
      const glow = ctx.createRadialGradient(
        centerX,
        centerY,
        10,
        centerX,
        centerY,
        380 * scale
      );
      glow.addColorStop(0, "rgba(16,185,129,0.12)");
      glow.addColorStop(1, "rgba(16,185,129,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Floating particles
      particles.forEach((p) => {
        const x = p.x * width + Math.sin(time + p.phase) * 14;
        const y = ((p.y * height - time * p.speed * 30) % height + height) % height;

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(110,231,183,0.55)";
        ctx.fill();
      });

      // Growing investment stacks
      const baseY = centerY + 135 * scale;
      const stackCount = 5;
      const stackWidth = 32 * scale;
      const gap = 22 * scale;

      for (let i = 0; i < stackCount; i++) {
        const x = centerX - 180 * scale + i * (stackWidth + gap);
        const coins = 2 + i * 2;
        const pulse = 0.85 + Math.sin(time * 1.5 + i) * 0.15;

        for (let j = 0; j < coins; j++) {
          const y = baseY - j * 12 * scale;
          ctx.save();
          ctx.globalAlpha = 0.42 + pulse * 0.35;
          ctx.fillStyle = "#10b981";
          ctx.shadowColor = "#34d399";
          ctx.shadowBlur = 9 * scale;
          ctx.beginPath();
          ctx.ellipse(x, y, stackWidth / 2, 6 * scale, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(167,243,208,0.75)";
          ctx.stroke();
          ctx.restore();
        }

        ctx.fillStyle = "rgba(167,243,208,0.65)";
        ctx.font = `${11 * scale}px Arial`;
        ctx.textAlign = "center";
        ctx.fillText(`Y${i + 1}`, x, baseY + 24 * scale);
      }

      // Rising compound growth curve
      const chartLeft = centerX - 220 * scale;
      const chartTop = centerY - 190 * scale;
      const chartWidth = 450 * scale;
      const chartHeight = 170 * scale;

      ctx.beginPath();
      ctx.moveTo(chartLeft, chartTop + chartHeight);

      for (let i = 0; i <= 100; i++) {
        const progress = i / 100;
        const x = chartLeft + progress * chartWidth;
        const y =
          chartTop +
          chartHeight -
          Math.pow(progress, 2.1) * chartHeight * 0.9;

        ctx.lineTo(x, y);
      }

      const gradient = ctx.createLinearGradient(
        chartLeft,
        chartTop,
        chartLeft,
        chartTop + chartHeight
      );
      gradient.addColorStop(0, "rgba(52,211,153,0.55)");
      gradient.addColorStop(1, "rgba(52,211,153,0)");

      ctx.lineTo(chartLeft + chartWidth, chartTop + chartHeight);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const progress = i / 100;
        const x = chartLeft + progress * chartWidth;
        const y =
          chartTop +
          chartHeight -
          Math.pow(progress, 2.1) * chartHeight * 0.9;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = "#34d399";
      ctx.lineWidth = 2.5;
      ctx.shadowColor = "#34d399";
      ctx.shadowBlur = 14;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Animated growth marker
      const markerProgress = (time * 0.12) % 1;
      const markerX = chartLeft + markerProgress * chartWidth;
      const markerY =
        chartTop +
        chartHeight -
        Math.pow(markerProgress, 2.1) * chartHeight * 0.9;

      drawCoin(markerX, markerY, 11 * scale, 0.95);

      // Orbiting rupee coins
      for (let i = 0; i < 6; i++) {
        const angle = time * 0.45 + (i * Math.PI * 2) / 6;
        const orbitX = centerX + Math.cos(angle) * 245 * scale;
        const orbitY = centerY + Math.sin(angle) * 175 * scale;

        drawCoin(
          orbitX,
          orbitY,
          (9 + (i % 3) * 2) * scale,
          0.55
        );
      }

      // Floating step-up labels
      ctx.textAlign = "center";
      ctx.font = `bold ${13 * scale}px Arial`;
      ctx.fillStyle = "rgba(167,243,208,0.8)";
      ctx.fillText("+10%", centerX + 205 * scale, centerY - 65 * scale);
      ctx.fillText("+20%", centerX + 205 * scale, centerY - 35 * scale);
      ctx.fillText("GROWING SIP", centerX, baseY + 55 * scale);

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
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/10" />
    </div>
  );
}
