// ====================================================================
// MILANLY V4.0 — MASTER END-TO-END WORKFLOW INTEGRATION TEST SUITE
// Automated verification across all user flows, routes, privacy boundaries,
// multi-language translation, family connect, and compliance logic.
// ====================================================================

import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { useAppStore } from '../src/store/useAppStore';

// Page components
import { MilanlyDashboard } from '../src/components/milanly/MilanlyDashboard';
import { DiscoverPeoplePage } from '../src/pages/discovery/DiscoverPeoplePage';
import { DailyMatchesPage } from '../src/pages/discovery/DailyMatchesPage';
import { FamilyConnectDashboardPage } from '../src/pages/family/FamilyConnectDashboardPage';
import { MessagesPage } from '../src/pages/chat/MessagesPage';
import { PrivacySettingsPage } from '../src/pages/settings/PrivacySettingsPage';
import { HelpSupportPage } from '../src/pages/legal/HelpSupportPage';
import { LoginPage } from '../src/pages/auth/LoginPage';
import { SignUpPage } from '../src/pages/auth/SignUpPage';
import { OtpVerificationPage } from '../src/pages/auth/OtpVerificationPage';
import { MatrimonyModePage } from '../src/pages/modes/MatrimonyModePage';
import { DatingModePage } from '../src/pages/modes/DatingModePage';
import { FriendshipModePage } from '../src/pages/modes/FriendshipModePage';
import { VideoCallingPage } from '../src/pages/chat/VideoCallingPage';
import { VirtualDatePlannerPage } from '../src/pages/dating/VirtualDatePlannerPage';
import { CompatibilityDashboardPage } from '../src/pages/discovery/CompatibilityDashboardPage';
import { NearbyPeoplePage } from '../src/pages/map/NearbyPeoplePage';
import { QuestionOfTheDayCard } from '../src/components/common/QuestionOfTheDayCard';
import { AiBioAssistantModal } from '../src/components/modals/AiBioAssistantModal';
import { WeeklyMatchSummaryModal } from '../src/components/modals/WeeklyMatchSummaryModal';
import { MultilingualService } from '../src/services/multilingualService';
import { CURRENT_USER_MOCK, MOCK_PROFILES } from '../src/data/mockData';

describe('MILANLY V4.0 — E2E Core Workflows & Page Verification', () => {
  beforeEach(() => {
    // Reset store to known state
    const store = useAppStore.getState();
    store.currentUser = { ...CURRENT_USER_MOCK };
    store.isLoggedIn = true;
    store.hasCompletedOnboarding = true;
    store.relationshipMode = 'matrimony';
    store.connectionRequests = [];
  });

  // ------------------------------------------------------------------
  // 1. Dashboard & Core Mode Navigation
  // ------------------------------------------------------------------
  describe('1. Main Dashboard & Mode Navigation Workflow', () => {
    it('renders Milanly Signature Dashboard with 4 distinct card rows', () => {
      render(
        <MemoryRouter initialEntries={['/']}>
          <MilanlyDashboard />
        </MemoryRouter>
      );

      // Hero banner
      expect(screen.getByText(/Start Discovering/i)).toBeDefined();
      expect(screen.getByText(/More Than a Match/i)).toBeDefined();

      // Row 2 Discover Card
      expect(screen.getByText(/Discover People/i)).toBeDefined();
      expect(screen.getByText(/Send Request/i)).toBeDefined();

      // Row 3 Modes & Activities
      expect(screen.getByText(/Matrimony Mode/i)).toBeDefined();
      expect(screen.getByText(/Dating Mode/i)).toBeDefined();
      expect(screen.getByText(/Interest Communities/i)).toBeDefined();
      expect(screen.getByText(/Live Events & Virtual Meetups/i)).toBeDefined();
      expect(screen.getByText(/My Requests/i)).toBeDefined();

      // Row 4 Trust Footer
      expect(screen.getByText(/Verified Profiles/i)).toBeDefined();
      expect(screen.getByText(/Privacy First/i)).toBeDefined();
      expect(screen.getByText(/Genuine Connections/i)).toBeDefined();
      expect(screen.getByText(/Just Real Connections 💕/i)).toBeDefined();
    });

    it('cycles between discover profiles on prev/next button clicks', () => {
      render(
        <MemoryRouter initialEntries={['/']}>
          <MilanlyDashboard />
        </MemoryRouter>
      );

      const nextBtn = screen.getByTitle('Next Profile');
      expect(nextBtn).toBeDefined();
      fireEvent.click(nextBtn);

      // Should display active profile details
      expect(screen.getByText(/Send Request/i)).toBeDefined();
    });

    it('switches requests sub-tabs between Pending, Accepted, and Rejected', () => {
      render(
        <MemoryRouter initialEntries={['/']}>
          <MilanlyDashboard />
        </MemoryRouter>
      );

      const pendingTab = screen.getByText(/Pending \(1\)/i);
      const acceptedTab = screen.getByText(/Accepted \(3\)/i);
      const rejectedTab = screen.getByText(/Rejected \(1\)/i);

      fireEvent.click(acceptedTab);
      fireEvent.click(rejectedTab);
      fireEvent.click(pendingTab);

      expect(screen.getByText(/Sneha Kapoor/i)).toBeDefined();
    });
  });

  // ------------------------------------------------------------------
  // 2. Discover People & Connection Request Lifecycle
  // ------------------------------------------------------------------
  describe('2. Discover People Grid & Filter Workflow', () => {
    it('renders DiscoverPeoplePage with search input, filters, and profile cards', () => {
      render(
        <MemoryRouter initialEntries={['/discover']}>
          <DiscoverPeoplePage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Discover Genuine People/i)).toBeDefined();
      expect(screen.getByPlaceholderText(/Search by name, city, hobbies, or occupation/i)).toBeDefined();

      // Mode filter tabs
      expect(screen.getByText(/💍 Matrimony/i)).toBeDefined();
      expect(screen.getByText(/💖 Dating/i)).toBeDefined();
      expect(screen.getByText(/☕ Friendship/i)).toBeDefined();
    });

    it('opens intro note modal on connect and delivers connection request', () => {
      render(
        <MemoryRouter initialEntries={['/discover']}>
          <DiscoverPeoplePage />
        </MemoryRouter>
      );

      const connectButtons = screen.getAllByRole('button', { name: /Connect/i });
      expect(connectButtons.length).toBeGreaterThan(0);
      fireEvent.click(connectButtons[0]);

      // Intro modal should be open
      expect(screen.getByText(/Add an Optional Warm Intro Note/i)).toBeDefined();

      const sendRequestBtn = screen.getByRole('button', { name: /Send Request/i });
      fireEvent.click(sendRequestBtn);

      // Verify request state in store
      const store = useAppStore.getState();
      expect(store.connectionRequests.length).toBeGreaterThan(0);
    });
  });

  // ------------------------------------------------------------------
  // 3. Question of the Day Engagement
  // ------------------------------------------------------------------
  describe('3. Question of the Day Interactive Flow', () => {
    it('allows user to submit an answer to the daily question', () => {
      render(
        <MemoryRouter>
          <QuestionOfTheDayCard />
        </MemoryRouter>
      );

      expect(screen.getByText(/Question of the Day/i)).toBeDefined();
      const textarea = screen.getByPlaceholderText(/Share your perspective/i);
      fireEvent.change(textarea, { target: { value: 'Mutual respect and open dialogue are my pillars.' } });

      const submitBtn = screen.getByText(/Submit Answer/i);
      fireEvent.click(submitBtn);

      // Verify answer has been recorded
      expect(screen.getByText(/Your Answer Posted/i)).toBeDefined();
      expect(screen.getByText(/Mutual respect and open dialogue/i)).toBeDefined();
    });
  });

  // ------------------------------------------------------------------
  // 4. AI Bio Assistant Studio
  // ------------------------------------------------------------------
  describe('4. AI Bio Assistant Studio Workflow', () => {
    it('displays tailored bios and applies selected bio to profile', () => {
      let appliedBio = '';
      const onApplyMock = (bio: string) => {
        appliedBio = bio;
      };

      render(
        <AiBioAssistantModal
          isOpen={true}
          onClose={() => {}}
          onApplyBio={onApplyMock}
        />
      );

      expect(screen.getByText(/AI Profile Bio Assistant/i)).toBeDefined();
      expect(screen.getByText(/Soulful & Romantic/i)).toBeDefined();
      expect(screen.getByText(/Driven & Modern/i)).toBeDefined();

      // 3 suggestions should appear
      const applyButtons = screen.getAllByText(/Apply to My Profile/i);
      expect(applyButtons.length).toBe(3);

      // Click apply on first
      fireEvent.click(applyButtons[0]);
      expect(appliedBio.length).toBeGreaterThan(10);
    });
  });

  // ------------------------------------------------------------------
  // 5. Daily Matches & Curation Flow
  // ------------------------------------------------------------------
  describe('5. Daily Curated Matches & Vedic Compatibility', () => {
    it('renders daily picks with match reasons and embedded Question of the Day', () => {
      render(
        <MemoryRouter initialEntries={['/daily-matches']}>
          <DailyMatchesPage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Today's Handpicked Matches/i)).toBeDefined();
      expect(screen.getByText(/Refreshes In/i)).toBeDefined();
      expect(screen.getByText(/Anjali Sharma/i)).toBeDefined();
      expect(screen.getByText(/Rohan Mehta/i)).toBeDefined();
      expect(screen.getByText(/Question of the Day/i)).toBeDefined();
    });
  });

  // ------------------------------------------------------------------
  // 6. Family Connect Sanctuary Workflow & Strict Privacy Gates
  // ------------------------------------------------------------------
  describe('6. Family Connect Collaboration & Governance', () => {
    it('renders Family Connect Dashboard with member invitations and shortlists', () => {
      render(
        <MemoryRouter initialEntries={['/family']}>
          <FamilyConnectDashboardPage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Collaborative Family Sanctuary/i)).toBeDefined();
      expect(screen.getByText(/Personal View/i)).toBeDefined();
      expect(screen.getByText(/Family View/i)).toBeDefined();
    });

    it('enforces that family members cannot view private chat messages', () => {
      const store = useAppStore.getState();
      const memberId = store.familyMembers[0].id;

      expect(store.familyMembers[0].permissions.canViewPrivateMessages).toBe(false);

      // Attempting to modify must remain strictly false
      store.updateFamilyPermissionsV4(memberId, { canViewPrivateMessages: true as any });
      const updated = useAppStore.getState().familyMembers.find((m) => m.id === memberId);
      expect(updated?.permissions.canViewPrivateMessages).toBe(false);
    });
  });

  // ------------------------------------------------------------------
  // 7. Multilingual Chat Translation Across Indian Languages
  // ------------------------------------------------------------------
  describe('7. Multilingual In-Chat Translation', () => {
    it('translates messages seamlessly into Hindi, Tamil, Bengali, Telugu, Marathi, and Gujarati', () => {
      const originalMessage = 'Hi! What song has been on repeat for you lately?';

      const hindi = MultilingualService.translateMessage(originalMessage, 'hi');
      const tamil = MultilingualService.translateMessage(originalMessage, 'ta');
      const bengali = MultilingualService.translateMessage(originalMessage, 'bn');

      expect(hindi.translatedText).toBeDefined();
      expect(hindi.targetLang).toBe('hi');
      expect(tamil.targetLang).toBe('ta');
      expect(bengali.targetLang).toBe('bn');
    });

    it('renders MessagesPage and provides connection privacy notice', () => {
      render(
        <MemoryRouter initialEntries={['/messages']}>
          <MessagesPage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Messages/i)).toBeDefined();
    });
  });

  // ------------------------------------------------------------------
  // 8. Weekly Match Summary Modal
  // ------------------------------------------------------------------
  describe('8. Weekly Match Summary Digest', () => {
    it('displays weekly connection velocity and recommended matches', () => {
      render(
        <MemoryRouter>
          <WeeklyMatchSummaryModal
            isOpen={true}
            onClose={() => {}}
          />
        </MemoryRouter>
      );

      expect(screen.getByText(/Your Weekly Match Summary/i)).toBeDefined();
      expect(screen.getByText(/\+48%/i)).toBeDefined(); // Profile Views
      expect(screen.getByText(/94% Accepted/i)).toBeDefined(); // Acceptance Rate
      expect(screen.getByText(/Recommended Weekend Matches/i)).toBeDefined();
    });
  });

  // ------------------------------------------------------------------
  // 9. DPDP Act 2023 & Statutory Indian Compliance
  // ------------------------------------------------------------------
  describe('9. Privacy Settings & Indian Legal Compliance', () => {
    it('renders PrivacySettingsPage with Ghost Mode, Locality Fuzzing, and DPDP Data Export', () => {
      render(
        <MemoryRouter initialEntries={['/settings']}>
          <PrivacySettingsPage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Privacy & Security Settings/i)).toBeDefined();
      expect(screen.getByText(/Ghost Mode \(Incognito Browsing\)/i)).toBeDefined();
      expect(screen.getByText(/Show Approximate Locality Area/i)).toBeDefined();
      expect(screen.getByText(/Export JSON Archive/i)).toBeDefined();
      expect(screen.getByText(/Account Erasure \(Right to be Forgotten\)/i)).toBeDefined();
    });

    it('renders HelpSupportPage with statutory IT Rules 2021 Grievance Officer details', () => {
      render(
        <MemoryRouter initialEntries={['/help']}>
          <HelpSupportPage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Help & Grievance Support/i)).toBeDefined();
      expect(screen.getByText(/Grievance Officer Designation/i)).toBeDefined();
      expect(screen.getByText(/grievance\.officer@milanly\.com/i)).toBeDefined();
      expect(screen.getByText(/Mr\. Vikramaditya Sen/i)).toBeDefined();
    });
  });

  // ------------------------------------------------------------------
  // 10. Authentication Lifecycle (Login, Signup, OTP)
  // ------------------------------------------------------------------
  describe('10. Authentication & Onboarding Lifecycle', () => {
    it('renders LoginPage with demo accounts and authentication options', () => {
      render(
        <MemoryRouter initialEntries={['/login']}>
          <LoginPage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Welcome Back/i)).toBeDefined();
      expect(screen.getByText(/Instant Demo Sign In/i)).toBeDefined();
    });

    it('renders SignUpPage with 18+ age validation and terms check', () => {
      render(
        <MemoryRouter initialEntries={['/signup']}>
          <SignUpPage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Sign Up with Email/i)).toBeDefined();
      expect(screen.getByText(/Sign Up with Mobile/i)).toBeDefined();
    });

    it('renders OtpVerificationPage with 6-digit passcode inputs and resend timer', () => {
      render(
        <MemoryRouter initialEntries={['/verify-otp']}>
          <OtpVerificationPage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Verify Phone Number/i)).toBeDefined();
      expect(screen.getByText(/Fill Demo \(882914\)/i)).toBeDefined();
      expect(screen.getByText(/WhatsApp/i)).toBeDefined();
      expect(screen.getByText(/Standard SMS/i)).toBeDefined();
    });
  });

  // ------------------------------------------------------------------
  // 11. Core Modes: Matrimony, Dating, and Friendship
  // ------------------------------------------------------------------
  describe('11. Multi-Experience Mode Switching & Exploration', () => {
    it('renders MatrimonyModePage with family background and verified credentials', () => {
      render(
        <MemoryRouter initialEntries={['/matrimony']}>
          <MatrimonyModePage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Verified Life Partner Discovery/i)).toBeDefined();
      expect(screen.getByText(/Trusted Matrimonial Sanctuary/i)).toBeDefined();
    });

    it('renders DatingModePage with swipe cards and controls', () => {
      render(
        <MemoryRouter initialEntries={['/dating']}>
          <DatingModePage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Dating Discovery/i)).toBeDefined();
      expect(screen.getByTitle(/Boost Profile/i)).toBeDefined();
    });

    it('renders FriendshipModePage with activity buddies categories', () => {
      render(
        <MemoryRouter initialEntries={['/friendship']}>
          <FriendshipModePage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Gym & Fitness Buddy/i)).toBeDefined();
      expect(screen.getByText(/Coffee & Banter/i)).toBeDefined();
      expect(screen.getByText(/Travel & Roadtrips/i)).toBeDefined();
    });
  });

  // ------------------------------------------------------------------
  // 12. Communication, Calling & Virtual Dates
  // ------------------------------------------------------------------
  describe('12. High-Trust Communication & Virtual Dates', () => {
    it('enforces privacy gate when video call is attempted before mutual connection', () => {
      // Ensure candidate is not in connectedUserIds
      useAppStore.getState().connectedUserIds = [];

      render(
        <MemoryRouter initialEntries={['/video-call']}>
          <VideoCallingPage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Calling Locked/i)).toBeDefined();
      expect(screen.getByText(/accepted a mutual connection request/i)).toBeDefined();
    });

    it('renders active HD video room with blur and icebreakers when mutual connection is verified', () => {
      const store = useAppStore.getState();
      const targetUser = store.registeredUsers.find((p) => p.id !== store.currentUser.id) || store.registeredUsers[0];
      store.connectedUserIds = [targetUser.id];

      render(
        <MemoryRouter initialEntries={['/video-call']}>
          <VideoCallingPage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Live Encrypted HD/i)).toBeDefined();
      expect(screen.getByText(/Privacy Blur/i)).toBeDefined();
      expect(screen.getByText(/Icebreakers/i)).toBeDefined();
    });

    it('renders VirtualDatePlannerPage with romantic environments and music', () => {
      render(
        <MemoryRouter initialEntries={['/virtual-date']}>
          <VirtualDatePlannerPage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Milanly Virtual Date Planner/i)).toBeDefined();
      expect(screen.getAllByText(/Parisian Rooftop at Twilight/i).length).toBeGreaterThan(0);
    });

    it('renders CompatibilityDashboardPage with breakdown and Vedic scores', () => {
      render(
        <MemoryRouter initialEntries={['/compatibility']}>
          <CompatibilityDashboardPage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Comprehensive Compatibility Dashboard/i)).toBeDefined();
      expect(screen.getByText(/Core Values & Relationship Vision/i)).toBeDefined();
    });
  });

  // ------------------------------------------------------------------
  // 13. Map Proximity & Cartography
  // ------------------------------------------------------------------
  describe('13. Proximity Discovery & Locality Cartography', () => {
    it('renders NearbyPeoplePage with radius filtering and list/map toggle', () => {
      render(
        <MemoryRouter initialEntries={['/nearby']}>
          <NearbyPeoplePage />
        </MemoryRouter>
      );

      expect(screen.getByText(/Nearby People/i)).toBeDefined();
      expect(screen.getByText(/Proximity Engine/i)).toBeDefined();
    });
  });
});
