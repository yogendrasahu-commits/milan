// ====================================================================
// MILANLY PLATFORM — RELATIONSHIP MILESTONES & WEEKLY DIGEST
// Implements Section 3 & 6: Relationship Milestones, Weekly Match Summaries,
// and Travel Mode.
// Tracks relationship journey from first match to lifelong bond (100% Free).
// ====================================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { 
  Sparkles, 
  Heart, 
  Clock, 
  CheckCircle2, 
  Plane, 
  Calendar, 
  MapPin, 
  Coffee, 
  MessageCircle, 
  Video, 
  Gift, 
  Award,
  ArrowRight,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface MilestoneItem {
  id: string;
  title: string;
  description: string;
  achievedAt: string;
  isCompleted: boolean;
  icon: React.ReactNode;
  badge: string;
}

export const RelationshipMilestonesPage: React.FC = () => {
  const navigate = useNavigate();
  const { conversations, addNotification, currentUser } = useAppStore();

  const [selectedMatch, setSelectedMatch] = useState<string>('Rohan Mehta');
  const [travelModeActive, setTravelModeActive] = useState<boolean>(false);
  const [travelCity, setTravelCity] = useState<string>('Mumbai');

  const milestones: MilestoneItem[] = [
    {
      id: 'm1',
      title: 'First Mutual Connection',
      description: 'You and Rohan Mehta accepted mutual connection requests on Milanly.',
      achievedAt: 'Nov 12, 2026',
      isCompleted: true,
      icon: <Heart className="w-4 h-4 text-[#ff2d75] fill-[#ff2d75]" />,
      badge: 'Spark Ignited',
    },
    {
      id: 'm2',
      title: 'First HD Voice & Video Call',
      description: 'Shared your first live conversation without awkwardness for 24 minutes.',
      achievedAt: 'Nov 15, 2026',
      isCompleted: true,
      icon: <Video className="w-4 h-4 text-emerald-400" />,
      badge: 'Voice Connection',
    },
    {
      id: 'm3',
      title: 'Parisian Rooftop Virtual Date',
      description: 'Enjoyed an interactive virtual dinner date with synchronized acoustic jazz.',
      achievedAt: 'Nov 18, 2026',
      isCompleted: true,
      icon: <Sparkles className="w-4 h-4 text-amber-300" />,
      badge: 'Virtual Romance',
    },
    {
      id: 'm4',
      title: 'Shared Romantic Gift Box',
      description: 'Red Velvet Rose and Belgian Truffles delivered with custom love notes.',
      achievedAt: 'Yesterday',
      isCompleted: true,
      icon: <Gift className="w-4 h-4 text-pink-400" />,
      badge: 'Thoughtful Gestures',
    },
    {
      id: 'm5',
      title: 'First In-Person Coffee Date',
      description: 'Planning a cozy first real-world meetup at Blue Tokai Roasters, Bandra.',
      achievedAt: 'Target: This Saturday',
      isCompleted: false,
      icon: <Coffee className="w-4 h-4 text-amber-500" />,
      badge: 'Next Big Step',
    },
    {
      id: 'm6',
      title: 'Family Introduction (Matrimony)',
      description: 'Optional family assisted video call for serious marriage intentions.',
      achievedAt: 'Future Milestone',
      isCompleted: false,
      icon: <Award className="w-4 h-4 text-purple-400" />,
      badge: 'Lifelong Vision',
    },
  ];

  const handleToggleTravelMode = () => {
    setTravelModeActive(!travelModeActive);
    if (!travelModeActive) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#38bdf8', '#818cf8', '#ff2d75'],
      });
      addNotification({
        title: '✈️ Travel Mode Activated',
        body: `You are now discovering singles and communities in ${travelCity} ahead of your visit!`,
        type: 'system',
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 min-h-[calc(100vh-4rem)]">
      
      {/* 1. Header Banner */}
      <div className="mb-6 p-6 rounded-3xl bg-gradient-to-r from-[#210534]/95 via-[#31094d]/90 to-[#190428]/95 border border-[#ff2d75]/30 shadow-[0_0_30px_rgba(255,45,117,0.15)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#ff2d75] mb-1">
            <Award className="w-4 h-4" />
            <span>Connection Journey • 100% Free Forever</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-white tracking-tight">
            Relationship Milestones & Digest
          </h1>
          <p className="text-xs text-pink-200/80 mt-1">
            Celebrate meaningful relationship progress, track shared memories, and view weekly connection summaries.
          </p>
        </div>

        {/* Selected Partner Switcher */}
        <div className="flex items-center gap-2 bg-black/40 p-2 rounded-2xl border border-white/10 self-start md:self-auto">
          <span className="text-xs font-bold text-pink-300">Journey with:</span>
          <select
            value={selectedMatch}
            onChange={(e) => setSelectedMatch(e.target.value)}
            className="bg-[#1a0428] text-white text-xs font-bold px-3 py-1.5 rounded-xl border border-[#ff2d75]/40 outline-none cursor-pointer"
          >
            <option value="Rohan Mehta">Rohan Mehta (Mumbai)</option>
            <option value="Anjali Sharma">Anjali Sharma (Delhi)</option>
            <option value="Sneha Kapoor">Sneha Kapoor (Gurgaon)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Milestone Timeline */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/25 shadow-lg">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#ff2d75] fill-[#ff2d75]" />
                <h3 className="text-sm font-bold text-white">Your Story with {selectedMatch}</h3>
              </div>
              <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>4 / 6 Milestones Achieved</span>
              </span>
            </div>

            {/* Timeline Items */}
            <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-[#ff2d75] before:via-purple-500 before:to-white/10">
              {milestones.map((m) => (
                <div key={m.id} className="relative group">
                  {/* Pin Dot */}
                  <div className={`absolute -left-6 top-1 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                    m.isCompleted
                      ? 'bg-[#ff2d75] border-white shadow-[0_0_10px_#ff2d75]'
                      : 'bg-[#180426] border-slate-600'
                  }`}>
                    {m.isCompleted && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>

                  {/* Milestone Card */}
                  <div className={`p-4 rounded-2xl border transition-all ${
                    m.isCompleted
                      ? 'bg-white/5 border-white/10 hover:border-[#ff2d75]/40'
                      : 'bg-black/20 border-white/5 opacity-60'
                  }`}>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        {m.icon}
                        <h4 className="text-xs font-bold text-white">{m.title}</h4>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#ff2d75]/20 text-pink-300 border border-[#ff2d75]/30">
                        {m.badge}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed mb-2">
                      {m.description}
                    </p>

                    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-white/5">
                      <span>Timeline: {m.achievedAt}</span>
                      {m.isCompleted && (
                        <span className="text-emerald-400 font-bold">Completed ✓</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Weekly Summary & Travel Mode */}
        <div className="space-y-6">
          
          {/* Weekly Connection Summary */}
          <div className="p-5 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/25 shadow-lg space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <h3 className="text-xs font-black uppercase tracking-wider text-white">Weekly Connection Digest</h3>
              </div>
              <span className="text-[10px] text-pink-300">Past 7 Days</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-2xl bg-white/5 text-center">
                <span className="text-2xl font-black text-white block">38</span>
                <span className="text-[10px] text-slate-400">Profile Visits</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 text-center">
                <span className="text-2xl font-black text-[#ff2d75] block">4</span>
                <span className="text-[10px] text-slate-400">Requests Received</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 text-center">
                <span className="text-2xl font-black text-purple-400 block">3</span>
                <span className="text-[10px] text-slate-400">Mutual Connections</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 text-center">
                <span className="text-2xl font-black text-emerald-400 block">98%</span>
                <span className="text-[10px] text-slate-400">Top Compatibility</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-300">
              <strong>Quality Insight:</strong> Your high response rate and verified government badge resulted in 3x more meaningful connections this week.
            </div>
          </div>

          {/* Travel Mode (Connect Before Traveling) */}
          <div className="p-5 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/25 shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-sky-400">
                <Plane className="w-4 h-4" />
                <span>Travel Mode (100% Free)</span>
              </div>
              <button
                onClick={handleToggleTravelMode}
                className={`w-10 h-5 rounded-full transition-colors relative ${travelModeActive ? 'bg-[#ff2d75]' : 'bg-slate-700'}`}
                aria-label="Toggle Travel Mode"
              >
                <span className={`block w-3.5 h-3.5 rounded-full bg-white transition-transform ${travelModeActive ? 'translate-x-5' : 'translate-x-1'}`} />
              </button>
            </div>

            <p className="text-xs text-slate-300">
              Traveling soon? Set your destination city to connect with singles, activity partners, and local groups before you arrive.
            </p>

            {travelModeActive && (
              <div className="pt-2 space-y-2 animate-in fade-in duration-200">
                <label className="text-[10px] font-bold text-pink-300 block">Destination City:</label>
                <select
                  value={travelCity}
                  onChange={(e) => setTravelCity(e.target.value)}
                  className="w-full bg-[#140321] text-white text-xs font-bold p-2.5 rounded-xl border border-[#ff2d75]/40 outline-none"
                >
                  <option value="Mumbai">Mumbai (Maharashtra)</option>
                  <option value="Bangalore">Bengaluru (Karnataka)</option>
                  <option value="Goa">Goa (Beaches & Cafes)</option>
                  <option value="Delhi">Delhi NCR</option>
                  <option value="Hyderabad">Hyderabad (Telangana)</option>
                </select>
                <span className="text-[10px] text-emerald-400 font-bold block">
                  ✓ Travel radar active for {travelCity}
                </span>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
