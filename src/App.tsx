import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_CONFIG } from './data/config';
import { AppConfig, FlowerItemConfig, PlacedFlower } from './types';
import { BackgroundAmbient } from './components/BackgroundAmbient';
import { BouquetWrapper } from './components/BouquetWrapper';
import { ActiveFlowerStage } from './components/ActiveFlowerStage';
import { FinalBouquetExperience } from './components/FinalBouquetExperience';
import { soundEngine } from './utils/audio';

export default function App() {
  const [config] = useState<AppConfig>(() => {
    const saved = localStorage.getItem('digital_bouquet_config');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const merged = {
          ...INITIAL_CONFIG,
          ...parsed,
          musicUrl: parsed.musicUrl || INITIAL_CONFIG.musicUrl,
          flowers: INITIAL_CONFIG.flowers,
          finalTitle: INITIAL_CONFIG.finalTitle,
          oneMoreThingMessage: INITIAL_CONFIG.oneMoreThingMessage,
          finalSubtitles: [],
          letterBody: []
        };
        localStorage.setItem('digital_bouquet_config', JSON.stringify(merged));
        return merged;
      } catch {
        return INITIAL_CONFIG;
      }
    }
    return INITIAL_CONFIG;
  });

  const [currentFlowerIndex, setCurrentFlowerIndex] = useState<number>(0);
  const [placedFlowers, setPlacedFlowers] = useState<PlacedFlower[]>([]);
  const [isFlowerActive, setIsFlowerActive] = useState<boolean>(false);
  const [isBouquetComplete, setIsBouquetComplete] = useState<boolean>(false);

  // Auto-start romantic background score upon first user interaction
  useEffect(() => {
    let hasTriggered = false;
    const startAudioOnInteraction = () => {
      if (hasTriggered) return;
      hasTriggered = true;
      soundEngine.startAmbient(config.musicUrl);
      window.removeEventListener('pointerdown', startAudioOnInteraction);
      window.removeEventListener('keydown', startAudioOnInteraction);
    };

    window.addEventListener('pointerdown', startAudioOnInteraction, { once: true });
    window.addEventListener('keydown', startAudioOnInteraction, { once: true });

    return () => {
      window.removeEventListener('pointerdown', startAudioOnInteraction);
      window.removeEventListener('keydown', startAudioOnInteraction);
    };
  }, [config.musicUrl]);

  // Initial flower appearance after gentle introductory delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFlowerActive(true);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  const handleFlowerCollected = useCallback((flower: FlowerItemConfig) => {
    // Add flower to the persistent bouquet
    const newPlacedFlower: PlacedFlower = {
      id: `${flower.id}-${Date.now()}`,
      type: flower.type,
      name: flower.name,
      slot: flower.targetSlot,
      sparkleColor: flower.sparkleColor,
      placedAt: Date.now()
    };

    setPlacedFlowers((prev) => [...prev, newPlacedFlower]);
    setIsFlowerActive(false);

    const nextIndex = currentFlowerIndex + 1;

    if (nextIndex < config.flowers.length) {
      const delay = 1100;

      setTimeout(() => {
        setCurrentFlowerIndex(nextIndex);
        setIsFlowerActive(true);
      }, delay);
    } else {
      // Bouquet is now complete!
      setTimeout(() => {
        setIsBouquetComplete(true);
      }, 600);
    }
  }, [currentFlowerIndex, config.flowers]);

  const handleRestart = () => {
    setPlacedFlowers([]);
    setCurrentFlowerIndex(0);
    setIsBouquetComplete(false);
    setIsFlowerActive(false);

    setTimeout(() => {
      setIsFlowerActive(true);
    }, 700);
  };

  const currentFlower = config.flowers[currentFlowerIndex];

  return (
    <main className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden text-white">
      {/* Midnight Starlight Deep Atmospheric Background */}
      <BackgroundAmbient />

      {/* Top subtle title */}
      <header className="w-full flex items-center justify-center px-4 sm:px-6 pt-5 pb-2 z-40">
        <div className="flex items-center gap-1.5 opacity-80 select-none">
          <span className="text-[12px] font-serif-title tracking-wider text-rose-200/90 drop-shadow-[0_0_8px_rgba(244,114,182,0.4)]">
            one flower at a time 🌸
          </span>
        </div>
      </header>

      {/* Primary Interactive Experience Stage */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-2xl mx-auto px-2 relative z-20">
        {/* Upper Zone: Interactive Active Flower (When assembling) */}
        <div className="w-full min-h-[220px] sm:min-h-[250px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!isBouquetComplete && isFlowerActive && currentFlower && (
              <motion.div
                key={currentFlower.id}
                initial={{ opacity: 0, scale: 0.85, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="w-full flex justify-center"
              >
                <ActiveFlowerStage
                  flower={currentFlower}
                  onFlowerCollected={handleFlowerCollected}
                  isFirstFlower={currentFlowerIndex === 0}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Center / Lower Zone: The Growing Bouquet Arrangement */}
        <section
          aria-label="Bouquet assembly"
          className="w-full flex flex-col items-center justify-center -mt-6 sm:-mt-8"
        >
          <BouquetWrapper
            placedFlowers={placedFlowers}
            isComplete={isBouquetComplete}
            totalFlowersCount={config.flowers.length}
          />
        </section>

        {/* Concluding Experience (When all flowers assembled) */}
        <AnimatePresence>
          {isBouquetComplete && (
            <motion.section
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="w-full mt-4"
            >
              <FinalBouquetExperience
                onRestart={handleRestart}
                message={config.finalTitle}
              />
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
