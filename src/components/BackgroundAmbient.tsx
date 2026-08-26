import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotSpeed: number;
  opacity: number;
  color: string;
  type: 'petal' | 'sparkle' | 'star';
}

export const BackgroundAmbient: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const particleColors = [
      'rgba(253, 224, 71, 0.9)',   // warm golden star
      'rgba(244, 114, 182, 0.85)', // soft rose petal
      'rgba(192, 132, 252, 0.8)',  // lavender starlight
      'rgba(255, 255, 255, 0.95)', // diamond star
      'rgba(251, 191, 36, 0.85)'   // amber glow
    ];

    const particleCount = Math.min(36, Math.floor(window.innerWidth / 28));

    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 2.5 + Math.random() * 5.5,
      speedX: -0.25 + Math.random() * 0.5,
      speedY: 0.15 + Math.random() * 0.45,
      rotation: Math.random() * 360,
      rotSpeed: -0.8 + Math.random() * 1.6,
      opacity: 0.3 + Math.random() * 0.65,
      color: particleColors[Math.floor(Math.random() * particleColors.length)],
      type: Math.random() > 0.6 ? 'star' : Math.random() > 0.3 ? 'sparkle' : 'petal'
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = p.opacity;

        if (p.type === 'petal') {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.5, p.size * 0.8, p.size * 0.8, 0, p.size);
          ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.8, -p.size * 0.8, -p.size * 0.5, 0, -p.size);
          ctx.fillStyle = p.color;
          ctx.fill();
        } else if (p.type === 'sparkle') {
          const s = p.size * 0.7;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.quadraticCurveTo(0, 0, s, 0);
          ctx.quadraticCurveTo(0, 0, 0, s);
          ctx.quadraticCurveTo(0, 0, -s, 0);
          ctx.quadraticCurveTo(0, 0, 0, -s);
          ctx.fillStyle = p.color;
          ctx.fill();
        } else {
          // Twinkling Star
          const r = p.size * 0.45;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 8;
          ctx.shadowColor = p.color;
          ctx.fill();
        }

        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none">
      {/* Midnight Starlight Deep Celestial Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070914] via-[#0f1329] to-[#181534]" />

      {/* Luminous Glowing Nebula and Celestial Atmosphere Orbs */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[520px] bg-purple-900/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 -left-24 w-[480px] h-[480px] bg-rose-950/35 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-24 w-[520px] h-[520px] bg-blue-900/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-2/3 left-1/3 w-[380px] h-[380px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Twinkling Stars & Drifting Celestial Petals */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
