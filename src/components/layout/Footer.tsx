import Link from 'next/link';
import { Button } from '../ui/button';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { Logo } from '@/lib/icons';

const Footer = () => {
  return (
    <footer className="bg-background/90 backdrop-blur-sm py-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Logo className="h-8 w-8 text-primary" />
              <span className="font-headline text-2xl font-bold text-primary">ReFurnishAI</span>
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              AI-Powered Upcycling Platform for Sustainable Furniture Transformation.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="font-headline text-lg font-semibold text-foreground">Navigate</h3>
              <ul className="mt-2 space-y-2">
                <li>
                  <Link href="#about" className="text-sm text-muted-foreground hover:text-primary">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#features" className="text-sm text-muted-foreground hover:text-primary">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/upload" className="text-sm text-muted-foreground hover:text-primary">
                    Get Started
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-headline text-lg font-semibold text-foreground">Legal</h3>
              <ul className="mt-2 space-y-2">
                <li>
                  <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="font-headline text-lg font-semibold text-foreground">Follow Us</h3>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Twitter">
                  <Twitter className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} ReFurnishAI. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
