import { useState, useMemo } from 'react';
import { Plus, X, Search, Filter, Loader2, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { motion, AnimatePresence } from 'motion/react';
import { RecipeCard } from './RecipeCard';
import { featuredRecipes, ethiopianIngredients, cuisineTypes, dietaryOptions } from '../lib/data';

interface IngredientsPageProps {
  onViewRecipe: (recipeId: string) => void;
  onToggleFavorite: (recipeId: string) => void;
}

export function IngredientsPage({ onViewRecipe, onToggleFavorite }: IngredientsPageProps) {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [ingredientInput, setIngredientInput] = useState('');
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  
  // Filters
  const [cuisine, setCuisine] = useState<string>('all');
  const [dietary, setDietary] = useState<string>('all');
  const [maxPrepTime, setMaxPrepTime] = useState<string>('all');
  const [servings, setServings] = useState<string>('all');

  // Filter suggestions based on input
  const handleIngredientInputChange = (value: string) => {
    setIngredientInput(value);
    if (value.length > 0) {
      const suggestions = ethiopianIngredients.filter(ingredient =>
        ingredient.toLowerCase().includes(value.toLowerCase()) &&
        !selectedIngredients.includes(ingredient)
      );
      setFilteredSuggestions(suggestions.slice(0, 8));
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  // Add ingredient
  const addIngredient = (ingredient: string) => {
    if (!selectedIngredients.includes(ingredient)) {
      setSelectedIngredients([...selectedIngredients, ingredient]);
    }
    setIngredientInput('');
    setShowSuggestions(false);
  };

  // Remove ingredient
  const removeIngredient = (ingredient: string) => {
    setSelectedIngredients(selectedIngredients.filter(item => item !== ingredient));
  };

  // Handle form submission
  const handleSearch = async () => {
    if (selectedIngredients.length === 0) return;
    
    setIsLoading(true);
    setHasSearched(false);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    setHasSearched(true);
  };

  // Filter recipes based on ingredients and filters
  const filteredRecipes = useMemo(() => {
    if (!hasSearched || selectedIngredients.length === 0) return [];
    
    return featuredRecipes.filter(recipe => {
      // Check ingredient match
      const matchingIngredients = recipe.ingredients.filter(ingredient =>
        selectedIngredients.some(userIng =>
          ingredient.name.toLowerCase().includes(userIng.toLowerCase())
        )
      );
      
      if (matchingIngredients.length === 0) return false;
      
      // Apply filters
      if (cuisine !== 'all' && recipe.cuisine !== cuisine) return false;
      if (dietary !== 'all' && !recipe.dietary.includes(dietary)) return false;
      if (maxPrepTime !== 'all') {
        const maxTime = parseInt(maxPrepTime);
        if (recipe.prepTime > maxTime) return false;
      }
      if (servings !== 'all') {
        const servingRange = servings.split('-');
        if (servingRange.length === 2) {
          const min = parseInt(servingRange[0]);
          const max = parseInt(servingRange[1]);
          if (recipe.servings < min || recipe.servings > max) return false;
        }
      }
      
      return true;
    }).sort((a, b) => {
      // Sort by ingredient match percentage
      const aMatches = a.ingredients.filter(ingredient =>
        selectedIngredients.some(userIng =>
          ingredient.name.toLowerCase().includes(userIng.toLowerCase())
        )
      ).length;
      const bMatches = b.ingredients.filter(ingredient =>
        selectedIngredients.some(userIng =>
          ingredient.name.toLowerCase().includes(userIng.toLowerCase())
        )
      ).length;
      
      return (bMatches / b.ingredients.length) - (aMatches / a.ingredients.length);
    });
  }, [selectedIngredients, cuisine, dietary, maxPrepTime, servings, hasSearched]);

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
          <h1 className="text-4xl md:text-5xl mb-4 text-foreground">Find Ethiopian Recipes by Ingredients</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Enter your pantry ingredients and discover authentic Ethiopian dishes you can make right now
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Ingredients Input Section */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Search className="h-5 w-5" />
                      <span>Your Ingredients</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {/* Ingredient Input */}
                    <div className="relative mb-4">
                      <Input
                        type="text"
                        placeholder="Type an ingredient (e.g., berbere, teff, onions)..."
                        value={ingredientInput}
                        onChange={(e) => handleIngredientInputChange(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && ingredientInput.trim()) {
                            addIngredient(ingredientInput.trim());
                          }
                        }}
                        className="pr-12"
                      />
                      <Button
                        size="sm"
                        onClick={() => ingredientInput.trim() && addIngredient(ingredientInput.trim())}
                        className="absolute right-1 top-1 bottom-1 px-3"
                        disabled={!ingredientInput.trim()}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>

                      {/* Suggestions Dropdown */}
                      <AnimatePresence>
                        {showSuggestions && filteredSuggestions.length > 0 && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute top-full left-0 right-0 bg-white border border-border rounded-md shadow-lg z-10 mt-1"
                          >
                            {filteredSuggestions.map((suggestion) => (
                              <button
                                key={suggestion}
                                onClick={() => addIngredient(suggestion)}
                                className="w-full text-left px-4 py-2 hover:bg-accent transition-colors"
                              >
                                {suggestion}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Selected Ingredients */}
                    <div className="mb-6">
                      <AnimatePresence>
                        {selectedIngredients.map((ingredient) => (
                          <motion.div
                            key={ingredient}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="inline-block mr-2 mb-2"
                          >
                            <Badge variant="secondary" className="px-3 py-2 text-sm">
                              {ingredient}
                              <button
                                onClick={() => removeIngredient(ingredient)}
                                className="ml-2 hover:text-destructive"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </Badge>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                      
                      {selectedIngredients.length === 0 && (
                        <p className="text-muted-foreground text-sm">
                          No ingredients selected yet. Start typing to add ingredients.
                        </p>
                      )}
                    </div>

                    {/* Search Button */}
                    <Button
                      onClick={handleSearch}
                      disabled={selectedIngredients.length === 0 || isLoading}
                      className="w-full bg-primary hover:bg-primary/90 text-white"
                      size="lg"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Finding Recipes...
                        </>
                      ) : (
                        'Find Recipes'
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Filter className="h-5 w-5" />
                      <span>Filters</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Cuisine Filter */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Cuisine</label>
                      <Select value={cuisine} onValueChange={setCuisine}>
                        <SelectTrigger>
                          <SelectValue placeholder="Any cuisine" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Any cuisine</SelectItem>
                          {cuisineTypes.map((type) => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Dietary Filter */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Dietary</label>
                      <Select value={dietary} onValueChange={setDietary}>
                        <SelectTrigger>
                          <SelectValue placeholder="Any dietary" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Any dietary</SelectItem>
                          {dietaryOptions.map((option) => (
                            <SelectItem key={option} value={option}>{option}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Prep Time Filter */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Max Prep Time</label>
                      <Select value={maxPrepTime} onValueChange={setMaxPrepTime}>
                        <SelectTrigger>
                          <SelectValue placeholder="Any time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Any time</SelectItem>
                          <SelectItem value="15">Under 15 min</SelectItem>
                          <SelectItem value="30">Under 30 min</SelectItem>
                          <SelectItem value="60">Under 1 hour</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Servings Filter */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Servings</label>
                      <Select value={servings} onValueChange={setServings}>
                        <SelectTrigger>
                          <SelectValue placeholder="Any servings" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Any servings</SelectItem>
                          <SelectItem value="1-2">1-2 people</SelectItem>
                          <SelectItem value="3-4">3-4 people</SelectItem>
                          <SelectItem value="5-8">5+ people</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>

          {/* Results Section */}
          {hasSearched && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-8"
            >
              {filteredRecipes.length > 0 ? (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-semibold">
                      Found {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? 's' : ''}
                    </h2>
                    <p className="text-muted-foreground">
                      Showing recipes you can make with your ingredients
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredRecipes.map((recipe, index) => (
                      <motion.div
                        key={recipe.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <RecipeCard
                          recipe={recipe}
                          onViewRecipe={onViewRecipe}
                          onToggleFavorite={onToggleFavorite}
                          userIngredients={selectedIngredients}
                          showMatchingIngredients={true}
                        />
                      </motion.div>
                    ))}
                  </div>
                </>
              ) : (
                <Card className="p-8 text-center">
                  <CardContent className="p-0">
                    <AlertCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-xl font-semibold mb-2">No recipes found</h3>
                    <p className="text-muted-foreground mb-4">
                      We couldn't find any recipes with your current ingredients and filters.
                    </p>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Try these alternatives:</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Remove some filters to see more results</li>
                        <li>• Add more common ingredients like onion, garlic, or tomato</li>
                        <li>• Try different ingredient combinations</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}