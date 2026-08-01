import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function Counter({ end, suffix = "", duration = 2 }: { end: number, suffix?: string, duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let startTime: number | null = null;
      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        
        // Easing function (easeOutExpo)
        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        
        setCount(Math.floor(easeProgress * end));
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          // Keep floating decimals for ratings like 4.9
          if (end % 1 !== 0) {
            setCount(end);
          }
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  const displayCount = end % 1 !== 0 && count === end ? end.toFixed(1) : count.toLocaleString();

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-black text-white">
      {displayCount}{suffix}
    </span>
  );
}

const stats = [
  { value: 10000, suffix: "+", label: "Devices Managed", duration: 2.5 },
  { value: 99.9, suffix: "%", label: "Uptime SLA", duration: 2 },
  { value: 4.9, suffix: "/5", label: "Customer Rating", duration: 1.5 },
  { value: 500, suffix: "+", label: "Enterprise Clients", duration: 2 },
];

export function StatsSection() {
  return (
    <section className="py-20 bg-primary/5 relative overflow-hidden border-y border-border">
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-primary/10 to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/10 to-transparent pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 text-center">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="mb-2">
                <Counter end={stat.value} suffix={stat.suffix} duration={stat.duration} />
              </div>
              <p className="text-gray-400 font-semibold uppercase tracking-wider text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
