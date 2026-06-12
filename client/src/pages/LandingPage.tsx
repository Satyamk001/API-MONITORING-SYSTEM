import CursorDot from '@/components/animations/CursorDot';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import FeaturesSection from '@/components/marketing/FeaturesSection';
import HeroSection from '@/components/marketing/HeroSection';
import IntegrationsSection from '@/components/marketing/IntegrationsSection';
import LifecycleSection from '@/components/marketing/LifecycleSection';
import PricingSection from '@/components/marketing/PricingSection';

function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <CursorDot />
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <LifecycleSection />
        <IntegrationsSection />
        <PricingSection />
      </main>
      <Footer />
    </div>
  );
}

export default LandingPage;
