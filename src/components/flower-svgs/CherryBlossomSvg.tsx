import React from 'react';

interface SvgProps {
  className?: string;
  isFloating?: boolean;
  withStem?: boolean;
}

export const CherryBlossomSvg: React.FC<SvgProps> = ({ className = "w-28 h-40", withStem = true }) => {
  const petals = [0, 72, 144, 216, 288];

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 170 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-xl overflow-visible"
      >
        <defs>
          <linearGradient id="sakuraPetalGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#fdf2f8" />
            <stop offset="85%" stopColor="#f472b6" />
            <stop offset="100%" stopColor="#db2777" />
          </linearGradient>

          <radialGradient id="sakuraCenter" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="60%" stopColor="#be185d" />
            <stop offset="100%" stopColor="#831843" />
          </radialGradient>

          <linearGradient id="sakuraSepalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fda4af" />
            <stop offset="45%" stopColor="#9f1239" />
            <stop offset="100%" stopColor="#4c0519" />
          </linearGradient>

          <linearGradient id="sakuraPeduncleGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="30%" stopColor="#881337" />
            <stop offset="70%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#1c1917" />
          </linearGradient>

          <linearGradient id="sakuraBudPink" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fdf2f8" />
            <stop offset="60%" stopColor="#f472b6" />
            <stop offset="100%" stopColor="#db2777" />
          </linearGradient>
        </defs>

        {/* Ambient Blossom Glow */}
        <circle cx="85" cy="70" r="50" fill="#fdf2f8" opacity="0.4" className="animate-pulse" />

        {/* === LONG BOTANICAL CHERRY BLOSSOM PEDUNCLE TWIG & BUDS === */}
        {withStem && (
          <g id="sakuraPeduncleGroup">
            {/* Elegant slender botanical twig stalk */}
            <path
              d="M85 105 Q83 175 87 255"
              stroke="url(#sakuraPeduncleGrad)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M84 110 Q82 175 86 250"
              stroke="#f472b6"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.6"
            />

            {/* Left little spring leaf & side bud */}
            <path
              d="M83 155 Q65 145 52 148 Q60 162 83 162"
              fill="#86efac"
              stroke="#15803d"
              strokeWidth="0.6"
            />
            <circle cx="50" cy="146" r="4.5" fill="url(#sakuraBudPink)" stroke="#be185d" strokeWidth="0.5" />

            {/* Right side bud & leaf */}
            <path
              d="M87 195 Q105 185 118 188 Q110 202 87 202"
              fill="#86efac"
              stroke="#15803d"
              strokeWidth="0.6"
            />
            <circle cx="120" cy="186" r="4.5" fill="url(#sakuraBudPink)" stroke="#be185d" strokeWidth="0.5" />
          </g>
        )}

        {/* === LONG BACK CALYX SEPALS === */}
        <g id="backSepals">
          <path
            d="M55 85 C28 80 12 105 5 130 C18 120 38 102 62 92 Z"
            fill="url(#sakuraSepalGrad)"
            stroke="#4c0519"
            strokeWidth="0.6"
          />
          <path
            d="M115 85 C142 80 158 105 165 130 C152 120 132 102 108 92 Z"
            fill="url(#sakuraSepalGrad)"
            stroke="#4c0519"
            strokeWidth="0.6"
          />
        </g>

        {/* Cherry Blossom Flower Head */}
        <g transform="translate(85, 70)">
          {/* 5 Notched Sakura Petals */}
          {petals.map((deg, i) => (
            <g key={i} transform={`rotate(${deg})`}>
              <path
                d="M0 -10 C-18 -22 -22 -44 -10 -58 C-5 -64 -2 -58 0 -54 C2 -58 5 -64 10 -58 C22 -44 18 -22 0 -10 Z"
                fill="url(#sakuraPetalGrad)"
                stroke="#f472b6"
                strokeWidth="0.5"
              />
            </g>
          ))}

          {/* Delicate Stamens & Pistils */}
          <g>
            {Array.from({ length: 10 }).map((_, idx) => {
              const a = (idx * 36 * Math.PI) / 180;
              const x = Math.sin(a) * 16;
              const y = -Math.cos(a) * 16;
              return (
                <g key={idx}>
                  <line x1="0" y1="0" x2={x} y2={y} stroke="#be185d" strokeWidth="1" strokeLinecap="round" />
                  <circle cx={x} cy={y} r="1.8" fill="#fbbf24" stroke="#d97706" strokeWidth="0.5" />
                </g>
              );
            })}
          </g>

          {/* Center magenta pistil core */}
          <circle cx="0" cy="0" r="6" fill="url(#sakuraCenter)" />
          <circle cx="-1.5" cy="-1.5" r="1.5" fill="#ffffff" opacity="0.9" />
        </g>

        {/* === FRONT LONG SEPALS CLASPING THE CALYX === */}
        <g id="frontSepals">
          <path
            d="M68 94 C68 112 102 112 102 94 C94 102 76 102 68 94 Z"
            fill="#4c0519"
          />
          {/* Left sepal */}
          <path
            d="M72 96 C60 112 40 138 28 156 C38 142 65 122 78 105 Z"
            fill="url(#sakuraSepalGrad)"
            stroke="#4c0519"
            strokeWidth="0.6"
          />
          {/* Right sepal */}
          <path
            d="M98 96 C110 112 130 138 142 156 C132 142 105 122 92 105 Z"
            fill="url(#sakuraSepalGrad)"
            stroke="#4c0519"
            strokeWidth="0.6"
          />
          {/* Center sepal */}
          <path
            d="M82 98 C80 120 82 148 85 166 C88 148 90 120 88 98 Z"
            fill="url(#sakuraSepalGrad)"
            stroke="#4c0519"
            strokeWidth="0.6"
          />
        </g>
      </svg>
    </div>
  );
};
