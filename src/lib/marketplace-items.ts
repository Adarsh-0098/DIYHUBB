
export type MarketplaceItem = {
    id: string;
    name: string;
    description: string;
    price: number;
    category: 'Furniture' | 'Tools' | 'Materials' | 'Decor';
    location: string;
    sellerName: string;
    sellerAvatar: string;
    imageUrl: string;
    imageHint: string;
  };
  
  export const exampleItems: MarketplaceItem[] = [
    {
      id: 'm1',
      name: 'Restored Mid-Century Armchair',
      description: 'A beautifully restored armchair from the 1960s, reupholstered with premium teal fabric. Perfect statement piece.',
      price: 29000,
      category: 'Furniture',
      location: 'Brooklyn, NY',
      sellerName: 'VintageVibes',
      sellerAvatar: 'A',
      imageUrl: 'https://images.unsplash.com/photo-1596163346356-9a0625ce5f3b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      imageHint: 'armchair room',
    },
    {
      id: 'm2',
      name: 'Set of 4 Industrial Bar Stools',
      description: 'Upcycled from a workshop, these metal and wood bar stools add a rustic, industrial touch to any kitchen island or bar.',
      price: 23000,
      category: 'Furniture',
      location: 'Austin, TX',
      sellerName: 'Iron & Oak',
      sellerAvatar: 'B',
      imageUrl: 'https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      imageHint: 'wooden stool',
    },
    {
      id: 'm3',
      name: 'Cordless Drill Kit (Used)',
      description: 'A reliable 18V cordless drill with two batteries and a charger. Gently used for a few home projects. Great for DIY beginners.',
      price: 3700,
      category: 'Tools',
      location: 'Portland, OR',
      sellerName: 'DIYDad',
      sellerAvatar: 'C',
      imageUrl: 'https://images.unsplash.com/photo-1621996220803-320f69945322?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      imageHint: 'cordless drill',
    },
    {
      id: 'm4',
      name: 'Reclaimed Barn Wood Planks (x10)',
      description: 'Ten beautiful, weathered planks of reclaimed barn wood. Perfect for shelving, headboards, or accent walls. Each plank is 6ft long.',
      price: 12500,
      category: 'Materials',
      location: 'Nashville, TN',
      sellerName: 'RusticRescue',
      sellerAvatar: 'D',
      imageUrl: 'https://images.unsplash.com/photo-1571004877843-c619035e4e8e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      imageHint: 'wood planks',
    },
    {
        id: 'm5',
        name: 'Driftwood Macrame Wall Hanging',
        description: 'Handmade wall hanging featuring a unique piece of driftwood and natural cotton cord. Adds a bohemian touch to any room.',
        price: 5400,
        category: 'Decor',
        location: 'Miami, FL',
        sellerName: 'BohoCreations',
        sellerAvatar: 'E',
        imageUrl: 'https://images.unsplash.com/photo-1600959902875-9e797834a359?q=80&w=1974&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        imageHint: 'macrame wall',
    },
    {
        id: 'm6',
        name: 'Upcycled Window Frame Mirror',
        description: 'An old six-pane window frame has been beautifully repurposed into a rustic wall mirror. A perfect entryway piece.',
        price: 10000,
        category: 'Decor',
        location: 'Denver, CO',
        sellerName: 'Glass & Grain',
        sellerAvatar: 'F',
        imageUrl: 'https://images.unsplash.com/photo-1542601900-769246b5554b?q=80&w=2070&auto=format&fit=crop&ixlib_rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        imageHint: 'window mirror',
    },
    {
        id: 'm7',
        name: 'Electric Orbital Sander',
        description: 'Essential for any refinishing project. This orbital sander is in great condition with a variety of sanding pads included.',
        price: 2500,
        category: 'Tools',
        location: 'Chicago, IL',
        sellerName: 'ToolTimeTom',
        sellerAvatar: 'G',
        imageUrl: 'https://images.unsplash.com/photo-1581155353503-65c8531494a6?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        imageHint: 'orbital sander',
    },
    {
        id: 'm8',
        name: 'Live-Edge Walnut Slab',
        description: 'A stunning raw slab of black walnut, perfect for creating a unique coffee table or desk. Dimensions: 4ft x 2ft.',
        price: 18000,
        category: 'Materials',
        location: 'Seattle, WA',
        sellerName: 'WoodWorks',
        sellerAvatar: 'H',
        imageUrl: 'https://images.unsplash.com/photo-1620027299572-2254e95db580?q=80&w=1964&auto=format&fit=crop&ixlib_rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        imageHint: 'wood slab',
    }
  ];
  