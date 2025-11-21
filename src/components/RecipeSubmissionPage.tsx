import { useState } from 'react';
import { Plus, X, Upload, Eye, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Checkbox } from './ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner@2.0.3';

interface RecipeSubmissionPageProps {
  onSubmitSuccess?: () => void;
  isLoggedIn: boolean;
  onAuthClick: () => void;
}

interface IngredientInput {
  name: string;
  amount: string;
  unit: string;
}

interface RecipeFormData {
  title: string;
  description: string;
  ingredients: IngredientInput[];
  instructions: string[];
  prepTime: number;
  servings: number;
  spiceLevel: string;
  dietary: string[];
  cuisine: string;
  recipeStory: string;
  photoUrl: string;
}

export function RecipeSubmissionPage({ onSubmitSuccess, isLoggedIn, onAuthClick }: RecipeSubmissionPageProps) {
  const [formData, setFormData] = useState<RecipeFormData>({
    title: '',
    description: '',
    ingredients: [{ name: '', amount: '', unit: 'cups' }],
    instructions: [''],
    prepTime: 30,
    servings: 4,
    spiceLevel: 'medium',
    dietary: [],
    cuisine: 'Ethiopian',
    recipeStory: '',
    photoUrl: ''
  });

  const [showPreview, setShowPreview] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dietaryOptions = ['vegan', 'vegetarian', 'gluten-free', 'dairy-free', 'fasting-friendly', 'halal'];
  const units = ['cups', 'tbsp', 'tsp', 'oz', 'lbs', 'pieces', 'grams', 'ml', 'cloves', 'inches'];
  const cuisineTypes = ['Ethiopian', 'Fusion', 'Traditional'];
  const spiceLevels = [
    { value: 'mild', label: 'Mild - Gentle warmth' },
    { value: 'medium', label: 'Medium - Moderate spice' },
    { value: 'spicy', label: 'Spicy - Good heat' },
    { value: 'very-spicy', label: 'Very Spicy - Intense fire' }
  ];

  // Add ingredient
  const addIngredient = () => {
    setFormData({
      ...formData,
      ingredients: [...formData.ingredients, { name: '', amount: '', unit: 'cups' }]
    });
  };

  // Remove ingredient
  const removeIngredient = (index: number) => {
    const newIngredients = formData.ingredients.filter((_, i) => i !== index);
    setFormData({ ...formData, ingredients: newIngredients });
  };

  // Update ingredient
  const updateIngredient = (index: number, field: keyof IngredientInput, value: string) => {
    const newIngredients = [...formData.ingredients];
    newIngredients[index] = { ...newIngredients[index], [field]: value };
    setFormData({ ...formData, ingredients: newIngredients });
  };

  // Add instruction
  const addInstruction = () => {
    setFormData({
      ...formData,
      instructions: [...formData.instructions, '']
    });
  };

  // Remove instruction
  const removeInstruction = (index: number) => {
    const newInstructions = formData.instructions.filter((_, i) => i !== index);
    setFormData({ ...formData, instructions: newInstructions });
  };

  // Update instruction
  const updateInstruction = (index: number, value: string) => {
    const newInstructions = [...formData.instructions];
    newInstructions[index] = value;
    setFormData({ ...formData, instructions: newInstructions });
  };

  // Toggle dietary option
  const toggleDietary = (option: string) => {
    const newDietary = formData.dietary.includes(option)
      ? formData.dietary.filter(d => d !== option)
      : [...formData.dietary, option];
    setFormData({ ...formData, dietary: newDietary });
  };

  // Validate form
  const validateForm = () => {
    if (!formData.title.trim()) {
      toast.error('Please enter a recipe title');
      return false;
    }
    if (!formData.description.trim()) {
      toast.error('Please enter a recipe description');
      return false;
    }
    if (formData.ingredients.length === 0 || !formData.ingredients[0].name.trim()) {
      toast.error('Please add at least one ingredient');
      return false;
    }
    if (formData.instructions.length === 0 || !formData.instructions[0].trim()) {
      toast.error('Please add at least one instruction');
      return false;
    }
    return true;
  };

  // Handle submit
  const handleSubmit = async () => {
    if (!isLoggedIn) {
      onAuthClick();
      return;
    }

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setShowSuccess(true);
    
    // Reset form after success
    setTimeout(() => {
      setShowSuccess(false);
      if (onSubmitSuccess) {
        onSubmitSuccess();
      }
    }, 2000);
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
              <h1 className="text-4xl md:text-5xl mb-4 text-foreground">Share Your Recipe</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Please sign in to share your Ethiopian recipes with the Korerima community.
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
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl mb-4 text-foreground">Share Your Recipe</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Share your family's traditional Ethiopian recipes with the community. Your culinary heritage matters!
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Recipe Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Recipe Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Grandmother's Doro Wat"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="cuisine">Cuisine Type</Label>
                  <Select value={formData.cuisine} onValueChange={(value) => setFormData({ ...formData, cuisine: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {cuisineTypes.map((type) => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of your recipe..."
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              {/* Recipe Story */}
              <div>
                <Label htmlFor="story">Recipe Story (Optional)</Label>
                <Textarea
                  id="story"
                  placeholder="Share the story behind this recipe... e.g., 'My family's shiro for Enkutatash'"
                  rows={3}
                  value={formData.recipeStory}
                  onChange={(e) => setFormData({ ...formData, recipeStory: e.target.value })}
                />
              </div>

              {/* Photo Upload */}
              <div>
                <Label>Recipe Photo (Optional)</Label>
                <div className="mt-2 flex items-center space-x-4">
                  <Button type="button" variant="outline" className="w-full">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Photo
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Share a photo of your delicious dish!
                </p>
              </div>

              {/* Prep Time & Servings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="prepTime">Prep Time (minutes)</Label>
                  <Input
                    id="prepTime"
                    type="number"
                    min="5"
                    value={formData.prepTime}
                    onChange={(e) => setFormData({ ...formData, prepTime: parseInt(e.target.value) || 30 })}
                  />
                </div>
                <div>
                  <Label htmlFor="servings">Servings</Label>
                  <Input
                    id="servings"
                    type="number"
                    min="1"
                    value={formData.servings}
                    onChange={(e) => setFormData({ ...formData, servings: parseInt(e.target.value) || 4 })}
                  />
                </div>
              </div>

              {/* Spice Level */}
              <div>
                <Label>Spice Level</Label>
                <Select value={formData.spiceLevel} onValueChange={(value) => setFormData({ ...formData, spiceLevel: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {spiceLevels.map((level) => (
                      <SelectItem key={level.value} value={level.value}>{level.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Dietary Options */}
              <div>
                <Label>Dietary Options</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                  {dietaryOptions.map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <Checkbox
                        id={option}
                        checked={formData.dietary.includes(option)}
                        onCheckedChange={() => toggleDietary(option)}
                      />
                      <Label htmlFor={option} className="cursor-pointer capitalize">
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ingredients */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label>Ingredients *</Label>
                  <Button type="button" onClick={addIngredient} size="sm" variant="outline">
                    <Plus className="h-4 w-4 mr-1" />
                    Add Ingredient
                  </Button>
                </div>
                <div className="space-y-2">
                  {formData.ingredients.map((ingredient, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Input
                        placeholder="Ingredient name"
                        value={ingredient.name}
                        onChange={(e) => updateIngredient(index, 'name', e.target.value)}
                        className="flex-1"
                      />
                      <Input
                        placeholder="Amount"
                        value={ingredient.amount}
                        onChange={(e) => updateIngredient(index, 'amount', e.target.value)}
                        className="w-24"
                      />
                      <Select
                        value={ingredient.unit}
                        onValueChange={(value) => updateIngredient(index, 'unit', value)}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {units.map((unit) => (
                            <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {formData.ingredients.length > 1 && (
                        <Button
                          type="button"
                          onClick={() => removeIngredient(index)}
                          size="sm"
                          variant="ghost"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Instructions */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label>Instructions *</Label>
                  <Button type="button" onClick={addInstruction} size="sm" variant="outline">
                    <Plus className="h-4 w-4 mr-1" />
                    Add Step
                  </Button>
                </div>
                <div className="space-y-2">
                  {formData.instructions.map((instruction, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center mt-1">
                        {index + 1}
                      </div>
                      <Textarea
                        placeholder="Describe this step..."
                        value={instruction}
                        onChange={(e) => updateInstruction(index, e.target.value)}
                        rows={2}
                        className="flex-1"
                      />
                      {formData.instructions.length > 1 && (
                        <Button
                          type="button"
                          onClick={() => removeInstruction(index)}
                          size="sm"
                          variant="ghost"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button
                  type="button"
                  onClick={() => setShowPreview(true)}
                  variant="outline"
                  className="flex-1"
                  disabled={!formData.title.trim()}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Preview Recipe
                </Button>
                <Button
                  type="button"
                  onClick={handleSubmit}
                  className="flex-1 bg-primary hover:bg-primary/90"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>Submitting...</>
                  ) : (
                    <>
                      <Check className="h-4 w-4 mr-2" />
                      Submit Recipe
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Preview Modal */}
        <Dialog open={showPreview} onOpenChange={setShowPreview}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Recipe Preview</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl font-semibold mb-2">{formData.title || 'Recipe Title'}</h2>
                <p className="text-muted-foreground">{formData.description || 'Recipe description'}</p>
              </div>
              
              {formData.recipeStory && (
                <div className="bg-accent/50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Recipe Story</h4>
                  <p className="text-sm">{formData.recipeStory}</p>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <Badge>⏱ {formData.prepTime} min</Badge>
                <Badge>🍽 {formData.servings} servings</Badge>
                <Badge className="capitalize">🌶 {formData.spiceLevel.replace('-', ' ')}</Badge>
                {formData.dietary.map((d) => (
                  <Badge key={d} variant="secondary" className="capitalize">{d}</Badge>
                ))}
              </div>

              <div>
                <h4 className="font-semibold mb-2">Ingredients</h4>
                <ul className="space-y-1">
                  {formData.ingredients.filter(i => i.name.trim()).map((ing, i) => (
                    <li key={i} className="text-sm">
                      • {ing.amount} {ing.unit} {ing.name}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Instructions</h4>
                <ol className="space-y-2">
                  {formData.instructions.filter(i => i.trim()).map((inst, i) => (
                    <li key={i} className="text-sm">
                      <span className="font-medium">{i + 1}.</span> {inst}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Success Modal */}
        <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
          <DialogContent className="max-w-md">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="text-center py-6"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">Recipe Shared!</h3>
              <p className="text-muted-foreground">
                Your recipe has been submitted to the community. Betam gobez!
              </p>
            </motion.div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
