import { useState } from 'react';
import { Search, X, Flame, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SpiceGuidePageProps {
  onViewRecipe?: (recipeId: string) => void;
}

interface Spice {
  id: string;
  name: string;
  amharicName: string;
  image: string;
  description: string;
  uses: string[];
  flavorProfile: string;
  spiceLevel: 'mild' | 'medium' | 'hot' | 'very-hot';
  recipes: string[];
  commonIn: string[];
}

const ethiopianSpices: Spice[] = [
  {
    id: '1',
    name: 'Berbere',
    amharicName: 'በርበሬ',
    image: 'https://images.unsplash.com/photo-1668885309844-5bb50f7c2e61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldGhpb3BpYW4lMjBzcGljZXMlMjBiZXJiZXJlfGVufDF8fHx8MTc1NzQwNzMwOXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Ethiopia\'s signature spice blend combining chili peppers, fenugreek, ginger, coriander, cardamom, black pepper, cinnamon, and more. The heart of Ethiopian cooking.',
    uses: ['Doro Wat', 'Misir Wat', 'Siga Wat', 'Kikil'],
    flavorProfile: 'Complex, spicy, warm with layers of heat and aromatics',
    spiceLevel: 'hot',
    recipes: ['1', '4'],
    commonIn: ['Stews', 'Meat dishes', 'Lentil dishes']
  },
  {
    id: '2',
    name: 'Korerima',
    amharicName: 'ቆረሪማ',
    image: 'https://images.unsplash.com/photo-1596040033229-a0b13b82c2f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJkYW1vbSUyMHNlZWRzfGVufDF8fHx8MTc1NzQwNzMwOXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Ethiopian black cardamom with a smoky, camphor-like aroma. Essential in coffee ceremonies and imparts a distinctive nutty, eucalyptus flavor.',
    uses: ['Ethiopian Coffee', 'Shiro', 'Berbere blend', 'Tea'],
    flavorProfile: 'Smoky, menthol, slightly sweet with earthy undertones',
    spiceLevel: 'mild',
    recipes: ['3', '6'],
    commonIn: ['Coffee', 'Spice blends', 'Stews']
  },
  {
    id: '3',
    name: 'Mitmita',
    amharicName: 'ሚጥሚጣ',
    image: 'https://images.unsplash.com/photo-1599909521096-142e06a829e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsaSUyMHBvd2RlcnxlbnwxfHx8fDE3NTc0MDczMDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Fiery spice blend of bird\'s eye chili, cardamom, cloves, and salt. Often used as a condiment and in raw meat dishes.',
    uses: ['Kitfo', 'Gored Gored', 'Dulet', 'As condiment'],
    flavorProfile: 'Intensely hot, pungent with aromatic undertones',
    spiceLevel: 'very-hot',
    recipes: [],
    commonIn: ['Raw meat dishes', 'Condiment', 'Finishing spice']
  },
  {
    id: '4',
    name: 'Niter Kibbeh',
    amharicName: 'ንጥር ቅቤ',
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXR0ZXIlMjBnaGVlfGVufDF8fHx8MTc1NzQwNzMwOXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Ethiopian spiced clarified butter infused with garlic, ginger, onions, turmeric, cardamom, and fenugreek. The foundation of many dishes.',
    uses: ['Doro Wat', 'Tibs', 'Shiro', 'Alicha'],
    flavorProfile: 'Rich, aromatic, buttery with warm spice notes',
    spiceLevel: 'mild',
    recipes: ['1', '4'],
    commonIn: ['All wots', 'Sautéed dishes', 'Base for cooking']
  },
  {
    id: '5',
    name: 'Fenugreek',
    amharicName: 'አባሽ',
    image: 'https://images.unsplash.com/photo-1599909521096-142e06a829e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW51Z3JlZWslMjBzZWVkc3xlbnwxfHx8fDE3NTc0MDczMDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Slightly bitter seeds that add depth to berbere and other blends. Essential for authentic Ethiopian flavor profiles.',
    uses: ['Berbere', 'Shiro powder', 'Niter kibbeh', 'Spice blends'],
    flavorProfile: 'Slightly bitter, maple-like sweetness, earthy',
    spiceLevel: 'mild',
    recipes: ['1', '3'],
    commonIn: ['Spice blends', 'Lentil dishes', 'Clarified butter']
  },
  {
    id: '6',
    name: 'Turmeric',
    amharicName: 'እርድ',
    image: 'https://images.unsplash.com/photo-1615485500834-bc10199bc768?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJtZXJpYyUyMHBvd2RlcnxlbnwxfHx8fDE3NTc0MDczMDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Golden spice used in milder alicha dishes. Provides color and earthy warmth without the heat of berbere.',
    uses: ['Alicha Wat', 'Atakilt Wat', 'Key Wat', 'Vegetable dishes'],
    flavorProfile: 'Earthy, slightly bitter, warm with peppery notes',
    spiceLevel: 'mild',
    recipes: ['5'],
    commonIn: ['Mild stews', 'Vegetable dishes', 'Non-spicy wats']
  },
  {
    id: '7',
    name: 'Nigella Seeds',
    amharicName: 'ጥቁር አዝሙድ',
    image: 'https://images.unsplash.com/photo-1599909521096-142e06a829e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdlbGxhJTIwc2VlZHN8ZW58MXx8fHwxNzU3NDA3MzA5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Small black seeds with an oniony, peppery flavor. Used in breads, spice blends, and as a finishing touch.',
    uses: ['Berbere', 'Injera', 'Kitcha', 'Spice blends'],
    flavorProfile: 'Oniony, slightly bitter, peppery with herbal notes',
    spiceLevel: 'mild',
    recipes: ['2'],
    commonIn: ['Breads', 'Spice blends', 'Garnish']
  },
  {
    id: '8',
    name: 'Long Pepper',
    amharicName: 'ጥቁር ዘንጋዳ',
    image: 'https://images.unsplash.com/photo-1599909521096-142e06a829e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHBlcHBlcnxlbnwxfHx8fDE3NTc0MDczMDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Ancient spice with a complex peppery heat. More aromatic than black pepper with notes of ginger and cinnamon.',
    uses: ['Berbere', 'Mitmita', 'Meat marinades', 'Coffee'],
    flavorProfile: 'Complex heat, sweet-spicy, slightly floral',
    spiceLevel: 'medium',
    recipes: ['1', '4'],
    commonIn: ['Spice blends', 'Meat dishes', 'Special preparations']
  }
];

export function SpiceGuidePage({ onViewRecipe }: SpiceGuidePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState<string>('all');
  const [selectedSpice, setSelectedSpice] = useState<Spice | null>(null);

  const dishTypes = ['all', 'Stews', 'Meat dishes', 'Vegetable dishes', 'Breads', 'Coffee'];

  const filteredSpices = ethiopianSpices.filter(spice => {
    const matchesSearch = spice.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         spice.amharicName.includes(searchQuery) ||
                         spice.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDish = selectedDish === 'all' || spice.commonIn.includes(selectedDish);
    
    return matchesSearch && matchesDish;
  });

  const getSpiceLevelColor = (level: string) => {
    switch (level) {
      case 'mild': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hot': return 'bg-orange-100 text-orange-800';
      case 'very-hot': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSpiceFlames = (level: string) => {
    switch (level) {
      case 'mild': return 1;
      case 'medium': return 2;
      case 'hot': return 3;
      case 'very-hot': return 4;
      default: return 1;
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl mb-4 text-foreground">Ethiopian Spice Guide</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the aromatic spices that make Ethiopian cuisine unique. From mild korerima to fiery mitmita.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl mx-auto mb-8"
        >
          <Card>
            <CardContent className="p-6">
              {/* Search Bar */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search spices (e.g., berbere, ቆረሪማ)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-10"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    <X className="h-4 w-4 text-muted-foreground" />
                  </button>
                )}
              </div>

              {/* Dish Type Filter */}
              <div>
                <p className="text-sm font-medium mb-2">Filter by Dish Type:</p>
                <div className="flex flex-wrap gap-2">
                  {dishTypes.map((dish) => (
                    <Button
                      key={dish}
                      onClick={() => setSelectedDish(dish)}
                      variant={selectedDish === dish ? 'default' : 'outline'}
                      size="sm"
                    >
                      {dish}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Spices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSpices.map((spice, index) => (
              <motion.div
                key={spice.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                layout
              >
                <Card 
                  className="h-full overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
                  onClick={() => setSelectedSpice(spice)}
                >
                  <div className="relative aspect-square overflow-hidden">
                    <ImageWithFallback
                      src={spice.image}
                      alt={spice.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-2 right-2">
                      <Badge className={getSpiceLevelColor(spice.spiceLevel)}>
                        <div className="flex items-center space-x-1">
                          {[...Array(getSpiceFlames(spice.spiceLevel))].map((_, i) => (
                            <Flame key={i} className="h-3 w-3" />
                          ))}
                        </div>
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-1">{spice.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{spice.amharicName}</p>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                      {spice.description}
                    </p>
                    <Button variant="ghost" size="sm" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                      <Info className="h-4 w-4 mr-2" />
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* No Results */}
        {filteredSpices.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-muted-foreground text-lg">No spices found matching your search.</p>
            <Button
              onClick={() => {
                setSearchQuery('');
                setSelectedDish('all');
              }}
              variant="outline"
              className="mt-4"
            >
              Clear Filters
            </Button>
          </motion.div>
        )}

        {/* Spice Detail Modal */}
        <Dialog open={selectedSpice !== null} onOpenChange={() => setSelectedSpice(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            {selectedSpice && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl">{selectedSpice.name}</DialogTitle>
                  <DialogDescription className="text-lg">{selectedSpice.amharicName}</DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4">
                  {/* Image */}
                  <div className="relative aspect-video overflow-hidden rounded-lg">
                    <ImageWithFallback
                      src={selectedSpice.image}
                      alt={selectedSpice.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Spice Level */}
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">Spice Level:</span>
                    <Badge className={getSpiceLevelColor(selectedSpice.spiceLevel)}>
                      <div className="flex items-center space-x-1">
                        {[...Array(getSpiceFlames(selectedSpice.spiceLevel))].map((_, i) => (
                          <Flame key={i} className="h-3 w-3" />
                        ))}
                        <span className="ml-1 capitalize">{selectedSpice.spiceLevel.replace('-', ' ')}</span>
                      </div>
                    </Badge>
                  </div>

                  {/* Description */}
                  <div>
                    <h4 className="font-semibold mb-2">About</h4>
                    <p className="text-muted-foreground">{selectedSpice.description}</p>
                  </div>

                  {/* Flavor Profile */}
                  <div>
                    <h4 className="font-semibold mb-2">Flavor Profile</h4>
                    <p className="text-muted-foreground">{selectedSpice.flavorProfile}</p>
                  </div>

                  {/* Common Uses */}
                  <div>
                    <h4 className="font-semibold mb-2">Common Uses</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedSpice.uses.map((use, index) => (
                        <Badge key={index} variant="secondary">{use}</Badge>
                      ))}
                    </div>
                  </div>

                  {/* Common In */}
                  <div>
                    <h4 className="font-semibold mb-2">Found In</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedSpice.commonIn.map((category, index) => (
                        <Badge key={index} variant="outline">{category}</Badge>
                      ))}
                    </div>
                  </div>

                  {/* Related Recipes */}
                  {selectedSpice.recipes.length > 0 && onViewRecipe && (
                    <div>
                      <h4 className="font-semibold mb-2">Try in These Recipes</h4>
                      <div className="space-y-2">
                        {selectedSpice.recipes.map((recipeId) => (
                          <Button
                            key={recipeId}
                            onClick={() => {
                              setSelectedSpice(null);
                              onViewRecipe(recipeId);
                            }}
                            variant="outline"
                            className="w-full"
                          >
                            View Recipe
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
