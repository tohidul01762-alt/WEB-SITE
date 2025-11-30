import { motion } from 'framer-motion';
import { User, Code2, Palette, Globe, Star, Award, Briefcase, GraduationCap } from 'lucide-react';

const skills = [
  { name: 'React', level: 95 },
  { name: 'TypeScript', level: 90 },
  { name: 'Node.js', level: 88 },
  { name: 'UI/UX Design', level: 85 },
  { name: 'Next.js', level: 87 },
  { name: 'Database', level: 82 },
];

const timeline = [
  {
    year: '2025',
    title: 'Senior Web Developer',
    description: 'Leading innovative projects and pushing boundaries',
    icon: Briefcase,
  },
  {
    year: '2024',
    title: 'Full Stack Mastery',
    description: 'Completed advanced full-stack development certification',
    icon: Award,
  },
  {
    year: '2023',
    title: 'Started Web Journey',
    description: 'Began exploring the cosmos of web development',
    icon: GraduationCap,
  },
];

const stats = [
  { value: '5+', label: 'Projects Completed' },
  { value: '5+', label: 'Happy Clients' },
  { value: '3+', label: 'Years Experience' },
  { value: '100%', label: 'Dedication' },
];

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative p-8 rounded-2xl glass glow-border">
                {/* Animated border glow */}
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background: 'linear-gradient(90deg, hsl(265 85% 60% / 0.3), hsl(280 70% 50% / 0.3), hsl(265 85% 60% / 0.3))',
                    backgroundSize: '200% 100%',
                  }}
                  animate={{
                    backgroundPosition: ['0% 0%', '100% 0%', '0% 0%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                />
                
                <div className="relative z-10 bg-card rounded-xl p-8">
                  {/* Avatar */}
                  <div className="relative w-32 h-32 mx-auto mb-6">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-accent animate-pulse-glow" />
                    <div className="absolute inset-1 rounded-full bg-card flex items-center justify-center">
                      <User className="w-16 h-16 text-primary" />
                    </div>
                    {/* Orbital dot */}
                    <motion.div
                      className="absolute w-3 h-3 rounded-full bg-primary"
                      style={{ top: '50%', left: '50%' }}
                      animate={{
                        x: [0, 60, 0, -60, 0],
                        y: [-60, 0, 60, 0, -60],
                      }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    />
                  </div>

                  {/* Name & Title */}
                  <div className="text-center mb-6">
                    <h1 
                      className="font-display text-2xl md:text-3xl font-bold tracking-wider mb-2"
                      data-testid="text-about-name"
                    >
                      MD TOHIDUL ISLAM
                    </h1>
                    <p className="font-tech text-primary tracking-widest text-sm">
                      FULL STACK WEB DEVELOPER
                    </p>
                  </div>

                  {/* Bio */}
                  <p className="font-body text-muted-foreground text-center leading-relaxed mb-6">
                    A passionate web developer exploring the digital universe, 
                    crafting immersive experiences that bridge the gap between 
                    imagination and reality.
                  </p>

                  {/* Quick stats */}
                  <div className="grid grid-cols-2 gap-4">
                    {stats.slice(0, 2).map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="text-center p-3 rounded-lg bg-primary/10"
                      >
                        <span className="font-display text-xl font-bold text-primary block">
                          {stat.value}
                        </span>
                        <span className="font-body text-xs text-muted-foreground">
                          {stat.label}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-10 h-10 border-l-2 border-t-2 border-primary/60 rounded-tl-2xl" />
                <div className="absolute bottom-0 right-0 w-10 h-10 border-r-2 border-b-2 border-primary/60 rounded-br-2xl" />
              </div>
            </motion.div>

            {/* About Text */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <div>
                <span className="font-tech text-sm text-primary tracking-widest uppercase">
                  About Me
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-wide mt-2">
                  Navigating the
                  <span className="text-primary"> Digital Cosmos</span>
                </h2>
              </div>

              <p className="font-body text-lg text-muted-foreground leading-relaxed">
                Welcome to TOHIDUL WEB HOUSE! I'm MD Tohidul Islam, I am 19 years old and a passionate 
                web developer who believes in pushing the boundaries of what's possible 
                in the digital realm.
              </p>

              <p className="font-body text-muted-foreground leading-relaxed">
                With expertise spanning frontend technologies like React and TypeScript 
                to backend solutions with Node.js, I create seamless, futuristic web 
                experiences that captivate and inspire.
              </p>

              <p className="font-body text-muted-foreground leading-relaxed">
                My mission is to transform ideas into stunning digital realities, 
                combining cutting-edge technology with creative design to deliver 
                experiences that truly stand out in the vast universe of the web.
              </p>

              {/* Feature icons */}
              <div className="flex gap-6 pt-4">
                {[
                  { icon: Code2, label: 'Clean Code' },
                  { icon: Palette, label: 'Creative Design' },
                  { icon: Globe, label: 'Global Reach' },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-body text-sm text-foreground">{item.label}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-xl glass glow-border text-center"
              >
                <motion.span 
                  className="font-display text-3xl md:text-4xl font-bold text-primary block mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
                >
                  {stat.value}
                </motion.span>
                <span className="font-body text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 md:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="font-tech text-sm text-primary tracking-widest uppercase mb-4 block">
              Expertise
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-wide">
              Skills & Technologies
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-xl glass"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-body font-medium text-foreground">{skill.name}</span>
                  <span className="font-tech text-sm text-primary">{skill.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 md:py-24 relative">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="font-tech text-sm text-primary tracking-widest uppercase mb-4 block">
              Journey
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-wide">
              My Timeline
            </h2>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-primary/30 -translate-x-1/2" />

            {timeline.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className={`relative flex items-center gap-8 mb-12 ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <div className={`p-6 rounded-xl glass glow-border inline-block ${
                      index % 2 === 0 ? 'ml-auto' : 'mr-auto'
                    }`}>
                      <span className="font-display text-xl font-bold text-primary block mb-2">
                        {item.year}
                      </span>
                      <h3 className="font-display text-lg font-semibold tracking-wide mb-2">
                        {item.title}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-card border-2 border-primary flex items-center justify-center glow-box-subtle z-10">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>

                  {/* Empty space for alignment */}
                  <div className="flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
