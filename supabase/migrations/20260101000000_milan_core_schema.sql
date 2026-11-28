-- ====================================================================
-- MILAN PLATFORM — COMPLETE PRODUCTION DATABASE MIGRATION
-- Dating + Serious Relationships + Matrimonial + Social Networking
-- PostgreSQL Schema with Row Level Security (RLS) & Triggers
-- ====================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. USERS & EXTENDED PROFILES
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(30) UNIQUE,
    role VARCHAR(30) DEFAULT 'user' CHECK (role IN ('user', 'support', 'moderator', 'admin', 'super_admin')),
    is_verified BOOLEAN DEFAULT FALSE,
    is_suspended BOOLEAN DEFAULT FALSE,
    is_banned BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.profiles (
    user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
    display_name VARCHAR(100) NOT NULL,
    dob DATE NOT NULL,
    gender VARCHAR(30) NOT NULL CHECK (gender IN ('male', 'female', 'non_binary', 'other')),
    bio TEXT,
    occupation VARCHAR(150),
    education VARCHAR(150),
    annual_income VARCHAR(50),
    height_cm INTEGER,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100),
    country VARCHAR(100) DEFAULT 'India',
    approx_lat DECIMAL(9, 6),
    approx_lng DECIMAL(9, 6),
    languages TEXT[] DEFAULT '{}',
    interests TEXT[] DEFAULT '{}',
    diet VARCHAR(50) DEFAULT 'Not Specified',
    smoking VARCHAR(50) DEFAULT 'Never',
    drinking VARCHAR(50) DEFAULT 'Never',
    religion VARCHAR(100),
    mother_tongue VARCHAR(100),
    marital_status VARCHAR(50) DEFAULT 'Never Married',
    avatar_url TEXT,
    profile_completion_percentage INTEGER DEFAULT 40,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Profile Photos
CREATE TABLE IF NOT EXISTS public.profile_photos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
    photo_url TEXT NOT NULL,
    is_primary BOOLEAN DEFAULT FALSE,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Relationship Modes Configuration
CREATE TABLE IF NOT EXISTS public.relationship_modes (
    profile_id UUID PRIMARY KEY REFERENCES public.profiles(user_id) ON DELETE CASCADE,
    is_dating_active BOOLEAN DEFAULT TRUE,
    is_serious_active BOOLEAN DEFAULT TRUE,
    is_matrimony_active BOOLEAN DEFAULT FALSE,
    current_active_mode VARCHAR(30) DEFAULT 'dating' CHECK (current_active_mode IN ('dating', 'serious', 'matrimony')),
    hide_from_dating BOOLEAN DEFAULT FALSE,
    hide_from_serious BOOLEAN DEFAULT FALSE,
    hide_from_matrimony BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Mode-specific fields & preferences
CREATE TABLE IF NOT EXISTS public.profile_preferences (
    profile_id UUID PRIMARY KEY REFERENCES public.profiles(user_id) ON DELETE CASCADE,
    min_age INTEGER DEFAULT 21,
    max_age INTEGER DEFAULT 35,
    max_distance_km INTEGER DEFAULT 50,
    preferred_genders TEXT[] DEFAULT '{"female"}',
    dating_intentions TEXT[] DEFAULT '{"something_casual", "dating_to_marry"}',
    preferred_religions TEXT[] DEFAULT '{}',
    preferred_education TEXT[] DEFAULT '{}',
    preferred_diet TEXT[] DEFAULT '{}',
    matrimony_manglik VARCHAR(30) DEFAULT 'does_not_matter',
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Personality and Compatibility Questionnaire
CREATE TABLE IF NOT EXISTS public.personality_answers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
    question_key VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL, -- 'lifestyle', 'values', 'communication', 'goals'
    question_text TEXT NOT NULL,
    answer_text TEXT NOT NULL,
    score_weight INTEGER DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(profile_id, question_key)
);

-- Verifications
CREATE TABLE IF NOT EXISTS public.profile_verifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
    verification_type VARCHAR(50) NOT NULL, -- 'selfie', 'govt_id', 'phone', 'email'
    status VARCHAR(30) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    selfie_url TEXT,
    id_document_type VARCHAR(50),
    reviewed_at TIMESTAMPTZ,
    reviewer_notes TEXT,
    submitted_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. MATCHING & DISCOVERY ENGINE
CREATE TABLE IF NOT EXISTS public.likes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sender_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    receiver_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    mode VARCHAR(30) NOT NULL CHECK (mode IN ('dating', 'serious', 'matrimony')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(sender_id, receiver_id, mode)
);

CREATE TABLE IF NOT EXISTS public.passes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sender_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    receiver_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    mode VARCHAR(30) NOT NULL CHECK (mode IN ('dating', 'serious', 'matrimony')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(sender_id, receiver_id, mode)
);

CREATE TABLE IF NOT EXISTS public.super_likes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sender_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    receiver_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    mode VARCHAR(30) NOT NULL CHECK (mode IN ('dating', 'serious', 'matrimony')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(sender_id, receiver_id, mode)
);

CREATE TABLE IF NOT EXISTS public.matches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user1_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    user2_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    mode VARCHAR(30) NOT NULL CHECK (mode IN ('dating', 'serious', 'matrimony')),
    is_active BOOLEAN DEFAULT TRUE,
    matched_at TIMESTAMPTZ DEFAULT NOW(),
    last_interaction_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user1_id, user2_id, mode)
);

CREATE TABLE IF NOT EXISTS public.saved_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    saved_profile_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, saved_profile_id)
);

-- 3. COMMUNICATION & MESSAGING
CREATE TABLE IF NOT EXISTS public.conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    match_id UUID REFERENCES public.matches(id) ON DELETE SET NULL,
    type VARCHAR(30) DEFAULT 'direct' CHECK (type IN ('direct', 'group', 'matrimonial_inquiry')),
    last_message_preview TEXT,
    last_message_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.conversation_members (
    conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    is_muted BOOLEAN DEFAULT FALSE,
    last_read_at TIMESTAMPTZ DEFAULT NOW(),
    joined_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY(conversation_id, user_id)
);

CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    message_type VARCHAR(30) DEFAULT 'text' CHECK (message_type IN ('text', 'image', 'video', 'audio', 'icebreaker')),
    media_url TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    is_edited BOOLEAN DEFAULT FALSE,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.message_reactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    message_id UUID NOT NULL REFERENCES public.messages(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    reaction VARCHAR(20) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(message_id, user_id)
);

-- Voice & Video Calling
CREATE TABLE IF NOT EXISTS public.calls (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
    initiator_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    receiver_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    call_type VARCHAR(20) NOT NULL CHECK (call_type IN ('audio', 'video')),
    status VARCHAR(30) DEFAULT 'initiated' CHECK (status IN ('initiated', 'ringing', 'connected', 'rejected', 'missed', 'ended')),
    room_id VARCHAR(100),
    duration_sec INTEGER DEFAULT 0,
    started_at TIMESTAMPTZ DEFAULT NOW(),
    ended_at TIMESTAMPTZ
);

-- 4. SOCIAL FEEDS & COMMUNITY
CREATE TABLE IF NOT EXISTS public.posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    media_urls TEXT[] DEFAULT '{}',
    media_type VARCHAR(30) DEFAULT 'text' CHECK (media_type IN ('text', 'image', 'video')),
    visibility VARCHAR(30) DEFAULT 'public' CHECK (visibility IN ('public', 'connections', 'matches', 'private')),
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    is_flagged BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    post_id UUID NOT NULL REFERENCES public.posts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.post_likes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    post_id UUID NOT NULL REFERENCES public.posts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(post_id, user_id)
);

CREATE TABLE IF NOT EXISTS public.saved_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    post_id UUID NOT NULL REFERENCES public.posts(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, post_id)
);

CREATE TABLE IF NOT EXISTS public.communities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    banner_url TEXT,
    member_count INTEGER DEFAULT 1,
    created_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.community_members (
    community_id UUID NOT NULL REFERENCES public.communities(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    role VARCHAR(30) DEFAULT 'member' CHECK (role IN ('member', 'moderator', 'admin')),
    joined_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (community_id, user_id)
);

CREATE TABLE IF NOT EXISTS public.events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    community_id UUID REFERENCES public.communities(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    cover_url TEXT,
    event_type VARCHAR(30) DEFAULT 'offline' CHECK (event_type IN ('offline', 'online')),
    location_name VARCHAR(150),
    event_date TIMESTAMPTZ NOT NULL,
    organizer_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    attendee_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.event_participants (
    event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    status VARCHAR(30) DEFAULT 'going' CHECK (status IN ('going', 'interested', 'cancelled')),
    joined_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (event_id, user_id)
);

-- 5. SAFETY, PRIVACY & FAMILY-ASSISTED MATRIMONY
CREATE TABLE IF NOT EXISTS public.blocked_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    blocker_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    blocked_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(blocker_id, blocked_id)
);

CREATE TABLE IF NOT EXISTS public.user_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reporter_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    reported_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    reason VARCHAR(100) NOT NULL,
    details TEXT,
    status VARCHAR(30) DEFAULT 'pending' CHECK (status IN ('pending', 'under_review', 'resolved', 'dismissed')),
    resolution_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.privacy_preferences (
    user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
    incognito_mode BOOLEAN DEFAULT FALSE,
    hide_distance BOOLEAN DEFAULT FALSE,
    hide_age BOOLEAN DEFAULT FALSE,
    blur_photos_for_unverified BOOLEAN DEFAULT FALSE,
    allow_search_by_phone BOOLEAN DEFAULT FALSE,
    show_online_status BOOLEAN DEFAULT TRUE,
    show_on_map BOOLEAN DEFAULT TRUE,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Family Delegation
CREATE TABLE IF NOT EXISTS public.family_invitations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    account_owner_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    invitee_email VARCHAR(255) NOT NULL,
    relationship_to_candidate VARCHAR(50) NOT NULL, -- 'parent', 'sibling', 'guardian', 'relative'
    invitation_code VARCHAR(32) UNIQUE NOT NULL,
    status VARCHAR(30) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'revoked', 'expired')),
    expires_at TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '7 days'),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.delegated_permissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    account_owner_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    delegate_user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    can_view_profiles BOOLEAN DEFAULT TRUE,
    can_express_interest BOOLEAN DEFAULT FALSE,
    can_manage_photos BOOLEAN DEFAULT FALSE,
    can_read_messages BOOLEAN DEFAULT FALSE, -- strictly false by default
    is_active BOOLEAN DEFAULT TRUE,
    granted_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(account_owner_id, delegate_user_id)
);

CREATE TABLE IF NOT EXISTS public.family_access_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    account_owner_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    delegate_user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    action_type VARCHAR(100) NOT NULL,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. BUSINESS & SUBSCRIPTIONS
CREATE TABLE IF NOT EXISTS public.subscription_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    plan_code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    price_inr INTEGER NOT NULL,
    billing_cycle VARCHAR(30) NOT NULL, -- 'monthly', 'quarterly', 'annual'
    features JSONB NOT NULL,
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    plan_code VARCHAR(50) NOT NULL,
    status VARCHAR(30) DEFAULT 'active' CHECK (status IN ('active', 'expired', 'cancelled')),
    starts_at TIMESTAMPTZ DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL,
    razorpay_subscription_id VARCHAR(100),
    razorpay_payment_id VARCHAR(100),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    plan_code VARCHAR(50) NOT NULL,
    amount_inr INTEGER NOT NULL,
    currency VARCHAR(10) DEFAULT 'INR',
    status VARCHAR(30) DEFAULT 'captured' CHECK (status IN ('created', 'authorized', 'captured', 'refunded', 'failed')),
    razorpay_order_id VARCHAR(100),
    razorpay_payment_id VARCHAR(100),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. NOTIFICATIONS & ADMIN AUDIT
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    sender_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    type VARCHAR(50) NOT NULL, -- 'new_match', 'new_like', 'super_like', 'new_message', 'incoming_call', 'verification_approved'
    title VARCHAR(150) NOT NULL,
    body TEXT NOT NULL,
    data JSONB DEFAULT '{}',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.admin_audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    admin_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    action VARCHAR(100) NOT NULL,
    target_type VARCHAR(50) NOT NULL,
    target_id UUID,
    details JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ====================================================================
-- AUTOMATIC MUTUAL MATCH TRIGGER
-- When user A likes user B and user B has already liked user A in the same mode:
-- Automatically insert into `matches` and generate initial notification
-- ====================================================================

CREATE OR REPLACE FUNCTION public.check_and_create_match()
RETURNS TRIGGER AS $$
DECLARE
    reciprocal_like RECORD;
    new_match_id UUID;
    conv_id UUID;
BEGIN
    -- Check if receiver has already liked sender in this mode
    SELECT * INTO reciprocal_like
    FROM public.likes
    WHERE sender_id = NEW.receiver_id
      AND receiver_id = NEW.sender_id
      AND mode = NEW.mode;

    IF FOUND THEN
        -- Create mutual match
        INSERT INTO public.matches (user1_id, user2_id, mode)
        VALUES (LEAST(NEW.sender_id, NEW.receiver_id), GREATEST(NEW.sender_id, NEW.receiver_id), NEW.mode)
        ON CONFLICT (user1_id, user2_id, mode) DO UPDATE SET is_active = TRUE
        RETURNING id INTO new_match_id;

        -- Create conversation for match
        INSERT INTO public.conversations (match_id, type)
        VALUES (new_match_id, 'direct')
        RETURNING id INTO conv_id;

        -- Add both participants
        INSERT INTO public.conversation_members (conversation_id, user_id)
        VALUES (conv_id, NEW.sender_id), (conv_id, NEW.receiver_id)
        ON CONFLICT DO NOTHING;

        -- Send match notifications
        INSERT INTO public.notifications (user_id, sender_id, type, title, body, data)
        VALUES 
        (NEW.sender_id, NEW.receiver_id, 'new_match', 'You have a new Match!', 'You and another member liked each other.', jsonb_build_object('match_id', new_match_id, 'mode', NEW.mode)),
        (NEW.receiver_id, NEW.sender_id, 'new_match', 'You have a new Match!', 'You and another member liked each other.', jsonb_build_object('match_id', new_match_id, 'mode', NEW.mode));
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trigger_mutual_match ON public.likes;
CREATE TRIGGER trigger_mutual_match
AFTER INSERT ON public.likes
FOR EACH ROW EXECUTE FUNCTION public.check_and_create_match();

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.passes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Profiles: Anyone authenticated can view non-hidden active profiles, owners can update their own
CREATE POLICY "Public profile view" ON public.profiles
    FOR SELECT TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.users u 
            WHERE u.id = profiles.user_id AND u.is_banned = FALSE
        )
    );

CREATE POLICY "Owner profile update" ON public.profiles
    FOR ALL TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- Messages: Only participants in the conversation can view and create messages
CREATE POLICY "Conversation members can view messages" ON public.messages
    FOR SELECT TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.conversation_members cm 
            WHERE cm.conversation_id = messages.conversation_id AND cm.user_id = auth.uid()
        )
    );

CREATE POLICY "Conversation members can insert messages" ON public.messages
    FOR INSERT TO authenticated
    WITH CHECK (
        auth.uid() = sender_id AND
        EXISTS (
            SELECT 1 FROM public.conversation_members cm 
            WHERE cm.conversation_id = messages.conversation_id AND cm.user_id = auth.uid()
        )
    );

-- Notifications: Only receiver can read and update
CREATE POLICY "User notifications policy" ON public.notifications
    FOR ALL TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);
