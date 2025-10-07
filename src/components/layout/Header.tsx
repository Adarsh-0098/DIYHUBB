
'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/lib/icons';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { useUser } from '@/firebase';
import { getAuth, signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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
    setIsMobileMenuOpen(false);
  };
  
  const closeMenu = () => setIsMobileMenuOpen(false);

  const NavLinks = ({ isMobile = false }: { isMobile?: boolean }) => (
    <>
      <Link href="/#about" onClick={closeMenu} className={isMobile ? 'block py-2 text-lg' : "text-sm font-medium text-foreground/80 transition-colors hover:text-primary"}>About</Link>
      <Link href="/#features" onClick={closeMenu} className={isMobile ? 'block py-2 text-lg' : "text-sm font-medium text-foreground/80 transition-colors hover:text-primary"}>Features</Link>
      <Link href="/gallery" onClick={closeMenu} className={isMobile ? 'block py-2 text-lg' : "text-sm font-medium text-foreground/80 transition-colors hover:text-primary"}>Gallery</Link>
      <Link href="/forum" onClick={closeMenu} className={isMobile ? 'block py-2 text-lg' : "text-sm font-medium text-foreground/80 transition-colors hover:text-primary"}>Forum</Link>
      <Link href="/marketplace" onClick={closeMenu} className={isMobile ? 'block py-2 text-lg' : "text-sm font-medium text-foreground/80 transition-colors hover:text-primary"}>Marketplace</Link>
      {user && <Link href="/upload" onClick={closeMenu} className={isMobile ? 'block py-2 text-lg' : "text-sm font-medium text-foreground/80 transition-colors hover:text-primary"}>Upload</Link>}
      {user && <Link href="/dashboard" onClick={closeMenu} className={isMobile ? 'block py-2 text-lg' : "text-sm font-medium text-foreground/80 transition-colors hover:text-primary"}>Dashboard</Link>}
    </>
  );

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
          <NavLinks />
        </nav>
        <div className="hidden items-center gap-2 md:flex">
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
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
               <Button variant="ghost" size="icon">
                <Menu />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[80%]">
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-center py-4 border-b">
                   <Link href="/" className="flex items-center gap-2" onClick={closeMenu}>
                    <Logo className="h-8 w-8 text-primary" />
                    <span className="font-headline text-2xl font-bold text-primary">ReFurnishAI</span>
                  </Link>
                </div>
                <nav className="flex-grow flex flex-col items-center justify-center gap-6 text-center">
                  <NavLinks isMobile={true} />
                </nav>
                 <div className="py-4 border-t">
                    {!isUserLoading && user ? (
                      <Button variant="ghost" onClick={handleSignOut} className="w-full">
                        Log Out
                      </Button>
                    ) : !isUserLoading ? (
                      <div className="flex flex-col gap-4">
                        <Button variant="ghost" asChild className="w-full">
                          <Link href="/login" onClick={closeMenu}>Log In</Link>
                        </Button>
                        <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                          <Link href="/signup" onClick={closeMenu}>Sign Up</Link>
                        </Button>
                      </div>
                    ) : null}
                  </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
