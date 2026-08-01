import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Monitor, Smartphone, ShieldCheck, Database, Terminal, Headphones, Link2 } from "lucide-react";

const tabs = [
  { id: "endpoint", label: "Endpoint Management", icon: Monitor, image: "/feature-endpoint.png", description: "Complete visibility and control over every Windows, Mac, and Linux device on your network. Deploy software, run scripts, and manage configurations seamlessly." },
  { id: "mdm", label: "Mobile Device Management", icon: Smartphone, image: "/hero-dashboard.png", description: "Secure and manage iOS and Android devices across your organization. Enforce policies, wipe lost devices, and distribute enterprise applications." },
  { id: "patch", label: "Patch Management", icon: ShieldCheck, image: "/feature-patch.png", description: "Automate OS and third-party application patching. Identify vulnerabilities and deploy updates with precision without disrupting user productivity." },
  { id: "backup", label: "Backup", icon: Database, image: "/hero-dashboard.png", description: "Cloud-first backup solutions to protect critical business data. Fast recovery times, granular restoration, and immutable storage options." },
  { id: "remote", label: "Remote Control", icon: Terminal, image: "/feature-endpoint.png", description: "One-click secure remote access to any managed device. Troubleshoot issues instantly without requiring end-user interaction." },
  { id: "service", label: "Service Desk", icon: Headphones, image: "/hero-dashboard.png", description: "Integrated ticketing system that links directly to affected assets. Streamline IT workflows and resolve issues faster." },
  { id: "integrations", label: "Integrations", icon: Link2, image: "/feature-patch.png", description: "Connect Alpha Zone with your existing IT stack. Native integrations with top PSA, documentation, and security tools." },
];

export function FeaturesSection() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const activeData = tabs.find(t => t.id === activeTab)!;

  return (
    <section className="py-24 px-6 max-w-[1400px] mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
          Alpha Zone Unified IT Operations Platform
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto font-medium">
          Everything you need to run IT efficiently, securely, and seamlessly from a single pane of glass.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                isActive 
                  ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(57,211,83,0.3)]" 
                  : "bg-muted/50 text-gray-300 hover:bg-muted hover:text-white border border-border"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center bg-card rounded-2xl border border-border p-8 md:p-12 shadow-2xl">
        <div className="order-2 lg:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <activeData.icon className="w-8 h-8 text-primary" />
                {activeData.label}
              </h3>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                {activeData.description}
              </p>
              <button className="text-primary font-bold hover:text-white transition-colors flex items-center gap-2">
                Explore {activeData.label} <Monitor className="w-4 h-4" />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="order-1 lg:order-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="rounded-xl overflow-hidden border border-border shadow-2xl aspect-video bg-muted relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-background/40 to-transparent z-10" />
              <img 
                src={activeData.image} 
                alt={activeData.label} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80";
                  target.style.filter = "grayscale(1) invert(0.8) sepia(1) hue-rotate(180deg) saturate(3)";
                }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
