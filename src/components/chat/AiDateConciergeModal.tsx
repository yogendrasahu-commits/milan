// ====================================================================
// MILAN PLATFORM — AI DATE CONCIERGE MODAL
// Curates real hyper-local date venues, AI icebreakers & 
// enables one-click date invitations directly inside real-time chat.
// ====================================================================

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Profile, DateRecommendation } from '../../types';
import { AiDateConciergeService } from '../../services/aiDateConciergeService';
import { useAppStore } from '../../store/useAppStore';
import { 
  X, 
  Sparkles, 
  MapPin, 
  Star, 
  Send, 
  Calendar, 
  Navigation, 
  Coffee, 
  Heart,
  ExternalLink
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  partner: Profile;
  onSendInvite: (venue: DateRecommendation) => void;
}

export const AiDateConciergeModal: React.FC<Props> = ({
  isOpen,
  onClose,
  partner,
  onSendInvite,
}) => {
  const navigate = useNavigate();
  const { currentUser, setMapSelectedLocation } = useAppStore();

  if (!isOpen) return null;

  const dateSpots = AiDateConciergeService.getCuratedDateSpots(currentUser, partner);

  const handleViewOnMap = (venue: DateRecommendation) => {
    setMapSelectedLocation({
      name: `${venue.name}, ${venue.city}`,
      lat: venue.approxLat,
      lng: venue.approxLng,
    });
    onClose();
    navigate('/map');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-3xl p-5 sm:p-7 shadow-[0_25px_60px_rgba(0,0,0,0.7)] text-white overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 relative z-10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-500 via-purple-600 to-amber-500 flex items-center justify-center text-white shadow-lg">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold leading-tight flex items-center gap-2">
                <span>Milan Cupid AI Date Concierge</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-sans font-bold uppercase">
                  AI Curated
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Curated date spots around <strong>{partner.localityArea || partner.city}</strong> for you and {partner.displayName.split(' ')[0]}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Venue Cards List */}
        <div className="overflow-y-auto space-y-4 py-4 pr-1 flex-1 relative z-10">
          {dateSpots.map((venue) => (
            <div
              key={venue.id}
              className="p-4 sm:p-5 rounded-2xl bg-slate-800/80 border border-slate-700/80 hover:border-rose-500/40 transition-all card-3d shadow-xl flex flex-col sm:flex-row gap-4"
            >
              {/* Venue Thumbnail */}
              <div className="relative w-full sm:w-44 h-36 rounded-xl overflow-hidden shrink-0 border border-white/10">
                <img
                  src={venue.imageUrl}
                  alt={venue.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-wider">
                  {venue.category}
                </span>
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-md text-[10px] font-bold text-amber-300 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-300" />
                  <span>{venue.rating}</span>
                </span>
              </div>

              {/* Details & AI Recommendations */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base font-bold text-white leading-tight">
                        {venue.name}
                      </h4>
                      <p className="text-xs text-slate-300 italic">{venue.tagline}</p>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400 whitespace-nowrap">
                      {venue.costForTwo}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3 text-rose-400 shrink-0" />
                    <span>{venue.address}</span>
                  </p>

                  {/* Why You Both Love It */}
                  <div className="p-2.5 rounded-xl bg-purple-950/40 border border-purple-800/30 text-purple-200 text-xs mt-2.5">
                    <span className="font-bold text-[10px] uppercase tracking-wider block text-purple-300 mb-0.5">
                      Why You'll Both Love It
                    </span>
                    <p className="text-[11px] leading-relaxed">{venue.sharedVibeReason}</p>
                  </div>

                  {/* AI Suggested Icebreaker */}
                  <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-slate-300 text-xs mt-2">
                    <span className="font-bold text-[10px] uppercase tracking-wider text-rose-300 block mb-0.5">
                      💬 AI Icebreaker for this Date
                    </span>
                    <p className="text-[11px] italic">"{venue.aiSuggestedIcebreaker}"</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2.5 mt-3 pt-3 border-t border-slate-700/50">
                  <button
                    onClick={() => handleViewOnMap(venue)}
                    className="flex-1 py-2 rounded-xl bg-slate-700/80 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>View on Map</span>
                  </button>

                  <button
                    onClick={() => onSendInvite(venue)}
                    className="flex-1 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-burgundy-700 hover:from-rose-500 hover:to-burgundy-600 text-white text-xs font-bold shadow-md transition-all hover:scale-102 active:scale-95 flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Date Invite</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
