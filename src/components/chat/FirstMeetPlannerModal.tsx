// ====================================================================
// MILANLY V4.0 — FIRST MEET PLANNER MODAL (Section 8.C)
// Facilitates safe, dignified in-person first dates at verified public venues.
// Features safety checklists, emergency contact sharing & check-in alerts.
// ====================================================================

import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  Share2, 
  CheckCircle2, 
  Coffee, 
  Calendar, 
  AlertTriangle,
  Copy,
  Sparkles,
  Heart
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Profile } from '../../types';
import { useAppStore } from '../../store/useAppStore';

interface VenueOption {
  id: string;
  name: string;
  category: string;
  city: string;
  address: string;
  avgCost: string;
  vibe: string;
}

const VERIFIED_PUBLIC_VENUES: VenueOption[] = [
  {
    id: 'venue_bt_indira',
    name: 'Blue Tokai Coffee Roasters',
    category: 'Artisan Cafe',
    city: 'Bengaluru',
    address: '12th Main Rd, Indiranagar, Bengaluru',
    avgCost: '₹500 for two',
    vibe: 'Sunlit, bustling, aromatic pour-overs & great conversation ambiance',
  },
  {
    id: 'venue_sante_delhi',
    name: 'Santé Spa Cuisine & Cafe',
    category: 'Garden Bistro',
    city: 'Delhi NCR',
    address: 'One Horizon Center, Golf Course Rd, Gurugram',
    avgCost: '₹1,200 for two',
    vibe: 'Chic, safe corporate hub, open seating & organic bites',
  },
  {
    id: 'venue_subko_mumbai',
    name: 'Subko Coffee Roasters & Craft Bakehouse',
    category: 'Craft Roastery',
    city: 'Mumbai',
    address: 'Chapel Rd, Bandra West, Mumbai',
    avgCost: '₹700 for two',
    vibe: 'Vibrant, open courtyard, artisan sourdough & specialty cold brews',
  },
  {
    id: 'venue_roastery_hyd',
    name: 'Roastery Coffee House',
    category: 'Heritage Cafe',
    city: 'Hyderabad',
    address: 'Road No. 45, Jubilee Hills, Hyderabad',
    avgCost: '₹800 for two',
    vibe: 'Beautiful open courtyard, lush greens, relaxed daylight setting',
  },
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
  partner: Profile;
  conversationId?: string;
}

export const FirstMeetPlannerModal: React.FC<Props> = ({
  isOpen,
  onClose,
  partner,
  conversationId,
}) => {
  const { sendMessage, addNotification, currentUser } = useAppStore();

  const [selectedCity, setSelectedCity] = useState(partner.city?.includes('Bengaluru') || partner.city?.includes('Bangalore') ? 'Bengaluru' : partner.city?.includes('Mumbai') ? 'Mumbai' : 'Delhi NCR');
  const [selectedVenue, setSelectedVenue] = useState<VenueOption>(VERIFIED_PUBLIC_VENUES[0]);
  const [scheduledDate, setScheduledDate] = useState('This Saturday, 4:30 PM');
  const [emergencyContact, setEmergencyContact] = useState('+91 98765 00000 (Sister / Best Friend)');
  const [checkinInterval, setCheckinInterval] = useState('45 minutes');
  const [copiedShareLink, setCopiedShareLink] = useState(false);
  const [confirmedPlan, setConfirmedPlan] = useState(false);

  if (!isOpen) return null;

  const filteredVenues = VERIFIED_PUBLIC_VENUES.filter(v => v.city.toLowerCase() === selectedCity.toLowerCase()) || VERIFIED_PUBLIC_VENUES;
  const activeVenue = filteredVenues[0] || selectedVenue;

  const handleShareItinerary = () => {
    const itineraryText = `🛡️ MILANLY FIRST MEET SAFETY BRIEFING
Partner: ${partner.displayName} (Verified Milanly Member)
Venue: ${activeVenue.name}, ${activeVenue.address}
Scheduled Time: ${scheduledDate}
Emergency Check-In: Alerting at ${checkinInterval} mark.
Safe Public Location Guarantee: Verified Cafe.`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(itineraryText);
      setCopiedShareLink(true);
      setTimeout(() => setCopiedShareLink(false), 2500);
    }

    addNotification({
      title: '📋 Safety Itinerary Copied',
      body: 'Share this safety briefing with your emergency contact or family member.',
      type: 'system',
    });
  };

  const handleSendProposal = () => {
    if (conversationId) {
      sendMessage(
        conversationId,
        `☕ [First Meet Proposal at Public Venue]\nVenue: ${activeVenue.name} (${activeVenue.city})\nTime: ${scheduledDate}\nSafety Guarantee: Curated public meeting spot. Let me know if this works for you! 😊`
      );
    }

    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#ff2d75', '#10b981', '#38bdf8'],
    });

    setConfirmedPlan(true);
    addNotification({
      title: '☕ First Meet Proposal Sent',
      body: `Invited ${partner.displayName} for a safe coffee meetup at ${activeVenue.name}.`,
      type: 'match',
    });

    setTimeout(() => {
      setConfirmedPlan(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#1e072b] border border-[#ff2d75]/30 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden text-white my-8">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#2a0b3d] to-[#1a0428] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#ff2d75] to-[#c2185b] flex items-center justify-center shadow-[0_0_15px_rgba(255,45,117,0.5)]">
              <Coffee className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>First Meet Safe Planner</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Public Safety 1st
                </span>
              </h3>
              <p className="text-xs text-pink-200/70">
                Plan a comfortable, pressure-free public meeting with {partner.displayName}.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-5 text-xs max-h-[75vh] overflow-y-auto">
          
          {/* Public Venue Selector */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="font-bold text-pink-200 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#ff2d75]" />
                <span>Select Curated Public Venue:</span>
              </label>
              <div className="flex gap-1">
                {['Delhi NCR', 'Mumbai', 'Bengaluru', 'Hyderabad'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedCity(c)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all ${
                      selectedCity === c
                        ? 'bg-[#ff2d75] text-white shadow-xs'
                        : 'bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-white">{activeVenue.name}</span>
                <span className="text-[10px] text-amber-300 font-semibold">{activeVenue.avgCost}</span>
              </div>
              <p className="text-slate-300 text-[11px]">{activeVenue.address}</p>
              <p className="text-pink-300/80 text-[10px] italic">"{activeVenue.vibe}"</p>
            </div>
          </div>

          {/* Time & Date */}
          <div className="space-y-1.5">
            <label className="font-bold text-pink-200 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#ff2d75]" />
              <span>Proposed Day & Time:</span>
            </label>
            <input
              type="text"
              value={scheduledDate}
              onChange={(e) => setScheduledDate(e.target.value)}
              className="w-full p-3 rounded-xl bg-black/40 border border-white/10 text-white outline-none focus:border-[#ff2d75]"
            />
          </div>

          {/* Safety Protocols Checklist */}
          <div className="p-4 rounded-2xl bg-emerald-950/25 border border-emerald-500/30 space-y-2">
            <h4 className="font-bold text-emerald-300 flex items-center gap-1.5 text-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Milanly Safe First Meet Protocols</span>
            </h4>
            <ul className="space-y-1.5 text-[11px] text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Always meet in a crowded public venue (never private residences or secluded locations).</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Commute independently via metro, cab, or personal transport.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Share your itinerary with a trusted friend, family member, or flatmate.</span>
              </li>
            </ul>
          </div>

          {/* Emergency Sharing & Check-In Action */}
          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">Share Safety Itinerary</span>
                <span className="text-[11px] text-slate-400 block">Copy details to send via WhatsApp or SMS to your contact</span>
              </div>
              <button
                type="button"
                onClick={handleShareItinerary}
                className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-pink-200 border border-white/10 flex items-center gap-1.5 transition-all"
              >
                {copiedShareLink ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedShareLink ? 'Copied!' : 'Copy Itinerary'}</span>
              </button>
            </div>
          </div>

          {/* Dispatch CTA */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleSendProposal}
              disabled={confirmedPlan}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#ff2d75] to-[#c2185b] hover:from-[#e91e63] hover:to-[#ad1457] text-white font-bold text-xs shadow-[0_0_20px_rgba(255,45,117,0.4)] transition-all flex items-center justify-center gap-2"
            >
              {confirmedPlan ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  <span>Proposal Delivered to Chat!</span>
                </>
              ) : (
                <>
                  <Coffee className="w-4 h-4" />
                  <span>Send First Meet Proposal to {partner.displayName}</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
