import { ArrowRight, Coffee, Star, Utensils, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { motion } from 'motion/react';
import { RecipeCard } from './RecipeCard';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { featuredRecipes } from '../lib/data';

interface HomePageProps {
  onPageChange: (page: string) => void;
  onViewRecipe: (recipeId: string) => void;
  onToggleFavorite: (recipeId: string) => void;
}

export function HomePage({ onPageChange, onViewRecipe, onToggleFavorite }: HomePageProps) {
  const stats = [
    { icon: Coffee, label: 'Ethiopian Dishes', value: '200+', description: 'Authentic recipes' },
    { icon: Star, label: 'Spice Levels', value: '4', description: 'From mild to very spicy' },
    { icon: Utensils, label: 'Happy Cooks', value: '25K+', description: 'Community members' },
    { icon: Heart, label: 'Cultural Heritage', value: '1000+', description: 'Years of tradition' }
  ];

  const testimonials = [
    {
      name: 'Almaz Kidane',
      quote: 'Korerima brings my grandmother\'s recipes to life! Perfect for sharing our culture with my children.',
      rating: 5
    },
    {
      name: 'Daniel Thompson',
      quote: 'I fell in love with Ethiopian cuisine through Korerima. The spice levels help me find the perfect heat!',
      rating: 5
    },
    {
      name: 'Meron Haile',
      quote: 'Finally, a place to find authentic Ethiopian recipes with proper berbere measurements. Betam gobez!',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1550408427-02526c62ca94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb3JvJTIwd2F0JTIwZXRoaW9waWFuJTIwZm9vZHxlbnwxfHx8fDE3NTc0MDczMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Traditional Ethiopian meal with injera"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-6 text-white">
            Cook with Korerima: Recipes from Your Pantry
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            Enter ingredients for authentic Ethiopian dishes. Inspired by Ethiopia's spice and soul.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button
              onClick={() => onPageChange('ingredients')}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-full group"
            >
              Start Cooking
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-accent/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center p-6 hover:shadow-md transition-shadow">
                  <CardContent className="p-0">
                    <div className="mb-4">
                      <stat.icon className="h-8 w-8 mx-auto text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                    <div className="font-medium mb-1">{stat.label}</div>
                    <div className="text-sm text-muted-foreground">{stat.description}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Recipes Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl mb-4 text-foreground">Featured Ethiopian Dishes</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover authentic Ethiopian recipes from Doro Wat to fresh Injera
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredRecipes.map((recipe, index) => (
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
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-8"
          >
            <Button
              onClick={() => onPageChange('browse')}
              variant="outline"
              size="lg"
              className="group"
            >
              Browse All Recipes
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-accent/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl mb-4 text-foreground">What Our Community Says</h2>
            <p className="text-lg text-muted-foreground">
              Join thousands who celebrate Ethiopian cuisine with Korerima
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full">
                  <CardContent className="p-0">
                    <div className="flex mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <div key={i} className="h-4 w-4 text-yellow-400 fill-current">★</div>
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 italic">
                      "{testimonial.quote}"
                    </p>
                    <p className="font-medium text-foreground">— {testimonial.name}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl mb-6 text-foreground">
              Ready to Explore Ethiopian Flavors?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Start discovering authentic Ethiopian recipes with your pantry ingredients. 
              Join our community celebrating Ethiopia's culinary heritage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => onPageChange('ingredients')}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg group"
              >
                Find Recipes Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                onClick={() => onPageChange('browse')}
                variant="outline"
                size="lg"
                className="px-8 py-6 text-lg"
              >
                Browse Recipes
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}