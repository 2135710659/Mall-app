import { Store, StoreCategory } from './types';

export const STORES: Store[] = [
  {
    id: '1',
    name: 'TechHaven',
    category: StoreCategory.TECH,
    description: 'Latest gadgets, smartphones, and smart home devices. Authorized dealer for major tech brands.',
    location: 'Level 2, Wing A',
    image: 'https://picsum.photos/400/300?random=1',
    hours: '10:00 AM - 9:00 PM',
    tags: ['computers', 'phones', 'gaming', 'repairs']
  },
  {
    id: '2',
    name: 'Urban Threads',
    category: StoreCategory.FASHION,
    description: 'Contemporary streetwear and casual fashion for men and women.',
    location: 'Level 1, Main Atrium',
    image: 'https://picsum.photos/400/300?random=2',
    hours: '10:00 AM - 9:00 PM',
    tags: ['clothing', 'denim', 'accessories', 'shoes']
  },
  {
    id: '3',
    name: 'Green Leaf Bistro',
    category: StoreCategory.FOOD,
    description: 'Organic, farm-to-table dining experience with vegan and gluten-free options.',
    location: 'Level 3, Food Court',
    image: 'https://picsum.photos/400/300?random=3',
    hours: '11:00 AM - 10:00 PM',
    tags: ['restaurant', 'healthy', 'vegan', 'lunch', 'dinner']
  },
  {
    id: '4',
    name: 'Luxe Scents',
    category: StoreCategory.BEAUTY,
    description: 'Premium perfumes, colognes, and high-end skincare products.',
    location: 'Level 1, Wing B',
    image: 'https://picsum.photos/400/300?random=4',
    hours: '10:00 AM - 9:00 PM',
    tags: ['perfume', 'makeup', 'skincare', 'gifts']
  },
  {
    id: '5',
    name: 'Gamer\'s Galaxy',
    category: StoreCategory.ENTERTAINMENT,
    description: 'Video games, collectibles, and an in-store arcade experience.',
    location: 'Level 2, Wing C',
    image: 'https://picsum.photos/400/300?random=5',
    hours: '10:00 AM - 10:00 PM',
    tags: ['games', 'consoles', 'arcade', 'toys']
  },
  {
    id: '6',
    name: 'Cozy Living',
    category: StoreCategory.HOME,
    description: 'Modern furniture, decor, and kitchenware to elevate your home.',
    location: 'Level 3, Wing A',
    image: 'https://picsum.photos/400/300?random=6',
    hours: '10:00 AM - 8:00 PM',
    tags: ['furniture', 'decor', 'kitchen', 'bedding']
  },
  {
    id: '7',
    name: 'Sole Mate',
    category: StoreCategory.FASHION,
    description: 'Premium sneakers, running shoes, and formal footwear.',
    location: 'Level 1, Wing C',
    image: 'https://picsum.photos/400/300?random=7',
    hours: '10:00 AM - 9:00 PM',
    tags: ['shoes', 'sneakers', 'boots', 'sports']
  },
  {
    id: '8',
    name: 'Cinema Plex',
    category: StoreCategory.ENTERTAINMENT,
    description: 'IMAX and 4DX movie theater showing the latest blockbusters.',
    location: 'Level 4, Rooftop',
    image: 'https://picsum.photos/400/300?random=8',
    hours: '12:00 PM - 12:00 AM',
    tags: ['movies', 'popcorn', 'entertainment', 'cinema']
  },
  {
    id: '9',
    name: 'Sushi Zen',
    category: StoreCategory.FOOD,
    description: 'Authentic Japanese sushi belt and teppanyaki grill.',
    location: 'Level 3, Food Court',
    image: 'https://picsum.photos/400/300?random=9',
    hours: '11:00 AM - 10:00 PM',
    tags: ['sushi', 'japanese', 'dinner', 'seafood']
  },
  {
    id: '10',
    name: 'Read & Relax',
    category: StoreCategory.ENTERTAINMENT,
    description: 'Bookstore with a quiet reading corner and coffee shop.',
    location: 'Level 2, Wing B',
    image: 'https://picsum.photos/400/300?random=10',
    hours: '10:00 AM - 9:00 PM',
    tags: ['books', 'coffee', 'magazines', 'gifts']
  }
];

export const HERO_IMAGES = [
  'https://picsum.photos/1200/600?random=100',
  'https://picsum.photos/1200/600?random=101',
  'https://picsum.photos/1200/600?random=102',
];
