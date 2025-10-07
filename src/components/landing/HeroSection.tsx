'use client';
import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowDown, Upload } from 'lucide-react';

const HeroSection = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const cta1Ref = useRef(null);
  const cta2Ref = useRef(null);

  useEffect(() => {
    anime.timeline({
      easing: 'easeOutExpo',
    })
    .add({
      targets: titleRef.current,
      translateY: ['100%', 0],
      opacity: [0, 1],
      duration: 1000,
    })
    .add({
      targets: subtitleRef.current,
      translateY: ['50%', 0],
      opacity: [0, 1],
      duration: 800,
    }, '-=600')
    .add({
      targets: [cta1Ref.current, cta2Ref.current],
      translateY: ['50%', 0],
      opacity: [0, 1],
      duration: 600,
      delay: anime.stagger(100),
    }, '-=500');
  }, []);

  return (
    <section className="relative flex h-screen min-h-[700px] items-center justify-center text-center">
      <div className="relative z-10 flex flex-col items-center gap-6 p-4">
        <h1
          ref={titleRef}
          className="font-headline text-5xl font-bold tracking-tight text-white drop-shadow-2xl md:text-7xl lg:text-8xl"
          style={{ opacity: 0 }}
        >
          ReFurnishAI
        </h1>
        <p
          ref={subtitleRef}
          className="max-w-3xl text-lg text-gray-200 drop-shadow-lg md:text-xl"
          style={{ opacity: 0 }}
        >
          AI-Powered Upcycling Platform for Sustainable Furniture Transformation
        </p>
        <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
          <div ref={cta1Ref} style={{ opacity: 0 }}>
            <Button size="lg" asChild className="glow bg-accent text-accent-foreground hover:bg-accent/90 transition-transform hover:scale-105">
              <Link href="/upload">
                <Upload className="mr-2" />
                Upload Your Furniture
              </Link>
            </Button>
          </div>
          <div ref={cta2Ref} style={{ opacity: 0 }}>
            <Button size="lg" variant="outline" asChild className="border-gray-300 bg-black/20 text-white backdrop-blur-sm transition-transform hover:scale-105 hover:bg-black/30">
              <Link href="#about">
                Learn More
                <ArrowDown className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
