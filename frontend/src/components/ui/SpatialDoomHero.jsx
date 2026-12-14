import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  MapPin,
  Maximize2,
  RotateCcw,
  Camera,
} from 'lucide-react';
import { DoomSpatialStage } from './DoomSpatialStage';
import { HeroAnalystMascot, NavCartoonAvatar, PhysicsAtomBadge } from './CartoonAnalystScenes';

const DoomThreeChamber = lazy(() => import('./DoomThreeChamber'));

const CAMERA_MODES = [
  { id: 'sovereign', label: 'Sovereign', keyHint: '1' },
  { id: 'arcane', label: 'Arcane', keyHint: '2' },
  { id: 'tactical', label: 'Tactical', keyHint: '3' },
];

/**
 * SpatialDoomHero
 * Dark Obsidian Spatial 3D Doctor Doom Landing Page (#home):
 * - 2-column side-by-side grid from md (>= 768px) so standard 900px–1366px laptops stay perfectly framed above the fold
 * - Compact vertical rhythm preventing navbar overlap or awkward vertical stacking
 * - Real-time WebGL Three.js r187 Chamber with dark Latverian emerald PBR lighting & interactive camera presets
 */
export function SpatialDoomHero({ profile, onOpenPortrait }) {
  const sectionRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const [cameraPreset, setCameraPreset] = useState('sovereign');
  const [webglReady, setWebglReady] = useState(false);
  const handleWebglReady = useCallback(() => setWebglReady(true), []);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const springX = useSpring(normX, { stiffness: 140, damping: 22, mass: 0.65 });
  const springY = useSpring(normY, { stiffness: 140, damping: 22, mass: 0.65 });

  const rotateY = useTransform(springX, [-1, 1], [-9, 9]);
  const rotateX = useTransform(springY, [-1, 1], [7, -7]);

  const glareX = useTransform(springX, [-1, 1], [15, 85]);
  const glareY = useTransform(springY, [-1, 1], [15, 85]);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(16, 185, 129, 0.14) 0%, rgba(6, 78, 59, 0.06) 34%, transparent 68%)`;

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
      className="min-h-[calc(100vh-92px)] flex items-center relative px-4 sm:px-6 md:px-8 pt-4 sm:pt-6 pb-10 sm:pb-12 overflow-x-clip spatial-scene"
    >
      {/* Real WebGL Three.js Dark Latverian Doctor Doom Chamber */}
      <Suspense fallback={<DoomSpatialStage mouseRef={mouseRef} />}>
        <DoomThreeChamber
          mouseRef={mouseRef}
          scrollRef={scrollRef}
          preset={cameraPreset}
          onReady={handleWebglReady}
        />
      </Suspense>

      {/* Spatial Corner Reticles */}
      <span className="absolute top-4 left-6 font-mono text-emerald-400/30 text-xs pointer-events-none select-none hidden md:block">┌</span>
      <span className="absolute bottom-4 left-6 font-mono text-emerald-400/30 text-xs pointer-events-none select-none hidden md:block">└</span>
      <span className="absolute top-4 right-6 font-mono text-emerald-400/30 text-xs pointer-events-none select-none hidden md:block">┐</span>
      <span className="absolute bottom-4 right-6 font-mono text-emerald-400/30 text-xs pointer-events-none select-none hidden md:block">┘</span>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 lg:gap-8 relative z-10 items-center">
        {/* LEFT COLUMN: Balanced Editorial Typography & CTAs (Side-by-side from md >= 768px) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-1 md:col-span-7 md:pr-4 lg:pr-8 relative z-20"
        >
          {/* Top Specialization Pill + Doctor Doom Mini Mascot */}
          <div className="flex flex-wrap items-center gap-2.5 mb-4 lg:mb-5">
            <div className="card-tag-pill inline-flex items-center gap-2 px-3.5 py-1 rounded-full spatial-glass-slab border border-emerald-400/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span className="font-label-caps text-[11px] sm:text-[12px] text-tertiary tracking-widest uppercase font-semibold">
                {profile.title}
              </span>
            </div>
            <HeroAnalystMascot />
          </div>

          {/* Crisp, Properly Scaled Hero Headline */}
          <h1 className="font-display-xl text-[32px] sm:text-[42px] md:text-[44px] lg:text-[58px] xl:text-[68px] font-extrabold text-on-surface leading-[1.06] mb-4 lg:mb-5 tracking-tight">
            HI, I&apos;M <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-tertiary to-secondary italic font-black uppercase py-0.5 pr-3">
              {profile.name}
            </span>
            <br />
            DATA <span className="font-light italic text-on-surface-variant">DRIVEN</span>
            <span className="text-emerald-400">.</span>
          </h1>

          <p className="font-body-lg text-[13.5px] sm:text-[14.5px] lg:text-[16px] text-on-surface-variant max-w-xl mb-6 lg:mb-7 leading-relaxed">
            {profile.description}
          </p>

          {/* Primary CTAs + Inline Compact 3D View Switcher */}
          <div className="flex flex-wrap gap-3 sm:gap-4 items-center">
            <motion.a
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#portfolio"
              className="inline-flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-full font-label-caps text-[12px] sm:text-[13px] uppercase tracking-wider font-bold text-white bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-700 border border-emerald-400/40 shadow-[0_10px_28px_rgba(4,47,36,0.65)] hover:border-emerald-300/70 transition-all duration-300"
            >
              <span>View Work</span>
              <ArrowRight size={16} />
            </motion.a>

            <motion.a
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="spatial-glass-slab text-on-surface px-5 sm:px-7 py-3 sm:py-3.5 rounded-full font-label-caps text-[12px] sm:text-[13px] uppercase tracking-wider font-semibold border border-emerald-400/35 hover:border-tertiary hover:text-tertiary transition-colors duration-300 flex items-center gap-2"
            >
              Let&apos;s Collaborate <ArrowRight size={16} />
            </motion.a>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Interactive Spatial 3D Multi-Plane Portrait Monolith */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-1 md:col-span-5 relative mt-2 md:mt-0 z-10 w-full max-w-[270px] sm:max-w-[300px] md:max-w-[275px] lg:max-w-[335px] xl:max-w-[360px] mx-auto md:ml-auto group pt-3 pb-2 spatial-scene"
        >
          <motion.div
            style={{ rotateX, rotateY }}
            className="relative w-full spatial-preserve"
          >
            {/* Z = -40px Deep Dark Emerald Shadow Aura */}
            <div
              style={{ transform: 'translateZ(-40px)' }}
              className="absolute -inset-4 rounded-[34px] bg-gradient-to-tr from-emerald-950/75 via-teal-950/45 to-amber-950/25 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
            />

            {/* Z = +52px Floating Top-Left Doctor Doom Crest Orb (Desktop/Tablet) */}
            <div
              style={{ transform: 'translateZ(52px)' }}
              className="hidden sm:flex items-center justify-center absolute -top-4 -left-4 z-40 p-1 rounded-full spatial-glass-slab border border-amber-400/45 shadow-[0_12px_28px_rgba(0,0,0,0.7)]"
            >
              <NavCartoonAvatar className="w-9 h-9 lg:w-11 lg:h-11 border-2 border-emerald-400/65" />
            </div>

            {/* Z = +48px Floating Top-Right Active Role Spatial Card (Desktop/Tablet) */}
            <div
              style={{ transform: 'translateZ(48px)' }}
              className="hidden sm:flex items-center gap-2 absolute -top-3 -right-3 lg:-right-5 z-40 px-3 py-1.5 rounded-2xl spatial-glass-slab border border-emerald-400/35"
            >
              <span className="w-6 h-6 lg:w-7 lg:h-7 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
                <Briefcase className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
              </span>
              <div className="leading-tight">
                <div className="font-mono text-[8px] lg:text-[9px] uppercase tracking-widest text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ACTIVE ROLE
                </div>
                <div className="text-[11px] lg:text-[12px] font-bold text-white">BRI • Danantara</div>
              </div>
            </div>

            {/* Z = 0px Core Metallic Emerald Monolith Frame */}
            <div className="relative p-[2px] rounded-[24px] sm:rounded-[26px] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_24px_rgba(6,78,59,0.35)]">
              <div className="absolute -inset-[40%] doom-halo-spin opacity-55 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none" />

              <div
                onClick={onOpenPortrait}
                className="relative w-full aspect-[3/4] rounded-[22px] sm:rounded-[24px] overflow-hidden bg-[#4d0919] flex items-center justify-center cursor-pointer"
              >
                {/* Live Specular Light Glare */}
                <motion.div
                  style={{ background: glareBg }}
                  className="absolute inset-0 z-20 pointer-events-none mix-blend-screen"
                />

                {/* Holographic Scanline */}
                <div className="animate-cyber-scan" />

                {/* Top Spatial HUD Pills */}
                <div className="absolute top-2.5 left-2.5 right-2.5 z-30 flex items-center justify-between pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/65 backdrop-blur-md border border-emerald-400/30 font-mono text-[9px] sm:text-[10px] text-emerald-300 font-semibold tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {webglReady ? 'WEBGL // 3D.RN' : 'SPATIAL // 3D.RN'}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/80 group-hover:text-emerald-300 group-hover:border-emerald-400/50 transition-all">
                    <Maximize2 className="w-3 h-3" />
                  </span>
                </div>

                <img
                  src="/nabhan-batik.png"
                  alt="Mochamad Rois Nabhan Portrait"
                  className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-700"
                />

                {/* Bottom Vignette & Location Strip */}
                <div className="absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-[#04110e]/95 via-[#04110e]/45 to-transparent pointer-events-none z-20" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 z-30 flex items-end justify-end pointer-events-none">
                  <div className="px-2.5 py-1 rounded-xl bg-black/70 backdrop-blur-md border border-emerald-400/25 text-right">
                    <div className="text-[10px] sm:text-[11px] font-bold text-white leading-tight flex items-center justify-end gap-1">
                      <MapPin className="w-3 h-3 text-emerald-400" />
                      South Jakarta
                    </div>
                    <div className="font-mono text-[8px] sm:text-[9px] text-emerald-300/85 tracking-wider uppercase">
                      VERIFIED PROFILE
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Z = +54px Floating Bottom-Left Physics Degree Card (Desktop/Tablet) */}
            <div
              style={{ transform: 'translateZ(54px)' }}
              className="hidden sm:flex absolute -bottom-3 -left-4 lg:-left-6 spatial-glass-slab px-3.5 py-2.5 rounded-2xl border border-emerald-400/35 z-40 items-center gap-2.5"
            >
              <PhysicsAtomBadge className="w-9 h-9 lg:w-10 lg:h-10" />
              <div>
                <div className="font-display-xl text-[22px] lg:text-[26px] font-black leading-none text-emerald-300">S.Si</div>
                <div className="font-label-caps text-[9px] lg:text-[10px] text-on-surface-variant uppercase tracking-wider mt-0.5">
                  Material Physics
                </div>
              </div>
            </div>
          </motion.div>

          {/* Compact 3D Camera Preset Bar tucked cleanly right under the portrait */}
          <div className="mt-5 flex justify-center">
            <div
              role="group"
              aria-label="3D Spatial Chamber Camera Views"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-zinc-950/75 backdrop-blur-md border border-emerald-400/20"
            >
              <span className="hidden sm:inline-flex items-center gap-1 px-1.5 font-mono text-[9px] uppercase tracking-widest text-zinc-400">
                <Camera className="w-3 h-3 text-emerald-400/80" />
                3D
              </span>
              {CAMERA_MODES.map((mode) => {
                const active = cameraPreset === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setCameraPreset(mode.id)}
                    className={`px-2.5 py-0.5 rounded-full font-mono text-[9.5px] uppercase tracking-wider transition-colors cursor-pointer ${
                      active
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 font-semibold'
                        : 'text-zinc-400 hover:text-white border border-transparent'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={handleResetView}
                title="Reset 3D View (R)"
                aria-label="Reset 3D Camera View"
                className="w-5 h-5 rounded-full hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-emerald-300 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-2.5 h-2.5" />
              </button>
            </div>
          </div>

          {/* Mobile-Safe Credentials Row */}
          <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:hidden">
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
    </section>
  );
}
