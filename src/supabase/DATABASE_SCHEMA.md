# Korerima Database Schema

This document outlines the database schema for the Korerima Ethiopian recipe platform using Supabase Postgres.

## Tables

### 1. users (handled by Supabase Auth)
Supabase Auth automatically manages user authentication. User metadata includes:
- `username` (in user_metadata)
- `profile_avatar` (in user_metadata)

### 2. recipes
Stores all recipe information including user-submitted and featured recipes.

```sql
CREATE TABLE recipes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  ingredients JSONB NOT NULL,
  instructions TEXT[] NOT NULL,
  prep_time INTEGER DEFAULT 30,
  servings INTEGER DEFAULT 4,
  spice_level TEXT CHECK (spice_level IN ('mild', 'medium', 'spicy', 'very-spicy')),
  dietary_tags TEXT[],
  cuisine TEXT DEFAULT 'Ethiopian',
  recipe_story TEXT,
  photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_recipes_user_id ON recipes(user_id);
CREATE INDEX idx_recipes_cuisine ON recipes(cuisine);
CREATE INDEX idx_recipes_spice_level ON recipes(spice_level);
CREATE INDEX idx_recipes_created_at ON recipes(created_at DESC);

-- RLS Policies
ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;

-- Anyone can view recipes
CREATE POLICY "Recipes are viewable by everyone"
  ON recipes FOR SELECT
  USING (true);

-- Users can insert their own recipes
CREATE POLICY "Users can create recipes"
  ON recipes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own recipes
CREATE POLICY "Users can update their own recipes"
  ON recipes FOR UPDATE
  USING (auth.uid() = user_id);

-- Users can delete their own recipes
CREATE POLICY "Users can delete their own recipes"
  ON recipes FOR DELETE
  USING (auth.uid() = user_id);
```

### 3. saved_recipes
Stores user's saved recipes and collections.

```sql
CREATE TABLE saved_recipes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE NOT NULL,
  collection_name TEXT,
  saved_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, recipe_id)
);

-- Indexes
CREATE INDEX idx_saved_recipes_user_id ON saved_recipes(user_id);
CREATE INDEX idx_saved_recipes_recipe_id ON saved_recipes(recipe_id);
CREATE INDEX idx_saved_recipes_collection ON saved_recipes(user_id, collection_name);

-- RLS Policies
ALTER TABLE saved_recipes ENABLE ROW LEVEL SECURITY;

-- Users can only view their own saved recipes
CREATE POLICY "Users can view their own saved recipes"
  ON saved_recipes FOR SELECT
  USING (auth.uid() = user_id);

-- Users can save recipes
CREATE POLICY "Users can save recipes"
  ON saved_recipes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can unsave their recipes
CREATE POLICY "Users can unsave recipes"
  ON saved_recipes FOR DELETE
  USING (auth.uid() = user_id);
```

### 4. upvotes
Tracks recipe upvotes from community members.

```sql
CREATE TABLE upvotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(recipe_id, user_id)
);

-- Indexes
CREATE INDEX idx_upvotes_recipe_id ON upvotes(recipe_id);
CREATE INDEX idx_upvotes_user_id ON upvotes(user_id);

-- RLS Policies
ALTER TABLE upvotes ENABLE ROW LEVEL SECURITY;

-- Anyone can view upvotes
CREATE POLICY "Upvotes are viewable by everyone"
  ON upvotes FOR SELECT
  USING (true);

-- Authenticated users can upvote
CREATE POLICY "Authenticated users can upvote"
  ON upvotes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can remove their upvotes
CREATE POLICY "Users can remove their upvotes"
  ON upvotes FOR DELETE
  USING (auth.uid() = user_id);
```

### 5. comments
Stores comments on recipes with threading support.

```sql
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  text TEXT NOT NULL,
  parent_id UUID REFERENCES comments(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_comments_recipe_id ON comments(recipe_id);
CREATE INDEX idx_comments_user_id ON comments(user_id);
CREATE INDEX idx_comments_parent_id ON comments(parent_id);

-- RLS Policies
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Anyone can view comments
CREATE POLICY "Comments are viewable by everyone"
  ON comments FOR SELECT
  USING (true);

-- Authenticated users can comment
CREATE POLICY "Authenticated users can comment"
  ON comments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own comments
CREATE POLICY "Users can update their own comments"
  ON comments FOR UPDATE
  USING (auth.uid() = user_id);

-- Users can delete their own comments
CREATE POLICY "Users can delete their own comments"
  ON comments FOR DELETE
  USING (auth.uid() = user_id);
```

### 6. ingredients (Reference Table)
A reference table for Ethiopian spices and common ingredients.

```sql
CREATE TABLE ingredients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  amharic_name TEXT,
  common_in_ethiopian BOOLEAN DEFAULT false,
  description TEXT,
  category TEXT
);

-- RLS Policies
ALTER TABLE ingredients ENABLE ROW LEVEL SECURITY;

-- Anyone can view ingredients
CREATE POLICY "Ingredients are viewable by everyone"
  ON ingredients FOR SELECT
  USING (true);
```

## Storage Buckets

### recipe-images
Stores user-uploaded recipe photos.

```sql
-- Create bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('recipe-images', 'recipe-images', true);

-- Storage policies
CREATE POLICY "Recipe images are publicly accessible"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'recipe-images');

CREATE POLICY "Authenticated users can upload recipe images"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'recipe-images' 
    AND auth.role() = 'authenticated'
  );

CREATE POLICY "Users can update their own recipe images"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'recipe-images' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can delete their own recipe images"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'recipe-images' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );
```

## Realtime Subscriptions

Enable realtime for community features:

```sql
-- Enable realtime for recipes table
ALTER PUBLICATION supabase_realtime ADD TABLE recipes;

-- Enable realtime for upvotes table
ALTER PUBLICATION supabase_realtime ADD TABLE upvotes;

-- Enable realtime for comments table
ALTER PUBLICATION supabase_realtime ADD TABLE comments;
```

## Functions & Triggers

### Update updated_at timestamp

```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_recipes_updated_at
  BEFORE UPDATE ON recipes
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

### Get trending recipes (based on upvotes)

```sql
CREATE OR REPLACE FUNCTION get_trending_recipes(limit_count INTEGER DEFAULT 20)
RETURNS TABLE (
  recipe_id UUID,
  upvote_count BIGINT,
  recipe_data JSONB
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    r.id as recipe_id,
    COUNT(u.id) as upvote_count,
    to_jsonb(r.*) as recipe_data
  FROM recipes r
  LEFT JOIN upvotes u ON r.id = u.recipe_id
  WHERE r.created_at > NOW() - INTERVAL '30 days'
  GROUP BY r.id
  ORDER BY upvote_count DESC, r.created_at DESC
  LIMIT limit_count;
END;
$$ LANGUAGE plpgsql;
```

## Authentication Setup

### Enable Email/Password Authentication
1. In Supabase Dashboard → Authentication → Providers
2. Enable Email provider
3. Configure email templates (optional)

### Enable Social Login (Google)
1. In Supabase Dashboard → Authentication → Providers
2. Enable Google provider
3. Add OAuth credentials from Google Cloud Console
4. Follow instructions at: https://supabase.com/docs/guides/auth/social-login/auth-google

## Initial Data Seed

```sql
-- Insert Ethiopian ingredients
INSERT INTO ingredients (name, amharic_name, common_in_ethiopian, description, category) VALUES
  ('berbere', 'በርበሬ', true, 'Ethiopian spice blend', 'spices'),
  ('teff', 'ጤፍ', true, 'Ancient Ethiopian grain', 'grains'),
  ('korerima', 'ቆረሪማ', true, 'Ethiopian black cardamom', 'spices'),
  ('niter kibbeh', 'ንጥር ቅቤ', true, 'Spiced clarified butter', 'fats'),
  ('mitmita', 'ሚጥሚጣ', true, 'Hot spice blend', 'spices'),
  ('onions', 'ቅቅቀቀይነፎ', true, 'Common vegetable', 'vegetables'),
  ('garlic', 'ነፋጅነጥለጀሆሆነኮጣነነፋንትትስስኔጣሆኔነለስኮነስነንቅለየነዋጨከሆሆነነንጃጠያለኔጨለጃንለኔጃነይነፃጠየጥናጠነስትየኔንጠነትስለንንየነ', true, 'Aromatic vegetable', 'aromatics');
```

## Notes

- All timestamps are in UTC
- UUIDs are used for primary keys
- Row Level Security (RLS) is enabled on all tables
- Realtime subscriptions are available for community features
- Image uploads are stored in Supabase Storage with user-specific folders
