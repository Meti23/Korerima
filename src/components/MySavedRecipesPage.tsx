import { useState } from 'react';
import { Heart, FolderPlus, Folder, Trash2, Edit2, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { motion, AnimatePresence } from 'motion/react';
import { RecipeCard } from './RecipeCard';
import { featuredRecipes } from '../lib/data';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';

interface MySavedRecipesPageProps {
  onViewRecipe: (recipeId: string) => void;
  onToggleFavorite: (recipeId: string) => void;
  onPageChange: (page: string) => void;
  isLoggedIn: boolean;
  onAuthClick: () => void;
}

interface Collection {
  id: string;
  name: string;
  recipeIds: string[];
  createdAt: Date;
}

export function MySavedRecipesPage({ onViewRecipe, onToggleFavorite, onPageChange, isLoggedIn, onAuthClick }: MySavedRecipesPageProps) {
  // Mock saved recipes (in real app, these would come from user data)
  const savedRecipeIds = ['1', '2', '6'];
  const savedRecipes = featuredRecipes.filter(recipe => savedRecipeIds.includes(recipe.id));

  const [collections, setCollections] = useState<Collection[]>([
    {
      id: '1',
      name: 'Timkat Feast',
      recipeIds: ['1', '2'],
      createdAt: new Date()
    },
    {
      id: '2',
      name: 'Quick Weeknight',
      recipeIds: ['4'],
      createdAt: new Date()
    },
    {
      id: '3',
      name: 'Fasting-Friendly',
      recipeIds: ['3', '5'],
      createdAt: new Date()
    }
  ]);

  const [showNewCollection, setShowNewCollection] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState('');
  const [editingCollection, setEditingCollection] = useState<Collection | null>(null);
  const [deleteCollection, setDeleteCollection] = useState<Collection | null>(null);

  // Create new collection
  const handleCreateCollection = () => {
    if (newCollectionName.trim()) {
      const newCollection: Collection = {
        id: Date.now().toString(),
        name: newCollectionName,
        recipeIds: [],
        createdAt: new Date()
      };
      setCollections([...collections, newCollection]);
      setNewCollectionName('');
      setShowNewCollection(false);
    }
  };

  // Update collection name
  const handleUpdateCollection = () => {
    if (editingCollection && newCollectionName.trim()) {
      setCollections(collections.map(c => 
        c.id === editingCollection.id ? { ...c, name: newCollectionName } : c
      ));
      setEditingCollection(null);
      setNewCollectionName('');
    }
  };

  // Delete collection
  const handleDeleteCollection = () => {
    if (deleteCollection) {
      setCollections(collections.filter(c => c.id !== deleteCollection.id));
      setDeleteCollection(null);
    }
  };

  // Get recipes for a collection
  const getCollectionRecipes = (collection: Collection) => {
    return featuredRecipes.filter(recipe => collection.recipeIds.includes(recipe.id));
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Heart className="h-16 w-16 mx-auto mb-4 text-primary" />
              <h1 className="text-4xl md:text-5xl mb-4 text-foreground">My Saved Recipes</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Please sign in to view your saved recipes and collections.
              </p>
              <Button onClick={onAuthClick} size="lg" className="bg-primary hover:bg-primary/90">
                Sign In to Continue
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl mb-4 text-foreground">My Saved Recipes</h1>
          <p className="text-lg text-muted-foreground">
            Your favorite Ethiopian recipes organized and ready to cook
          </p>
        </motion.div>

        {/* Tabs */}
        <Tabs defaultValue="favorites" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
            <TabsTrigger value="favorites">
              <Heart className="h-4 w-4 mr-2" />
              Favorites
            </TabsTrigger>
            <TabsTrigger value="collections">
              <Folder className="h-4 w-4 mr-2" />
              Collections
            </TabsTrigger>
          </TabsList>

          {/* Favorites Tab */}
          <TabsContent value="favorites">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {savedRecipes.length === 0 ? (
                <Card className="p-12 text-center">
                  <Heart className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">No recipes saved yet</h3>
                  <p className="text-muted-foreground mb-6">
                    Start exploring and save your favorite Ethiopian recipes!
                  </p>
                  <Button onClick={() => onPageChange('browse')}>
                    Browse Recipes
                  </Button>
                </Card>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-muted-foreground">
                      {savedRecipes.length} recipe{savedRecipes.length !== 1 ? 's' : ''} saved
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {savedRecipes.map((recipe) => (
                      <RecipeCard
                        key={recipe.id}
                        recipe={recipe}
                        onViewRecipe={onViewRecipe}
                        onToggleFavorite={onToggleFavorite}
                      />
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          </TabsContent>

          {/* Collections Tab */}
          <TabsContent value="collections">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center justify-between mb-6">
                <p className="text-muted-foreground">
                  {collections.length} collection{collections.length !== 1 ? 's' : ''}
                </p>
                <Button onClick={() => setShowNewCollection(true)} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  New Collection
                </Button>
              </div>

              {collections.length === 0 ? (
                <Card className="p-12 text-center">
                  <Folder className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">No collections yet</h3>
                  <p className="text-muted-foreground mb-6">
                    Create collections to organize your recipes by occasion or theme!
                  </p>
                  <Button onClick={() => setShowNewCollection(true)}>
                    <FolderPlus className="h-4 w-4 mr-2" />
                    Create Collection
                  </Button>
                </Card>
              ) : (
                <div className="space-y-6">
                  <AnimatePresence>
                    {collections.map((collection) => (
                      <motion.div
                        key={collection.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Card>
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex items-center space-x-3">
                                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                  <Folder className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                  <h3 className="text-xl font-semibold">{collection.name}</h3>
                                  <p className="text-sm text-muted-foreground">
                                    {collection.recipeIds.length} recipe{collection.recipeIds.length !== 1 ? 's' : ''}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => {
                                    setEditingCollection(collection);
                                    setNewCollectionName(collection.name);
                                  }}
                                >
                                  <Edit2 className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => setDeleteCollection(collection)}
                                >
                                  <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                              </div>
                            </div>

                            {getCollectionRecipes(collection).length === 0 ? (
                              <div className="text-center py-8 border-2 border-dashed border-border rounded-lg">
                                <p className="text-muted-foreground">No recipes in this collection yet</p>
                                <Button
                                  size="sm"
                                  variant="link"
                                  onClick={() => onPageChange('browse')}
                                  className="mt-2"
                                >
                                  Add Recipes
                                </Button>
                              </div>
                            ) : (
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                {getCollectionRecipes(collection).map((recipe) => (
                                  <RecipeCard
                                    key={recipe.id}
                                    recipe={recipe}
                                    onViewRecipe={onViewRecipe}
                                    onToggleFavorite={onToggleFavorite}
                                  />
                                ))}
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          </TabsContent>
        </Tabs>

        {/* New Collection Dialog */}
        <Dialog open={showNewCollection} onOpenChange={setShowNewCollection}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Collection</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <Input
                  placeholder="Collection name (e.g., Genna Celebration)"
                  value={newCollectionName}
                  onChange={(e) => setNewCollectionName(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleCreateCollection();
                    }
                  }}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => {
                setShowNewCollection(false);
                setNewCollectionName('');
              }}>
                Cancel
              </Button>
              <Button onClick={handleCreateCollection} disabled={!newCollectionName.trim()}>
                Create Collection
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Collection Dialog */}
        <Dialog open={editingCollection !== null} onOpenChange={() => {
          setEditingCollection(null);
          setNewCollectionName('');
        }}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Collection</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <Input
                  placeholder="Collection name"
                  value={newCollectionName}
                  onChange={(e) => setNewCollectionName(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleUpdateCollection();
                    }
                  }}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => {
                setEditingCollection(null);
                setNewCollectionName('');
              }}>
                Cancel
              </Button>
              <Button onClick={handleUpdateCollection} disabled={!newCollectionName.trim()}>
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={deleteCollection !== null} onOpenChange={() => setDeleteCollection(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Collection?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete the "{deleteCollection?.name}" collection. The recipes will remain in your favorites.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteCollection} className="bg-destructive hover:bg-destructive/90">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
