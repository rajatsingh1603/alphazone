import { Quote } from "lucide-react";
import { SiCisco, SiIntel, SiVmware } from "react-icons/si";

const testimonials = [
  {
    quote: "Alpha Zone transformed how we manage our global infrastructure. We consolidated four different tools into one platform and reduced our resolution time by 60%.",
    name: "Sarah Jenkins",
    title: "VP of IT Operations",
    company: "GlobalNet Systems",
    logo: SiCisco,
    stat: "60% Faster Resolution",
  },
  {
    quote: "The patching reliability is incredible. Before Alpha Zone, patch Tuesday was a nightmare. Now, it's completely automated and we maintain 99% compliance.",
    name: "Michael Chen",
    title: "Chief Information Security Officer",
    company: "FinSecure Tech",
    logo: SiIntel,
    stat: "99% Patch Compliance",
  },
  {
    quote: "The interface is so intuitive that our level 1 helpdesk technicians are performing tasks that used to require level 3 engineering support. It's a game changer.",
    name: "David Ross",
    title: "Director of IT Support",
    company: "Nexus Healthcare",
    logo: SiVmware,
    stat: "Tier 1 Resolution Up 45%",
  }
];

export function Testimonials() {
  return (
    <section className="py-32 px-6 max-w-[1400px] mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
          Don't just take our word for it
        </h2>
        <p className="text-xl text-gray-400 font-medium">
          See why IT professionals are switching to Alpha Zone.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-card border border-border p-8 rounded-2xl flex flex-col hover:border-primary/30 transition-colors">
            <div className="flex justify-between items-start mb-8">
              <t.logo className="w-12 h-12 text-gray-500" />
              <Quote className="w-8 h-8 text-primary/20" />
            </div>
            
            <h4 className="text-xl font-bold text-primary mb-6">
              {t.stat}
            </h4>
            
            <p className="text-gray-300 text-lg leading-relaxed flex-1 mb-8 italic">
              "{t.quote}"
            </p>
            
            <div className="border-t border-border pt-6 mt-auto">
              <p className="font-bold text-white">{t.name}</p>
              <p className="text-sm text-gray-400">{t.title}</p>
              <p className="text-sm text-gray-400">{t.company}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
