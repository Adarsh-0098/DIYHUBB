'use client';
import { useState, useEffect, useMemo, useRef } from 'react';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LayoutGrid, MessageSquare, Package, Sparkles } from 'lucide-react';

// Import components from their original pages
import UploadPageContent from '../upload/page';
import GalleryPageContent from '../gallery/page';
import ForumPageContent from '../forum/page';
import MarketplacePageContent from '../marketplace/page';


const DashboardPage = () => {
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
    <div className="container mx-auto px-4 md:px-6 py-12 pt-28 md:pt-12">
      <header className="mb-12">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={user.photoURL || undefined} />
            <AvatarFallback>{user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary">
              Welcome, {user.displayName || 'Creator'}!
            </h1>
            <p className="mt-1 text-lg text-muted-foreground">This is your creative workspace.</p>
          </div>
        </div>
      </header>

      <Tabs defaultValue="upload" className="w-full">
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
          <TabsTrigger value="upload"><Sparkles className="mr-2" />AI Ideas</TabsTrigger>
          <TabsTrigger value="gallery"><LayoutGrid className="mr-2" />Gallery</TabsTrigger>
          <TabsTrigger value="forum"><MessageSquare className="mr-2" />Forum</TabsTrigger>
          <TabsTrigger value="marketplace"><Package className="mr-2" />Marketplace</TabsTrigger>
        </TabsList>
        <TabsContent value="upload" className="mt-8">
          <UploadPageContent />
        </TabsContent>
        <TabsContent value="gallery" className="mt-8">
           <GalleryPageContent />
        </TabsContent>
        <TabsContent value="forum" className="mt-8">
            <ForumPageContent />
        </TabsContent>
        <TabsContent value="marketplace" className="mt-8">
            <MarketplacePageContent />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DashboardPage;
