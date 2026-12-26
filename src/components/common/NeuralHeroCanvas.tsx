import { useEffect, useRef } from 'react';

interface NodePt {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
}

interface Pulse {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  t: number;
  speed: number;
  gold: boolean;
}

/**
 * Lightweight 60 FPS animated neural network overlay.
 * Renders glowing drifting nodes, subtle connecting filaments, and
 * traveling cyan/gold synaptic pulses radiating out from the brain zone.
 */
export function NeuralHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: NodePt[] = [];
    let pulses: Pulse[] = [];
    let rafId = 0;
    let lastTime = performance.now();

    const pointer = { x: -9999, y: -9999, active: false };

    const initNodes = () => {
      const count = width < 640 ? 18 : width < 1024 ? 30 : 42;
      nodes = Array.from({ length: count }, (_, i) => {
        // Bias ~45% of nodes toward the right side around the brain silhouette
        const rightBias = i < count * 0.45;
        const x = rightBias
          ? width * (0.56 + Math.random() * 0.42)
          : Math.random() * width;
        const y = rightBias
          ? height * (0.14 + Math.random() * 0.72)
          : Math.random() * height;
        return {
          x,
          y,
          vx: (Math.random() - 0.5) * 16,
          vy: (Math.random() - 0.5) * 14,
          r: 1.4 + Math.random() * 2.1,
          phase: Math.random() * Math.PI * 2,
        };
      });
      pulses = [];
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const parent = canvas.parentElement;

    const drawFrame = (now: number) => {
      if (document.hidden) {
        lastTime = now;
        rafId = requestAnimationFrame(drawFrame);
        return;
      }
      const elapsed = now - lastTime;
      if (elapsed < 32) {
        rafId = requestAnimationFrame(drawFrame);
        return;
      }
      const dt = Math.min(0.05, elapsed / 1000);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const brainCx = width * 0.76;
      const brainCy = height * 0.5;
      const maxDist = width < 640 ? 115 : 148;

      // Update nodes
      if (!prefersReduced) {
        for (const n of nodes) {
          n.x += n.vx * dt;
          n.y += n.vy * dt;
          n.phase += dt * 1.9;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
          n.x = Math.max(0, Math.min(width, n.x));
          n.y = Math.max(0, Math.min(height, n.y));
        }
      }

      // Draw connecting filaments + spawn occasional traveling pulses
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > maxDist * maxDist) continue;

          const dist = Math.sqrt(distSq);
          const alphaBase = 1 - dist / maxDist;

          // Brighter filaments near the brain on the right
          const mx = (a.x + b.x) * 0.5;
          const my = (a.y + b.y) * 0.5;
          const brainDist = Math.hypot(mx - brainCx, my - brainCy);
          const brainBoost = Math.max(0, 1 - brainDist / (width * 0.42));

          // Extra subtle highlight near pointer
          let ptrBoost = 0;
          if (pointer.active) {
            const pDist = Math.hypot(mx - pointer.x, my - pointer.y);
            ptrBoost = Math.max(0, 1 - pDist / 160) * 0.35;
          }

          const alpha = alphaBase * (0.14 + brainBoost * 0.24 + ptrBoost);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle =
            brainBoost > 0.35
              ? `rgba(110, 224, 255, ${alpha.toFixed(3)})`
              : `rgba(192, 156, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = brainBoost > 0.4 ? 1.15 : 0.85;
          ctx.stroke();

          if (
            !prefersReduced &&
            pulses.length < 18 &&
            alphaBase > 0.32 &&
            Math.random() < (brainBoost > 0.3 ? 0.0028 : 0.0007)
          ) {
            pulses.push({
              x1: a.x,
              y1: a.y,
              x2: b.x,
              y2: b.y,
              t: 0,
              speed: 0.75 + Math.random() * 0.85,
              gold: Math.random() < 0.28,
            });
          }
        }
      }

      // Draw glowing synaptic nodes
      for (const n of nodes) {
        const pulse = 0.68 + 0.32 * Math.sin(n.phase);
        const bDist = Math.hypot(n.x - brainCx, n.y - brainCy);
        const nearBrain = Math.max(0, 1 - bDist / (width * 0.34));
        const r = n.r * (1 + nearBrain * 0.45) * (0.85 + pulse * 0.2);

        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 4.2);
        if (nearBrain > 0.35) {
          grad.addColorStop(0, `rgba(210, 248, 255, ${(0.85 * pulse).toFixed(3)})`);
          grad.addColorStop(0.35, `rgba(56, 189, 248, ${(0.45 * pulse).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        } else {
          grad.addColorStop(0, `rgba(235, 218, 255, ${(0.65 * pulse).toFixed(3)})`);
          grad.addColorStop(0.4, `rgba(167, 139, 250, ${(0.28 * pulse).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(167, 139, 250, 0)');
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r * 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw traveling synaptic pulses
      if (!prefersReduced) {
        for (let i = pulses.length - 1; i >= 0; i--) {
          const p = pulses[i];
          p.t += dt * p.speed;
          if (p.t >= 1) {
            pulses.splice(i, 1);
            continue;
          }
          const px = p.x1 + (p.x2 - p.x1) * p.t;
          const py = p.y1 + (p.y2 - p.y1) * p.t;
          const op = Math.sin(p.t * Math.PI);

          const pg = ctx.createRadialGradient(px, py, 0, px, py, 9);
          if (p.gold) {
            pg.addColorStop(0, `rgba(255, 232, 148, ${(0.95 * op).toFixed(3)})`);
            pg.addColorStop(0.4, `rgba(247, 190, 13, ${(0.55 * op).toFixed(3)})`);
            pg.addColorStop(1, 'rgba(247, 190, 13, 0)');
          } else {
            pg.addColorStop(0, `rgba(225, 252, 255, ${(0.95 * op).toFixed(3)})`);
            pg.addColorStop(0.4, `rgba(56, 189, 248, ${(0.55 * op).toFixed(3)})`);
            pg.addColorStop(1, 'rgba(56, 189, 248, 0)');
          }
          ctx.fillStyle = pg;
          ctx.beginPath();
          ctx.arc(px, py, 9, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const startCanvas = () => {
      resize();
      window.addEventListener('resize', resize);
      parent?.addEventListener('pointermove', onPointerMove, { passive: true });
      parent?.addEventListener('pointerleave', onPointerLeave);
      lastTime = performance.now();
      rafId = requestAnimationFrame(drawFrame);
    };

    let startTimer: number | undefined;
    if (prefersReduced) {
      startCanvas();
    } else {
      startTimer = window.setTimeout(startCanvas, 2600);
    }

    return () => {
      if (startTimer !== undefined) window.clearTimeout(startTimer);
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      parent?.removeEventListener('pointermove', onPointerMove);
      parent?.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
