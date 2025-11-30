import { motion } from 'framer-motion';
import { ExternalLink, Github, Folder, Star, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const projects = [
  {
    id: 1,
    title: 'Nebula Dashboard',
    description: 'A futuristic analytics dashboard with real-time data visualization and cosmic-themed UI components.',
    tags: ['React', 'TypeScript', 'D3.js', 'Tailwind'],
    image: 'linear-gradient(135deg, hsl(265 85% 30%) 0%, hsl(280 70% 20%) 100%)',
    featured: true,
  },
  {
    id: 2,
    title: 'StarStream Platform',
    description: 'Video streaming platform with adaptive quality and space-inspired user interface.',
    tags: ['Next.js', 'Node.js', 'WebRTC', 'PostgreSQL'],
    image: 'linear-gradient(135deg, hsl(200 80% 25%) 0%, hsl(220 70% 15%) 100%)',
    featured: true,
  },
  {
    id: 3,
    title: 'Cosmic Commerce',
    description: 'E-commerce solution with AI-powered recommendations and seamless checkout experience.',
    tags: ['React', 'Express', 'MongoDB', 'Stripe'],
    image: 'linear-gradient(135deg, hsl(320 60% 30%) 0%, hsl(280 50% 20%) 100%)',
    featured: true,
  },
  {
    id: 4,
    title: 'Orbital Chat',
    description: 'Real-time messaging application with end-to-end encryption and space-themed interface.',
    tags: ['Socket.io', 'React', 'Redis', 'JWT'],
    image: 'linear-gradient(135deg, hsl(180 70% 25%) 0%, hsl(200 60% 15%) 100%)',
    featured: false,
  },
  {
    id: 5,
    title: 'Galaxy Portfolio',
    description: 'Interactive portfolio template with 3D elements and stunning animations.',
    tags: ['Three.js', 'React', 'GSAP', 'WebGL'],
    image: 'linear-gradient(135deg, hsl(265 60% 35%) 0%, hsl(300 50% 20%) 100%)',
    featured: false,
  },
  {
    id: 6,
    title: 'Stellar CMS',
    description: 'Content management system with intuitive drag-and-drop interface and cosmic aesthetics.',
    tags: ['Next.js', 'Prisma', 'tRPC', 'AWS'],
    image: 'linear-gradient(135deg, hsl(220 80% 30%) 0%, hsl(250 70% 20%) 100%)',
    featured: false,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function Projects() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-10 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="font-tech text-sm text-primary tracking-widest uppercase mb-4 block">
              Portfolio
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold tracking-wide mb-6">
              Featured
              <span className="text-primary"> Projects</span>
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore a collection of digital experiences crafted with passion, 
              innovation, and cutting-edge technology.
            </p>
          </motion.div>

          {/* Featured Projects */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
          >
            {projects.filter(p => p.featured).map((project, index) => (
              <motion.div
                key={project.id}
                variants={item}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                <div className="rounded-2xl overflow-hidden glass glow-border transition-all duration-500 group-hover:glow-box-subtle">
                  {/* Project Image/Gradient */}
                  <div 
                    className="h-48 md:h-56 relative overflow-hidden"
                    style={{ background: project.image }}
                  >
                    {/* Overlay grid pattern */}
                    <div 
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: `
                          linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
                        `,
                        backgroundSize: '20px 20px',
                      }}
                    />
                    
                    {/* Floating decorative elements */}
                    <motion.div
                      className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center"
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <Star className="w-4 h-4 text-white/70" />
                    </motion.div>

                    {/* Featured badge */}
                    <Badge className="absolute top-4 left-4 bg-primary/80 text-primary-foreground border-0">
                      Featured
                    </Badge>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
                      <div className="flex gap-3">
                        <Button 
                          size="sm" 
                          className="bg-primary/90 hover:bg-primary"
                          data-testid={`button-view-project-${project.id}`}
                        >
                          <ExternalLink className="w-4 h-4 mr-1" />
                          View
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="border-white/30 text-white hover:bg-white/10"
                        >
                          <Github className="w-4 h-4 mr-1" />
                          Code
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-display text-xl font-semibold tracking-wide text-foreground">
                        {project.title}
                      </h3>
                      <Folder className="w-5 h-5 text-primary" />
                    </div>
                    <p className="font-body text-muted-foreground mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge 
                          key={tag} 
                          variant="secondary" 
                          className="font-tech text-xs bg-primary/10 text-primary border-0"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-primary/40 rounded-tl-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-primary/40 rounded-br-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Other Projects */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h2 className="font-display text-2xl font-bold tracking-wide text-center mb-8">
              More Projects
            </h2>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {projects.filter(p => !p.featured).map((project) => (
              <motion.div
                key={project.id}
                variants={item}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group"
              >
                <div className="h-full p-6 rounded-xl glass glow-border transition-all duration-300 group-hover:glow-box-subtle">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: project.image }}>
                      <Folder className="w-6 h-6 text-white/80" />
                    </div>
                    <div className="flex gap-2">
                      <motion.a
                        href="#"
                        className="w-8 h-8 rounded-lg bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </motion.a>
                      <motion.a
                        href="#"
                        className="w-8 h-8 rounded-lg bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github className="w-4 h-4" />
                      </motion.a>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-lg font-semibold tracking-wide mb-2 text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span 
                        key={tag}
                        className="font-tech text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 relative">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-12 rounded-2xl glass glow-border relative overflow-hidden"
          >
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-0 left-1/4 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10">
              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-wide mb-4">
                Have a Project in Mind?
              </h2>
              <p className="font-body text-muted-foreground mb-6 max-w-lg mx-auto">
                Let's collaborate to bring your vision to life. I'm always excited to work on new and challenging projects.
              </p>
              <Button 
                size="lg"
                className="font-body tracking-wide px-8 py-6 rounded-full bg-primary hover:bg-primary/90 glow-box-subtle"
                data-testid="button-discuss-project"
              >
                Let's Discuss
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
