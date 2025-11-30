import { useMemo } from 'react';
import { motion } from 'framer-motion';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  animationDelay: string;
  animationDuration: string;
}

export function StarField() {
  const stars = useMemo<Star[]>(() => {
    return Array.from({ length: 120 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.3,
      opacity: Math.random() * 0.7 + 0.3,
      animationDelay: `${Math.random() * 8}s`,
      animationDuration: `${Math.random() * 4 + 4}s`,
    }));
  }, []);

  return (
    <div 
      className="fixed inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: -1 }}
    >
      {/* Smooth deep space gradient background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 20% 20%, hsl(280 70% 12% / 0.4) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 80%, hsl(265 85% 15% / 0.35) 0%, transparent 60%),
            radial-gradient(ellipse at 50% 50%, hsl(200 60% 8% / 0.25) 0%, transparent 70%),
            linear-gradient(180deg, hsl(240 15% 2%) 0%, hsl(250 20% 4%) 50%, hsl(240 15% 2%) 100%)
          `,
        }}
      />

      {/* Animated nebulae with smooth continuous motion */}
      <motion.div 
        className="absolute w-96 h-96 rounded-full blur-3xl"
        style={{
          left: '15%',
          top: '20%',
          background: 'radial-gradient(ellipse, hsl(265 85% 50%) 0%, transparent 70%)',
        }}
        animate={{
          opacity: [0.15, 0.25, 0.15],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute w-80 h-80 rounded-full blur-3xl"
        style={{
          right: '10%',
          top: '60%',
          background: 'radial-gradient(ellipse, hsl(280 70% 45%) 0%, transparent 70%)',
        }}
        animate={{
          opacity: [0.12, 0.22, 0.12],
          scale: [1, 1.08, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div 
        className="absolute w-64 h-64 rounded-full blur-3xl"
        style={{
          left: '60%',
          top: '30%',
          background: 'radial-gradient(ellipse, hsl(200 80% 40%) 0%, transparent 70%)',
        }}
        animate={{
          opacity: [0.08, 0.18, 0.08],
          scale: [1, 1.06, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Stars with smooth twinkling */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            boxShadow: `0 0 ${star.size * 3}px ${star.size * 0.5}px hsl(265 85% 60% / ${star.opacity * 0.4})`,
          }}
          animate={{ opacity: [star.opacity * 0.6, star.opacity, star.opacity * 0.6] }}
          transition={{
            duration: parseFloat(star.animationDuration),
            delay: parseFloat(star.animationDelay),
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Smooth shooting stars */}
      {[0, 8, 16].map((startDelay) => (
        <motion.div
          key={`shooting-${startDelay}`}
          className="absolute"
          style={{
            left: '-10%',
            top: `${15 + startDelay}%`,
            width: '100px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent 0%, hsl(265 85% 60%) 40%, hsl(280 100% 70%) 100%, transparent 100%)',
            borderRadius: '2px',
            boxShadow: '0 0 20px 4px hsl(265 85% 60% / 0.6)',
            filter: 'blur(1px)',
          }}
          animate={{
            x: [0, 150, 150],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 8,
            delay: startDelay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Distant galaxy nebulae - smooth floating */}
      <motion.div
        className="absolute w-48 h-24"
        style={{
          left: '12%',
          top: '70%',
          background: 'radial-gradient(ellipse, hsl(265 85% 50%) 0%, transparent 70%)',
          transform: 'rotate(-30deg)',
          filter: 'blur(15px)',
        }}
        animate={{
          opacity: [0.12, 0.2, 0.12],
          y: [0, 15, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-40 h-20"
        style={{
          right: '20%',
          top: '15%',
          background: 'radial-gradient(ellipse, hsl(200 80% 50%) 0%, transparent 70%)',
          transform: 'rotate(45deg)',
          filter: 'blur(12px)',
        }}
        animate={{
          opacity: [0.1, 0.18, 0.1],
          y: [0, -15, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* Floating cosmic dust particles - smooth drift */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: Math.random() * 4 + 1,
            height: Math.random() * 4 + 1,
            background: `hsl(${260 + Math.random() * 40} 80% 60% / ${Math.random() * 0.2 + 0.05})`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 16 + Math.random() * 12,
            delay: Math.random() * 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Smooth space distortion wave effect */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, transparent 0%, hsl(265 85% 60% / 0.02) 100%)',
        }}
        animate={{
          backgroundSize: ['100% 100%', '110% 110%', '100% 100%'],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <style>{`
        @keyframes soft-glow {
          0%, 100% { filter: brightness(1) blur(0px); }
          50% { filter: brightness(1.2) blur(1px); }
        }
      `}</style>
    </div>
  );
}
