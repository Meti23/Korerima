import { Search, Home, ChefHat } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { motion } from 'motion/react';
import { useState } from 'react';

interface NotFoundPageProps {
  onPageChange: (page: string) => void;
}

export function NotFoundPage({ onPageChange }: NotFoundPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onPageChange('browse');
    }
  };

  const popularRecipes = [
    'Quick Veggie Stir-Fry',
    'Creamy Tomato Pasta',
    'Fresh Garden Salad',
    'Herb-Crusted Chicken'
  ];

  return (
    <div className="min-h-screen flex items-center justify-center py-8">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card>
            <CardContent className="p-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mb-8"
              >
                <ChefHat className="h-24 w-24 mx-auto text-primary/50" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
                <h2 className="text-3xl font-semibold mb-4 text-foreground">Recipe Not Found</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Oops! Looks like this recipe has gone missing from our kitchen. 
                  Let's help you find something delicious instead!
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="space-y-6"
              >
                {/* Search Form */}
                <form onSubmit={handleSearch} className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search for recipes..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 h-12"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary/90 text-white"
                    size="lg"
                  >
                    Search Recipes
                  </Button>
                </form>

                {/* Popular Recipes */}
                <div>
                  <p className="text-sm text-muted-foreground mb-3">Or try one of these popular recipes:</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {popularRecipes.map((recipe) => (
                      <button
                        key={recipe}
                        onClick={() => onPageChange('browse')}
                        className="text-sm px-3 py-1 bg-accent text-accent-foreground rounded-full hover:bg-accent/80 transition-colors"
                      >
                        {recipe}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Navigation Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button
                    onClick={() => onPageChange('home')}
                    variant="outline"
                    className="flex items-center gap-2"
                    size="lg"
                  >
                    <Home className="h-4 w-4" />
                    Back to Home
                  </Button>
                  <Button
                    onClick={() => onPageChange('ingredients')}
                    className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2"
                    size="lg"
                  >
                    <ChefHat className="h-4 w-4" />
                    Find by Ingredients
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="mt-8 pt-6 border-t border-border"
              >
                <p className="text-xs text-muted-foreground">
                  If you believe this page should exist, please{' '}
                  <button className="text-primary hover:underline">
                    contact our support team
                  </button>
                </p>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}