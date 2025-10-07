
'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/lib/icons';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { useUser } from '@/firebase';
import { getAuth, signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSignOut = async () => {
    const auth = getAuth();
    await signOut(auth);
    router.push('/');
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-background/80 backdrop-blur-sm shadow-md' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl font-bold text-primary">ReFurnishAI</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/#about"
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
          >
            About
          </Link>
          <Link
            href="/#features"
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
          >
            Features
          </Link>
          <Link
              href="/gallery"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              Gallery
            </Link>
          <Link
              href="/forum"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              Forum
            </Link>
          {user && (
            <Link
              href="/upload"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              Upload
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-2">
          {!isUserLoading && user ? (
            <Button variant="ghost" onClick={handleSignOut}>
              Log Out
            </Button>
          ) : !isUserLoading ? (
            <>
              <Button variant="ghost" asChild>
                <Link href="/login">Log In</Link>
              </Button>
              <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/signup">Sign Up</Link>
              </Button>
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
};

export default Header;

    