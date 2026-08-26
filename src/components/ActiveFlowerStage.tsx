import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FlowerItemConfig } from '../types';
import { FlowerRenderer } from './flower-svgs/FlowerRenderer';
import { soundEngine } from '../utils/audio';

interface Props {
  flower: FlowerItemConfig;
  onFlowerCollected: (flower: FlowerItemConfig) => void;
  isFirstFlower?: boolean;
}

interface SparkleParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

type FlowerEntranceStage = 'sliding_in_sideways' | 'showing_face' | 'ready';

export const ActiveFlowerStage: React.FC<Props> = ({
  flower,
  onFlowerCollected,
}) => {
  const [entranceStage, setEntranceStage] = useState<FlowerEntranceStage>('sliding_in_sideways');
  const [isIdleWaiting, setIsIdleWaiting] = useState(false);
  const [idleMessage, setIdleMessage] = useState<string | null>(null);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isFlying, setIsFlying] = useState(false);
  const [sparkles, setSparkles] = useState<SparkleParticle[]>([]);
  const idleTimerRef = useRef<number | null>(null);
  const flowerRef = useRef<HTMLDivElement | null>(null);

  // Combine greeting + messages into a unified dialogue set
  const messageSet = [flower.greeting, ...flower.messages];

  // Animation sequence:
  // 1. Enters sideways tilted
  // 2. Turns and shows face
  // 3. Displays the full message set together
  useEffect(() => {
    setEntranceStage('sliding_in_sideways');
    setIsIdleWaiting(false);
    setIdleMessage(null);
    setIsInteracting(false);
    setIsFlying(false);

    // Step 1: Slide in sideways for 450ms, then turn to show face
    const t1 = window.setTimeout(() => {
      setEntranceStage('showing_face');
      soundEngine.playSwoosh();

      // Step 2: Show face for 500ms, then reveal dialogue message set
      const t2 = window.setTimeout(() => {
        setEntranceStage('ready');

        // Step 3: Start idle timer after messages are displayed
        idleTimerRef.current = window.setTimeout(() => {
          setIsIdleWaiting(true);
          setIdleMessage(flower.idleNudge.first);

          idleTimerRef.current = window.setTimeout(() => {
            setIdleMessage(flower.idleNudge.second);
          }, 3800);
        }, 5500);
      }, 550);

      return () => clearTimeout(t2);
    }, 450);

    return () => {
      clearTimeout(t1);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [flower.id]);

  const handleFlowerTap = () => {
    if (isInteracting || isFlying || entranceStage !== 'ready') return;

    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }

    setIsInteracting(true);
    soundEngine.playSparkle();

    // Burst sparkles around the flower
    const newSparkles: SparkleParticle[] = Array.from({ length: 16 }).map((_, i) => ({
      id: Date.now() + i,
      x: -50 + Math.random() * 100,
      y: -50 + Math.random() * 100,
      size: 4 + Math.random() * 8,
      color: Math.random() > 0.35 ? flower.sparkleColor : '#ffffff'
    }));
    setSparkles(newSparkles);

    // After celebratory joy reaction, initiate curved flight into bouquet
    setTimeout(() => {
      setIsFlying(true);
      soundEngine.playSwoosh();

      // Flight duration
      setTimeout(() => {
        soundEngine.playLand();
        onFlowerCollected(flower);
      }, 1000);
    }, 380);
  };

  const isYellowOrSpecial = flower.type === 'yellow_blossom' || flower.type === 'grand_rose';
  const flightOffset = flower.flightPathOffset || { x: 0, y: -80 };

  return (
    <div
      id="active-flower-stage"
      className="relative w-full flex flex-col items-center justify-center min-h-[250px] sm:min-h-[290px] select-none py-2"
    >
      {/* Speech Dialogue Set Container (Shows all messages together in a single card) */}
      <div className="relative min-h-[105px] sm:min-h-[115px] flex flex-col items-center justify-end mb-3 z-30 w-full max-w-md px-3">
        <AnimatePresence mode="wait">
          {entranceStage === 'ready' && !isInteracting && (
            <motion.div
              key={flower.id + '-dialogue-set'}
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88, transition: { duration: 0.18 } }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="relative speech-bubble bg-white/95 backdrop-blur-md px-5 py-3.5 rounded-2xl shadow-xl border border-rose-100/90 w-full max-w-[340px] sm:max-w-[380px] text-center"
            >
              {/* Single set of all dialogue messages displayed together */}
              <div className="space-y-1.5">
                {messageSet.map((msg, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.18, duration: 0.3 }}
                    className={`font-sans-ui leading-snug ${
                      idx === 0
                        ? 'text-rose-900 font-semibold text-sm sm:text-base'
                        : 'text-stone-700 font-medium text-xs sm:text-sm'
                    }`}
                  >
                    {msg}
                  </motion.p>
                ))}
              </div>

              {/* Gentle idle reminder or tap hint */}
              <div className="mt-2 pt-1.5 border-t border-rose-100/60 flex items-center justify-center gap-1">
                {idleMessage ? (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-xs font-handwriting text-rose-600 font-bold"
                  >
                    {idleMessage}
                  </motion.span>
                ) : (
                  <motion.span
                    animate={{ opacity: [0.65, 1, 0.65] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                    className="text-[11px] font-handwriting text-rose-500 font-bold tracking-wide flex items-center gap-1"
                  >
                    <span>tap me to add to your bouquet</span>
                    <span>✨</span>
                  </motion.span>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Flower Interaction Target */}
      <div className="relative flex items-center justify-center">
        {/* Burst Sparkles on Tap */}
        {sparkles.map((sp) => (
          <motion.div
            key={sp.id}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
            animate={{
              x: sp.x * 1.9,
              y: sp.y * 1.9,
              scale: [0, 1.5, 0],
              opacity: [1, 0.9, 0]
            }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            style={{
              position: 'absolute',
              width: `${sp.size}px`,
              height: `${sp.size}px`,
              backgroundColor: sp.color,
              borderRadius: '50%',
              boxShadow: `0 0 12px ${sp.color}`,
              zIndex: 40
            }}
          />
        ))}

        {/* The Talking Interactive Flower with Entrance & Turn Stages */}
        <motion.div
          ref={flowerRef}
          role="button"
          tabIndex={0}
          aria-label={`Interact with ${flower.name}`}
          onClick={handleFlowerTap}
          initial={{
            x: -110,
            y: -10,
            rotate: -42,
            scale: 0.85,
            opacity: 0
          }}
          animate={
            isFlying
              ? {
                  // Flight path down towards bouquet target
                  x: [0, flightOffset.x, (flower.targetSlot.x - 50) * 3],
                  y: [0, flightOffset.y * 0.4, 210 + flower.targetSlot.y * 1.2],
                  scale: [1.15, 1.1, flower.targetSlot.scale],
                  rotate: [0, flower.targetSlot.rotation * 1.5, flower.targetSlot.rotation],
                  opacity: [1, 1, 0.95]
                }
              : isInteracting
              ? {
                  scale: [1, 1.25, 1.15],
                  rotate: [0, -14, 12, 0],
                  y: -14
                }
              : entranceStage === 'sliding_in_sideways'
              ? {
                  // Step 1: Glides in sideways
                  x: -30,
                  y: -5,
                  rotate: -32,
                  scale: 0.95,
                  opacity: 1
                }
              : entranceStage === 'showing_face'
              ? {
                  // Step 2: Turns and shows its face with a cute little joyful hop
                  x: 0,
                  y: [-12, 0],
                  rotate: [10, 0],
                  scale: [1.08, 1],
                  opacity: 1
                }
              : isYellowOrSpecial
              ? {
                  // Step 3 (Ready state for Yellow/Special flower): Extra cute playful movement
                  scale: [1, 1.05, 1],
                  y: [0, -9, 0],
                  rotate: [-4, 4, -4]
                }
              : {
                  // Step 3 (Ready state standard): Gentle floating sway
                  scale: 1,
                  opacity: 1,
                  y: [0, -7, 0],
                  rotate: [-2, 2, -2]
                }
          }
          transition={
            isFlying
              ? {
                  duration: 1.0,
                  times: [0, 0.4, 1],
                  ease: [0.25, 1, 0.5, 1]
                }
              : isInteracting
              ? { duration: 0.35, ease: "easeOut" }
              : entranceStage === 'sliding_in_sideways'
              ? { duration: 0.45, ease: "easeOut" }
              : entranceStage === 'showing_face'
              ? { duration: 0.5, type: "spring", bounce: 0.45 }
              : isYellowOrSpecial
              ? {
                  scale: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
                  y: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
                }
              : {
                  y: { duration: 3.0, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
                }
          }
          className={`relative cursor-pointer transition-shadow rounded-full p-2 touch-manipulation focus:outline-none focus:ring-4 focus:ring-rose-300/50 ${
            !isInteracting && !isFlying && entranceStage === 'ready'
              ? 'animate-pulse-glow hover:scale-105'
              : ''
          }`}
          style={{
            transformOrigin: 'center bottom',
            zIndex: 35
          }}
        >
          {/* Gentle Ripple Ring around waiting flower */}
          {!isInteracting && !isFlying && entranceStage === 'ready' && (
            <motion.div
              animate={{ scale: [1, 1.35, 1.45], opacity: [0.6, 0.2, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
              className="absolute inset-0 rounded-full border-2 border-rose-300/60 pointer-events-none"
            />
          )}

          {/* Special golden sparkling halos for the yellow blossom */}
          {flower.type === 'yellow_blossom' && !isFlying && (
            <motion.div
              animate={{ rotate: 360, scale: [0.95, 1.05, 0.95] }}
              transition={{ rotate: { duration: 16, repeat: Infinity, ease: "linear" }, scale: { duration: 3, repeat: Infinity, ease: "easeInOut" } }}
              className="absolute -inset-4 rounded-full border border-yellow-300/40 bg-radial from-yellow-200/20 to-transparent pointer-events-none -z-10"
            />
          )}

          <FlowerRenderer
            type={flower.type}
            className={
              flower.type === 'yellow_blossom' || flower.type === 'grand_rose'
                ? 'w-36 h-52 sm:w-40 sm:h-56'
                : 'w-32 h-48 sm:w-36 sm:h-52'
            }
            isFloating={true}
            withStem={true}
          />
        </motion.div>
      </div>

      {/* Flower Personality Tag */}
      <div className="h-6 flex items-center justify-center mt-2 pointer-events-none">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: isInteracting ? 0 : 0.75 }}
          className="text-xs font-handwriting text-stone-500 font-semibold tracking-wider"
        >
          ~ {flower.personality} ~
        </motion.span>
      </div>
    </div>
  );
};
