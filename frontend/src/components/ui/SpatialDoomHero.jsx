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
import { HeroAnalystMascot, PhysicsAtomBadge } from './CartoonAnalystScenes';

const DoomThreeChamber = lazy(() => import('./DoomThreeChamber'));

const CAMERA_MODES = [
  { id: 'sovereign', label: 'Sovereign', keyHint: '1' },
  { id: 'arcane', label: 'Arcane', keyHint: '2' },
  { id: 'tactical', label: 'Tactical', keyHint: '3' },
];

/**
 * SpatialDoomHero
 * Refined, restrained Spatial 3D Doctor Doom Landing Page (#home):
 * - Rock-solid typography (zero distracting text shift)
 * - Gentle luxury 3D tilt (±4.5deg) and whisper-soft specular glare on portrait monolith
 * - Decluttered portrait framing (keeps focus on portrait + S.Si badge + clean location)
 * - Calm WebGL Three.js spatial chamber behind with discreet 3D View presets
 */
export function SpatialDoomHero({ profile, projectCount = 12, onOpenPortrait }) {
  const sectionRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const [cameraPreset, setCameraPreset] = useState('sovereign');
  const handleWebglReady = useCallback(() => {}, []);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  // Restrained, weighty spring physics for calm luxury feel
  const springX = useSpring(normX, { stiffness: 110, damping: 24, mass: 0.8 });
  const springY = useSpring(normY, { stiffness: 110, damping: 24, mass: 0.8 });

  const rotateY = useTransform(springX, [-1, 1], [-4.5, 4.5]);
  const rotateX = useTransform(springY, [-1, 1], [3.5, -3.5]);

  const glareX = useTransform(springX, [-1, 1], [20, 80]);
  const glareY = useTransform(springY, [-1, 1], [20, 80]);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(98, 250, 227, 0.10) 0%, transparent 60%)`;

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
      className="min-h-[calc(100vh-92px)] flex flex-col justify-center relative px-4 sm:px-6 md:px-8 pt-6 sm:pt-10 pb-14 sm:pb-16 overflow-x-clip spatial-scene"
    >
      {/* Calm Real-Time WebGL Three.js Spatial 3D Backdrop */}
      <Suspense fallback={<DoomSpatialStage mouseRef={mouseRef} />}>
        <DoomThreeChamber
          mouseRef={mouseRef}
          scrollRef={scrollRef}
          preset={cameraPreset}
          onReady={handleWebglReady}
        />
      </Suspense>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 relative z-10 items-center">
        {/* LEFT COLUMN: Crisp Editorial Hero Typography & Credentials */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-1 lg:col-span-7 lg:pr-6 relative z-20"
        >
          {/* Specialization Pill + Doctor Doom Mascot */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full spatial-glass-slab border border-emerald-400/25">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="font-label-caps text-[11px] sm:text-[13px] text-tertiary tracking-widest uppercase font-semibold">
                {profile.title}
              </span>
            </div>
            <HeroAnalystMascot />
          </div>

          <h1 className="font-display-xl text-[34px] sm:text-[50px] lg:text-[62px] xl:text-[72px] font-extrabold text-on-surface leading-[1.06] mb-5 sm:mb-6 tracking-tight">
            HI, I&apos;M <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-tertiary to-secondary italic font-black uppercase py-1 pr-4">
              {profile.name}
            </span>
            <br />
            DATA <span className="font-light italic text-on-surface-variant">DRIVEN</span>
            <span className="text-emerald-400">.</span>
          </h1>

          <p className="font-body-lg text-[14px] sm:text-[16px] lg:text-[17px] text-on-surface-variant max-w-xl mb-7 sm:mb-8 leading-relaxed">
            {profile.description}
          </p>

          {/* Balanced Action Buttons */}
          <div className="flex flex-wrap gap-3.5 sm:gap-4 items-center mb-8 sm:mb-10">
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-full font-label-caps text-[13px] sm:text-[14px] uppercase tracking-wider font-bold text-zinc-950 bg-gradient-to-r from-emerald-400 to-tertiary hover:brightness-105 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_8px_24px_rgba(16,185,129,0.25)]"
            >
              <span>View Work</span>
              <ArrowRight size={17} />
            </a>

            <a
              href="#contact"
              className="spatial-glass-slab text-on-surface px-6 sm:px-8 py-3.5 rounded-full font-label-caps text-[13px] sm:text-[14px] uppercase tracking-wider font-semibold border border-white/15 hover:border-emerald-400/50 hover:text-tertiary hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2"
            >
              Let&apos;s Collaborate <ArrowRight size={17} />
            </a>
          </div>

          {/* Clean Spatial Credentials Strip */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 max-w-xl">
            <div className="spatial-glass-slab rounded-2xl p-3 sm:p-3.5 border border-white/10 hover:border-emerald-400/35 transition-colors">
              <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider mb-1">
                <Cpu className="w-3 h-3 shrink-0" />
                <span className="truncate">Active Role</span>
              </div>
              <div className="text-[12px] sm:text-[14px] font-bold text-white leading-tight truncate">BRI • Danantara</div>
              <div className="text-[10px] sm:text-[11px] text-zinc-400 mt-0.5 truncate">Data Analyst</div>
            </div>

            <div className="spatial-glass-slab rounded-2xl p-3 sm:p-3.5 border border-white/10 hover:border-tertiary/35 transition-colors">
              <div className="flex items-center gap-1.5 text-tertiary font-mono text-[9px] sm:text-[10px] uppercase tracking-wider mb-1">
                <ShieldCheck className="w-3 h-3 shrink-0" />
                <span className="truncate">Licensed</span>
              </div>
              <div className="text-[12px] sm:text-[14px] font-bold text-white leading-tight truncate">BNSP Web Dev</div>
              <div className="text-[10px] sm:text-[11px] text-zinc-400 mt-0.5 truncate">SKKNI Certified</div>
            </div>

            <div className="spatial-glass-slab rounded-2xl p-3 sm:p-3.5 border border-white/10 hover:border-amber-400/35 transition-colors">
              <div className="flex items-center gap-1.5 text-amber-300 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider mb-1">
                <Layers className="w-3 h-3 shrink-0" />
                <span className="truncate">Showcase</span>
              </div>
              <div className="text-[12px] sm:text-[14px] font-bold text-white leading-tight truncate">{projectCount} Projects</div>
              <div className="text-[10px] sm:text-[11px] text-zinc-400 mt-0.5 truncate">AI • Data • Web</div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Clean, Luxury Spatial 3D Portrait Monolith */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-1 lg:col-span-5 relative mt-4 lg:mt-0 z-10 w-full max-w-[300px] sm:max-w-[345px] lg:max-w-[365px] mx-auto lg:ml-auto group pt-2 pb-2 sm:pb-4 spatial-scene"
        >
          <motion.div
            style={{ rotateX, rotateY }}
            className="relative w-full spatial-preserve"
          >
            {/* Subtle Ambient Emerald Rim Glow */}
            <div
              style={{ transform: 'translateZ(-28px)' }}
              className="absolute -inset-3 rounded-[32px] bg-gradient-to-tr from-emerald-500/20 via-tertiary/10 to-transparent blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-700 pointer-events-none"
            />

            {/* Clean Brushed-Emerald Monolith Frame */}
            <div
              onClick={onOpenPortrait}
              className="relative w-full aspect-[3/4] rounded-[24px] sm:rounded-[26px] overflow-hidden bg-[#4d0919] border border-emerald-400/30 group-hover:border-emerald-400/55 shadow-[0_24px_60px_rgba(0,0,0,0.65)] flex items-center justify-center cursor-pointer transition-colors duration-500"
            >
              {/* Whisper-soft Specular Glass Glare */}
              <motion.div
                style={{ background: glareBg }}
                className="absolute inset-0 z-20 pointer-events-none"
              />

              {/* Subtle Top-Right Expand Cue */}
              <div className="absolute top-3.5 right-3.5 z-30 pointer-events-none">
                <span className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/75 group-hover:text-emerald-300 group-hover:border-emerald-400/45 transition-all">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>

              {/* Portrait Image */}
              <img
                src="/nabhan-batik.png"
                alt="Mochamad Rois Nabhan Portrait"
                className="w-full h-full object-contain object-center group-hover:scale-[1.02] transition-transform duration-700"
              />

              {/* Clean Bottom Vignette & Location Caption */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none z-20" />
              <div className="absolute bottom-3.5 right-3.5 z-30 pointer-events-none">
                <div className="px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-right">
                  <div className="text-[11px] font-semibold text-white leading-tight flex items-center justify-end gap-1.5">
                    <MapPin className="w-3 h-3 text-emerald-400" />
                    South Jakarta
                  </div>
                </div>
              </div>
            </div>

            {/* Single Refined Floating Physics Degree Card (Desktop/Tablet, Z = +28px) */}
            <div
              style={{ transform: 'translateZ(28px)' }}
              className="hidden sm:flex absolute -bottom-4 -left-5 spatial-glass-slab px-4 py-3 rounded-2xl border border-white/12 z-30 items-center gap-3"
            >
              <PhysicsAtomBadge className="w-10 h-10" />
              <div>
                <div className="font-display-xl text-[24px] font-black leading-none text-emerald-300">S.Si</div>
                <div className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-wider mt-1">
                  Material Physics
                </div>
              </div>
            </div>
          </motion.div>

          {/* Mobile-Safe Credentials Row */}
          <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:hidden">
            <div className="spatial-glass-slab px-3 py-2.5 rounded-2xl border border-white/10 flex items-center gap-2.5">
              <PhysicsAtomBadge className="w-9 h-9" />
              <div className="min-w-0">
                <div className="font-display-xl text-[20px] font-black leading-none text-emerald-300">S.Si</div>
                <div className="font-label-caps text-[9px] text-on-surface-variant uppercase tracking-wider mt-0.5 truncate">
                  Material Physics
                </div>
              </div>
            </div>
            <div className="spatial-glass-slab px-3 py-2.5 rounded-2xl border border-white/10 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center text-emerald-300 shrink-0">
                <Briefcase className="w-4 h-4" />
              </span>
              <div className="min-w-0 leading-tight">
                <div className="font-mono text-[8px] uppercase tracking-wider text-emerald-400">ACTIVE</div>
                <div className="text-[11px] font-bold text-white truncate mt-0.5">BRI • Danantara</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Discreet Spatial 3D Camera Preset Bar (Subtle, Low-Profile) */}
      <div className="max-w-7xl mx-auto w-full mt-8 sm:mt-10 relative z-20 flex justify-center lg:justify-end">
        <div
          role="group"
          aria-label="3D Spatial Chamber Camera Views"
          className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-zinc-950/60 backdrop-blur-md border border-white/10 opacity-75 hover:opacity-100 transition-opacity"
        >
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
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
                className={`px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                  active
                    ? 'bg-emerald-400/15 text-emerald-300 border border-emerald-400/35 font-semibold'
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
            className="w-6 h-6 rounded-full hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-emerald-300 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>
    </section>
  );
}
