import { AnnouncementBar } from '@/components/sections/AnnouncementBar';
import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { ClientMarquee } from '@/components/sections/ClientMarquee';
import { FeaturesSection } from '@/components/sections/FeaturesSection';
import { WhyAlphaZone } from '@/components/sections/WhyAlphaZone';
import { StatsSection } from '@/components/sections/StatsSection';
import { Testimonials } from '@/components/sections/Testimonials';
import { PreFooterCTA } from '@/components/sections/PreFooterCTA';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      <AnnouncementBar />
      <Navbar />
      <Hero />
      <ClientMarquee />
      <div className="bg-card text-card-foreground pb-24">
        <FeaturesSection />
        <WhyAlphaZone />
      </div>
      <StatsSection />
      <Testimonials />
      <PreFooterCTA />
      <Footer />
    </main>
  );
}
