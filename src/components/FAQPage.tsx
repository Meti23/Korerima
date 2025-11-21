import { useState } from 'react';
import { ChevronDown, ChevronUp, Search, MessageCircle, Mail } from 'lucide-react';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';

interface FAQPageProps {
  onPageChange: (page: string) => void;
}

export function FAQPage({ onPageChange }: FAQPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const faqs = [
    {
      category: 'Getting Started',
      questions: [
        {
          question: 'How does RecipeMatch work?',
          answer: 'RecipeMatch helps you find recipes based on ingredients you already have. Simply enter your available ingredients, and our algorithm will suggest recipes that use those ingredients, ranked by how many you already have.'
        },
        {
          question: 'Do I need to create an account to use RecipeMatch?',
          answer: 'No! You can search for recipes by ingredients without an account. However, creating an account allows you to save favorite recipes, create collections, and get personalized recommendations.'
        },
        {
          question: 'Is RecipeMatch free to use?',
          answer: 'Yes, RecipeMatch is completely free to use. All our basic features including ingredient-based search, recipe browsing, and favorites are available at no cost.'
        }
      ]
    },
    {
      category: 'Using the App',
      questions: [
        {
          question: 'How accurate are the ingredient matches?',
          answer: 'Our ingredient matching system is designed to be flexible and intelligent. It can recognize variations in ingredient names and will suggest recipes even if you don\'t have every single ingredient. We show you the percentage match for each recipe.'
        },
        {
          question: 'Can I filter recipes by dietary restrictions?',
          answer: 'Absolutely! You can filter recipes by various dietary preferences including vegetarian, vegan, gluten-free, dairy-free, keto, paleo, and more. These filters can be applied when searching by ingredients or browsing our recipe collection.'
        },
        {
          question: 'How do I save recipes for later?',
          answer: 'Click the heart icon on any recipe card or recipe detail page to add it to your favorites. You need to be signed in to save recipes. You can view all your saved recipes in your profile under the "Favorites" tab.'
        },
        {
          question: 'Can I scale recipes for different serving sizes?',
          answer: 'Yes! On each recipe detail page, you can adjust the serving size using the + and - buttons. All ingredient quantities will automatically scale accordingly.'
        }
      ]
    },
    {
      category: 'Recipes & Content',
      questions: [
        {
          question: 'Where do your recipes come from?',
          answer: 'Our recipes are curated by professional chefs and experienced home cooks. Every recipe is tested to ensure it works as described. We also accept community submissions that go through our quality review process.'
        },
        {
          question: 'How often do you add new recipes?',
          answer: 'We add approximately 100+ new recipes each week. Our team is constantly working to expand our recipe database with seasonal dishes, trending cuisines, and user-requested recipes.'
        },
        {
          question: 'Can I submit my own recipes?',
          answer: 'Yes! We welcome recipe submissions from our community. You can submit recipes through your profile or by emailing us at recipes@recipematch.com. All submissions are reviewed before being published.'
        },
        {
          question: 'Are nutritional information accurate?',
          answer: 'We provide estimated nutritional information calculated from our ingredient database. While we strive for accuracy, these should be considered estimates. Always consult with a healthcare provider for specific dietary needs.'
        }
      ]
    },
    {
      category: 'Account & Privacy',
      questions: [
        {
          question: 'What information do you collect?',
          answer: 'We only collect essential information to provide our service: email, name, and your recipe interactions (favorites, searches). We never share your personal data with third parties. See our Privacy Policy for full details.'
        },
        {
          question: 'How do I delete my account?',
          answer: 'You can delete your account at any time from your profile settings. Go to Profile > Settings > Account Settings and click "Delete Account". This action is permanent and cannot be undone.'
        },
        {
          question: 'Can I change my email address?',
          answer: 'Currently, email addresses cannot be changed directly. Please contact our support team at support@recipematch.com and we\'ll help you update your email address.'
        }
      ]
    },
    {
      category: 'Technical Issues',
      questions: [
        {
          question: 'The app is running slowly. What can I do?',
          answer: 'Try refreshing your browser or clearing your browser cache. If you\'re on mobile, make sure you have a stable internet connection. If problems persist, please contact our support team.'
        },
        {
          question: 'I found a bug. How do I report it?',
          answer: 'We appreciate bug reports! Please email us at support@recipematch.com with a description of the issue, what you were doing when it occurred, and your browser/device information.'
        },
        {
          question: 'Why can\'t I see some recipe images?',
          answer: 'Image loading issues are usually temporary. Try refreshing the page or checking your internet connection. If specific images consistently fail to load, please let us know.'
        }
      ]
    }
  ];

  const filteredFAQs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      faq =>
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl mb-4 text-foreground">Frequently Asked Questions</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about RecipeMatch. Can't find what you're looking for? 
            Contact our support team.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative mb-8"
        >
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search frequently asked questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 h-12 text-lg"
          />
        </motion.div>

        {/* FAQ Categories */}
        <div className="space-y-6">
          {filteredFAQs.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <h2 className="text-2xl font-semibold mb-4 text-foreground">{category.category}</h2>
              <div className="space-y-3">
                {category.questions.map((faq, faqIndex) => {
                  const globalIndex = categoryIndex * 100 + faqIndex; // Unique index across all FAQs
                  const isOpen = openFAQ === globalIndex;
                  
                  return (
                    <Card key={faqIndex} className="overflow-hidden">
                      <button
                        onClick={() => toggleFAQ(globalIndex)}
                        className="w-full text-left p-6 hover:bg-accent/50 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium pr-4">{faq.question}</h3>
                          {isOpen ? (
                            <ChevronUp className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                          )}
                        </div>
                      </button>
                      
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <CardContent className="pt-0 pb-6 px-6">
                              <p className="text-muted-foreground leading-relaxed">
                                {faq.answer}
                              </p>
                            </CardContent>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Card>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredFAQs.length === 0 && searchTerm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-12"
          >
            <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No results found</h3>
            <p className="text-muted-foreground mb-6">
              We couldn't find any FAQs matching "{searchTerm}". Try different keywords or contact our support team.
            </p>
            <Button variant="outline" onClick={() => setSearchTerm('')}>
              Clear Search
            </Button>
          </motion.div>
        )}

        {/* Contact Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12"
        >
          <Card>
            <CardContent className="p-8 text-center">
              <MessageCircle className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h2 className="text-2xl font-semibold mb-4">Still have questions?</h2>
              <p className="text-muted-foreground mb-6">
                Can't find the answer you're looking for? Our support team is here to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-primary hover:bg-primary/90 text-white">
                  <Mail className="h-4 w-4 mr-2" />
                  Contact Support
                </Button>
                <Button variant="outline" onClick={() => onPageChange('about')}>
                  Learn More About Us
                </Button>
              </div>
              <div className="mt-6 text-sm text-muted-foreground">
                <p>Email us at <a href="mailto:support@recipematch.com" className="text-primary hover:underline">support@recipematch.com</a></p>
                <p>We typically respond within 24 hours</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}