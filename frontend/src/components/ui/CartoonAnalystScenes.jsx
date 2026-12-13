import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Hero Companion Mascot Pill:
 * Compact expressive cartoon IT & Data Analyst mini-badge sitting cleanly beside
 * the Hero specialization pill without obscuring the portrait or copy.
 */
export function HeroAnalystMascot() {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      className="inline-flex items-center gap-2.5 pl-1.5 pr-3.5 py-1 rounded-full bg-surface-container-high/90 border border-tertiary/30 shadow-[0_0_20px_rgba(60,221,199,0.14)] backdrop-blur-md select-none cursor-default"
    >
      <div className="w-8 h-8 rounded-full bg-[#0d1418] border border-tertiary/40 flex items-center justify-center overflow-hidden shrink-0">
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="miniHoodie" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3131c0" />
              <stop offset="100%" stopColor="#1b2342" />
            </linearGradient>
          </defs>
          {/* Glow ring */}
          <circle cx="32" cy="32" r="29" fill="#0d1418" />
          {/* Hoodie shoulders */}
          <path d="M12 62 C14 46 22 43 32 43 C42 43 50 46 52 62 Z" fill="url(#miniHoodie)" stroke="#3cddc7" strokeWidth="1.5" />
          {/* Neck */}
          <rect x="28" y="38" width="8" height="7" rx="3" fill="#f3c9a8" />
          {/* Head */}
          <ellipse cx="32" cy="28" rx="13" ry="13.5" fill="#fbd7ba" stroke="#1b2342" strokeWidth="1.8" />
          {/* Stylized Hair */}
          <path d="M18 25 C18 14 26 11 34 12 C42 13 46 17 46 25 C43 20 39 18 32 18 C25 18 21 20 18 25 Z" fill="#161b26" />
          {/* Headphones */}
          <path d="M18 26 C18 14 46 14 46 26" fill="none" stroke="#3cddc7" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="15.5" y="23" width="4.5" height="9" rx="2.2" fill="#c0c1ff" stroke="#101415" strokeWidth="1.2" />
          <rect x="44" y="23" width="4.5" height="9" rx="2.2" fill="#c0c1ff" stroke="#101415" strokeWidth="1.2" />
          {/* Glasses with glowing reflection */}
          <g>
            <rect x="21.5" y="24.5" width="9" height="6.5" rx="2.2" fill="#0e1b22" fillOpacity="0.45" stroke="#3cddc7" strokeWidth="1.5" />
            <rect x="33.5" y="24.5" width="9" height="6.5" rx="2.2" fill="#0e1b22" fillOpacity="0.45" stroke="#3cddc7" strokeWidth="1.5" />
            <line x1="30.5" y1="27.5" x2="33.5" y2="27.5" stroke="#3cddc7" strokeWidth="1.5" />
          </g>
          {/* Expressive Blinking Eyes */}
          <g className="animate-cartoon-blink">
            <circle cx="26" cy="27.8" r="1.6" fill="#101415" />
            <circle cx="38" cy="27.8" r="1.6" fill="#101415" />
            <circle cx="26.6" cy="27.2" r="0.6" fill="#62fae3" />
            <circle cx="38.6" cy="27.2" r="0.6" fill="#62fae3" />
          </g>
          {/* Confident Smile */}
          <path
            d={hovered ? 'M28 34.5 Q32 38.5 36 34.5' : 'M28.5 34.8 Q32 37.5 35.5 34.8'}
            fill="none"
            stroke="#1b2342"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="flex items-center gap-1.5 font-mono text-[11px] text-tertiary tracking-wider uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
        <span>{hovered ? 'Insight Mode: ON' : 'IT & Data Analyst'}</span>
      </div>
    </motion.div>
  );
}

/**
 * Scene 1: Selected Works Header Companion
 * Stylized cartoon IT & Data Analyst character coding and analyzing live charts
 * at a glowing dual-monitor Kinetic Noir desk with steaming coffee & orbiting data pills.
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
      {/* Subtle Ambient Aura */}
      <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-secondary/20 via-tertiary/15 to-transparent blur-2xl opacity-50 group-hover:opacity-85 transition-opacity duration-500 pointer-events-none" />

      <div className="relative rounded-2xl glass-panel border border-white/10 group-hover:border-tertiary/40 p-3 sm:p-4 overflow-hidden transition-colors duration-500">
        {/* Interactive Cartoon Speech Bubble */}
        <motion.div
          animate={{ y: hovered ? -3 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full bg-[#0d1519]/90 border border-tertiary/35 font-mono text-[10px] text-tertiary tracking-wider shadow-md flex items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
          <span>{hovered ? 'MODEL ACCURACY: 98.4%' : 'RUNNING PIPELINE...'}</span>
        </motion.div>

        <svg
          viewBox="0 0 360 220"
          className="w-full h-auto block"
          role="img"
          aria-label="Animated cartoon IT and Data Analyst working at dual monitors"
        >
          <defs>
            <linearGradient id="deskGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1b222c" />
              <stop offset="100%" stopColor="#262d3d" />
            </linearGradient>
            <linearGradient id="screenGlow1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#12272c" />
              <stop offset="100%" stopColor="#0a1116" />
            </linearGradient>
            <linearGradient id="screenGlow2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1c1c3e" />
              <stop offset="100%" stopColor="#0c0e1b" />
            </linearGradient>
            <linearGradient id="hoodieBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3c3ce0" />
              <stop offset="100%" stopColor="#20206b" />
            </linearGradient>
          </defs>

          {/* Background Subtle Dotted Arc */}
          <circle cx="180" cy="118" r="88" fill="none" stroke="#3cddc7" strokeOpacity="0.12" strokeWidth="1.5" strokeDasharray="5 7" className="animate-orbit-slow" />

          {/* Floating Badge: SQL */}
          <g className="animate-cartoon-float" style={{ animationDelay: '0s' }}>
            <rect x="278" y="18" width="54" height="22" rx="11" fill="#131a22" stroke="#3cddc7" strokeWidth="1.5" />
            <text x="305" y="32.5" textAnchor="middle" fill="#3cddc7" fontSize="9.5" fontFamily="monospace" fontWeight="700">SQL</text>
          </g>

          {/* Floating Badge: PY */}
          <g className="animate-cartoon-float" style={{ animationDelay: '1.2s' }}>
            <rect x="18" y="48" width="48" height="22" rx="11" fill="#17162d" stroke="#c0c1ff" strokeWidth="1.5" />
            <text x="42" y="62.5" textAnchor="middle" fill="#c0c1ff" fontSize="9.5" fontFamily="monospace" fontWeight="700">PY/ML</text>
          </g>

          {/* Left Monitor: Animated Data Analytics Bar & Line Chart */}
          <g>
            <rect x="38" y="74" width="116" height="76" rx="10" fill="url(#screenGlow1)" stroke="#3cddc7" strokeWidth="2.2" />
            {/* Window dots */}
            <circle cx="50" cy="84" r="2.2" fill="#ff6b6b" />
            <circle cx="58" cy="84" r="2.2" fill="#ffd93d" />
            <circle cx="66" cy="84" r="2.2" fill="#3cddc7" />
            {/* Animated Chart Bars (anchored to bottom baseline via scaleY) */}
            <motion.rect
              x="52" y="106" width="12" height="34" rx="3" fill="#3cddc7" fillOpacity="0.88"
              style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
              animate={{ scaleY: [0.65, 1, 0.55, 0.8] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.rect
              x="71" y="98" width="12" height="42" rx="3" fill="#c0c1ff" fillOpacity="0.92"
              style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
              animate={{ scaleY: [0.85, 0.58, 1, 0.85] }}
              transition={{ duration: 3.2, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.rect
              x="90" y="96" width="12" height="44" rx="3" fill="#3cddc7"
              style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
              animate={{ scaleY: [0.7, 1, 0.62, 0.7] }}
              transition={{ duration: 3.2, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.rect
              x="109" y="92" width="12" height="48" rx="3" fill="#62fae3"
              style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
              animate={{ scaleY: [0.92, 0.68, 1, 0.92] }}
              transition={{ duration: 3.2, delay: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.rect
              x="128" y="94" width="12" height="46" rx="3" fill="#c0c1ff"
              style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
              animate={{ scaleY: [0.74, 1, 0.64, 0.74] }}
              transition={{ duration: 3.2, delay: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <line x1="48" y1="142" x2="144" y2="142" stroke="#3cddc7" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" />
            {/* Trend sparkline */}
            <path d="M54 110 L76 98 L96 104 L115 90 L135 94" fill="none" stroke="#e0fbf8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            {/* Stand */}
            <path d="M88 150 L104 150 L108 166 L84 166 Z" fill="#232c38" stroke="#3cddc7" strokeOpacity="0.4" strokeWidth="1.4" />
          </g>

          {/* Right Monitor: Live Code & Query Terminal */}
          <g>
            <rect x="218" y="64" width="114" height="84" rx="10" fill="url(#screenGlow2)" stroke="#c0c1ff" strokeWidth="2.2" />
            <circle cx="230" cy="74" r="2.2" fill="#c0c1ff" />
            <circle cx="238" cy="74" r="2.2" fill="#3cddc7" />
            {/* Animated Typing Code Bars */}
            <motion.rect x="230" y="86" width="54" height="5" rx="2.5" fill="#3cddc7" animate={{ width: [54, 72, 54] }} transition={{ duration: 2.6, repeat: Infinity }} />
            <rect x="230" y="97" width="84" height="4.5" rx="2.2" fill="#c0c1ff" fillOpacity="0.6" />
            <motion.rect x="238" y="107" width="66" height="4.5" rx="2.2" fill="#e0fbf8" fillOpacity="0.75" animate={{ width: [66, 44, 74, 66] }} transition={{ duration: 3.1, repeat: Infinity }} />
            <rect x="238" y="117" width="52" height="4.5" rx="2.2" fill="#3cddc7" fillOpacity="0.65" />
            <motion.rect x="230" y="127" width="76" height="4.5" rx="2.2" fill="#c0c1ff" fillOpacity="0.85" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.8, repeat: Infinity }} />
            {/* Stand */}
            <path d="M268 148 L284 148 L288 166 L264 166 Z" fill="#232c38" stroke="#c0c1ff" strokeOpacity="0.4" strokeWidth="1.4" />
          </g>

          {/* Cartoon Data Analyst Character (Center Foreground) */}
          <motion.g
            animate={{ y: [0, -3.5, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Chair Backrest */}
            <rect x="148" y="108" width="66" height="62" rx="16" fill="#181f29" stroke="#3cddc7" strokeOpacity="0.35" strokeWidth="2" />

            {/* Hoodie Torso */}
            <path d="M142 174 C144 142 158 134 181 134 C204 134 218 142 220 174 Z" fill="url(#hoodieBody)" stroke="#101415" strokeWidth="2.4" />
            {/* Hoodie Collar Strings */}
            <line x1="173" y1="138" x2="172" y2="154" stroke="#3cddc7" strokeWidth="2" strokeLinecap="round" />
            <line x1="189" y1="138" x2="190" y2="154" stroke="#3cddc7" strokeWidth="2" strokeLinecap="round" />

            {/* Neck */}
            <rect x="174" y="123" width="14" height="14" rx="5" fill="#f0c19d" stroke="#101415" strokeWidth="1.8" />

            {/* Cartoon Head */}
            <ellipse cx="181" cy="100" rx="25" ry="26" fill="#fbd7ba" stroke="#101415" strokeWidth="2.4" />

            {/* Ears */}
            <circle cx="155" cy="102" r="5" fill="#f3c5a0" stroke="#101415" strokeWidth="2" />
            <circle cx="207" cy="102" r="5" fill="#f3c5a0" stroke="#101415" strokeWidth="2" />

            {/* Stylized Cartoon Hair */}
            <path
              d="M155 96 C154 73 169 66 184 67 C199 68 208 77 207 96 C202 86 194 82 181 83 C168 84 161 87 155 96 Z"
              fill="#151924"
              stroke="#101415"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Hair Highlight */}
            <path d="M170 74 Q182 71 193 76" fill="none" stroke="#c0c1ff" strokeOpacity="0.45" strokeWidth="2.2" strokeLinecap="round" />

            {/* Headphones Band + Cups */}
            <path d="M154 98 C154 67 208 67 208 98" fill="none" stroke="#3cddc7" strokeWidth="4" strokeLinecap="round" />
            <rect x="148" y="92" width="9" height="19" rx="4.5" fill="#c0c1ff" stroke="#101415" strokeWidth="2" />
            <rect x="205" y="92" width="9" height="19" rx="4.5" fill="#c0c1ff" stroke="#101415" strokeWidth="2" />

            {/* Cartoon Glasses */}
            <rect x="162" y="94" width="16" height="12" rx="4" fill="#0d1e26" fillOpacity="0.4" stroke="#3cddc7" strokeWidth="2.2" />
            <rect x="184" y="94" width="16" height="12" rx="4" fill="#0d1e26" fillOpacity="0.4" stroke="#3cddc7" strokeWidth="2.2" />
            <line x1="178" y1="99" x2="184" y2="99" stroke="#3cddc7" strokeWidth="2.2" />
            {/* Cyan Glass Glint */}
            <line x1="165" y1="97" x2="169" y2="103" stroke="#e0fbf8" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="187" y1="97" x2="191" y2="103" stroke="#e0fbf8" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />

            {/* Blinking Eyes */}
            <g className="animate-cartoon-blink">
              <circle cx="170" cy="100" r="2.6" fill="#101415" />
              <circle cx="192" cy="100" r="2.6" fill="#101415" />
              <circle cx="171" cy="99" r="0.9" fill="#62fae3" />
              <circle cx="193" cy="99" r="0.9" fill="#62fae3" />
            </g>

            {/* Cheeks & Confident Grin */}
            <ellipse cx="163" cy="109" rx="3.2" ry="1.8" fill="#ff9e9e" fillOpacity="0.45" />
            <ellipse cx="199" cy="109" rx="3.2" ry="1.8" fill="#ff9e9e" fillOpacity="0.45" />
            <path d="M174 112 Q181 118 188 112" fill="none" stroke="#101415" strokeWidth="2.2" strokeLinecap="round" />

            {/* Animated Typing Hands */}
            <motion.ellipse
              cx="162" cy="166" rx="9" ry="6" fill="#fbd7ba" stroke="#101415" strokeWidth="2"
              animate={{ y: [0, -3, 0, -2, 0] }}
              transition={{ duration: 0.9, repeat: Infinity }}
            />
            <motion.ellipse
              cx="200" cy="166" rx="9" ry="6" fill="#fbd7ba" stroke="#101415" strokeWidth="2"
              animate={{ y: [-2, 0, -3, 0, -2] }}
              transition={{ duration: 0.9, delay: 0.2, repeat: Infinity }}
            />
          </motion.g>

          {/* Desk Surface */}
          <rect x="20" y="166" width="320" height="12" rx="6" fill="url(#deskGrad)" stroke="#3cddc7" strokeOpacity="0.45" strokeWidth="1.8" />
          {/* Glowing Keyboard */}
          <rect x="148" y="162" width="66" height="6" rx="3" fill="#101415" stroke="#3cddc7" strokeWidth="1.5" />
          <line x1="156" y1="165" x2="206" y2="165" stroke="#3cddc7" strokeWidth="1.6" strokeDasharray="3 3" />

          {/* Steaming Cartoon Coffee Mug */}
          <g>
            <path d="M294 148 C292 141 297 137 294 131" fill="none" stroke="#e0fbf8" strokeWidth="1.8" strokeLinecap="round" className="animate-steam" />
            <path d="M302 148 C300 140 305 136 302 129" fill="none" stroke="#3cddc7" strokeWidth="1.8" strokeLinecap="round" className="animate-steam" style={{ animationDelay: '0.9s' }} />
            <rect x="286" y="150" width="22" height="16" rx="4" fill="#c0c1ff" stroke="#101415" strokeWidth="2" />
            <path d="M308 153 C314 153 314 162 308 162" fill="none" stroke="#c0c1ff" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="297" cy="158" r="3" fill="#101415" />
          </g>

          {/* Desk Shadow Reflection */}
          <ellipse cx="180" cy="196" rx="132" ry="7" fill="#3cddc7" fillOpacity="0.1" />
        </svg>
      </div>
    </motion.div>
  );
}

/**
 * Scene 2: Experience & Education Header Companion
 * Bridges Material Physics (glowing animated lab flask + orbiting atom) with
 * Credit Risk Data Analytics (animated live scorecard gauge + data stream).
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
      <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-tertiary/20 via-secondary/15 to-transparent blur-2xl opacity-45 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none" />

      <div className="relative rounded-2xl glass-panel border border-white/10 group-hover:border-tertiary/40 p-3 sm:p-4 overflow-hidden transition-colors duration-500">
        <svg
          viewBox="0 0 360 205"
          className="w-full h-auto block"
          role="img"
          aria-label="Animated cartoon bridging Material Physics research and Data Analytics risk modeling"
        >
          <defs>
            <linearGradient id="flaskLiquid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#62fae3" />
              <stop offset="100%" stopColor="#008a7b" />
            </linearGradient>
            <linearGradient id="gaugeArc" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#c0c1ff" />
              <stop offset="55%" stopColor="#3cddc7" />
              <stop offset="100%" stopColor="#62fae3" />
            </linearGradient>
          </defs>

          {/* Left World: Material Physics Cartoon Lab Flask + Orbiting Atom */}
          <g className="animate-cartoon-float">
            <rect x="20" y="34" width="118" height="136" rx="16" fill="#11181f" stroke="#3cddc7" strokeOpacity="0.35" strokeWidth="1.8" />
            <text x="79" y="54" textAnchor="middle" fill="#3cddc7" fontSize="9.5" fontFamily="monospace" fontWeight="700">PHYSICS LAB</text>

            {/* Orbiting Atom Behind Flask */}
            <g className="animate-orbit-slow" style={{ transformOrigin: '79px 104px' }}>
              <ellipse cx="79" cy="104" rx="34" ry="12" fill="none" stroke="#c0c1ff" strokeOpacity="0.4" strokeWidth="1.4" />
              <ellipse cx="79" cy="104" rx="34" ry="12" fill="none" stroke="#3cddc7" strokeOpacity="0.4" strokeWidth="1.4" transform="rotate(60 79 104)" />
              <circle cx="113" cy="104" r="3.2" fill="#c0c1ff" />
            </g>

            {/* Cartoon Erlenmeyer Flask */}
            <path d="M70 72 L88 72 L88 92 L106 134 C108 139 104 144 98 144 L60 144 C54 144 50 139 52 134 L70 92 Z" fill="#17242c" stroke="#e0fbf8" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M63 114 L95 114 L103 134 C104 137 102 140 98 140 L60 140 C56 140 54 137 55 134 Z" fill="url(#flaskLiquid)" />
            <rect x="67" y="68" width="24" height="5" rx="2.5" fill="#3cddc7" />

            {/* Rising Bubbles */}
            <motion.circle cx="72" cy="128" r="3" fill="#e0fbf8" animate={{ cy: [132, 102], opacity: [0.9, 0] }} transition={{ duration: 2.2, repeat: Infinity }} />
            <motion.circle cx="85" cy="132" r="2.4" fill="#e0fbf8" animate={{ cy: [134, 96], opacity: [0.85, 0] }} transition={{ duration: 2.6, delay: 0.7, repeat: Infinity }} />
            <motion.circle cx="79" cy="124" r="2" fill="#ffffff" animate={{ cy: [128, 92], opacity: [0.8, 0] }} transition={{ duration: 2.0, delay: 1.3, repeat: Infinity }} />

            <text x="79" y="160" textAnchor="middle" fill="#c4c7c7" fontSize="9" fontFamily="monospace">SEM · XRD · ASTM</text>
          </g>

          {/* Animated Data Pipeline Bridge */}
          <g>
            <path d="M138 102 L222 102" fill="none" stroke="#3cddc7" strokeWidth="2.4" strokeDasharray="6 6" className="animate-dash-flow" />
            <motion.circle
              cy="102" r="5" fill="#62fae3"
              animate={{ cx: [144, 216] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <rect x="155" y="76" width="50" height="18" rx="9" fill="#1c2135" stroke="#c0c1ff" strokeWidth="1.4" />
            <text x="180" y="88" textAnchor="middle" fill="#c0c1ff" fontSize="8.5" fontFamily="monospace" fontWeight="700">ETL &gt;</text>
          </g>

          {/* Right World: Credit Scorecard & Risk Analytics Card */}
          <g className="animate-cartoon-float" style={{ animationDelay: '0.8s' }}>
            <rect x="222" y="34" width="118" height="136" rx="16" fill="#131627" stroke="#c0c1ff" strokeOpacity="0.45" strokeWidth="1.8" />
            <text x="281" y="54" textAnchor="middle" fill="#c0c1ff" fontSize="9.5" fontFamily="monospace" fontWeight="700">RISK ENGINE</text>

            {/* Scorecard Gauge Arc */}
            <path d="M244 118 A37 37 0 0 1 318 118" fill="none" stroke="#242942" strokeWidth="9" strokeLinecap="round" />
            <path d="M244 118 A37 37 0 0 1 318 118" fill="none" stroke="url(#gaugeArc)" strokeWidth="9" strokeLinecap="round" />

            {/* Animated Sweeping Gauge Needle */}
            <motion.g
              style={{ transformOrigin: '281px 118px' }}
              animate={{ rotate: [-38, 34, 16, 42, -38] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <line x1="281" y1="118" x2="281" y2="85" stroke="#e0fbf8" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="281" cy="118" r="5" fill="#3cddc7" stroke="#101415" strokeWidth="1.8" />
            </motion.g>

            {/* Metric Chips */}
            <rect x="236" y="132" width="42" height="18" rx="5" fill="#1b262c" stroke="#3cddc7" strokeOpacity="0.4" strokeWidth="1.2" />
            <text x="257" y="144" textAnchor="middle" fill="#3cddc7" fontSize="8.5" fontFamily="monospace" fontWeight="700">KS OK</text>
            <rect x="284" y="132" width="42" height="18" rx="5" fill="#202042" stroke="#c0c1ff" strokeOpacity="0.4" strokeWidth="1.2" />
            <text x="305" y="144" textAnchor="middle" fill="#c0c1ff" fontSize="8.5" fontFamily="monospace" fontWeight="700">PSI✓</text>

            <text x="281" y="162" textAnchor="middle" fill="#c4c7c7" fontSize="9" fontFamily="monospace">BRI · SCORECARD</text>
          </g>
        </svg>
      </div>
    </motion.div>
  );
}

/**
 * Scene 3: Achievements & Self Development Companion
 * Cartoon IT & Data specialist celebrating certified milestones with glowing trophy,
 * BNSP verified shield, and sparkling level-up stars.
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
      <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-secondary/25 via-tertiary/15 to-transparent blur-2xl opacity-45 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none" />

      <div className="relative rounded-2xl glass-panel border border-white/10 group-hover:border-secondary/40 p-3 sm:p-4 overflow-hidden transition-colors duration-500">
        <svg
          viewBox="0 0 330 190"
          className="w-full h-auto block"
          role="img"
          aria-label="Animated cartoon developer with certified trophy and rising skill graph"
        >
          {/* Floating Sparkling Stars */}
          <motion.path
            d="M46 42 L49 50 L57 53 L49 56 L46 64 L43 56 L35 53 L43 50 Z"
            fill="#ffd93d"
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

          {/* Glowing Cartoon Trophy (Left) */}
          <g className="animate-cartoon-float">
            <path d="M68 74 L112 74 L106 112 C104 122 97 128 90 128 C83 128 76 122 74 112 Z" fill="#f5b942" stroke="#101415" strokeWidth="2.4" strokeLinejoin="round" />
            {/* Trophy Handles */}
            <path d="M70 82 C56 82 56 104 73 104" fill="none" stroke="#f5b942" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M110 82 C124 82 124 104 107 104" fill="none" stroke="#f5b942" strokeWidth="3.2" strokeLinecap="round" />
            {/* Stem & Base */}
            <rect x="85" y="128" width="10" height="16" fill="#e5a024" stroke="#101415" strokeWidth="2" />
            <rect x="70" y="144" width="40" height="11" rx="4" fill="#272c40" stroke="#c0c1ff" strokeWidth="1.8" />
            {/* Star Emblem */}
            <path d="M90 88 L92.8 94.5 L99.5 95.2 L94.3 99.6 L95.9 106 L90 102.6 L84.1 106 L85.7 99.6 L80.5 95.2 L87.2 94.5 Z" fill="#fff7d6" />
          </g>

          {/* Certified BNSP Shield + Rising Skill Graph Card (Right) */}
          <g className="animate-cartoon-float" style={{ animationDelay: '0.7s' }}>
            <rect x="148" y="42" width="154" height="114" rx="14" fill="#121725" stroke="#c0c1ff" strokeOpacity="0.5" strokeWidth="2" />
            {/* Shield Icon */}
            <path d="M174 58 L190 64 V77 C190 86 183 92 174 96 C165 92 158 86 158 77 V64 Z" fill="#1c353a" stroke="#3cddc7" strokeWidth="2" />
            <path d="M168 77 L172.5 81.5 L181 72" fill="none" stroke="#62fae3" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

            <text x="200" y="72" fill="#e0e3e5" fontSize="11" fontFamily="monospace" fontWeight="700">CERTIFIED</text>
            <text x="200" y="86" fill="#3cddc7" fontSize="9.5" fontFamily="monospace">BNSP · SKKNI</text>

            {/* Animated Rising Growth Line */}
            <path d="M164 136 L192 126 L218 130 L248 110 L284 96" fill="none" stroke="#c0c1ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <motion.circle
              cx="284" cy="96" r="4.5" fill="#3cddc7"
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
 * Friendly cartoon IT specialist waving while launching a glowing data-packet paper plane.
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
      <div className="rounded-2xl glass-panel border border-white/10 px-4 py-3 flex items-center gap-4">
        <svg viewBox="0 0 110 72" className="w-24 h-16 shrink-0" role="img" aria-label="Animated cartoon messenger sending data packet">
          {/* Dashed Curved Trajectory */}
          <path
            d="M46 46 C62 20 82 14 100 20"
            fill="none"
            stroke="#3cddc7"
            strokeOpacity="0.55"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            className="animate-dash-flow"
          />

          {/* Flying Neon Paper Plane */}
          <motion.g
            animate={{ x: [0, 6, 0], y: [0, -4, 0], rotate: [-4, 4, -4] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '92px 20px' }}
          >
            <path d="M80 22 L104 14 L92 31 L88 24 Z" fill="#3cddc7" stroke="#101415" strokeWidth="1.5" strokeLinejoin="round" />
            <line x1="104" y1="14" x2="88" y2="24" stroke="#0b0f10" strokeWidth="1.2" />
          </motion.g>

          {/* Cartoon Character Bust */}
          <g className="animate-cartoon-float">
            <path d="M10 70 C12 52 20 48 30 48 C40 48 48 52 50 70 Z" fill="#3131c0" stroke="#101415" strokeWidth="2" />
            <ellipse cx="30" cy="32" rx="14" ry="14.5" fill="#fbd7ba" stroke="#101415" strokeWidth="2" />
            <path d="M16 29 C16 17 24 14 32 15 C40 16 44 20 44 29 C40 23 35 21 29 21 C23 21 19 24 16 29 Z" fill="#151924" />
            <rect x="20" y="29" width="8.5" height="6" rx="2" fill="#0d1e26" fillOpacity="0.4" stroke="#3cddc7" strokeWidth="1.5" />
            <rect x="31.5" y="29" width="8.5" height="6" rx="2" fill="#0d1e26" fillOpacity="0.4" stroke="#3cddc7" strokeWidth="1.5" />
            <line x1="28.5" y1="32" x2="31.5" y2="32" stroke="#3cddc7" strokeWidth="1.5" />
            <g className="animate-cartoon-blink">
              <circle cx="24.2" cy="32" r="1.4" fill="#101415" />
              <circle cx="35.8" cy="32" r="1.4" fill="#101415" />
            </g>
            <path d="M26 39 Q30 42.5 34 39" fill="none" stroke="#101415" strokeWidth="1.7" strokeLinecap="round" />
            {/* Waving Hand */}
            <motion.circle
              cx="53" cy="48" r="5" fill="#fbd7ba" stroke="#101415" strokeWidth="1.8"
              animate={{ rotate: [-12, 16, -12], y: [0, -3, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            />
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
 * Compact Animated Cartoon Avatar for Navbar & Footer brand emblem
 */
export function NavCartoonAvatar({ className = 'w-9 h-9' }) {
  return (
    <motion.div
      whileHover={{ scale: 1.12, rotate: -6 }}
      transition={{ type: 'spring', stiffness: 320, damping: 16 }}
      className={`rounded-full bg-[#0d1418] border border-tertiary/50 shadow-[0_0_14px_rgba(60,221,199,0.28)] overflow-hidden shrink-0 select-none ${className}`}
    >
      <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
        <circle cx="32" cy="32" r="30" fill="#0d1418" />
        <path d="M12 62 C14 46 22 43 32 43 C42 43 50 46 52 62 Z" fill="#3131c0" stroke="#3cddc7" strokeWidth="1.5" />
        <rect x="28" y="38" width="8" height="7" rx="3" fill="#f3c9a8" />
        <ellipse cx="32" cy="28" rx="13" ry="13.5" fill="#fbd7ba" stroke="#1b2342" strokeWidth="1.8" />
        <path d="M18 25 C18 14 26 11 34 12 C42 13 46 17 46 25 C43 20 39 18 32 18 C25 18 21 20 18 25 Z" fill="#161b26" />
        <path d="M18 26 C18 14 46 14 46 26" fill="none" stroke="#3cddc7" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="15.5" y="23" width="4.5" height="9" rx="2.2" fill="#c0c1ff" stroke="#101415" strokeWidth="1.2" />
        <rect x="44" y="23" width="4.5" height="9" rx="2.2" fill="#c0c1ff" stroke="#101415" strokeWidth="1.2" />
        <rect x="21.5" y="24.5" width="9" height="6.5" rx="2.2" fill="#0e1b22" fillOpacity="0.45" stroke="#3cddc7" strokeWidth="1.5" />
        <rect x="33.5" y="24.5" width="9" height="6.5" rx="2.2" fill="#0e1b22" fillOpacity="0.45" stroke="#3cddc7" strokeWidth="1.5" />
        <line x1="30.5" y1="27.5" x2="33.5" y2="27.5" stroke="#3cddc7" strokeWidth="1.5" />
        <g className="animate-cartoon-blink">
          <circle cx="26" cy="27.8" r="1.6" fill="#101415" />
          <circle cx="38" cy="27.8" r="1.6" fill="#101415" />
        </g>
        <path d="M28 34.8 Q32 38 36 34.8" fill="none" stroke="#1b2342" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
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
          <ellipse cx="32" cy="32" rx="19" ry="8" stroke="#c0c1ff" strokeWidth="2.2" transform="rotate(35 32 32)" />
          <circle cx="48" cy="24" r="3" fill="#ffd93d" />
          <circle cx="16" cy="40" r="3" fill="#c0c1ff" />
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
          {/* Subtle Grid Baseline */}
          <line x1="14" y1="47" x2="50" y2="47" stroke="#c0c1ff" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" />
          {/* Animated Rising Analytics Bars (anchored to baseline y=45 via scaleY) */}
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
          {/* Trend Line Spark */}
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
