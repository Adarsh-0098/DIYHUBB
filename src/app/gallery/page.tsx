'use client';
import { useState, useEffect, useRef, useMemo } from 'react';
import { projects as initialProjects, type Project } from '@/lib/projects';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import anime from 'animejs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CheckCircle, Search, ShoppingCart, PlusCircle, Loader2 } from 'lucide-react';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const allMaterials = Array.from(new Set(initialProjects.flatMap(p => p.materials)));

export default function GalleryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState('all');
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
  const galleryRef = useRef(null);
  const { user } = useUser();
  const firestore = useFirestore();

  const userProjectsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'user-projects');
  }, [firestore]);
  
  const { data: userProjects, isLoading: userProjectsLoading } = useCollection<Project>(userProjectsQuery);

  const allProjects = useMemo(() => {
    const combined = [...initialProjects];
    if (userProjects) {
        const formattedUserProjects = userProjects.map(p => ({
            ...p,
            id: p.id,
            title: p.title || 'Untitled',
            description: p.description || '',
            difficulty: p.difficulty || 'Beginner',
            materials: p.materials || [],
            imageUrl: p.imageUrl || `https://picsum.photos/seed/${p.id}/600/400`,
            imageHint: p.imageHint || 'user project',
            steps: p.steps || [],
            // Ensure createdAt is a string or compatible type if needed for sorting
            createdAt: p.createdAt, 
        }));
      combined.push(...formattedUserProjects);
    }
    return combined;
  }, [userProjects]);

  useEffect(() => {
    let result = allProjects;

    if (searchTerm) {
      result = result.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    if (selectedMaterial !== 'all') {
      result = result.filter(p => p.materials.includes(selectedMaterial));
    }

    setFilteredProjects(result);
  }, [searchTerm, selectedMaterial, allProjects]);
  
  const handleCardMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    anime({
      targets: e.currentTarget,
      scale: 1.05,
      boxShadow: '0 10px 20px rgba(0,0,0,0.2), 0 6px 6px rgba(0,0,0,0.23)',
      duration: 300,
      easing: 'easeOutQuad'
    });
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    anime({
      targets: e.currentTarget,
      scale: 1,
      boxShadow: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
      duration: 300,
      easing: 'easeOutQuad'
    });
  };
  
  const handleViewTutorial = (project: Project) => {
    setSelectedProject(project);
  };
  
  const openShareDialog = () => {
    if (user) {
      setIsShareDialogOpen(true);
    } else {
      // Optionally, prompt to login
      alert("Please log in to share your project.");
    }
  };


  return (
    <div className="container mx-auto px-4 md:px-6 py-12 pt-28">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">DIY Library & Inspiration Gallery</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Explore upcycling tutorials and draw inspiration from real-world furniture transformations.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pl-10 w-full"
            />
        </div>
        <Select value={selectedMaterial} onValueChange={setSelectedMaterial}>
            <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Filter by material" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Materials</SelectItem>
                {allMaterials.map(material => (
                <SelectItem key={material} value={material}>{material}</SelectItem>
                ))}
            </SelectContent>
        </Select>
         <Button onClick={openShareDialog} className="flex-shrink-0">
          <PlusCircle className="mr-2 h-5 w-5" />
          Share Your Project
        </Button>
      </div>

      <AnimatePresence>
        <motion.div 
            ref={galleryRef} 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
        >
          {filteredProjects.map(project => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
            >
              <Card 
                className="bg-card/80 backdrop-blur-sm overflow-hidden shadow-md h-full flex flex-col"
                onMouseEnter={handleCardMouseEnter}
                onMouseLeave={handleCardMouseLeave}
              >
                 <div className="aspect-video overflow-hidden">
                    <Image
                        src={project.imageUrl}
                        alt={project.title}
                        width={600}
                        height={400}
                        data-ai-hint={project.imageHint}
                        className="w-full h-full object-cover transition-transform hover:scale-110"
                    />
                </div>
                <CardHeader>
                  <CardTitle className="font-headline text-xl text-primary">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between">
                  <div>
                    <Badge 
                      variant={
                        project.difficulty === 'Beginner' ? 'default' :
                        project.difficulty === 'Intermediate' ? 'secondary' :
                        'destructive'
                      }
                      className="mb-4"
                    >
                      {project.difficulty}
                    </Badge>
                  </div>
                  <Button className="w-full mt-auto" onClick={() => handleViewTutorial(project)}>View Tutorial</Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
       {userProjectsLoading && (
        <div className="text-center col-span-full py-16">
            <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
            <p className="text-muted-foreground mt-4">Loading community projects...</p>
        </div>
       )}
       {filteredProjects.length === 0 && !userProjectsLoading && (
          <div className="text-center col-span-full py-16">
            <p className="text-muted-foreground text-lg">No projects found. Try a different search or filter.</p>
          </div>
        )}
        
        {selectedProject && (
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl text-primary">{selectedProject.title}</DialogTitle>
              <DialogDescription>{selectedProject.description}</DialogDescription>
            </DialogHeader>
            <ScrollArea className="max-h-[60vh] pr-6">
                <div className="relative aspect-video rounded-md overflow-hidden my-4">
                    <Image
                        src={selectedProject.imageUrl}
                        alt={selectedProject.title}
                        fill
                        objectFit="cover"
                        data-ai-hint={selectedProject.imageHint}
                    />
                </div>

                <div className="my-6">
                    <h3 className="font-headline text-lg font-semibold mb-3 flex items-center gap-2"><ShoppingCart className="h-5 w-5"/> Materials Needed</h3>
                    <ul className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                        {selectedProject.materials.map((material, i) => (
                            <li key={i} className="flex items-center gap-2">
                                <Badge variant="secondary">{material}</Badge>
                            </li>
                        ))}
                    </ul>
                </div>
              
              <div>
                <h3 className="font-headline text-lg font-semibold mb-4">Step-by-Step Instructions</h3>
                <ul className="space-y-4">
                  {selectedProject.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                        <div>
                            <p className="font-semibold">Step {i + 1}</p>
                            <p className="text-muted-foreground">{step}</p>
                        </div>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollArea>
            <DialogFooter>
                <Button onClick={() => setSelectedProject(null)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      <ShareProjectDialog isOpen={isShareDialogOpen} onOpenChange={setIsShareDialogOpen} />
    </div>
  );
}

function fileToDataUri(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve(reader.result as string);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function ShareProjectDialog({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void; }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const firestore = useFirestore();
  const { user } = useUser();
  const formRef = useRef<HTMLFormElement>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      fileToDataUri(file).then(setImagePreview);
    } else {
      setImagePreview(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());

    if (!user || !firestore) {
      alert("You must be logged in to share a project.");
      setIsSubmitting(false);
      return;
    }

    const imageFile = formData.get('image') as File;
    let imageUrl = `https://picsum.photos/seed/${Math.random()}/600/400`; // Default placeholder
    if (imageFile && imageFile.size > 0) {
      try {
        imageUrl = await fileToDataUri(imageFile);
      } catch (error) {
        console.error("Error converting image to data URI: ", error);
        alert("Failed to process image. Please try another one.");
        setIsSubmitting(false);
        return;
      }
    } else {
        alert("Please upload an image for your project.");
        setIsSubmitting(false);
        return;
    }
    
    try {
        const docData = {
            title: data.title as string,
            description: data.description as string,
            difficulty: data.difficulty as 'Beginner' | 'Intermediate' | 'Advanced',
            materials: (data.materials as string).split(',').map(m => m.trim()),
            steps: (data.steps as string).split('\n').map(s => s.trim()).filter(s => s),
            imageUrl: imageUrl,
            imageHint: 'user project',
            authorId: user.uid,
            authorName: user.displayName || 'Anonymous',
            createdAt: serverTimestamp(),
        };
      await addDoc(collection(firestore, 'user-projects'), docData);
      onOpenChange(false);
      setImagePreview(null);
      formRef.current?.reset();
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Failed to submit project. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    onOpenChange(false);
    setImagePreview(null);
    formRef.current?.reset();
  }

  return (
     <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl text-primary">Share Your Creation</DialogTitle>
          <DialogDescription>Fill out the details below to add your project to the gallery.</DialogDescription>
        </DialogHeader>
        <form ref={formRef} onSubmit={handleSubmit}>
          <ScrollArea className="max-h-[60vh] pr-6">
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="title">Project Title</Label>
                <Input id="title" name="title" required />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" required />
              </div>
               <div>
                <Label htmlFor="difficulty">Difficulty</Label>
                 <Select name="difficulty" defaultValue="Beginner">
                    <SelectTrigger>
                        <SelectValue placeholder="Select a difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Beginner">Beginner</SelectItem>
                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                        <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="materials">Materials (comma-separated)</Label>
                <Input id="materials" name="materials" placeholder="e.g. Wood, Paint, Fabric" required />
              </div>
               <div>
                <Label htmlFor="steps">Steps (one per line)</Label>
                <Textarea id="steps" name="steps" rows={8} placeholder="1. Sand the surface&#10;2. Apply primer" required />
              </div>
              <div>
                <Label htmlFor="image">Project Image</Label>
                <Input id="image" name="image" type="file" accept="image/*" onChange={handleImageChange} required />
              </div>
              {imagePreview && (
                <div className="mt-4 border rounded-md p-2 flex justify-center">
                    <Image src={imagePreview} alt="Project preview" width={200} height={200} className="rounded-md object-contain" />
                </div>
              )}
            </div>
          </ScrollArea>
          <DialogFooter className="mt-4">
            <Button type="button" variant="ghost" onClick={handleClose}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Submit Project
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}