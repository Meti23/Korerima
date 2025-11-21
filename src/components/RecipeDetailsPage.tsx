import { useState } from 'react';
import { ArrowLeft, Clock, Users, Star, Heart, Share2, ChefHat, MessageCircle, CheckCircle, Download } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Textarea } from './ui/textarea';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { RecipeCard } from './RecipeCard';
import { featuredRecipes, Recipe } from '../lib/data';

interface RecipeDetailsPageProps {
  recipeId: string;
  onBack: () => void;
  onViewRecipe: (recipeId: string) => void;
  onToggleFavorite: (recipeId: string) => void;
}

export function RecipeDetailsPage({ recipeId, onBack, onViewRecipe, onToggleFavorite }: RecipeDetailsPageProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [servings, setServings] = useState(4);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [userHasRated, setUserHasRated] = useState(false);

  // Find the recipe (in real app, this would be a database lookup)
  const recipe = featuredRecipes.find(r => r.id === recipeId);
  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">Recipe not found</h2>
          <Button onClick={onBack}>Go Back</Button>
        </div>
      </div>
    );
  }

  const relatedRecipes = featuredRecipes.filter(r => 
    r.id !== recipeId && 
    (r.cuisine === recipe.cuisine || r.dietary.some(diet => recipe.dietary.includes(diet)))
  ).slice(0, 3);

  const scaledIngredients = recipe.ingredients.map(ingredient => ({
    ...ingredient,
    amount: (ingredient.amount * servings) / recipe.servings
  }));

  const toggleStepCompletion = (stepIndex: number) => {
    setCompletedSteps(prev => 
      prev.includes(stepIndex) 
        ? prev.filter(i => i !== stepIndex)
        : [...prev, stepIndex]
    );
  };

  const handleRating = (newRating: number) => {
    if (!userHasRated) {
      setRating(newRating);
      setUserHasRated(true);
    }
  };

  const generateShoppingList = () => {
    const missingIngredients = recipe.ingredients.filter(ingredient => 
      !['salt', 'pepper', 'water'].includes(ingredient.name.toLowerCase())
    );
    
    const shoppingList = missingIngredients.map(ingredient => 
      `• ${ingredient.amount} ${ingredient.unit} ${ingredient.name}`
    ).join('\n');
    
    const blob = new Blob([`Shopping List for ${recipe.title}\n\n${shoppingList}`], 
      { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${recipe.title.replace(/\s+/g, '_')}_shopping_list.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const mockComments = [
    {
      id: 1,
      author: 'Emma K.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b192?w=40&h=40&fit=crop&crop=face',
      rating: 5,
      comment: 'Absolutely delicious! Made this for dinner last night and my family loved it.',
      date: '2 days ago'
    },
    {
      id: 2,
      author: 'Mike R.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      rating: 4,
      comment: 'Great recipe! I added some extra herbs and it turned out amazing.',
      date: '1 week ago'
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <Button onClick={onBack} variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Results
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Recipe Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-6">
                <ImageWithFallback
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl md:text-4xl mb-2 text-foreground">{recipe.title}</h1>
                  <p className="text-muted-foreground text-lg">{recipe.description}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    onClick={() => onToggleFavorite(recipe.id)}
                    variant="outline"
                    size="sm"
                    className={recipe.isFavorite ? 'text-red-500' : ''}
                  >
                    <Heart className={`h-4 w-4 ${recipe.isFavorite ? 'fill-current' : ''}`} />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Recipe Stats */}
              <div className="flex flex-wrap items-center gap-6 mb-4">
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">{recipe.prepTime} minutes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">{recipe.servings} servings</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="font-medium">{recipe.rating}</span>
                  <span className="text-muted-foreground">({recipe.ratingCount} reviews)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ChefHat className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium capitalize">{recipe.difficulty}</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">{recipe.cuisine}</Badge>
                {recipe.dietary.map((diet) => (
                  <Badge key={diet} variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    {diet}
                  </Badge>
                ))}
                {recipe.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </motion.div>

            {/* Ingredients Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-8"
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Ingredients</CardTitle>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <label className="text-sm">Servings:</label>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setServings(Math.max(1, servings - 1))}
                        >
                          -
                        </Button>
                        <span className="font-medium px-2">{servings}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setServings(servings + 1)}
                        >
                          +
                        </Button>
                      </div>
                      <Button onClick={generateShoppingList} variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Shopping List
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {scaledIngredients.map((ingredient, index) => (
                      <div key={index} className="flex items-center space-x-3 p-2 rounded-md hover:bg-accent/50 transition-colors">
                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                        <span className="font-medium">
                          {ingredient.amount % 1 === 0 ? ingredient.amount : ingredient.amount.toFixed(1)} {ingredient.unit}
                        </span>
                        <span>{ingredient.name}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Instructions Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <Card>
                <CardHeader>
                  <CardTitle>Instructions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recipe.instructions.map((instruction, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className={`flex items-start space-x-4 p-4 rounded-lg border transition-colors ${
                          completedSteps.includes(index) 
                            ? 'bg-green-50 border-green-200' 
                            : 'bg-white border-border hover:bg-accent/30'
                        }`}
                      >
                        <button
                          onClick={() => toggleStepCompletion(index)}
                          className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${
                            completedSteps.includes(index)
                              ? 'bg-green-500 border-green-500 text-white'
                              : 'border-muted-foreground hover:border-primary'
                          }`}
                        >
                          {completedSteps.includes(index) ? (
                            <CheckCircle className="h-4 w-4" />
                          ) : (
                            <span className="text-sm font-medium">{index + 1}</span>
                          )}
                        </button>
                        <p className={`flex-1 leading-relaxed ${
                          completedSteps.includes(index) ? 'line-through text-muted-foreground' : ''
                        }`}>
                          {instruction}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Comments Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-8"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MessageCircle className="h-5 w-5" />
                    <span>Reviews & Comments</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Rating Form */}
                  {!userHasRated && (
                    <div className="mb-6 p-4 bg-accent/30 rounded-lg">
                      <h4 className="font-medium mb-3">Rate this recipe</h4>
                      <div className="flex items-center space-x-2 mb-3">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => handleRating(star)}
                            className={`h-6 w-6 transition-colors ${
                              star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                            }`}
                          >
                            ★
                          </button>
                        ))}
                      </div>
                      <Textarea
                        placeholder="Share your thoughts about this recipe..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="mb-3"
                      />
                      <Button 
                        onClick={() => setUserHasRated(true)}
                        disabled={rating === 0}
                        size="sm"
                      >
                        Submit Review
                      </Button>
                    </div>
                  )}

                  {/* Comments List */}
                  <div className="space-y-4">
                    {mockComments.map((comment) => (
                      <div key={comment.id} className="flex space-x-3 p-4 bg-accent/20 rounded-lg">
                        <ImageWithFallback
                          src={comment.avatar}
                          alt={comment.author}
                          className="w-10 h-10 rounded-full"
                        />
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium">{comment.author}</span>
                            <div className="flex">
                              {[...Array(comment.rating)].map((_, i) => (
                                <Star key={i} className="h-3 w-3 text-yellow-400 fill-current" />
                              ))}
                            </div>
                            <span className="text-xs text-muted-foreground">{comment.date}</span>
                          </div>
                          <p className="text-sm">{comment.comment}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Nutrition Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Nutrition Information</CardTitle>
                  <p className="text-sm text-muted-foreground">Per serving</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Calories</span>
                      <span className="font-medium">{recipe.nutrition.calories}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Carbohydrates</span>
                      <span className="font-medium">{recipe.nutrition.carbs}g</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Protein</span>
                      <span className="font-medium">{recipe.nutrition.protein}g</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Fat</span>
                      <span className="font-medium">{recipe.nutrition.fat}g</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recipe Author */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Recipe by</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <ChefHat className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{recipe.author}</p>
                      <p className="text-sm text-muted-foreground">Professional Chef</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Related Recipes */}
            {relatedRecipes.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Related Recipes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {relatedRecipes.map((relatedRecipe) => (
                        <div key={relatedRecipe.id} className="group cursor-pointer">
                          <div
                            onClick={() => onViewRecipe(relatedRecipe.id)}
                            className="flex items-center space-x-3 p-2 rounded-md hover:bg-accent/50 transition-colors"
                          >
                            <ImageWithFallback
                              src={relatedRecipe.image}
                              alt={relatedRecipe.title}
                              className="w-12 h-12 rounded-md object-cover"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate group-hover:text-primary transition-colors">
                                {relatedRecipe.title}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {relatedRecipe.prepTime}m • {relatedRecipe.servings} servings
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}