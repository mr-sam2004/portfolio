import { useEffect, useRef, useState } from 'react';

interface SkillConstellationProps {
  skills: string[];
}

interface SpherePoint {
  label: string;
  x: number;
  y: number;
  z: number;
}

/**
 * Interactive 3D-projected monochrome + vermilion editorial skill sphere.
 * Responds to pointer hover velocity and click-drag momentum.
 */
export function SkillConstellation({ skills }: SkillConstellationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rendered, setRendered] = useState<
    { label: string; x: number; y: number; scale: number; opacity: number; front: boolean }[]
  >([]);
  const rotRef = useRef({ x: 0.25, y: 0, vx: 0.0022, vy: 0.0042 });
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });
  const hoverVelRef = useRef<{ vx: number; vy: number; inside: boolean }>({
    vx: 0,
    vy: 0,
    inside: false,
  });

  useEffect(() => {
    const count = skills.length;
    const basePoints: SpherePoint[] = skills.map((label, i) => {
      // Fibonacci sphere distribution for even spacing
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        label,
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
      };
    });

    let rafId = 0;

    const tick = () => {
      const el = containerRef.current;
      const radius = el ? Math.min(el.clientWidth, el.clientHeight) * 0.37 : 155;

      const rot = rotRef.current;
      if (!dragRef.current.active) {
        if (hoverVelRef.current.inside) {
          rot.vx += (hoverVelRef.current.vx - rot.vx) * 0.06;
          rot.vy += (hoverVelRef.current.vy - rot.vy) * 0.06;
        } else {
          // Relax back toward gentle ambient spin
          rot.vx += (0.0012 - rot.vx) * 0.02;
          rot.vy += (0.0038 - rot.vy) * 0.02;
        }
      } else {
        rot.vx *= 0.92;
        rot.vy *= 0.92;
      }

      rot.x += rot.vx;
      rot.y += rot.vy;

      const cosX = Math.cos(rot.x);
      const sinX = Math.sin(rot.x);
      const cosY = Math.cos(rot.y);
      const sinY = Math.sin(rot.y);

      const projected = basePoints.map((p) => {
        // Rotate around Y
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        // Rotate around X
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const perspective = 1 / (1 - z2 * 0.36);
        const normZ = (z2 + 1) / 2; // 0 (back) -> 1 (front)

        return {
          label: p.label,
          x: x1 * radius * perspective,
          y: y2 * radius * perspective,
          scale: 0.72 + normZ * 0.42,
          opacity: 0.22 + normZ * 0.78,
          front: z2 > 0.48,
        };
      });

      setRendered(projected);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [skills]);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.lastX;
      const dy = e.clientY - dragRef.current.lastY;
      rotRef.current.y += dx * 0.008;
      rotRef.current.x -= dy * 0.008;
      rotRef.current.vy = dx * 0.0025;
      rotRef.current.vx = -dy * 0.0025;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
      return;
    }

    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    hoverVelRef.current = {
      vx: -ny * 0.022,
      vy: nx * 0.028,
      inside: true,
    };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const onPointerLeave = () => {
    dragRef.current.active = false;
    hoverVelRef.current.inside = false;
  };

  return (
    <div
      ref={containerRef}
      data-cursor="DRAG"
      onPointerMove={onPointerMove}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerLeave}
      className="relative flex h-[360px] w-full touch-none items-center justify-center overflow-hidden rounded-2xl border border-hairline bg-[#101012] select-none sm:h-[420px]"
    >
      {/* Faint concentric editorial rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[74%] aspect-square rounded-full border border-dashed border-[#ebe9e1]/[0.07]" />
        <div className="absolute h-[48%] aspect-square rounded-full border border-[#ebe9e1]/[0.05]" />
        <div className="absolute h-px w-[78%] bg-[#ebe9e1]/[0.04]" />
        <div className="absolute h-[78%] w-px bg-[#ebe9e1]/[0.04]" />
      </div>

      {/* Corner index label */}
      <span className="pointer-events-none absolute left-5 top-4 font-mono text-[10px] tracking-[0.2em] text-[#5e5d58]">
        STACK.SPHERE / DRAG TO ORBIT
      </span>
      <span className="pointer-events-none absolute bottom-4 right-5 font-mono text-[10px] tracking-[0.2em] text-[#5e5d58]">
        {String(skills.length).padStart(2, '0')} NODES
      </span>

      {/* Projected nodes */}
      <div className="relative h-0 w-0">
        {rendered.map((node) => (
          <span
            key={node.label}
            style={{
              transform: `translate(-50%, -50%) translate3d(${node.x}px, ${node.y}px, 0) scale(${node.scale})`,
              opacity: node.opacity,
              zIndex: Math.round(node.opacity * 10),
            }}
            className={`pointer-events-none absolute whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[11px] tracking-[0.06em] transition-colors ${
              node.front
                ? 'border-[#ff4d1c]/55 bg-[#181210]/90 text-[#ebe9e1]'
                : 'border-[#ebe9e1]/12 bg-[#141416]/75 text-[#9a988f]'
            }`}
          >
            {node.label}
          </span>
        ))}
      </div>
    </div>
  );
}
