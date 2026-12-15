import { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  speedY: number;
  driftX: number;
  phase: number;
  kind: 0 | 1 | 2;
  front: boolean;
  alpha: number;
  color: string;
}

const FLAKE_COLORS = ['#ffffff', '#e0f2fe', '#dbeafe'];
const PIXEL_SIZE = 3;

function drawPixelFlake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  kind: 0 | 1 | 2,
  color: string,
  alpha: number,
) {
  const px = Math.round(x);
  const py = Math.round(y);
  const s = PIXEL_SIZE;

  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.fillRect(px, py, s, s);

  if (kind >= 1) {
    ctx.fillRect(px - s, py, s, s);
    ctx.fillRect(px + s, py, s, s);
    ctx.fillRect(px, py - s, s, s);
    ctx.fillRect(px, py + s, s, s);
  }

  if (kind === 2) {
    ctx.fillRect(px - s * 2, py - s * 2, s, s);
    ctx.fillRect(px + s * 2, py - s * 2, s, s);
    ctx.fillRect(px - s * 2, py + s * 2, s, s);
    ctx.fillRect(px + s * 2, py + s * 2, s, s);
  }
}

export function PixelSnow() {
  const backCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const backCanvas = backCanvasRef.current;
    const frontCanvas = frontCanvasRef.current;
    if (!backCanvas || !frontCanvas) return;

    const backCtx = backCanvas.getContext('2d');
    const frontCtx = frontCanvas.getContext('2d');
    if (!backCtx || !frontCtx) return;

    const flakeCount = 56;
    let flakes: Flake[] = [];

    const initFlakes = (width: number, height: number) => {
      flakes = Array.from({ length: flakeCount }, (_, i) => {
        const front = i % 2 === 0;
        const kind = (i % 3) as 0 | 1 | 2;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          speedY: front ? 0.75 + Math.random() * 0.8 : 0.4 + Math.random() * 0.5,
          driftX: (Math.random() - 0.5) * 0.3,
          phase: Math.random() * Math.PI * 2,
          kind,
          front,
          alpha: front ? 0.75 + Math.random() * 0.25 : 0.4 + Math.random() * 0.25,
          color: FLAKE_COLORS[i % FLAKE_COLORS.length],
        };
      });
    };

    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      backCanvas.width = width;
      backCanvas.height = height;
      frontCanvas.width = width;
      frontCanvas.height = height;
      initFlakes(width, height);
    };

    resize();
    window.addEventListener('resize', resize);

    let animationId = 0;
    let tick = 0;

    const animate = () => {
      tick += 0.02;
      const width = backCanvas.width;
      const height = backCanvas.height;

      backCtx.clearRect(0, 0, width, height);
      frontCtx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += f.driftX + Math.sin(tick + f.phase) * 0.25;

        if (f.y > height + 12) {
          f.y = -12;
          f.x = Math.random() * width;
        }
        if (f.x < -12) f.x = width + 12;
        if (f.x > width + 12) f.x = -12;

        const ctx = f.front ? frontCtx : backCtx;
        drawPixelFlake(ctx, f.x, f.y, f.kind, f.color, f.alpha);
      }

      animationId = window.requestAnimationFrame(animate);
    };

    animationId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      <canvas
        ref={backCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[4]"
      />
      <canvas
        ref={frontCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20"
      />
    </>
  );
}
