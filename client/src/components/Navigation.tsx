import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { Menu, X, Home, User, Briefcase, Mail, Rocket } from 'lucide-react';
import { TransitionLink } from './BlackHoleTransition';

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/about', label: 'About', icon: User },
  { path: '/projects', label: 'Projects', icon: Briefcase },
  { path: '/contact', label: 'Contact', icon: Mail },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'glass-strong' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <TransitionLink to="/" className="group flex items-center gap-3">
              <motion.div
                className="relative w-10 h-10 flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary to-accent/50 glow-box-intense animate-pulse-glow" />
                <motion.div
                  className="absolute inset-0 rounded-lg border neon-border"
                  animate={{ boxShadow: ['0 0 10px hsl(265 85% 60% / 0.3)', '0 0 30px hsl(265 85% 60% / 0.7)', '0 0 10px hsl(265 85% 60% / 0.3)'] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <Rocket className="w-5 h-5 text-primary relative z-10 glow-text" />
              </motion.div>
              <div className="flex flex-col">
                <span 
                  className="font-display text-lg md:text-xl font-bold tracking-wider text-foreground group-hover:text-primary transition-colors glow-text-subtle"
                  data-testid="text-logo"
                >
                  TOHIDUL
                </span>
                <span className="font-tech text-xs text-primary tracking-widest -mt-1 animate-pulse glow-text-subtle">
                  WEB HOUSE
                </span>
              </div>
            </TransitionLink>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = location === item.path;
                const Icon = item.icon;
                
                return (
                  <TransitionLink
                    key={item.path}
                    to={item.path}
                    className="relative group"
                  >
                    <motion.div
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-body text-sm tracking-wide transition-all duration-300 relative ${
                        isActive 
                          ? 'text-primary glow-text-subtle' 
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                      whileHover={{ y: -3, scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      data-testid={`link-nav-${item.label.toLowerCase()}`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'glow-text' : ''}`} />
                      <span>{item.label}</span>
                      
                      {/* Hover underline with glow */}
                      <motion.div
                        className="absolute bottom-0 left-1/2 h-1 bg-primary rounded-full glow-box"
                        initial={{ width: 0, x: '-50%' }}
                        animate={{ 
                          width: isActive ? '60%' : 0,
                          x: '-50%'
                        }}
                        whileHover={{ width: '70%' }}
                        transition={{ duration: 0.3 }}
                      />
                      
                      {/* Active glow background */}
                      {isActive && (
                        <motion.div
                          className="absolute inset-0 rounded-lg bg-primary/15 glow-box-intense -z-10"
                          layoutId="activeNav"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                    </motion.div>
                  </TransitionLink>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg glass"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileTap={{ scale: 0.9 }}
              data-testid="button-mobile-menu"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-5 h-5 text-foreground" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-5 h-5 text-foreground" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Glow line at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-background/80 backdrop-blur-md z-40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              className="fixed top-20 left-4 right-4 glass-strong rounded-xl z-40 md:hidden overflow-hidden"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <div className="p-4 space-y-2">
                {navItems.map((item, index) => {
                  const isActive = location === item.path;
                  const Icon = item.icon;
                  
                  return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <TransitionLink
                        to={item.path}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg font-body tracking-wide transition-all ${
                          isActive 
                            ? 'bg-primary/20 text-primary glow-box-subtle' 
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'
                        }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <Icon className="w-5 h-5" />
                        <span>{item.label}</span>
                      </TransitionLink>
                    </motion.div>
                  );
                })}
              </div>

              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-primary/40 rounded-tl-xl" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-primary/40 rounded-br-xl" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
