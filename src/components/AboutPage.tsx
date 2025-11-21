import { Coffee, Users, Star, Clock, Heart, Mail, Linkedin, Twitter } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AboutPageProps {
  onPageChange: (page: string) => void;
}

export function AboutPage({ onPageChange }: AboutPageProps) {
  const team = [
    {
      name: 'Meron Haile',
      role: 'Founder & Cultural Curator',
      bio: 'Ethiopian-American chef and cultural preservationist. Meron founded Korerima to share her grandmother\'s recipes with the world.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b192?w=300&h=300&fit=crop&crop=face',
      social: { linkedin: '#', twitter: '#' }
    },
    {
      name: 'Dawit Teshome',
      role: 'Head Chef & Recipe Developer',
      bio: 'Born in Addis Ababa, trained in traditional Ethiopian cooking. Dawit ensures all recipes honor authentic techniques and flavors.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
      social: { linkedin: '#', twitter: '#' }
    },
    {
      name: 'Almaz Kidane',
      role: 'Community Manager',
      bio: 'Food blogger and Ethiopian cuisine advocate. Almaz builds our community and connects traditional cooks with modern food lovers.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
      social: { linkedin: '#', twitter: '#' }
    },
    {
      name: 'Samuel Yemane',
      role: 'Lead Developer',
      bio: 'Software engineer and Ethiopian food enthusiast. Samuel builds the technology that connects people with traditional recipes.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
      social: { linkedin: '#', twitter: '#' }
    }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Cultural Heritage',
      description: 'Preserving and celebrating Ethiopian culinary traditions for future generations around the world.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building bridges between Ethiopian culture and global food lovers through shared meals and stories.'
    },
    {
      icon: Star,
      title: 'Authenticity',
      description: 'Every recipe honors traditional techniques and ingredients, ensuring authentic flavors in your kitchen.'
    },
    {
      icon: Coffee,
      title: 'Hospitality',
      description: 'Embracing the Ethiopian spirit of hospitality - every meal is an opportunity to welcome and nourish.'
    }
  ];

  const stats = [
    { number: '25K+', label: 'Community Members' },
    { number: '200+', label: 'Ethiopian Recipes' },
    { number: '500K+', label: 'Meals Shared' },
    { number: '1000+', label: 'Years of Tradition' }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="max-w-4xl mx-auto">
            <Coffee className="h-16 w-16 mx-auto mb-6 text-primary" />
            <h1 className="text-4xl md:text-6xl mb-6 text-foreground">About Korerima</h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              We're on a mission to transform how people cook by connecting them with recipes 
              that match their available ingredients, reducing food waste while making cooking 
              more accessible and enjoyable for everyone.
            </p>
            <Button 
              onClick={() => onPageChange('ingredients')}
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white"
            >
              Start Cooking Smarter
            </Button>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Our Story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl mb-6 text-foreground">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  RecipeMatch started in a small kitchen in San Francisco, where our founder Sarah 
                  was tired of letting fresh ingredients go to waste. Like many home cooks, she had 
                  a fridge full of ingredients but struggled to find recipes that used what she 
                  already had.
                </p>
                <p>
                  What began as a simple spreadsheet for tracking ingredients evolved into a passion 
                  project, then a startup with a clear mission: help people cook smarter, waste less, 
                  and discover the joy of creating delicious meals with what they have.
                </p>
                <p>
                  Today, RecipeMatch serves thousands of home cooks worldwide, helping them reduce 
                  food waste by 30% while discovering new favorite recipes. We're just getting started.
                </p>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop"
                alt="Fresh ingredients in a kitchen"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </motion.div>

        {/* Our Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-foreground">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These core principles guide everything we do at RecipeMatch
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <Card className="text-center h-full">
                  <CardContent className="p-6">
                    <value.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                    <h3 className="font-semibold mb-3">{value.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-foreground">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The passionate people behind RecipeMatch who are dedicated to revolutionizing home cooking
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <Card className="text-center">
                  <CardContent className="p-6">
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3 className="font-semibold mb-1">{member.name}</h3>
                    <p className="text-primary text-sm mb-3">{member.role}</p>
                    <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                      {member.bio}
                    </p>
                    <div className="flex justify-center space-x-2">
                      <a href={member.social.linkedin} className="text-muted-foreground hover:text-primary">
                        <Linkedin className="h-4 w-4" />
                      </a>
                      <a href={member.social.twitter} className="text-muted-foreground hover:text-primary">
                        <Twitter className="h-4 w-4" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <Mail className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
              <p className="text-muted-foreground mb-6">
                Have questions, suggestions, or just want to say hello? We'd love to hear from you!
              </p>
              <div className="space-y-3">
                <div>
                  <span className="font-medium">General Inquiries:</span>{' '}
                  <a href="mailto:hello@recipematch.com" className="text-primary hover:underline">
                    hello@recipematch.com
                  </a>
                </div>
                <div>
                  <span className="font-medium">Recipe Submissions:</span>{' '}
                  <a href="mailto:recipes@recipematch.com" className="text-primary hover:underline">
                    recipes@recipematch.com
                  </a>
                </div>
                <div>
                  <span className="font-medium">Support:</span>{' '}
                  <a href="mailto:support@recipematch.com" className="text-primary hover:underline">
                    support@recipematch.com
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}