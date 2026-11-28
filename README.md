# MILAN — Real Connections. Meaningful Relationships.
### Dating + Serious Relationships + Matrimonial + Social Networking
**Complete Production-Ready Platform for Website, Android App & iOS App**

---

## 1. Executive Summary & Brand Identity

**MILAN** is an all-in-one relationship technology platform built for India and scalable worldwide. Rather than forcing adults to fragment their romantic and life journey across disparate apps (e.g. Tinder for dating, Shaadi.com for matrimony, Instagram for short videos, WhatsApp for chat), MILAN unifies these journeys under **one verified identity ecosystem** with **three distinct relationship modes** and an integrated **User Discovery Map & Reels Platform**.

### Final Mobile App Navigation Tabs:
Strictly organized into 5 primary tabs:
1. **Discover** (`/discover`): Multi-mode swipe discovery, compatibility matching, and relationship filters.
2. **Map** (`/map`): Interactive discovery map with three sub-sections:
   - **People**: Discover registered members by location (e.g., Gurugram, DLF Phase 3) with privacy perturbation.
   - **Reels**: Discover short videos tagged with specific public venues/landmarks (e.g., Cyber Hub).
   - **Both**: Unified dual-marker map showing user profiles and video thumbnails simultaneously.
3. **Reels** (`/reels`): Full-screen vertical short-video feed with auto-play, double-tap heart like, comments drawer, sharing, saves, and location tags that link directly back into the Map.
4. **Chat** (`/messages`): 1-on-1 real-time messaging, audio/video calling, voice notes, photos, and emoji reactions.
5. **Profile** (`/profile`): Multi-mode profile editor, photos, verification center, and **Location & Map Privacy** settings (Ghost Mode, City vs. Locality precision).

---

## 2. Technical Architecture

| Layer | Technologies |
|---|---|
| **Frontend Framework** | React 19, TypeScript, Vite |
| **Styling & Design System** | Tailwind CSS (Deep Burgundy `#6B1728`, Rose `#E15B7E`, Warm Coral `#FF6B6B`, Ivory `#FAF8F5`, Gold `#D4AF37`) |
| **State Management** | Zustand with persistent storage (`milan-storage-v1`) |
| **Animation & Gestures** | Framer Motion (Swipe physics, card stack gestures, modal transitions), Canvas Confetti |
| **Routing** | React Router DOM v7 |
| **Database & Backend** | Supabase (PostgreSQL with Row Level Security, Triggers & Edge Functions) |
| **Real-time Calling** | LiveKit WebRTC client architecture with encrypted HD audio & video |
| **Maps & Location** | Leaflet / OpenStreetMap with coordinate perturbation (approx. ±1.5 km neighborhood zone blur) |
| **Short Videos (Reels)** | HTML5 Video engine with custom gesture handlers, double-tap hearts, and location geotagging |
| **Payments** | Razorpay (Web & India payments) + App Store / Google Play In-App Purchase integration |
| **Mobile Platforms** | Capacitor 7 (Single shared codebase for Web, Android & iOS) |
| **Testing** | Vitest unit and integration test suite (16 automated tests) |

---

## 3. Directory Structure

```
milan/
├── android/                         # Native Android Studio project (Capacitor)
│   └── app/src/main/
│       └── AndroidManifest.xml      # Native permissions (Camera, Mic, GPS, Notifications)
├── ios/                             # Native Xcode project (Capacitor)
│   └── App/App/
│       └── Info.plist               # iOS privacy usage descriptions
├── supabase/
│   └── migrations/
│       ├── 20260101000000_milan_core_schema.sql       # PostgreSQL schema, RLS policies, match triggers
│       └── 20260102000000_reels_and_locations.sql    # Reels, likes, comments, saves & location index
├── src/
│   ├── components/
│   │   ├── common/                  # Header, MobileNavigation (5 Tabs), RelationshipModeSwitcher,
│   │   │                            # CallOverlay, MatchCelebrationModal
│   │   ├── discovery/               # SwipeCard, ProfileDetailsModal, FilterDrawer
│   │   └── reels/                   # ReelUploadModal (video preview, hashtags, location presets)
│   ├── data/
│   │   └── mockData.ts              # Rich Indian profiles & location-tagged Reels (Gurugram, Cyber Hub, etc.)
│   ├── pages/
│   │   ├── LandingPage.tsx          # High-conversion brand landing page
│   │   ├── auth/                    # Login, Onboarding (6 steps with 18+ check), Forgot Password
│   │   ├── modes/                   # DatingModePage, SeriousModePage, MatrimonyModePage
│   │   ├── chat/                    # MessagesPage (1-on-1 text, voice notes, photos, calling)
│   │   ├── map/                     # MapExplorerPage (People, Reels, Both sub-sections & search)
│   │   ├── reels/                   # ReelsPage (Full-screen vertical feed, snap scroll, comments)
│   │   ├── matches/                 # MatchesPage (mutual matches, admirers who liked you)
│   │   ├── social/                  # CommunityFeedPage, EventsCommunitiesPage
│   │   ├── matrimony/               # FamilyAssistedPage (delegation permissions & audit)
│   │   ├── ai/                      # AiAssistantPage (bio generator, icebreakers, date ideas)
│   │   ├── verification/            # VerificationCenterPage (selfie liveness & Govt ID check)
│   │   ├── premium/                 # PremiumPlansPage (Razorpay checkout & VIP tiers)
│   │   ├── profile/                 # ProfilePage (multi-mode bio editor & Location Privacy)
│   │   ├── settings/                # SettingsPage (incognito mode, privacy & account deletion)
│   │   ├── admin/                   # AdminDashboardPage (KPIs, user bans, content moderation)
│   │   └── legal/                   # SafetyCenterPage, TermsPage, PrivacyPage, GuidelinesPage
│   ├── services/
│   │   ├── aiService.ts             # Compatibility analysis, icebreakers, moderation scanner
│   │   ├── callingService.ts        # LiveKit WebRTC audio/video call token manager
│   │   ├── locationService.ts       # Privacy obfuscation & Haversine distance calculator
│   │   ├── paymentService.ts        # Razorpay integration & sandbox simulation
│   │   └── supabase.ts              # Supabase database & auth client with graceful fallback
│   ├── store/
│   │   └── useAppStore.ts           # Central Zustand store (all state, swipes, reels, calls & chats)
│   ├── types/
│   │   └── index.ts                 # Complete TypeScript domain interfaces (Reel, LocationDetail, etc.)
│   ├── App.tsx                      # Root shell & route configurations (/reels, /map, /discover)
│   ├── index.css                    # Tailwind CSS & mobile safe-area insets
│   └── main.tsx                     # React application entrypoint
├── tests/
│   └── milan.test.ts                # Vitest automated test suite (16 passed)
├── capacitor.config.ts              # Capacitor configuration for Android & iOS
├── package.json                     # Project manifest and scripts
├── tailwind.config.js               # Milan Burgundy / Rose / Coral / Gold color system
└── tsconfig.json                    # TypeScript compiler configuration
```

---

## 4. How to Run the Application

### 1. Prerequisites
- Node.js (v18+ or v20+)
- npm or yarn

### 2. Install & Start Development Server
```bash
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Run Automated Tests
```bash
npm run test
```

### 4. Build Production Bundle & Sync Mobile Apps
```bash
npm run build
npx cap sync
```

---

## 5. Security & Location Privacy Principles
- **No Exact Coordinate Exposure**: Private residence or exact coordinates are **never** stored or broadcast. The platform automatically introduces randomized geographic jitter ($\pm 1.5\text{ km}$) for privacy.
- **Ghost Mode / Opt-Out**: Users can disable People Map Discovery at any time in Profile Settings (`enableMapDiscovery: false`), instantly removing their marker from all queries.
- **Creator-Controlled Geotagging**: Reel locations are explicitly chosen by creators from public landmarks/venues (e.g. Cyber Hub, Gurugram). GPS metadata is never extracted automatically from uploaded media.
#   m i l a n  
 