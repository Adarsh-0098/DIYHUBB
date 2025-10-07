'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { useCollection } from '@/firebase/firestore/use-collection';
import { useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { collection, addDoc, serverTimestamp, doc, updateDoc, increment } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { ThumbsUp, MessageSquare, Share2, PlusCircle, Loader2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import anime from 'animejs';
import { examplePosts } from '@/lib/forum-posts';
import Image from 'next/image';
import { Label } from '@/components/ui/label';

type ForumPost = {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: any;
  likes: number;
  imageUrl?: string;
  imageHint?: string;
};

type ForumComment = {
  id: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: any;
  postId: string;
};

const ForumPage = () => {
  const firestore = useFirestore();
  const { user } = useUser();
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<ForumPost | null>(null);

  const postsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'forum-posts');
  }, [firestore]);

  const { data: firestorePosts, isLoading: postsLoading } = useCollection<ForumPost>(postsQuery);

  const allPosts = useMemo(() => {
    const combined = [...examplePosts];
    if (firestorePosts) {
      const formattedFirestorePosts = firestorePosts.map(p => ({
        ...p,
        imageUrl: p.imageUrl || `https://picsum.photos/seed/${p.id}/600/400`,
      }))
      combined.push(...formattedFirestorePosts);
    }
    return combined;
  }, [firestorePosts]);

  const sortedPosts = useMemo(() => {
    return [...allPosts].sort((a, b) => {
      const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt);
      const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt);
      return dateB.getTime() - dateA.getTime();
    });
  }, [allPosts]);

  const handleLikePost = (postId: string) => {
    if (!firestore || !user || !firestorePosts?.find(p => p.id === postId)) return;
    const postRef = doc(firestore, 'forum-posts', postId);
    updateDoc(postRef, {
      likes: increment(1)
    });
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 md:px-6 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Community Forum</h1>
        <Button onClick={() => setIsCreatePostOpen(true)}>
          <PlusCircle className="mr-2 h-5 w-5" />
          Create Post
        </Button>
      </div>
      
      {postsLoading && (
         <div className="text-center py-16">
            <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
            <p className="text-muted-foreground mt-4">Loading posts...</p>
        </div>
      )}

      <div className="space-y-6">
        <AnimatePresence>
        {sortedPosts.map(post => (
          <motion.div
            key={post.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="cursor-pointer"
            onClick={() => setSelectedPost(post)}
          >
            <Card className="hover:bg-card/90 transition-colors">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>{post.authorName?.charAt(0) || 'A'}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-bold text-foreground">{post.authorName}</span>
                      <span className="text-muted-foreground">·</span>
                      <span className="text-muted-foreground">{post.createdAt ? formatDistanceToNow(post.createdAt?.toDate ? post.createdAt.toDate() : new Date(post.createdAt), { addSuffix: true }) : 'Just now'}</span>
                    </div>
                    <CardTitle className="font-headline text-xl text-primary mt-1">{post.title}</CardTitle>
                    <CardContent className="p-0 mt-3">
                      <p className="text-muted-foreground line-clamp-3">{post.content}</p>
                    </CardContent>
                  </div>
                </div>

                {post.imageUrl && (
                  <div className="mt-4 aspect-video relative rounded-lg overflow-hidden border">
                    <Image
                      src={post.imageUrl}
                      alt={post.title}
                      fill
                      className="object-cover"
                      data-ai-hint={post.imageHint}
                    />
                  </div>
                )}
                
                <CardFooter className="p-0 mt-4 flex items-center gap-4">
                  <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); handleLikePost(post.id); }}>
                    <ThumbsUp className="mr-2 h-4 w-4" /> {post.likes || 0}
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MessageSquare className="mr-2 h-4 w-4" /> Comment
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Share2 className="mr-2 h-4 w-4" /> Share
                  </Button>
                </CardFooter>
              </div>
            </Card>
          </motion.div>
        ))}
        </AnimatePresence>
      </div>

      <CreatePostDialog isOpen={isCreatePostOpen} onOpenChange={setIsCreatePostOpen} />
      {selectedPost && <PostViewDialog post={selectedPost} onOpenChange={() => setSelectedPost(null)} />}
    </div>
  );
};

export default ForumPage;


const CreatePostDialog = ({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void; }) => {
  const firestore = useFirestore();
  const { user } = useUser();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
        setTitle('');
        setContent('');
        setImageFile(null);
        setImagePreview(null);
        setIsSubmitting(false);
    }
  }, [isOpen])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const fileToDataUri = (file: File): Promise<string> => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore || !user || !title || !content) return;

    setIsSubmitting(true);
    try {
        let imageUrl = '';
        if (imageFile) {
            imageUrl = await fileToDataUri(imageFile);
        }

      await addDoc(collection(firestore, 'forum-posts'), {
        title,
        content,
        imageUrl,
        authorId: user.uid,
        authorName: user.displayName || 'Anonymous',
        createdAt: serverTimestamp(),
        likes: 0,
      });
      onOpenChange(false);
    } catch (error) {
      console.error("Error creating post:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl text-primary">Create a New Post</DialogTitle>
          <DialogDescription>Share your thoughts, questions, or ideas with the community.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <Input placeholder="Post Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <Textarea placeholder="What's on your mind?" value={content} onChange={(e) => setContent(e.target.value)} rows={6} required />
             <div>
                <Label htmlFor="image">Image (Optional)</Label>
                <Input id="image" type="file" accept="image/*" onChange={handleImageChange} />
              </div>
              {imagePreview && (
                <div className="mt-4 border rounded-md p-2 flex justify-center">
                    <Image src={imagePreview} alt="Image preview" width={200} height={200} className="rounded-md object-contain" />
                </div>
              )}
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Post
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

const PostViewDialog = ({ post, onOpenChange }: { post: ForumPost, onOpenChange: (isOpen: boolean) => void }) => {
  const firestore = useFirestore();
  const { user } = useUser();
  const [newComment, setNewComment] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const commentsRef = useRef<HTMLDivElement>(null);
  
  const commentsQuery = useMemoFirebase(() => {
    if (!firestore || examplePosts.find(p => p.id === post.id)) return null;
    return collection(firestore, `forum-posts/${post.id}/comments`);
  }, [firestore, post.id]);

  const { data: comments, isLoading: commentsLoading } = useCollection<ForumComment>(commentsQuery);

  const sortedComments = useMemo(() => {
    if (!comments) return [];
    return [...comments].sort((a, b) => a.createdAt?.toMillis() - b.createdAt?.toMillis());
  }, [comments]);
  
  useEffect(() => {
    const handleScrollLock = (isOpen: boolean) => {
      if (isOpen) {
        document.body.classList.add('no-scroll');
      } else {
        document.body.classList.remove('no-scroll');
      }
    };
    handleScrollLock(true);
    return () => handleScrollLock(false);
  }, []);

  useEffect(() => {
    if (commentsRef.current) {
        anime({
            targets: commentsRef.current.children,
            translateY: [20, 0],
            opacity: [0, 1],
            delay: anime.stagger(100, {start: 300}),
            easing: 'easeOutExpo'
        });
    }
  }, [sortedComments]);

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore || !user || !newComment.trim() || examplePosts.find(p => p.id === post.id)) return;

    setIsSubmittingComment(true);
    try {
      await addDoc(collection(firestore, `forum-posts/${post.id}/comments`), {
        content: newComment,
        authorId: user.uid,
        authorName: user.displayName || 'Anonymous',
        createdAt: serverTimestamp(),
        postId: post.id,
      });
      setNewComment('');
    } catch (error) {
      console.error("Error adding comment:", error);
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleLikePost = (postId: string) => {
    if (!firestore || !user || examplePosts.find(p => p.id === postId)) return;
    const postRef = doc(firestore, 'forum-posts', postId);
    updateDoc(postRef, {
      likes: increment(1)
    });
  };

  return (
    <Dialog open={true} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <div className="flex items-start gap-4">
            <Avatar className="h-10 w-10">
                <AvatarFallback>{post.authorName?.charAt(0) || 'A'}</AvatarFallback>
            </Avatar>
            <div>
              <DialogTitle className="font-headline text-2xl text-primary">{post.title}</DialogTitle>
              <div className="flex items-center gap-2 text-sm text-muted-foreground pt-1">
                <span>{post.authorName}</span>
                <span>·</span>
                <span>{post.createdAt ? formatDistanceToNow(post.createdAt?.toDate ? post.createdAt.toDate() : new Date(post.createdAt), { addSuffix: true }) : 'Just now'}</span>
              </div>
            </div>
          </div>
        </DialogHeader>
        <div className="max-h-[60vh] overflow-y-auto p-1 -mx-1 pr-4">
           {post.imageUrl && (
            <div className="relative aspect-video rounded-md overflow-hidden my-4 border">
                <Image
                    src={post.imageUrl}
                    alt={post.title}
                    fill
                    className="object-cover"
                    data-ai-hint={post.imageHint}
                />
            </div>
            )}
          <p className="text-foreground my-4 whitespace-pre-wrap">{post.content}</p>

          <div className="border-t pt-4">
            <h3 className="font-headline text-lg font-semibold mb-4">Comments</h3>
            {commentsLoading && <Loader2 className="mx-auto my-4 h-6 w-6 animate-spin" />}
            <div ref={commentsRef} className="space-y-4">
              {sortedComments.map(comment => (
                <div key={comment.id} className="flex items-start gap-3 opacity-0">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{comment.authorName?.charAt(0) || 'A'}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 bg-muted/50 rounded-lg p-3">
                    <div className="flex justify-between items-center">
                        <span className="font-semibold text-sm">{comment.authorName}</span>
                        <span className="text-xs text-muted-foreground">
                            {comment.createdAt ? formatDistanceToNow(comment.createdAt.toDate(), { addSuffix: true }) : 'Just now'}
                        </span>
                    </div>
                    <p className="text-sm mt-1">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {!commentsLoading && sortedComments.length === 0 && (
                <p className="text-center text-sm text-muted-foreground py-4">Be the first to comment.</p>
            )}
          </div>
        </div>
        <DialogFooter className="flex-col gap-4 items-stretch">
            <form onSubmit={handleCommentSubmit} className="flex gap-2">
                <Input 
                    placeholder="Write a comment..." 
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    disabled={isSubmittingComment}
                />
                <Button type="submit" disabled={isSubmittingComment}>
                    {isSubmittingComment ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Send'}
                </Button>
            </form>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); handleLikePost(post.id); }}>
                  <ThumbsUp className="mr-2 h-4 w-4" /> Like ({post.likes || 0})
              </Button>
              <Button variant="outline" size="sm">
                  <Share2 className="mr-2 h-4 w-4" /> Share
              </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
