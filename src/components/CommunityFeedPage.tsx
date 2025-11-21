import { useState } from 'react';
import { ThumbsUp, MessageCircle, TrendingUp, Clock, Filter, Award } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { featuredRecipes } from '../lib/data';

interface CommunityFeedPageProps {
  onViewRecipe: (recipeId: string) => void;
}

interface CommunityRecipe {
  id: string;
  recipeData: typeof featuredRecipes[0];
  author: {
    name: string;
    avatar: string;
  };
  upvotes: number;
  comments: number;
  isUpvoted: boolean;
  isFeatured: boolean;
  postedAt: Date;
}

export function CommunityFeedPage({ onViewRecipe }: CommunityFeedPageProps) {
  // Mock community recipes (in real app, these would come from API)
  const [communityRecipes, setCommunityRecipes] = useState<CommunityRecipe[]>([
    {
      id: '1',
      recipeData: featuredRecipes[0],
      author: { name: 'Almaz Kidane', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b192?w=150&h=150&fit=crop&crop=face' },
      upvotes: 247,
      comments: 32,
      isUpvoted: false,
      isFeatured: true,
      postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    },
    {
      id: '2',
      recipeData: featuredRecipes[1],
      author: { name: 'Meron Haile', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face' },
      upvotes: 189,
      comments: 21,
      isUpvoted: true,
      isFeatured: false,
      postedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
    },
    {
      id: '3',
      recipeData: featuredRecipes[2],
      author: { name: 'Dawit Teshome', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face' },
      upvotes: 156,
      comments: 18,
      isUpvoted: false,
      isFeatured: false,
      postedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
    },
    {
      id: '4',
      recipeData: featuredRecipes[3],
      author: { name: 'Tsige Gebre', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face' },
      upvotes: 203,
      comments: 27,
      isUpvoted: false,
      isFeatured: false,
      postedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
    },
    {
      id: '5',
      recipeData: featuredRecipes[4],
      author: { name: 'Rahel Solomon', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face' },
      upvotes: 134,
      comments: 14,
      isUpvoted: false,
      isFeatured: false,
      postedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    },
    {
      id: '6',
      recipeData: featuredRecipes[5],
      author: { name: 'Samuel Yemane', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' },
      upvotes: 312,
      comments: 45,
      isUpvoted: true,
      isFeatured: true,
      postedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
    }
  ]);

  const [activeTab, setActiveTab] = useState('trending');

  // Handle upvote
  const handleUpvote = (recipeId: string) => {
    setCommunityRecipes(recipes =>
      recipes.map(recipe =>
        recipe.id === recipeId
          ? {
              ...recipe,
              isUpvoted: !recipe.isUpvoted,
              upvotes: recipe.isUpvoted ? recipe.upvotes - 1 : recipe.upvotes + 1
            }
          : recipe
      )
    );
  };

  // Format time ago
  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return 'Yesterday';
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
    return `${Math.floor(diffInDays / 30)} months ago`;
  };

  // Sort recipes based on active tab
  const getSortedRecipes = () => {
    let sorted = [...communityRecipes];
    
    switch (activeTab) {
      case 'trending':
        return sorted.sort((a, b) => b.upvotes - a.upvotes);
      case 'newest':
        return sorted.sort((a, b) => b.postedAt.getTime() - a.postedAt.getTime());
      case 'authentic':
        return sorted.filter(r => r.recipeData.cuisine === 'Ethiopian');
      default:
        return sorted;
    }
  };

  const sortedRecipes = getSortedRecipes();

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
          <h1 className="text-4xl md:text-5xl mb-4 text-foreground">Community Recipes</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover and share Ethiopian recipes from our vibrant community of home cooks
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-md mx-auto mb-8"
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="trending">
                <TrendingUp className="h-4 w-4 mr-2" />
                Trending
              </TabsTrigger>
              <TabsTrigger value="newest">
                <Clock className="h-4 w-4 mr-2" />
                Newest
              </TabsTrigger>
              <TabsTrigger value="authentic">
                <Award className="h-4 w-4 mr-2" />
                Authentic
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </motion.div>

        {/* Recipe Feed */}
        <div className="max-w-3xl mx-auto space-y-6">
          <AnimatePresence mode="popLayout">
            {sortedRecipes.map((communityRecipe, index) => (
              <motion.div
                key={communityRecipe.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                layout
              >
                <Card className="overflow-hidden hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-0">
                    {/* Author Info */}
                    <div className="p-4 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarImage src={communityRecipe.author.avatar} alt={communityRecipe.author.name} />
                          <AvatarFallback>{communityRecipe.author.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{communityRecipe.author.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {getTimeAgo(communityRecipe.postedAt)}
                          </p>
                        </div>
                      </div>
                      {communityRecipe.isFeatured && (
                        <Badge className="bg-primary text-white">
                          <Award className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                    </div>

                    {/* Recipe Image */}
                    <div
                      className="relative aspect-[16/10] overflow-hidden cursor-pointer group"
                      onClick={() => onViewRecipe(communityRecipe.recipeData.id)}
                    >
                      <ImageWithFallback
                        src={communityRecipe.recipeData.image}
                        alt={communityRecipe.recipeData.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Recipe Info */}
                    <div className="p-4">
                      <h3
                        className="text-xl font-semibold mb-2 cursor-pointer hover:text-primary transition-colors"
                        onClick={() => onViewRecipe(communityRecipe.recipeData.id)}
                      >
                        {communityRecipe.recipeData.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                        {communityRecipe.recipeData.description}
                      </p>

                      {/* Recipe Meta */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary">
                          ⏱ {communityRecipe.recipeData.prepTime} min
                        </Badge>
                        <Badge variant="secondary">
                          🍽 {communityRecipe.recipeData.servings} servings
                        </Badge>
                        {communityRecipe.recipeData.spiceLevel && (
                          <Badge variant="secondary" className="capitalize">
                            🌶 {communityRecipe.recipeData.spiceLevel.replace('-', ' ')}
                          </Badge>
                        )}
                        {communityRecipe.recipeData.dietary.slice(0, 2).map((diet) => (
                          <Badge key={diet} variant="outline" className="capitalize">
                            {diet}
                          </Badge>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-between pt-3 border-t border-border">
                        <div className="flex items-center space-x-4">
                          <motion.button
                            onClick={() => handleUpvote(communityRecipe.id)}
                            className={`flex items-center space-x-2 transition-colors ${
                              communityRecipe.isUpvoted
                                ? 'text-primary'
                                : 'text-muted-foreground hover:text-primary'
                            }`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <ThumbsUp
                              className={`h-5 w-5 ${communityRecipe.isUpvoted ? 'fill-current' : ''}`}
                            />
                            <span className="font-medium">{communityRecipe.upvotes}</span>
                          </motion.button>

                          <button
                            onClick={() => onViewRecipe(communityRecipe.recipeData.id)}
                            className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                          >
                            <MessageCircle className="h-5 w-5" />
                            <span className="font-medium">{communityRecipe.comments}</span>
                          </button>
                        </div>

                        <Button
                          onClick={() => onViewRecipe(communityRecipe.recipeData.id)}
                          variant="ghost"
                          size="sm"
                        >
                          View Recipe
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8"
        >
          <Button variant="outline" size="lg">
            Load More Recipes
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
