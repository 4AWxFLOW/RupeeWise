import { useEffect, useRef } from "react";

export default function PPFGrowthAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let animationId = 0;

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 1 + Math.random() * 3,
      speed: 0.15 + Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2,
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

    const drawCoin = (x: number, y: number, r: number, alpha = 1) => {
      ctx.save();
      ctx.globalAlpha = alpha;

      const gradient = ctx.createLinearGradient(x-r, y-r, x+r, y+r);
      gradient.addColorStop(0, "#fff3bd");
      gradient.addColorStop(0.45, "#e9bd50");
      gradient.addColorStop(1, "#986018");

      ctx.fillStyle = gradient;
      ctx.strokeStyle = "#ffe7a0";
      ctx.lineWidth = 1.3;

      ctx.beginPath();
      ctx.ellipse(x, y, r, r * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#71450c";
      ctx.font = `bold ${r}px Arial`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("₹", x, y + 1);
      ctx.restore();
    };

    const draw = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.43;
      const scale = Math.min(width, height) / 750;

      const glow = ctx.createRadialGradient(cx, cy, 5, cx, cy, Math.max(width, height) * 0.55);
      glow.addColorStop(0, "rgba(16,185,129,0.13)");
      glow.addColorStop(0.55, "rgba(16,185,129,0.035)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Fifteen-year circular timeline
      const orbit = Math.min(width, height) * 0.29;
      ctx.beginPath();
      ctx.arc(cx, cy, orbit, 0, Math.PI * 2);
      ctx.setLineDash([4, 10]);
      ctx.strokeStyle = "rgba(52,211,153,0.25)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);

      for (let i = 0; i < 15; i++) {
        const angle = (i / 15) * Math.PI * 2 - Math.PI / 2;
        const x = cx + Math.cos(angle) * orbit;
        const y = cy + Math.sin(angle) * orbit;
        const pulse = 0.5 + 0.5 * Math.sin(frame * 0.035 - i * 0.4);

        ctx.beginPath();
        ctx.arc(x, y, (3 + pulse * 3) * scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(110,231,183,${0.35 + pulse * 0.55})`;
        ctx.fill();
      }

      // Glowing central vault
      const vaultGlow = ctx.createRadialGradient(cx, cy, 5, cx, cy, 135 * scale);
      vaultGlow.addColorStop(0, "rgba(234,179,8,0.22)");
      vaultGlow.addColorStop(1, "rgba(234,179,8,0)");
      ctx.fillStyle = vaultGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, 135 * scale, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(cx, cy);

      const vaultW = 116 * scale;
      const vaultH = 145 * scale;

      const vaultGradient = ctx.createLinearGradient(-vaultW/2, 0, vaultW/2, 0);
      vaultGradient.addColorStop(0, "#8b611c");
      vaultGradient.addColorStop(0.5, "#f3d477");
      vaultGradient.addColorStop(1, "#966019");

      ctx.fillStyle = vaultGradient;
      ctx.strokeStyle = "#ffe6a1";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-vaultW/2, -vaultH/2, vaultW, vaultH, 15 * scale);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "rgba(35,25,8,0.65)";
      ctx.beginPath();
      ctx.roundRect(-vaultW/2 + 13*scale, -vaultH/2 + 13*scale, vaultW - 26*scale, vaultH - 26*scale, 9*scale);
      ctx.fill();

      const rotation = frame * 0.012;
      ctx.save();
      ctx.rotate(rotation);
      ctx.strokeStyle = "#f6d77b";
      ctx.lineWidth = 5 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, 25 * scale, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-18*scale, 0);
      ctx.lineTo(18*scale, 0);
      ctx.moveTo(0, -18*scale);
      ctx.lineTo(0, 18*scale);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#fff1bf";
      ctx.font = `bold ${15 * scale}px Arial`;
      ctx.textAlign = "center";
      ctx.fillText("PPF", 0, 52 * scale);

      // Coin stack growing inside the vault
      const stackHeight = 4 + Math.floor((1 + Math.sin(frame * 0.015)) * 3);
      for (let i = 0; i < stackHeight; i++) {
        const y = -45 * scale - i * 9 * scale;
        ctx.beginPath();
        ctx.ellipse(0, y, 27 * scale, 7 * scale, 0, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 ? "#c18b2d" : "#f1cb63";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,235,170,0.75)";
        ctx.stroke();
      }

      ctx.restore();

      // Animated coins flowing towards the vault
      for (let i = 0; i < 9; i++) {
        const progress = (frame * 0.003 + i / 9) % 1;
        const angle = progress * Math.PI * 2;
        const x = cx + Math.cos(angle) * orbit * 0.83;
        const y = cy + Math.sin(angle) * orbit * 0.83;
        drawCoin(x, y, 8 * scale, 0.35 + progress * 0.55);
      }

      // Long-term growth graph
      const gx = width * 0.12;
      const gy = height * 0.79;
      const gw = width * 0.76;
      const gh = height * 0.19;

      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const t = i / 100;
        const x = gx + t * gw;
        const y = gy - Math.pow(t, 1.85) * gh -
          Math.sin(t * 12 + frame * 0.02) * 4 * scale * t;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = "#34d399";
      ctx.lineWidth = 3 * scale;
      ctx.shadowColor = "#10b981";
      ctx.shadowBlur = 17;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Growth graph endpoint
      const endX = gx + gw;
      const endY = gy - gh;
      ctx.beginPath();
      ctx.arc(endX, endY, (5 + Math.sin(frame * 0.08) * 2) * scale, 0, Math.PI * 2);
      ctx.fillStyle = "#a7f3d0";
      ctx.fill();

      // Floating particles and rupee coins
      particles.forEach((p, i) => {
        const x = p.x * width + Math.sin(frame * 0.008 + p.phase) * 15;
        const y = ((p.y * height - frame * p.speed * 0.35) % height + height) % height;
        const alpha = 0.15 + 0.2 * (0.5 + 0.5 * Math.sin(frame * 0.025 + i));

        if (i % 4 === 0) {
          drawCoin(x, y, p.size * 1.5 * scale, alpha);
        } else {
          ctx.beginPath();
          ctx.arc(x, y, p.size * scale, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(167,243,208,${alpha})`;
          ctx.fill();
        }
      });

      // Year labels
      ["YEAR 01", "YEAR 05", "YEAR 10", "YEAR 15"].forEach((label, i) => {
        const x = width * (0.12 + i * 0.25);
        const y = height * 0.12 + Math.sin(frame * 0.02 + i) * 6;
        ctx.fillStyle = "rgba(167,243,208,0.65)";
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
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#06130f]/25" />
    </div>
  );
}
