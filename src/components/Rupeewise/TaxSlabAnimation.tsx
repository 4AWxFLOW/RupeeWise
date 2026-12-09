import { useEffect, useRef } from "react";

export default function TaxSlabAnimation() {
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
      size: 1 + Math.random() * 2.5,
      speed: 0.15 + Math.random() * 0.5,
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

      const background = ctx.createRadialGradient(
        width * 0.5, height * 0.42, 10,
        width * 0.5, height * 0.42, Math.max(width, height) * 0.7
      );
      background.addColorStop(0, "rgba(217,160,65,0.13)");
      background.addColorStop(0.45, "rgba(59,130,246,0.045)");
      background.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y -= p.speed * 0.0004;
        if (p.y < -0.02) p.y = 1.02;

        const x = p.x * width + Math.sin(frame + p.phase) * 15;
        const y = p.y * height;

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250,204,100,${0.2 + Math.sin(frame * 2 + p.phase) * 0.15})`;
        ctx.fill();
      });

      const scale = Math.min(width / 900, height / 650, 1.15);

      ctx.save();
      ctx.translate(width * 0.5, height * 0.43);
      ctx.scale(scale, scale);

      // Orbiting rings
      [160, 215, 270].forEach((radius, index) => {
        ctx.beginPath();
        ctx.ellipse(0, 0, radius, radius * 0.43, -0.18, 0, Math.PI * 2);
        ctx.strokeStyle = index === 1
          ? "rgba(250,204,100,0.24)"
          : "rgba(147,197,253,0.13)";
        ctx.lineWidth = 1.3;
        ctx.stroke();
      });

      // Central tax dashboard
      const pulse = 1 + Math.sin(frame * 2) * 0.025;
      ctx.save();
      ctx.scale(pulse, pulse);

      const panel = ctx.createLinearGradient(-125, -130, 125, 130);
      panel.addColorStop(0, "rgba(120,80,25,0.43)");
      panel.addColorStop(1, "rgba(15,35,65,0.65)");

      ctx.shadowColor = "rgba(234,179,70,0.4)";
      ctx.shadowBlur = 40;
      ctx.fillStyle = panel;
      ctx.strokeStyle = "rgba(250,204,100,0.7)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-125, -130, 250, 260, 20);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.textAlign = "center";
      ctx.fillStyle = "#fcd985";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText("INCOME TAX ANALYSIS", 0, -94);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 42px sans-serif";
      ctx.fillText("? TAX", 0, -37);

      ctx.fillStyle = "#cbd5e1";
      ctx.font = "12px sans-serif";
      ctx.fillText("TAX SLAB BREAKDOWN", 0, -12);

      const slabColors = ["#fbbf24", "#f59e0b", "#d97706", "#60a5fa"];
      const widths = [85, 120, 155, 105];

      widths.forEach((barWidth, i) => {
        const y = 12 + i * 29;
        ctx.fillStyle = "rgba(255,255,255,0.09)";
        ctx.beginPath();
        ctx.roundRect(-80, y, 160, 12, 6);
        ctx.fill();

        const animatedWidth = barWidth * (0.88 + Math.sin(frame * 2 + i) * 0.06);
        const gradient = ctx.createLinearGradient(-80, 0, 80, 0);
        gradient.addColorStop(0, slabColors[i]);
        gradient.addColorStop(1, "#fde68a");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(-80, y, animatedWidth, 12, 6);
        ctx.fill();
      });

      ctx.fillStyle = "#fde68a";
      ctx.font = "bold 13px sans-serif";
      ctx.fillText("TAX + CESS", 0, 115);
      ctx.restore();

      // Orbiting gold rupee coins
      for (let i = 0; i < 10; i++) {
        const angle = frame * (0.35 + (i % 3) * 0.1) + i * Math.PI / 5;
        const radius = 185 + (i % 3) * 42;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius * 0.47;

        const coin = ctx.createRadialGradient(x - 5, y - 5, 2, x, y, 19);
        coin.addColorStop(0, "#fff1b5");
        coin.addColorStop(0.5, "#fbbf24");
        coin.addColorStop(1, "#92400e");

        ctx.beginPath();
        ctx.arc(x, y, 17, 0, Math.PI * 2);
        ctx.fillStyle = coin;
        ctx.fill();
        ctx.strokeStyle = "rgba(255,237,170,0.8)";
        ctx.stroke();

        ctx.fillStyle = "#713f12";
        ctx.font = "bold 15px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("?", x, y);
      }

      // Flowing tax curve
      ctx.beginPath();
      for (let x = -350; x <= 350; x += 5) {
        const y = 205 + Math.sin(x * 0.016 + frame * 2) * 15;
        if (x === -350) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(250,204,100,0.55)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.restore();

      // Floating labels
      const labels = [
        { text: "TAX SLABS", x: 0.16, y: 0.28 },
        { text: "REBATE", x: 0.83, y: 0.35 },
        { text: "CESS 4%", x: 0.17, y: 0.75 },
        { text: "TAX SAVINGS", x: 0.82, y: 0.76 },
      ];

      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";

      labels.forEach((item, i) => {
        ctx.fillStyle = `rgba(253,224,140,${0.5 + Math.sin(frame * 2 + i) * 0.17})`;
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
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#101725]/10 to-[#101725]/35" />
    </div>
  );
}
