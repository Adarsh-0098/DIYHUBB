'use client';
import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const features = [
  {
    title: 'AI-Based Furniture Analysis',
    description: 'Upload a photo and let our AI provide tailored upcycling suggestions, from style to materials.',
    imageId: 'ai-analysis',
  },
  {
    title: 'DIY Upcycling Library',
    description: 'Browse our extensive collection of step-by-step guides and tutorials for all skill levels.',
    imageId: 'diy-library',
  },
  {
    title: '3D/AR Visualization',
    description: 'Preview your upcycled furniture in your own space with our augmented reality feature.',
    imageId: 'ar-viz',
  },
  {
    title: 'Community Forum',
    description: 'Share your creations, ask for advice, and connect with other sustainable design enthusiasts.',
    imageId: 'community',
  },
  {
    title: 'Upcycled Marketplace',
    description: 'Buy and sell unique, upcycled furniture pieces from our talented community of creators.',
    imageId: 'marketplace',
  },
];

const FeaturesSection = () => {
  const sectionRef = useRef(null);
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView) {
      anime({
        targets: '.feature-card',
        translateY: [100, 0],
        opacity: [0, 1],
        delay: anime.stagger(150),
        easing: 'easeOutExpo',
        duration: 800,
      });
    }
  }, [inView]);

  return (
    <section id="features" ref={ref} className="py-20 md:py-32 bg-transparent">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
            A New Era of Furniture
          </h2>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground">
            Everything you need to transform your furniture and embrace sustainable design.
          </p>
        </div>
        <div ref={sectionRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const image = PlaceHolderImages.find(img => img.id === feature.imageId);
            return (
              <Card key={index} className="feature-card opacity-0 bg-card/80 backdrop-blur-sm overflow-hidden shadow-lg transition-transform hover:scale-105 hover:shadow-2xl">
                {image && (
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={image.imageUrl}
                      alt={feature.title}
                      width={600}
                      height={400}
                      data-ai-hint={image.imageHint}
                      className="w-full h-full object-cover transition-transform hover:scale-110"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline text-xl text-primary">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
