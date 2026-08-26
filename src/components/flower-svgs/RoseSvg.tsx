import React from 'react';

interface SvgProps {
  className?: string;
  isFloating?: boolean;
  withStem?: boolean;
}

export const RoseSvg: React.FC<SvgProps> = ({ className = "w-28 h-40", withStem = true }) => {
  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 170 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-xl overflow-visible"
      >
        <defs>
          {/* Velvety Deep Rose Petals Gradient */}
          <linearGradient id="rosePetalGrad1" x1="10" y1="10" x2="150" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fda4af" />
            <stop offset="25%" stopColor="#f43f5e" />
            <stop offset="65%" stopColor="#e11d48" />
            <stop offset="90%" stopColor="#be123c" />
            <stop offset="100%" stopColor="#881337" />
          </linearGradient>

          <linearGradient id="roseInnerCore" x1="30" y1="20" x2="130" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fecdd3" />
            <stop offset="45%" stopColor="#fb7185" />
            <stop offset="85%" stopColor="#9f1239" />
            <stop offset="100%" stopColor="#4c0519" />
          </linearGradient>

          <linearGradient id="roseHighlight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Long Sepals Botanical Gradient */}
          <linearGradient id="roseSepalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="35%" stopColor="#22c55e" />
            <stop offset="75%" stopColor="#15803d" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>

          {/* Long Peduncle Stem Gradient */}
          <linearGradient id="rosePeduncleGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="35%" stopColor="#16a34a" />
            <stop offset="70%" stopColor="#15803d" />
            <stop offset="100%" stopColor="#052e16" />
          </linearGradient>

          <linearGradient id="roseLeafGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="50%" stopColor="#16a34a" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>
        </defs>

        {/* Ambient Rose Bloom Aura */}
        <circle cx="85" cy="65" r="50" fill="#fecdd3" opacity="0.3" className="animate-pulse" />

        {/* === LONG BOTANICAL PEDUNCLE (STEM) & LEAVES === */}
        {withStem && (
          <g id="rosePeduncleGroup">
            {/* Long graceful stem */}
            <path
              d="M85 105 Q82 175 87 255"
              stroke="url(#rosePeduncleGrad)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M84 110 Q81 175 86 250"
              stroke="#86efac"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.75"
            />

            {/* Thorns */}
            <path d="M82 145 Q75 148 74 153 Q80 152 83 150" fill="#14532d" />
            <path d="M88 190 Q95 193 96 198 Q90 197 87 195" fill="#14532d" />

            {/* Left Serrated Rose Leaf */}
            <path
              d="M83 160 C55 145 35 162 25 180 C48 185 72 175 83 166 Z"
              fill="url(#roseLeafGrad)"
              stroke="#14532d"
              strokeWidth="0.8"
            />
            <path d="M83 163 Q55 168 30 178" stroke="#bbf7d0" strokeWidth="0.8" strokeLinecap="round" />

            {/* Right Serrated Rose Leaf */}
            <path
              d="M87 195 C115 180 135 197 145 215 C122 220 98 210 87 201 Z"
              fill="url(#roseLeafGrad)"
              stroke="#14532d"
              strokeWidth="0.8"
            />
            <path d="M87 198 Q115 203 140 213" stroke="#bbf7d0" strokeWidth="0.8" strokeLinecap="round" />
          </g>
        )}

        {/* === LONG BACK CALYX SEPALS === */}
        <g id="backSepals">
          <path
            d="M55 85 C25 80 5 105 0 132 C12 120 35 100 62 92 Z"
            fill="url(#roseSepalGrad)"
            stroke="#14532d"
            strokeWidth="0.6"
          />
          <path
            d="M115 85 C145 80 165 105 170 132 C158 120 135 100 108 92 Z"
            fill="url(#roseSepalGrad)"
            stroke="#14532d"
            strokeWidth="0.6"
          />
        </g>

        {/* Outer Rose Petals */}
        <g id="outerPetals">
          <path
            d="M85 8 C52 8 28 32 30 65 C32 94 65 110 85 110 C105 110 138 94 140 65 C142 32 118 8 85 8 Z"
            fill="url(#rosePetalGrad1)"
          />
          <path
            d="M26 42 C18 68 35 98 62 108 C80 114 98 106 102 96 C88 88 55 82 45 60 C38 45 32 38 26 42 Z"
            fill="url(#rosePetalGrad1)"
            opacity="0.95"
          />
          <path
            d="M144 42 C152 68 135 98 108 108 C90 114 72 106 68 96 C82 88 115 82 125 60 C132 45 138 38 144 42 Z"
            fill="url(#rosePetalGrad1)"
            opacity="0.95"
          />
        </g>

        {/* Mid Cupped Petals */}
        <g id="midPetals">
          <path
            d="M48 35 C40 55 52 85 85 85 C118 85 130 55 122 35 C110 18 60 18 48 35 Z"
            fill="url(#roseInnerCore)"
          />
          <path
            d="M58 38 C50 56 62 76 85 76 C108 76 120 56 112 38 C102 24 68 24 58 38 Z"
            fill="url(#rosePetalGrad1)"
          />
        </g>

        {/* Heart Center Swirl */}
        <g id="centerSpiral">
          <circle cx="85" cy="52" r="22" fill="url(#roseInnerCore)" />
          <path
            d="M74 48 C74 40 96 38 96 48 C96 58 78 60 82 68 C86 74 94 70 94 66"
            stroke="#fecdd3"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M80 50 C80 45 90 44 90 50 C90 55 83 56 85 60"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.8"
          />
          <circle cx="78" cy="42" r="2" fill="#ffffff" opacity="0.85" />
        </g>

        {/* === FRONT LONG SEPALS CLASPING THE CALYX === */}
        <g id="frontSepals">
          <path
            d="M68 92 C68 110 102 110 102 92 C94 100 76 100 68 92 Z"
            fill="#14532d"
          />
          {/* Left long curling sepal */}
          <path
            d="M72 94 C60 110 38 138 25 158 C36 142 65 122 78 104 Z"
            fill="url(#roseSepalGrad)"
            stroke="#14532d"
            strokeWidth="0.6"
          />
          {/* Right long curling sepal */}
          <path
            d="M98 94 C110 110 132 138 145 158 C134 142 105 122 92 104 Z"
            fill="url(#roseSepalGrad)"
            stroke="#14532d"
            strokeWidth="0.6"
          />
          {/* Center long draping sepal */}
          <path
            d="M82 98 C80 120 82 150 85 168 C88 150 90 120 88 98 Z"
            fill="url(#roseSepalGrad)"
            stroke="#14532d"
            strokeWidth="0.6"
          />
        </g>
      </svg>
    </div>
  );
};
