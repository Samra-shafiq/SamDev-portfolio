import { motion } from "motion/react";
import { HERO_CONTENT } from "@/src/constants";
import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal, Code2, Cpu, Sparkles, Download } from "lucide-react";

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        {/* Animated Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.05, 0.15, 0.05],
            x: [0, -80, 0],
            y: [0, 100, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-accent/20 rounded-full blur-[150px]"
        />
      </div>

      {/* Floating Tech Elements */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-[20%] right-[15%] p-4 bg-secondary/30 backdrop-blur-md border border-primary/20 rounded-2xl hidden lg:block"
        >
          <Terminal className="w-8 h-8 text-primary" />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute bottom-[25%] left-[10%] p-4 bg-secondary/30 backdrop-blur-md border border-accent/20 rounded-2xl hidden lg:block"
        >
          <Code2 className="w-8 h-8 text-accent" />
        </motion.div>
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-[15%] left-[20%] p-3 bg-secondary/20 backdrop-blur-sm border border-white/10 rounded-xl hidden lg:block"
        >
          <Cpu className="w-6 h-6 text-muted-foreground" />
        </motion.div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex-1 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-8"
            >
              <Sparkles className="w-4 h-4" />
              Available for new projects
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter mb-8 leading-[0.85]">
              {HERO_CONTENT.name}
              <span className="text-primary">.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
              {HERO_CONTENT.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <Button asChild size="lg" className="rounded-full px-10 h-14 text-base font-bold group w-full sm:w-auto bg-gradient-to-r from-primary to-accent hover:shadow-xl hover:shadow-primary/30 transition-all">
                <a href={HERO_CONTENT.ctaHref}>
                  {HERO_CONTENT.cta}
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Button 
                  variant="secondary" 
                  size="lg" 
                  className="rounded-full px-8 h-14 text-base font-bold group"
                  onClick={() => {
                    // Navigate to resume and trigger print
                    window.location.hash = "resume-download";
                    onOpenResume();
                  }}
                >
                  <Download className="mr-2 h-5 w-5 transition-transform group-hover:translate-y-1" />
                  Resume
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Right Image - Balanced & Elegant */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="relative flex-shrink-0"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px]">
              {/* Decorative Elements */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-[3rem] blur-2xl opacity-50" />
              
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-8 border border-primary/10 rounded-full border-dashed"
              />
              
              {/* Image Container */}
              <div className="relative w-full h-full rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl group">
                <img
                  src={HERO_CONTENT.image}
                  alt={HERO_CONTENT.name}
                  className="object-cover w-full h-full transition-all duration-1000 scale-105 group-hover:scale-100"
                  onError={(e) => {
                    // Fallback to placeholder if local image not found
                    (e.target as HTMLImageElement).src = "https://picsum.photos/seed/samra-pro/800/800";
                  }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
              </div>
              
              {/* Floating Tech Stack Badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 p-5 bg-secondary/80 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/20 rounded-xl">
                    <Code2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Expertise</div>
                    <div className="text-base font-bold">Full Stack Dev</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-muted-foreground rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
