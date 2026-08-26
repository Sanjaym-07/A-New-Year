import React from 'react';

interface SvgProps {
  className?: string;
  isFloating?: boolean;
  withStem?: boolean;
}

export const BabyBreathSvg: React.FC<SvgProps> = ({ className = "w-28 h-40", withStem = true }) => {
  const florets = [
    { cx: 85, cy: 35, r: 7 },
    { cx: 50, cy: 45, r: 6 },
    { cx: 120, cy: 45, r: 6 },
    { cx: 32, cy: 70, r: 5.5 },
    { cx: 138, cy: 70, r: 5.5 },
    { cx: 65, cy: 68, r: 6.5 },
    { cx: 105, cy: 68, r: 6.5 },
    { cx: 85, cy: 80, r: 7 },
    { cx: 48, cy: 95, r: 5 },
    { cx: 122, cy: 95, r: 5 }
  ];

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 170 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-lg overflow-visible"
      >
        <defs>
          <radialGradient id="floretGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </radialGradient>

          <linearGradient id="twigBranchGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="40%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          <linearGradient id="babyBreathPeduncle" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="40%" stopColor="#64748b" />
            <stop offset="80%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        {/* Ambient Mist Aura */}
        <circle cx="85" cy="65" r="55" fill="#f1f5f9" opacity="0.45" className="animate-pulse" />

        {/* === LONG BOTANICAL PEDUNCLE & DELICATE SPRAY TWIGS === */}
        <g id="branches">
          {/* Central Main Peduncle Stem */}
          <path
            d="M85 100 Q83 175 87 255"
            stroke="url(#babyBreathPeduncle)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M84 105 Q82 175 86 250"
            stroke="#cbd5e1"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.8"
          />

          {/* Delicate Spray Branch Network */}
          <path d="M85 100 L85 35" stroke="url(#twigBranchGrad)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M85 80 Q65 60 50 45" stroke="url(#twigBranchGrad)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M85 80 Q105 60 120 45" stroke="url(#twigBranchGrad)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M70 70 Q45 65 32 70" stroke="url(#twigBranchGrad)" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M100 70 Q125 65 138 70" stroke="url(#twigBranchGrad)" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M85 90 Q58 85 48 95" stroke="url(#twigBranchGrad)" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M85 90 Q112 85 122 95" stroke="url(#twigBranchGrad)" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M85 75 Q72 70 65 68" stroke="url(#twigBranchGrad)" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M85 75 Q98 70 105 68" stroke="url(#twigBranchGrad)" strokeWidth="1.4" strokeLinecap="round" />
        </g>

        {/* Tiny Dainty White Florets */}
        {florets.map((f, i) => (
          <g key={i} transform={`translate(${f.cx}, ${f.cy})`}>
            {/* 5 mini petals */}
            {[0, 72, 144, 216, 288].map((deg) => (
              <circle
                key={deg}
                cx={Math.sin((deg * Math.PI) / 180) * (f.r * 0.55)}
                cy={-Math.cos((deg * Math.PI) / 180) * (f.r * 0.55)}
                r={f.r * 0.42}
                fill="url(#floretGrad)"
                stroke="#cbd5e1"
                strokeWidth="0.3"
              />
            ))}
            {/* Pale yellow seed center */}
            <circle cx="0" cy="0" r={f.r * 0.28} fill="#fde047" stroke="#eab308" strokeWidth="0.3" />
            <circle cx="-0.5" cy="-0.5" r={f.r * 0.12} fill="#ffffff" />
          </g>
        ))}
      </svg>
    </div>
  );
};
