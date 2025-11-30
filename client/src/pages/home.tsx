import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Rocket, Sparkles, ChevronDown, Code, Palette, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TransitionLink } from '@/components/BlackHoleTransition';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -100]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);

  const features = [
    {
      icon: Code,
      title: "Futuristic Development",
      description: "Building tomorrow's web experiences with cutting-edge technologies"
    },
    {
      icon: Palette,
      title: "Cosmic Design",
      description: "Creating stunning visual experiences inspired by the universe"
    },
    {
      icon: Zap,
      title: "Stellar Performance",
      description: "Lightning-fast applications that push the boundaries"
    }
  ];

  return (
    <div ref={containerRef} className="min-h-screen">
      {/* Hero Section */}
      <motion.section 
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
        style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
      >
        {/* Floating geometric shapes */}
        <motion.div
          className="absolute top-1/4 left-10 w-32 h-32 border border-primary/20 rounded-lg"
          style={{ transform: 'rotate(45deg)' }}
          animate={{ 
            y: [0, -20, 0],
            rotate: [45, 55, 45],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-20 w-24 h-24 border border-accent/20"
          style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, 10, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-16 h-16 rounded-full border border-primary/30"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Orbital rings */}
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full border border-primary/10"
          style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute top-0 left-1/2 w-3 h-3 rounded-full bg-primary/50 -translate-x-1/2 -translate-y-1/2" />
        </motion.div>
        <motion.div
          className="absolute w-[800px] h-[800px] rounded-full border border-accent/5"
          style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
          animate={{ rotate: -360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute bottom-0 left-1/2 w-2 h-2 rounded-full bg-accent/40 -translate-x-1/2 translate-y-1/2" />
        </motion.div>

        {/* Main content */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center relative z-10">
          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="font-tech text-sm text-primary tracking-widest uppercase">
              Welcome to the Future
            </span>
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider mb-6"
            data-testid="text-hero-title"
          >
            <span className="block text-foreground">TOHIDUL</span>
            <motion.span 
              className="block bg-gradient-to-r from-primary via-purple-400 to-accent bg-clip-text text-transparent"
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: '200% 200%' }}
            >
              WEB HOUSE
            </motion.span>
          </motion.h1>

          {/* Tagline with typing effect */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Crafting digital experiences that transcend the ordinary.
            <br />
            <span className="text-primary/80">Explore the cosmos of innovation.</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <TransitionLink to="/projects" className="group">
              <Button 
                size="lg" 
                className="font-body text-base tracking-wide px-8 py-6 rounded-full bg-primary hover:bg-primary/90 border border-primary glow-box-subtle group-hover:shadow-[0_0_30px_hsl(265_85%_60%_/_0.5)] transition-all duration-300"
                data-testid="button-explore"
              >
                <Rocket className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                Explore Projects
              </Button>
            </TransitionLink>
            <TransitionLink to="/contact">
              <Button 
                variant="outline" 
                size="lg"
                className="font-body text-base tracking-wide px-8 py-6 rounded-full border-primary/50 hover:border-primary hover:bg-primary/10 transition-all duration-300"
                data-testid="button-contact"
              >
                Get in Touch
              </Button>
            </TransitionLink>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            className="flex flex-col items-center gap-2 text-muted-foreground"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="font-tech text-xs tracking-widest">SCROLL</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <section className="py-24 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <span className="font-tech text-sm text-primary tracking-widest uppercase mb-4 block">
              What We Do
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-wide mb-4">
              Pushing Boundaries
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </motion.div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -8 }}
                  className="group relative"
                >
                  <div className="p-8 rounded-xl glass glow-border transition-all duration-300 group-hover:glow-box-subtle h-full">
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-lg bg-primary/20 flex items-center justify-center mb-6 group-hover:animate-pulse-glow transition-all">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    
                    {/* Content */}
                    <h3 className="font-display text-xl font-semibold tracking-wide mb-3 text-foreground">
                      {feature.title}
                    </h3>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-primary/40 rounded-tl-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-primary/40 rounded-br-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 relative">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-12 md:p-16 rounded-2xl glass glow-border relative overflow-hidden"
          >
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-display text-3xl md:text-4xl font-bold tracking-wide mb-4"
              >
                Ready to Launch?
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-body text-lg text-muted-foreground mb-8 max-w-xl mx-auto"
              >
                Let's create something extraordinary together. Your next project awaits in the stars.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <TransitionLink to="/contact">
                  <Button 
                    size="lg"
                    className="font-body text-base tracking-wide px-8 py-6 rounded-full bg-primary hover:bg-primary/90 glow-box-subtle hover:shadow-[0_0_40px_hsl(265_85%_60%_/_0.6)] transition-all duration-300"
                    data-testid="button-cta-contact"
                  >
                    Start Your Journey
                    <Rocket className="w-5 h-5 ml-2" />
                  </Button>
                </TransitionLink>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
