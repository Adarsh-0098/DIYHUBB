
'use client';
import { useEffect, useMemo } from 'react';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { useRouter } from 'next/navigation';
import { collection, query, where } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BarChart, LayoutGrid, List, Loader2, Package, MessageSquare } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, CartesianGrid, XAxis, YAxis, BarChart as RechartsBarChart } from 'recharts';
import { Project } from '@/lib/projects';
import Image from 'next/image';
import { MarketplaceItem } from '@/lib/marketplace-items';

type ForumPost = {
  id: string;
  title: string;
  content: string;
  likes: number;
  createdAt: any;
};

const DashboardPage = () => {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  const userProjectsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'user-projects'), where('authorId', '==', user.uid));
  }, [firestore, user]);

  const userPostsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'forum-posts'), where('authorId', '==', user.uid));
  }, [firestore, user]);

  const userListingsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'listings'), where('sellerId', '==', user.uid));
  }, [firestore, user]);

  const { data: projects, isLoading: projectsLoading } = useCollection<Project>(userProjectsQuery);
  const { data: posts, isLoading: postsLoading } = useCollection<ForumPost>(userPostsQuery);
  const { data: listings, isLoading: listingsLoading } = useCollection<MarketplaceItem>(userListingsQuery);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const chartData = useMemo(() => {
    return [
      { name: 'Gallery Projects', value: projects?.length || 0, fill: 'var(--color-projects)' },
      { name: 'Forum Posts', value: posts?.length || 0, fill: 'var(--color-posts)' },
      { name: 'Marketplace Listings', value: listings?.length || 0, fill: 'var(--color-listings)' },
    ];
  }, [projects, posts, listings]);

  const chartConfig = {
    projects: { label: 'Projects', color: 'hsl(var(--chart-1))' },
    posts: { label: 'Posts', color: 'hsl(var(--chart-2))' },
    listings: { label: 'Listings', color: 'hsl(var(--chart-3))' },
  };

  const totalLikes = useMemo(() => posts?.reduce((acc, post) => acc + (post.likes || 0), 0) || 0, [posts]);

  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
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
            <p className="mt-1 text-lg text-muted-foreground">This is your personal dashboard.</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Shared Projects</CardTitle>
                  <LayoutGrid className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">{projects?.length || 0}</div>
              </CardContent>
          </Card>
           <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Forum Posts</CardTitle>
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">{posts?.length || 0}</div>
                  <p className="text-xs text-muted-foreground">{totalLikes} total likes</p>
              </CardContent>
          </Card>
           <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Listings</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">{listings?.length || 0}</div>
              </CardContent>
          </Card>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="mb-8 grid w-full grid-cols-4">
          <TabsTrigger value="overview"><BarChart className="mr-2" />Overview</TabsTrigger>
          <TabsTrigger value="projects"><LayoutGrid className="mr-2" />My Projects</TabsTrigger>
          <TabsTrigger value="posts"><List className="mr-2" />My Posts</TabsTrigger>
          <TabsTrigger value="listings"><Package className="mr-2" />My Listings</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview">
          <Card>
            <CardHeader>
              <CardTitle>Contribution Overview</CardTitle>
              <CardDescription>A summary of your activity across the platform.</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                <RechartsBarChart accessibilityLayer data={chartData}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="value" radius={4} />
                </RechartsBarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="projects">
            <Card>
                <CardHeader><CardTitle>My Shared Projects</CardTitle></CardHeader>
                <CardContent>
                    {projectsLoading ? <Loader2 className="mx-auto h-8 w-8 animate-spin" /> :
                     projects && projects.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {projects.map(p => (
                                <Card key={p.id}>
                                    <Image src={p.imageUrl} alt={p.title} width={300} height={200} className="rounded-t-lg object-cover aspect-video" />
                                    <CardHeader><CardTitle className="text-base">{p.title}</CardTitle></CardHeader>
                                </Card>
                            ))}
                        </div>
                     ) : <p className="text-muted-foreground text-center">You haven't shared any projects yet.</p>
                    }
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="posts">
             <Card>
                <CardHeader><CardTitle>My Forum Posts</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                    {postsLoading ? <Loader2 className="mx-auto h-8 w-8 animate-spin" /> :
                     posts && posts.length > 0 ? (
                        posts.map(p => (
                            <Card key={p.id} className="p-4">
                                <p className="font-semibold">{p.title}</p>
                                <p className="text-sm text-muted-foreground line-clamp-2">{p.content}</p>
                                <div className="text-xs text-muted-foreground mt-2">{p.likes || 0} Likes · {p.createdAt?.toDate ? p.createdAt.toDate().toLocaleDateString() : ''}</div>
                            </Card>
                        ))
                     ) : <p className="text-muted-foreground text-center">You haven't posted in the forum yet.</p>
                    }
                </CardContent>
            </Card>
        </TabsContent>
        
        <TabsContent value="listings">
             <Card>
                <CardHeader><CardTitle>My Marketplace Listings</CardTitle></CardHeader>
                <CardContent>
                     {listingsLoading ? <Loader2 className="mx-auto h-8 w-8 animate-spin" /> :
                     listings && listings.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {listings.map(l => (
                                <Card key={l.id}>
                                    <Image src={l.imageUrl} alt={l.name} width={300} height={300} className="rounded-t-lg object-cover aspect-square" />
                                    <CardHeader>
                                        <CardTitle className="text-base">{l.name}</CardTitle>
                                        <p className="font-bold text-primary">₹{l.price}</p>
                                    </CardHeader>
                                </Card>
                            ))}
                        </div>
                     ) : <p className="text-muted-foreground text-center">You don't have any active listings.</p>
                    }
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DashboardPage;
