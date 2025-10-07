'use client';
import ThreeCanvas from '@/components/landing/ThreeCanvas';
import HeroSection from '@/components/landing/HeroSection';
import AboutSection from '@/components/landing/AboutSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import DemoSection from '@/components/landing/DemoSection';
import CommunitySection from '@/components/landing/CommunitySection';

export default function Home() {
  return (
    <div className="relative">
      <ThreeCanvas />
      <div className="relative z-10">
        <HeroSection />
        <div className="bg-background/90 backdrop-blur-sm">
          <AboutSection />
          <FeaturesSection />
          <DemoSection />
          <CommunitySection />
        </div>
      </div>
    </div>
  );
}
