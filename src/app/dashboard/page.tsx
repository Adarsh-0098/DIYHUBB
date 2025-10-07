'use client';
import { useState, useEffect, useMemo, useRef } from 'react';
import { useUser, useFirestore, useMemoFirebase, useCollection } from '@/firebase';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LayoutGrid, MessageSquare, Package, Sparkles, User, ShoppingBag } from 'lucide-react';
import { collection } from 'firebase/firestore';

// Import components from their original pages
import UploadPageContent from '../upload/page';
import GalleryPageContent from '../gallery/page';
import ForumPageContent from '../forum/page';
import MarketplacePageContent from '../marketplace/page';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

type UserProject = {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  imageUrl: string;
  imageHint: string;
  createdAt: any;
};

type UserListing = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  createdAt: any;
};

const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
};

const MyProjectsTab = ({ userId }: { userId: string }) => {
  const firestore = useFirestore();
  const query = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'user-projects');
  }, [firestore, userId]);
  
  const { data: projects, isLoading } = useCollection<UserProject>(query);
  
  const userProjects = useMemo(() => {
      return projects?.filter((p: any) => p.authorId === userId) || [];
  }, [projects, userId]);

  if (isLoading) return <div className="text-center py-8"><Loader2 className="h-8 w-8 animate-spin mx-auto" /></div>;
  if (userProjects.length === 0) return <p className="text-center text-muted-foreground py-8">You haven't shared any projects yet.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {userProjects.map(project => (
        <Card key={project.id}>
          <div className="aspect-video relative">
            <Image src={project.imageUrl} alt={project.title} fill className="object-cover rounded-t-lg" />
          </div>
          <CardHeader>
            <CardTitle>{project.title}</CardTitle>
            <CardDescription><Badge>{project.difficulty}</Badge></CardDescription>
          </CardHeader>
          <CardFooter>
            <Button variant="outline" className="w-full">View Project</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};

const MyListingsTab = ({ userId }: { userId: string }) => {
  const firestore = useFirestore();
  const query = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'listings');
  }, [firestore, userId]);
  const { data: listings, isLoading } = useCollection<UserListing>(query);

  const userListings = useMemo(() => {
      return listings?.filter((l: any) => l.sellerId === userId) || [];
  }, [listings, userId]);

  if (isLoading) return <div className="text-center py-8"><Loader2 className="h-8 w-8 animate-spin mx-auto" /></div>;
  if (userListings.length === 0) return <p className="text-center text-muted-foreground py-8">You have no active listings.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {userListings.map(listing => (
        <Card key={listing.id}>
           <div className="aspect-square relative">
            <Image src={listing.imageUrl} alt={listing.name} fill className="object-cover rounded-t-lg" />
          </div>
          <CardContent className="p-4">
            <h3 className="font-semibold truncate">{listing.name}</h3>
            <p className="text-lg font-bold">{formatPrice(listing.price)}</p>
          </CardContent>
           <CardFooter>
            <Button variant="outline" className="w-full">Manage Listing</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};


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
        <ScrollArea className="w-full whitespace-nowrap">
          <TabsList className="inline-flex w-max">
            <TabsTrigger value="upload"><Sparkles className="mr-2" />AI Ideas</TabsTrigger>
            <TabsTrigger value="my-projects"><User className="mr-2" />My Projects</TabsTrigger>
            <TabsTrigger value="my-listings"><ShoppingBag className="mr-2" />My Listings</TabsTrigger>
            <TabsTrigger value="gallery"><LayoutGrid className="mr-2" />Community Gallery</TabsTrigger>
            <TabsTrigger value="forum"><MessageSquare className="mr-2" />Community Forum</TabsTrigger>
            <TabsTrigger value="marketplace"><Package className="mr-2" />Marketplace</TabsTrigger>
          </TabsList>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
        <TabsContent value="upload" className="mt-8">
          <UploadPageContent />
        </TabsContent>
         <TabsContent value="my-projects" className="mt-8">
           <MyProjectsTab userId={user.uid} />
        </TabsContent>
        <TabsContent value="my-listings" className="mt-8">
           <MyListingsTab userId={user.uid} />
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
