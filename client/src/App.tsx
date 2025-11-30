import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { TransitionProvider } from "@/components/BlackHoleTransition";
import { StarField } from "@/components/StarField";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "wouter";
import Home from "@/pages/home";
import About from "@/pages/about";
import Projects from "@/pages/projects";
import Contact from "@/pages/contact";
import NotFound from "@/pages/not-found";

function AnimatedRoutes() {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      >
        <Switch location={location}>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/projects" component={Projects} />
          <Route path="/contact" component={Contact} />
          <Route component={NotFound} />
        </Switch>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <TransitionProvider>
          <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden">
            {/* Star field background */}
            <StarField />
            
            {/* Navigation */}
            <Navigation />
            
            {/* Main content */}
            <main className="flex-1 relative z-10">
              <AnimatedRoutes />
            </main>
            
            {/* Footer */}
            <Footer />
          </div>
          <Toaster />
        </TransitionProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
