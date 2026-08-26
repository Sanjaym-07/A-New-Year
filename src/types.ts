export type FlowerType =
  | 'rose'
  | 'sunflower'
  | 'tulip'
  | 'daisy'
  | 'cherry_blossom'
  | 'baby_breath'
  | 'yellow_blossom'
  | 'grand_rose';

export interface BouquetSlot {
  x: number; // percentage in bouquet container (e.g. 50% = center)
  y: number; // percentage in bouquet container
  scale: number; // relative size
  rotation: number; // degrees
  zIndex: number; // layering order
  swayDelay: number; // animation offset
}

export interface FlowerItemConfig {
  id: string;
  type: FlowerType;
  name: string;
  greeting: string;
  messages: string[];
  idleNudge: {
    first: string;
    second: string;
  };
  personality: string;
  targetSlot: BouquetSlot;
  sparkleColor: string;
  accentColor: string;
  flightPathOffset?: { x: number; y: number };
}

export interface AppConfig {
  girlfriendName: string;
  petName: string;
  flowers: FlowerItemConfig[];
  finalTitle: string;
  finalSubtitles: string[];
  letterTitle: string;
  letterBody: string[];
  letterSignature: string;
  oneMoreThingButtonText: string;
  oneMoreThingMessage: string;
  musicUrl?: string;
  autoPlayAmbience?: boolean;
}

export interface PlacedFlower {
  id: string;
  type: FlowerType;
  name: string;
  slot: BouquetSlot;
  sparkleColor: string;
  placedAt: number;
}
