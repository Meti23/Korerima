import { useState, useMemo } from 'react';
import { Search, Filter, TrendingUp, Clock, Users, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { RecipeCard } from './RecipeCard';
import { featuredRecipes, cuisineTypes, dietaryOptions } from '../lib/data';

interface BrowsePageProps {
  onViewRecipe: (recipeId: string) => void;
  onToggleFavorite: (recipeId: string) => void;
}

export function BrowsePage({ onViewRecipe, onToggleFavorite }: BrowsePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [filterCuisine, setFilterCuisine] = useState('all');
  const [filterDietary, setFilterDietary] = useState('all');
  const [filterDifficulty, setFilterDifficulty] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Recipes', count: featuredRecipes.length },
    { id: 'breakfast', name: 'Breakfast', count: 12 },
    { id: 'lunch', name: 'Lunch', count: 18 },
    { id: 'dinner', name: 'Dinner', count: 24 },
    { id: 'dessert', name: 'Desserts', count: 8 },
    { id: 'snacks', name: 'Snacks', count: 6 }
  ];

  const trendingSearches = [
    'pasta recipes', 'healthy meals', 'chicken dishes', 'vegetarian', 'quick dinner', 'asian cuisine'
  ];

  // Filter and sort recipes
  const filteredRecipes = useMemo(() => {
    let filtered = [...featuredRecipes];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(recipe =>
        recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.ingredients.some(ingredient =>
          ingredient.name.toLowerCase().includes(searchQuery.toLowerCase())
        ) ||
        recipe.tags.some(tag =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      // In a real app, recipes would have category tags
      filtered = filtered.filter(recipe =>
        recipe.tags.includes(selectedCategory) || 
        recipe.title.toLowerCase().includes(selectedCategory)
      );
    }

    // Cuisine filter
    if (filterCuisine !== 'all') {
      filtered = filtered.filter(recipe => recipe.cuisine === filterCuisine);
    }

    // Dietary filter
    if (filterDietary !== 'all') {
      filtered = filtered.filter(recipe => recipe.dietary.includes(filterDietary));
    }

    // Difficulty filter
    if (filterDifficulty !== 'all') {
      filtered = filtered.filter(recipe => recipe.difficulty === filterDifficulty);
    }

    // Sort recipes
    switch (sortBy) {
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'time':
        filtered.sort((a, b) => a.prepTime - b.prepTime);
        break;
      case 'popular':
        filtered.sort((a, b) => b.ratingCount - a.ratingCount);
        break;
      case 'newest':
        // In a real app, this would sort by creation date
        filtered.reverse();
        break;
      default:
        // Keep default order for relevance
        break;
    }

    return filtered;
  }, [searchQuery, selectedCategory, filterCuisine, filterDietary, filterDifficulty, sortBy]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search is handled by the useMemo hook
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSortBy('relevance');
    setFilterCuisine('all');
    setFilterDietary('all');
    setFilterDifficulty('all');
    setSelectedCategory('all');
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
          <h1 className="text-4xl md:text-5xl mb-4 text-foreground">Browse Recipes</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover thousands of delicious recipes from around the world
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-2xl mx-auto mb-8"
        >
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search recipes, ingredients, or cuisines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 h-12 text-lg"
            />
          </form>

          {/* Trending Searches */}
          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground mb-2">Trending searches:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {trendingSearches.map((search) => (
                <button
                  key={search}
                  onClick={() => setSearchQuery(search)}
                  className="text-xs px-3 py-1 bg-accent text-accent-foreground rounded-full hover:bg-accent/80 transition-colors"
                >
                  {search}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Filter className="h-5 w-5" />
                    <span>Filters</span>
                  </CardTitle>
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    Clear All
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Categories */}
                <div>
                  <h4 className="font-medium mb-3">Categories</h4>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`w-full text-left p-2 rounded-md transition-colors ${
                          selectedCategory === category.id
                            ? 'bg-primary text-primary-foreground'
                            : 'hover:bg-accent'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm">{category.name}</span>
                          <span className="text-xs opacity-70">{category.count}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Cuisine */}
                <div>
                  <h4 className="font-medium mb-3">Cuisine</h4>
                  <Select value={filterCuisine} onValueChange={setFilterCuisine}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any cuisine" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any cuisine</SelectItem>
                      {cuisineTypes.map((cuisine) => (
                        <SelectItem key={cuisine} value={cuisine}>{cuisine}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Dietary */}
                <div>
                  <h4 className="font-medium mb-3">Dietary</h4>
                  <Select value={filterDietary} onValueChange={setFilterDietary}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any dietary" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any dietary</SelectItem>
                      {dietaryOptions.map((diet) => (
                        <SelectItem key={diet} value={diet}>{diet}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Difficulty */}
                <div>
                  <h4 className="font-medium mb-3">Difficulty</h4>
                  <Select value={filterDifficulty} onValueChange={setFilterDifficulty}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any difficulty</SelectItem>
                      <SelectItem value="easy">Easy</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Results Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6"
            >
              <div>
                <h2 className="text-xl font-semibold mb-2">
                  {filteredRecipes.length} Recipe{filteredRecipes.length !== 1 ? 's' : ''} Found
                </h2>
                {searchQuery && (
                  <p className="text-muted-foreground">
                    Showing results for "{searchQuery}"
                  </p>
                )}
              </div>

              <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                <span className="text-sm text-muted-foreground">Sort by:</span>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="time">Quickest</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </motion.div>

            {/* Active Filters */}
            {(searchQuery || selectedCategory !== 'all' || filterCuisine !== 'all' || filterDietary !== 'all' || filterDifficulty !== 'all') && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-wrap gap-2 mb-6"
              >
                {searchQuery && (
                  <Badge variant="secondary" className="gap-1">
                    Search: {searchQuery}
                    <button onClick={() => setSearchQuery('')} className="ml-1 hover:text-destructive">×</button>
                  </Badge>
                )}
                {selectedCategory !== 'all' && (
                  <Badge variant="secondary" className="gap-1">
                    Category: {categories.find(c => c.id === selectedCategory)?.name}
                    <button onClick={() => setSelectedCategory('all')} className="ml-1 hover:text-destructive">×</button>
                  </Badge>
                )}
                {filterCuisine !== 'all' && (
                  <Badge variant="secondary" className="gap-1">
                    Cuisine: {filterCuisine}
                    <button onClick={() => setFilterCuisine('all')} className="ml-1 hover:text-destructive">×</button>
                  </Badge>
                )}
                {filterDietary !== 'all' && (
                  <Badge variant="secondary" className="gap-1">
                    Dietary: {filterDietary}
                    <button onClick={() => setFilterDietary('all')} className="ml-1 hover:text-destructive">×</button>
                  </Badge>
                )}
                {filterDifficulty !== 'all' && (
                  <Badge variant="secondary" className="gap-1">
                    Difficulty: {filterDifficulty}
                    <button onClick={() => setFilterDifficulty('all')} className="ml-1 hover:text-destructive">×</button>
                  </Badge>
                )}
              </motion.div>
            )}

            {/* Recipe Grid */}
            {filteredRecipes.length > 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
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
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center py-12"
              >
                <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">No recipes found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search terms or filters
                </p>
                <Button onClick={clearFilters} variant="outline">
                  Clear Filters
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}