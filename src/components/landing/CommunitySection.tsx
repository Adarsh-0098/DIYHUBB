'use client';
import { Button } from '../ui/button';
import Link from 'next/link';

const CommunitySection = () => {
  return (
    <section id="community" className="py-20 md:py-32 bg-transparent">
      <div className="container mx-auto px-4 md:px-6 text-center text-primary-foreground">
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
          Join a Community of Creators
        </h2>
        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-gray-200 drop-shadow-md">
          Become part of a movement dedicated to sustainable style. Share your projects, get inspired, and help us build a greener future.
        </p>
        <Button size="lg" asChild className="mt-8 glow bg-accent text-accent-foreground hover:bg-accent/90 transition-transform hover:scale-105">
          <Link href="/signup">Join Now for Free</Link>
        </Button>
      </div>
    </section>
  );
};

export default CommunitySection;
