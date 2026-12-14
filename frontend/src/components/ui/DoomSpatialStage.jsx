import { useEffect, useRef } from 'react';

/**
 * DoomSpatialStage
 * Lightweight 60fps 3D perspective projection canvas + CSS 3D architectural floor grid
 * creating a Latverian Doctor Doom Spatial 3D Command Chamber behind the Hero content.
 *
 * Features:
 * - True 3D (x, y, z) rotating arcane armillary gyroscope rings behind the portrait side
 * - Z-depth floating emerald/cyan embers & hexagonal data shards with smooth cursor parallax
 * - 3D perspective glowing floor grid with radial depth fog
 * - Auto-pauses via IntersectionObserver when offscreen & respects prefers-reduced-motion
 */
export function DoomSpatialStage({ mouseRef }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId;
    let visible = true;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 1;
    let height = 1;
    const smoothMouse = { x: 0, y: 0 };

    // Deterministic pseudo-random helper for consistent aesthetics
    const rand = (seed) => {
      const v = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
      return v - Math.floor(v);
    };

    // 3D floating emerald embers & hexagonal shards
    const particles = Array.from({ length: 68 }, (_, i) => ({
      x: (rand(i + 1) - 0.5) * 1600,
      y: (rand(i + 101) - 0.5) * 950,
      z: rand(i + 201) * 900 + 120,
      vz: 0.35 + rand(i + 301) * 0.65,
      vy: -0.15 - rand(i + 401) * 0.35,
      size: 1.5 + rand(i + 501) * 3.4,
      isHex: i % 4 === 0,
      isGold: i % 11 === 0,
      phase: rand(i + 601) * Math.PI * 2,
    }));

    // 3D armillary arcane rings (radius, tiltX, tiltY, speed, color, dashed)
    const rings = [
      { r: 235, rx: 0.95, ry: 0.35, speed: 0.0045, color: 'rgba(60, 221, 199, 0.34)', dots: 36, hexMarks: true },
      { r: 190, rx: -0.68, ry: 0.72, speed: -0.006, color: 'rgba(16, 185, 129, 0.42)', dots: 28, hexMarks: false },
      { r: 285, rx: 0.42, ry: -0.58, speed: 0.0028, color: 'rgba(251, 191, 36, 0.22)', dots: 24, hexMarks: false },
    ];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = (x, y, z, cx, cy, focal = 680) => {
      const depth = Math.max(80, z + focal);
      const scale = focal / depth;
      return {
        x: cx + x * scale,
        y: cy + y * scale,
        scale,
      };
    };

    const drawHexagon = (x, y, r, rot) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i += 1) {
        const angle = rot + (i * Math.PI) / 3;
        const px = x + Math.cos(angle) * r;
        const py = y + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    let t = 0;

    const renderFrame = () => {
      t += reduceMotion ? 0 : 1;

      // Smoothly ease cursor influence (zero React re-renders)
      const target = mouseRef?.current || { x: 0, y: 0 };
      smoothMouse.x += (target.x - smoothMouse.x) * 0.06;
      smoothMouse.y += (target.y - smoothMouse.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Anchor 3D Latverian Arcane Armillary behind right-side portrait on desktop, centered on mobile
      const isDesktop = width >= 1024;
      const ringCenterX = isDesktop ? width * 0.72 + smoothMouse.x * 26 : width * 0.5 + smoothMouse.x * 14;
      const ringCenterY = isDesktop ? height * 0.46 + smoothMouse.y * 20 : height * 0.58 + smoothMouse.y * 12;

      // Soft volumetric emerald chamber glow
      const radial = ctx.createRadialGradient(
        ringCenterX,
        ringCenterY,
        15,
        ringCenterX,
        ringCenterY,
        isDesktop ? 420 : 280
      );
      radial.addColorStop(0, 'rgba(16, 185, 129, 0.20)');
      radial.addColorStop(0.45, 'rgba(60, 221, 199, 0.07)');
      radial.addColorStop(1, 'rgba(9, 13, 14, 0)');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      // Draw 3D rotating arcane rings
      const ringScaleFactor = isDesktop ? 1 : 0.72;
      for (let rIdx = 0; rIdx < rings.length; rIdx += 1) {
        const ring = rings[rIdx];
        const radius = ring.r * ringScaleFactor;
        const rotX = ring.rx + smoothMouse.y * 0.35 + Math.sin(t * 0.008 + rIdx) * 0.08;
        const rotY = ring.ry + smoothMouse.x * 0.45 + t * ring.speed;

        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);

        ctx.beginPath();
        const steps = 64;
        for (let s = 0; s <= steps; s += 1) {
          const theta = (s / steps) * Math.PI * 2;
          const x0 = Math.cos(theta) * radius;
          const y0 = Math.sin(theta) * radius;
          // Rotate X then Y
          const y1 = y0 * cosX;
          const z1 = y0 * sinX;
          const x2 = x0 * cosY + z1 * sinY;
          const z2 = -x0 * sinY + z1 * cosY;
          const p = project(x2, y1, z2 + 120, ringCenterX, ringCenterY);
          if (s === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = rIdx === 1 ? 1.8 : 1.25;
        ctx.stroke();

        // Orbiting glowing arcane nodes along ring
        for (let d = 0; d < ring.dots; d += 4) {
          const theta = (d / ring.dots) * Math.PI * 2 + t * ring.speed * 1.6;
          const x0 = Math.cos(theta) * radius;
          const y0 = Math.sin(theta) * radius;
          const y1 = y0 * cosX;
          const z1 = y0 * sinX;
          const x2 = x0 * cosY + z1 * sinY;
          const z2 = -x0 * sinY + z1 * cosY;
          const p = project(x2, y1, z2 + 120, ringCenterX, ringCenterY);

          const alpha = Math.max(0.12, Math.min(0.9, p.scale * 0.72));
          ctx.fillStyle = ring.hexMarks
            ? `rgba(98, 250, 227, ${alpha})`
            : rIdx === 2
              ? `rgba(251, 191, 36, ${alpha * 0.85})`
              : `rgba(52, 211, 153, ${alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(1.2, 2.3 * p.scale), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw Z-depth floating emerald embers & hex data shards
      const stageCenterX = width * 0.5;
      const stageCenterY = height * 0.5;

      for (let i = 0; i < particles.length; i += 1) {
        const pt = particles[i];
        if (!reduceMotion) {
          pt.z -= pt.vz;
          pt.y += pt.vy;
          if (pt.z < 90) {
            pt.z = 980;
            pt.y = (rand(i + t * 0.01) - 0.5) * 900;
          }
          if (pt.y < -520) {
            pt.y = 520;
          }
        }

        const parallaxX = pt.x + smoothMouse.x * (720 / pt.z) * 26;
        const parallaxY = pt.y + smoothMouse.y * (720 / pt.z) * 18;
        const p = project(parallaxX, parallaxY, pt.z, stageCenterX, stageCenterY, 560);

        if (p.x < -30 || p.x > width + 30 || p.y < -30 || p.y > height + 30) continue;

        const twinkle = 0.65 + 0.35 * Math.sin(t * 0.04 + pt.phase);
        const alpha = Math.min(0.82, Math.max(0.08, p.scale * 0.75)) * twinkle;
        const r = Math.max(1, pt.size * p.scale);

        if (pt.isHex) {
          drawHexagon(p.x, p.y, r * 2.1, t * 0.012 + pt.phase);
          ctx.strokeStyle = pt.isGold
            ? `rgba(251, 191, 36, ${alpha})`
            : `rgba(60, 221, 199, ${alpha})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        } else {
          ctx.fillStyle = pt.isGold
            ? `rgba(251, 191, 36, ${alpha})`
            : `rgba(52, 211, 153, ${alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (visible && !reduceMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const start = () => {
      if (rafId !== undefined || !visible) return;
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const stop = () => {
      if (rafId === undefined) return;
      window.cancelAnimationFrame(rafId);
      rafId = undefined;
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) renderFrame();
    });
    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible) start();
      else stop();
    });

    resize();
    if (reduceMotion) renderFrame();
    else start();
    ro.observe(container);
    io.observe(container);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
    };
  }, [mouseRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      {/* Subtle Architectural Cyber Grid Backdrop */}
      <div className="absolute inset-0 cyber-grid opacity-30" />

      {/* True 3D Perspective Latverian Holo-Floor Grid */}
      <div className="absolute inset-x-[-20%] bottom-[-6%] h-[46%] overflow-hidden opacity-45 [mask-image:radial-gradient(ellipse_75%_80%_at_50%_75%,black_25%,transparent_80%)]">
        <div className="w-full h-[220%] spatial-floor-grid" />
      </div>

      {/* Volumetric Emerald Top-Right Chamber Spotlight */}
      <div className="absolute -top-24 right-[-10%] w-[620px] h-[520px] rounded-full bg-emerald-500/15 blur-[130px]" />
      <div className="absolute bottom-[-12%] left-[-8%] w-[480px] h-[420px] rounded-full bg-tertiary/10 blur-[120px]" />

      {/* 60fps 3D Armillary & Particle Depth Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* Bottom Edge Seam Blend into Next Section */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background via-background/60 to-transparent" />
    </div>
  );
}
