import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Sparkles, Heart } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingDetails';

interface EnvelopeIntroProps {
  isOpen: boolean;
  onOpen: () => void;
  onStartAudio?: () => void;
}

interface BurstPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  opacity: number;
  decay: number;
  swayFreq: number;
  swayAmp: number;
}

export const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({ isOpen, onOpen, onStartAudio }) => {
  const [isOpening, setIsOpening] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Synchronously trigger audio on direct user gesture for 100% mobile browser compatibility
    if (onStartAudio) {
      onStartAudio();
    }

    // Trigger flower petal pouring animation on canvas
    startFlowerPour();

    // After animation pours, smoothly transition to reveal site
    setTimeout(() => {
      onOpen();
    }, 1200);
  };

  const startFlowerPour = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);

    const colors = [
      '#780D24', // deep burgundy rose
      '#9E1432', // vibrant red rose
      '#B33951', // crimson petal
      '#F4ACB7', // blush rose
      '#FFD1DC', // delicate pink
      '#FFF4E5', // ivory white jasmine
      '#DFBE82', // champagne gold sparkle
      '#C99A54', // warm gold
    ];

    const petals: BurstPetal[] = [];
    const count = 95;

    // Origin around the envelope center
    const originX = width / 2;
    const originY = height / 2;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 3;
      petals.push({
        x: originX + (Math.random() - 0.5) * 80,
        y: originY + (Math.random() - 0.5) * 50,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4, // upward boost
        size: Math.random() * 10 + 8,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: 1,
        decay: Math.random() * 0.003 + 0.002,
        swayFreq: Math.random() * 0.05 + 0.02,
        swayAmp: Math.random() * 2 + 1,
      });
    }

    // Additional rain from top of screen for full pour effect
    for (let i = 0; i < 40; i++) {
      petals.push({
        x: Math.random() * width,
        y: -20 - Math.random() * 80,
        vx: (Math.random() - 0.5) * 2,
        vy: Math.random() * 3 + 2,
        size: Math.random() * 11 + 7,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: 1,
        decay: Math.random() * 0.002 + 0.001,
        swayFreq: Math.random() * 0.04 + 0.02,
        swayAmp: Math.random() * 2.5 + 1,
      });
    }

    let startTime = Date.now();

    const drawPetalShape = (p: BurstPetal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = Math.max(p.opacity, 0);
      ctx.fillStyle = p.color;

      // Realistic curved rose petal geometry
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(p.size * 0.6, -p.size * 0.5, p.size * 1.1, 0, 0, p.size * 1.5);
      ctx.bezierCurveTo(-p.size * 1.1, 0, -p.size * 0.6, -p.size * 0.5, 0, 0);
      ctx.fill();

      // Delicate gold vein line
      if (p.color === '#DFBE82' || p.color === '#780D24') {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, p.size * 1.2);
        ctx.stroke();
      }

      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const elapsed = Date.now() - startTime;

      petals.forEach((p) => {
        p.vy += 0.16;
        p.vx *= 0.98;
        p.vy *= 0.98;

        p.x += p.vx + Math.sin(p.y * p.swayFreq) * p.swayAmp;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        if (elapsed > 500) {
          p.opacity -= p.decay;
        }

        drawPetalShape(p);
      });

      if (elapsed < 1800) {
        animFrameRef.current = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    render();
  };

  useEffect(() => {
    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  if (isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gradient-to-b from-[#2B050D] via-[#4B0918] to-[#1F0309] overflow-hidden"
      >
        {/* Flower Pouring Canvas */}
        <canvas
          ref={canvasRef}
          className="fixed inset-0 pointer-events-none z-30 w-full h-full"
        />

        {/* Subtle background golden dust / glow */}
        <div className="absolute w-[500px] h-[500px] bg-[#C99A54]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-md w-full flex flex-col items-center z-20">
          {/* Header Bismillah text */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-6"
          >
            <p className="font-arabic text-2xl sm:text-3xl text-[#DFBE82] drop-shadow-md">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <p className="text-xs uppercase tracking-[0.25em] text-[#DFBE82]/80 mt-1.5 font-medium">
              Royal Wedding Invitation
            </p>
          </motion.div>

          {/* Interactive Luxury Envelope */}
          <motion.div
            onClick={handleOpen}
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.6 }}
            className="w-full relative cursor-pointer group"
          >
            {/* Envelope Outer Body */}
            <div className="relative w-full aspect-[4/3] rounded-3xl bg-gradient-to-b from-[#FFF4E5] to-[#FCECD7] border-2 border-[#C99A54] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7),0_0_30px_rgba(201,154,84,0.3)] overflow-hidden flex flex-col justify-between p-6 sm:p-8">
              
              {/* Envelope Flap Fold Lines */}
              <div className="absolute inset-0 pointer-events-none opacity-25">
                <svg className="w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none">
                  <polygon points="0,0 200,160 400,0" fill="#E8D5BC" stroke="#C99A54" strokeWidth="1" />
                  <polygon points="0,0 200,160 0,300" fill="#F0DFC7" opacity="0.4" />
                  <polygon points="400,0 200,160 400,300" fill="#F0DFC7" opacity="0.4" />
                  <polygon points="0,300 200,160 400,300" fill="#FBF1E2" stroke="#C99A54" strokeWidth="0.8" />
                </svg>
              </div>

              {/* Envelope Corner Gold Ornaments */}
              <div className="absolute top-3 left-3 text-[#C99A54] text-xs">✦</div>
              <div className="absolute top-3 right-3 text-[#C99A54] text-xs">✦</div>
              <div className="absolute bottom-3 left-3 text-[#C99A54] text-xs">✦</div>
              <div className="absolute bottom-3 right-3 text-[#C99A54] text-xs">✦</div>

              {/* Top Text on Mail */}
              <div className="relative z-10 text-center pt-2">
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#780D24]/75">
                  Special Delivery
                </span>
                <p className="font-heading italic text-xs sm:text-sm text-[#780D24] mt-1">
                  You are cordially invited to celebrate the union of
                </p>
              </div>

              {/* Central Couple Name on Mail */}
              <div className="relative z-10 text-center my-auto py-2">
                <h2 className="font-title text-xl sm:text-2xl font-bold text-[#780D24] tracking-wide">
                  {WEDDING_DATA.couple.bride.name}
                </h2>
                <span className="font-script text-2xl text-[#C99A54] inline-block my-0.5">&</span>
                <h2 className="font-title text-xl sm:text-2xl font-bold text-[#780D24] tracking-wide">
                  {WEDDING_DATA.couple.groom.name}
                </h2>
              </div>

              {/* Wax Seal in Center */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <motion.div
                  animate={
                    isOpening
                      ? { scale: [1, 1.4, 0], opacity: [1, 1, 0], rotate: [0, 20, 45] }
                      : { scale: [1, 1.06, 1] }
                  }
                  transition={isOpening ? { duration: 0.6 } : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#9E1432] via-[#780D24] to-[#4B0918] border-2 border-[#DFBE82] shadow-[0_8px_20px_rgba(120,13,36,0.6),inset_0_2px_4px_rgba(255,255,255,0.4)] flex flex-col items-center justify-center text-center text-[#DFBE82] cursor-pointer"
                >
                  <Heart className="w-5 h-5 sm:w-6 sm:h-6 fill-[#DFBE82]/40" />
                  <span className="text-[8px] sm:text-[9px] uppercase tracking-wider font-bold mt-0.5 text-white">
                    {isOpening ? 'Opening...' : 'Open'}
                  </span>
                </motion.div>
              </div>

              {/* Bottom Instructions */}
              <div className="relative z-10 text-center pb-1">
                <p className="text-[11px] sm:text-xs font-semibold text-[#780D24]/80 flex items-center justify-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C99A54]" />
                  <span>Tap to open invitation</span>
                  <Sparkles className="w-3.5 h-3.5 text-[#C99A54]" />
                </p>
              </div>
            </div>
          </motion.div>

          {/* Quick Open Action Button */}
          <motion.button
            onClick={handleOpen}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-[#C99A54]/50 text-[#DFBE82] text-xs sm:text-sm font-medium tracking-wide transition-colors cursor-pointer"
          >
            <Mail className="w-4 h-4 text-[#DFBE82]" />
            <span>Open Wedding Invitation</span>
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
