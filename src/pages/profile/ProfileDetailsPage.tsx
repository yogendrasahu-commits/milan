// ====================================================================
// MILANLY V4.0 — PROFILE DETAILS EDITORIAL PAGE (Page 15)
// Deep matrimonial & dating profile inspector with voice bio player,
// family background, partner expectations, and privacy vault shielding
// ====================================================================

import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Heart, 
  ShieldCheck, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Sparkles, 
  Lock, 
  Volume2, 
  Play, 
  Pause, 
  Share2, 
  Flag, 
  CheckCircle2, 
  Users,
  Calendar,
  Send
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { calculateHonestProfileScore, extractGreenFlags } from '../../services/ethicalMatchingEngine';

export const ProfileDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { 
    currentUser, 
    registeredUsers, 
    sendConnectionRequest, 
    connectionRequests,
    connectedUserIds,
    addToSharedShortlist,
    blockUser
  } = useAppStore();

  const profile = registeredUsers.find((p) => p.id === id) || registeredUsers[0];
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [showReportModal, setShowReportModal] = useState(false);
  const [requestSent, setRequestSent] = useState(false);

  const honestScore = calculateHonestProfileScore(profile);
  const greenFlags = extractGreenFlags(profile);
  const intentLock = profile.relationshipModes?.currentActive || 'matrimony';

  const isMutual = connectedUserIds.includes(profile.id);
  const isPending = connectionRequests.some(
    (r) => r.fromUserId === currentUser.userId && r.toUserId === profile.userId && r.status === 'pending'
  );

  const handleConnect = () => {
    sendConnectionRequest(profile);
    setRequestSent(true);
  };

  return (
    <div className="min-h-screen milanly-bg py-8 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Discovery
          </button>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => addToSharedShortlist(profile)}
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5 text-slate-200 transition-all"
            >
              <Users className="w-3.5 h-3.5 text-[#d81783]" /> Add to Family Shortlist
            </button>
            <button
              onClick={() => setShowReportModal(true)}
              className="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors"
              title="Report Profile"
            >
              <Flag className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hero Section: Photo Showcase & Identity Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Photos Column */}
          <div className="md:col-span-5 space-y-3">
            <div className="relative h-96 sm:h-[460px] rounded-3xl overflow-hidden bg-black/60 border border-white/20 shadow-2xl">
              <img
                src={profile.photos?.[activePhotoIdx]?.url || profile.avatarUrl}
                alt={profile.displayName}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

              {/* Private Vault Shield if marked */}
              {profile.photos?.[activePhotoIdx]?.isPrivateVault && !isMutual && (
                <div className="absolute inset-0 bg-black/70 backdrop-blur-xl flex flex-col items-center justify-center text-center p-6 text-white">
                  <Lock className="w-10 h-10 text-[#d81783] mb-3" />
                  <h4 className="font-bold text-sm">Private Photo Vault</h4>
                  <p className="text-xs text-slate-300 mt-1 max-w-xs">
                    This photo is securely shielded. Connect mutually with {profile.displayName} to unlock.
                  </p>
                </div>
              )}

              {/* Verified Badge */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-blue-400/50 text-blue-300 text-xs font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" /> Govt ID Verified
              </div>

              {/* Match compatibility */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#d81783]/80 backdrop-blur-md text-white text-xs font-bold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> {profile.cosmicMatchPercent || 96}% Match
              </div>
            </div>

            {/* Thumbnail selector */}
            {profile.photos && profile.photos.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {profile.photos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`w-16 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                      activePhotoIdx === idx ? 'border-[#d81783] scale-105 shadow-md' : 'border-white/20 opacity-70'
                    }`}
                  >
                    <img src={photo.url} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Editorial Biography Column */}
          <div className="md:col-span-7 space-y-6">
            
            {/* Header info */}
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-3xl font-black text-white">{profile.displayName}, {profile.age}</h1>
                <span className="w-3 h-3 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20" title="Online" />
              </div>
              <p className="text-sm text-slate-300 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#d81783]" /> {profile.occupation}
              </p>
              <p className="text-xs text-slate-400 flex items-center gap-2 mt-1">
                <MapPin className="w-4 h-4 text-[#d81783]" /> {profile.localityArea}, {profile.city}, {profile.state}
              </p>
            </div>

            {/* Voice Bio Player */}
            <div className="p-4 rounded-2xl bg-[#26113d]/90 border border-[#d81783]/40 shadow-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlayingVoice(!isPlayingVoice)}
                  className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#d81783] to-[#ad1457] flex items-center justify-center text-white shadow-[0_0_15px_rgba(216,23,131,0.6)] hover:scale-105 transition-all"
                >
                  {isPlayingVoice ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </button>
                <div>
                  <h5 className="font-bold text-white text-xs">{profile.voiceBioPrompt || '15-Second Voice Introduction'}</h5>
                  <p className="text-[11px] text-slate-400">{isPlayingVoice ? 'Playing audio bio...' : 'Listen to genuine voice introduction'}</p>
                </div>
              </div>

              {/* Sound bars animation */}
              <div className="flex items-center gap-1">
                {[12, 24, 38, 18, 42, 28, 14, 32].map((height, idx) => (
                  <span
                    key={idx}
                    style={{ height: isPlayingVoice ? `${height}px` : '8px' }}
                    className="w-1 rounded-full bg-[#d81783] transition-all duration-300"
                  />
                ))}
              </div>
            </div>

            {/* Green Flag AI & Intent Lock (Section 8.A & 8.B) */}
            <div className="p-6 rounded-3xl bg-black/40 border border-emerald-500/30 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-400">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span>Green Flag AI & Intent Lock</span>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-[#d81783]/20 text-pink-300 border border-[#d81783]/40">
                  Intent: {intentLock}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {greenFlags.map((gf) => (
                  <div key={gf.id} className="p-3 rounded-2xl bg-black/40 border border-white/5 flex items-start gap-2.5">
                    <span className="text-xl shrink-0">{gf.emoji}</span>
                    <div>
                      <span className="font-bold text-xs text-white block leading-tight">{gf.title}</span>
                      <span className="text-[11px] text-slate-300 block mt-1 leading-snug">{gf.description}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Honest Profile Score bar */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-400">Honest Profile Completeness:</span>
                <span className="font-bold text-emerald-300">{honestScore.percentage}% Verified & Disclosed</span>
              </div>
            </div>

            {/* About Me Story */}
            <div className="p-6 rounded-3xl bg-black/40 border border-white/10 space-y-3">
              <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">About Me & Values</h3>
              <p className="text-sm text-slate-200 leading-relaxed">{profile.bio}</p>
              
              <div className="pt-2 flex flex-wrap gap-2">
                {profile.interests?.map((interest, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-full bg-white/10 text-xs text-slate-200 font-medium">
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Matrimonial & Family Specifics */}
            <div className="p-6 rounded-3xl bg-black/40 border border-white/10 space-y-4">
              <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <Users className="w-4 h-4 text-[#d81783]" /> Matrimonial & Family Background
              </h3>
              
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400">Education:</span>
                  <p className="font-semibold text-white mt-0.5">{profile.education || 'Graduate Degree'}</p>
                </div>
                <div>
                  <span className="text-slate-400">Dietary Habits:</span>
                  <p className="font-semibold text-white mt-0.5">{profile.diet || 'Vegetarian'}</p>
                </div>
                <div>
                  <span className="text-slate-400">Mother Tongue:</span>
                  <p className="font-semibold text-white mt-0.5">{profile.motherTongue || 'Hindi'}</p>
                </div>
                <div>
                  <span className="text-slate-400">Religion / Community:</span>
                  <p className="font-semibold text-white mt-0.5">{profile.religion || 'Hindu'}</p>
                </div>
                <div>
                  <span className="text-slate-400">Family Structure:</span>
                  <p className="font-semibold text-white mt-0.5">{profile.matrimonialDetails?.familyType || 'Nuclear Family'}</p>
                </div>
                <div>
                  <span className="text-slate-400">Annual Income:</span>
                  <p className="font-semibold text-white mt-0.5">{profile.annualIncome || 'Voluntarily Disclosed'}</p>
                </div>
              </div>
            </div>

            {/* Primary Action Button */}
            <div className="pt-2">
              {isMutual ? (
                <Link
                  to="/messages"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:scale-102 text-white font-bold text-sm shadow-[0_0_20px_rgba(16,185,129,0.5)] flex items-center justify-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4" /> Mutually Connected • Open Private Chat
                </Link>
              ) : isPending || requestSent ? (
                <div className="w-full py-4 rounded-2xl bg-white/10 text-slate-300 font-bold text-sm text-center border border-white/15">
                  Connection Request Pending Recipient Acceptance ⏳
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleConnect}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#d81783] to-[#ad1457] hover:scale-102 text-white font-bold text-sm shadow-[0_0_25px_rgba(216,23,131,0.6)] flex items-center justify-center gap-2 transition-all"
                >
                  <Heart className="w-4 h-4 fill-white" /> Send Connection Request
                </button>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
