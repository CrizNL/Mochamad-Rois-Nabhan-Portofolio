import { useState, useId } from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable stylized Cartoon Doctor Doom Bust SVG core for small circular badges
 * (Navbar, Splash Screen, and Hero Mascot Pill).
 */
function DoomMiniBust({ hovered = false }) {
  const uid = useId().replace(/:/g, '');
  const idPrefix = `doom${uid}`;
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id={`${idPrefix}Hood`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#16a36e" />
          <stop offset="55%" stopColor="#0a5c3e" />
          <stop offset="100%" stopColor="#052e20" />
        </linearGradient>
        <linearGradient id={`${idPrefix}Steel`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="50%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <radialGradient id={`${idPrefix}Aura`} cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#3cddc7" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#071312" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Dark Emerald Void + Arcane Glow */}
      <circle cx="32" cy="32" r="30" fill="#071312" />
      <circle cx="32" cy="32" r="28" fill={`url(#${idPrefix}Aura)`} />

      {/* Emerald Cloak Shoulders */}
      <path
        d="M8 63 C11 45 20 42 32 42 C44 42 53 45 56 63 Z"
        fill={`url(#${idPrefix}Hood)`}
        stroke="#05130f"
        strokeWidth="1.8"
      />
      {/* Armored Steel Chest Under-plate */}
      <path d="M23 45 L41 45 L38 62 L26 62 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.4" />
      {/* Signature Twin Gold Cloak Clasps */}
      <circle cx="21.5" cy="49" r="3.4" fill="#fbbf24" stroke="#090d0c" strokeWidth="1.3" />
      <circle cx="42.5" cy="49" r="3.4" fill="#fbbf24" stroke="#090d0c" strokeWidth="1.3" />
      <line x1="25" y1="49" x2="39" y2="49" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="2 1.5" />

      {/* Iconic Latverian Pointed Hood */}
      <path
        d="M14 44 C11 26 17 11 32 9 C47 11 53 26 50 44 C46 47 41 48 32 48 C23 48 18 47 14 44 Z"
        fill={`url(#${idPrefix}Hood)`}
        stroke="#05130f"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Hood Rim Highlight */}
      <path
        d="M17 38 C16 23 22 14 32 13 C42 14 48 23 47 38"
        fill="none"
        stroke="#3cddc7"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* Deep Shadow Inside Hood */}
      <ellipse cx="32" cy="30.5" rx="14" ry="15" fill="#04100d" />

      {/* Brushed Steel Iron Mask */}
      <path
        d="M21 24 C21 18.5 26 16.5 32 16.5 C38 16.5 43 18.5 43 24 L42 35.5 C41.5 40.5 37 43.5 32 44 C27 43.5 22.5 40.5 22 35.5 Z"
        fill={`url(#${idPrefix}Steel)`}
        stroke="#0b1215"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Brow Plate & Center Ridge */}
      <path d="M21.5 23 L32 25.2 L42.5 23" fill="none" stroke="#1e293b" strokeWidth="1.6" />
      <line x1="32" y1="17.5" x2="32" y2="33" stroke="#f8fafc" strokeOpacity="0.45" strokeWidth="1.1" />
      {/* Mask Rivets */}
      <circle cx="24" cy="20.5" r="0.9" fill="#334155" />
      <circle cx="40" cy="20.5" r="0.9" fill="#334155" />
      <circle cx="24" cy="35" r="0.9" fill="#334155" />
      <circle cx="40" cy="35" r="0.9" fill="#334155" />

      {/* Menacing Angled Eye Slits with Glowing Emerald/Cyan Eyes */}
      <g className="animate-cartoon-blink">
        <path d="M23.5 26.5 L30.2 28.2 L29.4 30.8 L24 29.8 Z" fill="#04110f" />
        <path d="M40.5 26.5 L33.8 28.2 L34.6 30.8 L40 29.8 Z" fill="#04110f" />
        <ellipse cx="27.1" cy="28.7" rx={hovered ? '2.4' : '1.9'} ry="1.2" fill={hovered ? '#62fae3' : '#3cddc7'} />
        <ellipse cx="36.9" cy="28.7" rx={hovered ? '2.4' : '1.9'} ry="1.2" fill={hovered ? '#62fae3' : '#3cddc7'} />
      </g>

      {/* Iconic Vertical Metallic Mouth Grille */}
      <rect x="26" y="34.2" width="12" height="6.2" rx="2" fill="#1e293b" stroke="#0b1215" strokeWidth="1.2" />
      <line x1="28.4" y1="34.8" x2="28.4" y2="39.8" stroke="#94a3b8" strokeWidth="1.1" />
      <line x1="30.8" y1="34.8" x2="30.8" y2="39.8" stroke="#94a3b8" strokeWidth="1.1" />
      <line x1="33.2" y1="34.8" x2="33.2" y2="39.8" stroke="#94a3b8" strokeWidth="1.1" />
      <line x1="35.6" y1="34.8" x2="35.6" y2="39.8" stroke="#94a3b8" strokeWidth="1.1" />
    </svg>
  );
}

/**
 * Hero Companion Mascot Pill:
 * Compact expressive Cartoon Doctor Doom IT & Data Analyst badge sitting cleanly
 * beside the Hero specialization pill.
 */
export function HeroAnalystMascot() {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      className="inline-flex items-center gap-2.5 pl-1.5 pr-3.5 py-1 rounded-full bg-surface-container-high/90 border border-tertiary/35 shadow-[0_0_20px_rgba(60,221,199,0.18)] backdrop-blur-md select-none cursor-default"
    >
      <div className="w-8 h-8 rounded-full bg-[#071312] border border-tertiary/50 flex items-center justify-center overflow-hidden shrink-0">
        <DoomMiniBust hovered={hovered} />
      </div>
      <div className="flex items-center gap-1.5 font-mono text-[11px] text-tertiary tracking-wider uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
        <span>{hovered ? 'DOOM PROTOCOL: ON' : 'IT & Data Analyst'}</span>
      </div>
    </motion.div>
  );
}

/**
 * Scene 1: Selected Works Header Companion
 * Cartoon Doctor Doom commanding dual glowing analytics & code monitors with
 * arcane emerald energy sparks, steel gauntlets, and orbiting SQL/PY runes.
 */
export function CartoonDataAnalystDesk() {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative w-full max-w-[330px] sm:max-w-[360px] shrink-0 select-none group"
    >
      {/* Subtle Latverian Emerald Ambient Aura */}
      <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-emerald-500/25 via-tertiary/20 to-transparent blur-2xl opacity-55 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none" />

      <div className="relative rounded-2xl glass-panel border border-white/10 group-hover:border-tertiary/45 p-3 sm:p-4 overflow-hidden transition-colors duration-500">
        {/* Interactive Cartoon Speech Bubble */}
        <motion.div
          animate={{ y: hovered ? -3 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full bg-[#071614]/95 border border-emerald-400/40 font-mono text-[10px] text-tertiary tracking-wider shadow-md flex items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
          <span>{hovered ? 'DOOM ACCURACY: 98.4%' : 'COMPUTING PIPELINE...'}</span>
        </motion.div>

        <svg
          viewBox="0 0 360 220"
          className="w-full h-auto block"
          role="img"
          aria-label="Animated cartoon Doctor Doom commanding dual IT and Data Analytics monitors"
        >
          <defs>
            <linearGradient id="deskGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#121e1d" />
              <stop offset="100%" stopColor="#1d2b2b" />
            </linearGradient>
            <linearGradient id="screenGlow1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f2b26" />
              <stop offset="100%" stopColor="#071112" />
            </linearGradient>
            <linearGradient id="screenGlow2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10252c" />
              <stop offset="100%" stopColor="#081016" />
            </linearGradient>
            <linearGradient id="doomCloak" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#16a36e" />
              <stop offset="55%" stopColor="#0b6141" />
              <stop offset="100%" stopColor="#063322" />
            </linearGradient>
            <linearGradient id="doomSteel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="50%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <radialGradient id="arcaneAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Arcane Emerald Circle Behind Throne */}
          <circle cx="181" cy="116" r="88" fill="url(#arcaneAura)" />
          <circle
            cx="181"
            cy="116"
            r="84"
            fill="none"
            stroke="#3cddc7"
            strokeOpacity="0.18"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            className="animate-orbit-slow"
          />

          {/* Floating Rune Pill: SQL */}
          <g className="animate-cartoon-float" style={{ animationDelay: '0s' }}>
            <rect x="278" y="18" width="54" height="22" rx="11" fill="#081a17" stroke="#3cddc7" strokeWidth="1.5" />
            <text x="305" y="32.5" textAnchor="middle" fill="#62fae3" fontSize="9.5" fontFamily="monospace" fontWeight="700">SQL</text>
          </g>

          {/* Floating Rune Pill: PY/ML */}
          <g className="animate-cartoon-float" style={{ animationDelay: '1.2s' }}>
            <rect x="18" y="48" width="50" height="22" rx="11" fill="#091c16" stroke="#10b981" strokeWidth="1.5" />
            <text x="43" y="62.5" textAnchor="middle" fill="#34d399" fontSize="9.5" fontFamily="monospace" fontWeight="700">PY/ML</text>
          </g>

          {/* Left Monitor: Animated Data Analytics Bar & Line Chart */}
          <g>
            <rect x="34" y="74" width="114" height="76" rx="10" fill="url(#screenGlow1)" stroke="#3cddc7" strokeWidth="2.2" />
            <circle cx="46" cy="84" r="2.2" fill="#10b981" />
            <circle cx="54" cy="84" r="2.2" fill="#fbbf24" />
            <circle cx="62" cy="84" r="2.2" fill="#3cddc7" />
            {/* Animated Chart Bars (anchored to bottom baseline via scaleY) */}
            <motion.rect
              x="48" y="106" width="12" height="34" rx="3" fill="#10b981" fillOpacity="0.9"
              style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
              animate={{ scaleY: [0.65, 1, 0.55, 0.8] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.rect
              x="67" y="98" width="12" height="42" rx="3" fill="#3cddc7" fillOpacity="0.92"
              style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
              animate={{ scaleY: [0.85, 0.58, 1, 0.85] }}
              transition={{ duration: 3.2, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.rect
              x="86" y="96" width="12" height="44" rx="3" fill="#34d399"
              style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
              animate={{ scaleY: [0.7, 1, 0.62, 0.7] }}
              transition={{ duration: 3.2, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.rect
              x="105" y="92" width="12" height="48" rx="3" fill="#62fae3"
              style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
              animate={{ scaleY: [0.92, 0.68, 1, 0.92] }}
              transition={{ duration: 3.2, delay: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.rect
              x="124" y="94" width="12" height="46" rx="3" fill="#fbbf24" fillOpacity="0.9"
              style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
              animate={{ scaleY: [0.74, 1, 0.64, 0.74] }}
              transition={{ duration: 3.2, delay: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <line x1="44" y1="142" x2="140" y2="142" stroke="#3cddc7" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M50 110 L72 98 L92 104 L111 90 L131 94" fill="none" stroke="#e0fbf8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M84 150 L100 150 L104 166 L80 166 Z" fill="#1b2a28" stroke="#3cddc7" strokeOpacity="0.4" strokeWidth="1.4" />
          </g>

          {/* Right Monitor: Live Code & Query Terminal */}
          <g>
            <rect x="216" y="64" width="114" height="84" rx="10" fill="url(#screenGlow2)" stroke="#10b981" strokeWidth="2.2" />
            <circle cx="228" cy="74" r="2.2" fill="#fbbf24" />
            <circle cx="236" cy="74" r="2.2" fill="#3cddc7" />
            <motion.rect x="228" y="86" width="54" height="5" rx="2.5" fill="#3cddc7" animate={{ width: [54, 74, 54] }} transition={{ duration: 2.6, repeat: Infinity }} />
            <rect x="228" y="97" width="84" height="4.5" rx="2.2" fill="#10b981" fillOpacity="0.7" />
            <motion.rect x="236" y="107" width="66" height="4.5" rx="2.2" fill="#e0fbf8" fillOpacity="0.78" animate={{ width: [66, 44, 74, 66] }} transition={{ duration: 3.1, repeat: Infinity }} />
            <rect x="236" y="117" width="52" height="4.5" rx="2.2" fill="#3cddc7" fillOpacity="0.65" />
            <motion.rect x="228" y="127" width="76" height="4.5" rx="2.2" fill="#fbbf24" fillOpacity="0.82" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.8, repeat: Infinity }} />
            <path d="M266 148 L282 148 L286 166 L262 166 Z" fill="#1b2a28" stroke="#10b981" strokeOpacity="0.4" strokeWidth="1.4" />
          </g>

          {/* Cartoon Doctor Doom Character (Center Foreground) */}
          <motion.g
            animate={{ y: [0, -3.5, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Throne Chair Backrest */}
            <path
              d="M148 112 L156 100 L206 100 L214 112 L214 168 L148 168 Z"
              fill="#111b19"
              stroke="#10b981"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Emerald Cloak & Armored Shoulders */}
            <path
              d="M134 174 C138 140 155 130 181 130 C207 130 224 140 228 174 Z"
              fill="url(#doomCloak)"
              stroke="#07110e"
              strokeWidth="2.4"
            />
            {/* Armored Steel Chestplate */}
            <path d="M161 138 L201 138 L197 168 L165 168 Z" fill="url(#doomSteel)" stroke="#0f172a" strokeWidth="2" />
            <path d="M167 148 L195 148" stroke="#1e293b" strokeWidth="1.8" />
            <circle cx="181" cy="155" r="3" fill="#3cddc7" stroke="#0b1414" strokeWidth="1.2" />

            {/* Twin Signature Golden Cloak Clasps & Chain */}
            <circle cx="157" cy="143" r="6" fill="#fbbf24" stroke="#090d0c" strokeWidth="2" />
            <circle cx="157" cy="143" r="2.2" fill="#fef08a" />
            <circle cx="205" cy="143" r="6" fill="#fbbf24" stroke="#090d0c" strokeWidth="2" />
            <circle cx="205" cy="143" r="2.2" fill="#fef08a" />
            <path d="M163 144 Q181 151 199 144" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="3 2" />

            {/* Latverian Emerald Hood */}
            <path
              d="M145 128 C139 95 151 64 181 60 C211 64 223 95 217 128 C208 135 196 137 181 137 C166 137 154 135 145 128 Z"
              fill="url(#doomCloak)"
              stroke="#07110e"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Hood Inner Fold Highlight */}
            <path
              d="M152 120 C148 92 158 69 181 67 C204 69 214 92 210 120"
              fill="none"
              stroke="#34d399"
              strokeOpacity="0.45"
              strokeWidth="1.8"
            />
            {/* Deep Shadow Cavity */}
            <ellipse cx="181" cy="102" rx="25" ry="28" fill="#04110e" />

            {/* Iconic Brushed Steel Cartoon Iron Mask */}
            <path
              d="M161 91 C161 81 170 77 181 77 C192 77 201 81 201 91 L199 112 C198 121 190 126 181 127 C172 126 164 121 163 112 Z"
              fill="url(#doomSteel)"
              stroke="#0a1214"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Sculpted Brow & Cheek Plates */}
            <path d="M161.5 90 L181 94.5 L200.5 90" fill="none" stroke="#1e293b" strokeWidth="2.2" />
            <line x1="181" y1="79" x2="181" y2="108" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.6" />
            {/* Rivets */}
            <circle cx="166" cy="84.5" r="1.4" fill="#334155" />
            <circle cx="196" cy="84.5" r="1.4" fill="#334155" />
            <circle cx="166.5" cy="112" r="1.4" fill="#334155" />
            <circle cx="195.5" cy="112" r="1.4" fill="#334155" />

            {/* Blinking Glowing Emerald Eye Slits */}
            <g className="animate-cartoon-blink">
              <path d="M165 96 L177.5 99 L176 104 L166.5 102.5 Z" fill="#04110e" />
              <path d="M197 96 L184.5 99 L186 104 L195.5 102.5 Z" fill="#04110e" />
              <ellipse cx="171.8" cy="100.3" rx={hovered ? '4.2' : '3.4'} ry="2" fill="#62fae3" />
              <ellipse cx="190.2" cy="100.3" rx={hovered ? '4.2' : '3.4'} ry="2" fill="#62fae3" />
            </g>

            {/* Metallic Mouth Grille */}
            <rect x="170" y="110.5" width="22" height="10.5" rx="3" fill="#1e293b" stroke="#0a1214" strokeWidth="1.8" />
            <line x1="174.5" y1="111.5" x2="174.5" y2="120" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="178.8" y1="111.5" x2="178.8" y2="120" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="183.2" y1="111.5" x2="183.2" y2="120" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="187.5" y1="111.5" x2="187.5" y2="120" stroke="#94a3b8" strokeWidth="1.5" />

            {/* Armored Steel Gauntlets Typing with Arcane Emerald Sparks */}
            <motion.g
              animate={{ y: [0, -3.5, 0, -2, 0] }}
              transition={{ duration: 0.9, repeat: Infinity }}
            >
              <ellipse cx="160" cy="165" rx="10" ry="6.2" fill="url(#doomSteel)" stroke="#0a1214" strokeWidth="2" />
              <circle cx="156" cy="161" r="2.2" fill="#3cddc7" />
            </motion.g>
            <motion.g
              animate={{ y: [-2, 0, -3.5, 0, -2] }}
              transition={{ duration: 0.9, delay: 0.2, repeat: Infinity }}
            >
              <ellipse cx="202" cy="165" rx="10" ry="6.2" fill="url(#doomSteel)" stroke="#0a1214" strokeWidth="2" />
              <circle cx="206" cy="161" r="2.2" fill="#34d399" />
            </motion.g>
          </motion.g>

          {/* Desk Surface */}
          <rect x="20" y="166" width="320" height="12" rx="6" fill="url(#deskGrad)" stroke="#3cddc7" strokeOpacity="0.5" strokeWidth="1.8" />
          {/* Glowing Keyboard */}
          <rect x="148" y="162" width="66" height="6" rx="3" fill="#071110" stroke="#3cddc7" strokeWidth="1.5" />
          <line x1="156" y1="165" x2="206" y2="165" stroke="#34d399" strokeWidth="1.6" strokeDasharray="3 3" />

          {/* Latverian Arcane Brew Mug */}
          <g>
            <path d="M294 148 C292 141 297 137 294 131" fill="none" stroke="#62fae3" strokeWidth="1.8" strokeLinecap="round" className="animate-steam" />
            <path d="M302 148 C300 140 305 136 302 129" fill="none" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" className="animate-steam" style={{ animationDelay: '0.9s' }} />
            <rect x="286" y="150" width="22" height="16" rx="4" fill="#0f7653" stroke="#07110e" strokeWidth="2" />
            <path d="M308 153 C314 153 314 162 308 162" fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="297" cy="158" r="3" fill="#fbbf24" />
          </g>

          {/* Desk Shadow Reflection */}
          <ellipse cx="180" cy="196" rx="132" ry="7" fill="#10b981" fillOpacity="0.14" />
        </svg>
      </div>
    </motion.div>
  );
}

/**
 * Scene 2: Experience & Education Header Companion
 * Bridges Material Physics (glowing emerald lab flask + atom) with
 * Credit Risk Data Analytics (live scorecard gauge) united by Doom's emerald science aesthetic.
 */
export function CartoonLabAndScorecard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-[330px] sm:max-w-[360px] shrink-0 select-none group"
    >
      <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-emerald-500/20 via-tertiary/15 to-transparent blur-2xl opacity-45 group-hover:opacity-85 transition-opacity duration-500 pointer-events-none" />

      <div className="relative rounded-2xl glass-panel border border-white/10 group-hover:border-tertiary/45 p-3 sm:p-4 overflow-hidden transition-colors duration-500">
        <svg
          viewBox="0 0 360 205"
          className="w-full h-auto block"
          role="img"
          aria-label="Animated cartoon bridging Material Physics research and Data Analytics risk modeling"
        >
          <defs>
            <linearGradient id="flaskLiquid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#62fae3" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="gaugeArc" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="50%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#62fae3" />
            </linearGradient>
          </defs>

          {/* Left World: Material Physics Cartoon Lab Flask + Orbiting Atom */}
          <g className="animate-cartoon-float">
            <rect x="20" y="34" width="118" height="136" rx="16" fill="#0b1918" stroke="#3cddc7" strokeOpacity="0.4" strokeWidth="1.8" />
            <text x="79" y="54" textAnchor="middle" fill="#3cddc7" fontSize="9.5" fontFamily="monospace" fontWeight="700">PHYSICS LAB</text>

            <g className="animate-orbit-slow" style={{ transformOrigin: '79px 104px' }}>
              <ellipse cx="79" cy="104" rx="34" ry="12" fill="none" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1.4" />
              <ellipse cx="79" cy="104" rx="34" ry="12" fill="none" stroke="#3cddc7" strokeOpacity="0.45" strokeWidth="1.4" transform="rotate(60 79 104)" />
              <circle cx="113" cy="104" r="3.2" fill="#fbbf24" />
            </g>

            <path d="M70 72 L88 72 L88 92 L106 134 C108 139 104 144 98 144 L60 144 C54 144 50 139 52 134 L70 92 Z" fill="#122625" stroke="#e0fbf8" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M63 114 L95 114 L103 134 C104 137 102 140 98 140 L60 140 C56 140 54 137 55 134 Z" fill="url(#flaskLiquid)" />
            <rect x="67" y="68" width="24" height="5" rx="2.5" fill="#3cddc7" />

            <motion.circle cx="72" cy="128" r="3" fill="#e0fbf8" animate={{ cy: [132, 102], opacity: [0.9, 0] }} transition={{ duration: 2.2, repeat: Infinity }} />
            <motion.circle cx="85" cy="132" r="2.4" fill="#e0fbf8" animate={{ cy: [134, 96], opacity: [0.85, 0] }} transition={{ duration: 2.6, delay: 0.7, repeat: Infinity }} />
            <motion.circle cx="79" cy="124" r="2" fill="#ffffff" animate={{ cy: [128, 92], opacity: [0.8, 0] }} transition={{ duration: 2.0, delay: 1.3, repeat: Infinity }} />

            <text x="79" y="160" textAnchor="middle" fill="#c4c7c7" fontSize="9" fontFamily="monospace">SEM · XRD · ASTM</text>
          </g>

          {/* Animated Arcane ETL Bridge with Mini Doom Emblem */}
          <g>
            <path d="M138 102 L222 102" fill="none" stroke="#3cddc7" strokeWidth="2.4" strokeDasharray="6 6" className="animate-dash-flow" />
            <motion.circle
              cy="102" r="5" fill="#62fae3"
              animate={{ cx: [144, 216] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <rect x="155" y="74" width="50" height="19" rx="9.5" fill="#0b221c" stroke="#10b981" strokeWidth="1.5" />
            <text x="180" y="86.5" textAnchor="middle" fill="#62fae3" fontSize="8.5" fontFamily="monospace" fontWeight="700">ETL &gt;</text>
          </g>

          {/* Right World: Credit Scorecard & Risk Analytics Card */}
          <g className="animate-cartoon-float" style={{ animationDelay: '0.8s' }}>
            <rect x="222" y="34" width="118" height="136" rx="16" fill="#0d1a1f" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1.8" />
            <text x="281" y="54" textAnchor="middle" fill="#34d399" fontSize="9.5" fontFamily="monospace" fontWeight="700">RISK ENGINE</text>

            <path d="M244 118 A37 37 0 0 1 318 118" fill="none" stroke="#1e2d32" strokeWidth="9" strokeLinecap="round" />
            <path d="M244 118 A37 37 0 0 1 318 118" fill="none" stroke="url(#gaugeArc)" strokeWidth="9" strokeLinecap="round" />

            <motion.g
              style={{ transformOrigin: '281px 118px' }}
              animate={{ rotate: [-38, 34, 16, 42, -38] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <line x1="281" y1="118" x2="281" y2="85" stroke="#e0fbf8" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="281" cy="118" r="5" fill="#3cddc7" stroke="#07110e" strokeWidth="1.8" />
            </motion.g>

            <rect x="236" y="132" width="42" height="18" rx="5" fill="#102724" stroke="#3cddc7" strokeOpacity="0.45" strokeWidth="1.2" />
            <text x="257" y="144" textAnchor="middle" fill="#3cddc7" fontSize="8.5" fontFamily="monospace" fontWeight="700">KS OK</text>
            <rect x="284" y="132" width="42" height="18" rx="5" fill="#17241e" stroke="#fbbf24" strokeOpacity="0.45" strokeWidth="1.2" />
            <text x="305" y="144" textAnchor="middle" fill="#fbbf24" fontSize="8.5" fontFamily="monospace" fontWeight="700">PSI✓</text>

            <text x="281" y="162" textAnchor="middle" fill="#c4c7c7" fontSize="9" fontFamily="monospace">BRI · SCORECARD</text>
          </g>
        </svg>
      </div>
    </motion.div>
  );
}

/**
 * Scene 3: Achievements & Self Development Companion
 * Latverian Emerald Arcane Rune Circle + Golden Trophy + BNSP Verified Shield.
 */
export function CartoonLevelUpCoder() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-[300px] sm:max-w-[330px] shrink-0 select-none group"
    >
      <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-emerald-500/25 via-tertiary/15 to-transparent blur-2xl opacity-45 group-hover:opacity-85 transition-opacity duration-500 pointer-events-none" />

      <div className="relative rounded-2xl glass-panel border border-white/10 group-hover:border-tertiary/45 p-3 sm:p-4 overflow-hidden transition-colors duration-500">
        <svg
          viewBox="0 0 330 190"
          className="w-full h-auto block"
          role="img"
          aria-label="Animated cartoon Doctor Doom trophy and certified skill shield"
        >
          {/* Floating Arcane Sparks */}
          <motion.path
            d="M46 42 L49 50 L57 53 L49 56 L46 64 L43 56 L35 53 L43 50 Z"
            fill="#fbbf24"
            animate={{ scale: [0.85, 1.2, 0.85], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.4, repeat: Infinity }}
            style={{ transformOrigin: '46px 53px' }}
          />
          <motion.path
            d="M286 34 L288.5 40 L295 42.5 L288.5 45 L286 51 L283.5 45 L277 42.5 L283.5 40 Z"
            fill="#3cddc7"
            animate={{ scale: [1.15, 0.8, 1.15], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2.8, repeat: Infinity }}
            style={{ transformOrigin: '286px 42.5px' }}
          />

          {/* Orbiting Arcane Ring behind Trophy */}
          <circle
            cx="90"
            cy="108"
            r="46"
            fill="none"
            stroke="#10b981"
            strokeOpacity="0.32"
            strokeWidth="1.6"
            strokeDasharray="5 5"
            className="animate-orbit-slow"
            style={{ transformOrigin: '90px 108px' }}
          />

          {/* Glowing Cartoon Trophy (Left) */}
          <g className="animate-cartoon-float">
            <path d="M68 74 L112 74 L106 112 C104 122 97 128 90 128 C83 128 76 122 74 112 Z" fill="#f5b942" stroke="#07110e" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M70 82 C56 82 56 104 73 104" fill="none" stroke="#f5b942" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M110 82 C124 82 124 104 107 104" fill="none" stroke="#f5b942" strokeWidth="3.2" strokeLinecap="round" />
            <rect x="85" y="128" width="10" height="16" fill="#d97706" stroke="#07110e" strokeWidth="2" />
            <rect x="70" y="144" width="40" height="11" rx="4" fill="#0d4a35" stroke="#3cddc7" strokeWidth="1.8" />
            <path d="M90 88 L92.8 94.5 L99.5 95.2 L94.3 99.6 L95.9 106 L90 102.6 L84.1 106 L85.7 99.6 L80.5 95.2 L87.2 94.5 Z" fill="#fff7d6" />
          </g>

          {/* Certified BNSP Shield + Rising Growth Card (Right) */}
          <g className="animate-cartoon-float" style={{ animationDelay: '0.7s' }}>
            <rect x="148" y="42" width="154" height="114" rx="14" fill="#0b1a18" stroke="#3cddc7" strokeOpacity="0.45" strokeWidth="2" />
            <path d="M174 58 L190 64 V77 C190 86 183 92 174 96 C165 92 158 86 158 77 V64 Z" fill="#0e4030" stroke="#3cddc7" strokeWidth="2" />
            <path d="M168 77 L172.5 81.5 L181 72" fill="none" stroke="#62fae3" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

            <text x="200" y="72" fill="#e0e3e5" fontSize="11" fontFamily="monospace" fontWeight="700">CERTIFIED</text>
            <text x="200" y="86" fill="#34d399" fontSize="9.5" fontFamily="monospace">BNSP · SKKNI</text>

            <path d="M164 136 L192 126 L218 130 L248 110 L284 96" fill="none" stroke="#3cddc7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <motion.circle
              cx="284" cy="96" r="4.5" fill="#fbbf24"
              animate={{ r: [4, 6.5, 4] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
            <line x1="164" y1="142" x2="286" y2="142" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </motion.div>
  );
}

/**
 * Scene 4: Contact Section Animated Cartoon Companion
 * Cartoon Doctor Doom conjuring and launching a glowing emerald data-packet plane.
 */
export function CartoonSignalMessenger() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-[340px] mb-2 select-none"
    >
      <div className="rounded-2xl glass-panel border border-white/10 hover:border-tertiary/40 transition-colors px-4 py-3 flex items-center gap-4">
        <svg viewBox="0 0 112 74" className="w-24 h-16 shrink-0" role="img" aria-label="Animated cartoon Doctor Doom launching an emerald signal packet">
          <defs>
            <linearGradient id="msgDoomHood" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#16a36e" />
              <stop offset="100%" stopColor="#063a28" />
            </linearGradient>
            <linearGradient id="msgDoomSteel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
          </defs>

          {/* Dashed Emerald Signal Arc */}
          <path
            d="M52 46 C66 20 84 14 102 20"
            fill="none"
            stroke="#3cddc7"
            strokeOpacity="0.65"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            className="animate-dash-flow"
          />

          {/* Flying Neon Emerald Signal Plane */}
          <motion.g
            animate={{ x: [0, 6, 0], y: [0, -4, 0], rotate: [-4, 4, -4] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '94px 20px' }}
          >
            <path d="M82 22 L106 14 L94 31 L90 24 Z" fill="#3cddc7" stroke="#07110e" strokeWidth="1.5" strokeLinejoin="round" />
            <line x1="106" y1="14" x2="90" y2="24" stroke="#052e20" strokeWidth="1.2" />
          </motion.g>

          {/* Cartoon Doctor Doom Bust */}
          <g className="animate-cartoon-float">
            {/* Cloak Shoulders */}
            <path d="M8 72 C10 53 19 49 30 49 C41 49 50 53 52 72 Z" fill="url(#msgDoomHood)" stroke="#07110e" strokeWidth="2" />
            {/* Gold Clasps */}
            <circle cx="20" cy="56" r="3.2" fill="#fbbf24" stroke="#07110e" strokeWidth="1.2" />
            <circle cx="40" cy="56" r="3.2" fill="#fbbf24" stroke="#07110e" strokeWidth="1.2" />
            {/* Pointed Hood */}
            <path d="M13 48 C10 29 16 14 30 12 C44 14 50 29 47 48 C42 51 37 52 30 52 C23 52 18 51 13 48 Z" fill="url(#msgDoomHood)" stroke="#07110e" strokeWidth="2" />
            <ellipse cx="30" cy="34" rx="13" ry="14" fill="#04110e" />
            {/* Iron Mask */}
            <path d="M20 27 C20 22 24.5 20 30 20 C35.5 20 40 22 40 27 L39 38 C38.5 43 34.5 46 30 46.5 C25.5 46 21.5 43 21 38 Z" fill="url(#msgDoomSteel)" stroke="#07110e" strokeWidth="1.8" />
            {/* Glowing Eye Slits */}
            <g className="animate-cartoon-blink">
              <path d="M22.5 30 L28.5 31.5 L27.8 34 L23 33 Z" fill="#04110e" />
              <path d="M37.5 30 L31.5 31.5 L32.2 34 L37 33 Z" fill="#04110e" />
              <ellipse cx="25.8" cy="32" rx="1.8" ry="1.1" fill="#62fae3" />
              <ellipse cx="34.2" cy="32" rx="1.8" ry="1.1" fill="#62fae3" />
            </g>
            {/* Mouth Grille */}
            <rect x="24.5" y="37.5" width="11" height="5.5" rx="1.8" fill="#1e293b" stroke="#07110e" strokeWidth="1.1" />
            <line x1="27.5" y1="38" x2="27.5" y2="42.5" stroke="#94a3b8" strokeWidth="1" />
            <line x1="30" y1="38" x2="30" y2="42.5" stroke="#94a3b8" strokeWidth="1" />
            <line x1="32.5" y1="38" x2="32.5" y2="42.5" stroke="#94a3b8" strokeWidth="1" />
            {/* Armored Gauntlet Conjuring Emerald Energy */}
            <motion.g
              animate={{ y: [0, -3.5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <circle cx="53" cy="49" r="5.5" fill="url(#msgDoomSteel)" stroke="#07110e" strokeWidth="1.8" />
              <circle cx="54" cy="44" r="3" fill="#3cddc7" fillOpacity="0.8" />
            </motion.g>
          </g>
        </svg>

        <div className="flex flex-col">
          <span className="font-mono text-[10px] uppercase tracking-widest text-tertiary">Direct Signal Ready</span>
          <span className="font-body-md text-[13px] text-on-surface font-semibold leading-snug mt-0.5">
            Fast response for data, analytics &amp; web projects.
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Compact Animated Cartoon Doctor Doom Avatar for Navbar & Splash Screen brand emblem
 */
export function NavCartoonAvatar({ className = 'w-9 h-9' }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.12, rotate: -6 }}
      transition={{ type: 'spring', stiffness: 320, damping: 16 }}
      className={`rounded-full bg-[#071312] border border-tertiary/55 shadow-[0_0_16px_rgba(60,221,199,0.32)] overflow-hidden shrink-0 select-none ${className}`}
    >
      <DoomMiniBust hovered={hovered} />
    </motion.div>
  );
}

/**
 * Animated Spinning Physics Atom Cartoon Badge for Hero Portrait & Education
 */
export function PhysicsAtomBadge({ className = 'w-11 h-11' }) {
  return (
    <motion.div
      whileHover={{ scale: 1.15, rotate: 10 }}
      transition={{ type: 'spring', stiffness: 280, damping: 16 }}
      className={`shrink-0 select-none ${className}`}
    >
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden="true">
        <rect x="5" y="5" width="54" height="54" rx="16" fill="#081e1d" stroke="#3cddc7" strokeWidth="2" />
        <g className="animate-orbit-slow" style={{ transformOrigin: '32px 32px' }}>
          <ellipse cx="32" cy="32" rx="19" ry="8" stroke="#3cddc7" strokeWidth="2.2" transform="rotate(-35 32 32)" />
          <ellipse cx="32" cy="32" rx="19" ry="8" stroke="#10b981" strokeWidth="2.2" transform="rotate(35 32 32)" />
          <circle cx="48" cy="24" r="3" fill="#fbbf24" />
          <circle cx="16" cy="40" r="3" fill="#62fae3" />
        </g>
        <motion.circle
          cx="32"
          cy="32"
          r="5.5"
          fill="#3cddc7"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '32px 32px' }}
        />
      </svg>
    </motion.div>
  );
}

/**
 * Animated Career Milestone Cartoon Icons for Track Job History (5 distinct roles)
 */
export function CartoonCareerBadge({ variant = 'danantara', className = 'w-12 h-12' }) {
  return (
    <motion.div
      whileHover={{ scale: 1.14, rotate: -6 }}
      transition={{ type: 'spring', stiffness: 280, damping: 15 }}
      className={`shrink-0 select-none ${className}`}
    >
      {variant === 'danantara' && (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="5" y="5" width="54" height="54" rx="16" fill="#0e1a2b" stroke="#3cddc7" strokeWidth="2.2" />
          <rect x="15" y="20" width="34" height="24" rx="5" fill="#1d2f52" stroke="#c0c1ff" strokeWidth="2" />
          <rect x="20" y="26" width="9" height="7" rx="2" fill="#ffd93d" />
          <line x1="20" y1="38" x2="35" y2="38" stroke="#3cddc7" strokeWidth="2.2" strokeLinecap="round" />
          <motion.circle
            cx="45"
            cy="18"
            r="7"
            fill="#10b981"
            stroke="#0b0f10"
            strokeWidth="2"
            animate={{ scale: [1, 1.18, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ transformOrigin: '45px 18px' }}
          />
          <path d="M42 18L44.2 20.2L48.5 15.8" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {variant === 'bank' && (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="5" y="5" width="54" height="54" rx="16" fill="#131633" stroke="#c0c1ff" strokeWidth="2.2" />
          <line x1="14" y1="47" x2="50" y2="47" stroke="#c0c1ff" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" />
          <motion.rect
            x="16"
            y="27"
            width="8"
            height="18"
            rx="2.5"
            fill="#818cf8"
            style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
            animate={{ scaleY: [0.62, 1, 0.62] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.rect
            x="28"
            y="21"
            width="8"
            height="24"
            rx="2.5"
            fill="#3cddc7"
            style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
            animate={{ scaleY: [0.85, 0.56, 1, 0.85] }}
            transition={{ duration: 2.2, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.rect
            x="40"
            y="16"
            width="8"
            height="29"
            rx="2.5"
            fill="#ffd93d"
            style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
            animate={{ scaleY: [0.7, 1, 0.65, 0.7] }}
            transition={{ duration: 2.2, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <path d="M18 24 L31 18 L44 13" stroke="#e0fbf8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <motion.circle
            cx="44"
            cy="13"
            r="2.6"
            fill="#3cddc7"
            animate={{ scale: [1, 1.35, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
        </svg>
      )}
      {variant === 'ceramic' && (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="5" y="5" width="54" height="54" rx="16" fill="#21160d" stroke="#fbbf24" strokeWidth="2.2" />
          <motion.path
            d="M32 14C32 14 44 25 44 35C44 41.6 38.6 47 32 47C25.4 47 20 41.6 20 35C20 25 32 14 32 14Z"
            fill="#f97316"
            stroke="#fde047"
            strokeWidth="2"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            style={{ transformOrigin: '32px 35px' }}
          />
          <path d="M32 27C32 27 37 32 37 36.5C37 39.5 34.8 42 32 42C29.2 42 27 39.5 27 36.5C27 32 32 27 32 27Z" fill="#fef08a" />
        </svg>
      )}
      {variant === 'research' && (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="5" y="5" width="54" height="54" rx="16" fill="#062120" stroke="#3cddc7" strokeWidth="2.2" />
          <path d="M26 16H38M29 16V27L19 44C18 46 19.5 48 22 48H42C44.5 48 46 46 45 44L35 27V16" stroke="#e2e8f0" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M23 39H41L44 45C44.5 46.5 43.5 47 42 47H22C20.5 47 19.5 46.5 20 45L23 39Z" fill="#3cddc7" fillOpacity="0.85" />
          <motion.circle cx="29" cy="35" r="2.2" fill="#c0c1ff" animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity }} />
          <motion.circle cx="36" cy="32" r="1.8" fill="#ffd93d" animate={{ y: [0, -8, 0] }} transition={{ duration: 2.4, delay: 0.4, repeat: Infinity }} />
        </svg>
      )}
      {variant === 'mentor' && (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="5" y="5" width="54" height="54" rx="16" fill="#1b142d" stroke="#c0c1ff" strokeWidth="2.2" />
          <path d="M14 27L32 18L50 27L32 36L14 27Z" fill="#c0c1ff" stroke="#0b0f10" strokeWidth="2" strokeLinejoin="round" />
          <path d="M21 31V41C21 44 26 46 32 46C38 46 43 44 43 41V31" stroke="#3cddc7" strokeWidth="2.4" strokeLinecap="round" />
          <motion.circle cx="48" cy="39" r="3" fill="#ffd93d" animate={{ y: [0, 3, 0] }} transition={{ duration: 2, repeat: Infinity }} />
          <line x1="48" y1="28" x2="48" y2="36" stroke="#ffd93d" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )}
    </motion.div>
  );
}
