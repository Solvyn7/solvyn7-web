export function ColumnSketchIllustration() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-[#EFECE4] dark:bg-[#1E1D1B]">
      <svg
        viewBox="0 0 400 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full object-cover"
      >
        {/* Left half: Architectural engraving */}
        <rect width="200" height="300" fill="#EAE5DC" className="dark:fill-[#252422]" />
        {/* Fine vertical drafting grid */}
        {Array.from({ length: 20 }).map((_, i) => (
          <line
            key={`grid-v-${i}`}
            x1={i * 10}
            y1="0"
            x2={i * 10}
            y2="300"
            stroke="#D8D2C5"
            strokeWidth="0.5"
            className="dark:stroke-[#33312E]"
          />
        ))}
        {Array.from({ length: 30 }).map((_, i) => (
          <line
            key={`grid-h-${i}`}
            x1="0"
            y1={i * 10}
            x2="200"
            y2={i * 10}
            stroke="#D8D2C5"
            strokeWidth="0.5"
            className="dark:stroke-[#33312E]"
          />
        ))}
        {/* Classical fluted columns */}
        <g stroke="#2C2A26" strokeWidth="1.2" className="dark:stroke-[#FAF9F5]">
          {/* Column 1 */}
          <rect x="35" y="60" width="40" height="180" fill="none" strokeWidth="1.5" />
          <line x1="43" y1="60" x2="43" y2="240" strokeWidth="0.75" />
          <line x1="51" y1="60" x2="51" y2="240" strokeWidth="0.75" />
          <line x1="59" y1="60" x2="59" y2="240" strokeWidth="0.75" />
          <line x1="67" y1="60" x2="67" y2="240" strokeWidth="0.75" />
          {/* Column capital */}
          <path d="M30 60 C35 50 75 50 80 60 Z" fill="#D8D2C5" className="dark:fill-[#33312E]" />
          <line x1="28" y1="50" x2="82" y2="50" strokeWidth="2" />
          {/* Column base */}
          <rect x="30" y="240" width="50" height="12" fill="#D8D2C5" className="dark:fill-[#33312E]" />

          {/* Column 2 */}
          <rect x="115" y="60" width="40" height="180" fill="none" strokeWidth="1.5" />
          <line x1="123" y1="60" x2="123" y2="240" strokeWidth="0.75" />
          <line x1="131" y1="60" x2="131" y2="240" strokeWidth="0.75" />
          <line x1="139" y1="60" x2="139" y2="240" strokeWidth="0.75" />
          <line x1="147" y1="60" x2="147" y2="240" strokeWidth="0.75" />
          {/* Column capital */}
          <path d="M110 60 C115 50 155 50 160 60 Z" fill="#D8D2C5" className="dark:fill-[#33312E]" />
          <line x1="108" y1="50" x2="162" y2="50" strokeWidth="2" />
          {/* Column base */}
          <rect x="110" y="240" width="50" height="12" fill="#D8D2C5" className="dark:fill-[#33312E]" />
        </g>

        {/* Right half: Isometric geometric curve study */}
        <rect x="200" width="200" height="300" fill="#E2DDD2" className="dark:fill-[#2C2A27]" />
        {/* Graph paper pattern on right */}
        {Array.from({ length: 20 }).map((_, i) => (
          <line
            key={`rgrid-v-${i}`}
            x1={200 + i * 10}
            y1="0"
            x2={200 + i * 10}
            y2="300"
            stroke="#D0C9BD"
            strokeWidth="0.5"
            className="dark:stroke-[#3B3834]"
          />
        ))}
        {Array.from({ length: 30 }).map((_, i) => (
          <line
            key={`rgrid-h-${i}`}
            x1="200"
            y1={i * 10}
            x2="400"
            y2={i * 10}
            stroke="#D0C9BD"
            strokeWidth="0.5"
            className="dark:stroke-[#3B3834]"
          />
        ))}
        {/* Curving geometric arcs */}
        <path
          d="M200 40 Q280 40 320 120 T400 240"
          stroke="#141413"
          strokeWidth="1.5"
          fill="none"
          className="dark:stroke-[#FAF9F5]"
        />
        <circle cx="280" cy="150" r="70" stroke="#141413" strokeWidth="1.2" fill="none" className="dark:stroke-[#FAF9F5]" />
        <circle cx="340" cy="200" r="45" stroke="#141413" strokeWidth="1" fill="none" className="dark:stroke-[#FAF9F5]" />
      </svg>
    </div>
  );
}

export function CompassRoseIllustration() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-[#FBF9F2] dark:bg-[#1E1D1B]">
      <svg
        viewBox="0 0 400 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full object-cover"
      >
        {/* Split parchment: Left off-white, right warm ochre yellow */}
        <rect width="200" height="300" fill="#FAF7EE" className="dark:fill-[#201F1D]" />
        <rect x="200" width="200" height="300" fill="#F4E8B8" className="dark:fill-[#383321]" />
        {/* Quadrant compass rose */}
        <g transform="translate(200, 260)" stroke="#141413" className="dark:stroke-[#FAF9F5]">
          {/* Concentric radial rings */}
          <circle cx="0" cy="0" r="60" strokeWidth="1" fill="none" />
          <circle cx="0" cy="0" r="120" strokeWidth="1.5" fill="none" />
          <circle cx="0" cy="0" r="180" strokeWidth="1" fill="none" />
          <circle cx="0" cy="0" r="220" strokeWidth="1.5" fill="none" />

          {/* Compass degree tick marks */}
          {Array.from({ length: 36 }).map((_, i) => {
            const angle = (i * 10 * Math.PI) / 180 - Math.PI;
            const x1 = Math.cos(angle) * 210;
            const y1 = Math.sin(angle) * 210;
            const x2 = Math.cos(angle) * 220;
            const y2 = Math.sin(angle) * 220;
            return (
              <line
                key={`tick-${i}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                strokeWidth={i % 3 === 0 ? "1.5" : "0.75"}
              />
            );
          })}

          {/* Navigational star points */}
          <path
            d="M0 -220 L25 -60 L180 -180 L60 -25 L220 0 L60 25 L180 180 L25 60 L0 220 L-25 60 L-180 180 L-60 25 L-220 0 L-60 -25 L-180 -180 L-25 -60 Z"
            fill="none"
            strokeWidth="1.25"
          />
          {/* Shaded facets for etching effect */}
          <path d="M0 -220 L25 -60 L0 0 Z" fill="#141413" fillOpacity="0.85" className="dark:fill-[#FAF9F5]" />
          <path d="M220 0 L60 25 L0 0 Z" fill="#141413" fillOpacity="0.85" className="dark:fill-[#FAF9F5]" />
          <path d="M0 220 L-25 60 L0 0 Z" fill="#141413" fillOpacity="0.85" className="dark:fill-[#FAF9F5]" />
          <path d="M-220 0 L-60 -25 L0 0 Z" fill="#141413" fillOpacity="0.85" className="dark:fill-[#FAF9F5]" />
        </g>
      </svg>
    </div>
  );
}

export function NautilusSpiralIllustration() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-[#141413]">
      <svg
        viewBox="0 0 400 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full object-cover"
      >
        {/* Left vertical emerald green band (exact Anthropic reference pattern) */}
        <rect width="110" height="300" fill="#3D8E53" />
        <rect x="110" width="290" height="300" fill="#141413" />

        {/* Delicate white nautilus chambers */}
        <g transform="translate(255, 155)">
          {/* Golden spiral radiating light */}
          <radialGradient id="nautilus-glow" cx="0" cy="0" r="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="0.4" stopColor="#FFFFFF" stopOpacity="0.3" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <circle cx="0" cy="0" r="30" fill="url(#nautilus-glow)" />

          {/* Spiral chambers */}
          {Array.from({ length: 28 }).map((_, i) => {
            const rot = i * 13;
            const scale = 0.15 + (i * 0.038);
            return (
              <g key={`chamber-${i}`} transform={`rotate(${rot}) scale(${scale})`}>
                <path
                  d="M0 0 C40 -20 80 -60 110 -110 C90 -80 50 -40 0 0"
                  stroke="#FAF9F5"
                  strokeWidth="1.2"
                  fill="none"
                  strokeOpacity={0.4 + (i / 35)}
                />
                <ellipse cx="60" cy="-60" rx="15" ry="30" stroke="#FAF9F5" strokeWidth="0.75" fill="none" strokeOpacity={0.3} />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

export function MosaicCloudsIllustration() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-[#EFECE4] dark:bg-[#1E1D1B]">
      <svg
        viewBox="0 0 400 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full object-cover"
      >
        {/* Classical oil painting sky/clouds background */}
        <defs>
          <linearGradient id="sky-oil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4D6B8C" />
            <stop offset="45%" stopColor="#8DA3B5" />
            <stop offset="70%" stopColor="#C4B49D" />
            <stop offset="100%" stopColor="#8A6B4E" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#sky-oil)" />

        {/* Painterly cloud textures */}
        <ellipse cx="140" cy="180" rx="160" ry="60" fill="#DFD6C5" fillOpacity="0.4" />
        <ellipse cx="260" cy="130" rx="120" ry="50" fill="#EAE2D4" fillOpacity="0.5" />
        <ellipse cx="320" cy="220" rx="140" ry="70" fill="#755E46" fillOpacity="0.35" />

        {/* Modernist mosaic geometric overlay (exact Anthropic visual reference) */}
        {/* Soft pastel sage/stone grid blocks */}
        <rect x="0" y="80" width="70" height="70" fill="#C5D3D0" fillOpacity="0.9" />
        <rect x="70" y="80" width="70" height="70" fill="#D3DDD9" fillOpacity="0.95" />
        <rect x="70" y="150" width="70" height="80" fill="#B4C5C0" fillOpacity="0.9" />
        <rect x="140" y="80" width="60" height="70" fill="#BCCAC6" fillOpacity="0.85" />

        {/* Vibrant cerulean blue rectangular blocks */}
        <rect x="200" y="150" width="85" height="150" fill="#5B8EC9" />
        <rect x="285" y="150" width="115" height="80" fill="#6A9BCC" />
        <rect x="340" y="230" width="60" height="70" fill="#5B8EC9" />

        {/* Subtle grid lines */}
        <line x1="70" y1="0" x2="70" y2="300" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="140" y1="0" x2="140" y2="300" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="200" y1="0" x2="200" y2="300" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="285" y1="0" x2="285" y2="300" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="0" y1="80" x2="400" y2="80" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="0" y1="150" x2="400" y2="150" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="0" y1="230" x2="400" y2="230" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.4" />
      </svg>
    </div>
  );
}

export function CinematicHeroLandscape() {
  return (
    <div className="relative mt-8 sm:mt-12 overflow-hidden rounded-2xl sm:rounded-3xl border border-border shadow-xs">
      <div className="relative aspect-[21/9] sm:aspect-[24/9] w-full overflow-hidden bg-[#2D455E] dark:bg-[#1A2533]">
        <svg
          viewBox="0 0 1200 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full object-cover"
        >
          {/* Atmospheric sky gradient evoking Magritte's clouds */}
          <defs>
            <linearGradient id="cloud-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4A7599" />
              <stop offset="50%" stopColor="#7EABC9" />
              <stop offset="85%" stopColor="#C8DCE8" />
              <stop offset="100%" stopColor="#EBF2F7" />
            </linearGradient>
            <radialGradient id="sun-glow" cx="50%" cy="40%" r="50%">
              <stop offset="0%" stopColor="#FFF9E6" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#FFF9E6" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1200" height="480" fill="url(#cloud-sky)" />
          <rect width="1200" height="480" fill="url(#sun-glow)" />

          {/* Soft painterly cumulus clouds */}
          <g fill="#FFFFFF" fillOpacity="0.82">
            {/* Cloud clump 1 (Left) */}
            <circle cx="160" cy="220" r="70" />
            <circle cx="230" cy="200" r="95" />
            <circle cx="310" cy="215" r="75" />
            <ellipse cx="235" cy="245" rx="140" ry="40" />

            {/* Cloud clump 2 (Center-Left) */}
            <circle cx="480" cy="290" r="65" />
            <circle cx="550" cy="265" r="85" />
            <circle cx="630" cy="285" r="70" />
            <ellipse cx="550" cy="320" rx="120" ry="35" />

            {/* Cloud clump 3 (Center-Right) */}
            <circle cx="780" cy="180" r="80" />
            <circle cx="860" cy="155" r="105" />
            <circle cx="940" cy="175" r="80" />
            <ellipse cx="860" cy="225" rx="150" ry="45" />

            {/* Cloud clump 4 (Right) */}
            <circle cx="1080" cy="270" r="70" />
            <circle cx="1140" cy="250" r="90" />
            <ellipse cx="1110" cy="310" rx="120" ry="40" />

            {/* Foreground wisps */}
            <ellipse cx="380" cy="370" rx="200" ry="30" fillOpacity="0.5" />
            <ellipse cx="720" cy="390" rx="240" ry="35" fillOpacity="0.6" />
          </g>

          {/* Fine film grain overlay line */}
          <line x1="0" y1="479" x2="1200" y2="479" stroke="#E8E6DC" strokeWidth="1" strokeOpacity="0.5" />
        </svg>

        {/* Centered Translucent Play Pill (Anthropic Signature element) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="group flex items-center gap-2 rounded-full border border-white/40 bg-white/30 px-5 py-2.5 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/45">
            <span className="flex size-6 items-center justify-center rounded-full bg-foreground text-background shadow-xs">
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5 translate-x-0.5">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="text-xs font-medium tracking-tight text-foreground/90 font-sans">
              Watch studio overview
            </span>
          </div>
        </div>

        {/* Bottom Right Audio / Controls Button */}
        <div className="absolute bottom-4 right-4 hidden sm:flex items-center gap-2">
          <span className="rounded-full border border-white/30 bg-black/20 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm">
            SOLVYN7 Film
          </span>
        </div>
      </div>
    </div>
  );
}
