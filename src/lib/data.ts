export interface Recipe {
  id: string;
  title: string;
  image: string;
  prepTime: number;
  servings: number;
  difficulty: 'easy' | 'medium' | 'hard';
  rating: number;
  ratingCount: number;
  cuisine: string;
  dietary: string[];
  ingredients: Ingredient[];
  instructions: string[];
  nutrition: {
    calories: number;
    carbs: number;
    protein: number;
    fat: number;
  };
  description: string;
  tags: string[];
  author: string;
  isFavorite: boolean;
  spiceLevel: 'mild' | 'medium' | 'spicy' | 'very-spicy';
  culturalNote?: string;
}

export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
  category: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  favorites: string[];
  recentlyViewed: string[];
  dietaryPreferences: string[];
}

// Ethiopian recipes for Korerima
export const featuredRecipes: Recipe[] = [
  {
    id: '1',
    title: 'Doro Wat',
    image: 'https://images.unsplash.com/photo-1550408427-02526c62ca94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb3JvJTIwd2F0JTIwZXRoaW9waWFuJTIwZm9vZHxlbnwxfHx8fDE3NTc0MDczMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    prepTime: 90,
    servings: 6,
    difficulty: 'medium',
    rating: 4.9,
    ratingCount: 247,
    cuisine: 'Ethiopian',
    dietary: ['gluten-free'],
    spiceLevel: 'spicy',
    ingredients: [
      { name: 'Chicken', amount: 3, unit: 'lbs', category: 'protein' },
      { name: 'Berbere spice', amount: 3, unit: 'tbsp', category: 'spices' },
      { name: 'Onions', amount: 4, unit: 'large', category: 'vegetables' },
      { name: 'Garlic', amount: 6, unit: 'cloves', category: 'aromatics' },
      { name: 'Ginger', amount: 2, unit: 'inches', category: 'aromatics' },
      { name: 'Niter kibbeh', amount: 4, unit: 'tbsp', category: 'oils' },
      { name: 'Hard-boiled eggs', amount: 6, unit: 'pieces', category: 'protein' },
      { name: 'Chicken stock', amount: 2, unit: 'cups', category: 'liquids' }
    ],
    instructions: [
      'Marinate chicken pieces with salt and lemon juice for 30 minutes.',
      'Slowly cook diced onions in a dry pan until caramelized (about 20 minutes).',
      'Add berbere spice and niter kibbeh to the onions.',
      'Add minced garlic and ginger, cook for 2 minutes.',
      'Add chicken pieces and brown on all sides.',
      'Gradually add chicken stock and simmer for 45 minutes.',
      'Add hard-boiled eggs in the last 10 minutes.',
      'Serve with injera bread for authentic experience.'
    ],
    nutrition: {
      calories: 420,
      carbs: 8,
      protein: 38,
      fat: 26
    },
    description: 'Ethiopia\'s national dish - a rich, spicy chicken stew with berbere spice and hard-boiled eggs.',
    tags: ['traditional', 'spicy', 'ceremonial'],
    author: 'Chef Almaz',
    isFavorite: false,
    culturalNote: 'Doro Wat is traditionally served during special occasions and religious holidays. The dish represents the heart of Ethiopian cuisine and is often shared from a communal plate.'
  },
  {
    id: '2',
    title: 'Injera',
    image: 'https://images.unsplash.com/photo-1634976997107-8cfa3b4ec10f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmplcmElMjBldGhpb3BpYW4lMjBicmVhZHxlbnwxfHx8fDE3NTc0MDczMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    prepTime: 72,
    servings: 8,
    difficulty: 'hard',
    rating: 4.7,
    ratingCount: 156,
    cuisine: 'Ethiopian',
    dietary: ['vegan', 'gluten-free'],
    spiceLevel: 'mild',
    ingredients: [
      { name: 'Teff flour', amount: 2, unit: 'cups', category: 'grains' },
      { name: 'Water', amount: 3, unit: 'cups', category: 'liquids' }
    ],
    instructions: [
      'Mix teff flour with water to create a smooth batter.',
      'Let the batter ferment for 3 days at room temperature.',
      'The batter will develop a sour smell and bubbles - this is normal.',
      'Heat a non-stick pan or mitad (traditional clay plate).',
      'Pour batter in a spiral from outside to center.',
      'Cover and cook until holes form on surface (about 1-2 minutes).',
      'Remove carefully and let cool.',
      'Stack injera with cloth between layers.'
    ],
    nutrition: {
      calories: 180,
      carbs: 35,
      protein: 6,
      fat: 2
    },
    description: 'Traditional Ethiopian sourdough flatbread made from teff flour - the foundation of every Ethiopian meal.',
    tags: ['bread', 'fermented', 'staple'],
    author: 'Chef Meron',
    isFavorite: true,
    culturalNote: 'Injera serves as both plate and utensil in Ethiopian dining. Teff is an ancient grain native to Ethiopia and Eritrea, making this bread deeply rooted in the region\'s agricultural heritage.'
  },
  {
    id: '3',
    title: 'Shiro',
    image: 'https://images.unsplash.com/photo-1708782344137-21c48d98dfcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlybyUyMGV0aGlvcGlhbiUyMHN0ZXd8ZW58MXx8fHwxNzU3NDA3NDk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    prepTime: 30,
    servings: 4,
    difficulty: 'easy',
    rating: 4.6,
    ratingCount: 89,
    cuisine: 'Ethiopian',
    dietary: ['vegan', 'gluten-free', 'fasting-friendly'],
    spiceLevel: 'medium',
    ingredients: [
      { name: 'Shiro powder', amount: 1, unit: 'cup', category: 'legumes' },
      { name: 'Onions', amount: 2, unit: 'medium', category: 'vegetables' },
      { name: 'Garlic', amount: 4, unit: 'cloves', category: 'aromatics' },
      { name: 'Ginger', amount: 1, unit: 'inch', category: 'aromatics' },
      { name: 'Berbere spice', amount: 1, unit: 'tbsp', category: 'spices' },
      { name: 'Vegetable oil', amount: 3, unit: 'tbsp', category: 'oils' },
      { name: 'Water', amount: 3, unit: 'cups', category: 'liquids' },
      { name: 'Tomatoes', amount: 2, unit: 'medium', category: 'vegetables' }
    ],
    instructions: [
      'Sauté chopped onions in oil until golden brown.',
      'Add minced garlic and ginger, cook for 2 minutes.',
      'Add berbere spice and diced tomatoes.',
      'Gradually whisk in shiro powder to avoid lumps.',
      'Slowly add water while whisking continuously.',
      'Simmer for 15-20 minutes until thick and creamy.',
      'Season with salt to taste.',
      'Serve hot with injera.'
    ],
    nutrition: {
      calories: 240,
      carbs: 28,
      protein: 12,
      fat: 8
    },
    description: 'A protein-rich Ethiopian stew made from ground chickpeas and lentils - perfect for fasting periods.',
    tags: ['vegan', 'protein-rich', 'fasting'],
    author: 'Chef Tsige',
    isFavorite: false,
    culturalNote: 'Shiro is a staple during Orthodox Christian fasting periods, providing essential protein when meat is avoided. It\'s considered comfort food and is often the first solid food given to babies.'
  },
  {
    id: '4',
    title: 'Tibs',
    image: 'https://images.unsplash.com/photo-1687422808278-d17b09489ed1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aWJzJTIwZXRoaW9waWFuJTIwYmVlZnxlbnwxfHx8fDE3NTc0MDc1MTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    prepTime: 25,
    servings: 4,
    difficulty: 'easy',
    rating: 4.8,
    ratingCount: 203,
    cuisine: 'Ethiopian',
    dietary: ['gluten-free'],
    spiceLevel: 'medium',
    ingredients: [
      { name: 'Beef', amount: 2, unit: 'lbs', category: 'protein' },
      { name: 'Onions', amount: 2, unit: 'large', category: 'vegetables' },
      { name: 'Bell peppers', amount: 2, unit: 'pieces', category: 'vegetables' },
      { name: 'Garlic', amount: 4, unit: 'cloves', category: 'aromatics' },
      { name: 'Ginger', amount: 1, unit: 'inch', category: 'aromatics' },
      { name: 'Berbere spice', amount: 2, unit: 'tbsp', category: 'spices' },
      { name: 'Niter kibbeh', amount: 3, unit: 'tbsp', category: 'oils' },
      { name: 'Fresh rosemary', amount: 2, unit: 'sprigs', category: 'herbs' }
    ],
    instructions: [
      'Cut beef into bite-sized cubes.',
      'Heat niter kibbeh in a large skillet over high heat.',
      'Add beef and sear until browned on all sides.',
      'Add sliced onions and cook until softened.',
      'Add bell peppers, garlic, and ginger.',
      'Season with berbere spice and fresh rosemary.',
      'Cook for 5-7 minutes until beef is cooked through.',
      'Serve immediately with injera.'
    ],
    nutrition: {
      calories: 380,
      carbs: 12,
      protein: 35,
      fat: 22
    },
    description: 'Sautéed beef with onions and peppers, seasoned with aromatic Ethiopian spices.',
    tags: ['quick', 'flavorful', 'meat'],
    author: 'Chef Dawit',
    isFavorite: false,
    culturalNote: 'Tibs is often prepared tableside on a clay plate called "mitad" for special occasions. The sizzling presentation adds to the dining experience and keeps the food warm.'
  },
  {
    id: '5',
    title: 'Atakilt Wat',
    image: 'https://images.unsplash.com/photo-1700150618387-3f46b6d2cf8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGFraWx0JTIwd2F0JTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NTc0MDc1MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    prepTime: 35,
    servings: 6,
    difficulty: 'easy',
    rating: 4.4,
    ratingCount: 76,
    cuisine: 'Ethiopian',
    dietary: ['vegan', 'gluten-free', 'fasting-friendly'],
    spiceLevel: 'mild',
    ingredients: [
      { name: 'Cabbage', amount: 1, unit: 'medium head', category: 'vegetables' },
      { name: 'Carrots', amount: 4, unit: 'large', category: 'vegetables' },
      { name: 'Potatoes', amount: 4, unit: 'medium', category: 'vegetables' },
      { name: 'Onions', amount: 2, unit: 'medium', category: 'vegetables' },
      { name: 'Garlic', amount: 4, unit: 'cloves', category: 'aromatics' },
      { name: 'Ginger', amount: 1, unit: 'inch', category: 'aromatics' },
      { name: 'Turmeric', amount: 1, unit: 'tsp', category: 'spices' },
      { name: 'Vegetable oil', amount: 3, unit: 'tbsp', category: 'oils' }
    ],
    instructions: [
      'Chop cabbage, dice carrots and potatoes into chunks.',
      'Sauté sliced onions in oil until translucent.',
      'Add minced garlic and ginger, cook for 1 minute.',
      'Add potatoes and turmeric, cook for 10 minutes.',
      'Add carrots and cook for another 5 minutes.',
      'Finally add cabbage and cook until tender.',
      'Season with salt and pepper.',
      'Serve as a side dish with injera.'
    ],
    nutrition: {
      calories: 160,
      carbs: 32,
      protein: 4,
      fat: 3
    },
    description: 'A mild and colorful vegetable stew with cabbage, carrots, and potatoes - perfect for fasting days.',
    tags: ['vegetarian', 'colorful', 'healthy'],
    author: 'Chef Rahel',
    isFavorite: false,
    culturalNote: 'Atakilt Wat is a cornerstone of Ethiopian fasting cuisine, eaten during the many Orthodox Christian fasting periods throughout the year. The name literally means "vegetable stew."'
  },
  {
    id: '6',
    title: 'Ethiopian Coffee',
    image: 'https://images.unsplash.com/photo-1630850981807-e13ffbdd6046?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldGhpb3BpYW4lMjBjb2ZmZWUlMjBjZXJlbW9ueSUyMGplYmVuYXxlbnwxfHx8fDE3NTc0MDczMTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    prepTime: 45,
    servings: 6,
    difficulty: 'medium',
    rating: 4.9,
    ratingCount: 312,
    cuisine: 'Ethiopian',
    dietary: ['vegan', 'gluten-free'],
    spiceLevel: 'mild',
    ingredients: [
      { name: 'Green coffee beans', amount: 1, unit: 'cup', category: 'beans' },
      { name: 'Water', amount: 3, unit: 'cups', category: 'liquids' },
      { name: 'Sugar', amount: 2, unit: 'tbsp', category: 'sweeteners' },
      { name: 'Salt', amount: 1, unit: 'pinch', category: 'seasonings' }
    ],
    instructions: [
      'Wash green coffee beans and remove any debris.',
      'Roast beans in a pan over medium heat, stirring constantly.',
      'Continue roasting until beans are dark brown and aromatic.',
      'Let cool slightly, then grind beans coarsely.',
      'Boil water in a traditional jebena (clay coffee pot).',
      'Add ground coffee to boiling water.',
      'Let brew for 5-10 minutes.',
      'Serve in small cups with sugar and salt on the side.'
    ],
    nutrition: {
      calories: 25,
      carbs: 6,
      protein: 0,
      fat: 0
    },
    description: 'Traditional Ethiopian coffee ceremony - from green bean to aromatic brew, a cultural experience.',
    tags: ['ceremonial', 'traditional', 'aromatic'],
    author: 'Chef Marta',
    isFavorite: true,
    culturalNote: 'The Ethiopian coffee ceremony is a social ritual that can take hours. It involves three rounds of coffee (abol, tona, and baraka) and is an important part of Ethiopian hospitality and community bonding.'
  }
];

export const mockUser: User = {
  id: '1',
  name: 'Hanan Tadesse',
  email: 'hanan@example.com',
  avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b192?w=150&h=150&fit=crop&crop=face',
  favorites: ['2', '6'],
  recentlyViewed: ['1', '3', '2'],
  dietaryPreferences: ['fasting-friendly']
};

export const cuisineTypes = [
  'Ethiopian', 'Fusion', 'Traditional', 'Modern Ethiopian'
];

export const dietaryOptions = [
  'vegetarian', 'vegan', 'gluten-free', 'fasting-friendly', 'halal'
];

export const ethiopianIngredients = [
  'berbere', 'teff', 'shiro powder', 'niter kibbeh', 'mitmita', 'korerima', 
  'nigella', 'fenugreek', 'cardamom', 'black cumin', 'long pepper',
  'onions', 'garlic', 'ginger', 'tomatoes', 'lentils', 'chickpeas',
  'beef', 'chicken', 'cabbage', 'carrots', 'potatoes', 'injera'
];

export const spiceLevels = [
  { level: 'mild', label: 'Mild', description: 'Gentle warmth' },
  { level: 'medium', label: 'Medium', description: 'Moderate spice' },
  { level: 'spicy', label: 'Spicy', description: 'Good heat' },
  { level: 'very-spicy', label: 'Very Spicy', description: 'Intense fire' }
];