-- ====================================================================
-- MILAN PLATFORM — REELS & LOCATION DISCOVERY SCHEMA EXTENSION
-- Tables: reels, reel_likes, reel_comments, reel_saves
-- Profile Location Extensions: locality_area, show_locality, enable_map_discovery
-- ====================================================================

-- 1. Extend profiles table with location hierarchy and privacy flags
ALTER TABLE IF EXISTS public.profiles
ADD COLUMN IF NOT EXISTS locality_area TEXT DEFAULT 'DLF Phase 3',
ADD COLUMN IF NOT EXISTS show_locality BOOLEAN DEFAULT true,
ADD COLUMN IF NOT EXISTS enable_map_discovery BOOLEAN DEFAULT true;

-- Spatial search index on profiles by city and approximate coordinates
CREATE INDEX IF NOT EXISTS idx_profiles_location_discovery 
ON public.profiles(city, approx_lat, approx_lng) 
WHERE enable_map_discovery = true;

-- 2. Create Reels table
CREATE TABLE IF NOT EXISTS public.reels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    video_url TEXT NOT NULL,
    thumbnail_url TEXT NOT NULL,
    caption TEXT DEFAULT '',
    hashtags TEXT[] DEFAULT '{}',
    location_name TEXT NOT NULL,
    locality_area TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    country TEXT NOT NULL DEFAULT 'India',
    approx_lat DOUBLE PRECISION NOT NULL,
    approx_lng DOUBLE PRECISION NOT NULL,
    views_count INTEGER DEFAULT 0,
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    saves_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for Reels discovery by location and creation time
CREATE INDEX IF NOT EXISTS idx_reels_created_at ON public.reels(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_reels_location ON public.reels(city, locality_area);
CREATE INDEX IF NOT EXISTS idx_reels_coords ON public.reels(approx_lat, approx_lng);
CREATE INDEX IF NOT EXISTS idx_reels_user_id ON public.reels(user_id);

-- 3. Create Reel Likes table
CREATE TABLE IF NOT EXISTS public.reel_likes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reel_id UUID NOT NULL REFERENCES public.reels(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(reel_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_reel_likes_reel ON public.reel_likes(reel_id);
CREATE INDEX IF NOT EXISTS idx_reel_likes_user ON public.reel_likes(user_id);

-- 4. Create Reel Comments table
CREATE TABLE IF NOT EXISTS public.reel_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reel_id UUID NOT NULL REFERENCES public.reels(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    text TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    likes_count INTEGER DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_reel_comments_reel ON public.reel_comments(reel_id, created_at DESC);

-- 5. Create Reel Saves / Bookmarks table
CREATE TABLE IF NOT EXISTS public.reel_saves (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reel_id UUID NOT NULL REFERENCES public.reels(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(reel_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_reel_saves_user ON public.reel_saves(user_id);

-- 6. Row Level Security (RLS) Policies
ALTER TABLE public.reels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reel_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reel_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reel_saves ENABLE ROW LEVEL SECURITY;

-- Reels: Anyone can read published reels; creators can insert/update/delete their own
CREATE POLICY "Public read for reels" 
ON public.reels FOR SELECT USING (true);

CREATE POLICY "Authenticated users can publish reels" 
ON public.reels FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Creators can update their reels" 
ON public.reels FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Creators can delete their reels" 
ON public.reels FOR DELETE USING (auth.uid() = user_id);

-- Reel Likes: Read is public; auth user can insert/delete their own like
CREATE POLICY "Public read for reel likes" 
ON public.reel_likes FOR SELECT USING (true);

CREATE POLICY "Users can like reels" 
ON public.reel_likes FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can unlike reels" 
ON public.reel_likes FOR DELETE USING (auth.uid() = user_id);

-- Reel Comments: Read is public; auth user can insert comments
CREATE POLICY "Public read for reel comments" 
ON public.reel_comments FOR SELECT USING (true);

CREATE POLICY "Users can comment on reels" 
ON public.reel_comments FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Reel Saves: Users can manage their own saves
CREATE POLICY "Users can view their saved reels" 
ON public.reel_saves FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can save reels" 
ON public.reel_saves FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can unsave reels" 
ON public.reel_saves FOR DELETE USING (auth.uid() = user_id);
