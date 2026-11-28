// ====================================================================
// MILAN PLATFORM — INTERACTIVE SWIPE CARD (Tinder-Style)
// High-performance Framer Motion swipe gestures, photo carousel,
// compatibility indicator, and responsive action triggers.
// ====================================================================

import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Profile } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { VoiceBioPlayer } from '../common/VoiceBioPlayer';
import { 
  Heart, 
  X, 
  Star, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  ShieldCheck, 
  Info, 
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Lock,
  Music,
  Disc3,
  Flame,
  Crown
} from 'lucide-react';

interface Props {
  profile: Profile;
  onLike: () => void;
  onPass: () => void;
  onSuperLike: () => void;
  onViewDetails: () => void;
}

export const SwipeCard: React.FC<Props> = ({
  profile,
  onLike,
  onPass,
  onSuperLike,
  onViewDetails,
}) => {
  const [photoIndex, setPhotoIndex] = useState(0);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-18, 18]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0.6, 1, 1, 1, 0.6]);

  // 3D Parallax Mouse & Touch Coordinates
  const mouseTiltX = useMotionValue(0);
  const mouseTiltY = useMotionValue(0);
  const cardRotateX = useTransform(mouseTiltY, [-180, 180], [14, -14]);
  const cardRotateY = useTransform(mouseTiltX, [-180, 180], [-14, 14]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseTiltX.set(e.clientX - centerX);
    mouseTiltY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseTiltX.set(0);
    mouseTiltY.set(0);
  };

  // Visual stamps during drag
  const likeStampOpacity = useTransform(x, [20, 100], [0, 1]);
  const passStampOpacity = useTransform(x, [-20, -100], [0, 1]);

  const { unlockedVaults, connectedUserIds } = useAppStore();
  const isVaultUnlocked = Boolean(unlockedVaults[profile.userId] || connectedUserIds.includes(profile.userId));

  const photos = profile.photos?.length > 0 ? profile.photos : [{ id: 'default', url: profile.avatarUrl, isPrimary: true, order: 1 }];
  const currentPhoto = photos[photoIndex];
  const isCurrentPhotoPrivate = Boolean(currentPhoto?.isPrivateVault && !isVaultUnlocked);

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x > 120) {
      onLike();
    } else if (info.offset.x < -120) {
      onPass();
    } else if (info.offset.y < -120) {
      onSuperLike();
    }
  };

  return (
    <motion.div
      style={{ 
        x, 
        rotate, 
        opacity,
        rotateX: cardRotateX,
        rotateY: cardRotateY,
        transformStyle: 'preserve-3d',
      }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`absolute inset-0 w-full h-full max-w-sm sm:max-w-md mx-auto rounded-3xl overflow-hidden shadow-[0_30px_70px_-15px_rgba(0,0,0,0.85)] cursor-grab active:cursor-grabbing select-none bg-slate-950 border border-white/20 ring-1 ring-white/10 preserve-3d transition-all duration-300 ${
        profile.profileAura ? 'aura-' + profile.profileAura : 'aura-crimson'
      }`}
    >
      {/* Background Photo Gallery */}
      <div className="relative w-full h-full preserve-3d">
        <img
          src={currentPhoto?.url || profile.avatarUrl}
          alt={profile.displayName}
          className={`w-full h-full object-cover pointer-events-none transition-all duration-500 scale-102 ${
            isCurrentPhotoPrivate ? 'blur-2xl scale-110' : ''
          }`}
        />

        {/* 3D Specular Light Sheen */}
        <div className="absolute inset-0 specular-glare z-10 pointer-events-none opacity-30" />

        {/* Private Vault Padlock Overlay */}
        {isCurrentPhotoPrivate && (
          <div 
            style={{ transform: 'translateZ(60px)' }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center bg-black/50 backdrop-blur-md"
          >
            <div className="p-4 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 shadow-2xl mb-3 animate-pulse">
              <Lock className="w-8 h-8 text-rose-400" />
            </div>
            <h4 className="text-sm font-black text-white uppercase tracking-wider mb-1">
              Private Photo Vault
            </h4>
            <p className="text-[11px] text-slate-200 max-w-xs leading-relaxed mb-3">
              {profile.displayName.split(' ')[0]} keeps this photo private. Connect to unlock!
            </p>
            <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-white/10 text-rose-200 border border-white/20">
              🔒 Unlocks Upon Connection
            </span>
          </div>
        )}

        {/* Top Floating Match Badge & Cosmic Alignment (Layered 3D Elevation) */}
        <div 
          style={{ transform: 'translateZ(50px)' }}
          className="absolute top-6 left-3 right-3 z-20 flex items-center justify-between gap-1.5 pointer-events-none"
        >
          <div className="flex items-center gap-1.5 flex-wrap">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/85 backdrop-blur-md border border-rose-500/30 text-rose-300 text-[10px] font-black shadow-2xl">
              <Sparkles className="w-3 h-3 text-rose-400 animate-pulse" />
              <span>{profile.cosmicMatchPercent || 94}% Compatibility</span>
            </div>

            {profile.zodiacSign && (
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-950/85 backdrop-blur-md border border-purple-400/40 text-purple-200 text-[10px] font-bold shadow-2xl">
                <span>{profile.zodiacSign}</span>
                <span className="text-[9px] text-purple-400 opacity-80">· {profile.zodiacElement || 'Cosmic'}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-500/90 to-rose-600/90 backdrop-blur-md border border-amber-300/40 text-white text-[10px] font-bold shadow-2xl">
            <Crown className="w-3 h-3 text-amber-200" />
            <span>Diamond Verified</span>
          </div>
        </div>

        {/* 3D Music Anthem Widget */}
        {profile.musicAnthem && (
          <div
            style={{ transform: 'translateZ(45px)' }}
            className="absolute top-16 right-3 z-20 pointer-events-auto"
          >
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-2xl bg-black/75 backdrop-blur-xl border border-white/20 text-white shadow-xl hover:scale-105 transition-transform group cursor-pointer">
              <div className="w-5 h-5 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-black shrink-0 shadow-sm">
                <Music className="w-3 h-3" />
              </div>
              <div className="text-left pr-1">
                <span className="block text-[9px] font-bold text-white leading-tight truncate max-w-[110px]">
                  {profile.musicAnthem.song}
                </span>
                <span className="block text-[8px] text-slate-300 leading-tight truncate max-w-[110px]">
                  {profile.musicAnthem.artist}
                </span>
              </div>
              {/* Equalizer animation */}
              <div className="flex items-end gap-0.5 h-3.5 pl-1">
                <span className="w-0.5 bg-emerald-400 rounded-full animate-eq-1" />
                <span className="w-0.5 bg-teal-300 rounded-full animate-eq-2" />
                <span className="w-0.5 bg-emerald-300 rounded-full animate-eq-3" />
                <span className="w-0.5 bg-teal-400 rounded-full animate-eq-4" />
              </div>
            </div>
          </div>
        )}

        {/* Top Photo Progress Bars */}
        <div 
          style={{ transform: 'translateZ(30px)' }}
          className="absolute top-2.5 left-4 right-4 z-20 flex gap-1.5"
        >
          {photos.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                idx === photoIndex ? 'bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]' : 'bg-white/30'
              }`}
            />
          ))}
        </div>

        {/* Photo Navigation Touch Areas */}
        <div className="absolute inset-0 z-10 flex">
          <div className="w-1/2 h-4/5" onClick={prevPhoto} />
          <div className="w-1/2 h-4/5" onClick={nextPhoto} />
        </div>

        {/* Dynamic Drag Feedback Stamps with High 3D Popout */}
        <motion.div
          style={{ opacity: likeStampOpacity, transform: 'translateZ(85px)' }}
          className="absolute top-16 left-6 z-20 px-5 py-2 rounded-2xl border-4 border-emerald-400 text-emerald-400 font-black text-3xl uppercase tracking-wider -rotate-12 bg-emerald-950/80 backdrop-blur-md pointer-events-none shadow-2xl"
        >
          CONNECT
        </motion.div>
        <motion.div
          style={{ opacity: passStampOpacity, transform: 'translateZ(85px)' }}
          className="absolute top-16 right-6 z-20 px-5 py-2 rounded-2xl border-4 border-rose-500 text-rose-500 font-black text-3xl uppercase tracking-wider rotate-12 bg-rose-950/80 backdrop-blur-md pointer-events-none shadow-2xl"
        >
          PASS
        </motion.div>

        {/* High-End Cinematic Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent pointer-events-none" />

        {/* Profile Card Frosted Glass Footer with Elevated 3D Depth */}
        <div 
          style={{ transform: 'translateZ(65px)' }}
          className="absolute bottom-2 left-2 right-2 z-20 p-4.5 rounded-2xl bg-black/65 backdrop-blur-2xl border border-white/20 text-white pointer-events-auto shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
        >
          <div className="flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-2xl sm:text-3xl font-serif font-black tracking-tight text-white drop-shadow-md">
                  {profile.displayName}, {profile.age}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-200 mt-1 drop-shadow-xs">
                <span className="flex items-center gap-1 font-medium">
                  <Briefcase className="w-3.5 h-3.5 text-rose-400" />
                  <span>{profile.occupation}</span>
                </span>
                <span className="flex items-center gap-1 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{profile.city}</span>
                </span>
              </div>
            </div>

            {/* Info Trigger Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails();
              }}
              className="p-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white transition-all hover:scale-110 active:scale-95 shadow-lg border border-white/20"
              title="View full profile"
            >
              <Info className="w-5 h-5" />
            </button>
          </div>

          {/* Short Bio Snippet */}
          <p className="text-xs text-slate-300 line-clamp-2 mt-2 leading-relaxed">
            {profile.datingBio || profile.bio}
          </p>

          {/* 15-Sec Voice Intro Pill */}
          {profile.voiceBioUrl && (
            <div className="mt-2.5">
              <VoiceBioPlayer
                audioUrl={profile.voiceBioUrl}
                durationSec={profile.voiceBioDurationSec || 15}
                prompt={profile.voiceBioPrompt}
                waveform={profile.voiceBioWaveform}
                variant="pill"
              />
            </div>
          )}

          {/* 3D Lifestyle & Vibe DNA Spectrum */}
          {profile.lifestyleDNA && profile.lifestyleDNA.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {profile.lifestyleDNA.slice(0, 3).map((dna) => (
                <span
                  key={dna}
                  className="px-2 py-0.5 rounded-lg text-[9px] font-bold bg-amber-500/15 backdrop-blur-md text-amber-200 border border-amber-400/25 shadow-xs"
                >
                  {dna}
                </span>
              ))}
            </div>
          )}

          {/* Interests Tags */}
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {profile.interests.slice(0, 3).map((interest) => (
              <span
                key={interest}
                className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/10 backdrop-blur-xs text-rose-200 border border-white/15"
              >
                #{interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
