// ====================================================================
// MILAN PLATFORM — COMPLETE PROFILE DETAILS MODAL
// Detailed profile view with 3-mode tabs: Dating, Serious & Matrimonial
// ====================================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Profile } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { VoiceBioPlayer } from '../common/VoiceBioPlayer';
import { EthicalMatchingEngine } from '../../services/ethicalMatchingEngine';
import { 
  X, 
  Heart, 
  Star, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  ShieldCheck, 
  Calendar, 
  Sparkles, 
  HeartHandshake, 
  Languages, 
  Utensils, 
  Wine, 
  Flame, 
  Flag, 
  UserX,
  MessageCircleQuestion,
  Users,
  UserPlus,
  UserCheck,
  CheckCircle,
  Clock,
  MessageCircle,
  Lock,
  Music,
  Disc3,
  Crown
} from 'lucide-react';

interface Props {
  profile: Profile | null;
  onClose: () => void;
  onLike: () => void;
  onPass: () => void;
  onSuperLike: () => void;
}

export const ProfileDetailsModal: React.FC<Props> = ({
  profile,
  onClose,
  onLike,
  onPass,
  onSuperLike,
}) => {
  const navigate = useNavigate();
  const { 
    currentUser,
    blockUser, 
    reportUser, 
    relationshipMode,
    getConnectionStatus,
    sendConnectionRequest,
    acceptConnectionRequest,
    declineConnectionRequest,
    cancelConnectionRequest,
    connectionRequests,
    unlockedVaults,
    requestVaultAccess
  } = useAppStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'compatibility' | 'matrimonial'>('overview');
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState('Inappropriate content');

  if (!profile) return null;

  const connStatus = getConnectionStatus(profile.userId);
  const isVaultUnlocked = Boolean(unlockedVaults[profile.userId] || connStatus === 'connected');
  const existingRequest = connectionRequests.find(
    (r) =>
      ((r.fromUserId === profile.userId && r.toUserId === currentUser.userId) ||
       (r.fromUserId === currentUser.userId && r.toUserId === profile.userId)) &&
      r.status === 'pending'
  );

  const greenFlags = EthicalMatchingEngine.extractGreenFlags(profile);
  const honestScore = EthicalMatchingEngine.calculateHonestProfileScore(profile);
  const intentLock = profile.relationshipModes?.currentActive || 'matrimony';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white dark:bg-darkbg-300 rounded-3xl overflow-hidden shadow-2xl my-8 border border-slate-200 dark:border-darkbg-100">
        
        {/* Header Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-md transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gallery Carousel */}
        <div className="relative h-80 sm:h-96 w-full bg-slate-900">
          <img
            src={profile.photos[0]?.url || profile.avatarUrl}
            alt={profile.displayName}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <div className="absolute bottom-5 left-6 right-6 text-white">
            <div className="flex items-center gap-2">
              <h2 className="text-3xl font-serif font-black tracking-tight">
                {profile.displayName}, {profile.age}
              </h2>
              {profile.verifiedBadges?.govtId && (
                <span className="p-1 rounded-full bg-blue-500 text-white shadow-xs" title="Verified Member">
                  <ShieldCheck className="w-4 h-4" />
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-200 mt-2">
              <span className="flex items-center gap-1">
                <Briefcase className="w-4 h-4 text-rose-400" />
                {profile.occupation}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-emerald-400" />
                {profile.city}, {profile.state || profile.country}
              </span>
              {profile.heightCm && (
                <span className="text-slate-300">
                  {profile.heightCm} cm ({Math.floor(profile.heightCm / 30.48)}' {Math.round((profile.heightCm % 30.48) / 2.54)}")
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Mode Navigation Tabs */}
        <div className="flex items-center border-b border-slate-200 dark:border-darkbg-100 px-6 bg-slate-50 dark:bg-darkbg-200">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3.5 px-4 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'overview'
                ? 'border-rose-600 text-rose-600 dark:text-rose-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400'
            }`}
          >
            <Flame className="w-4 h-4" />
            <span>Profile Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('compatibility')}
            className={`py-3.5 px-4 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'compatibility'
                ? 'border-purple-600 text-purple-600 dark:text-purple-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Values & Personality</span>
          </button>

          {profile.matrimonialDetails && (
            <button
              onClick={() => setActiveTab('matrimonial')}
              className={`py-3.5 px-4 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
                activeTab === 'matrimonial'
                  ? 'border-gold-600 text-gold-600 dark:text-gold-400'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400'
              }`}
            >
              <HeartHandshake className="w-4 h-4" />
              <span>Matrimonial & Family</span>
            </button>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[50vh] overflow-y-auto">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* About Bio */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  About Me
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {profile.bio}
                </p>
              </div>

              {/* 15s Voice Introduction Showcase */}
              {profile.voiceBioUrl && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    15s Voice Introduction
                  </h4>
                  <VoiceBioPlayer
                    audioUrl={profile.voiceBioUrl}
                    durationSec={profile.voiceBioDurationSec || 15}
                    prompt={profile.voiceBioPrompt}
                    waveform={profile.voiceBioWaveform}
                    variant="card"
                  />
                </div>
              )}

              {/* Green Flag AI & Intent Lock (Section 8.A & 8.B) */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/20 via-slate-900/40 to-slate-900/60 border border-emerald-500/30 text-white space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Green Flag AI & Intent Lock</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#d81783]/20 text-pink-300 border border-[#d81783]/40">
                    Intent: {intentLock}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {greenFlags.map((gf) => (
                    <div key={gf.id} className="p-2.5 rounded-xl bg-black/40 border border-white/5 flex items-start gap-2">
                      <span className="text-base shrink-0">{gf.emoji}</span>
                      <div>
                        <span className="font-bold text-xs text-white block leading-tight">{gf.title}</span>
                        <span className="text-[10px] text-slate-300 block mt-0.5 leading-snug">{gf.description}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Honest Profile Score bar */}
                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">Honest Profile Completeness:</span>
                  <span className="font-bold text-emerald-300">{honestScore.percentage}% Verified & Disclosed</span>
                </div>
              </div>

              {/* Dating Intentions */}
              {profile.datingIntentions && profile.datingIntentions.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Looking For
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.datingIntentions.map((intent) => (
                      <span
                        key={intent}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900/50"
                      >
                        {intent}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Education & Basics */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Key Details
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-darkbg-200 border border-slate-100 dark:border-darkbg-100">
                    <GraduationCap className="w-4 h-4 text-slate-500" />
                    <div>
                      <span className="text-slate-400 block text-[10px]">Education</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{profile.education}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-darkbg-200 border border-slate-100 dark:border-darkbg-100">
                    <Languages className="w-4 h-4 text-slate-500" />
                    <div>
                      <span className="text-slate-400 block text-[10px]">Languages</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{profile.languages.join(', ')}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-darkbg-200 border border-slate-100 dark:border-darkbg-100">
                    <Utensils className="w-4 h-4 text-slate-500" />
                    <div>
                      <span className="text-slate-400 block text-[10px]">Diet</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{profile.diet}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-darkbg-200 border border-slate-100 dark:border-darkbg-100">
                    <Wine className="w-4 h-4 text-slate-500" />
                    <div>
                      <span className="text-slate-400 block text-[10px]">Lifestyle</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">Drink: {profile.drinking} • Smoke: {profile.smoking}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3D Cosmic & Astrological Chemistry */}
              {profile.zodiacSign && (
                <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/40 to-slate-900/60 border border-purple-500/30 text-white shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold flex items-center gap-1.5 text-purple-200">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>Cosmic Compatibility & Vedic Zodiac</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-purple-500/20 text-purple-300 border border-purple-400/40">
                      {profile.cosmicMatchPercent || 94}% Cosmic Chemistry
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <span className="font-bold text-white text-sm">{profile.zodiacSign}</span>
                    <span>·</span>
                    <span className="text-amber-300 font-medium">{profile.zodiacElement || 'Water'} Element</span>
                    <span>·</span>
                    <span className="text-slate-400">High celestial resonance</span>
                  </div>
                </div>
              )}

              {/* 3D Music Anthem */}
              {profile.musicAnthem && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                    <Music className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Signature Music Anthem</span>
                  </h4>
                  <div className="p-3 rounded-2xl bg-slate-900 border border-emerald-500/30 text-white flex items-center justify-between shadow-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-black font-bold">
                        <Disc3 className="w-5 h-5 animate-spin-slow" />
                      </div>
                      <div>
                        <span className="text-xs font-bold block">{profile.musicAnthem.song}</span>
                        <span className="text-[11px] text-slate-400 block">{profile.musicAnthem.artist}</span>
                      </div>
                    </div>
                    <div className="flex items-end gap-1 h-5 pr-2">
                      <span className="w-1 bg-emerald-400 rounded-full animate-eq-1" />
                      <span className="w-1 bg-teal-300 rounded-full animate-eq-2" />
                      <span className="w-1 bg-emerald-300 rounded-full animate-eq-3" />
                      <span className="w-1 bg-teal-400 rounded-full animate-eq-4" />
                    </div>
                  </div>
                </div>
              )}

              {/* 3D Lifestyle & Vibe DNA */}
              {profile.lifestyleDNA && profile.lifestyleDNA.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    🧬 Lifestyle DNA Spectrum
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.lifestyleDNA.map((dna) => (
                      <span
                        key={dna}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20"
                      >
                        {dna}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Interests */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Interests & Passions
                </h4>
                <div className="flex flex-wrap gap-2">
                  {profile.interests.map((interest) => (
                    <span
                      key={interest}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-darkbg-200 text-slate-700 dark:text-slate-300"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              {/* Additional Gallery Photos */}
              {profile.photos.length > 1 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Photos
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {profile.photos.slice(1).map((photo) => {
                      const isPhotoLocked = Boolean(photo.isPrivateVault && !isVaultUnlocked);
                      return (
                        <div key={photo.id} className="relative h-56 rounded-2xl overflow-hidden shadow-xs group">
                          <img
                            src={photo.url}
                            alt="Gallery"
                            className={`w-full h-full object-cover transition-all duration-300 ${
                              isPhotoLocked ? 'blur-xl scale-110' : 'hover:scale-105'
                            }`}
                          />
                          {isPhotoLocked && (
                            <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center p-3 text-center text-white">
                              <div className="p-2.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 mb-1.5 animate-pulse">
                                <Lock className="w-5 h-5 text-rose-400" />
                              </div>
                              <span className="text-[11px] font-black uppercase text-white block">
                                Private Photo Vault
                              </span>
                              <span className="text-[9px] text-slate-300 mt-0.5 mb-2.5 block leading-tight">
                                Locked by {profile.displayName.split(' ')[0]}
                              </span>
                              <button
                                onClick={() => requestVaultAccess(profile)}
                                className="px-3 py-1 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white text-[10px] font-black shadow-md transition-transform active:scale-95"
                              >
                                Request Access 🔐
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'compatibility' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border border-purple-200/50">
                <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300 font-bold text-sm mb-1">
                  <Sparkles className="w-4 h-4" />
                  <span>High Compatibility Score (92%)</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Shared perspectives in open communication, artistic passions, and respectful boundaries.
                </p>
              </div>

              {profile.personalityAnswers && profile.personalityAnswers.length > 0 ? (
                profile.personalityAnswers.map((pa, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100">
                    <p className="text-xs font-bold text-burgundy-900 dark:text-rose-300 mb-1">
                      {pa.question}
                    </p>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed italic">
                      "{pa.answer}"
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 py-4 text-center">
                  Personality questions not answered yet.
                </p>
              )}
            </div>
          )}

          {activeTab === 'matrimonial' && profile.matrimonialDetails && (
            <div className="space-y-4">
              {profile.matrimonialDetails.familyAssisted && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-xs text-amber-800 dark:text-amber-300">
                  <Users className="w-4 h-4 text-amber-600" />
                  <span className="font-semibold">
                    Family-Assisted Profile: {profile.matrimonialDetails.familyManagerRole || 'Managed with family guidance'}
                  </span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-darkbg-200 border border-slate-100 dark:border-darkbg-100">
                  <span className="text-slate-400 block text-[10px]">Family Type</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{profile.matrimonialDetails.familyType} Family</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-darkbg-200 border border-slate-100 dark:border-darkbg-100">
                  <span className="text-slate-400 block text-[10px]">Family Values</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{profile.matrimonialDetails.familyValues}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-darkbg-200 border border-slate-100 dark:border-darkbg-100">
                  <span className="text-slate-400 block text-[10px]">Father's Profession</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{profile.matrimonialDetails.fatherOccupation || 'Not Specified'}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-darkbg-200 border border-slate-100 dark:border-darkbg-100">
                  <span className="text-slate-400 block text-[10px]">Mother's Profession</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{profile.matrimonialDetails.motherOccupation || 'Not Specified'}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-darkbg-200 border border-slate-100 dark:border-darkbg-100">
                  <span className="text-slate-400 block text-[10px]">Annual Income</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{profile.annualIncome || 'Disclosed to matches'}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-darkbg-200 border border-slate-100 dark:border-darkbg-100">
                  <span className="text-slate-400 block text-[10px]">Manglik Status</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{profile.matrimonialDetails.manglikStatus || 'Does not matter'}</span>
                </div>
              </div>
            </div>
          )}

          {/* Safety & Report Triggers */}
          <div className="pt-4 border-t border-slate-100 dark:border-darkbg-100 flex items-center justify-between text-xs text-slate-400">
            <button
              onClick={() => {
                blockUser(profile.userId);
                onClose();
              }}
              className="flex items-center gap-1.5 hover:text-rose-600 transition-colors"
            >
              <UserX className="w-3.5 h-3.5" />
              <span>Block this profile</span>
            </button>
            <button
              onClick={() => setReportModalOpen(true)}
              className="flex items-center gap-1.5 hover:text-amber-600 transition-colors"
            >
              <Flag className="w-3.5 h-3.5" />
              <span>Report profile</span>
            </button>
          </div>
        </div>

        {/* Bottom Interactive Action Footer — Facebook/Instagram Style Privacy & Connection Flow */}
        <div className="p-4 bg-slate-50 dark:bg-darkbg-200 border-t border-slate-200 dark:border-darkbg-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          {connStatus === 'connected' ? (
            <div className="w-full flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>You and {profile.displayName.split(' ')[0]} are connected!</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    onClose();
                    navigate('/messages');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 via-burgundy-700 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white text-xs font-black shadow-md flex items-center gap-2 hover:scale-102 active:scale-95 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open Chat & Calling</span>
                </button>
              </div>
            </div>
          ) : connStatus === 'pending_received' && existingRequest ? (
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 bg-purple-50 dark:bg-purple-950/30 p-2.5 rounded-2xl border border-purple-200 dark:border-purple-800/50">
              <div className="flex items-center gap-2 text-xs font-bold text-purple-900 dark:text-purple-200">
                <Users className="w-4 h-4 text-purple-600" />
                <span>{profile.displayName.split(' ')[0]} sent you a connection request!</span>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  onClick={() => {
                    declineConnectionRequest(existingRequest.id);
                  }}
                  className="px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-white"
                >
                  Decline
                </button>
                <button
                  onClick={() => {
                    acceptConnectionRequest(existingRequest.id);
                    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
                    onClose();
                    navigate('/messages');
                  }}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white text-xs font-black shadow-md flex items-center gap-1.5 hover:scale-105 active:scale-95 transition-all"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Accept & Connect 🤝</span>
                </button>
              </div>
            </div>
          ) : connStatus === 'pending_sent' ? (
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-2.5 bg-amber-50 dark:bg-amber-950/30 p-2.5 rounded-2xl border border-amber-200 dark:border-amber-800/50">
              <div className="flex items-center gap-2 text-xs text-amber-800 dark:text-amber-300">
                <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  <strong>Request Pending:</strong> Direct chat and audio/video calling unlock once {profile.displayName.split(' ')[0]} accepts.
                </span>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                {existingRequest && (
                  <button
                    onClick={() => cancelConnectionRequest(existingRequest.id)}
                    className="px-3 py-1.5 rounded-xl text-[11px] font-semibold text-slate-500 hover:text-rose-600 hover:bg-white dark:hover:bg-darkbg-100"
                  >
                    Cancel
                  </button>
                )}
                <span className="px-3 py-1.5 rounded-xl bg-amber-200/60 dark:bg-amber-900/40 text-amber-900 dark:text-amber-200 text-xs font-bold">
                  Sent ⏳
                </span>
              </div>
            </div>
          ) : (
            <div className="w-full flex items-center justify-center gap-6">
              <button
                onClick={() => {
                  onPass();
                  onClose();
                }}
                className="w-14 h-14 rounded-full bg-white dark:bg-darkbg-100 border border-slate-200 dark:border-slate-700 shadow-md text-slate-500 hover:text-rose-500 flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
                title="Pass"
              >
                <X className="w-6 h-6 stroke-3" />
              </button>

              <button
                onClick={() => {
                  onSuperLike();
                  sendConnectionRequest(profile, `Sent you a Super Like on Milan! ✨`);
                  onClose();
                }}
                className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 shadow-md text-blue-500 hover:scale-110 active:scale-95 transition-all flex items-center justify-center"
                title="Super Like"
              >
                <Star className="w-5 h-5 fill-blue-500" />
              </button>

              <button
                onClick={() => {
                  onLike();
                  sendConnectionRequest(profile);
                  onClose();
                }}
                className="px-6 h-14 rounded-full bg-gradient-to-tr from-rose-500 via-pink-600 to-coral-500 text-white font-black text-xs shadow-xl flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
                title={relationshipMode === 'matrimony' ? 'Express Interest & Connect' : 'Send Connection Request'}
              >
                <UserPlus className="w-5 h-5" />
                <span>Connect 🤝</span>
              </button>
            </div>
          )}
        </div>

        {/* Report Modal */}
        {reportModalOpen && (
          <div className="absolute inset-0 z-40 bg-black/70 backdrop-blur-xs flex items-center justify-center p-6">
            <div className="w-full max-w-sm bg-white dark:bg-darkbg-200 rounded-2xl p-5 shadow-2xl">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2">Report Profile</h4>
              <p className="text-xs text-slate-500 mb-3">Please tell us why you are reporting {profile.displayName}:</p>
              <select
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-800 dark:text-slate-200 mb-4"
              >
                <option>Inappropriate profile photos</option>
                <option>Suspected fake account or impersonation</option>
                <option>Harassment or offensive behavior</option>
                <option>Financial fraud / asking for money</option>
                <option>Underage account (under 18)</option>
              </select>
              <div className="flex gap-2 justify-end">
                <button
                  onClick={() => setReportModalOpen(false)}
                  className="px-3 py-1.5 text-xs text-slate-500"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    reportUser(profile.userId, reportReason);
                    setReportModalOpen(false);
                    onClose();
                  }}
                  className="px-4 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold"
                >
                  Submit Report
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
