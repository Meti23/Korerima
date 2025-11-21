import { useState, useEffect } from 'react';
import { Toaster } from './components/ui/sonner';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { IngredientsPage } from './components/IngredientsPage';
import { RecipeDetailsPage } from './components/RecipeDetailsPage';
import { BrowsePage } from './components/BrowsePage';
import { ProfilePage } from './components/ProfilePage';
import { AboutPage } from './components/AboutPage';
import { FAQPage } from './components/FAQPage';
import { NotFoundPage } from './components/NotFoundPage';
import { AuthModal } from './components/AuthModal';
import { SpiceGuidePage } from './components/SpiceGuidePage';
import { RecipeSubmissionPage } from './components/RecipeSubmissionPage';
import { MySavedRecipesPage } from './components/MySavedRecipesPage';
import { CommunityFeedPage } from './components/CommunityFeedPage';
import { featuredRecipes } from './lib/data';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [recipes, setRecipes] = useState(featuredRecipes);

  // Initialize app and check for existing session
  useEffect(() => {
    // In a real app, this would check for existing auth tokens
    const savedSession = localStorage.getItem('recipematch_session');
    if (savedSession) {
      setIsLoggedIn(true);
    }

    // Handle browser back/forward buttons
    const handlePopState = () => {
      // In a real app, this would handle URL routing
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    setSelectedRecipeId(null);
    
    // Close auth modal if open
    if (showAuthModal) {
      setShowAuthModal(false);
    }
  };

  const handleViewRecipe = (recipeId: string) => {
    setSelectedRecipeId(recipeId);
    setCurrentPage('recipe-details');
  };

  const handleToggleFavorite = (recipeId: string) => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }

    setRecipes(prevRecipes => 
      prevRecipes.map(recipe => 
        recipe.id === recipeId 
          ? { ...recipe, isFavorite: !recipe.isFavorite }
          : recipe
      )
    );

    // In a real app, this would also update the backend
  };

  const handleLogin = (email: string, password: string) => {
    // In a real app, this would make an API call to authenticate
    setIsLoggedIn(true);
    localStorage.setItem('recipematch_session', 'true');
    setShowAuthModal(false);
  };

  const handleAuthClick = () => {
    setShowAuthModal(true);
  };

  const handleBackFromRecipe = () => {
    setCurrentPage('home');
    setSelectedRecipeId(null);
  };

  // Render current page
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onPageChange={handlePageChange}
            onViewRecipe={handleViewRecipe}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      
      case 'ingredients':
        return (
          <IngredientsPage
            onViewRecipe={handleViewRecipe}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      
      case 'browse':
        return (
          <BrowsePage
            onViewRecipe={handleViewRecipe}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      
      case 'favorites':
        if (!isLoggedIn) {
          setShowAuthModal(true);
          return (
            <HomePage
              onPageChange={handlePageChange}
              onViewRecipe={handleViewRecipe}
              onToggleFavorite={handleToggleFavorite}
            />
          );
        }
        return (
          <ProfilePage
            onViewRecipe={handleViewRecipe}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      
      case 'profile':
        if (!isLoggedIn) {
          setShowAuthModal(true);
          return (
            <HomePage
              onPageChange={handlePageChange}
              onViewRecipe={handleViewRecipe}
              onToggleFavorite={handleToggleFavorite}
            />
          );
        }
        return (
          <ProfilePage
            onViewRecipe={handleViewRecipe}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      
      case 'spice-guide':
        return <SpiceGuidePage onViewRecipe={handleViewRecipe} />;
      
      case 'submit-recipe':
        return (
          <RecipeSubmissionPage
            isLoggedIn={isLoggedIn}
            onAuthClick={handleAuthClick}
            onSubmitSuccess={() => handlePageChange('community')}
          />
        );
      
      case 'my-recipes':
        return (
          <MySavedRecipesPage
            onViewRecipe={handleViewRecipe}
            onToggleFavorite={handleToggleFavorite}
            onPageChange={handlePageChange}
            isLoggedIn={isLoggedIn}
            onAuthClick={handleAuthClick}
          />
        );
      
      case 'community':
        return <CommunityFeedPage onViewRecipe={handleViewRecipe} />;
      
      case 'about':
        return <AboutPage onPageChange={handlePageChange} />;
      
      case 'faq':
        return <FAQPage onPageChange={handlePageChange} />;
      
      case 'recipe-details':
        if (!selectedRecipeId) {
          return <NotFoundPage onPageChange={handlePageChange} />;
        }
        return (
          <RecipeDetailsPage
            recipeId={selectedRecipeId}
            onBack={handleBackFromRecipe}
            onViewRecipe={handleViewRecipe}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      
      default:
        return <NotFoundPage onPageChange={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <Navigation
        currentPage={currentPage}
        onPageChange={handlePageChange}
        isLoggedIn={isLoggedIn}
        onAuthClick={handleAuthClick}
      />

      {/* Main Content */}
      <main>
        {renderCurrentPage()}
      </main>

      {/* Footer */}
      <footer className="bg-muted/30 border-t border-border py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Korerima</h3>
              <p className="text-sm text-muted-foreground">
                Cook with Korerima: Authentic Ethiopian recipes from your pantry. Celebrating Ethiopia's culinary heritage.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Twitter
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Instagram
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  Facebook
                </a>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-medium">Explore</h4>
              <div className="space-y-2 text-sm">
                <button onClick={() => handlePageChange('browse')} className="block text-muted-foreground hover:text-primary">
                  Browse Recipes
                </button>
                <button onClick={() => handlePageChange('community')} className="block text-muted-foreground hover:text-primary">
                  Community Feed
                </button>
                <button onClick={() => handlePageChange('spice-guide')} className="block text-muted-foreground hover:text-primary">
                  Spice Guide
                </button>
                <button onClick={() => handlePageChange('submit-recipe')} className="block text-muted-foreground hover:text-primary">
                  Submit Recipe
                </button>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-medium">Company</h4>
              <div className="space-y-2 text-sm">
                <button onClick={() => handlePageChange('about')} className="block text-muted-foreground hover:text-primary">
                  About Us
                </button>
                <button onClick={() => handlePageChange('faq')} className="block text-muted-foreground hover:text-primary">
                  FAQ
                </button>
                <a href="#" className="block text-muted-foreground hover:text-primary">
                  Contact
                </a>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-medium">Legal</h4>
              <div className="space-y-2 text-sm">
                <a href="#" className="block text-muted-foreground hover:text-primary">
                  Privacy Policy
                </a>
                <a href="#" className="block text-muted-foreground hover:text-primary">
                  Terms of Service
                </a>
                <a href="#" className="block text-muted-foreground hover:text-primary">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Korerima. All rights reserved. Inspired by Ethiopia's flavors.</p>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLogin={handleLogin}
      />

      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}