
'use client';

import { useUser, useFirestore, useMemoFirebase, useCollection } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Home, Lightbulb, Users, Package } from 'lucide-react';
import OverviewChart from './overview-chart';
import DifficultyChart from './difficulty-chart';
import { useMemo } from 'react';

type UserProject = { id: string; difficulty: 'Beginner' | 'Intermediate' | 'Advanced'; };
type UserListing = { id: string; category: string; };
type ForumPost = { id: string; };


export default function DashboardPage() {
    const { user } = useUser();
    const firestore = useFirestore();

    const projectsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return collection(firestore, 'user-projects');
    }, [firestore, user]);
    const { data: projects } = useCollection<UserProject>(projectsQuery);

    const listingsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return collection(firestore, 'listings');
    }, [firestore, user]);
    const { data: listings } = useCollection<UserListing>(listingsQuery);

    const postsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return collection(firestore, 'forum-posts');
    }, [firestore, user]);
    const { data: posts } = useCollection<ForumPost>(postsQuery);

    const userProjects = useMemo(() => projects?.filter((p: any) => p.authorId === user?.uid) || [], [projects, user]);
    const userListings = useMemo(() => listings?.filter((l: any) => l.sellerId === user?.uid) || [], [listings, user]);
    const userPosts = useMemo(() => posts?.filter((p: any) => p.authorId === user?.uid) || [], [posts, user]);

  return (
    <>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">My Projects</CardTitle>
              <Lightbulb className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userProjects.length}</div>
              <p className="text-xs text-muted-foreground">Total projects shared</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">My Listings</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userListings.length}</div>
              <p className="text-xs text-muted-foreground">Items on marketplace</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Forum Posts</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userPosts.length}</div>
               <p className="text-xs text-muted-foreground">Contributions to the community</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Community Projects</CardTitle>
              <Home className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{projects?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Total projects in gallery</p>
            </CardContent>
          </Card>
    </div>
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mt-4">
        <Card className="col-span-4">
            <CardHeader>
                <CardTitle>Overview</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
                <OverviewChart />
            </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
             <CardHeader>
                <CardTitle>My Project Difficulty</CardTitle>
            </CardHeader>
            <CardContent>
                <DifficultyChart data={userProjects} />
            </CardContent>
        </Card>
    </div>
    </>
  );
}
