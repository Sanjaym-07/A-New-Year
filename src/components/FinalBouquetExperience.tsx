import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../utils/audio';
import { Heart, Stars, RefreshCw } from 'lucide-react';

interface Props {
  onRestart: () => void;
  message?: string;
}

export const FinalBouquetExperience: React.FC<Props> = ({ onRestart, message = "Happy Birthday nd I lovee youu thangame :D" }) => {
  // Fire celebratory sound and colorful confetti upon bouquet completion
  useEffect(() => {
    soundEngine.playCelebrationChord();
    soundEngine.playLoveReveal();

    try {
      const duration = 4 * 1000;
      const animationEnd = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 6,
          angle: 60,
          spread: 70,
          origin: { x: 0, y: 0.6 },
          colors: ['#fb7185', '#f43f5e', '#fda4af', '#fde047', '#38bdf8', '#f472b6', '#ffffff']
        });
        confetti({
          particleCount: 6,
          angle: 120,
          spread: 70,
          origin: { x: 1, y: 0.6 },
          colors: ['#fb7185', '#f43f5e', '#fda4af', '#fde047', '#38bdf8', '#f472b6', '#ffffff']
        });

        if (Date.now() < animationEnd) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    } catch {
      // Fallback
    }
  }, []);

  return (
    <div
      id="final-reveal-section"
      className="w-full max-w-xl mx-auto flex flex-col items-center px-4 py-4 text-center select-none"
    >
      {/* Floating Header Tag - Freely floating in the starlight background */}
      <motion.div
        initial={{ opacity: 0, y: -12, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 20 }}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/15 border border-rose-400/30 text-rose-200 text-xs font-semibold tracking-wider mb-3 shadow-[0_0_20px_rgba(244,63,94,0.25)] backdrop-blur-xs"
      >
        <Stars className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '8s' }} />
        <span>Made for you with all my love</span>
        <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 animate-pulse" />
      </motion.div>

      {/* Freely Floating Birthday & Love Declaration Text directly in the background */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center justify-center space-y-2.5 px-2"
      >
        {/* First Line: Floating soft luminous Birthday Wish text */}
        <motion.p
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="text-2xl sm:text-3xl md:text-4xl font-serif-title font-medium leading-relaxed text-rose-100/95 drop-shadow-[0_2px_18px_rgba(255,255,255,0.35)]"
        >
          Happy Birthday
        </motion.p>

        {/* Second Line: Vibrant glowing romantic gradient text */}
        <motion.p
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          className="text-2xl sm:text-3xl md:text-4xl font-serif-title font-extrabold leading-tight tracking-wide bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(244,114,182,0.65)]"
        >
          nd I lovee youu thangame :D
        </motion.p>
      </motion.div>

      {/* Floating Animated Emojis & Sparkles drifting in space */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="mt-6 flex items-center justify-center gap-3 sm:gap-5"
      >
        <motion.span
          animate={{ y: [0, -5, 0], rotate: [-6, 6, -6] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="text-2xl drop-shadow-[0_0_12px_rgba(251,113,133,0.6)]"
        >
          🌸
        </motion.span>
        <motion.span
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="text-2xl drop-shadow-[0_0_15px_rgba(244,63,94,0.8)]"
        >
          💖
        </motion.span>
        <motion.span
          animate={{ y: [0, -6, 0], rotate: [6, -6, 6] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          className="text-2xl drop-shadow-[0_0_14px_rgba(251,191,36,0.7)]"
        >
          🌻
        </motion.span>
        <motion.span
          animate={{ rotate: 360, scale: [0.9, 1.15, 0.9] }}
          transition={{ rotate: { duration: 10, repeat: Infinity, ease: "linear" }, scale: { duration: 2, repeat: Infinity, ease: "easeInOut" } }}
          className="text-2xl drop-shadow-[0_0_12px_rgba(253,224,71,0.8)]"
        >
          ✨
        </motion.span>
        <motion.span
          animate={{ y: [0, -5, 0], rotate: [-4, 4, -4] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          className="text-2xl drop-shadow-[0_0_12px_rgba(244,114,182,0.6)]"
        >
          🌷
        </motion.span>
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          className="text-2xl drop-shadow-[0_0_15px_rgba(251,191,36,0.8)]"
        >
          💛
        </motion.span>
        <motion.span
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="text-2xl drop-shadow-[0_0_12px_rgba(244,114,182,0.6)]"
        >
          🎀
        </motion.span>
      </motion.div>

      {/* Floating Discreet Restart Control */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ delay: 1.1 }}
        className="mt-6 flex items-center justify-center"
      >
        <button
          onClick={onRestart}
          className="inline-flex items-center gap-2 text-xs font-sans-ui text-rose-200/80 hover:text-white bg-white/10 hover:bg-white/15 border border-rose-300/25 hover:border-rose-300/50 backdrop-blur-md transition-all py-2 px-4 rounded-full shadow-[0_0_15px_rgba(0,0,0,0.3)] cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5 text-rose-300" />
          <span>Experience again from the start 🌸</span>
        </button>
      </motion.div>
    </div>
  );
};
