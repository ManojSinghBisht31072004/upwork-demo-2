import React from 'react';

export const SayanTreeEmblem: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="30" stroke="#A58B5E" strokeWidth="1.25" />
    <circle cx="32" cy="32" r="26.5" stroke="#A58B5E" strokeWidth="0.6" strokeOpacity="0.45" />
    <path
      d="M32 50V22M32 34L22 25M32 31L42 23M32 25L26 17M32 25L38 17"
      stroke="#A58B5E"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M19 26C19 18 25 12 32 12C39 12 45 18 45 26C45 31 41 35 37 36.5M27 36.5C23 35 19 31 19 26Z"
      stroke="#A58B5E"
      strokeWidth="1.15"
      strokeLinecap="round"
    />
    <path d="M23 50H41" stroke="#A58B5E" strokeWidth="1.15" strokeLinecap="round" />
    <circle cx="23" cy="22" r="1.4" fill="#A58B5E" />
    <circle cx="41" cy="21" r="1.4" fill="#A58B5E" />
    <circle cx="32" cy="14" r="1.4" fill="#A58B5E" />
  </svg>
);

export const WildHarvestedSeal: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg
    viewBox="0 0 140 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Wild Harvested in Siberia Seal"
  >
    <circle cx="70" cy="70" r="66" fill="#101B17" fillOpacity="0.42" stroke="#A58B5E" strokeWidth="1" strokeOpacity="0.85" />
    <circle cx="70" cy="70" r="46" stroke="#A58B5E" strokeWidth="0.8" strokeOpacity="0.55" />
    <defs>
      <path id="topArc" d="M 22,70 A 48,48 0 1,1 118,70" />
      <path id="bottomArc" d="M 118,70 A 48,48 0 1,1 22,70" />
    </defs>
    <text
      fill="#F3EFE5"
      fontSize="9.2"
      fontFamily="Manrope, sans-serif"
      letterSpacing="2.4"
      fontWeight="500"
    >
      <textPath href="#topArc" startOffset="50%" textAnchor="middle">
        WILD HARVESTED
      </textPath>
    </text>
    <text
      fill="#A58B5E"
      fontSize="9"
      fontFamily="Manrope, sans-serif"
      letterSpacing="2.8"
      fontWeight="500"
    >
      <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">
        SAYAN · SIBERIA
      </textPath>
    </text>
    <g transform="translate(38, 38)">
      <path
        d="M32 50V22M32 34L22 25M32 31L42 23M32 25L26 17M32 25L38 17"
        stroke="#A58B5E"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M19 26C19 18 25 12 32 12C39 12 45 18 45 26"
        stroke="#A58B5E"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M23 50H41" stroke="#A58B5E" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  </svg>
);

export const SayanMountainsMapSvg: React.FC<{ className?: string }> = ({ className = 'w-full h-auto' }) => (
  <svg
    viewBox="0 0 640 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Cartographic illustration of the Sayan Mountains and Yenisei river basin in southern Siberia"
  >
    <rect width="640" height="420" fill="#101B17" />
    <rect x="16" y="16" width="608" height="388" stroke="#A58B5E" strokeOpacity="0.3" strokeWidth="1" />

    {/* Latitude / Longitude grid */}
    <g stroke="#7B8063" strokeOpacity="0.18" strokeWidth="0.75" strokeDasharray="3 4">
      <line x1="16" y1="105" x2="624" y2="105" />
      <line x1="16" y1="210" x2="624" y2="210" />
      <line x1="16" y1="315" x2="624" y2="315" />
      <line x1="160" y1="16" x2="160" y2="404" />
      <line x1="320" y1="16" x2="320" y2="404" />
      <line x1="480" y1="16" x2="480" y2="404" />
    </g>

    {/* Topographic contour rings */}
    <path
      d="M84 268C138 220 198 188 265 198C332 208 380 158 456 146C516 136 558 172 574 222C586 258 552 324 470 332C374 340 296 312 222 332C150 352 94 316 84 268Z"
      stroke="#7B8063"
      strokeOpacity="0.35"
      strokeWidth="1"
    />
    <path
      d="M144 264C186 226 234 214 282 224C344 236 392 184 446 178C496 172 530 198 532 232C534 274 486 300 426 298C354 296 292 280 232 296C174 310 132 290 144 264Z"
      stroke="#A58B5E"
      strokeOpacity="0.35"
      strokeWidth="1"
    />
    <path
      d="M210 256C252 232 298 242 350 226C396 212 442 198 474 220C498 238 476 274 422 272C362 270 302 252 250 268C214 280 192 268 210 256Z"
      stroke="#A58B5E"
      strokeOpacity="0.5"
      strokeWidth="1"
    />

    {/* Sayan Mountain Ridges */}
    <path
      d="M78 268L130 218L164 236L220 172L268 212L318 158L364 198L428 134L486 184L532 152L578 210"
      stroke="#D8CBB6"
      strokeOpacity="0.65"
      strokeWidth="1.25"
      strokeLinejoin="round"
    />

    {/* Yenisei River course */}
    <path
      d="M366 364C348 318 320 294 314 248C308 202 276 172 262 126C252 94 240 66 234 42"
      stroke="#A58B5E"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeDasharray="1 0"
    />

    {/* Birch & Harvest Region Markers */}
    <g>
      <circle cx="264" cy="204" r="5" fill="#A58B5E" />
      <circle cx="264" cy="204" r="11" stroke="#A58B5E" strokeOpacity="0.45" />
      <text x="150" y="196" fill="#F3EFE5" fontSize="11" fontFamily="Cormorant Garamond, serif">
        Western Sayan Birch Belt
      </text>

      <circle cx="428" cy="168" r="5" fill="#A58B5E" />
      <circle cx="428" cy="168" r="11" stroke="#A58B5E" strokeOpacity="0.45" />
      <text x="444" y="164" fill="#F3EFE5" fontSize="11" fontFamily="Cormorant Garamond, serif">
        Eastern Sayan Taiga
      </text>

      <circle cx="314" cy="252" r="3.5" fill="#D8CBB6" />
      <text x="328" y="256" fill="#D8CBB6" fontSize="10" fontFamily="Manrope, sans-serif" opacity="0.85">
        Upper Yenisei Basin
      </text>
    </g>

    {/* Coordinates & Compass */}
    <text x="32" y="42" fill="#A58B5E" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
      SAYAN REGION · SIBERIA
    </text>
    <text x="32" y="388" fill="#7B8063" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
      52°45′N 93°12′E · ELEV. 800–2,400 M
    </text>

    {/* Compass rose */}
    <g transform="translate(572, 64)">
      <circle cx="0" cy="0" r="18" stroke="#A58B5E" strokeOpacity="0.4" strokeWidth="0.9" />
      <path d="M0 -14L3 0L0 14L-3 0Z" fill="#A58B5E" fillOpacity="0.7" />
      <path d="M-14 0L0 -3L14 0L0 3Z" stroke="#A58B5E" strokeOpacity="0.5" strokeWidth="0.8" />
      <text x="-3" y="-21" fill="#A58B5E" fontSize="8" fontFamily="JetBrains Mono, monospace">
        N
      </text>
    </g>
  </svg>
);

export const ChagaAnatomyDiagramSvg: React.FC<{ className?: string }> = ({ className = 'w-full h-auto' }) => (
  <svg
    viewBox="0 0 540 340"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Botanical cross-section diagram of Inonotus obliquus sclerotium on silver birch bark"
  >
    <rect width="540" height="340" fill="#EFE9DB" />
    <rect x="12" y="12" width="516" height="316" stroke="#292722" strokeOpacity="0.18" />

    {/* Birch Trunk Vertical Cutaway */}
    <path d="M92 38H184V302H92V38Z" fill="#D8CBB6" fillOpacity="0.55" stroke="#292722" strokeWidth="1.2" />
    <line x1="122" y1="38" x2="122" y2="302" stroke="#292722" strokeOpacity="0.22" strokeDasharray="4 4" />
    <line x1="158" y1="38" x2="158" y2="302" stroke="#292722" strokeOpacity="0.3" />
    <path d="M98 78H116M102 126H118M96 218H114M100 264H118" stroke="#292722" strokeOpacity="0.5" strokeWidth="1.5" />

    {/* Chaga Sclerotium Growth */}
    <path
      d="M174 108C214 96 266 102 292 134C316 164 312 208 282 232C250 256 206 250 174 234V108Z"
      fill="#A58B5E"
      fillOpacity="0.28"
      stroke="#292722"
      strokeWidth="1.4"
    />
    {/* Outer Melanin Charcoal Crust */}
    <path
      d="M238 104C272 108 302 136 308 168C314 202 296 232 258 246C242 252 228 248 220 242C246 226 262 198 260 168C258 138 244 118 238 104Z"
      fill="#292722"
      fillOpacity="0.88"
    />

    {/* Callout Leaders */}
    <g stroke="#292722" strokeOpacity="0.65" strokeWidth="0.9">
      <line x1="138" y1="84" x2="342" y2="84" />
      <circle cx="138" cy="84" r="2.5" fill="#292722" />

      <line x1="286" y1="148" x2="342" y2="148" />
      <circle cx="286" cy="148" r="2.5" fill="#F3EFE5" stroke="#292722" />

      <line x1="224" y1="186" x2="342" y2="186" />
      <circle cx="224" cy="186" r="2.5" fill="#292722" />

      <line x1="168" y1="244" x2="342" y2="244" />
      <circle cx="168" cy="244" r="2.5" fill="#292722" />
    </g>

    {/* Labels */}
    <g fill="#292722" fontFamily="Manrope, sans-serif">
      <text x="352" y="80" fontSize="11" fontWeight="600">01. Betula Bark &amp; Sapwood</text>
      <text x="352" y="96" fontSize="10" fillOpacity="0.7">Host tree supplying betulin precursors</text>

      <text x="352" y="144" fontSize="11" fontWeight="600">02. Melanin Outer Crust</text>
      <text x="352" y="160" fontSize="10" fillOpacity="0.7">Cracked charcoal-black protective shield</text>

      <text x="352" y="182" fontSize="11" fontWeight="600">03. Golden Woody Core</text>
      <text x="352" y="198" fontSize="10" fillOpacity="0.7">Dense mycelium &amp; polysaccharide matrix</text>

      <text x="352" y="240" fontSize="11" fontWeight="600">04. Living Trunk Margin</text>
      <text x="352" y="256" fontSize="10" fillOpacity="0.7">Intact root left during selective harvest</text>
    </g>

    <text x="28" y="310" fill="#292722" fillOpacity="0.55" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
      PLATE II · INONOTUS OBLIQUUS / BETULA PENDULA SYMBIOSIS
    </text>
  </svg>
);

export const ExtractionProcessDiagramSvg: React.FC<{ className?: string }> = ({ className = 'w-full h-auto' }) => (
  <svg
    viewBox="0 0 760 190"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Four-stage Sayan Chaga harvesting and extraction diagram"
  >
    <rect width="760" height="190" fill="#172820" />
    <rect x="1" y="1" width="758" height="188" stroke="#A58B5E" strokeOpacity="0.25" />

    {/* Connecting hairline */}
    <line x1="95" y1="68" x2="665" y2="68" stroke="#A58B5E" strokeOpacity="0.35" strokeDasharray="4 4" />

    {[
      { x: 95, step: '01', title: 'Winter Harvest', sub: 'Dormant birch forest' },
      { x: 285, step: '02', title: 'Controlled Drying', sub: 'Low-heat air curing' },
      { x: 475, step: '03', title: 'Gentle Extraction', sub: 'Water & dual fractions' },
      { x: 665, step: '04', title: 'Freeze-Drying', sub: 'Pure extract, no fillers' },
    ].map((node) => (
      <g key={node.step} transform={`translate(${node.x}, 68)`}>
        <circle cx="0" cy="0" r="24" fill="#101B17" stroke="#A58B5E" strokeWidth="1.2" />
        <text
          x="0"
          y="4"
          textAnchor="middle"
          fill="#A58B5E"
          fontSize="12"
          fontFamily="JetBrains Mono, monospace"
        >
          {node.step}
        </text>
        <text
          x="0"
          y="50"
          textAnchor="middle"
          fill="#F3EFE5"
          fontSize="15"
          fontFamily="Cormorant Garamond, serif"
        >
          {node.title}
        </text>
        <text
          x="0"
          y="70"
          textAnchor="middle"
          fill="#D8CBB6"
          fillOpacity="0.75"
          fontSize="11"
          fontFamily="Manrope, sans-serif"
        >
          {node.sub}
        </text>
      </g>
    ))}
  </svg>
);
