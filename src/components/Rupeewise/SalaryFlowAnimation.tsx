import { useEffect, useRef } from "react";

export default function SalaryFlowAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let frame = 0;

    const particles = Array.from({ length: 85 }, () => ({
      x: Math.random(),
      y: Math.random(),
      speed: 0.15 + Math.random() * 0.5,
      size: 1 + Math.random() * 2.5,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      frame += 0.012;
      ctx.clearRect(0, 0, width, height);

      const glow = ctx.createRadialGradient(
        width * 0.5, height * 0.43, 10,
        width * 0.5, height * 0.43, Math.max(width, height) * 0.7
      );
      glow.addColorStop(0, "rgba(124,58,237,0.13)");
      glow.addColorStop(0.5, "rgba(34,211,238,0.045)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Moving particles
      particles.forEach((p) => {
        p.y -= p.speed * 0.00045;
        if (p.y < -0.03) p.y = 1.03;

        const x = p.x * width + Math.sin(frame + p.phase) * 18;
        const y = p.y * height;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(103,232,249,${0.2 + Math.sin(frame * 2 + p.phase) * 0.16})`;
        ctx.fill();
      });

      const centerX = width * 0.5;
      const centerY = height * 0.43;
      const scale = Math.min(width / 900, height / 650, 1.2);

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.scale(scale, scale);

      // Orbit rings
      [155, 205, 255].forEach((radius, index) => {
        ctx.beginPath();
        ctx.ellipse(0, 0, radius, radius * 0.43, -0.16, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${index === 1 ? "34,211,238" : "167,139,250"},${0.13 + Math.sin(frame * 2 + index) * 0.05})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });

      // Main salary slip
      const pulse = 1 + Math.sin(frame * 2) * 0.025;
      ctx.save();
      ctx.scale(pulse, pulse);

      const card = ctx.createLinearGradient(-100, -125, 110, 125);
      card.addColorStop(0, "rgba(109,40,217,0.4)");
      card.addColorStop(1, "rgba(8,145,178,0.24)");

      ctx.shadowColor = "rgba(139,92,246,0.55)";
      ctx.shadowBlur = 35;
      ctx.fillStyle = card;
      ctx.strokeStyle = "rgba(196,181,253,0.7)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-105, -125, 210, 250, 18);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.fillStyle = "#c4b5fd";
      ctx.font = "bold 13px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("SALARY STATEMENT", 0, -91);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 36px sans-serif";
      ctx.fillText("? 12,00,000", 0, -39);

      ctx.fillStyle = "#a5f3fc";
      ctx.font = "12px sans-serif";
      ctx.fillText("ANNUAL CTC", 0, -17);

      const bars = [
        { y: 15, w: 145, color: "#a78bfa" },
        { y: 42, w: 105, color: "#22d3ee" },
        { y: 69, w: 125, color: "#818cf8" },
      ];

      bars.forEach((bar, i) => {
        ctx.fillStyle = "rgba(255,255,255,0.1)";
        ctx.beginPath();
        ctx.roundRect(-73, bar.y, 146, 9, 5);
        ctx.fill();

        ctx.fillStyle = bar.color;
        ctx.beginPath();
        ctx.roundRect(-73, bar.y, bar.w * (0.8 + Math.sin(frame * 2 + i) * 0.04), 9, 5);
        ctx.fill();
      });

      ctx.fillStyle = "#67e8f9";
      ctx.font = "bold 13px sans-serif";
      ctx.fillText("IN-HAND SALARY", 0, 105);
      ctx.restore();

      // Floating money symbols
      for (let i = 0; i < 8; i++) {
        const angle = frame * (0.45 + (i % 3) * 0.12) + i * Math.PI / 4;
        const radius = 175 + (i % 3) * 42;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius * 0.47;

        ctx.beginPath();
        ctx.arc(x, y, 17, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(34,211,238,0.13)";
        ctx.fill();
        ctx.strokeStyle = "rgba(103,232,249,0.65)";
        ctx.stroke();

        ctx.fillStyle = "#a5f3fc";
        ctx.font = "bold 15px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("?", x, y);
      }

      // Flowing salary line
      ctx.beginPath();
      for (let x = -340; x <= 340; x += 5) {
        const y = 205 + Math.sin(x * 0.018 + frame * 2) * 15;
        if (x === -340) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(34,211,238,0.5)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.restore();

      // Decorative labels
      ctx.textAlign = "center";
      ctx.font = "600 12px sans-serif";
      const labels = [
        { text: "CTC", x: 0.15, y: 0.25 },
        { text: "PF & GRATUITY", x: 0.82, y: 0.38 },
        { text: "TAX", x: 0.19, y: 0.72 },
        { text: "TAKE HOME", x: 0.8, y: 0.78 },
      ];

      labels.forEach((item, i) => {
        const alpha = 0.55 + Math.sin(frame * 2 + i) * 0.18;
        ctx.fillStyle = `rgba(165,243,252,${alpha})`;
        ctx.fillText(item.text, width * item.x, height * item.y);
      });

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
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#10091f]/10 to-[#10091f]/35" />
    </div>
  );
}
