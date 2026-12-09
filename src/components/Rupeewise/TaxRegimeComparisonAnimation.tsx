import { useEffect, useRef } from "react";

export default function TaxRegimeComparisonAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let animationId = 0;

    const particles = Array.from({ length: 110 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 2 + 0.7,
      speed: Math.random() * 0.4 + 0.15,
      phase: Math.random() * 6,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      frame += 0.012;
      ctx.clearRect(0, 0, width, height);

      const glow = ctx.createRadialGradient(
        width * 0.5, height * 0.4, 10,
        width * 0.5, height * 0.4, Math.max(width, height) * 0.7
      );
      glow.addColorStop(0, "rgba(99,102,241,0.13)");
      glow.addColorStop(0.5, "rgba(59,130,246,0.06)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y -= p.speed * 0.0004;
        if (p.y < 0) p.y = 1;

        const x = p.x * width + Math.sin(frame + p.phase) * 12;
        const y = p.y * height;

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.x < 0.5
          ? "rgba(96,165,250,0.5)"
          : "rgba(192,132,252,0.5)";
        ctx.fill();
      });

      const scale = Math.min(width / 850, height / 600, 1.15);

      ctx.save();
      ctx.translate(width * 0.5, height * 0.43);
      ctx.scale(scale, scale);

      // Rotating comparison rings
      [155, 205, 260].forEach((radius, i) => {
        ctx.beginPath();
        ctx.ellipse(
          0, 0, radius, radius * 0.43,
          i % 2 ? 0.15 : -0.15,
          0, Math.PI * 2
        );
        ctx.strokeStyle = i === 1
          ? "rgba(129,140,248,0.25)"
          : "rgba(147,197,253,0.13)";
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });

      // Balance scale stand
      ctx.shadowBlur = 25;
      ctx.shadowColor = "rgba(165,180,252,0.55)";
      ctx.strokeStyle = "#a5b4fc";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";

      ctx.beginPath();
      ctx.moveTo(0, -100);
      ctx.lineTo(0, 105);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-75, 110);
      ctx.lineTo(75, 110);
      ctx.stroke();

      // Animated balance beam
      const tilt = Math.sin(frame * 1.5) * 0.16;
      ctx.save();
      ctx.rotate(tilt);

      ctx.beginPath();
      ctx.moveTo(-190, -75);
      ctx.lineTo(190, -75);
      ctx.strokeStyle = "#c4b5fd";
      ctx.lineWidth = 6;
      ctx.shadowBlur = 22;
      ctx.shadowColor = "#818cf8";
      ctx.stroke();

      // Left blue pan
      [-190, 190].forEach((x, i) => {
        const color = i === 0 ? "#60a5fa" : "#c084fc";
        const glowColor = i === 0 ? "rgba(59,130,246,0.5)" : "rgba(168,85,247,0.5)";

        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 18;

        ctx.beginPath();
        ctx.moveTo(x, -75);
        ctx.lineTo(x - 38, 35);
        ctx.moveTo(x, -75);
        ctx.lineTo(x + 38, 35);
        ctx.stroke();

        ctx.fillStyle = i === 0
          ? "rgba(37,99,235,0.25)"
          : "rgba(147,51,234,0.25)";
        ctx.beginPath();
        ctx.ellipse(x, 38, 55, 13, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.stroke();
      });

      ctx.restore();
      ctx.shadowBlur = 0;

      // Central pivot
      const pivot = ctx.createRadialGradient(-5, -105, 2, 0, -95, 22);
      pivot.addColorStop(0, "#ffffff");
      pivot.addColorStop(0.4, "#c4b5fd");
      pivot.addColorStop(1, "#4f46e5");

      ctx.fillStyle = pivot;
      ctx.beginPath();
      ctx.arc(0, -95, 19, 0, Math.PI * 2);
      ctx.fill();

      // Regime labels
      ctx.textAlign = "center";
      ctx.font = "bold 18px sans-serif";
      ctx.fillStyle = "#93c5fd";
      ctx.shadowColor = "#3b82f6";
      ctx.shadowBlur = 16;
      ctx.fillText("OLD REGIME", -190, 78);

      ctx.fillStyle = "#d8b4fe";
      ctx.shadowColor = "#a855f7";
      ctx.fillText("NEW REGIME", 190, 78);
      ctx.shadowBlur = 0;

      // Animated coins on both sides
      for (let i = 0; i < 12; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const index = Math.floor(i / 2);
        const x = side * (175 + Math.sin(frame + index) * 8);
        const y = 150 - index * 23 + Math.sin(frame * 2 + i) * 5;

        const color = side < 0 ? "#60a5fa" : "#c084fc";

        ctx.beginPath();
        ctx.arc(x, y, 13, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 15;
        ctx.fill();

        ctx.fillStyle = "#10172a";
        ctx.font = "bold 12px sans-serif";
        ctx.fillText("?", x, y + 4);
      }

      ctx.shadowBlur = 0;
      ctx.restore();

      // Floating labels
      const labels = [
        { text: "DEDUCTIONS", x: 0.17, y: 0.27, color: "#93c5fd" },
        { text: "TAX SAVINGS", x: 0.83, y: 0.28, color: "#d8b4fe" },
        { text: "COMPARE", x: 0.18, y: 0.76, color: "#93c5fd" },
        { text: "CHOOSE SMART", x: 0.82, y: 0.76, color: "#d8b4fe" },
      ];

      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";

      labels.forEach((item, i) => {
        ctx.fillStyle = item.color;
        ctx.globalAlpha = 0.65 + Math.sin(frame * 2 + i) * 0.2;
        ctx.fillText(item.text, width * item.x, height * item.y);
      });

      ctx.globalAlpha = 1;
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
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0b1020]/35" />
    </div>
  );
}
