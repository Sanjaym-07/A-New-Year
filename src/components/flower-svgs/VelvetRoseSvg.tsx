import React from 'react';

interface SvgProps {
  className?: string;
  isFloating?: boolean;
  withStem?: boolean;
}

export const VelvetRoseSvg: React.FC<SvgProps> = ({ className = "w-32 h-44", withStem = true }) => {
  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 170 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-2xl overflow-visible"
      >
        <defs>
          <radialGradient id="velvetGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff4d6d" />
            <stop offset="40%" stopColor="#d90429" />
            <stop offset="85%" stopColor="#7a0016" />
            <stop offset="100%" stopColor="#43000b" />
          </radialGradient>
          <linearGradient id="grandRosePetal1" x1="10" y1="10" x2="160" y2="160">
            <stop offset="0%" stopColor="#ff758f" />
            <stop offset="30%" stopColor="#e01e37" />
            <stop offset="80%" stopColor="#9b001a" />
            <stop offset="100%" stopColor="#4c000c" />
          </linearGradient>
          <linearGradient id="grandRosePetal2" x1="160" y1="20" x2="10" y2="150">
            <stop offset="0%" stopColor="#ff85a1" />
            <stop offset="45%" stopColor="#c71f37" />
            <stop offset="100%" stopColor="#67000f" />
          </linearGradient>
          <linearGradient id="velvetLeaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#40916c" />
            <stop offset="60%" stopColor="#1b4332" />
            <stop offset="100%" stopColor="#081c15" />
          </linearGradient>
          <linearGradient id="grandPeduncle" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2d6a4f" />
            <stop offset="40%" stopColor="#1b4332" />
            <stop offset="80%" stopColor="#081c15" />
            <stop offset="100%" stopColor="#020d09" />
          </linearGradient>
          <radialGradient id="goldAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Golden ambient aura behind grand rose */}
        <circle cx="85" cy="75" r="65" fill="url(#goldAura)" opacity="0.6" className="animate-pulse" />

        {/* === LONG BOTANICAL GRAND ROSE PEDUNCLE & THICK LEAVES === */}
        {withStem && (
          <g id="grandPeduncleGroup">
            {/* Long sturdy stalk */}
            <path
              d="M85 130 Q83 190 87 255"
              stroke="url(#grandPeduncle)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M84 135 Q82 190 86 250"
              stroke="#52b788"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.8"
            />

            {/* Serrated Velvet Leaves on Stem */}
            <path
              d="M83 175 C52 155 30 175 22 195 C45 202 72 190 83 182 Z"
              fill="url(#velvetLeaf)"
              stroke="#081c15"
              strokeWidth="1"
            />
            <path d="M83 178 Q52 186 28 193" stroke="#95d5b2" strokeWidth="0.8" strokeLinecap="round" />

            <path
              d="M87 205 C118 185 140 205 148 225 C125 232 98 220 87 212 Z"
              fill="url(#velvetLeaf)"
              stroke="#081c15"
              strokeWidth="1"
            />
            <path d="M87 208 Q118 216 142 223" stroke="#95d5b2" strokeWidth="0.8" strokeLinecap="round" />
          </g>
        )}

        {/* Deep emerald serrated leaves */}
        <g id="grandLeaves">
          <path
            d="M35 110 C10 125 0 150 12 158 C32 160 58 140 62 118 Z"
            fill="url(#velvetLeaf)"
          />
          <path
            d="M135 110 C160 125 170 150 158 158 C138 160 112 140 108 118 Z"
            fill="url(#velvetLeaf)"
          />
          <path
            d="M25 65 C0 55 -5 75 8 92 C25 100 45 82 48 70 Z"
            fill="url(#velvetLeaf)"
          />
          <path
            d="M145 65 C170 65 175 85 162 102 C145 110 125 92 122 80 Z"
            fill="url(#velvetLeaf)"
          />
        </g>

        {/* Outermost full blooming petals */}
        <path
          d="M85 8 C125 8 155 38 152 80 C148 122 110 142 85 142 C60 142 22 122 18 80 C15 38 45 8 85 8 Z"
          fill="url(#grandRosePetal1)"
        />

        {/* Mid petals overlapping with velvety curvature */}
        <path
          d="M35 48 C35 24 80 15 125 32 C150 50 152 84 130 108 C105 128 55 122 40 98 C28 80 32 60 35 48 Z"
          fill="url(#grandRosePetal2)"
        />
        <path
          d="M135 48 C135 24 90 15 45 32 C20 50 18 84 40 108 C65 128 115 122 130 98 C142 80 138 60 135 48 Z"
          fill="url(#grandRosePetal1)"
          opacity="0.9"
        />

        {/* Inner layers */}
        <path
          d="M52 58 C52 42 82 36 112 48 C128 60 128 82 115 98 C98 110 68 106 56 90 C48 78 50 66 52 58 Z"
          fill="url(#velvetGlow)"
        />
        <path
          d="M62 62 C70 52 100 50 112 62 C120 74 110 90 98 96 C82 102 65 90 62 78 Z"
          fill="#800016"
        />
        <path
          d="M72 68 C78 60 98 60 105 68 C108 76 98 84 88 84 C78 84 72 76 72 68 Z"
          fill="#c9184a"
        />

        {/* Velvety heart center */}
        <ellipse cx="85" cy="74" rx="10" ry="7" fill="#250005" />
        <ellipse cx="86" cy="72" rx="5" ry="4" fill="#ff758f" opacity="0.75" />

        {/* Shimmering starlight & dew drops on petals */}
        <g id="dewSparkles">
          <circle cx="108" cy="40" r="3" fill="#ffffff" opacity="0.9" />
          <circle cx="110" cy="43" r="1.5" fill="#ffffff" />
          <circle cx="58" cy="88" r="2.2" fill="#ffffff" opacity="0.8" />
          <circle cx="125" cy="85" r="2" fill="#ffffff" opacity="0.8" />
          {/* Star sparkle */}
          <path
            d="M108 34 L110 40 L116 42 L110 44 L108 50 L106 44 L100 42 L106 40 Z"
            fill="#fef08a"
            opacity="0.85"
          />
        </g>

        {/* Long Slender Calyx Sepals wrapping beneath Velvet Rose */}
        <g id="velvetSepals">
          <path
            d="M68 122 C48 135 28 158 15 175 C30 160 60 142 75 130 Z"
            fill="url(#velvetLeaf)"
            stroke="#081c15"
            strokeWidth="0.6"
          />
          <path
            d="M102 122 C122 135 142 158 155 175 C140 160 110 142 95 130 Z"
            fill="url(#velvetLeaf)"
            stroke="#081c15"
            strokeWidth="0.6"
          />
          <path
            d="M82 128 C80 148 82 172 85 186 C88 172 90 148 88 128 Z"
            fill="url(#velvetLeaf)"
            stroke="#081c15"
            strokeWidth="0.6"
          />
        </g>
      </svg>
    </div>
  );
};
