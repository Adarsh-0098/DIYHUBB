'use client';
import HeroSection from '@/components/landing/HeroSection';
import AboutSection from '@/components/landing/AboutSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import DemoSection from '@/components/landing/DemoSection';
import CommunitySection from '@/components/landing/CommunitySection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <div className="bg-background/90 backdrop-blur-sm">
        <AboutSection />
        <FeaturesSection />
        <DemoSection />
        <CommunitySection />
      </div>
    </>
  );
}
