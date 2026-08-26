import React from 'react';

interface SvgProps {
  className?: string;
  isFloating?: boolean;
  withStem?: boolean;
}

export const SunflowerSvg: React.FC<SvgProps> = ({ className = "w-32 h-44", withStem = true }) => {
  const petals = Array.from({ length: 16 }, (_, i) => i * (360 / 16));

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 170 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-xl overflow-visible"
      >
        <defs>
          <linearGradient id="sunPetalGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffbeb" />
            <stop offset="30%" stopColor="#fbbf24" />
            <stop offset="85%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>

          <radialGradient id="sunCenterDisc" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="60%" stopColor="#451a03" />
            <stop offset="90%" stopColor="#290e02" />
            <stop offset="100%" stopColor="#1a0802" />
          </radialGradient>

          <linearGradient id="sunSepalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a3e635" />
            <stop offset="45%" stopColor="#4d7c0f" />
            <stop offset="100%" stopColor="#1e3a0f" />
          </linearGradient>

          <linearGradient id="sunPeduncleGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#84cc16" />
            <stop offset="40%" stopColor="#3f6212" />
            <stop offset="80%" stopColor="#1e3a0f" />
            <stop offset="100%" stopColor="#052e16" />
          </linearGradient>

          <linearGradient id="sunLeafGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="50%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>
        </defs>

        {/* Golden Sunflower Warm Aura */}
        <circle cx="85" cy="70" r="55" fill="#fef08a" opacity="0.35" className="animate-pulse" />

        {/* === LONG STRONG PEDUNCLE (STEM) & LARGE SUNFLOWER LEAVES === */}
        {withStem && (
          <g id="sunPeduncleGroup">
            {/* Long sturdy stalk */}
            <path
              d="M85 110 Q83 180 87 255"
              stroke="url(#sunPeduncleGrad)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M84 115 Q82 180 86 250"
              stroke="#bef264"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.8"
            />

            {/* Left Big Heart-shaped Sunflower Leaf */}
            <path
              d="M83 160 C50 140 25 160 18 185 C42 195 72 182 83 168 Z"
              fill="url(#sunLeafGrad)"
              stroke="#1e3a0f"
              strokeWidth="1"
            />
            <path d="M83 163 Q50 172 25 183" stroke="#d9f99d" strokeWidth="1" strokeLinecap="round" />

            {/* Right Big Sunflower Leaf */}
            <path
              d="M87 195 C120 175 145 195 152 220 C128 230 98 217 87 203 Z"
              fill="url(#sunLeafGrad)"
              stroke="#1e3a0f"
              strokeWidth="1"
            />
            <path d="M87 198 Q120 207 145 218" stroke="#d9f99d" strokeWidth="1" strokeLinecap="round" />
          </g>
        )}

        {/* === LONG BACK SEPALS === */}
        <g id="backSepals">
          <path
            d="M50 90 C20 85 0 112 0 140 C15 128 38 108 65 98 Z"
            fill="url(#sunSepalGrad)"
            stroke="#1e3a0f"
            strokeWidth="0.6"
          />
          <path
            d="M120 90 C150 85 170 112 170 140 C155 128 132 108 105 98 Z"
            fill="url(#sunSepalGrad)"
            stroke="#1e3a0f"
            strokeWidth="0.6"
          />
        </g>

        {/* Radiating Sunflower Golden Ray Petals */}
        <g transform="translate(85, 70)">
          {petals.map((deg, i) => (
            <path
              key={i}
              d="M0 -15 C-8 -26 -9 -48 0 -62 C9 -48 8 -26 0 -15 Z"
              transform={`rotate(${deg})`}
              fill="url(#sunPetalGrad)"
              stroke="#d97706"
              strokeWidth="0.6"
            />
          ))}

          {/* Inner Petal Ring Offset */}
          {petals.map((deg, i) => (
            <path
              key={`inner-${i}`}
              d="M0 -12 C-6 -22 -6 -38 0 -48 C6 -38 6 -22 0 -12 Z"
              transform={`rotate(${deg + 11.25})`}
              fill="#fbbf24"
              opacity="0.9"
            />
          ))}

          {/* Rich Center Seed Disc */}
          <circle cx="0" cy="0" r="26" fill="url(#sunCenterDisc)" stroke="#b45309" strokeWidth="1.5" />

          {/* Geometric Seed Pattern (Fibonacci spirals) */}
          <g opacity="0.65">
            {[...Array(24)].map((_, idx) => {
              const r = 5 + (idx * 0.8);
              const a = idx * 137.5 * (Math.PI / 180);
              return (
                <circle
                  key={idx}
                  cx={Math.cos(a) * r}
                  cy={Math.sin(a) * r}
                  r="1.3"
                  fill="#fde047"
                />
              );
            })}
          </g>

          <circle cx="-5" cy="-8" r="2.5" fill="#ffffff" opacity="0.4" />
        </g>

        {/* === FRONT LONG SEPALS CLASPING THE CALYX === */}
        <g id="frontSepals">
          <path
            d="M65 96 C65 116 105 116 105 96 C96 106 74 106 65 96 Z"
            fill="#1e3a0f"
          />
          {/* Left sepal */}
          <path
            d="M70 100 C58 118 35 145 22 165 C34 150 64 128 78 110 Z"
            fill="url(#sunSepalGrad)"
            stroke="#1e3a0f"
            strokeWidth="0.6"
          />
          {/* Right sepal */}
          <path
            d="M100 100 C112 118 135 145 148 165 C136 150 106 128 92 110 Z"
            fill="url(#sunSepalGrad)"
            stroke="#1e3a0f"
            strokeWidth="0.6"
          />
          {/* Center sepal */}
          <path
            d="M82 104 C80 128 82 158 85 178 C88 158 90 128 88 104 Z"
            fill="url(#sunSepalGrad)"
            stroke="#1e3a0f"
            strokeWidth="0.6"
          />
        </g>
      </svg>
    </div>
  );
};
