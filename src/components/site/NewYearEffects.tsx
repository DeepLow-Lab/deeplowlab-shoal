import { useEffect, useRef, useState } from "react";

type Snowflake = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  phase: number;
  opacity: number;
};

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  gravity: number;
  color: string;
};

const COLORS = ["#39d98a", "#4fd1c5", "#f7f7f2", "#ffd166", "#ff758f"] as const;

function isNewYearSeason(date: Date) {
  return (
    (date.getMonth() === 11 && date.getDate() === 31) ||
    (date.getMonth() === 0 && date.getDate() === 1)
  );
}

function makeSnowflake(width: number, height: number, randomY = false): Snowflake {
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -8,
    radius: 1 + Math.random() * 2.4,
    speed: 0.45 + Math.random() * 1.2,
    drift: (Math.random() - 0.5) * 0.45,
    phase: Math.random() * Math.PI * 2,
    opacity: 0.3 + Math.random() * 0.65,
  };
}

export function NewYearEffects() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const startedAt = new Date();
    if (
      !isNewYearSeason(startedAt) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    setActive(true);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let frame = 0;
    let midnightTimer = 0;
    let running = true;
    let lastPointerTrail = 0;
    let snowflakes: Snowflake[] = [];
    const sparks: Spark[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(150, Math.max(42, Math.round(width / 9)));
      snowflakes = Array.from({ length: count }, () => makeSnowflake(width, height, true));
    };

    const burst = (x: number, y: number, count: number) => {
      const color = COLORS[Math.floor(Math.random() * COLORS.length)] ?? COLORS[0];
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.16;
        const speed = 1 + Math.random() * (count > 30 ? 3.2 : 2.2);
        const life = 38 + Math.random() * 38;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1 + Math.random() * 1.8,
          life,
          maxLife: life,
          gravity: 0.025 + Math.random() * 0.025,
          color,
        });
      }
    };

    const celebrate = () => {
      for (let i = 0; i < 7; i += 1) {
        burst(width * (0.12 + Math.random() * 0.76), height * (0.12 + Math.random() * 0.48), 48);
      }
    };

    const draw = (time: number) => {
      if (!running) return;
      context.clearRect(0, 0, width, height);

      for (const flake of snowflakes) {
        flake.y += flake.speed;
        flake.x += flake.drift + Math.sin(time * 0.0007 + flake.phase) * 0.25;
        if (flake.y > height + flake.radius) {
          flake.y = -flake.radius;
          flake.x = Math.random() * width;
        }
        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(239, 250, 247, ${flake.opacity})`;
        context.fill();
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const spark = sparks[i]!;
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.vy += spark.gravity;
        spark.vx *= 0.99;
        spark.life -= 1;
        if (spark.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        context.globalAlpha = spark.life / spark.maxLife;
        context.beginPath();
        context.arc(spark.x, spark.y, spark.radius, 0, Math.PI * 2);
        context.fillStyle = spark.color;
        context.fill();
      }
      context.globalAlpha = 1;
      frame = window.requestAnimationFrame(draw);
    };

    const onPointerMove = (event: PointerEvent) => {
      const now = performance.now();
      if (event.pointerType === "mouse" || event.pointerType === "pen") {
        if (now - lastPointerTrail < 45) return;
        lastPointerTrail = now;
        burst(event.clientX, event.clientY, 3);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (running) burst(event.clientX, event.clientY, 18);
    };

    const stop = () => {
      if (!running) return;
      running = false;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(midnightTimer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
    };

    const scheduleMidnight = () => {
      const now = new Date();
      const midnight =
        now.getMonth() === 11
          ? new Date(now.getFullYear() + 1, 0, 1)
          : new Date(now.getFullYear(), 0, 2);
      midnightTimer = window.setTimeout(
        () => {
          const afterMidnight = new Date();
          if (afterMidnight.getMonth() === 11 && afterMidnight.getDate() === 31) {
            scheduleMidnight();
            return;
          }
          if (afterMidnight.getMonth() === 0 && afterMidnight.getDate() === 1) {
            celebrate();
            scheduleMidnight();
            return;
          }
          stop();
          setActive(false);
        },
        Math.max(0, midnight.getTime() - now.getTime()),
      );
    };

    resize();
    frame = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    if (startedAt.getMonth() === 0) celebrate();
    scheduleMidnight();

    return () => {
      stop();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
      style={{ display: active ? "block" : "none" }}
    />
  );
}
