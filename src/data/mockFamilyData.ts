// ====================================================================
// MILANLY V4.0 — FAMILY CONNECT INITIAL MOCK DATA
// Realistic family member relationships, suggestions, shortlists, and activity logs
// ====================================================================

import { 
  FamilyMember, 
  FamilyInvitation, 
  FamilySuggestion, 
  SharedShortlistItem, 
  FamilyActivityLogItem,
  FamilyIntroductionSchedule 
} from '../types';
import { MOCK_PROFILES } from './mockData';

export const INITIAL_FAMILY_MEMBERS: FamilyMember[] = [
  {
    id: 'fam_mem_01',
    primaryUserId: 'usr_me',
    familyUserId: 'usr_pooja',
    relationshipType: 'sister',
    displayName: 'Pooja Mehta',
    phone: '+91 98112 34567',
    email: 'pooja.mehta@example.com',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    status: 'active',
    permissions: {
      canViewProfile: true,
      canSearchMatches: true,
      canSuggestMatches: true,
      canCreateShortlist: true,
      canViewApprovedMatches: true,
      canParticipateDiscussions: true,
      canCoordinateIntroductions: true,
      canViewPrivateMessages: false, // Invariant: strict false
      canAcceptRejectRequests: false, // Invariant: strict false
    },
    invitedAt: '2026-10-15T10:00:00Z',
    acceptedAt: '2026-10-15T11:30:00Z',
  },
  {
    id: 'fam_mem_02',
    primaryUserId: 'usr_me',
    familyUserId: 'usr_rajesh',
    relationshipType: 'father',
    displayName: 'Rajesh Sharma',
    phone: '+91 98101 23456',
    email: 'rajesh.sharma@example.com',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    status: 'active',
    permissions: {
      canViewProfile: true,
      canSearchMatches: true,
      canSuggestMatches: true,
      canCreateShortlist: true,
      canViewApprovedMatches: true,
      canParticipateDiscussions: true,
      canCoordinateIntroductions: true,
      canViewPrivateMessages: false,
      canAcceptRejectRequests: false,
    },
    invitedAt: '2026-10-16T14:00:00Z',
    acceptedAt: '2026-10-16T18:20:00Z',
  },
  {
    id: 'fam_mem_03',
    primaryUserId: 'usr_me',
    familyUserId: 'usr_sunita',
    relationshipType: 'mother',
    displayName: 'Sunita Sharma',
    phone: '+91 98102 34567',
    email: 'sunita.sharma@example.com',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    status: 'active',
    permissions: {
      canViewProfile: true,
      canSearchMatches: true,
      canSuggestMatches: true,
      canCreateShortlist: true,
      canViewApprovedMatches: true,
      canParticipateDiscussions: true,
      canCoordinateIntroductions: true,
      canViewPrivateMessages: false,
      canAcceptRejectRequests: false,
    },
    invitedAt: '2026-10-18T09:00:00Z',
    acceptedAt: '2026-10-18T10:15:00Z',
  }
];

export const INITIAL_FAMILY_INVITATIONS: FamilyInvitation[] = [
  {
    id: 'inv_fam_01',
    primaryUserId: 'usr_me',
    inviteeName: 'Aman Sharma',
    inviteePhoneOrEmail: 'aman.sharma@techhub.in',
    relationshipType: 'brother',
    token: 'token_inv_aman_83921',
    status: 'pending',
    expiresAt: '2026-11-26T18:00:00Z',
    createdAt: '2026-11-19T09:30:00Z',
  }
];

export const INITIAL_FAMILY_SUGGESTIONS: FamilySuggestion[] = [
  {
    id: 'sugg_01',
    familyMemberId: 'fam_mem_01',
    familyMemberName: 'Pooja Mehta (Sister)',
    relationshipType: 'sister',
    primaryUserId: 'usr_me',
    suggestedProfile: MOCK_PROFILES[0], // Anjali Sharma / Ananya
    note: 'Aarav, she is an architect living in South Delhi! Her hobbies match your love for design, and our family friend speaks very highly of their family values.',
    status: 'pending_review',
    createdAt: '2026-11-19T08:15:00Z',
  },
  {
    id: 'sugg_02',
    familyMemberId: 'fam_mem_02',
    familyMemberName: 'Rajesh Sharma (Father)',
    relationshipType: 'father',
    primaryUserId: 'usr_me',
    suggestedProfile: MOCK_PROFILES[1],
    note: 'Consultant at Deloitte Gurugram. Very well-educated and grounded family background. Please review her matrimonial profile when you have a moment.',
    status: 'pending_review',
    createdAt: '2026-11-18T16:40:00Z',
  }
];

export const INITIAL_SHARED_SHORTLIST: SharedShortlistItem[] = [
  {
    id: 'shortlist_01',
    primaryUserId: 'usr_me',
    profile: MOCK_PROFILES[0],
    addedBy: 'usr_pooja',
    addedByName: 'Pooja Mehta',
    isFamilyVisible: true,
    familyNotes: [
      {
        authorName: 'Pooja Mehta (Sister)',
        relationshipType: 'Sister',
        text: 'Loved her design aesthetic and perspective on maintaining work-life balance.',
        createdAt: '2026-11-18T12:00:00Z',
      },
      {
        authorName: 'Sunita Sharma (Mother)',
        relationshipType: 'Mother',
        text: 'Looks very sweet and culturally respectful. We would be happy to host a virtual intro tea.',
        createdAt: '2026-11-18T14:30:00Z',
      }
    ],
    familyReactions: {
      fam_mem_01: 'love',
      fam_mem_02: 'thumbs_up',
      fam_mem_03: 'love',
    },
    createdAt: '2026-11-18T11:45:00Z',
  },
  {
    id: 'shortlist_02',
    primaryUserId: 'usr_me',
    profile: MOCK_PROFILES[2] || MOCK_PROFILES[1],
    addedBy: 'usr_me',
    addedByName: 'Aarav (You)',
    isFamilyVisible: true,
    familyNotes: [
      {
        authorName: 'Aarav (You)',
        relationshipType: 'Candidate',
        text: 'Sent connection request today. She is passionate about environmental policy.',
        createdAt: '2026-11-19T07:10:00Z',
      }
    ],
    familyReactions: {
      fam_mem_01: 'thumbs_up',
    },
    createdAt: '2026-11-19T07:05:00Z',
  }
];

export const INITIAL_FAMILY_ACTIVITY_LOGS: FamilyActivityLogItem[] = [
  {
    id: 'act_01',
    primaryUserId: 'usr_me',
    familyMemberName: 'Pooja Mehta',
    activityType: 'profile_suggested',
    description: 'Suggested Anjali Sharma for your review.',
    targetProfileName: 'Anjali Sharma',
    timestamp: '2026-11-19T08:15:00Z',
  },
  {
    id: 'act_02',
    primaryUserId: 'usr_me',
    familyMemberName: 'Sunita Sharma',
    activityType: 'discussion_posted',
    description: 'Added a note on shortlist for Anjali Sharma.',
    targetProfileName: 'Anjali Sharma',
    timestamp: '2026-11-18T14:30:00Z',
  },
  {
    id: 'act_03',
    primaryUserId: 'usr_me',
    familyMemberName: 'Rajesh Sharma',
    activityType: 'profile_suggested',
    description: 'Suggested Sneha Kapoor from Gurugram.',
    targetProfileName: 'Sneha Kapoor',
    timestamp: '2026-11-18T16:40:00Z',
  },
  {
    id: 'act_04',
    primaryUserId: 'usr_me',
    familyMemberName: 'Aarav Sharma (You)',
    activityType: 'invite_sent',
    description: 'Sent Family Connect invitation to Aman Sharma (Brother).',
    timestamp: '2026-11-19T09:30:00Z',
  }
];

export const INITIAL_FAMILY_INTRODUCTIONS: FamilyIntroductionSchedule[] = [
  {
    id: 'intro_01',
    primaryUserId: 'usr_me',
    candidateProfileId: MOCK_PROFILES[0].id,
    candidateName: MOCK_PROFILES[0].displayName,
    candidateAvatar: MOCK_PROFILES[0].avatarUrl,
    scheduledDateTime: '2026-11-22T17:00:00+05:30',
    venueOrLink: 'MILANLY Secure Family Video Call Room #892',
    agenda: 'Casual family introduction and sharing personal values over Sunday tea.',
    status: 'proposed',
    participatingFamilyMembers: ['Rajesh Sharma (Father)', 'Sunita Sharma (Mother)', 'Pooja Mehta (Sister)'],
  }
];
