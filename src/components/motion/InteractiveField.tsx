import { useEffect, useRef } from 'react';

/**
 * Interactive architectural hairline/crosshair field.
 * Pure 2D canvas running at 60fps — dots gently repel/rotate toward the pointer
 * like a tactile drafting instrument, with zero neon glow or AI particle cheese.
 */
export function InteractiveField({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };
    const smoothPointer = { x: -9999, y: -9999 };

    interface NodePoint {
      bx: number;
      by: number;
      x: number;
      y: number;
      angle: number;
    }

    let nodes: NodePoint[] = [];

    const buildGrid = () => {
      const spacing = width < 640 ? 48 : 58;
      nodes = [];
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * spacing;
          const by = offsetY + r * spacing;
          nodes.push({ bx, by, x: bx, y: by, angle: 0 });
        }
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid();
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      pointer.vx = nx - pointer.x;
      pointer.vy = ny - pointer.y;
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    let time = 0;

    const render = () => {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        smoothPointer.x += (pointer.x - smoothPointer.x) * 0.14;
        smoothPointer.y += (pointer.y - smoothPointer.y) * 0.14;
      } else {
        // Gentle idle drift when mouse isn't hovering
        smoothPointer.x += (width * 0.72 + Math.cos(time * 0.6) * 120 - smoothPointer.x) * 0.02;
        smoothPointer.y += (height * 0.42 + Math.sin(time * 0.45) * 90 - smoothPointer.y) * 0.02;
      }

      const radius = width < 640 ? 130 : 210;

      // Subtle warm radial glow behind the cursor
      const grad = ctx.createRadialGradient(
        smoothPointer.x,
        smoothPointer.y,
        0,
        smoothPointer.x,
        smoothPointer.y,
        radius * 1.45,
      );
      grad.addColorStop(0, 'rgba(255, 77, 28, 0.085)');
      grad.addColorStop(0.45, 'rgba(235, 233, 225, 0.025)');
      grad.addColorStop(1, 'rgba(11, 11, 12, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const dx = n.bx - smoothPointer.x;
        const dy = n.by - smoothPointer.y;
        const dist = Math.hypot(dx, dy);

        let influence = 0;
        let targetX = n.bx;
        let targetY = n.by;
        let targetAngle = 0;

        if (!prefersReduced && dist < radius && dist > 0.001) {
          influence = 1 - dist / radius;
          const eased = influence * influence;
          const push = eased * 18;
          targetX = n.bx + (dx / dist) * push;
          targetY = n.by + (dy / dist) * push;
          targetAngle = Math.atan2(dy, dx);
        }

        n.x += (targetX - n.x) * 0.14;
        n.y += (targetY - n.y) * 0.14;
        n.angle = targetAngle;

        if (influence > 0.04) {
          // Draw rotated precision hairline tick near cursor
          const len = 3 + influence * 10;
          ctx.save();
          ctx.translate(n.x, n.y);
          ctx.rotate(n.angle);
          ctx.beginPath();
          ctx.moveTo(-len * 0.5, 0);
          ctx.lineTo(len * 0.5, 0);
          ctx.strokeStyle =
            influence > 0.55
              ? `rgba(255, 77, 28, ${0.25 + influence * 0.65})`
              : `rgba(235, 233, 225, ${0.14 + influence * 0.45})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.restore();
        } else {
          // Quiet architectural grid dot
          ctx.fillStyle = 'rgba(235, 233, 225, 0.13)';
          ctx.fillRect(n.x - 0.8, n.y - 0.8, 1.6, 1.6);
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
