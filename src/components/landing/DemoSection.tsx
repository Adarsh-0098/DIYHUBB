'use client';
import { Button } from '../ui/button';
import Link from 'next/link';

const DemoSection = () => {
  return (
    <section id="demo" className="py-20 md:py-32 bg-background/90 backdrop-blur-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
              See the Magic Happen
            </h2>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground">
              Our interactive 3D preview tool lets you visualize transformations before you even pick up a paintbrush. See an old chair become a vibrant planter right before your eyes.
            </p>
            <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/upload">Try the Demo</Link>
            </Button>
          </div>
          <div className="relative aspect-square bg-primary/10 rounded-2xl flex items-center justify-center p-8">
            <div className="w-full h-full border-2 border-dashed border-primary/50 rounded-xl flex items-center justify-center">
              <p className="text-muted-foreground">
                [Interactive 3D Transformation Demo Here]
              </p>
            </div>
            <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground font-bold px-4 py-2 rounded-full text-sm transform rotate-6">
              NEW
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;
