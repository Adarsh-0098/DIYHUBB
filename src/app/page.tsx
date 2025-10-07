'use client';
import HeroSection from '@/components/landing/HeroSection';
import AboutSection from '@/components/landing/AboutSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import DemoSection from '@/components/landing/DemoSection';
import CommunitySection from '@/components/landing/CommunitySection';
import ThreeCanvas from '@/components/landing/ThreeCanvas';
import SmoothScroll from '@/components/landing/SmoothScroll';
import Header from '@/components/layout/LandingHeader';
import Footer from '@/components/layout/Footer';


export default function Home() {
  return (
    <>
      <ThreeCanvas />
      <div className="relative z-10">
        <SmoothScroll>
          <Header />
          <main>
             <HeroSection />
              <div className="bg-transparent">
                <AboutSection />
                <FeaturesSection />
                <DemoSection />
                <CommunitySection />
              </div>
          </main>
          <Footer />
        </SmoothScroll>
      </div>
    </>
  );
}
