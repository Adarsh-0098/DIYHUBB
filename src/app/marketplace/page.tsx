
'use client';
import { useState, useEffect, useRef, useMemo } from 'react';
import { exampleItems, type MarketplaceItem } from '@/lib/marketplace-items';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
import { Slider } from '@/components/ui/slider';
import { Search, MapPin, Tag, PlusCircle, Loader2 } from 'lucide-react';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const allCategories = ['All', ...Array.from(new Set(exampleItems.map(p => p.category)))];
const allLocations = ['All', ...Array.from(new Set(exampleItems.map(p => p.location)))];

const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

export default function MarketplacePage() {
  const [filters, setFilters] = useState({
    searchTerm: '',
    category: 'All',
    location: 'All',
    price: [40000],
  });
  const [filteredItems, setFilteredItems] = useState<MarketplaceItem[]>([]);
  const [isListItemOpen, setIsListItemOpen] = useState(false);

  const { user } = useUser();
  const firestore = useFirestore();

  const listingsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'listings');
  }, [firestore]);
  
  const { data: firestoreListings, isLoading: listingsLoading } = useCollection<MarketplaceItem>(listingsQuery);

  const allItems = useMemo(() => {
    const combined = [...exampleItems];
    if (firestoreListings) {
        const formattedListings = firestoreListings.map(p => ({
            ...p,
            id: p.id,
            imageUrl: p.imageUrl || `https://picsum.photos/seed/${p.id}/600/400`,
        }));
      combined.push(...formattedListings);
    }
    return combined;
  }, [firestoreListings]);

  useEffect(() => {
    let result = allItems;

    if (filters.searchTerm) {
      result = result.filter(p => p.name.toLowerCase().includes(filters.searchTerm.toLowerCase()));
    }
    if (filters.category !== 'All') {
      result = result.filter(p => p.category === filters.category);
    }
    if (filters.location !== 'All') {
      result = result.filter(p => p.location === filters.location);
    }
    result = result.filter(p => p.price <= filters.price[0]);

    setFilteredItems(result);
  }, [filters, allItems]);
  
  const handleCardMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    anime({
      targets: e.currentTarget,
      scale: 1.03,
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
  
  const openListItemDialog = () => {
    if (user) {
      setIsListItemOpen(true);
    } else {
      alert("Please log in to list an item.");
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Marketplace</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Buy and sell unique upcycled furniture, tools, and materials from our creative community.
        </p>
      </div>
      
      <Card className="p-6 mb-8 bg-card/80 backdrop-blur-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
            {/* Search Input */}
            <div className="lg:col-span-2">
                <Label htmlFor="search" className="text-sm font-medium">Search</Label>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input id="search" placeholder="Search for items..." className="pl-10" value={filters.searchTerm} onChange={e => setFilters(f => ({...f, searchTerm: e.target.value}))}/>
                </div>
            </div>
            
            {/* Category Select */}
            <div>
                <Label htmlFor="category" className="text-sm font-medium">Category</Label>
                <Select value={filters.category} onValueChange={v => setFilters(f => ({...f, category: v}))}>
                    <SelectTrigger id="category"><SelectValue placeholder="Category" /></SelectTrigger>
                    <SelectContent>
                        {allCategories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>

            {/* Location Select */}
            <div>
                <Label htmlFor="location" className="text-sm font-medium">Location</Label>
                <Select value={filters.location} onValueChange={v => setFilters(f => ({...f, location: v}))}>
                    <SelectTrigger id="location"><SelectValue placeholder="Location" /></SelectTrigger>
                    <SelectContent>
                        {allLocations.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>

             {/* Price Slider */}
            <div className="lg:col-span-full">
                 <Label htmlFor="price" className="text-sm font-medium">Max Price: {formatPrice(filters.price[0])}</Label>
                <Slider id="price" max={40000} step={1000} value={filters.price} onValueChange={v => setFilters(f => ({...f, price: v}))} />
            </div>
        </div>
         <div className="mt-6 text-center">
            <Button onClick={openListItemDialog}>
                <PlusCircle className="mr-2 h-5 w-5" />
                List Your Item
            </Button>
        </div>
      </Card>

      <AnimatePresence>
        <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            layout
        >
          {filteredItems.map(item => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
            >
              <Card 
                className="bg-card/80 backdrop-blur-sm overflow-hidden shadow-md h-full flex flex-col group"
                onMouseEnter={handleCardMouseEnter}
                onMouseLeave={handleCardMouseLeave}
              >
                 <div className="aspect-square overflow-hidden relative">
                    <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        data-ai-hint={item.imageHint}
                        className="object-cover transition-transform group-hover:scale-110"
                    />
                    <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">{item.category}</Badge>
                </div>
                <CardContent className="p-4 flex-grow flex flex-col">
                  <h3 className="font-headline text-lg text-primary flex-grow">{item.name}</h3>
                  <div className="text-xl font-bold text-foreground mt-2 mb-4">{formatPrice(item.price)}</div>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-auto">
                    <MapPin className="h-4 w-4" />
                    <span>{item.location}</span>
                  </div>
                </CardContent>
                <CardFooter className="p-4 bg-muted/50 flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                        <AvatarFallback>{item.sellerName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium text-foreground">{item.sellerName}</span>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
       {listingsLoading && (
        <div className="text-center col-span-full py-16">
            <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
            <p className="text-muted-foreground mt-4">Loading new listings...</p>
        </div>
       )}
       {filteredItems.length === 0 && !listingsLoading && (
          <div className="text-center col-span-full py-16">
            <p className="text-muted-foreground text-lg">No items found. Try adjusting your filters.</p>
          </div>
        )}
        
      <ListItemDialog isOpen={isListItemOpen} onOpenChange={setIsListItemOpen} />
    </div>
  );
}

function fileToDataUri(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function ListItemDialog({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void; }) {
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
      alert("You must be logged in to list an item.");
      setIsSubmitting(false);
      return;
    }

    const imageFile = formData.get('image') as File;
    let imageUrl = '';
    if (imageFile && imageFile.size > 0) {
      imageUrl = await fileToDataUri(imageFile).catch(err => {
        console.error("Image conversion error:", err);
        return '';
      });
    }

    if (!imageUrl) {
        alert("Please upload an image for your item. It is a required field.");
        setIsSubmitting(false);
        return;
    }
    
    try {
        const docData = {
            name: data.name as string,
            description: data.description as string,
            price: parseFloat(data.price as string),
            category: data.category as MarketplaceItem['category'],
            location: data.location as string,
            imageUrl: imageUrl,
            sellerId: user.uid,
            sellerName: user.displayName || 'Anonymous',
            sellerAvatar: user.photoURL || user.displayName?.charAt(0) || 'A',
            createdAt: serverTimestamp(),
        };
      await addDoc(collection(firestore, 'listings'), docData);
      onOpenChange(false);
      setImagePreview(null);
      formRef.current?.reset();
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Failed to list item. Please try again.");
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
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl text-primary">List Your Item</DialogTitle>
          <DialogDescription>Fill out the details to sell your upcycled creation or supplies.</DialogDescription>
        </DialogHeader>
        <form ref={formRef} onSubmit={handleSubmit}>
          <ScrollArea className="max-h-[60vh] pr-6">
            <div className="space-y-4 py-4">
              <div><Label htmlFor="name">Item Name</Label><Input id="name" name="name" required /></div>
              <div><Label htmlFor="description">Description</Label><Textarea id="description" name="description" required /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><Label htmlFor="price">Price (INR)</Label><Input id="price" name="price" type="number" step="0.01" required /></div>
                 <div>
                    <Label htmlFor="category">Category</Label>
                     <Select name="category" defaultValue="Furniture">
                        <SelectTrigger><SelectValue/></SelectTrigger>
                        <SelectContent>
                            {allCategories.filter(c => c !== 'All').map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
              </div>
              <div><Label htmlFor="location">Location</Label><Input id="location" name="location" placeholder="e.g. Brooklyn, NY" required /></div>
              <div><Label htmlFor="image">Item Image</Label><Input id="image" name="image" type="file" accept="image/*" onChange={handleImageChange} required /></div>
              {imagePreview && (
                <div className="mt-4 border rounded-md p-2 flex justify-center">
                    <Image src={imagePreview} alt="Item preview" width={200} height={200} className="rounded-md object-contain" />
                </div>
              )}
            </div>
          </ScrollArea>
          <DialogFooter className="mt-4">
            <Button type="button" variant="ghost" onClick={handleClose}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              List Item
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
