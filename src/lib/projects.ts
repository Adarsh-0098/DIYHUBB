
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
    title: 'Vibrant Painted Chair',
    description: 'Give an old wooden chair a new lease on life with a fresh coat of paint.',
    difficulty: 'Beginner',
    materials: ['Wood', 'Paint'],
    ...getImageUrlAndHint('painted-chair'),
    steps: [
        'Clean and sand the chair thoroughly.',
        'Apply a coat of primer.',
        'Paint the chair with your favorite color.',
        'Apply a top coat or sealant for durability.',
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
    title: 'Bookshelf Console Table',
    description: 'Repurpose an old bookshelf into a slim and stylish console table.',
    difficulty: 'Beginner',
    materials: ['Wood'],
    ...getImageUrlAndHint('bookshelf-table'),
    steps: [
        'Remove shelves from an old bookshelf.',
        'Cut the bookshelf to a desired height for a console table.',
        'Sand and paint the new table.',
        'Use the leftover shelf wood to create a new top surface.',
        'Attach legs if needed.',
    ],
  },
  {
    id: '5',
    title: 'Recycled Denim Sofa',
    description: 'Reupholster a tired sofa with durable and stylish recycled denim.',
    difficulty: 'Advanced',
    materials: ['Fabric', 'Denim'],
    ...getImageUrlAndHint('denim-sofa'),
    steps: [
        'Carefully remove the old sofa fabric.',
        'Use the old fabric as a template to cut new pieces from recycled denim.',
        'Sew the denim pieces together.',
        'Stretch and staple the new denim upholstery onto the sofa frame.',
        'Re-attach cushions and legs.',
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
