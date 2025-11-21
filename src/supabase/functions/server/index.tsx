import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "npm:@supabase/supabase-js@2";

const app = new Hono();

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-303d1756/health", (c) => {
  return c.json({ status: "ok" });
});

// ===== RECIPE ENDPOINTS =====

// Get all recipes with filters
app.get("/make-server-303d1756/recipes", async (c) => {
  try {
    const { cuisine, dietary, spiceLevel, maxPrepTime } = c.req.query();
    
    let query = supabase
      .from('recipes')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (cuisine && cuisine !== 'all') {
      query = query.eq('cuisine', cuisine);
    }
    
    if (dietary) {
      query = query.contains('dietary_tags', [dietary]);
    }
    
    if (spiceLevel) {
      query = query.eq('spice_level', spiceLevel);
    }
    
    if (maxPrepTime) {
      query = query.lte('prep_time', parseInt(maxPrepTime));
    }
    
    const { data, error } = await query;
    
    if (error) {
      console.error('Error fetching recipes:', error);
      return c.json({ error: error.message }, 500);
    }
    
    return c.json({ recipes: data });
  } catch (error) {
    console.error('Unexpected error fetching recipes:', error);
    return c.json({ error: 'Failed to fetch recipes' }, 500);
  }
});

// Get recipe by ID
app.get("/make-server-303d1756/recipes/:id", async (c) => {
  try {
    const id = c.req.param('id');
    
    const { data, error } = await supabase
      .from('recipes')
      .select('*, user:user_id(username, profile_avatar)')
      .eq('id', id)
      .single();
    
    if (error) {
      console.error('Error fetching recipe:', error);
      return c.json({ error: error.message }, 404);
    }
    
    return c.json({ recipe: data });
  } catch (error) {
    console.error('Unexpected error fetching recipe:', error);
    return c.json({ error: 'Failed to fetch recipe' }, 500);
  }
});

// Create new recipe (requires auth)
app.post("/make-server-303d1756/recipes", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const body = await c.req.json();
    const { title, description, ingredients, instructions, prep_time, servings, spice_level, dietary_tags, recipe_story, photo_url, cuisine } = body;
    
    // Validation
    if (!title || !description || !ingredients || !instructions) {
      return c.json({ error: 'Missing required fields' }, 400);
    }
    
    const { data, error } = await supabase
      .from('recipes')
      .insert({
        title,
        description,
        ingredients,
        instructions,
        prep_time: prep_time || 30,
        servings: servings || 4,
        spice_level: spice_level || 'medium',
        dietary_tags: dietary_tags || [],
        recipe_story,
        photo_url,
        cuisine: cuisine || 'Ethiopian',
        user_id: user.id,
      })
      .select()
      .single();
    
    if (error) {
      console.error('Error creating recipe:', error);
      return c.json({ error: error.message }, 500);
    }
    
    return c.json({ recipe: data, message: 'Recipe created successfully' }, 201);
  } catch (error) {
    console.error('Unexpected error creating recipe:', error);
    return c.json({ error: 'Failed to create recipe' }, 500);
  }
});

// Update recipe (requires auth and ownership)
app.put("/make-server-303d1756/recipes/:id", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const id = c.req.param('id');
    const body = await c.req.json();
    
    // Check ownership
    const { data: existingRecipe, error: fetchError } = await supabase
      .from('recipes')
      .select('user_id')
      .eq('id', id)
      .single();
    
    if (fetchError || !existingRecipe) {
      return c.json({ error: 'Recipe not found' }, 404);
    }
    
    if (existingRecipe.user_id !== user.id) {
      return c.json({ error: 'Unauthorized to edit this recipe' }, 403);
    }
    
    const { data, error } = await supabase
      .from('recipes')
      .update({
        ...body,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) {
      console.error('Error updating recipe:', error);
      return c.json({ error: error.message }, 500);
    }
    
    return c.json({ recipe: data, message: 'Recipe updated successfully' });
  } catch (error) {
    console.error('Unexpected error updating recipe:', error);
    return c.json({ error: 'Failed to update recipe' }, 500);
  }
});

// Delete recipe (requires auth and ownership)
app.delete("/make-server-303d1756/recipes/:id", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const id = c.req.param('id');
    
    // Check ownership
    const { data: existingRecipe, error: fetchError } = await supabase
      .from('recipes')
      .select('user_id')
      .eq('id', id)
      .single();
    
    if (fetchError || !existingRecipe) {
      return c.json({ error: 'Recipe not found' }, 404);
    }
    
    if (existingRecipe.user_id !== user.id) {
      return c.json({ error: 'Unauthorized to delete this recipe' }, 403);
    }
    
    const { error } = await supabase
      .from('recipes')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('Error deleting recipe:', error);
      return c.json({ error: error.message }, 500);
    }
    
    return c.json({ message: 'Recipe deleted successfully' });
  } catch (error) {
    console.error('Unexpected error deleting recipe:', error);
    return c.json({ error: 'Failed to delete recipe' }, 500);
  }
});

// ===== COMMUNITY ENDPOINTS =====

// Get community feed (recipes with upvotes and comments count)
app.get("/make-server-303d1756/community/feed", async (c) => {
  try {
    const { sort = 'trending' } = c.req.query();
    
    // Get recipes with user info and counts
    const { data: recipes, error } = await supabase
      .from('recipes')
      .select(`
        *,
        user:user_id(username, profile_avatar),
        upvotes:upvotes(count),
        comments:comments(count)
      `)
      .order('created_at', { ascending: false })
      .limit(20);
    
    if (error) {
      console.error('Error fetching community feed:', error);
      return c.json({ error: error.message }, 500);
    }
    
    return c.json({ recipes });
  } catch (error) {
    console.error('Unexpected error fetching community feed:', error);
    return c.json({ error: 'Failed to fetch community feed' }, 500);
  }
});

// Toggle upvote on recipe
app.post("/make-server-303d1756/recipes/:id/upvote", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const recipeId = c.req.param('id');
    
    // Check if already upvoted
    const { data: existing } = await supabase
      .from('upvotes')
      .select('id')
      .eq('recipe_id', recipeId)
      .eq('user_id', user.id)
      .single();
    
    if (existing) {
      // Remove upvote
      await supabase
        .from('upvotes')
        .delete()
        .eq('recipe_id', recipeId)
        .eq('user_id', user.id);
      
      return c.json({ upvoted: false, message: 'Upvote removed' });
    } else {
      // Add upvote
      await supabase
        .from('upvotes')
        .insert({
          recipe_id: recipeId,
          user_id: user.id,
        });
      
      return c.json({ upvoted: true, message: 'Recipe upvoted' });
    }
  } catch (error) {
    console.error('Unexpected error toggling upvote:', error);
    return c.json({ error: 'Failed to toggle upvote' }, 500);
  }
});

// ===== SAVED RECIPES ENDPOINTS =====

// Get user's saved recipes
app.get("/make-server-303d1756/saved-recipes", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const { data, error } = await supabase
      .from('saved_recipes')
      .select('*, recipe:recipe_id(*)')
      .eq('user_id', user.id)
      .order('saved_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching saved recipes:', error);
      return c.json({ error: error.message }, 500);
    }
    
    return c.json({ savedRecipes: data });
  } catch (error) {
    console.error('Unexpected error fetching saved recipes:', error);
    return c.json({ error: 'Failed to fetch saved recipes' }, 500);
  }
});

// Save recipe to collection
app.post("/make-server-303d1756/saved-recipes", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const { recipe_id, collection_name } = await c.req.json();
    
    if (!recipe_id) {
      return c.json({ error: 'Recipe ID required' }, 400);
    }
    
    const { data, error } = await supabase
      .from('saved_recipes')
      .insert({
        user_id: user.id,
        recipe_id,
        collection_name: collection_name || null,
      })
      .select()
      .single();
    
    if (error) {
      console.error('Error saving recipe:', error);
      return c.json({ error: error.message }, 500);
    }
    
    return c.json({ savedRecipe: data, message: 'Recipe saved successfully' });
  } catch (error) {
    console.error('Unexpected error saving recipe:', error);
    return c.json({ error: 'Failed to save recipe' }, 500);
  }
});

// Remove saved recipe
app.delete("/make-server-303d1756/saved-recipes/:id", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const id = c.req.param('id');
    
    const { error } = await supabase
      .from('saved_recipes')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id);
    
    if (error) {
      console.error('Error removing saved recipe:', error);
      return c.json({ error: error.message }, 500);
    }
    
    return c.json({ message: 'Saved recipe removed' });
  } catch (error) {
    console.error('Unexpected error removing saved recipe:', error);
    return c.json({ error: 'Failed to remove saved recipe' }, 500);
  }
});

// ===== USER SIGNUP =====

app.post("/make-server-303d1756/signup", async (c) => {
  try {
    const { email, password, username } = await c.req.json();
    
    if (!email || !password || !username) {
      return c.json({ error: 'Email, password, and username required' }, 400);
    }
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { username },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true,
    });
    
    if (error) {
      console.error('Error creating user:', error);
      return c.json({ error: error.message }, 400);
    }
    
    return c.json({ user: data.user, message: 'User created successfully' }, 201);
  } catch (error) {
    console.error('Unexpected error creating user:', error);
    return c.json({ error: 'Failed to create user' }, 500);
  }
});

Deno.serve(app.fetch);