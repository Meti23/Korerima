import { useState } from 'react';
import { Clock, Users, Star, Heart, CheckCircle, Flame } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Recipe } from '../lib/data';

interface RecipeCardProps {
  recipe: Recipe;
  onViewRecipe: (recipeId: string) => void;
  onToggleFavorite: (recipeId: string) => void;
  userIngredients?: string[];
  showMatchingIngredients?: boolean;
}

export function RecipeCard({
  recipe,
  onViewRecipe,
  onToggleFavorite,
  userIngredients = [],
  showMatchingIngredients = false
}: RecipeCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const matchingIngredients = showMatchingIngredients
    ? recipe.ingredients.filter(ingredient =>
        userIngredients.some(userIng =>
          ingredient.name.toLowerCase().includes(userIng.toLowerCase())
        )
      )
    : [];

  const matchPercentage = userIngredients.length > 0
    ? Math.round((matchingIngredients.length / recipe.ingredients.length) * 100)
    : 0;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSpiceLevelColor = (spiceLevel: string) => {
    switch (spiceLevel) {
      case 'mild': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'spicy': return 'bg-orange-100 text-orange-800';
      case 'very-spicy': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSpiceLevel = (level: string) => {
    switch (level) {
      case 'mild': return { text: 'Mild', flames: 1 };
      case 'medium': return { text: 'Medium', flames: 2 };
      case 'spicy': return { text: 'Spicy', flames: 3 };
      case 'very-spicy': return { text: 'Very Spicy', flames: 4 };
      default: return { text: 'Mild', flames: 1 };
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <Card className="h-full overflow-hidden bg-white shadow-sm hover:shadow-lg transition-all duration-300 border-border">
        <div className="relative aspect-[4/3] overflow-hidden">
          <ImageWithFallback
            src={recipe.image}
            alt={recipe.title}
            className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          
          {/* Favorite Button */}
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(recipe.id);
            }}
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-colors ${
              recipe.isFavorite
                ? 'bg-red-500/90 text-white'
                : 'bg-white/90 text-gray-600 hover:text-red-500'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Heart className={`h-4 w-4 ${recipe.isFavorite ? 'fill-current' : ''}`} />
          </motion.button>

          {/* Match Percentage */}
          {showMatchingIngredients && matchPercentage > 0 && (
            <div className="absolute top-3 left-3 bg-primary/90 text-white px-2 py-1 rounded-full text-sm font-medium">
              {matchPercentage}% match
            </div>
          )}

          {/* Difficulty Badge */}
          <div className="absolute bottom-3 left-3 flex space-x-1">
            <Badge className={getDifficultyColor(recipe.difficulty)}>
              {recipe.difficulty}
            </Badge>
            {recipe.spiceLevel && (
              <Badge className={getSpiceLevelColor(recipe.spiceLevel)}>
                <div className="flex items-center space-x-1">
                  <Flame className="h-3 w-3" />
                  <span>{getSpiceLevel(recipe.spiceLevel).text}</span>
                </div>
              </Badge>
            )}
          </div>
        </div>

        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors">
              {recipe.title}
            </h3>
          </div>

          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
            {recipe.description}
          </p>

          {/* Recipe Stats */}
          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{recipe.prepTime}m</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{recipe.servings}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 fill-current text-yellow-400" />
              <span>{recipe.rating}</span>
              <span className="text-xs">({recipe.ratingCount})</span>
            </div>
          </div>

          {/* Matching Ingredients */}
          {showMatchingIngredients && matchingIngredients.length > 0 && (
            <div className="mb-3">
              <p className="text-sm font-medium text-green-700 mb-1">
                You have {matchingIngredients.length} ingredients:
              </p>
              <div className="flex flex-wrap gap-1">
                {matchingIngredients.slice(0, 3).map((ingredient, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-1 bg-green-50 text-green-700 text-xs px-2 py-1 rounded-full"
                  >
                    <CheckCircle className="h-3 w-3" />
                    <span>{ingredient.name}</span>
                  </div>
                ))}
                {matchingIngredients.length > 3 && (
                  <span className="text-xs text-green-700 px-2 py-1">
                    +{matchingIngredients.length - 3} more
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Dietary Tags */}
          {recipe.dietary.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {recipe.dietary.slice(0, 2).map((diet) => (
                <Badge key={diet} variant="secondary" className="text-xs">
                  {diet}
                </Badge>
              ))}
              {recipe.dietary.length > 2 && (
                <Badge variant="secondary" className="text-xs">
                  +{recipe.dietary.length - 2}
                </Badge>
              )}
            </div>
          )}

          <Button
            onClick={() => onViewRecipe(recipe.id)}
            className="w-full bg-primary hover:bg-primary/90 text-white"
            size="sm"
          >
            View Recipe
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}