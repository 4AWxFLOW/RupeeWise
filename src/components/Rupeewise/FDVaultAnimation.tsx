
import { useEffect, useRef } from "react";

type Coin = {
  x: number;
  y: number;
  size: number;
  phase: number;
  speed: number;
};

export default function FDVaultAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let animationId = 0;

    const random = (n: number) => {
      const value = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return value - Math.floor(value);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const coins: Coin[] = Array.from({ length: 75 }, (_, i) => ({
      x: random(i + 10),
      y: random(i + 100),
      size: 4 + random(i + 200) * 9,
      phase: random(i + 300) * Math.PI * 2,
      speed: 0.3 + random(i + 400) * 0.8,
    }));

    const drawCoin = (
      x: number,
      y: number,
      radius: number,
      rotation: number,
      alpha = 1
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = alpha;

      const gradient = ctx.createLinearGradient(
        -radius, -radius, radius, radius
      );
      gradient.addColorStop(0, "#fff7cc");
      gradient.addColorStop(0.25, "#fcd34d");
      gradient.addColorStop(0.65, "#d97706");
      gradient.addColorStop(1, "#92400e");

      ctx.shadowColor = "rgba(251,191,36,0.7)";
      ctx.shadowBlur = radius * 1.5;

      ctx.beginPath();
      ctx.ellipse(0, 0, radius, radius * 0.83, 0, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.lineWidth = Math.max(1, radius * 0.09);
      ctx.strokeStyle = "#fef3c7";
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 0.7, radius * 0.55, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(120,53,15,0.7)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = "#78350f";
      ctx.font = `bold ${Math.max(7, radius * 1.05)}px Arial`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("₹", 0, 1);

      ctx.restore();
    };

    const drawVault = (cx: number, cy: number, scale: number) => {
      const vaultW = Math.min(width * 0.34, 330) * scale;
      const vaultH = Math.min(height * 0.31, 250) * scale;
      const left = cx - vaultW / 2;
      const top = cy - vaultH / 2;

      const glow = ctx.createRadialGradient(
        cx, cy, 5, cx, cy, vaultW * 1.2
      );
      glow.addColorStop(0, "rgba(251,191,36,0.13)");
      glow.addColorStop(1, "rgba(251,191,36,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(
        cx - vaultW * 1.4,
        cy - vaultH * 1.6,
        vaultW * 2.8,
        vaultH * 3.2
      );

      // Vault outer body
      const metal = ctx.createLinearGradient(left, top, left + vaultW, top + vaultH);
      metal.addColorStop(0, "#78350f");
      metal.addColorStop(0.25, "#d97706");
      metal.addColorStop(0.5, "#fbbf24");
      metal.addColorStop(0.75, "#92400e");
      metal.addColorStop(1, "#451a03");

      ctx.save();
      ctx.shadowColor = "rgba(251,191,36,0.3)";
      ctx.shadowBlur = 25;

      ctx.beginPath();
      ctx.roundRect(left, top, vaultW, vaultH, 18 * scale);
      ctx.fillStyle = metal;
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.lineWidth = 3 * scale;
      ctx.strokeStyle = "rgba(254,243,199,0.8)";
      ctx.stroke();

      // Inner vault opening
      const inner = vaultW * 0.68;
      const innerLeft = cx - inner / 2;
      const innerTop = top + vaultH * 0.15;
      const innerHeight = vaultH * 0.7;

      ctx.beginPath();
      ctx.roundRect(innerLeft, innerTop, inner, innerHeight, 12 * scale);
      ctx.fillStyle = "#1c1006";
      ctx.fill();

      ctx.strokeStyle = "rgba(251,191,36,0.65)";
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      // Gold inside vault
      const innerGlow = ctx.createRadialGradient(
        cx, innerTop + innerHeight * 0.55, 2,
        cx, innerTop + innerHeight * 0.55, inner * 0.7
      );
      innerGlow.addColorStop(0, "rgba(251,191,36,0.32)");
      innerGlow.addColorStop(1, "rgba(251,191,36,0)");

      ctx.fillStyle = innerGlow;
      ctx.fillRect(innerLeft, innerTop, inner, innerHeight);

      // Vault door rotates slightly
      const doorAngle = Math.sin(frame * 0.008) * 0.12;
      ctx.save();
      ctx.translate(left + vaultW * 0.18, cy);
      ctx.rotate(doorAngle);

      ctx.beginPath();
      ctx.roundRect(
        -vaultW * 0.15,
        -vaultH * 0.38,
        vaultW * 0.3,
        vaultH * 0.76,
        10 * scale
      );
      ctx.fillStyle = "#a16207";
      ctx.fill();
      ctx.strokeStyle = "#fde68a";
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      // Door handle
      ctx.beginPath();
      ctx.arc(0, 0, vaultH * 0.13, 0, Math.PI * 2);
      ctx.fillStyle = "#fef3c7";
      ctx.fill();
      ctx.strokeStyle = "#92400e";
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, vaultH * 0.085, 0, Math.PI * 2);
      ctx.strokeStyle = "#92400e";
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      for (let i = 0; i < 4; i++) {
        const angle = (Math.PI / 2) * i;
        ctx.beginPath();
        ctx.arc(
          Math.cos(angle) * vaultH * 0.23,
          Math.sin(angle) * vaultH * 0.23,
          3 * scale,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = "#fef3c7";
        ctx.fill();
      }

      ctx.restore();

      // Vault hinges
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.roundRect(
          left + vaultW * 0.35,
          top + vaultH * (0.2 + i * 0.3),
          vaultW * 0.07,
          vaultH * 0.08,
          4
        );
        ctx.fillStyle = "#fde68a";
        ctx.fill();
      }

      ctx.restore();

      // Coins growing inside vault
      const growth = Math.min(1, frame / 260);
      const stackBase = top + vaultH * 0.82;

      for (let stack = 0; stack < 4; stack++) {
        const stackX = cx + (stack - 1.5) * vaultW * 0.13;
        const stackHeight = (4 + stack * 2) * growth;

        for (let i = 0; i < stackHeight; i++) {
          const coinY = stackBase - i * 5 * scale;
          const coinW = (vaultW * 0.085) * scale;

          ctx.beginPath();
          ctx.ellipse(
            stackX,
            coinY,
            coinW,
            coinW * 0.28,
            0,
            0,
            Math.PI * 2
          );
          ctx.fillStyle = i % 2 === 0 ? "#fbbf24" : "#d97706";
          ctx.fill();

          ctx.strokeStyle = "#fef3c7";
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      // Vault label
      ctx.font = `bold ${Math.max(10, 12 * scale)}px Arial`;
      ctx.textAlign = "center";
      ctx.fillStyle = "#fef3c7";
      ctx.fillText("SECURE SAVINGS", cx, top + vaultH + 22 * scale);
      ctx.restore();
    };

    const draw = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.43;

      // Golden atmosphere across the whole page
      const atmosphere = ctx.createRadialGradient(
        cx, cy, 10, cx, cy, Math.max(width, height) * 0.65
      );
      atmosphere.addColorStop(0, "rgba(245,158,11,0.10)");
      atmosphere.addColorStop(0.5, "rgba(217,119,6,0.035)");
      atmosphere.addColorStop(1, "rgba(217,119,6,0)");

      ctx.fillStyle = atmosphere;
      ctx.fillRect(0, 0, width, height);

      // Floating coins throughout the page
      coins.forEach((coin, i) => {
        const x = coin.x * width +
          Math.sin(frame * 0.006 * coin.speed + coin.phase) * 15;
        const y = (
          coin.y * height +
          Math.sin(frame * 0.012 * coin.speed + coin.phase) * 24
        );

        const alpha = 0.15 + (Math.sin(frame * 0.02 + coin.phase) + 1) * 0.18;

        if (i % 2 === 0) {
          drawCoin(
            x,
            y,
            coin.size,
            Math.sin(frame * 0.015 + coin.phase) * 0.5,
            alpha
          );
        }
      });

      // Central vault
      const scale = Math.min(1, Math.max(0.62, width / 1100));
      drawVault(cx, cy, scale);

      // Gold interest particles rising from vault
      for (let i = 0; i < 36; i++) {
        const seed = i * 7.31;
        const rise = (frame * (0.5 + random(i + 40) * 0.8)) % (height * 0.55);
        const x = cx + (random(i + 70) - 0.5) * width * 0.65;
        const y = cy + height * 0.22 - rise;
        const radius = 1.5 + random(i + 90) * 3;
        const alpha = 0.2 + random(i + 110) * 0.4;

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(251,191,36,${alpha})`;
        ctx.shadowColor = "#fbbf24";
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Rotating interest rings
      for (let ring = 0; ring < 2; ring++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(frame * (ring === 0 ? 0.002 : -0.0015));

        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          Math.min(width * 0.29, 310) + ring * 24,
          Math.min(height * 0.15, 130) + ring * 15,
          -0.12,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = ring === 0
          ? "rgba(251,191,36,0.16)"
          : "rgba(245,158,11,0.10)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 12]);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.restore();
      }

      // Bottom gold glow
      const bottomGlow = ctx.createRadialGradient(
        cx, height * 0.88, 0,
        cx, height * 0.88, width * 0.5
      );
      bottomGlow.addColorStop(0, "rgba(217,119,6,0.10)");
      bottomGlow.addColorStop(1, "rgba(217,119,6,0)");

      ctx.fillStyle = bottomGlow;
      ctx.fillRect(0, height * 0.72, width, height * 0.28);

      animationId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full opacity-75"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/30" />
    </div>
  );
}
