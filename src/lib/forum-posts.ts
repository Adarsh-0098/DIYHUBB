
import { PlaceHolderImages } from './placeholder-images';

export type Post = {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: Date;
  likes: number;
  imageUrl?: string;
  imageHint?: string;
};

const getImageUrlAndHint = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    return image ? { imageUrl: image.imageUrl, imageHint: image.imageHint } : { imageUrl: `https://picsum.photos/seed/${id}/600/400`, imageHint: id.replace('-', ' ') };
}

export const examplePosts: Post[] = [
  {
    id: 'fp1',
    title: 'Beginner Question: Best wood for a first-time coffee table project?',
    content: "Hi everyone! I'm about to start my first big DIY project: a coffee table. I'm a bit overwhelmed by the wood choices at the hardware store. What's a good, affordable, and forgiving wood for a beginner to work with? I was looking at pine, but I've heard it's very soft. Any suggestions would be greatly appreciated!",
    authorId: 'user1',
    authorName: 'DIYNewbie',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    likes: 5,
    ...getImageUrlAndHint('pallet-coffee-table'),
  },
  {
    id: 'fp2',
    title: 'Showcase: My Upcycled Suitcase Chair!',
    content: "I finally finished my vintage suitcase chair project and I'm so proud of how it turned out! It was a lot of work, especially reinforcing the frame, but it's surprisingly sturdy and comfortable. I've attached a picture in the gallery. Let me know what you think!",
    authorId: 'user2',
    authorName: 'CreativeCaitlin',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    likes: 22,
    ...getImageUrlAndHint('suitcase-chair'),
  },
  {
    id: 'fp3',
    title: 'Help needed: How to get a smooth paint finish on an old dresser?',
    content: "I'm trying to repaint an old dresser, but I can't seem to get a smooth, professional-looking finish. I've sanded it down and used a primer, but I'm still seeing brush strokes and some bubbling. What am I doing wrong? Should I be using a roller or a sprayer instead of a brush?",
    authorId: 'user3',
    authorName: 'FrustratedPainter',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8), // 8 hours ago
    likes: 12,
    ...getImageUrlAndHint('painted-chair'),
  },
  {
    id: 'fp4',
    title: 'Discussion: What are your favorite non-toxic wood sealants?',
    content: "I'm making some wooden toys for my kids and want to make sure I'm using a completely non-toxic sealant. What are your go-to brands for food-safe or child-safe finishes? I've heard about shellac and tung oil, but I'm not sure which is best.",
    authorId: 'user4',
    authorName: 'EcoFriendlyMaker',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
    likes: 18,
    ...getImageUrlAndHint('diy-library'),
  },
  {
    id: 'fp5',
    title: 'Project Idea: Turn an old door into a headboard',
    content: "Just had a cool idea and wanted to share! I found an old paneled door on the side of the road and I'm thinking of turning it into a rustic headboard for my bed. My plan is to strip the old paint, sand it down to show the wood grain, and mount it to the wall. Has anyone tried something like this before?",
    authorId: 'user5',
    authorName: 'IdeaGenerator',
    createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    likes: 2,
    imageUrl: 'https://images.unsplash.com/photo-1593111245367-584c2438965c?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageHint: 'old door',
  },
  {
    id: 'fp6',
    title: 'Showcase: My first attempt at reupholstering a dining chair.',
    content: "Took the plunge and tried reupholstering a set of dining chairs I got for free. The fabric was a challenge, especially the corners, but I got the hang of it by the fourth chair! It completely transformed the look of my dining room. Check out the before-and-after in the gallery section!",
    authorId: 'user6',
    authorName: 'UpholsteryRookie',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
    likes: 31,
    ...getImageUrlAndHint('denim-sofa'),
  },
];
