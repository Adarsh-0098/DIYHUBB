
'use client';
import { useState, useEffect, useMemo, useRef } from 'react';
import { projects, type Project } from '@/lib/projects';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import anime from 'animejs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search } from 'lucide-react';

const allMaterials = Array.from(new Set(projects.flatMap(p => p.materials)));

export default function GalleryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState('all');
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(projects);
  const galleryRef = useRef(null);

  useEffect(() => {
    let result = projects;

    if (searchTerm) {
      result = result.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    if (selectedMaterial !== 'all') {
      result = result.filter(p => p.materials.includes(selectedMaterial));
    }

    setFilteredProjects(result);
  }, [searchTerm, selectedMaterial]);
  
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
                  <Button className="w-full mt-auto">View Tutorial</Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
       {filteredProjects.length === 0 && (
          <div className="text-center col-span-full py-16">
            <p className="text-muted-foreground text-lg">No projects found. Try a different search or filter.</p>
          </div>
        )}
    </div>
  );
}
