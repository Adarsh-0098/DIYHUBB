
'use client';
import type { ReactNode } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import ThreeCanvas from '@/components/landing/ThreeCanvas';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin" />
      </div>
    );
  }


  return (
    <>
      <ThreeCanvas />
      <div className="relative z-10 flex min-h-screen w-full bg-transparent">
        <Sidebar />
        <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14 w-full">
          <Header />
          <main className="flex-grow p-4 md:p-6 pt-16 md:pt-4">
            {children}
          </main>
        </div>
      </div>
    </>
  );
}
