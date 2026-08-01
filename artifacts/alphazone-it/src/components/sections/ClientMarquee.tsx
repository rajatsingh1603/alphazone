import { 
  SiSony, 
  SiIntel, 
  SiCisco, 
  SiPaloaltonetworks,
  SiVmware,
  SiDell,
  SiSamsung,
  SiNvidia,
  SiSap,
  SiAtlassian
} from "react-icons/si";
import { FaMicrosoft, FaAmazon } from "react-icons/fa";

const logos = [
  { icon: SiAtlassian, name: "Atlassian" },
  { icon: SiSony, name: "Sony" },
  { icon: SiIntel, name: "Intel" },
  { icon: SiCisco, name: "Cisco" },
  { icon: FaMicrosoft, name: "Microsoft" },
  { icon: FaAmazon, name: "Amazon" },
  { icon: SiPaloaltonetworks, name: "Palo Alto" },
  { icon: SiVmware, name: "VMware" },
  { icon: SiDell, name: "Dell" },
  { icon: SiSamsung, name: "Samsung" },
  { icon: SiNvidia, name: "Nvidia" },
  { icon: SiSap, name: "SAP" },
];

export function ClientMarquee() {
  return (
    <div className="py-10 border-t border-b border-border bg-background/50 backdrop-blur-sm overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto px-6 mb-8 text-center">
        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">
          Trusted by industry leaders worldwide
        </p>
      </div>

      <div className="flex whitespace-nowrap animate-marquee">
        {/* Double the logos to create seamless loop */}
        {[...logos, ...logos, ...logos].map((logo, i) => (
          <div 
            key={i} 
            className="flex items-center justify-center min-w-[160px] mx-4 text-muted-foreground/50 hover:text-gray-300 transition-colors duration-300"
          >
            <logo.icon className="w-12 h-12" />
          </div>
        ))}
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
          width: fit-content;
        }
      `}</style>
    </div>
  );
}
