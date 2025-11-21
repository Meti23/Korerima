import { useState } from 'react';
import { User, Heart, Clock, Settings, BookOpen, Plus, Edit3 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { motion } from 'motion/react';
import { RecipeCard } from './RecipeCard';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { featuredRecipes, mockUser } from '../lib/data';

interface ProfilePageProps {
  onViewRecipe: (recipeId: string) => void;
  onToggleFavorite: (recipeId: string) => void;
}

export function ProfilePage({ onViewRecipe, onToggleFavorite }: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: mockUser.name,
    email: mockUser.email,
    bio: 'Home cook passionate about creating delicious meals with fresh ingredients.',
    location: 'San Francisco, CA',
    dietaryPreferences: mockUser.dietaryPreferences
  });

  const favoriteRecipes = featuredRecipes.filter(recipe => 
    mockUser.favorites.includes(recipe.id)
  );

  const recentlyViewedRecipes = featuredRecipes.filter(recipe =>
    mockUser.recentlyViewed.includes(recipe.id)
  ).slice(0, 4);

  const [collections, setCollections] = useState([
    {
      id: 1,
      name: 'Weeknight Meals',
      description: 'Quick and easy recipes for busy weekdays',
      recipeCount: 8,
      color: 'bg-blue-100 text-blue-800'
    },
    {
      id: 2,
      name: 'Healthy Options',
      description: 'Nutritious recipes for a balanced diet',
      recipeCount: 12,
      color: 'bg-green-100 text-green-800'
    },
    {
      id: 3,
      name: 'Weekend Projects',
      description: 'More involved recipes for leisure cooking',
      recipeCount: 5,
      color: 'bg-purple-100 text-purple-800'
    }
  ]);

  const handleSaveProfile = () => {
    setIsEditing(false);
    // In a real app, this would save to the backend
  };

  const stats = [
    { label: 'Favorite Recipes', value: favoriteRecipes.length, icon: Heart },
    { label: 'Recipes Tried', value: 23, icon: BookOpen },
    { label: 'Collections', value: collections.length, icon: Plus },
    { label: 'Hours Saved', value: 45, icon: Clock }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Card>
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
                <div className="relative">
                  <ImageWithFallback
                    src={mockUser.avatar}
                    alt={profileData.name}
                    className="w-24 h-24 rounded-full object-cover"
                  />
                  <button className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors">
                    <Edit3 className="h-3 w-3" />
                  </button>
                </div>

                <div className="flex-1">
                  {isEditing ? (
                    <div className="space-y-3">
                      <Input
                        value={profileData.name}
                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                        className="text-xl font-semibold"
                      />
                      <Input
                        value={profileData.location}
                        onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                        placeholder="Location"
                      />
                      <Textarea
                        value={profileData.bio}
                        onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                        placeholder="Tell us about yourself"
                        rows={2}
                      />
                    </div>
                  ) : (
                    <>
                      <h1 className="text-2xl md:text-3xl mb-2">{profileData.name}</h1>
                      <p className="text-muted-foreground mb-2">{profileData.location}</p>
                      <p className="text-muted-foreground mb-4">{profileData.bio}</p>
                      <div className="flex flex-wrap gap-2">
                        {profileData.dietaryPreferences.map((pref) => (
                          <Badge key={pref} variant="secondary">
                            {pref}
                          </Badge>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div className="flex space-x-2">
                  {isEditing ? (
                    <>
                      <Button onClick={handleSaveProfile} className="bg-primary hover:bg-primary/90 text-white">
                        Save Changes
                      </Button>
                      <Button variant="outline" onClick={() => setIsEditing(false)}>
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button onClick={() => setIsEditing(true)} variant="outline">
                      <Edit3 className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-4">
                <stat.icon className="h-6 w-6 mx-auto mb-2 text-primary" />
                <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Tabs defaultValue="favorites" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="favorites">Favorites</TabsTrigger>
              <TabsTrigger value="recent">Recent</TabsTrigger>
              <TabsTrigger value="collections">Collections</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Favorites Tab */}
            <TabsContent value="favorites">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Heart className="h-5 w-5" />
                    <span>Favorite Recipes ({favoriteRecipes.length})</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {favoriteRecipes.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {favoriteRecipes.map((recipe) => (
                        <RecipeCard
                          key={recipe.id}
                          recipe={recipe}
                          onViewRecipe={onViewRecipe}
                          onToggleFavorite={onToggleFavorite}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Heart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <h3 className="text-lg font-semibold mb-2">No favorites yet</h3>
                      <p className="text-muted-foreground">
                        Start exploring recipes and save your favorites here
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Recent Tab */}
            <TabsContent value="recent">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="h-5 w-5" />
                    <span>Recently Viewed</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recentlyViewedRecipes.map((recipe) => (
                      <RecipeCard
                        key={recipe.id}
                        recipe={recipe}
                        onViewRecipe={onViewRecipe}
                        onToggleFavorite={onToggleFavorite}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Collections Tab */}
            <TabsContent value="collections">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2">
                      <BookOpen className="h-5 w-5" />
                      <span>My Collections</span>
                    </CardTitle>
                    <Button variant="outline" size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      New Collection
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {collections.map((collection) => (
                      <Card key={collection.id} className="cursor-pointer hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className={`w-12 h-12 rounded-lg ${collection.color} flex items-center justify-center mb-3`}>
                            <BookOpen className="h-6 w-6" />
                          </div>
                          <h4 className="font-semibold mb-1">{collection.name}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{collection.description}</p>
                          <p className="text-sm font-medium">{collection.recipeCount} recipes</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Settings className="h-5 w-5" />
                    <span>Account Settings</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Account Information */}
                  <div>
                    <h4 className="font-medium mb-3">Account Information</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium mb-1 block">Email</label>
                        <Input value={profileData.email} disabled />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">Password</label>
                        <Button variant="outline" size="sm">Change Password</Button>
                      </div>
                    </div>
                  </div>

                  {/* Dietary Preferences */}
                  <div>
                    <h4 className="font-medium mb-3">Dietary Preferences</h4>
                    <div className="flex flex-wrap gap-2">
                      {['vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'keto', 'paleo'].map((diet) => (
                        <Button
                          key={diet}
                          variant={profileData.dietaryPreferences.includes(diet) ? "default" : "outline"}
                          size="sm"
                          onClick={() => {
                            const newPrefs = profileData.dietaryPreferences.includes(diet)
                              ? profileData.dietaryPreferences.filter(p => p !== diet)
                              : [...profileData.dietaryPreferences, diet];
                            setProfileData({ ...profileData, dietaryPreferences: newPrefs });
                          }}
                        >
                          {diet}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Privacy Settings */}
                  <div>
                    <h4 className="font-medium mb-3">Privacy & Data</h4>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm">Download My Data</Button>
                      <Button variant="outline" size="sm">Privacy Settings</Button>
                      <Button variant="destructive" size="sm">Delete Account</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}