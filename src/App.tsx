// ====================================================================
// MILANLY V4.0 — MASTER APPLICATION ROUTER & ROOT SHELL
// Complete 34-Page Relationship Ecosystem:
// Dating + Matrimony + Friendship + Family Connect + AI Matchmaker
// 100% Free Forever Architecture with Real-Time Privacy Gates
// ====================================================================

import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MilanlyHeader } from './components/milanly/MilanlyHeader';
import { MilanlySidebar } from './components/milanly/MilanlySidebar';
import { MilanlyDashboard } from './components/milanly/MilanlyDashboard';
import { CallOverlay } from './components/common/CallOverlay';
import { Background3D } from './components/common/Background3D';
import { CookieConsentBanner } from './components/common/CookieConsentBanner';

// Sub-Pages
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { SignUpPage } from './pages/auth/SignUpPage';
import { OtpVerificationPage } from './pages/auth/OtpVerificationPage';
import { OnboardingPage } from './pages/auth/OnboardingPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { ProfileCreationPage } from './pages/profile/ProfileCreationPage';
import { ProfilePage } from './pages/profile/ProfilePage';
import { ProfileDetailsPage } from './pages/profile/ProfileDetailsPage';
import { VoiceIntroPage } from './pages/profile/VoiceIntroPage';
import { ProfileVisitorsPage } from './pages/profile/ProfileVisitorsPage';

// Four Core Modes: Matrimony, Dating, Friendship, Family Connect
import { MatrimonyModePage } from './pages/modes/MatrimonyModePage';
import { SeriousModePage } from './pages/modes/SeriousModePage';
import { DatingModePage } from './pages/modes/DatingModePage';
import { FriendshipModePage } from './pages/modes/FriendshipModePage';
import { FamilyConnectDashboardPage } from './pages/family/FamilyConnectDashboardPage';
import { FamilyAssistedPage } from './pages/matrimony/FamilyAssistedPage';

// Discovery, Map & Matches
import { DiscoverPeoplePage } from './pages/discovery/DiscoverPeoplePage';
import { DailyMatchesPage } from './pages/discovery/DailyMatchesPage';
import { CompatibilityDashboardPage } from './pages/discovery/CompatibilityDashboardPage';
import { MapExplorerPage } from './pages/map/MapExplorerPage';
import { NearbyPeoplePage } from './pages/map/NearbyPeoplePage';
import { ConnectionRequestsPage } from './pages/matches/ConnectionRequestsPage';
import { MatchesPage } from './pages/matches/MatchesPage';
import { RelationshipMilestonesPage } from './pages/matches/RelationshipMilestonesPage';

// Chat, Calls, AI & Social
import { MessagesPage } from './pages/chat/MessagesPage';
import { VideoCallingPage } from './pages/chat/VideoCallingPage';
import { AiAssistantPage } from './pages/ai/AiAssistantPage';
import { ReelsPage } from './pages/reels/ReelsPage';
import { CommunityFeedPage } from './pages/social/CommunityFeedPage';
import { EventsCommunitiesPage } from './pages/social/EventsCommunitiesPage';
import { SpeedChemistryPage } from './pages/social/SpeedChemistryPage';
import { VirtualGiftsPage } from './pages/gifts/VirtualGiftsPage';
import { VirtualDatePlannerPage } from './pages/dating/VirtualDatePlannerPage';

// Admin, Settings, Legal & Support
import { NotificationsPage } from './pages/notifications/NotificationsPage';
import { SettingsPage } from './pages/settings/SettingsPage';
import { PrivacySettingsPage } from './pages/settings/PrivacySettingsPage';
import { VerificationCenterPage } from './pages/verification/VerificationCenterPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { SafetyCenterPage } from './pages/legal/SafetyCenterPage';
import { HelpSupportPage } from './pages/legal/HelpSupportPage';
import { TermsPage } from './pages/legal/TermsPage';
import { PrivacyPage } from './pages/legal/PrivacyPage';
import { GuidelinesPage } from './pages/legal/GuidelinesPage';

const AppLayout: React.FC = () => {
  const location = useLocation();
  const [globalSearch, setGlobalSearch] = useState('');

  // Hide navbars on auth screens and onboarding
  const hideNavigation = [
    '/login', 
    '/signin', 
    '/signup', 
    '/register', 
    '/verify-otp',
    '/otp',
    '/onboarding', 
    '/forgot-password'
  ].includes(location.pathname);

  return (
    <div className="relative min-h-screen flex flex-col milanly-bg text-slate-100 transition-colors overflow-x-hidden selection:bg-[#d81783] selection:text-white">
      {/* Interactive 3D Ambient Constellation Background */}
      <Background3D />

      {/* Milanly Signature Header */}
      {!hideNavigation && (
        <MilanlyHeader 
          onSearch={(q) => setGlobalSearch(q)} 
          onLiveClick={() => window.location.href = '/speed-chemistry'} 
        />
      )}

      {/* App Body: Main Content Stage with Header Navigation & Right Drawer */}
      <div className="relative z-10 flex flex-1 w-full">
        <main className="flex-1 overflow-x-hidden min-h-[calc(100vh-4rem)]">
          <Routes>
            {/* 1. Landing Page */}
            <Route path="/landing" element={<LandingPage />} />
            <Route path="/welcome" element={<LandingPage />} />

            {/* 2 & 3. Registration & Login */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signin" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/register" element={<SignUpPage />} />

            {/* 4. OTP Verification */}
            <Route path="/verify-otp" element={<OtpVerificationPage />} />
            <Route path="/otp" element={<OtpVerificationPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            {/* 5. Guided Onboarding */}
            <Route path="/onboarding" element={<OnboardingPage />} />

            {/* 6. Profile Creation */}
            <Route path="/create-profile" element={<ProfileCreationPage />} />
            <Route path="/profile/create" element={<ProfileCreationPage />} />

            {/* 7. Personal Dashboard */}
            <Route path="/" element={<MilanlyDashboard searchQuery={globalSearch} />} />
            <Route path="/dashboard" element={<MilanlyDashboard searchQuery={globalSearch} />} />

            {/* 8. Matrimony Dashboard */}
            <Route path="/matrimony" element={<MatrimonyModePage />} />
            <Route path="/serious" element={<SeriousModePage />} />

            {/* 9. Dating Dashboard */}
            <Route path="/dating" element={<DatingModePage />} />
            <Route path="/dating-mode" element={<DatingModePage />} />

            {/* 10. Friendship Dashboard */}
            <Route path="/friendship" element={<FriendshipModePage />} />
            <Route path="/friends" element={<FriendshipModePage />} />

            {/* 11. Family Dashboard (Section 6) */}
            <Route path="/family" element={<FamilyConnectDashboardPage />} />
            <Route path="/family-connect" element={<FamilyConnectDashboardPage />} />
            <Route path="/family-dashboard" element={<FamilyConnectDashboardPage />} />
            <Route path="/family-assisted" element={<FamilyAssistedPage />} />

            {/* 12. Discover People */}
            <Route path="/discover" element={<DiscoverPeoplePage />} />

            {/* 13. AI Matchmaker */}
            <Route path="/ai-matchmaker" element={<AiAssistantPage />} />
            <Route path="/ai-match" element={<AiAssistantPage />} />
            <Route path="/ai-assistant" element={<AiAssistantPage />} />

            {/* 14. Daily Matches */}
            <Route path="/daily-matches" element={<DailyMatchesPage />} />

            {/* 15. Profile Details */}
            <Route path="/profile/:id" element={<ProfileDetailsPage />} />
            <Route path="/profile" element={<ProfilePage />} />

            {/* 16. Interactive Map */}
            <Route path="/map" element={<MapExplorerPage />} />

            {/* 17. Nearby People */}
            <Route path="/nearby" element={<NearbyPeoplePage />} />

            {/* 18. Connection Requests */}
            <Route path="/requests" element={<ConnectionRequestsPage />} />
            <Route path="/connection-requests" element={<ConnectionRequestsPage />} />

            {/* 19. My Matches */}
            <Route path="/matches" element={<MatchesPage />} />
            <Route path="/milestones" element={<RelationshipMilestonesPage />} />

            {/* 20. Private Messaging */}
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/chat" element={<MessagesPage />} />

            {/* 21. Voice Introduction */}
            <Route path="/voice-intro" element={<VoiceIntroPage />} />
            <Route path="/voice-bio" element={<VoiceIntroPage />} />

            {/* 22. Video Calling */}
            <Route path="/video-calling" element={<VideoCallingPage />} />
            <Route path="/video-call" element={<VideoCallingPage />} />

            {/* 23. Stories */}
            <Route path="/stories" element={<ReelsPage />} />
            <Route path="/reels" element={<ReelsPage />} />

            {/* 24. Communities */}
            <Route path="/communities" element={<CommunityFeedPage />} />
            <Route path="/community" element={<CommunityFeedPage />} />

            {/* 25. Live Events */}
            <Route path="/events" element={<EventsCommunitiesPage />} />
            <Route path="/speed-chemistry" element={<SpeedChemistryPage />} />

            {/* 26. Virtual Gifts */}
            <Route path="/gifts" element={<VirtualGiftsPage />} />
            <Route path="/virtual-gifts" element={<VirtualGiftsPage />} />

            {/* 27. Compatibility Dashboard */}
            <Route path="/compatibility" element={<CompatibilityDashboardPage />} />

            {/* 28. Virtual Date Planner */}
            <Route path="/virtual-date" element={<VirtualDatePlannerPage />} />

            {/* 29. Profile Visitors */}
            <Route path="/visitors" element={<ProfileVisitorsPage />} />
            <Route path="/profile-visitors" element={<ProfileVisitorsPage />} />

            {/* 30. Notifications */}
            <Route path="/notifications" element={<NotificationsPage />} />

            {/* 31. Privacy Settings */}
            <Route path="/privacy-settings" element={<PrivacySettingsPage />} />
            <Route path="/settings" element={<SettingsPage />} />

            {/* 32. Safety Centre */}
            <Route path="/safety" element={<SafetyCenterPage />} />
            <Route path="/verification" element={<VerificationCenterPage />} />

            {/* 33. Help and Support */}
            <Route path="/help" element={<HelpSupportPage />} />
            <Route path="/support" element={<HelpSupportPage />} />

            {/* 34. Admin Dashboard */}
            <Route path="/admin" element={<AdminDashboardPage />} />

            {/* Legal Pages */}
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/guidelines" element={<GuidelinesPage />} />

            {/* Catch-all Redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      {/* Global Real-Time Call Overlay */}
      <CallOverlay />

      {/* India DPDP Act 2023 Cookie & Data Privacy Consent Banner */}
      <CookieConsentBanner />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
};

export default App;
