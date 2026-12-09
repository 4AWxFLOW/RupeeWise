
import { useEffect, useRef } from "react";

export default function SipInvestmentAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft emerald atmosphere
      const glow = ctx.createRadialGradient(
        width * 0.78, height * 0.22, 10,
        width * 0.78, height * 0.22, Math.max(width, height) * 0.65
      );
      glow.addColorStop(0, "rgba(16,185,129,0.15)");
      glow.addColorStop(0.5, "rgba(16,185,129,0.035)");
      glow.addColorStop(1, "rgba(16,185,129,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Investment orbit
      const cx = width * 0.82;
      const cy = height * 0.25;
      const radius = Math.min(width * 0.18, 190);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.25);

      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.ellipse(0, 0, radius + i * 28, (radius + i * 28) * 0.42, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(52,211,153,${0.12 - i * 0.025})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Orbiting rupee coins
      for (let i = 0; i < 7; i++) {
        const angle = frame * 0.008 + (i * Math.PI * 2) / 7;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius * 0.42;

        ctx.beginPath();
        ctx.arc(x, y, 13, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(16,185,129,0.18)";
        ctx.fill();
        ctx.strokeStyle = "rgba(110,231,183,0.75)";
        ctx.lineWidth = 1.3;
        ctx.stroke();

        ctx.fillStyle = "#a7f3d0";
        ctx.font = "bold 12px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("₹", x, y);
      }
      ctx.restore();

      // Growing coin stack
      const stackX = width * 0.88;
      const stackY = height * 0.61;
      const coinCount = 2 + Math.floor((Math.sin(frame * 0.025) + 1) * 2.5);

      for (let i = 0; i < coinCount; i++) {
        const y = stackY - i * 12;

        ctx.beginPath();
        ctx.ellipse(stackX, y, 25, 8, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(245,190,75,0.18)";
        ctx.fill();
        ctx.strokeStyle = "rgba(251,191,36,0.65)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(stackX, y - 3, 25, 8, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(253,230,138,0.75)";
        ctx.stroke();

        ctx.fillStyle = "rgba(253,230,138,0.8)";
        ctx.font = "bold 10px Arial";
        ctx.textAlign = "center";
        ctx.fillText("₹", stackX, y - 3);
      }

      // Compounding growth curve
      const chartX = width * 0.53;
      const chartY = height * 0.48;
      const chartW = width * 0.4;
      const chartH = Math.min(height * 0.2, 170);

      ctx.beginPath();
      ctx.moveTo(chartX, chartY + chartH);

      for (let i = 0; i <= 100; i++) {
        const t = i / 100;
        const x = chartX + t * chartW;
        const y =
          chartY + chartH -
          Math.pow(t, 1.85) * chartH +
          Math.sin(t * 18 + frame * 0.018) * 3;

        ctx.lineTo(x, y);
      }

      ctx.strokeStyle = "rgba(52,211,153,0.65)";
      ctx.lineWidth = 2.5;
      ctx.shadowColor = "#10b981";
      ctx.shadowBlur = 15;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Floating particles
      for (let i = 0; i < 55; i++) {
        const x = (i * 137 + frame * (0.18 + (i % 4) * 0.08)) % width;
        const y = (i * 79 + Math.sin(frame * 0.012 + i) * 20) % height;

        ctx.beginPath();
        ctx.arc(x, y, 1 + (i % 3) * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(110,231,183,0.5)";
        ctx.fill();
      }

      frame++;
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/10" />
    </div>
  );
}
