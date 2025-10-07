import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/landing/SmoothScroll';
import ThreeCanvas from '@/components/landing/ThreeCanvas';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'ReFurnishAI – AI-Powered Upcycling Platform',
  description: 'AI-Powered Upcycling Platform for Sustainable Furniture Transformation',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Poppins:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased bg-background">
        <FirebaseClientProvider>
          <ThreeCanvas />
          <div className="relative z-10">
            <SmoothScroll>
              <Header />
              <main>{children}</main>
              <Footer />
            </SmoothScroll>
          </div>
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
