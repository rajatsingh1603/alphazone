import { motion } from "framer-motion";
import { Link } from "wouter";

export function Hero() {
  return (
    <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-48 px-6 overflow-hidden">
      {/* Background gradients/glows */}
      <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -left-1/4 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <h1 className="text-5xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight mb-6">
            Secure IT. <br />
            <span className="text-gray-400">Simplify Work.</span>
          </h1>
          <p className="text-lg lg:text-xl text-gray-300 font-medium leading-relaxed mb-10 max-w-lg">
            One platform to manage every device, protect every endpoint, and support every business. Built for the modern enterprise.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              href="/" 
              className="bg-primary text-primary-foreground px-8 py-4 rounded-md font-bold text-lg text-center hover:bg-primary/90 transition-all hover:-translate-y-1 shadow-[0_0_20px_rgba(57,211,83,0.2)]"
            >
              Start Free Trial
            </Link>
            <Link 
              href="/" 
              className="bg-transparent border-2 border-border text-white px-8 py-4 rounded-md font-bold text-lg text-center hover:border-gray-400 hover:bg-white/5 transition-all"
            >
              Watch a Demo
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative lg:h-[600px] flex items-center justify-end"
        >
          {/* Main Dashboard Mockup */}
          <div className="relative w-full max-w-[800px] rounded-xl overflow-hidden border border-border shadow-2xl shadow-black/50 bg-card transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
            <div className="h-8 bg-muted border-b border-border flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <img 
              src="/hero-dashboard.png" 
              alt="Alpha Zone Dashboard Interface" 
              className="w-full h-auto object-cover aspect-video"
              onError={(e) => {
                // Fallback if image not generated yet
                const target = e.target as HTMLImageElement;
                target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80";
                target.style.filter = "grayscale(1) invert(0.8) sepia(1) hue-rotate(180deg) saturate(3)";
              }}
            />
          </div>
          
          {/* Floating Widget Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute -bottom-10 -left-10 lg:bottom-10 lg:-left-20 w-[300px] rounded-lg border border-border shadow-xl bg-card overflow-hidden z-20"
          >
            <div className="p-4 border-b border-border bg-muted/50">
              <h3 className="font-bold text-sm text-white">Active Alerts</h3>
            </div>
            <div className="p-4 space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${i === 1 ? 'bg-destructive' : 'bg-primary'}`} />
                  <div className="flex-1">
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-border w-[60%]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
