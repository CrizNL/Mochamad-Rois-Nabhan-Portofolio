import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  MapPin,
  Maximize2,
  ShieldCheck,
  Layers,
  Cpu,
  RotateCcw,
  Camera,
} from 'lucide-react';
import { DoomSpatialStage } from './DoomSpatialStage';
import { HeroAnalystMascot, NavCartoonAvatar, PhysicsAtomBadge } from './CartoonAnalystScenes';

const DoomThreeChamber = lazy(() => import('./DoomThreeChamber'));

const CAMERA_MODES = [
  { id: 'sovereign', label: 'Sovereign', keyHint: '1' },
  { id: 'arcane', label: 'Arcane Core', keyHint: '2' },
  { id: 'tactical', label: 'Tactical', keyHint: '3' },
];

/**
 * SpatialDoomHero
 * Spatial Web Design (Three.js r187 WebGL + Semantic HTML Layering) Doctor Doom Hero:
 * - Lazy-loaded WebGL Three.js Chamber with PBR Titanium/Gold Armillary, GLSL Arcane Portal,
 *   InstancedMesh 3D hex shards, and scroll-driven spatial camera motion
 * - Interactive Spatial Camera Presets (Sovereign / Arcane Core / Tactical / Reset + 1/2/3/R hotkeys)
 * - Zero React re-renders on pointer move or scroll (pure MotionValues + refs)
 * - Multi-plane CSS 3D portrait monolith with live specular glare & mobile-safe layout
 */
export function SpatialDoomHero({ profile, projectCount = 12, onOpenPortrait }) {
  const sectionRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const [cameraPreset, setCameraPreset] = useState('sovereign');
  const [webglReady, setWebglReady] = useState(false);
  const handleWebglReady = useCallback(() => setWebglReady(true), []);

  // Normalized pointer coordinates (-1 .. 1) driving 3D tilt & specular glare
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const springX = useSpring(normX, { stiffness: 150, damping: 22, mass: 0.6 });
  const springY = useSpring(normY, { stiffness: 150, damping: 22, mass: 0.6 });

  const rotateY = useTransform(springX, [-1, 1], [-11, 11]);
  const rotateX = useTransform(springY, [-1, 1], [9, -9]);

  const textShiftX = useTransform(springX, [-1, 1], [-6, 6]);
  const textShiftY = useTransform(springY, [-1, 1], [-4, 4]);

  const glareX = useTransform(springX, [-1, 1], [15, 85]);
  const glareY = useTransform(springY, [-1, 1], [15, 85]);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(16, 185, 129, 0.14) 0%, rgba(6, 78, 59, 0.06) 34%, transparent 68%)`;

  // Scroll-driven spatial camera depth ratio (0 .. 1 within Hero viewport)
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const h = Math.max(1, el.offsetHeight);
      scrollRef.current = Math.max(0, Math.min(1, window.scrollY / h));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keyboard accessibility for spatial camera presets (1 / 2 / 3 / R)
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === '1') setCameraPreset('sovereign');
      else if (e.key === '2') setCameraPreset('arcane');
      else if (e.key === '3') setCameraPreset('tactical');
      else if (e.key === 'r' || e.key === 'R') {
        setCameraPreset('sovereign');
        mouseRef.current = { x: 0, y: 0 };
        normX.set(0);
        normY.set(0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [normX, normY]);

  const handlePointerMove = (e) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));
    mouseRef.current = { x: clampedX, y: clampedY };
    normX.set(clampedX);
    normY.set(clampedY);
  };

  const handlePointerLeave = () => {
    mouseRef.current = { x: 0, y: 0 };
    normX.set(0);
    normY.set(0);
  };

  const handleResetView = () => {
    setCameraPreset('sovereign');
    mouseRef.current = { x: 0, y: 0 };
    normX.set(0);
    normY.set(0);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="min-h-[calc(100vh-92px)] flex flex-col justify-center relative px-4 sm:px-6 md:px-8 pt-6 sm:pt-10 pb-14 sm:pb-16 overflow-x-clip spatial-scene"
    >
      {/* Real WebGL Three.js Spatial 3D Doctor Doom Chamber (Lazy-Loaded with Canvas Fallback) */}
      <Suspense fallback={<DoomSpatialStage mouseRef={mouseRef} />}>
        <DoomThreeChamber
          mouseRef={mouseRef}
          scrollRef={scrollRef}
          preset={cameraPreset}
          onReady={handleWebglReady}
        />
      </Suspense>

      {/* Spatial Architectural Corner Reticles */}
      <span className="absolute top-6 left-6 font-mono text-emerald-400/35 text-xs pointer-events-none select-none hidden md:block">┌</span>
      <span className="absolute bottom-6 left-6 font-mono text-emerald-400/35 text-xs pointer-events-none select-none hidden md:block">└</span>
      <span className="absolute top-6 right-6 font-mono text-emerald-400/35 text-xs pointer-events-none select-none hidden md:block">┐</span>
      <span className="absolute bottom-6 right-6 font-mono text-emerald-400/35 text-xs pointer-events-none select-none hidden md:block">┘</span>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 relative z-10 items-center">
        {/* LEFT COLUMN: Semantic HTML Hero Typography & Spatial Glass Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-1 lg:col-span-7 lg:pr-6 relative z-20"
        >
          {/* Top Pill Row with Doctor Doom Mascot */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="card-tag-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full spatial-glass-slab border border-emerald-400/35">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              <span className="font-label-caps text-[11px] sm:text-[13px] text-tertiary tracking-widest uppercase font-semibold">
                {profile.title}
              </span>
            </div>
            <HeroAnalystMascot />
          </div>

          {/* Spatial Hero Headline */}
          <motion.div style={{ x: textShiftX, y: textShiftY }}>
            <h1 className="font-display-xl text-[34px] sm:text-[50px] lg:text-[62px] xl:text-[72px] font-extrabold text-on-surface leading-[1.06] mb-5 sm:mb-6 tracking-tight">
              HI, I&apos;M <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-tertiary to-secondary italic font-black uppercase py-1 pr-4 drop-shadow-[0_0_28px_rgba(16,185,129,0.28)]">
                {profile.name}
              </span>
              <br />
              DATA <span className="font-light italic text-on-surface-variant">DRIVEN</span>
              <span className="text-emerald-400">.</span>
            </h1>
          </motion.div>

          <p className="font-body-lg text-[14px] sm:text-[16px] lg:text-[17px] text-on-surface-variant max-w-xl mb-7 sm:mb-8 leading-relaxed">
            {profile.description}
          </p>

          {/* 3D Tactile Action Buttons */}
          <div className="flex flex-wrap gap-3.5 sm:gap-4 items-center mb-8 sm:mb-10">
            <motion.a
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#portfolio"
              className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-label-caps text-[13px] sm:text-[14px] uppercase tracking-wider font-bold text-white bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-700 border border-emerald-400/40 shadow-[0_12px_32px_rgba(4,47,36,0.65),inset_0_1px_0_rgba(255,255,255,0.2)] hover:border-emerald-300/70 hover:shadow-[0_14px_36px_rgba(16,185,129,0.28)] transition-all duration-300"
            >
              <span>View Work</span>
              <ArrowRight size={17} />
            </motion.a>

            <motion.a
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="spatial-glass-slab text-on-surface px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-label-caps text-[13px] sm:text-[14px] uppercase tracking-wider font-semibold border border-emerald-400/40 hover:border-tertiary hover:text-tertiary transition-colors duration-300 flex items-center gap-2"
            >
              Let&apos;s Collaborate <ArrowRight size={17} />
            </motion.a>
          </div>

          {/* Spatial 3D Floating Credentials Dock */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 max-w-xl">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className="spatial-glass-slab rounded-2xl p-3 sm:p-3.5 border border-emerald-400/20 hover:border-emerald-400/50 transition-colors"
            >
              <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider mb-1">
                <Cpu className="w-3 h-3 shrink-0" />
                <span className="truncate">Active Role</span>
              </div>
              <div className="text-[12px] sm:text-[14px] font-bold text-white leading-tight truncate">BRI • Danantara</div>
              <div className="text-[10px] sm:text-[11px] text-zinc-400 mt-0.5 truncate">Data Analyst</div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className="spatial-glass-slab rounded-2xl p-3 sm:p-3.5 border border-tertiary/20 hover:border-tertiary/50 transition-colors"
            >
              <div className="flex items-center gap-1.5 text-tertiary font-mono text-[9px] sm:text-[10px] uppercase tracking-wider mb-1">
                <ShieldCheck className="w-3 h-3 shrink-0" />
                <span className="truncate">Licensed</span>
              </div>
              <div className="text-[12px] sm:text-[14px] font-bold text-white leading-tight truncate">BNSP Web Dev</div>
              <div className="text-[10px] sm:text-[11px] text-zinc-400 mt-0.5 truncate">SKKNI Certified</div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className="spatial-glass-slab rounded-2xl p-3 sm:p-3.5 border border-amber-400/20 hover:border-amber-400/50 transition-colors"
            >
              <div className="flex items-center gap-1.5 text-amber-300 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider mb-1">
                <Layers className="w-3 h-3 shrink-0" />
                <span className="truncate">Showcase</span>
              </div>
              <div className="text-[12px] sm:text-[14px] font-bold text-white leading-tight truncate">{projectCount} Projects</div>
              <div className="text-[10px] sm:text-[11px] text-zinc-400 mt-0.5 truncate">AI • Data • Web</div>
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Interactive Spatial 3D Multi-Plane Portrait Monolith */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-1 lg:col-span-5 relative mt-4 lg:mt-0 z-10 w-full max-w-[300px] sm:max-w-[350px] lg:max-w-[375px] mx-auto lg:ml-auto group pt-3 sm:pt-5 pb-2 sm:pb-6 spatial-scene"
        >
          <motion.div
            style={{ rotateX, rotateY }}
            className="relative w-full spatial-preserve"
          >
            {/* Z = -42px Deep Dark Emerald Shadow Aura Backdrop */}
            <div
              style={{ transform: 'translateZ(-42px)' }}
              className="absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-emerald-950/70 via-teal-950/45 to-amber-950/25 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
            />

            {/* Z = +58px Floating Top-Left Spatial Doctor Doom Crest Orb (Desktop/Tablet) */}
            <div
              style={{ transform: 'translateZ(58px)' }}
              className="hidden sm:flex items-center justify-center absolute -top-5 -left-5 z-40 p-1.5 rounded-full spatial-glass-slab border border-amber-400/50 shadow-[0_14px_34px_rgba(0,0,0,0.65),0_0_24px_rgba(16,185,129,0.35)]"
            >
              <NavCartoonAvatar className="w-11 h-11 border-2 border-emerald-400/70" />
            </div>

            {/* Z = +54px Floating Top-Right Active Role Spatial Slab (Desktop/Tablet) */}
            <div
              style={{ transform: 'translateZ(54px)' }}
              className="hidden sm:flex items-center gap-2.5 absolute -top-3 -right-4 lg:-right-6 z-40 px-3.5 py-2 rounded-2xl spatial-glass-slab border border-emerald-400/40"
            >
              <span className="w-7 h-7 rounded-xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-300">
                <Briefcase className="w-3.5 h-3.5" />
              </span>
              <div className="leading-tight">
                <div className="font-mono text-[9px] uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ACTIVE ROLE
                </div>
                <div className="text-[12px] font-bold text-white">BRI • Danantara</div>
              </div>
            </div>

            {/* Z = 0px Core Metallic Emerald Monolith Frame */}
            <div className="relative p-[2px] rounded-[26px] sm:rounded-[28px] overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.85),0_0_28px_rgba(6,78,59,0.35)]">
              <div className="absolute -inset-[40%] doom-halo-spin opacity-55 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none" />

              <div
                onClick={onOpenPortrait}
                className="relative w-full aspect-[3/4] rounded-[24px] sm:rounded-[26px] overflow-hidden bg-[#4d0919] flex items-center justify-center cursor-pointer"
              >
                {/* Live 3D Specular Light Glare Tracking Pointer */}
                <motion.div
                  style={{ background: glareBg }}
                  className="absolute inset-0 z-20 pointer-events-none mix-blend-screen"
                />

                {/* Animated Emerald Holographic Scanline */}
                <div className="animate-cyber-scan" />

                {/* Top Spatial HUD Pills */}
                <div className="absolute top-3 left-3 right-3 z-30 flex items-center justify-between pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-emerald-400/30 font-mono text-[10px] text-emerald-300 font-semibold tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {webglReady ? 'WEBGL // 3D.RN' : 'SPATIAL // 3D.RN'}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/80 group-hover:text-emerald-300 group-hover:border-emerald-400/50 group-hover:scale-110 transition-all">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Portrait Image */}
                <img
                  src="/nabhan-batik.png"
                  alt="Mochamad Rois Nabhan Portrait"
                  className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-700"
                />

                {/* Bottom Emerald Vignette & Verified Strip */}
                <div className="absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-t from-[#04110e]/95 via-[#04110e]/45 to-transparent pointer-events-none z-20" />
                <div className="absolute bottom-3 left-3 right-3 z-30 flex items-end justify-end pointer-events-none">
                  <div className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-black/70 backdrop-blur-md border border-emerald-400/25 text-right">
                    <div className="text-[11px] font-bold text-white leading-tight flex items-center justify-end gap-1.5">
                      <MapPin className="w-3 h-3 text-emerald-400" />
                      South Jakarta
                    </div>
                    <div className="font-mono text-[9px] text-emerald-300/90 tracking-wider uppercase">
                      VERIFIED PROFILE
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Z = +60px Floating Bottom-Left Physics Degree Spatial Card (Desktop/Tablet) */}
            <div
              style={{ transform: 'translateZ(60px)' }}
              className="hidden sm:flex absolute -bottom-4 -left-6 lg:-left-8 spatial-glass-slab px-4 py-3.5 rounded-2xl border border-emerald-400/40 z-40 items-center gap-3.5"
            >
              <PhysicsAtomBadge className="w-11 h-11" />
              <div>
                <div className="font-display-xl text-[28px] font-black leading-none text-emerald-300">S.Si</div>
                <div className="font-label-caps text-[11px] text-on-surface-variant uppercase tracking-wider mt-1">
                  Material Physics
                </div>
              </div>
            </div>
          </motion.div>

          {/* Mobile-Safe Credentials Row */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:hidden">
            <div className="spatial-glass-slab px-3 py-2.5 rounded-2xl border border-emerald-400/30 flex items-center gap-2.5">
              <PhysicsAtomBadge className="w-9 h-9" />
              <div className="min-w-0">
                <div className="font-display-xl text-[20px] font-black leading-none text-emerald-300">S.Si</div>
                <div className="font-label-caps text-[9px] text-on-surface-variant uppercase tracking-wider mt-0.5 truncate">
                  Material Physics
                </div>
              </div>
            </div>
            <div className="spatial-glass-slab px-3 py-2.5 rounded-2xl border border-emerald-400/30 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shrink-0">
                <Briefcase className="w-4 h-4" />
              </span>
              <div className="min-w-0 leading-tight">
                <div className="font-mono text-[8px] uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ACTIVE
                </div>
                <div className="text-[11px] font-bold text-white truncate mt-0.5">BRI • Danantara</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Spatial 3D Camera Preset Control Bar (Semantic HTML over WebGL + Keyboard 1/2/3/R) */}
      <div className="max-w-7xl mx-auto w-full mt-8 sm:mt-10 relative z-20 flex justify-center lg:justify-end">
        <div
          role="group"
          aria-label="3D Spatial Chamber Camera Views"
          className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full spatial-glass-slab border border-emerald-400/25"
        >
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 font-mono text-[10px] uppercase tracking-widest text-emerald-300/85">
            <Camera className="w-3 h-3 text-emerald-400" />
            3D View
          </span>
          {CAMERA_MODES.map((mode) => {
            const active = cameraPreset === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setCameraPreset(mode.id)}
                className={`px-3 py-1 rounded-full font-mono text-[10px] sm:text-[11px] uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-emerald-400/20 text-emerald-200 border border-emerald-400/50 shadow-[0_0_14px_rgba(16,185,129,0.28)] font-bold'
                    : 'text-zinc-400 hover:text-white border border-transparent'
                }`}
              >
                <span>{mode.label}</span>
                <kbd className="hidden md:inline-block text-[9px] px-1 rounded bg-white/5 text-zinc-400">
                  {mode.keyHint}
                </kbd>
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleResetView}
            title="Reset 3D View (R)"
            aria-label="Reset 3D Camera View"
            className="w-7 h-7 rounded-full bg-white/[0.04] hover:bg-emerald-400/15 border border-white/10 hover:border-emerald-400/40 flex items-center justify-center text-zinc-400 hover:text-emerald-300 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
