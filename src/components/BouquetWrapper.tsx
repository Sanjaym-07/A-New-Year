import React from 'react';
import { motion } from 'motion/react';
import { PlacedFlower } from '../types';
import { FlowerRenderer } from './flower-svgs/FlowerRenderer';
import { Sparkles, Heart } from 'lucide-react';

interface Props {
  placedFlowers: PlacedFlower[];
  isComplete: boolean;
  totalFlowersCount: number;
}

export const BouquetWrapper: React.FC<Props> = ({
  placedFlowers,
  isComplete,
  totalFlowersCount
}) => {
  const isEmpty = placedFlowers.length === 0;

  // Stems visible inside the transparent wrapping based on placed flowers
  const stemAngles = [
    { type: 'rose', d: "M118 115 Q135 175 145 238", stroke: "#15803d", width: 3.5 },
    { type: 'sunflower', d: "M175 110 Q162 175 155 238", stroke: "#166534", width: 3.8 },
    { type: 'tulip', d: "M145 95 Q146 170 148 238", stroke: "#15803d", width: 3.0 },
    { type: 'daisy', d: "M100 125 Q125 180 142 238", stroke: "#4ade80", width: 2.8 },
    { type: 'cherry_blossom', d: "M150 75 Q150 160 150 238", stroke: "#451a03", width: 2.8 },
    { type: 'baby_breath', d: "M150 140 L150 238", stroke: "#64748b", width: 2.5 },
    { type: 'yellow_blossom', d: "M150 100 Q146 170 150 238", stroke: "#65a30d", width: 3.6 },
    { type: 'grand_rose', d: "M150 85 Q148 165 150 240", stroke: "#064e3b", width: 4.0 }
  ];

  return (
    <div
      id="bouquet-stage-container"
      className="relative w-full max-w-[400px] sm:max-w-[460px] h-[400px] sm:h-[450px] mx-auto flex items-end justify-center select-none"
    >
      {/* Soft floor shadow */}
      <div className="absolute bottom-2 w-4/5 h-8 bg-stone-900/10 rounded-full blur-lg" />
      <div className="absolute bottom-4 w-3/5 h-5 bg-rose-950/15 rounded-full blur-md" />

      {/* Luminous ambient aura around bouquet */}
      <motion.div
        initial={{ opacity: 0.35 }}
        animate={{
          opacity: isComplete ? [0.8, 1, 0.8] : isEmpty ? [0.2, 0.4, 0.2] : [0.35, 0.6, 0.35],
          scale: isComplete ? [1, 1.08, 1] : [1, 1.03, 1]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-12 inset-x-0 h-[390px] bg-radial from-rose-100/60 via-amber-50/40 to-transparent blur-3xl pointer-events-none -z-10"
      />

      {/* Complete Bouquet Rig */}
      <motion.div
        animate={
          isComplete
            ? { y: [-6, 6, -6], rotate: [-0.5, 0.5, -0.5] }
            : { y: [0, -4, 0] }
        }
        transition={{
          duration: isComplete ? 5 : 4.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="relative w-full h-full flex items-end justify-center"
      >
        {/* === LAYER 1: BACK LUSH FOLIAGE & BOTANICAL SPRIGS (Fills background completely) === */}
        <div className="absolute top-2 inset-x-2 h-64 pointer-events-none z-0">
          <svg viewBox="0 0 340 260" fill="none" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="lushEucalyptus" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#a7f3d0" />
                <stop offset="35%" stopColor="#34d399" />
                <stop offset="75%" stopColor="#059669" />
                <stop offset="100%" stopColor="#064e3b" />
              </linearGradient>

              <linearGradient id="delicateSage" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#bbf7d0" />
                <stop offset="50%" stopColor="#4ade80" />
                <stop offset="100%" stopColor="#15803d" />
              </linearGradient>

              <linearGradient id="goldFlora" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>

            {/* Wide Arching Left Eucalyptus Branch */}
            <g id="leftGreenery">
              <path d="M170 230 Q100 140 20 60" stroke="#166534" strokeWidth="3" strokeLinecap="round" />
              <ellipse cx="38" cy="75" rx="18" ry="12" transform="rotate(-40 38 75)" fill="url(#lushEucalyptus)" />
              <ellipse cx="75" cy="105" rx="20" ry="13" transform="rotate(-30 75 105)" fill="url(#delicateSage)" />
              <ellipse cx="112" cy="140" rx="22" ry="14" transform="rotate(-20 112 140)" fill="url(#lushEucalyptus)" />
              <ellipse cx="20" cy="60" rx="14" ry="9" transform="rotate(-50 20 60)" fill="#86efac" />
            </g>

            {/* Wide Arching Right Eucalyptus Branch */}
            <g id="rightGreenery">
              <path d="M170 230 Q240 140 320 60" stroke="#166534" strokeWidth="3" strokeLinecap="round" />
              <ellipse cx="302" cy="75" rx="18" ry="12" transform="rotate(40 302 75)" fill="url(#lushEucalyptus)" />
              <ellipse cx="265" cy="105" rx="20" ry="13" transform="rotate(30 265 105)" fill="url(#delicateSage)" />
              <ellipse cx="228" cy="140" rx="22" ry="14" transform="rotate(20 228 140)" fill="url(#lushEucalyptus)" />
              <ellipse cx="320" cy="60" rx="14" ry="9" transform="rotate(50 320 60)" fill="#86efac" />
            </g>

            {/* Crown Top Fern Fronds */}
            <g id="topCrownFern" opacity="0.9">
              <path d="M170 220 Q170 110 170 20" stroke="#14532d" strokeWidth="2.5" strokeLinecap="round" />
              <ellipse cx="156" cy="40" rx="12" ry="6" transform="rotate(-25 156 40)" fill="url(#lushEucalyptus)" />
              <ellipse cx="184" cy="40" rx="12" ry="6" transform="rotate(25 184 40)" fill="url(#lushEucalyptus)" />
              <ellipse cx="152" cy="70" rx="14" ry="7" transform="rotate(-20 152 70)" fill="url(#delicateSage)" />
              <ellipse cx="188" cy="70" rx="14" ry="7" transform="rotate(20 188 70)" fill="url(#delicateSage)" />
              <ellipse cx="148" cy="105" rx="16" ry="8" transform="rotate(-15 148 105)" fill="url(#lushEucalyptus)" />
              <ellipse cx="192" cy="105" rx="16" ry="8" transform="rotate(15 192 105)" fill="url(#lushEucalyptus)" />
            </g>

            {/* Golden Fairy Stardust Sprigs */}
            <g id="goldenFairySprigs">
              <path d="M170 210 Q120 150 85 90" stroke="url(#goldFlora)" strokeWidth="1.5" strokeDasharray="3 4" />
              <circle cx="85" cy="90" r="3.5" fill="#fde047" opacity="0.9" />
              <circle cx="105" cy="115" r="3" fill="#f59e0b" opacity="0.8" />
              <path d="M170 210 Q220 150 255 90" stroke="url(#goldFlora)" strokeWidth="1.5" strokeDasharray="3 4" />
              <circle cx="255" cy="90" r="3.5" fill="#fde047" opacity="0.9" />
              <circle cx="235" cy="115" r="3" fill="#f59e0b" opacity="0.8" />
            </g>
          </svg>
        </div>

        {/* Empty Bouquet Warm Invitation Banner */}
        {isEmpty && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="absolute top-16 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-10 w-full px-4"
          >
            <motion.div
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-rose-200/80 shadow-md flex items-center gap-2"
            >
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
              <span className="text-stone-700 text-xs font-serif-title font-medium tracking-wide">
                Your bouquet awaits your touch
              </span>
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            </motion.div>
          </motion.div>
        )}

        {/* === LAYER 2: TRANSPARENT BACK CELLOPHANE / GLASS WRAP === */}
        <div className="absolute inset-0 z-5 pointer-events-none flex items-end justify-center">
          <svg viewBox="0 0 300 260" fill="none" className="w-[300px] sm:w-[345px] h-auto overflow-visible">
            <defs>
              {/* Back Translucent Cellophane Gradient */}
              <linearGradient id="backCellophane" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
                <stop offset="40%" stopColor="#fdf2f8" stopOpacity="0.22" />
                <stop offset="70%" stopColor="#fce7f3" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#ede9fe" stopOpacity="0.25" />
              </linearGradient>
            </defs>

            {/* Back Flared Transparent Cone */}
            <path
              d="M35 70 Q150 100 265 70 L195 242 Q150 248 105 242 Z"
              fill="url(#backCellophane)"
              stroke="#ffffff"
              strokeWidth="1.2"
              strokeOpacity="0.5"
            />
          </svg>
        </div>

        {/* === LAYER 3: VISIBLE LONG PEDUNCLES / STEMS (Inside the transparent bouquet) === */}
        <div className="absolute inset-0 z-8 pointer-events-none flex items-end justify-center">
          <svg viewBox="0 0 300 260" fill="none" className="w-[300px] sm:w-[345px] h-auto overflow-visible">
            {/* Long Peduncles Bundle for collected flowers */}
            <g id="internalPeduncles">
              {stemAngles.map((stem) => {
                const isPlaced = placedFlowers.some((f) => f.type === stem.type);
                return (
                  <motion.path
                    key={stem.type}
                    d={stem.d}
                    stroke={stem.stroke}
                    strokeWidth={stem.width}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{
                      pathLength: isPlaced ? 1 : 0.4,
                      opacity: isPlaced ? 0.95 : 0.2
                    }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                );
              })}

              {/* Little node leaves inside clear wrap */}
              <ellipse cx="140" cy="185" rx="4" ry="2" transform="rotate(-30 140 185)" fill="#4ade80" opacity="0.75" />
              <ellipse cx="160" cy="195" rx="4.5" ry="2" transform="rotate(25 160 195)" fill="#22c55e" opacity="0.75" />
              <ellipse cx="146" cy="215" rx="3.5" ry="1.8" transform="rotate(-15 146 215)" fill="#86efac" opacity="0.8" />
            </g>
          </svg>
        </div>

        {/* === LAYER 4: PLACED FLOWERS (Crown the transparent bouquet into a lush dome) === */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {placedFlowers.map((flower) => {
            const { x, y, scale, rotation, zIndex, swayDelay } = flower.slot;
            return (
              <motion.div
                key={flower.id}
                initial={{ scale: 0, opacity: 0, y: -50 }}
                animate={{
                  scale: scale,
                  opacity: 1,
                  y: 0,
                  rotate: [rotation - 1.5, rotation + 1.5, rotation - 1.5]
                }}
                transition={{
                  scale: { duration: 0.6, type: "spring", bounce: 0.35 },
                  opacity: { duration: 0.35 },
                  rotate: {
                    duration: 4 + swayDelay,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: swayDelay
                  }
                }}
                style={{
                  position: 'absolute',
                  left: `${x}%`,
                  top: `${y}%`,
                  transform: 'translate(-50%, -50%)',
                  zIndex: zIndex
                }}
                className="origin-bottom filter drop-shadow-md"
              >
                <FlowerRenderer
                  type={flower.type}
                  className="w-24 h-36 sm:w-28 sm:h-42"
                  withStem={true}
                />
              </motion.div>
            );
          })}
        </div>

        {/* === LAYER 5: FRONT TRANSPARENT CELLOPHANE / GLASS WRAPPER === */}
        <div className="relative z-20 w-full flex flex-col items-center pointer-events-none">
          <svg
            viewBox="0 0 300 260"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[300px] sm:w-[345px] h-auto drop-shadow-xl overflow-visible"
          >
            <defs>
              {/* Front Transparent Cellophane Sheet Gradient */}
              <linearGradient id="frontCellophane" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="25%" stopColor="#fdf4ff" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.15" />
                <stop offset="75%" stopColor="#fdf2f8" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#ede9fe" stopOpacity="0.35" />
              </linearGradient>

              {/* Crystal / Iridescent Glint Gradient */}
              <linearGradient id="crystalGlint" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>

              {/* Fine Gold Ribbon Foil Rim */}
              <linearGradient id="transparentGoldTrim" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fffbeb" />
                <stop offset="40%" stopColor="#fde047" />
                <stop offset="80%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#92400e" />
              </linearGradient>

              {/* Dainty Little Flower Corsage Gradients */}
              <radialGradient id="corsageBabyFloret" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="60%" stopColor="#fff1f2" />
                <stop offset="100%" stopColor="#fda4af" />
              </radialGradient>
            </defs>

            {/* Left Folding Transparent Cellophane Wing */}
            <path
              d="M32 90 Q120 150 135 240 L150 244 L150 145 L48 70 Z"
              fill="url(#frontCellophane)"
              stroke="#ffffff"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />

            {/* Right Folding Transparent Cellophane Wing */}
            <path
              d="M268 90 Q180 150 165 240 L150 244 L150 145 L252 70 Z"
              fill="url(#frontCellophane)"
              stroke="#ffffff"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />

            {/* Center Front Translucent V-Wrap Panel */}
            <path
              d="M45 82 Q150 130 255 82 L172 242 Q150 246 128 242 Z"
              fill="url(#frontCellophane)"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeOpacity="0.75"
            />

            {/* Shimmering Specular Highlight Lines (Crystal glass reflection) */}
            <path
              d="M60 95 Q145 138 240 95"
              stroke="url(#crystalGlint)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M110 130 L135 235"
              stroke="url(#crystalGlint)"
              strokeWidth="1.8"
              strokeOpacity="0.7"
              strokeLinecap="round"
            />
            <path
              d="M190 130 L165 235"
              stroke="url(#crystalGlint)"
              strokeWidth="1.8"
              strokeOpacity="0.7"
              strokeLinecap="round"
            />

            {/* Scalloped Gold Trim on Transparent Collar */}
            <path
              d="M45 82 Q150 130 255 82"
              stroke="url(#transparentGoldTrim)"
              strokeWidth="1.8"
              strokeDasharray="4 2"
              strokeLinecap="round"
            />

            {/* === LAYER 6: THE LITTLE FLOWER CORSAGE IN PLACE OF THE RIBBON === */}
            <g id="littleFlowerCorsageClasp" transform="translate(150, 185)">
              {/* Delicate Gold Twine Loops around Cinch */}
              <ellipse cx="0" cy="0" rx="22" ry="7" fill="none" stroke="url(#transparentGoldTrim)" strokeWidth="1.5" />
              <ellipse cx="0" cy="2" rx="20" ry="6" fill="none" stroke="#fed7aa" strokeWidth="1" strokeDasharray="3 2" />

              {/* Sheer Organza Ribbon Tails */}
              <path d="M-8 4 Q-22 24 -32 46" stroke="#ffffff" strokeWidth="2.5" strokeOpacity="0.6" strokeLinecap="round" />
              <path d="M8 4 Q22 24 32 46" stroke="#ffffff" strokeWidth="2.5" strokeOpacity="0.6" strokeLinecap="round" />
              <path d="M-4 5 Q-15 28 -22 48" stroke="url(#transparentGoldTrim)" strokeWidth="1.2" />
              <path d="M4 5 Q15 28 22 48" stroke="url(#transparentGoldTrim)" strokeWidth="1.2" />

              {/* Tiny Botanical Leaves framing the little flower */}
              <ellipse cx="-12" cy="-4" rx="7" ry="3.5" transform="rotate(-30 -12 -4)" fill="#86efac" stroke="#15803d" strokeWidth="0.5" />
              <ellipse cx="12" cy="-4" rx="7" ry="3.5" transform="rotate(30 12 -4)" fill="#86efac" stroke="#15803d" strokeWidth="0.5" />
              <ellipse cx="-10" cy="6" rx="6" ry="3" transform="rotate(20 -10 6)" fill="#4ade80" stroke="#15803d" strokeWidth="0.5" />
              <ellipse cx="10" cy="6" rx="6" ry="3" transform="rotate(-20 10 6)" fill="#4ade80" stroke="#15803d" strokeWidth="0.5" />

              {/* The Petite Center Flower Cluster (Baby Blossom & Pearls) */}
              <g id="littleBabyBlossomCenter">
                {/* 5 rounded petals */}
                {[0, 72, 144, 216, 288].map((deg) => (
                  <circle
                    key={deg}
                    cx={Math.sin((deg * Math.PI) / 180) * 6}
                    cy={-Math.cos((deg * Math.PI) / 180) * 6}
                    r="4.2"
                    fill="url(#corsageBabyFloret)"
                    stroke="#ffe4e6"
                    strokeWidth="0.5"
                  />
                ))}
                {/* Center golden pearl */}
                <circle cx="0" cy="0" r="3.2" fill="#fbbf24" stroke="#d97706" strokeWidth="0.5" />
                <circle cx="-1" cy="-1" r="1.2" fill="#ffffff" />

                {/* Petite baby breath side buds */}
                <circle cx="-16" cy="0" r="2.8" fill="#ffffff" stroke="#e0e7ff" strokeWidth="0.5" />
                <circle cx="16" cy="0" r="2.8" fill="#ffffff" stroke="#e0e7ff" strokeWidth="0.5" />
                <circle cx="-6" cy="-12" r="2.5" fill="#ffffff" stroke="#fbcfe8" strokeWidth="0.5" />
                <circle cx="6" cy="-12" r="2.5" fill="#ffffff" stroke="#fbcfe8" strokeWidth="0.5" />
              </g>

              {/* Sparkling star glint on little flower corsage */}
              <path
                d="M0 -14 L2 -10 L6 -8 L2 -6 L0 -2 L-2 -6 L-6 -8 L-2 -10 Z"
                fill="#ffffff"
                opacity="0.9"
              />
            </g>
          </svg>
        </div>
      </motion.div>

      {/* Progress pill indicator */}
      <div className="absolute bottom-1 right-2 sm:right-4 z-30 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-rose-100/80 shadow-xs text-xs font-sans-ui text-stone-600 font-medium tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
          {placedFlowers.length} of {totalFlowersCount} flowers
        </span>
      </div>
    </div>
  );
};
