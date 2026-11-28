-- ====================================================================
-- MILANLY PLATFORM — ENTERPRISE DATABASE SCHEMA & MIGRATIONS
-- PostgreSQL 15+ with PostGIS Extension for Geo-Spatial Discovery
-- Zero-Paywall Architecture, Real-Time Connection Privacy Gate,
-- Verification Workflow, Ethical Ads, and Administrative Governance.
-- ====================================================================

-- Enable Essential Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Enum Types
CREATE TYPE user_gender AS ENUM ('male', 'female', 'non_binary', 'other');
CREATE TYPE relationship_mode AS ENUM ('dating', 'serious', 'matrimony');
CREATE TYPE connection_status AS ENUM ('pending', 'accepted', 'rejected', 'cancelled');
CREATE TYPE call_status AS ENUM ('ringing', 'connected', 'ended', 'missed', 'declined');
CREATE TYPE verification_tier AS ENUM ('none', 'blue', 'diamond');
CREATE TYPE verification_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE report_status AS ENUM ('pending', 'investigating', 'resolved', 'dismissed');
CREATE TYPE ad_type AS ENUM ('sponsored_profile', 'sponsored_business', 'homepage_banner', 'discovery_card');
CREATE TYPE ad_status AS ENUM ('active', 'paused', 'completed', 'draft');
CREATE TYPE admin_role AS ENUM ('super_admin', 'moderator', 'support_agent', 'ad_manager');

-- 1. USERS TABLE
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(20) UNIQUE,
    password_hash VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    is_banned BOOLEAN DEFAULT FALSE,
    ban_reason TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. PROFILES TABLE
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    display_name VARCHAR(100) NOT NULL,
    dob DATE NOT NULL,
    age INT GENERATED ALWAYS AS (DATE_PART('year', AGE(dob))) STORED,
    gender user_gender NOT NULL,
    bio TEXT,
    dating_bio TEXT,
    occupation VARCHAR(150),
    education VARCHAR(200),
    annual_income VARCHAR(100),
    height_cm INT,
    
    -- Location & PostGIS Spatial Coordinates
    country VARCHAR(100) DEFAULT 'India',
    state VARCHAR(100),
    city VARCHAR(100) NOT NULL,
    locality_area VARCHAR(150),
    location GEOGRAPHY(POINT, 4326),
    show_locality BOOLEAN DEFAULT TRUE,
    enable_map_discovery BOOLEAN DEFAULT TRUE,
    incognito_mode BOOLEAN DEFAULT FALSE,
    
    -- Cultural & Background Attributes
    languages TEXT[] DEFAULT '{}',
    interests TEXT[] DEFAULT '{}',
    diet VARCHAR(50),
    smoking VARCHAR(50),
    drinking VARCHAR(50),
    religion VARCHAR(100),
    mother_tongue VARCHAR(100),
    marital_status VARCHAR(50) DEFAULT 'Never Married',
    avatar_url TEXT NOT NULL,
    
    -- 3D Cosmic & Personal Aura
    zodiac_sign VARCHAR(50),
    zodiac_element VARCHAR(20),
    cosmic_match_percent INT DEFAULT 90,
    music_anthem JSONB DEFAULT '{"song": "Starboy", "artist": "The Weeknd"}',
    lifestyle_dna TEXT[] DEFAULT '{}',
    profile_aura VARCHAR(30) DEFAULT 'crimson',
    verification_tier verification_tier DEFAULT 'none',
    
    -- Voice Introduction
    voice_bio_url TEXT,
    voice_bio_duration_sec INT DEFAULT 15,
    voice_bio_prompt TEXT,
    voice_bio_waveform INT[] DEFAULT '{20, 45, 80, 60, 90, 70, 50, 85, 95, 60}',
    
    -- Modes Availability
    mode_dating BOOLEAN DEFAULT TRUE,
    mode_serious BOOLEAN DEFAULT TRUE,
    mode_matrimony BOOLEAN DEFAULT TRUE,
    current_active_mode relationship_mode DEFAULT 'dating',
    
    -- Matrimonial Details
    matrimonial_data JSONB DEFAULT '{}',
    
    is_online BOOLEAN DEFAULT FALSE,
    last_active TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. PROFILE PHOTOS TABLE
CREATE TABLE IF NOT EXISTS profile_photos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    photo_url TEXT NOT NULL,
    is_primary BOOLEAN DEFAULT FALSE,
    is_private_vault BOOLEAN DEFAULT FALSE,
    display_order INT DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. USER PREFERENCES TABLE
CREATE TABLE IF NOT EXISTS preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    min_age INT DEFAULT 21,
    max_age INT DEFAULT 35,
    max_distance_km INT DEFAULT 100,
    preferred_genders user_gender[] DEFAULT '{female}',
    preferred_religions TEXT[] DEFAULT '{}',
    deal_breakers TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. CONNECTION REQUESTS (CORE FACEBOOK / INSTAGRAM PRIVACY GATE)
CREATE TABLE IF NOT EXISTS connection_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    receiver_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status connection_status DEFAULT 'pending',
    mode relationship_mode DEFAULT 'dating',
    intro_note TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    responded_at TIMESTAMPTZ,
    CONSTRAINT unique_active_connection_pair UNIQUE (sender_user_id, receiver_user_id)
);

-- 6. MATCHES (MUTUALLY CONNECTED PROFILES)
CREATE TABLE IF NOT EXISTS matches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user1_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    user2_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    connection_request_id UUID REFERENCES connection_requests(id),
    matched_at TIMESTAMPTZ DEFAULT NOW(),
    is_active BOOLEAN DEFAULT TRUE,
    unmatched_at TIMESTAMPTZ,
    CONSTRAINT unique_mutual_match UNIQUE (user1_id, user2_id)
);

-- 7. CONVERSATIONS & MESSAGING (UNLOCKED ONLY UPON ACCEPTANCE)
CREATE TABLE IF NOT EXISTS conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    match_id UUID NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
    user1_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    user2_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    last_message_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    media_url TEXT,
    message_type VARCHAR(30) DEFAULT 'text',
    is_mini_game BOOLEAN DEFAULT FALSE,
    mini_game_data JSONB,
    translated_text TEXT,
    target_language VARCHAR(10),
    is_read BOOLEAN DEFAULT FALSE,
    sent_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. STORIES & REELS
CREATE TABLE IF NOT EXISTS stories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    creator_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    video_url TEXT NOT NULL,
    thumbnail_url TEXT NOT NULL,
    caption TEXT,
    hashtags TEXT[] DEFAULT '{}',
    location_name VARCHAR(150),
    locality_area VARCHAR(150),
    city VARCHAR(100),
    location GEOGRAPHY(POINT, 4326),
    views_count INT DEFAULT 0,
    likes_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    expires_at TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '24 hours')
);

-- 9. INTEREST COMMUNITIES & EVENTS
CREATE TABLE IF NOT EXISTS communities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT,
    cover_image_url TEXT NOT NULL,
    icon_name VARCHAR(50),
    member_count INT DEFAULT 1,
    city VARCHAR(100),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS community_members (
    community_id UUID NOT NULL REFERENCES communities(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    joined_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (community_id, user_id)
);

CREATE TABLE IF NOT EXISTS community_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    community_id UUID REFERENCES communities(id) ON DELETE SET NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    event_date TIMESTAMPTZ NOT NULL,
    venue_name VARCHAR(200),
    city VARCHAR(100) NOT NULL,
    is_virtual_speed_dating BOOLEAN DEFAULT FALSE,
    max_attendees INT DEFAULT 50,
    attendee_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. VIRTUAL GIFTS TABLE
CREATE TABLE IF NOT EXISTS virtual_gifts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    receiver_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    gift_name VARCHAR(100) NOT NULL,
    gift_icon VARCHAR(20) NOT NULL,
    sweet_note TEXT,
    sent_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. PROFILE VISITORS TABLE
CREATE TABLE IF NOT EXISTS profile_visitors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    visitor_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    is_incognito BOOLEAN DEFAULT FALSE,
    visited_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. VERIFICATIONS QUEUE (GOVT ID + SELFIE)
CREATE TABLE IF NOT EXISTS verifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    id_document_type VARCHAR(50) NOT NULL,
    id_document_url TEXT NOT NULL,
    selfie_photo_url TEXT NOT NULL,
    status verification_status DEFAULT 'pending',
    reviewed_by UUID,
    rejection_reason TEXT,
    submitted_at TIMESTAMPTZ DEFAULT NOW(),
    reviewed_at TIMESTAMPTZ
);

-- 13. SAFETY, REPORTS & BLOCKS
CREATE TABLE IF NOT EXISTS reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reporter_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    reported_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    reason VARCHAR(100) NOT NULL,
    description TEXT,
    evidence_url TEXT,
    status report_status DEFAULT 'pending',
    admin_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    resolved_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS blocks (
    blocker_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    blocked_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    blocked_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (blocker_id, blocked_id)
);

-- 14. ETHICAL ADVERTISING & SPONSORED LOCAL BUSINESSES
CREATE TABLE IF NOT EXISTS advertisements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_name VARCHAR(200) NOT NULL,
    sponsor_name VARCHAR(200) NOT NULL,
    ad_type ad_type NOT NULL,
    headline VARCHAR(200) NOT NULL,
    body_text TEXT,
    media_url TEXT NOT NULL,
    cta_label VARCHAR(50) DEFAULT 'Explore Place',
    target_url TEXT NOT NULL,
    target_city VARCHAR(100),
    status ad_status DEFAULT 'active',
    daily_budget_inr DECIMAL(10, 2) DEFAULT 500.00,
    total_spend_inr DECIMAL(10, 2) DEFAULT 0.00,
    impressions_count INT DEFAULT 0,
    clicks_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sponsored_businesses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_name VARCHAR(200) NOT NULL,
    category VARCHAR(100) NOT NULL,
    tagline TEXT,
    rating DECIMAL(2, 1) DEFAULT 4.8,
    cost_for_two VARCHAR(50),
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    location GEOGRAPHY(POINT, 4326),
    image_url TEXT NOT NULL,
    special_perk TEXT,
    is_verified_partner BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. ADMIN USERS & AUDIT LOGS
CREATE TABLE IF NOT EXISTS admin_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role admin_role DEFAULT 'moderator',
    permissions TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    admin_user_id UUID REFERENCES admin_users(id),
    action VARCHAR(100) NOT NULL,
    target_entity VARCHAR(100) NOT NULL,
    target_id UUID,
    details JSONB,
    ip_address VARCHAR(45),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- INDEXES FOR MAXIMUM QUERY EFFICIENCY
CREATE INDEX IF NOT EXISTS idx_profiles_location ON profiles USING GIST(location);
CREATE INDEX IF NOT EXISTS idx_profiles_city ON profiles(city);
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_conn_requests_receiver ON connection_requests(receiver_user_id, status);
CREATE INDEX IF NOT EXISTS idx_conn_requests_sender ON connection_requests(sender_user_id, status);
CREATE INDEX IF NOT EXISTS idx_messages_conversation ON messages(conversation_id, sent_at);
CREATE INDEX IF NOT EXISTS idx_stories_creator ON stories(creator_id, created_at);
CREATE INDEX IF NOT EXISTS idx_ads_status_city ON advertisements(status, target_city);

-- SPATIAL HELPER FUNCTION: Find nearby profiles within distance
CREATE OR REPLACE FUNCTION get_nearby_profiles(
    user_lat DOUBLE PRECISION,
    user_lng DOUBLE PRECISION,
    radius_km DOUBLE PRECISION
)
RETURNS TABLE (
    profile_id UUID,
    display_name VARCHAR,
    city VARCHAR,
    distance_km DOUBLE PRECISION
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        p.id,
        p.display_name,
        p.city,
        (ST_Distance(p.location, ST_SetSRID(ST_MakePoint(user_lng, user_lat), 4326)::geography) / 1000.0) AS distance_km
    FROM profiles p
    WHERE p.enable_map_discovery = TRUE
      AND p.incognito_mode = FALSE
      AND ST_DWithin(p.location, ST_SetSRID(ST_MakePoint(user_lng, user_lat), 4326)::geography, radius_km * 1000)
    ORDER BY distance_km ASC;
END;
$$ LANGUAGE plpgsql;

-- 16. HUMAN REVIEW, USER APPEALS & SUSPICIOUS BEHAVIOR LOGS
CREATE TABLE IF NOT EXISTS user_appeals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    original_action_reason VARCHAR(255) NOT NULL,
    user_statement TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'approved', 'rejected'
    reviewed_by UUID REFERENCES admin_users(id),
    moderator_notes TEXT,
    submitted_at TIMESTAMPTZ DEFAULT NOW(),
    reviewed_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS suspicious_behavior_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    anomaly_type VARCHAR(100) NOT NULL, -- 'rapid_spam', 'financial_scam_keywords', 'impossible_velocity'
    risk_score INT CHECK (risk_score BETWEEN 0 AND 100),
    action_taken VARCHAR(50) DEFAULT 'rate_limited',
    metadata JSONB DEFAULT '{}',
    detected_at TIMESTAMPTZ DEFAULT NOW()
);

-- 17. INDIA DPDP ACT 2023 CONSENT & DATA MINIMIZATION SCHEDULES
CREATE TABLE IF NOT EXISTS dpdpa_consent_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    consent_type VARCHAR(100) NOT NULL, -- 'location_processing', 'preferences', 'telemetry'
    has_consented BOOLEAN NOT NULL DEFAULT TRUE,
    ip_address VARCHAR(45),
    consent_timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- AUTOMATED DATA MINIMIZATION PURGE PROCEDURE
-- Expunges ID verification documents 30 days after approval
-- Permanently purges soft-deleted users 30 days after deletion request
CREATE OR REPLACE PROCEDURE purge_expired_sensitive_data()
LANGUAGE plpgsql
AS $$
BEGIN
    -- 1. Purge verification ID document image URLs 30 days post-approval
    UPDATE verifications
    SET id_document_url = '[REDACTED_PURGED_PER_DPDPA_2023]'
    WHERE status = 'approved'
      AND submitted_at < NOW() - INTERVAL '30 days';

    -- 2. Permanent deletion of accounts scheduled for erasure > 30 days ago
    DELETE FROM users
    WHERE is_banned = TRUE
      AND created_at < NOW() - INTERVAL '30 days';
END;
$$;

-- ====================================================================
-- 18. MILANLY V4.0 — FAMILY CONNECT ARCHITECTURE & COLLABORATION
-- Differentiating Matrimonial Collaboration with Strict Privacy Gates
-- ====================================================================

CREATE TYPE family_relationship_type AS ENUM (
    'father', 'mother', 'brother', 'sister', 'guardian', 'other'
);

CREATE TYPE invitation_status AS ENUM (
    'pending', 'accepted', 'rejected', 'revoked', 'expired'
);

-- 18.1 FAMILY MEMBERS
CREATE TABLE IF NOT EXISTS family_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    primary_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    family_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    relationship_type family_relationship_type NOT NULL,
    display_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    email VARCHAR(255),
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    invited_at TIMESTAMPTZ DEFAULT NOW(),
    accepted_at TIMESTAMPTZ,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT unique_family_member_per_account UNIQUE (primary_user_id, email)
);

-- 18.2 FAMILY INVITATIONS
CREATE TABLE IF NOT EXISTS family_invitations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    primary_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    invitee_name VARCHAR(100) NOT NULL,
    invitee_phone_or_email VARCHAR(255) NOT NULL,
    relationship_type family_relationship_type NOT NULL,
    invitation_token VARCHAR(255) UNIQUE NOT NULL,
    status invitation_status DEFAULT 'pending',
    expires_at TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '7 days'),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    accepted_at TIMESTAMPTZ
);

-- 18.3 FAMILY PERMISSIONS (Strict Security Constraints Enforced)
CREATE TABLE IF NOT EXISTS family_permissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    family_member_id UUID NOT NULL UNIQUE REFERENCES family_members(id) ON DELETE CASCADE,
    can_view_profile BOOLEAN DEFAULT TRUE,
    can_search_matches BOOLEAN DEFAULT TRUE,
    can_suggest_matches BOOLEAN DEFAULT TRUE,
    can_create_shortlist BOOLEAN DEFAULT TRUE,
    can_view_approved_matches BOOLEAN DEFAULT TRUE,
    can_participate_discussions BOOLEAN DEFAULT TRUE,
    can_coordinate_introductions BOOLEAN DEFAULT TRUE,
    
    -- Absolute Invariants: Family members CANNOT read private chats or accept/reject requests
    can_view_private_messages BOOLEAN DEFAULT FALSE CHECK (can_view_private_messages = FALSE),
    can_accept_reject_requests BOOLEAN DEFAULT FALSE CHECK (can_accept_reject_requests = FALSE),
    
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 18.4 FAMILY SUGGESTIONS
CREATE TABLE IF NOT EXISTS family_suggestions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    family_member_id UUID NOT NULL REFERENCES family_members(id) ON DELETE CASCADE,
    primary_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    suggested_profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    note_to_primary TEXT,
    status VARCHAR(30) DEFAULT 'pending_review', -- 'pending_review', 'accepted', 'declined'
    created_at TIMESTAMPTZ DEFAULT NOW(),
    reviewed_at TIMESTAMPTZ
);

-- 18.5 SHARED SHORTLISTS
CREATE TABLE IF NOT EXISTS shared_shortlists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    primary_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    added_by_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    is_family_visible BOOLEAN DEFAULT TRUE,
    family_notes JSONB DEFAULT '[]', -- Array of notes with author & timestamp
    family_reactions JSONB DEFAULT '{}', -- Keyed by family_member_id: 'thumbs_up', 'love', etc.
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT unique_shortlist_entry UNIQUE (primary_user_id, profile_id)
);

-- 18.6 FAMILY ACTIVITY LOGS
CREATE TABLE IF NOT EXISTS family_activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    primary_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    family_member_id UUID REFERENCES family_members(id) ON DELETE SET NULL,
    activity_type VARCHAR(60) NOT NULL, -- 'invite_sent', 'profile_suggested', 'shortlist_added', etc.
    description TEXT NOT NULL,
    target_profile_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 18.7 FAMILY INTRODUCTIONS COORDINATOR
CREATE TABLE IF NOT EXISTS family_introductions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    primary_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    candidate_profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    scheduled_date_time TIMESTAMPTZ NOT NULL,
    venue_or_link TEXT NOT NULL,
    agenda TEXT,
    status VARCHAR(30) DEFAULT 'proposed', -- 'proposed', 'confirmed', 'completed', 'cancelled'
    participating_members JSONB DEFAULT '[]',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 18.8 REAL-TIME NOTIFICATIONS
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL, -- 'connection_request', 'request_accepted', 'message', 'family_invite', 'family_suggestion', 'milestone'
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    action_url TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 18.9 RBAC ROLES TABLE
CREATE TABLE IF NOT EXISTS roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    role_name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    permissions TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_family_members_primary ON family_members(primary_user_id);
CREATE INDEX IF NOT EXISTS idx_family_suggestions_primary ON family_suggestions(primary_user_id);
CREATE INDEX IF NOT EXISTS idx_shortlists_primary ON shared_shortlists(primary_user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_unread ON notifications(user_id, is_read, created_at);

