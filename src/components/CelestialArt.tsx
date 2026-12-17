import React from "react";
import type { ServiceIconKey } from "@/types";

export function BrandLogoMark({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" stroke="url(#goldGrad)" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="24" stroke="url(#goldGrad)" strokeWidth="0.75" strokeDasharray="2 3" />
      {/* Sacred Vedic Diamond / Kundli geometry */}
      <polygon
        points="32,8 56,32 32,56 8,32"
        stroke="url(#goldGrad)"
        strokeWidth="1.25"
        fill="rgba(212,175,55,0.06)"
      />
      <rect
        x="15"
        y="15"
        width="34"
        height="34"
        stroke="url(#goldGrad)"
        strokeWidth="1"
        opacity="0.75"
      />
      {/* Central Sun & Crescent */}
      <circle cx="32" cy="32" r="6.5" stroke="url(#goldGrad)" strokeWidth="1.4" fill="rgba(212,175,55,0.18)" />
      <circle cx="32" cy="32" r="2" fill="#F2D57E" />
      <path d="M32 18V22M32 42V46M18 32H22M42 32H46" stroke="#F2D57E" strokeWidth="1.2" strokeLinecap="round" />
      <defs>
        <linearGradient id="goldGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5E09B" />
          <stop offset="0.5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#9C7921" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function HeroCelestialMandala({ className = "w-full max-w-[520px]" }: { className?: string }) {
  // Constellation star coordinates inside the 3D celestial globe (centered at 260, 250, radius 168)
  const constellationLines: Array<[number, number, number, number]> = [
    // Upper-left constellation
    [175, 165, 202, 148],
    [202, 148, 226, 174],
    [226, 174, 198, 195],
    [198, 195, 175, 165],
    [226, 174, 248, 162],
    // Upper-right constellation
    [282, 134, 314, 152],
    [314, 152, 344, 142],
    [314, 152, 336, 188],
    [336, 188, 368, 205],
    [336, 188, 304, 204],
    // Central bright Nakshatra cluster
    [214, 238, 244, 224],
    [244, 224, 274, 246],
    [274, 246, 302, 232],
    [274, 246, 258, 278],
    [258, 278, 224, 268],
    [224, 268, 214, 238],
    // Lower constellation
    [164, 294, 196, 316],
    [196, 316, 230, 306],
    [230, 306, 246, 336],
    [246, 336, 286, 326],
    [286, 326, 318, 346],
    [318, 346, 354, 312],
    [286, 326, 324, 288],
    [324, 288, 354, 312],
  ];

  const stars: Array<{ x: number; y: number; r: number; bright?: boolean; delay?: string }> = [
    { x: 175, y: 165, r: 2.1 },
    { x: 202, y: 148, r: 2.6, bright: true, delay: "0.4s" },
    { x: 226, y: 174, r: 2.0 },
    { x: 198, y: 195, r: 1.8 },
    { x: 248, y: 162, r: 2.4, bright: true, delay: "1.2s" },
    { x: 282, y: 134, r: 2.2 },
    { x: 314, y: 152, r: 2.8, bright: true, delay: "0.8s" },
    { x: 344, y: 142, r: 1.9 },
    { x: 336, y: 188, r: 2.4 },
    { x: 368, y: 205, r: 1.8 },
    { x: 304, y: 204, r: 2.1 },
    { x: 214, y: 238, r: 2.3 },
    { x: 244, y: 224, r: 2.9, bright: true, delay: "0.2s" },
    { x: 274, y: 246, r: 3.6, bright: true, delay: "1.6s" },
    { x: 302, y: 232, r: 2.4 },
    { x: 258, y: 278, r: 2.2 },
    { x: 224, y: 268, r: 1.9 },
    { x: 164, y: 294, r: 2.0 },
    { x: 196, y: 316, r: 2.6, bright: true, delay: "0.9s" },
    { x: 230, y: 306, r: 2.0 },
    { x: 246, y: 336, r: 2.5 },
    { x: 286, y: 326, r: 2.8, bright: true, delay: "1.9s" },
    { x: 318, y: 346, r: 2.0 },
    { x: 354, y: 312, r: 2.3 },
    { x: 324, y: 288, r: 2.2 },
    // Ambient fine stars inside sphere
    { x: 148, y: 218, r: 1.2 },
    { x: 180, y: 250, r: 1.4 },
    { x: 262, y: 122, r: 1.3 },
    { x: 382, y: 256, r: 1.4 },
    { x: 276, y: 374, r: 1.3 },
    { x: 152, y: 262, r: 1.1 },
    { x: 346, y: 246, r: 1.5, bright: true, delay: "2.1s" },
  ];

  return (
    <svg
      viewBox="0 0 520 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sphereAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.24" />
          <stop offset="48%" stopColor="#122146" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#06070B" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="globeGlass" cx="42%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#1D2D56" stopOpacity="0.58" />
          <stop offset="52%" stopColor="#0B1328" stopOpacity="0.82" />
          <stop offset="88%" stopColor="#070A13" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.26" />
        </radialGradient>

        <radialGradient id="coreBurst" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4CC" stopOpacity="0.95" />
          <stop offset="28%" stopColor="#F2D57E" stopOpacity="0.55" />
          <stop offset="68%" stopColor="#D4AF37" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="ringGold" x1="40" y1="60" x2="480" y2="440" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F8E7AD" />
          <stop offset="0.5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#8E6C1C" />
        </linearGradient>

        <linearGradient id="meridianGold" x1="90" y1="80" x2="430" y2="420" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F2D57E" stopOpacity="0.5" />
          <stop offset="0.5" stopColor="#8BA2D4" stopOpacity="0.22" />
          <stop offset="1" stopColor="#D4AF37" stopOpacity="0.45" />
        </linearGradient>

        <filter id="starGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <clipPath id="globeClip">
          <circle cx="260" cy="250" r="168" />
        </clipPath>
      </defs>

      {/* Outer atmospheric glow */}
      <circle cx="260" cy="250" r="245" fill="url(#sphereAura)" />

      {/* Outer celestial axis arc & North/South golden finials */}
      <g opacity="0.72">
        <path
          d="M260 32 A218 218 0 0 1 448 142"
          stroke="url(#ringGold)"
          strokeWidth="0.9"
          strokeDasharray="3 4"
        />
        <path
          d="M260 468 A218 218 0 0 1 72 358"
          stroke="url(#ringGold)"
          strokeWidth="0.9"
          strokeDasharray="3 4"
        />
        <circle cx="260" cy="32" r="2.8" fill="#F2D57E" />
        <circle cx="72" cy="358" r="2.4" fill="#D4AF37" />
      </g>

      {/* Back half of tilted golden ecliptic rings (behind globe) */}
      <g transform="rotate(-17 260 250)" opacity="0.48">
        <ellipse cx="260" cy="250" rx="228" ry="52" stroke="url(#ringGold)" strokeWidth="1.2" />
      </g>
      <g transform="rotate(14 260 250)" opacity="0.28">
        <ellipse cx="260" cy="250" rx="212" ry="64" stroke="#F2D57E" strokeWidth="0.9" strokeDasharray="4 4" />
      </g>

      {/* Main 3D Glass Celestial Globe */}
      <g className="animate-float-gentle">
        <circle cx="260" cy="250" r="168" fill="url(#globeGlass)" stroke="url(#ringGold)" strokeWidth="1.5" />

        {/* Clipped interior: 3D latitude/longitude wireframe + constellations + core starlight */}
        <g clipPath="url(#globeClip)">
          {/* Subtle inner blue-navy depth highlight */}
          <ellipse cx="215" cy="190" rx="115" ry="90" fill="rgba(45, 76, 148, 0.14)" />

          {/* Longitude meridians */}
          <ellipse cx="260" cy="250" rx="48" ry="168" stroke="url(#meridianGold)" strokeWidth="0.85" />
          <ellipse cx="260" cy="250" rx="102" ry="168" stroke="url(#meridianGold)" strokeWidth="0.85" />
          <ellipse cx="260" cy="250" rx="146" ry="168" stroke="url(#meridianGold)" strokeWidth="0.7" opacity="0.65" />
          <line x1="260" y1="82" x2="260" y2="418" stroke="url(#meridianGold)" strokeWidth="0.85" />

          {/* Latitude parallels */}
          <ellipse cx="260" cy="142" rx="126" ry="20" stroke="url(#meridianGold)" strokeWidth="0.75" opacity="0.7" />
          <ellipse cx="260" cy="195" rx="158" ry="26" stroke="url(#meridianGold)" strokeWidth="0.8" opacity="0.8" />
          <ellipse cx="260" cy="250" rx="168" ry="30" stroke="url(#meridianGold)" strokeWidth="0.9" />
          <ellipse cx="260" cy="305" rx="158" ry="26" stroke="url(#meridianGold)" strokeWidth="0.8" opacity="0.8" />
          <ellipse cx="260" cy="358" rx="126" ry="20" stroke="url(#meridianGold)" strokeWidth="0.75" opacity="0.7" />

          {/* Central stellar core burst */}
          <circle cx="274" cy="246" r="64" fill="url(#coreBurst)" className="animate-pulse-soft" />

          {/* Constellation lines */}
          <g stroke="#E9CF84" strokeWidth="0.85" opacity="0.62">
            {constellationLines.map(([x1, y1, x2, y2], idx) => (
              <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} />
            ))}
          </g>

          {/* Constellation & star nodes */}
          {stars.map((s, idx) => (
            <g key={idx}>
              {s.bright && (
                <circle
                  cx={s.x}
                  cy={s.y}
                  r={s.r * 2.8}
                  fill="rgba(242, 213, 126, 0.25)"
                  className="animate-twinkle"
                  style={s.delay ? { animationDelay: s.delay } : undefined}
                />
              )}
              <circle
                cx={s.x}
                cy={s.y}
                r={s.r}
                fill={s.bright ? "#FFF4CE" : "#E5C76B"}
                filter={s.bright ? "url(#starGlow)" : undefined}
              />
            </g>
          ))}
        </g>

        {/* Glass rim specular sheen */}
        <path
          d="M138 142 A168 168 0 0 1 368 122"
          stroke="#FFF3C8"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.38"
        />

        {/* North & South pole diamond finials */}
        <polygon points="260,74 265,82 260,90 255,82" fill="#F2D57E" filter="url(#starGlow)" />
        <polygon points="260,410 265,418 260,426 255,418" fill="#D4AF37" filter="url(#starGlow)" />
      </g>

      {/* Front half of tilted golden ecliptic rings (in front of globe for true 3D depth) */}
      <g transform="rotate(-17 260 250)">
        <path
          d="M 32 250 A 228 52 0 0 0 488 250"
          stroke="url(#ringGold)"
          strokeWidth="1.8"
          fill="none"
        />
        <path
          d="M 52 252 A 208 44 0 0 0 468 252"
          stroke="#F7E3A1"
          strokeWidth="0.7"
          opacity="0.55"
          fill="none"
        />
        {/* Orbiting golden & pearl planets */}
        <circle cx="84" cy="285" r="4.5" fill="#FFF3CE" filter="url(#starGlow)" />
        <circle cx="426" cy="280" r="5.2" fill="#D4AF37" stroke="#FFF3CE" strokeWidth="0.9" />
        <circle cx="380" cy="292" r="3.4" fill="#F2D57E" />
      </g>

      {/* Delicate rotating outer orbital ring */}
      <g className="animate-slow-spin" style={{ transformOrigin: "260px 250px" }}>
        <circle
          cx="260"
          cy="250"
          r="202"
          stroke="url(#ringGold)"
          strokeWidth="0.75"
          strokeDasharray="2 7"
          opacity="0.45"
        />
        <circle cx="260" cy="48" r="3.2" fill="#F2D57E" filter="url(#starGlow)" />
        <circle cx="445" cy="332" r="2.6" fill="#D4AF37" />
      </g>
    </svg>
  );
}

export function HeroCosmicWaves() {
  return (
    <svg
      viewBox="0 0 1440 280"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full opacity-85 sm:h-56"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="waveRibbon1" x1="0" y1="140" x2="1440" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#090F20" stopOpacity="0" />
          <stop offset="30%" stopColor="#142247" stopOpacity="0.42" />
          <stop offset="68%" stopColor="#1C2E5E" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id="waveEdgeGold" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
          <stop offset="45%" stopColor="#D4AF37" stopOpacity="0.28" />
          <stop offset="80%" stopColor="#F2D57E" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <path
        d="M0 190 C 260 135, 520 250, 840 165 C 1100 95, 1290 135, 1440 85 L 1440 280 L 0 280 Z"
        fill="url(#waveRibbon1)"
      />
      <path
        d="M0 190 C 260 135, 520 250, 840 165 C 1100 95, 1290 135, 1440 85"
        stroke="url(#waveEdgeGold)"
        strokeWidth="1.2"
      />
      <path
        d="M0 225 C 320 170, 620 265, 960 195 C 1190 148, 1340 175, 1440 145"
        stroke="url(#waveEdgeGold)"
        strokeWidth="0.9"
        opacity="0.7"
      />
    </svg>
  );
}

export function ServiceIconSvg({
  iconKey,
  className = "w-7 h-7",
}: {
  iconKey: ServiceIconKey;
  className?: string;
}) {
  const stroke = "#E4C15A";

  switch (iconKey) {
    case "kundli":
    case "birth_chart":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" stroke={stroke} strokeWidth="1.5" />
          <path d="M4 4L28 28M28 4L4 28" stroke={stroke} strokeWidth="1.2" opacity="0.75" />
          <polygon points="16,4 28,16 16,28 4,16" stroke={stroke} strokeWidth="1.4" />
          <circle cx="16" cy="16" r="2" fill={stroke} />
        </svg>
      );
    case "marriage":
    case "matching":
    case "love":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="16" r="7" stroke={stroke} strokeWidth="1.5" />
          <circle cx="20" cy="16" r="7" stroke={stroke} strokeWidth="1.5" />
          <path d="M16 7L17.5 10L16 11.5L14.5 10L16 7Z" fill={stroke} />
        </svg>
      );
    case "career":
    case "business":
    case "finance":
    case "education":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke={stroke} strokeWidth="1.4" />
          <path d="M16 5V16L23 20" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <polygon points="16,9 18,13 14,13" fill={stroke} />
        </svg>
      );
    case "vastu":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="5" width="22" height="22" stroke={stroke} strokeWidth="1.5" />
          <path d="M12.3 5V27M19.7 5V27M5 12.3H27M5 19.7H27" stroke={stroke} strokeWidth="1.1" opacity="0.8" />
          <circle cx="16" cy="16" r="2.2" fill={stroke} />
        </svg>
      );
    case "gemstone":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon points="10,6 22,6 27,13 16,27 5,13" stroke={stroke} strokeWidth="1.5" />
          <path d="M5 13H27M10 6L13 13L16 27L19 13L22 6" stroke={stroke} strokeWidth="1.1" opacity="0.8" />
        </svg>
      );
    case "palmistry":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 17V9.5a1.5 1.5 0 0 1 3 0V15m0-6.5a1.5 1.5 0 0 1 3 0V15m0-5.5a1.5 1.5 0 0 1 3 0V16m0-4a1.5 1.5 0 0 1 3 0v7.5c0 4.5-3 7.5-7 7.5s-7-3-7-7.5V15a1.5 1.5 0 0 1 2 0Z"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "numerology":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon points="16,4 27,23 5,23" stroke={stroke} strokeWidth="1.4" />
          <polygon points="16,28 27,9 5,9" stroke={stroke} strokeWidth="1.4" opacity="0.7" />
          <circle cx="16" cy="16" r="2.5" fill={stroke} />
        </svg>
      );
    case "mangal":
    case "kaal_sarp":
    case "graha_shanti":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" stroke={stroke} strokeWidth="1.4" />
          <circle cx="16" cy="16" r="5" stroke={stroke} strokeWidth="1.3" />
          <path d="M16 2V6M16 26V30M2 16H6M26 16H30" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke={stroke} strokeWidth="1.4" />
          <path
            d="M16 7L18.2 13.8L25 16L18.2 18.2L16 25L13.8 18.2L7 16L13.8 13.8L16 7Z"
            stroke={stroke}
            strokeWidth="1.3"
            fill="rgba(212,175,55,0.14)"
          />
        </svg>
      );
  }
}
