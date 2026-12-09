import { useEffect, useRef } from "react";

export default function LoanHouseAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let animationId = 0;

    const particles = Array.from({ length: 100 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 1 + Math.random() * 2,
      speed: 0.15 + Math.random() * 0.45,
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

      particles.forEach((p) => {
        p.y -= p.speed * 0.0004;
        if (p.y < 0) p.y = 1;

        const x = p.x * width + Math.sin(frame + p.phase) * 15;
        const y = p.y * height;

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(103,232,249,0.55)";
        ctx.fill();
      });

      const scale = Math.min(width / 850, height / 600, 1.15);

      ctx.save();
      ctx.translate(width * 0.5, height * 0.43);
      ctx.scale(scale, scale);

      // Glowing orbit rings
      [145, 195, 250].forEach((radius, i) => {
        ctx.beginPath();
        ctx.ellipse(0, 0, radius, radius * 0.48, -0.15, 0, Math.PI * 2);
        ctx.strokeStyle = i === 1
          ? "rgba(56,189,248,0.4)"
          : "rgba(52,211,153,0.22)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      // House shadow
      ctx.beginPath();
      ctx.ellipse(0, 110, 135, 22, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0,0,0,0.25)";
      ctx.fill();

      // House body
      const body = ctx.createLinearGradient(-100, -15, 100, 115);
      body.addColorStop(0, "#164e63");
      body.addColorStop(1, "#0f766e");

      ctx.shadowColor = "rgba(34,211,238,0.55)";
      ctx.shadowBlur = 30;
      ctx.fillStyle = body;
      ctx.strokeStyle = "#67e8f9";
      ctx.lineWidth = 2;

      ctx.beginPath();
      ctx.moveTo(-95, -5);
      ctx.lineTo(95, -5);
      ctx.lineTo(95, 100);
      ctx.lineTo(-95, 100);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Roof
      const roof = ctx.createLinearGradient(0, -120, 0, 0);
      roof.addColorStop(0, "#38bdf8");
      roof.addColorStop(1, "#0e7490");

      ctx.fillStyle = roof;
      ctx.beginPath();
      ctx.moveTo(-120, 0);
      ctx.lineTo(0, -115);
      ctx.lineTo(120, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#a5f3fc";
      ctx.stroke();

      ctx.shadowBlur = 0;

      // Door
      ctx.fillStyle = "#082f49";
      ctx.beginPath();
      ctx.roundRect(-23, 37, 46, 63, 7);
      ctx.fill();

      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.arc(12, 70, 3, 0, Math.PI * 2);
      ctx.fill();

      // Windows
      [-65, 65].forEach((x) => {
        ctx.fillStyle = "#bae6fd";
        ctx.fillRect(x - 14, 20, 28, 27);
        ctx.strokeStyle = "#67e8f9";
        ctx.strokeRect(x - 14, 20, 28, 27);
        ctx.beginPath();
        ctx.moveTo(x, 20);
        ctx.lineTo(x, 47);
        ctx.moveTo(x - 14, 33);
        ctx.lineTo(x + 14, 33);
        ctx.stroke();
      });

      // Floating EMI calendar
      ctx.save();
      ctx.translate(175, -90 + Math.sin(frame * 1.5) * 9);
      ctx.rotate(-0.08);

      ctx.fillStyle = "#102c43";
      ctx.strokeStyle = "#67e8f9";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-45, -43, 90, 92, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#22d3ee";
      ctx.fillRect(-45, -43, 90, 20);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("EMI", 0, -28);

      for (let i = 0; i < 6; i++) {
        const x = -25 + (i % 3) * 25;
        const y = Math.floor(i / 3) * 24;
        ctx.fillStyle = i < 4 ? "#34d399" : "#64748b";
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Orbiting rupee coins
      for (let i = 0; i < 10; i++) {
        const angle = frame * 0.5 + i * Math.PI / 5;
        const radius = 155 + (i % 3) * 37;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius * 0.48;

        const coin = ctx.createRadialGradient(x - 4, y - 4, 2, x, y, 17);
        coin.addColorStop(0, "#ecfeff");
        coin.addColorStop(0.5, "#67e8f9");
        coin.addColorStop(1, "#0e7490");

        ctx.beginPath();
        ctx.arc(x, y, 15, 0, Math.PI * 2);
        ctx.fillStyle = coin;
        ctx.fill();

        ctx.fillStyle = "#164e63";
        ctx.font = "bold 13px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("?", x, y);
      }

      // Reducing loan balance bars
      for (let i = 0; i < 7; i++) {
        const barHeight = 15 + i * 8;
        const x = -245 + i * 17;
        ctx.fillStyle = `rgba(52,211,153,${0.35 + i * 0.07})`;
        ctx.fillRect(x, 175 - barHeight, 10, barHeight);
      }

      ctx.restore();

      // Floating labels
      const labels = [
        { text: "HOME LOAN", x: 0.16, y: 0.28 },
        { text: "MONTHLY EMI", x: 0.83, y: 0.30 },
        { text: "PRINCIPAL", x: 0.16, y: 0.76 },
        { text: "LOAN BALANCE", x: 0.83, y: 0.76 },
      ];

      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";

      labels.forEach((item, i) => {
        ctx.fillStyle = `rgba(103,232,249,${0.65 + Math.sin(frame * 2 + i) * 0.2})`;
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
    </div>
  );
}
