'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { useInView } from 'react-intersection-observer';
import { AiIcon, RecycleIcon, CreativityIcon } from '@/lib/icons';

const AboutSection = () => {
  const sectionRef = useRef(null);
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView) {
      anime({
        targets: sectionRef.current.querySelectorAll('.animate-in'),
        translateY: [50, 0],
        opacity: [0, 1],
        delay: anime.stagger(200),
        easing: 'easeOutExpo',
        duration: 1000,
      });
    }
  }, [inView]);

  return (
    <section id="about" ref={ref} className="py-20 md:py-32 bg-background/90 backdrop-blur-sm">
      <div ref={sectionRef} className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="animate-in font-headline text-4xl md:text-5xl font-bold text-primary opacity-0">
            Reinvent. Repurpose. Re-love.
          </h2>
          <p className="animate-in mt-6 text-lg md:text-xl text-muted-foreground opacity-0">
            Empowering individuals to breathe new life into their furniture through the power of AI and creativity. We believe in sustainable design that is accessible, innovative, and beautiful.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div className="animate-in flex flex-col items-center text-center opacity-0">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <AiIcon className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-headline text-2xl font-semibold">Smart Suggestions</h3>
            <p className="mt-2 text-muted-foreground">
              Our AI analyzes your furniture and provides personalized, creative upcycling ideas.
            </p>
          </div>
          <div className="animate-in flex flex-col items-center text-center opacity-0">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <RecycleIcon className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-headline text-2xl font-semibold">Sustainable Living</h3>
            <p className="mt-2 text-muted-foreground">
              Reduce waste and make a positive impact on the environment, one piece of furniture at a time.
            </p>
          </div>
          <div className="animate-in flex flex-col items-center text-center opacity-0">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CreativityIcon className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-headline text-2xl font-semibold">Unleash Creativity</h3>
            <p className="mt-2 text-muted-foreground">
              Access a vast library of DIY tutorials and connect with a community of fellow creators.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
