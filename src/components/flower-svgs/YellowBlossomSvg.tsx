import React from 'react';

interface SvgProps {
  className?: string;
  isFloating?: boolean;
  withStem?: boolean;
}

export const YellowBlossomSvg: React.FC<SvgProps> = ({ className = "w-32 h-44", withStem = true }) => {
  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 170 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-xl overflow-visible"
      >
        <defs>
          {/* Radiant sunny yellow gradient */}
          <linearGradient id="yellowPetalGrad1" x1="20" y1="20" x2="150" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fffdf0" />
            <stop offset="20%" stopColor="#fef08a" />
            <stop offset="55%" stopColor="#facc15" />
            <stop offset="85%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#ca8a04" />
          </linearGradient>

          <linearGradient id="yellowInnerGlow" x1="40" y1="30" x2="130" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>

          <radialGradient id="sunCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fffbeb" />
            <stop offset="40%" stopColor="#fde047" />
            <stop offset="85%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#9a3412" />
          </radialGradient>

          {/* Long Sepals Gradient */}
          <linearGradient id="sepalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#bef264" />
            <stop offset="40%" stopColor="#65a30d" />
            <stop offset="80%" stopColor="#3f6212" />
            <stop offset="100%" stopColor="#1a2e05" />
          </linearGradient>

          {/* Long Peduncle Stem Gradient */}
          <linearGradient id="peduncleGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a3e635" />
            <stop offset="35%" stopColor="#65a30d" />
            <stop offset="70%" stopColor="#3f6212" />
            <stop offset="100%" stopColor="#1e3a0f" />
          </linearGradient>

          <linearGradient id="leafGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#bef264" />
            <stop offset="50%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>

          {/* Soft blush pink undertone */}
          <radialGradient id="cuteBlush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fda4af" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#fda4af" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* === LONG BOTANICAL PEDUNCLE (STEM) & LEAVES === */}
        {withStem && (
          <g id="peduncleGroup">
            {/* Long organic curving stalk */}
            <path
              d="M85 110 Q83 170 87 255"
              stroke="url(#peduncleGrad)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Inner highlight ridge on stem */}
            <path
              d="M84 115 Q82 170 86 250"
              stroke="#bef264"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.8"
            />

            {/* Left Leaf on Peduncle */}
            <path
              d="M84 165 C60 155 45 170 38 185 C55 188 75 180 84 172 Z"
              fill="url(#leafGrad)"
              stroke="#3f6212"
              strokeWidth="0.8"
            />
            <path
              d="M84 168 Q60 172 42 183"
              stroke="#d9f99d"
              strokeWidth="0.8"
              strokeLinecap="round"
            />

            {/* Right Leaf on Peduncle */}
            <path
              d="M86 200 C110 190 125 205 132 220 C115 223 95 215 86 207 Z"
              fill="url(#leafGrad)"
              stroke="#3f6212"
              strokeWidth="0.8"
            />
            <path
              d="M86 203 Q110 207 128 218"
              stroke="#d9f99d"
              strokeWidth="0.8"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Golden Radiant Sun Halo */}
        <circle cx="85" cy="65" r="55" fill="#fef08a" opacity="0.35" className="animate-pulse" />

        {/* === LONG PROMINENT BACK SEPALS === */}
        <g id="backSepals">
          <path
            d="M60 88 C30 82 10 108 5 135 C15 125 35 105 65 95 Z"
            fill="url(#sepalGrad)"
            stroke="#1a2e05"
            strokeWidth="0.6"
          />
          <path
            d="M110 88 C140 82 160 108 165 135 C155 125 135 105 105 95 Z"
            fill="url(#sepalGrad)"
            stroke="#1a2e05"
            strokeWidth="0.6"
          />
        </g>

        {/* Outer Round Cute Petals */}
        <g id="outerPetals">
          {/* Top Petal */}
          <path
            d="M85 8 C62 8 52 32 60 55 C68 74 102 74 110 55 C118 32 108 8 85 8 Z"
            fill="url(#yellowPetalGrad1)"
            stroke="#eab308"
            strokeWidth="0.5"
          />
          {/* Top Left Petal */}
          <path
            d="M45 25 C28 38 32 66 50 78 C68 90 92 76 90 56 C88 36 62 12 45 25 Z"
            fill="url(#yellowPetalGrad1)"
            stroke="#eab308"
            strokeWidth="0.5"
          />
          {/* Top Right Petal */}
          <path
            d="M125 25 C142 38 138 66 120 78 C102 90 78 76 80 56 C82 36 108 12 125 25 Z"
            fill="url(#yellowPetalGrad1)"
            stroke="#eab308"
            strokeWidth="0.5"
          />
          {/* Bottom Left Petal */}
          <path
            d="M38 70 C24 88 38 115 62 112 C82 110 92 88 80 74 C68 60 52 50 38 70 Z"
            fill="url(#yellowPetalGrad1)"
            stroke="#eab308"
            strokeWidth="0.5"
          />
          {/* Bottom Right Petal */}
          <path
            d="M132 70 C146 88 132 115 108 112 C88 110 78 88 90 74 C102 60 118 50 132 70 Z"
            fill="url(#yellowPetalGrad1)"
            stroke="#eab308"
            strokeWidth="0.5"
          />
        </g>

        {/* Middle Cupped Petal Layers */}
        <g id="midPetals">
          <path
            d="M50 44 C42 64 55 90 85 90 C115 90 128 64 120 44 C112 28 58 28 50 44 Z"
            fill="url(#yellowInnerGlow)"
          />
          <path
            d="M60 48 C52 66 65 85 85 85 C105 85 118 66 110 48 C102 36 68 36 60 48 Z"
            fill="url(#yellowPetalGrad1)"
            opacity="0.95"
          />
        </g>

        {/* Cute center heart swirl / button */}
        <g id="centerSwirl">
          <circle cx="85" cy="65" r="18" fill="url(#sunCore)" />
          <path
            d="M75 63 C75 55 95 53 95 63 C95 71 78 73 82 79 C86 83 92 79 92 77"
            stroke="#9a3412"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Dew drop highlights */}
          <circle cx="78" cy="57" r="2.5" fill="#ffffff" opacity="0.95" />
          <circle cx="80" cy="59" r="1" fill="#ffffff" />
          {/* Cute pink cheek blushes */}
          <ellipse cx="68" cy="71" rx="6" ry="4" fill="url(#cuteBlush)" />
          <ellipse cx="102" cy="71" rx="6" ry="4" fill="url(#cuteBlush)" />
        </g>

        {/* === PROMINENT FRONT LONG SEPALS CLASPING BASE === */}
        <g id="frontSepals">
          {/* Calyx receptacle base cup */}
          <path
            d="M68 96 C68 114 102 114 102 96 C95 104 75 104 68 96 Z"
            fill="#1e3a0f"
          />
          {/* Left long curving sepal */}
          <path
            d="M72 98 C60 115 38 142 26 160 C36 146 65 125 78 108 Z"
            fill="url(#sepalGrad)"
            stroke="#1a2e05"
            strokeWidth="0.6"
          />
          {/* Right long curving sepal */}
          <path
            d="M98 98 C110 115 132 142 144 160 C134 146 105 125 92 108 Z"
            fill="url(#sepalGrad)"
            stroke="#1a2e05"
            strokeWidth="0.6"
          />
          {/* Center long draping sepal */}
          <path
            d="M82 102 C80 125 82 155 85 174 C88 155 90 125 88 102 Z"
            fill="url(#sepalGrad)"
            stroke="#1a2e05"
            strokeWidth="0.6"
          />
        </g>

        {/* Sparkle glints */}
        <g id="sparkleStars">
          <path
            d="M125 42 L128 49 L135 52 L128 55 L125 62 L122 55 L115 52 L122 49 Z"
            fill="#ffffff"
            opacity="0.9"
          />
          <circle cx="48" cy="38" r="2.2" fill="#ffffff" opacity="0.85" />
        </g>
      </svg>
    </div>
  );
};
