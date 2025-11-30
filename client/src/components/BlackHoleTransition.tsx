import { motion, AnimatePresence } from 'framer-motion';
import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useLocation } from 'wouter';

interface TransitionContextType {
  isTransitioning: boolean;
  startTransition: (to: string) => void;
  transitionOrigin: { x: number; y: number };
}

const TransitionContext = createContext<TransitionContextType | null>(null);

export function usePageTransition() {
  const context = useContext(TransitionContext);
  if (!context) {
    throw new Error('usePageTransition must be used within TransitionProvider');
  }
  return context;
}

interface TransitionProviderProps {
  children: React.ReactNode;
}

export function TransitionProvider({ children }: TransitionProviderProps) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionOrigin, setTransitionOrigin] = useState({ x: 50, y: 50 });
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);
  const [, setLocation] = useLocation();

  const startTransition = useCallback((to: string, event?: MouseEvent) => {
    if (isTransitioning) return;
    
    if (event) {
      const x = (event.clientX / window.innerWidth) * 100;
      const y = (event.clientY / window.innerHeight) * 100;
      setTransitionOrigin({ x, y });
    } else {
      setTransitionOrigin({ x: 50, y: 50 });
    }
    
    setIsTransitioning(true);
    setPendingNavigation(to);
  }, [isTransitioning]);

  useEffect(() => {
    if (isTransitioning && pendingNavigation) {
      const timer = setTimeout(() => {
        setLocation(pendingNavigation);
        setPendingNavigation(null);
        
        setTimeout(() => {
          setIsTransitioning(false);
        }, 600);
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [isTransitioning, pendingNavigation, setLocation]);

  return (
    <TransitionContext.Provider value={{ isTransitioning, startTransition, transitionOrigin }}>
      {children}
      <BlackHoleOverlay />
    </TransitionContext.Provider>
  );
}

function BlackHoleOverlay() {
  const { isTransitioning, transitionOrigin } = usePageTransition();

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div 
          className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Black hole center */}
          <motion.div
            className="absolute"
            style={{
              left: `${transitionOrigin.x}%`,
              top: `${transitionOrigin.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            initial={{ scale: 0 }}
            animate={{ scale: 60 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Outer glow ring */}
            <motion.div
              className="absolute w-40 h-40 rounded-full"
              style={{
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'radial-gradient(circle, transparent 30%, hsl(265 85% 60% / 0.3) 50%, hsl(280 70% 50% / 0.2) 70%, transparent 100%)',
                boxShadow: `
                  0 0 60px 20px hsl(265 85% 60% / 0.4),
                  0 0 120px 40px hsl(280 70% 50% / 0.2),
                  inset 0 0 60px 20px hsl(265 85% 30% / 0.3)
                `,
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
            
            {/* Accretion disk */}
            <motion.div
              className="absolute w-32 h-32 rounded-full"
              style={{
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                background: `conic-gradient(
                  from 0deg,
                  transparent 0deg,
                  hsl(265 85% 60% / 0.5) 60deg,
                  hsl(280 80% 55% / 0.6) 120deg,
                  hsl(200 90% 50% / 0.4) 180deg,
                  hsl(320 70% 50% / 0.5) 240deg,
                  hsl(265 85% 60% / 0.3) 300deg,
                  transparent 360deg
                )`,
                filter: 'blur(8px)',
              }}
              animate={{ rotate: -360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
            
            {/* Event horizon */}
            <motion.div
              className="absolute w-20 h-20 rounded-full"
              style={{
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'radial-gradient(circle, hsl(240 20% 2%) 0%, hsl(250 25% 5%) 50%, transparent 100%)',
                boxShadow: 'inset 0 0 30px 10px hsl(240 20% 0%)',
              }}
            />
            
            {/* Inner singularity */}
            <div
              className="absolute w-8 h-8 rounded-full"
              style={{
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'hsl(240 20% 0%)',
              }}
            />

            {/* Gravitational lensing effect - light bending */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-16 opacity-40"
                style={{
                  left: '50%',
                  top: '50%',
                  transformOrigin: 'center top',
                  background: `linear-gradient(to bottom, 
                    transparent 0%, 
                    hsl(${260 + i * 15} 80% 60% / 0.6) 30%, 
                    hsl(${260 + i * 15} 80% 60% / 0.8) 50%, 
                    hsl(${260 + i * 15} 80% 60% / 0.6) 70%, 
                    transparent 100%
                  )`,
                  filter: 'blur(2px)',
                }}
                initial={{ rotate: i * 45, scale: 0 }}
                animate={{ 
                  rotate: [i * 45, i * 45 + 360],
                  scale: [0, 1.5, 0],
                }}
                transition={{ 
                  duration: 1.5,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.div>

          {/* Particle vortex */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-1 h-1 rounded-full bg-white"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                boxShadow: '0 0 4px 2px hsl(265 85% 60% / 0.5)',
              }}
              animate={{
                x: `${transitionOrigin.x - 50}vw`,
                y: `${transitionOrigin.y - 50}vh`,
                scale: [1, 0],
                opacity: [1, 0],
              }}
              transition={{
                duration: 0.8,
                delay: i * 0.02,
                ease: [0.4, 0, 0.2, 1],
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface TransitionLinkProps {
  to: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function TransitionLink({ to, children, className, onClick }: TransitionLinkProps) {
  const { startTransition, isTransitioning } = usePageTransition();
  const [location] = useLocation();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isTransitioning || location === to) return;
    
    onClick?.();
    startTransition(to, e.nativeEvent as MouseEvent);
  };

  return (
    <a 
      href={to} 
      onClick={handleClick} 
      className={className}
      style={{ cursor: isTransitioning ? 'wait' : 'pointer' }}
    >
      {children}
    </a>
  );
}
