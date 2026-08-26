import React from 'react';

interface SvgProps {
  className?: string;
  isFloating?: boolean;
  withStem?: boolean;
}

export const DaisySvg: React.FC<SvgProps> = ({ className = "w-28 h-40", withStem = true }) => {
  const petals = Array.from({ length: 12 }, (_, i) => i * (360 / 12));

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 170 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-xl overflow-visible"
      >
        <defs>
          <linearGradient id="daisyPetalGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#f8fafc" />
            <stop offset="90%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>

          <radialGradient id="daisyCenterSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="45%" stopColor="#facc15" />
            <stop offset="85%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#ca8a04" />
          </radialGradient>

          <linearGradient id="daisySepalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#bef264" />
            <stop offset="50%" stopColor="#65a30d" />
            <stop offset="100%" stopColor="#365314" />
          </linearGradient>

          <linearGradient id="daisyPeduncleGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a3e635" />
            <stop offset="35%" stopColor="#65a30d" />
            <stop offset="70%" stopColor="#3f6212" />
            <stop offset="100%" stopColor="#1a2e05" />
          </linearGradient>

          <linearGradient id="daisyLeafGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d9f99d" />
            <stop offset="50%" stopColor="#84cc16" />
            <stop offset="100%" stopColor="#3f6212" />
          </linearGradient>
        </defs>

        {/* Ambient Halo */}
        <circle cx="85" cy="70" r="50" fill="#fef9c3" opacity="0.3" className="animate-pulse" />

        {/* === LONG BOTANICAL PEDUNCLE (STEM) & DAISY FEATHERY LEAVES === */}
        {withStem && (
          <g id="daisyPeduncleGroup">
            {/* Long graceful stem */}
            <path
              d="M85 105 Q83 175 87 255"
              stroke="url(#daisyPeduncleGrad)"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <path
              d="M84 110 Q82 175 86 250"
              stroke="#bef264"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.8"
            />

            {/* Left Feathery Daisy Leaf */}
            <path
              d="M83 160 C58 148 40 162 30 180 C50 185 70 176 83 168 Z"
              fill="url(#daisyLeafGrad)"
              stroke="#365314"
              strokeWidth="0.8"
            />
            <path d="M83 163 Q58 168 35 178" stroke="#ecfccb" strokeWidth="0.8" strokeLinecap="round" />

            {/* Right Feathery Daisy Leaf */}
            <path
              d="M87 195 C112 183 130 197 140 215 C120 220 100 211 87 203 Z"
              fill="url(#daisyLeafGrad)"
              stroke="#365314"
              strokeWidth="0.8"
            />
            <path d="M87 198 Q112 203 135 213" stroke="#ecfccb" strokeWidth="0.8" strokeLinecap="round" />
          </g>
        )}

        {/* === LONG BACK SEPALS === */}
        <g id="backSepals">
          <path
            d="M55 85 C28 80 10 105 5 130 C18 120 38 102 62 92 Z"
            fill="url(#daisySepalGrad)"
            stroke="#1a2e05"
            strokeWidth="0.6"
          />
          <path
            d="M115 85 C142 80 160 105 165 130 C152 120 132 102 108 92 Z"
            fill="url(#daisySepalGrad)"
            stroke="#1a2e05"
            strokeWidth="0.6"
          />
        </g>

        {/* Daisy Head */}
        <g transform="translate(85, 70)">
          {/* 12 Pure White Elliptical Petals */}
          {petals.map((deg, i) => (
            <ellipse
              key={i}
              cx="0"
              cy="-34"
              rx="7.5"
              ry="22"
              transform={`rotate(${deg})`}
              fill="url(#daisyPetalGrad)"
              stroke="#cbd5e1"
              strokeWidth="0.6"
            />
          ))}

          {/* Golden Center Disc with Seed Dots */}
          <circle cx="0" cy="0" r="18" fill="url(#daisyCenterSun)" stroke="#ca8a04" strokeWidth="1" />
          <circle cx="-5" cy="-5" r="2.2" fill="#ffffff" opacity="0.6" />

          {/* Cute freckle seed cluster */}
          <g opacity="0.6">
            <circle cx="-6" cy="3" r="1.2" fill="#713f12" />
            <circle cx="0" cy="6" r="1.2" fill="#713f12" />
            <circle cx="6" cy="3" r="1.2" fill="#713f12" />
            <circle cx="-4" cy="-2" r="1.2" fill="#713f12" />
            <circle cx="4" cy="-2" r="1.2" fill="#713f12" />
            <circle cx="0" cy="0" r="1.5" fill="#713f12" />
          </g>
        </g>

        {/* === FRONT LONG SEPALS CLASPING THE CALYX === */}
        <g id="frontSepals">
          <path
            d="M68 94 C68 112 102 112 102 94 C94 102 76 102 68 94 Z"
            fill="#1a2e05"
          />
          {/* Left sepal */}
          <path
            d="M72 96 C60 112 40 138 28 156 C38 142 65 122 78 105 Z"
            fill="url(#daisySepalGrad)"
            stroke="#1a2e05"
            strokeWidth="0.6"
          />
          {/* Right sepal */}
          <path
            d="M98 96 C110 112 130 138 142 156 C132 142 105 122 92 105 Z"
            fill="url(#daisySepalGrad)"
            stroke="#1a2e05"
            strokeWidth="0.6"
          />
          {/* Center sepal */}
          <path
            d="M82 98 C80 120 82 148 85 166 C88 148 90 120 88 98 Z"
            fill="url(#daisySepalGrad)"
            stroke="#1a2e05"
            strokeWidth="0.6"
          />
        </g>
      </svg>
    </div>
  );
};
