import { AppConfig } from '../types';

export const INITIAL_CONFIG: AppConfig = {
  girlfriendName: "Pattu",
  petName: "Thangame",
  flowers: [
    {
      id: "flower-1-rose",
      type: "rose",
      name: "Classic Rose",
      greeting: "Hi Pattu! 🌹",
      messages: [
        "I'm the first little bloom to tell you how special you are to me.",
        "Will you hold me in your bouquet? ❤️"
      ],
      idleNudge: {
        first: "Hi Pattu... 🌹",
        second: "Tap me so I can jump into your bouquet!"
      },
      personality: "Romantic & Sweet",
      targetSlot: {
        x: 36,
        y: 35,
        scale: 1.0,
        rotation: -8,
        zIndex: 2,
        swayDelay: 0.1
      },
      sparkleColor: "#fb7185",
      accentColor: "#e11d48",
      flightPathOffset: { x: -35, y: -75 }
    },
    {
      id: "flower-2-sunflower",
      type: "sunflower",
      name: "Golden Sunflower",
      greeting: "My twin Sunflower 🌻",
      messages: [
        "Thanks for being the light that drives me home even in the dark...",
        "May i hold a place? 🌻💛"
      ],
      idleNudge: {
        first: "My twin Sunflower... 🌻",
        second: "May i hold a place in your bouquet?"
      },
      personality: "Warm & Cheerful",
      targetSlot: {
        x: 60,
        y: 34,
        scale: 1.02,
        rotation: 8,
        zIndex: 3,
        swayDelay: 0.4
      },
      sparkleColor: "#fbbf24",
      accentColor: "#d97706",
      flightPathOffset: { x: 35, y: -80 }
    },
    {
      id: "flower-3-tulip",
      type: "tulip",
      name: "Pink Tulip",
      greeting: "A Tulip as pink as ur lip 🌷",
      messages: [
        "I was made just to match your smile...",
        "Will you keep me?"
      ],
      idleNudge: {
        first: "Waiting softly... 🌷",
        second: "Just a tiny tap for me?"
      },
      personality: "Cute & Sweet",
      targetSlot: {
        x: 48,
        y: 31,
        scale: 1.0,
        rotation: 2,
        zIndex: 4,
        swayDelay: 0.25
      },
      sparkleColor: "#f472b6",
      accentColor: "#db2777",
      flightPathOffset: { x: -10, y: -90 }
    },
    {
      id: "flower-4-daisy",
      type: "daisy",
      name: "Sunny Daisy",
      greeting: "I just wanted to make you smile 🌼",
      messages: [
        "Your smile is my favorite thing in the world.",
        "Can I join your bouquet? ✨"
      ],
      idleNudge: {
        first: "Smiling yet? ✨🌼",
        second: "Tap me to bring my sunshine in!"
      },
      personality: "Playful & Cheerful",
      targetSlot: {
        x: 28,
        y: 44,
        scale: 0.96,
        rotation: -10,
        zIndex: 5,
        swayDelay: 0.6
      },
      sparkleColor: "#fde047",
      accentColor: "#ca8a04",
      flightPathOffset: { x: -45, y: -55 }
    },
    {
      id: "flower-5-cherry",
      type: "cherry_blossom",
      name: "Cherry Blossom",
      greeting: "En chlme 🌸",
      messages: [
        "A gentle softness, just like your love.",
        "May I rest at the top of your bouquet? 🌸"
      ],
      idleNudge: {
        first: "En azhage... 🌸",
        second: "May I rest inside your bouquet?"
      },
      personality: "Soft & Deeply Affectionate",
      targetSlot: {
        x: 50,
        y: 19,
        scale: 1.08,
        rotation: 0,
        zIndex: 1,
        swayDelay: 0.15
      },
      sparkleColor: "#fbcfe8",
      accentColor: "#ec4899",
      flightPathOffset: { x: 20, y: -100 }
    },
    {
      id: "flower-6-baby-breath",
      type: "baby_breath",
      name: "Baby's Breath",
      greeting: "Little drops of pure love 🌿✨",
      messages: [
        "I may be tiny, but I'll always hold all this love together for you.",
        "Can I wrap around your bouquet with care? 🤍"
      ],
      idleNudge: {
        first: "En Pattu... 🌿",
        second: "Tap me to tie your bouquet with love!"
      },
      personality: "Delicate Ribbon Corsage",
      targetSlot: {
        x: 50,
        y: 70,
        scale: 1.1,
        rotation: 0,
        zIndex: 25,
        swayDelay: 0.5
      },
      sparkleColor: "#e0f2fe",
      accentColor: "#38bdf8",
      flightPathOffset: { x: 0, y: -50 }
    },
    {
      id: "flower-7-yellow-blossom",
      type: "yellow_blossom",
      name: "Golden Sunshine Blossom",
      greeting: "A tiny bloom full of sunshine 💛✨",
      messages: [
        "Every little moment with you feels like pure happiness...",
        "Can I be the final piece that completes your bouquet? 💛"
      ],
      idleNudge: {
        first: "One last sweet bloom... 💛",
        second: "Tap me to complete your bouquet, Thangame!"
      },
      personality: "Ultra-Cute & Radiant Sunshine",
      targetSlot: {
        x: 50,
        y: 46,
        scale: 1.06,
        rotation: 0,
        zIndex: 6,
        swayDelay: 0.05
      },
      sparkleColor: "#fde047",
      accentColor: "#ca8a04",
      flightPathOffset: { x: 0, y: -110 }
    }
  ],
  finalTitle: "Happy Birthday nd I lovee youu thangame :D",
  finalSubtitles: [],
  letterTitle: "",
  letterBody: [],
  letterSignature: "",
  oneMoreThingButtonText: "",
  oneMoreThingMessage: "Happy Birthday nd I lovee youu thangame :D",
  musicUrl: "https://www.jiosaavn.com/song/first-sight-background-score/ORolWjNeBnw"
};
