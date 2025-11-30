import { motion } from 'framer-motion';
import { Home, Rocket, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TransitionLink } from '@/components/BlackHoleTransition';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-16 px-4">
      <div className="max-w-2xl mx-auto text-center relative">
        {/* Animated 404 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative mb-8"
        >
          {/* Glowing rings */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-64 h-64 rounded-full border border-primary/20" />
          </motion.div>
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: -360 }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-80 h-80 rounded-full border border-accent/10" />
          </motion.div>

          {/* 404 Number */}
          <div className="relative z-10 py-12">
            <motion.h1
              className="font-display text-8xl md:text-9xl font-bold tracking-wider"
              animate={{
                textShadow: [
                  '0 0 20px hsl(265 85% 60% / 0.3)',
                  '0 0 40px hsl(265 85% 60% / 0.5)',
                  '0 0 20px hsl(265 85% 60% / 0.3)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="text-primary">4</span>
              <motion.span
                className="inline-block text-foreground"
                animate={{ rotateY: [0, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                0
              </motion.span>
              <span className="text-primary">4</span>
            </motion.h1>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-center gap-3 text-muted-foreground">
            <AlertTriangle className="w-5 h-5 text-primary" />
            <span className="font-tech text-sm tracking-widest uppercase">
              Lost in Space
            </span>
            <AlertTriangle className="w-5 h-5 text-primary" />
          </div>

          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-wide">
            This page doesn't exist in our universe
          </h2>

          <p className="font-body text-muted-foreground max-w-md mx-auto">
            The cosmic coordinates you're looking for seem to have drifted 
            into a black hole. Let's navigate you back to safety.
          </p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <TransitionLink to="/">
              <Button 
                size="lg"
                className="font-body tracking-wide px-8 py-6 rounded-full bg-primary hover:bg-primary/90 glow-box-subtle"
                data-testid="button-go-home"
              >
                <Home className="w-5 h-5 mr-2" />
                Return Home
              </Button>
            </TransitionLink>
            <TransitionLink to="/projects">
              <Button 
                variant="outline" 
                size="lg"
                className="font-body tracking-wide px-8 py-6 rounded-full border-primary/50 hover:border-primary hover:bg-primary/10"
                data-testid="button-explore-projects"
              >
                <Rocket className="w-5 h-5 mr-2" />
                Explore Projects
              </Button>
            </TransitionLink>
          </motion.div>
        </motion.div>

        {/* Floating particles */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/40"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </div>
  );
}
