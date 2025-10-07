
import { PlaceHolderImages } from './placeholder-images';

export type Project = {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  materials: string[];
  imageUrl: string;
  imageHint: string;
  steps: string[];
};

const getImageUrlAndHint = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    return image ? { imageUrl: image.imageUrl, imageHint: image.imageHint } : { imageUrl: `https://picsum.photos/seed/${id}/600/400`, imageHint: id.replace('-', ' ') };
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Rustic Reclaimed Wood Shelf',
    description: 'A simple yet elegant shelf made from reclaimed wood planks.',
    difficulty: 'Beginner',
    materials: ['Wood'],
    ...getImageUrlAndHint('rustic-shelf'),
    steps: [
        'Find reclaimed wood planks.',
        'Sand the wood to a smooth finish.',
        'Apply a stain or sealant.',
        'Mount on the wall with brackets.',
    ],
  },
  {
    id: '2',
    title: 'Industrial Pallet Coffee Table',
    description: 'Create a sturdy and stylish coffee table from industrial pallets.',
    difficulty: 'Intermediate',
    materials: ['Wood', 'Metal'],
    ...getImageUrlAndHint('pallet-coffee-table'),
    steps: [
        'Disassemble two wooden pallets.',
        'Cut the pallet boards to the desired length for the tabletop.',
        'Assemble the tabletop and legs.',
        'Add castor wheels to the bottom.',
        'Sand and finish with a clear coat.',
    ],
  },
  {
    id: '3',
    title: 'Vintage Suitcase Chair',
    description: 'Turn an old suitcase into a unique and comfortable accent chair.',
    difficulty: 'Advanced',
    materials: ['Fabric', 'Wood'],
    ...getImageUrlAndHint('suitcase-chair'),
    steps: [
        'Reinforce the inside of a vintage suitcase.',
        'Build a wooden frame for the seat.',
        'Upholster the seat with foam and fabric.',
        'Attach wooden legs to the bottom of the suitcase.',
        'Add a cushion for extra comfort.',
    ],
  },
  {
    id: '4',
    title: 'Glass Bottle Lamp',
    description: 'An elegant table lamp created from a recycled glass bottle.',
    difficulty: 'Beginner',
    materials: ['Glass'],
    ...getImageUrlAndHint('bottle-lamp'),
    steps: [
        'Clean an empty glass bottle and remove the label.',
        'Drill a hole in the back for the cord.',
        'Purchase a bottle lamp kit.',
        'Assemble the lamp kit according to instructions.',
        'Add a lampshade.',
    ],
  },
  {
    id: '5',
    title: 'Chic Tire Ottoman',
    description: 'Repurpose an old tire into a stylish and functional ottoman.',
    difficulty: 'Intermediate',
    materials: ['Fabric', 'Rope'],
    ...getImageUrlAndHint('tire-ottoman'),
    steps: [
        'Clean an old tire thoroughly.',
        'Cut two circular pieces of plywood to fit the top and bottom openings.',
        'Wrap the tire with sisal rope, securing with a strong adhesive.',
        'Attach the top plywood circle with hinges to create storage.',
        'Optionally, add a cushion on top.',
    ],
  },
  {
    id: '6',
    title: 'Antique Ladder Bookshelf',
    description: 'Convert a vintage wooden ladder into a charming, rustic bookshelf.',
    difficulty: 'Beginner',
    materials: ['Wood'],
    ...getImageUrlAndHint('ladder-bookshelf'),
    steps: [
        'Clean and sand an old wooden ladder.',
        'Paint or stain the ladder to your desired finish.',
        'Lean it against the wall.',
        'Place planks of wood across the rungs to act as shelves.',
        'Secure the planks if necessary.',
    ],
  },
];
