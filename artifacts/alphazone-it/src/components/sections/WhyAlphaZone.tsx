import { Zap, Shield, Expand, LayoutDashboard } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  {
    icon: Zap,
    title: "Unmatched Speed",
    description: "Built on a lightweight architecture that deploys in seconds and executes commands instantly."
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Zero-trust principles, native MFA, and continuous monitoring to keep your network impenetrable."
  },
  {
    icon: Expand,
    title: "Limitless Scale",
    description: "Whether you manage 100 or 100,000 endpoints, Alpha Zone handles it without breaking a sweat."
  },
  {
    icon: LayoutDashboard,
    title: "Radical Simplicity",
    description: "A beautiful, intuitive interface that cuts training time and reduces technician fatigue."
  }
];

export function WhyAlphaZone() {
  return (
    <section className="py-24 px-6 max-w-[1400px] mx-auto border-t border-border">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
          Why IT Leaders Choose Alpha Zone
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {benefits.map((benefit, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-background border border-border p-8 rounded-2xl hover:border-primary/50 transition-colors group"
          >
            <div className="w-14 h-14 bg-muted rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              <benefit.icon className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
            <p className="text-gray-400 font-medium leading-relaxed">
              {benefit.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
