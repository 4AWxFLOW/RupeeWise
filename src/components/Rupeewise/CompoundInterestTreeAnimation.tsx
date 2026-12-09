
import { useEffect, useRef } from "react";

type Branch = {
  x: number;
  y: number;
  angle: number;
  length: number;
  depth: number;
  seed: number;
};

type Coin = {
  x: number;
  y: number;
  size: number;
  delay: number;
  phase: number;
};

export default function CompoundInterestTreeAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let animationId = 0;

    const random = (seed: number) => {
      const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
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

    const drawCoin = (
      x: number,
      y: number,
      size: number,
      progress: number,
      rotation: number
    ) => {
      if (progress <= 0) return;

      const scale = Math.min(1, progress);
      const radius = size * scale;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);

      ctx.shadowColor = "rgba(251,191,36,0.55)";
      ctx.shadowBlur = 14;

      const gradient = ctx.createLinearGradient(
        -radius, -radius, radius, radius
      );
      gradient.addColorStop(0, "#fef3c7");
      gradient.addColorStop(0.35, "#fbbf24");
      gradient.addColorStop(0.72, "#d97706");
      gradient.addColorStop(1, "#92400e");

      ctx.beginPath();
      ctx.ellipse(0, 0, radius, radius * 0.86, 0, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.lineWidth = Math.max(1, radius * 0.09);
      ctx.strokeStyle = "rgba(255,243,199,0.85)";
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 0.72, radius * 0.6, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(120,53,15,0.55)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = "#78350f";
      ctx.font = `bold ${radius * 1.05}px Arial`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("₹", 0, 1);

      ctx.restore();
    };

    const drawBranch = (
      branch: Branch,
      growth: number,
      coinList: Coin[]
    ) => {
      const {
        x, y, angle, length, depth, seed
      } = branch;

      const delay = depth * 0.12 + random(seed) * 0.12;
      const progress = Math.max(0, Math.min(1, (growth - delay) * 1.8));

      if (progress <= 0) return;

      const sway = Math.sin(frame * 0.012 + seed) * 0.018;
      const finalAngle = angle + sway;
      const endX = x + Math.cos(finalAngle) * length * progress;
      const endY = y + Math.sin(finalAngle) * length * progress;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x, y);

      const bend = length * 0.28;
      const controlX = x + Math.cos(finalAngle) * bend;
      const controlY = y + Math.sin(finalAngle) * bend - length * 0.04;

      ctx.quadraticCurveTo(
        controlX,
        controlY,
        endX,
        endY
      );

      const thickness = Math.max(1.2, 10 - depth * 2.2);
      ctx.lineWidth = thickness;
      ctx.lineCap = "round";

      const branchGradient = ctx.createLinearGradient(x, y, endX, endY);
      branchGradient.addColorStop(0, "#14532d");
      branchGradient.addColorStop(0.55, "#15803d");
      branchGradient.addColorStop(1, "#4ade80");

      ctx.strokeStyle = branchGradient;
      ctx.shadowColor = "rgba(34,197,94,0.2)";
      ctx.shadowBlur = 9;
      ctx.stroke();
      ctx.restore();

      if (depth >= 3) {
        const coinIndex = Math.floor(seed) % coinList.length;
        const coin = coinList[coinIndex];
        const coinProgress = Math.max(
          0,
          Math.min(1, (growth - delay - 0.22) * 2.2)
        );

        const bob = Math.sin(frame * 0.025 + coin.phase) * 3;

        drawCoin(
          endX + bob,
          endY - 3,
          coin.size,
          coinProgress,
          Math.sin(frame * 0.018 + coin.phase) * 0.12
        );
        return;
      }

      const nextLength = length * 0.73;

      drawBranch(
        {
          x: endX,
          y: endY,
          angle: finalAngle - 0.53 - random(seed + 1) * 0.12,
          length: nextLength,
          depth: depth + 1,
          seed: seed * 1.7 + 2
        },
        growth,
        coinList
      );

      drawBranch(
        {
          x: endX,
          y: endY,
          angle: finalAngle + 0.48 + random(seed + 3) * 0.12,
          length: nextLength * 0.94,
          depth: depth + 1,
          seed: seed * 2.1 + 4
        },
        growth,
        coinList
      );

      if (depth === 0 || depth === 1) {
        drawBranch(
          {
            x: endX,
            y: endY,
            angle: finalAngle - 1.05,
            length: nextLength * 0.72,
            depth: depth + 1,
            seed: seed * 2.5 + 7
          },
          growth,
          coinList
        );
      }
    };

    const coins: Coin[] = Array.from({ length: 80 }, (_, i) => ({
      x: random(i + 1),
      y: random(i + 91),
      size: 5 + random(i + 151) * 7,
      delay: random(i + 211),
      phase: random(i + 301) * Math.PI * 2,
    }));

    const draw = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      const centerX = width * 0.5;
      const baseY = height * 0.88;
      const treeHeight = Math.min(height * 0.57, width * 0.8);
      const growth = Math.min(1, frame / 220);

      // Soft green atmosphere across the full page
      const atmosphere = ctx.createRadialGradient(
        centerX, height * 0.48, 10,
        centerX, height * 0.48, Math.max(width, height) * 0.65
      );
      atmosphere.addColorStop(0, "rgba(16,185,129,0.09)");
      atmosphere.addColorStop(0.55, "rgba(16,185,129,0.035)");
      atmosphere.addColorStop(1, "rgba(16,185,129,0)");

      ctx.fillStyle = atmosphere;
      ctx.fillRect(0, 0, width, height);

      // Background vertical glow
      const trunkGlow = ctx.createLinearGradient(
        centerX, baseY, centerX, baseY - treeHeight
      );
      trunkGlow.addColorStop(0, "rgba(34,197,94,0.12)");
      trunkGlow.addColorStop(1, "rgba(34,197,94,0)");

      ctx.fillStyle = trunkGlow;
      ctx.fillRect(
        centerX - width * 0.32,
        baseY - treeHeight,
        width * 0.64,
        treeHeight
      );

      // Tree trunk
      const trunkProgress = Math.min(1, growth * 1.4);
      const trunkTop = baseY - treeHeight * trunkProgress;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(centerX, baseY);
      ctx.quadraticCurveTo(
        centerX - width * 0.025,
        baseY - treeHeight * 0.43,
        centerX,
        trunkTop
      );

      ctx.lineWidth = Math.max(8, width * 0.013);
      ctx.lineCap = "round";
      ctx.strokeStyle = "#166534";
      ctx.shadowColor = "rgba(34,197,94,0.25)";
      ctx.shadowBlur = 20;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(centerX + 2, baseY);
      ctx.quadraticCurveTo(
        centerX + width * 0.01,
        baseY - treeHeight * 0.4,
        centerX + 1,
        trunkTop
      );
      ctx.lineWidth = Math.max(3, width * 0.004);
      ctx.strokeStyle = "#4ade80";
      ctx.stroke();
      ctx.restore();

      // Branch network growing in multiple directions
      const branchStartY = baseY - treeHeight * 0.25;

      const mainBranches: Branch[] = [
        {
          x: centerX,
          y: branchStartY,
          angle: -2.65,
          length: width * 0.27,
          depth: 0,
          seed: 11
        },
        {
          x: centerX,
          y: branchStartY,
          angle: -0.5,
          length: width * 0.27,
          depth: 0,
          seed: 22
        },
        {
          x: centerX,
          y: baseY - treeHeight * 0.52,
          angle: -2.15,
          length: width * 0.2,
          depth: 0,
          seed: 33
        },
        {
          x: centerX,
          y: baseY - treeHeight * 0.52,
          angle: -0.98,
          length: width * 0.2,
          depth: 0,
          seed: 44
        },
        {
          x: centerX,
          y: baseY - treeHeight * 0.76,
          angle: -1.65,
          length: width * 0.13,
          depth: 0,
          seed: 55
        }
      ];

      mainBranches.forEach((branch) => {
        drawBranch(branch, growth, coins);
      });

      // Roots spreading out at the bottom
      ctx.save();
      for (let i = 0; i < 9; i++) {
        const direction = i % 2 === 0 ? 1 : -1;
        const spread = (Math.floor(i / 2) + 1) * width * 0.035;
        const rootProgress = Math.min(1, growth * 1.5);

        ctx.beginPath();
        ctx.moveTo(centerX, baseY - 2);
        ctx.quadraticCurveTo(
          centerX + direction * spread * 0.35,
          baseY + 10,
          centerX + direction * spread * rootProgress,
          baseY + 20
        );
        ctx.strokeStyle = "rgba(74,222,128,0.38)";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.restore();

      // Coins floating across the whole page
      coins.forEach((coin, i) => {
        const x = coin.x * width;
        const y = (
          coin.y * height +
          Math.sin(frame * 0.012 + coin.phase) * 18
        );

        const appear = Math.max(
          0,
          Math.min(1, (growth - coin.delay * 0.5) * 2.5)
        );

        if (i % 3 === 0) {
          drawCoin(
            x,
            y,
            coin.size,
            appear * 0.75,
            Math.sin(frame * 0.02 + coin.phase) * 0.25
          );
        }
      });

      // Small glowing leaves around branches
      for (let i = 0; i < 34; i++) {
        const px = centerX + (random(i + 500) - 0.5) * width * 0.65;
        const py = baseY - random(i + 600) * treeHeight;
        const sway = Math.sin(frame * 0.015 + i) * 5;

        ctx.beginPath();
        ctx.ellipse(
          px + sway,
          py,
          3.5,
          7,
          Math.sin(frame * 0.01 + i),
          0,
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(74,222,128,${0.12 + random(i + 700) * 0.22})`;
        ctx.fill();
      }

      // Ground glow
      const ground = ctx.createRadialGradient(
        centerX, baseY, 0,
        centerX, baseY, width * 0.42
      );
      ground.addColorStop(0, "rgba(34,197,94,0.15)");
      ground.addColorStop(1, "rgba(34,197,94,0)");

      ctx.fillStyle = ground;
      ctx.fillRect(
        centerX - width * 0.45,
        baseY - 30,
        width * 0.9,
        100
      );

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
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/25" />
    </div>
  );
}
