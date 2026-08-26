import React from 'react';

interface SvgProps {
  className?: string;
  isFloating?: boolean;
  withStem?: boolean;
}

export const TulipSvg: React.FC<SvgProps> = ({ className = "w-28 h-40", withStem = true }) => {
  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 170 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-xl overflow-visible"
      >
        <defs>
          <linearGradient id="tulipPetalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbcfe8" />
            <stop offset="35%" stopColor="#f472b6" />
            <stop offset="75%" stopColor="#db2777" />
            <stop offset="100%" stopColor="#9d174d" />
          </linearGradient>

          <linearGradient id="tulipInnerGlow" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#be185d" />
            <stop offset="50%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#fecdd3" />
          </linearGradient>

          <linearGradient id="tulipSepalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="40%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>

          <linearGradient id="tulipPeduncleGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="35%" stopColor="#16a34a" />
            <stop offset="70%" stopColor="#15803d" />
            <stop offset="100%" stopColor="#052e16" />
          </linearGradient>

          <linearGradient id="tulipBroadLeaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="45%" stopColor="#16a34a" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>
        </defs>

        {/* Soft Pink Ambient Bloom Aura */}
        <circle cx="85" cy="65" r="50" fill="#fbcfe8" opacity="0.3" className="animate-pulse" />

        {/* === LONG BOTANICAL TULIP PEDUNCLE (STEM) & BROAD SWEEPING LEAVES === */}
        {withStem && (
          <g id="tulipPeduncleGroup">
            {/* Long graceful stem */}
            <path
              d="M85 105 Q83 175 87 255"
              stroke="url(#tulipPeduncleGrad)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M84 110 Q82 175 86 250"
              stroke="#86efac"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.8"
            />

            {/* Left Tall Clasping Tulip Blade Leaf */}
            <path
              d="M84 220 C60 190 40 140 48 95 C62 140 75 180 84 210 Z"
              fill="url(#tulipBroadLeaf)"
              stroke="#14532d"
              strokeWidth="0.8"
            />

            {/* Right Sweeping Tulip Blade Leaf */}
            <path
              d="M86 240 C110 210 130 160 122 110 C108 155 96 195 86 230 Z"
              fill="url(#tulipBroadLeaf)"
              stroke="#14532d"
              strokeWidth="0.8"
            />
          </g>
        )}

        {/* === LONG BACK CALYX SEPALS === */}
        <g id="backSepals">
          <path
            d="M58 85 C32 80 15 105 10 130 C22 120 42 102 65 92 Z"
            fill="url(#tulipSepalGrad)"
            stroke="#14532d"
            strokeWidth="0.6"
          />
          <path
            d="M112 85 C138 80 155 105 160 130 C148 120 128 102 105 92 Z"
            fill="url(#tulipSepalGrad)"
            stroke="#14532d"
            strokeWidth="0.6"
          />
        </g>

        {/* Tulip Cup Petals */}
        <g id="tulipCup">
          {/* Back Center Petal */}
          <path
            d="M85 10 C62 10 50 35 55 70 C60 100 85 108 85 108 C85 108 110 100 115 70 C120 35 108 10 85 10 Z"
            fill="url(#tulipInnerGlow)"
          />

          {/* Left Overlapping Cupping Petal */}
          <path
            d="M40 38 C32 60 38 88 62 104 C78 112 85 110 85 110 C85 110 65 92 60 70 C55 48 68 28 80 20 C58 20 44 26 40 38 Z"
            fill="url(#tulipPetalGrad)"
            stroke="#9d174d"
            strokeWidth="0.5"
          />

          {/* Right Overlapping Cupping Petal */}
          <path
            d="M130 38 C138 60 132 88 108 104 C92 112 85 110 85 110 C85 110 105 92 110 70 C115 48 102 28 90 20 C112 20 126 26 130 38 Z"
            fill="url(#tulipPetalGrad)"
            stroke="#9d174d"
            strokeWidth="0.5"
          />

          {/* Front Center Petal */}
          <path
            d="M85 24 C68 24 55 48 60 78 C65 100 85 108 85 108 C85 108 105 100 110 78 C115 48 102 24 85 24 Z"
            fill="url(#tulipPetalGrad)"
            opacity="0.95"
            stroke="#9d174d"
            strokeWidth="0.5"
          />

          {/* Velvet highlight line */}
          <path
            d="M85 30 Q83 60 85 95"
            stroke="#fbcfe8"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.75"
          />
          <circle cx="78" cy="45" r="2" fill="#ffffff" opacity="0.8" />
        </g>

        {/* === FRONT LONG SEPALS CLASPING THE BASE === */}
        <g id="frontSepals">
          <path
            d="M68 96 C68 112 102 112 102 96 C94 104 76 104 68 96 Z"
            fill="#14532d"
          />
          {/* Left long sepal */}
          <path
            d="M72 98 C60 114 40 138 28 156 C38 142 65 124 78 106 Z"
            fill="url(#tulipSepalGrad)"
            stroke="#14532d"
            strokeWidth="0.6"
          />
          {/* Right long sepal */}
          <path
            d="M98 98 C110 114 130 138 142 156 C132 142 105 124 92 106 Z"
            fill="url(#tulipSepalGrad)"
            stroke="#14532d"
            strokeWidth="0.6"
          />
          {/* Center sepal */}
          <path
            d="M82 100 C80 122 82 150 85 168 C88 150 90 122 88 100 Z"
            fill="url(#tulipSepalGrad)"
            stroke="#14532d"
            strokeWidth="0.6"
          />
        </g>
      </svg>
    </div>
  );
};
