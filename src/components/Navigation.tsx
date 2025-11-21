import { useState } from 'react';
import { Search, User, Heart, Menu, X, Coffee } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { motion, AnimatePresence } from 'motion/react';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  isLoggedIn: boolean;
  onAuthClick: () => void;
}

export function Navigation({ currentPage, onPageChange, isLoggedIn, onAuthClick }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'browse', label: 'Browse' },
    { id: 'ingredients', label: 'Find by Ingredients' },
    { id: 'community', label: 'Community' },
    { id: 'my-recipes', label: 'My Recipes', requiresAuth: true },
    { id: 'spice-guide', label: 'Spice Guide' },
    { id: 'about', label: 'About' }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onPageChange('search');
    }
  };

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => onPageChange('home')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Coffee className="h-8 w-8 text-primary" />
            <span className="font-semibold text-xl text-primary">Korerima</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => {
              if (link.requiresAuth && !isLoggedIn) return null;
              return (
                <motion.button
                  key={link.id}
                  onClick={() => onPageChange(link.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === link.id
                      ? 'text-primary bg-accent'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {link.label}
                </motion.button>
              );
            })}
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center space-x-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search Ethiopian recipes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
          </form>

          {/* User Actions */}
          <div className="hidden md:flex items-center space-x-3">
            {isLoggedIn ? (
              <>
                <motion.button
                  onClick={() => onPageChange('favorites')}
                  className="p-2 rounded-full hover:bg-accent transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Heart className="h-5 w-5" />
                </motion.button>
                <motion.button
                  onClick={() => onPageChange('profile')}
                  className="p-2 rounded-full hover:bg-accent transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <User className="h-5 w-5" />
                </motion.button>
              </>
            ) : (
              <Button onClick={onAuthClick} variant="outline" size="sm">
                Sign In
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-accent transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-border"
            >
              <div className="py-4 space-y-2">
                {/* Mobile Search */}
                <form onSubmit={handleSearch} className="px-2 pb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search Ethiopian recipes..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </form>

                {/* Mobile Nav Links */}
                {navLinks.map((link) => {
                  if (link.requiresAuth && !isLoggedIn) return null;
                  return (
                    <motion.button
                      key={link.id}
                      onClick={() => {
                        onPageChange(link.id);
                        setIsMenuOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm font-medium transition-colors ${
                        currentPage === link.id
                          ? 'text-primary bg-accent'
                          : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                      }`}
                      whileHover={{ x: 4 }}
                    >
                      {link.label}
                    </motion.button>
                  );
                })}

                {/* Mobile User Actions */}
                <div className="px-4 pt-4 border-t border-border">
                  {isLoggedIn ? (
                    <div className="space-y-2">
                      <motion.button
                        onClick={() => {
                          onPageChange('favorites');
                          setIsMenuOpen(false);
                        }}
                        className="flex items-center space-x-2 w-full text-left px-2 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                        whileHover={{ x: 4 }}
                      >
                        <Heart className="h-4 w-4" />
                        <span>Favorites</span>
                      </motion.button>
                      <motion.button
                        onClick={() => {
                          onPageChange('profile');
                          setIsMenuOpen(false);
                        }}
                        className="flex items-center space-x-2 w-full text-left px-2 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                        whileHover={{ x: 4 }}
                      >
                        <User className="h-4 w-4" />
                        <span>Profile</span>
                      </motion.button>
                    </div>
                  ) : (
                    <Button onClick={onAuthClick} variant="outline" className="w-full">
                      Sign In
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}