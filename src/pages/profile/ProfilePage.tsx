// ====================================================================
// MILAN PLATFORM — USER PROFILE MANAGEMENT
// Photo gallery, 3-mode profile customization, visibility toggles,
// and dedicated "Profile → Location & Map Privacy" controls.
// ====================================================================

import React, { useState, useEffect } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { RelationshipMode } from '../../types';
import { VoiceBioPlayer } from '../../components/common/VoiceBioPlayer';
import { 
  Camera, 
  Trash2, 
  Plus, 
  ShieldCheck, 
  Flame, 
  Sparkles, 
  HeartHandshake, 
  Eye, 
  EyeOff, 
  Check, 
  User, 
  MapPin, 
  Globe, 
  SlidersHorizontal,
  Mic,
  Play,
  Pause,
  RefreshCw,
  Music,
  Crown,
  Disc3,
  Sun,
  Moon
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { currentUser, updateCurrentUser, toggleModeVisibility, updateLocationSettings, addNotification } = useAppStore();

  const [activeTab, setActiveTab] = useState<'dating' | 'serious' | 'matrimony'>('dating');
  const [displayName, setDisplayName] = useState(currentUser.displayName);
  const [bio, setBio] = useState(currentUser.bio);
  const [occupation, setOccupation] = useState(currentUser.occupation);
  const [education, setEducation] = useState(currentUser.education);
  
  // Location Hierarchy & Privacy State
  const [country, setCountry] = useState(currentUser.country || 'India');
  const [state, setState] = useState(currentUser.state || 'Haryana');
  const [city, setCity] = useState(currentUser.city || 'Gurugram');
  const [localityArea, setLocalityArea] = useState(currentUser.localityArea || 'DLF Phase 3');
  const [showLocality, setShowLocality] = useState(currentUser.showLocality ?? true);
  const [enableMapDiscovery, setEnableMapDiscovery] = useState(currentUser.enableMapDiscovery ?? true);

  const [diet, setDiet] = useState(currentUser.diet);
  const [smoking, setSmoking] = useState(currentUser.smoking);
  const [drinking, setDrinking] = useState(currentUser.drinking);

  // Mode-specific fields
  const [datingBio, setDatingBio] = useState(currentUser.datingBio || '');
  const [seriousGoals, setSeriousGoals] = useState(currentUser.seriousGoals?.join('\n') || '');

  // 15-Sec Voice Bio State
  const [voiceBioPrompt, setVoiceBioPrompt] = useState(currentUser.voiceBioPrompt || 'My Sunday morning ritual in Gurugram ☕');
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [voiceRecordSec, setVoiceRecordSec] = useState(0);
  const [hasVoiceBio, setHasVoiceBio] = useState(Boolean(currentUser.voiceBioUrl));

  // 3D Profile Customization State
  const [profileAura, setProfileAura] = useState<'crimson' | 'violet' | 'emerald' | 'champagne'>(
    currentUser.profileAura || 'crimson'
  );
  const [zodiacSign, setZodiacSign] = useState(currentUser.zodiacSign || 'Taurus ♉');
  const [zodiacElement, setZodiacElement] = useState<'Fire' | 'Water' | 'Air' | 'Earth'>(
    currentUser.zodiacElement || 'Earth'
  );
  const [anthemSong, setAnthemSong] = useState(currentUser.musicAnthem?.song || 'Starboy');
  const [anthemArtist, setAnthemArtist] = useState(currentUser.musicAnthem?.artist || 'The Weeknd');
  const [lifestyleDNA, setLifestyleDNA] = useState<string[]>(
    currentUser.lifestyleDNA || ['🌙 Night Owl', '☕ Specialty Pour-Over', '🎒 Spontaneous Trips', '🐾 Dog Lover']
  );

  useEffect(() => {
    let interval: any;
    if (isRecordingVoice) {
      interval = setInterval(() => {
        setVoiceRecordSec((prev) => {
          if (prev >= 14) {
            setIsRecordingVoice(false);
            setHasVoiceBio(true);
            return 15;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      setVoiceRecordSec(0);
    }
    return () => clearInterval(interval);
  }, [isRecordingVoice]);

  const handleStartVoiceRecording = () => {
    setIsRecordingVoice(true);
    setVoiceRecordSec(0);
  };

  const handleStopVoiceRecording = () => {
    setIsRecordingVoice(false);
    setHasVoiceBio(true);
    addNotification({
      title: '🎙️ Voice Intro Captured!',
      body: 'Your 15-second voice intro is ready. Save changes to update your profile.',
      type: 'system',
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUser({
      displayName,
      bio,
      occupation,
      education,
      country,
      state,
      city,
      localityArea,
      showLocality,
      enableMapDiscovery,
      diet,
      smoking,
      drinking,
      datingBio,
      seriousGoals: seriousGoals.split('\n').filter((g) => g.trim()),
      voiceBioUrl: hasVoiceBio ? 'https://actions.google.com/sounds/v1/human_voices/applause_and_cheering.ogg' : undefined,
      voiceBioDurationSec: 15,
      voiceBioPrompt,
      voiceBioWaveform: [25, 45, 80, 65, 90, 70, 50, 85, 95, 60, 40, 75, 55, 30, 20],
      profileAura,
      zodiacSign,
      zodiacElement,
      musicAnthem: {
        song: anthemSong,
        artist: anthemArtist,
      },
      lifestyleDNA,
    });

    addNotification({
      title: 'Profile Updated! ✨',
      body: 'Your profile changes and Location & Map Privacy settings have been saved.',
      type: 'system',
    });
  };

  const handleSelectPresetLocation = (preset: { country: string; state: string; city: string; area: string; lat: number; lng: number }) => {
    setCountry(preset.country);
    setState(preset.state);
    setCity(preset.city);
    setLocalityArea(preset.area);
    updateLocationSettings({
      country: preset.country,
      state: preset.state,
      city: preset.city,
      localityArea: preset.area,
      approxLat: preset.lat,
      approxLng: preset.lng,
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-4rem)]">
      
      {/* Luxury Membership Profile Header */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white via-rose-50/30 to-amber-50/20 dark:from-slate-900 dark:via-darkbg-200 dark:to-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl mb-8 flex flex-col sm:flex-row items-center gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 dark:bg-rose-600/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative">
          <img
            src={currentUser.avatarUrl}
            alt={currentUser.displayName}
            className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 transition-all duration-300 aura-${profileAura}`}
          />
          <button className="absolute bottom-0 right-0 p-2.5 rounded-full bg-slate-950 text-white shadow-xl hover:scale-110 active:scale-95 transition-transform border border-white/20">
            <Camera className="w-4 h-4" />
          </button>
        </div>

        <div className="text-center sm:text-left flex-1 relative z-10">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h1 className="text-2xl font-serif font-black tracking-tight text-slate-900 dark:text-white">
              {currentUser.displayName}, {currentUser.age}
            </h1>
            {currentUser.verifiedBadges?.govtId && (
              <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-400/40 text-blue-600 dark:text-blue-400 text-xs font-bold shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                <span>Verified 100%</span>
              </span>
            )}
            <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-600 dark:text-amber-300 text-xs font-bold shadow-xs">
              <Crown className="w-3.5 h-3.5 text-amber-500" />
              <span>Diamond Member</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
            {currentUser.occupation} • {currentUser.localityArea ? `${currentUser.localityArea}, ` : ''}{currentUser.city} · {zodiacSign}
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-3.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-rose-500/15 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/30">
              💫 Dating Mode
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-purple-500/15 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-500/30">
              🥂 Serious Mode
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/15 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30">
              💍 Matrimony Mode
            </span>
          </div>
        </div>
      </div>

      {/* 3D Cosmic, Music & Personal Aura Studio */}
      <div className="p-6 sm:p-7 rounded-3xl bg-slate-900/90 dark:bg-darkbg-200 border border-white/15 dark:border-white/10 shadow-2xl mb-8 space-y-6 text-white">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-rose-500 to-amber-500 text-white shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span>3D Profile Aura & Cosmic Chemistry Studio</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/30 text-rose-300 font-mono uppercase">
                  NEW
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Customize your glowing 3D Aura, Zodiac alignment, Spotify anthem, and Vibe DNA
              </p>
            </div>
          </div>
        </div>

        {/* 1. 3D Personal Aura Glow Selector */}
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2.5 flex items-center gap-1.5">
            <Crown className="w-4 h-4 text-amber-400" />
            <span>Select Your 3D Profile Aura Glow</span>
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { id: 'crimson' as const, name: 'Crimson Wine', vibe: 'Passionate & Romantic', border: 'border-rose-500', glow: 'aura-crimson', icon: '🌹' },
              { id: 'violet' as const, name: 'Celestial Violet', vibe: 'Soulful & Creative', border: 'border-purple-500', glow: 'aura-violet', icon: '🔮' },
              { id: 'emerald' as const, name: 'Cyber Emerald', vibe: 'Adventurous & Free', border: 'border-emerald-500', glow: 'aura-emerald', icon: '🌿' },
              { id: 'champagne' as const, name: 'Royal Gold', vibe: 'Sophisticated & Luxe', border: 'border-amber-500', glow: 'aura-champagne', icon: '👑' },
            ].map((aura) => (
              <button
                key={aura.id}
                type="button"
                onClick={() => setProfileAura(aura.id)}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  profileAura === aura.id
                    ? `${aura.glow} bg-white/10 border-white/40 scale-102 ring-2 ring-white/30`
                    : 'bg-white/5 border-white/10 hover:bg-white/10 opacity-70'
                }`}
              >
                <div className="text-lg mb-1">{aura.icon}</div>
                <span className="text-xs font-bold text-white block leading-tight">{aura.name}</span>
                <span className="text-[10px] text-slate-400 block mt-0.5 leading-tight">{aura.vibe}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Cosmic Alignment & Zodiac Sign */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1.5 flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              <span>Vedic Rashi / Zodiac Sun Sign</span>
            </label>
            <select
              value={zodiacSign}
              onChange={(e) => {
                setZodiacSign(e.target.value);
                const fire = ['Aries ♈', 'Leo ♌', 'Sagittarius ♐'];
                const water = ['Cancer ♋', 'Scorpio ♏', 'Pisces ♓'];
                const air = ['Gemini ♊', 'Libra ♎', 'Aquarius ♒'];
                if (fire.includes(e.target.value)) setZodiacElement('Fire');
                else if (water.includes(e.target.value)) setZodiacElement('Water');
                else if (air.includes(e.target.value)) setZodiacElement('Air');
                else setZodiacElement('Earth');
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-xs text-white focus:outline-hidden focus:ring-2 focus:ring-rose-500"
            >
              {[
                'Aries ♈', 'Taurus ♉', 'Gemini ♊', 'Cancer ♋', 
                'Leo ♌', 'Virgo ♍', 'Libra ♎', 'Scorpio ♏', 
                'Sagittarius ♐', 'Capricorn ♑', 'Aquarius ♒', 'Pisces ♓'
              ].map((sign) => (
                <option key={sign} value={sign} className="bg-slate-900 text-white">
                  {sign}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1.5 flex items-center gap-1.5">
              <Moon className="w-3.5 h-3.5 text-sky-400" />
              <span>Cosmic Element</span>
            </label>
            <div className="flex items-center gap-2">
              <span className="px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-xs font-bold text-amber-300 flex-1">
                {zodiacElement} Element ✨
              </span>
              <span className="px-3.5 py-2.5 rounded-xl bg-purple-500/20 border border-purple-400/30 text-xs font-bold text-purple-200">
                96% Celestial Alignment
              </span>
            </div>
          </div>
        </div>

        {/* 3. Spotify / Music Anthem Card */}
        <div className="pt-2">
          <label className="text-xs font-bold text-slate-300 block mb-1.5 flex items-center gap-1.5">
            <Music className="w-3.5 h-3.5 text-emerald-400" />
            <span>Profile Anthem Song (Spotify-style 3D Card)</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-2.5">
            <input
              type="text"
              placeholder="Song title (e.g. Starboy or Kesariya)"
              value={anthemSong}
              onChange={(e) => setAnthemSong(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-rose-500"
            />
            <input
              type="text"
              placeholder="Artist name (e.g. The Weeknd or Arijit Singh)"
              value={anthemArtist}
              onChange={(e) => setAnthemArtist(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-rose-500"
            />
          </div>

          {/* Anthem Live Preview Card */}
          <div className="p-3 rounded-2xl bg-black/60 border border-emerald-500/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-black font-bold shadow-md">
                <Disc3 className="w-5 h-5 animate-spin-slow" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">{anthemSong || 'Select an Anthem'}</span>
                <span className="text-[10px] text-slate-400 block">{anthemArtist || 'Featured Artist'}</span>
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

        {/* 4. Lifestyle & Vibe DNA Spectrum */}
        <div className="pt-2">
          <label className="text-xs font-bold text-slate-300 block mb-2">
            🧬 Select Your Lifestyle DNA Badges (Click to toggle)
          </label>
          <div className="flex flex-wrap gap-2">
            {[
              '🌙 Night Owl', '☀️ Early Bird',
              '☕ Specialty Pour-Over', '🍵 Herbal Matcha',
              '🎒 Spontaneous Trips', '🗺️ Detailed Planner',
              '🏖️ South Goa Sunsets', '🏔️ Mountain Treks',
              '🐾 Dog Lover', '🐱 Cat Whisperer',
              '🎾 Weekend Sports', '📚 Bookworm',
              '🍣 Foodie Explorer', '🍷 Wine & Jazz'
            ].map((trait) => {
              const isSelected = lifestyleDNA.includes(trait);
              return (
                <button
                  key={trait}
                  type="button"
                  onClick={() => {
                    if (isSelected) {
                      setLifestyleDNA(lifestyleDNA.filter((t) => t !== trait));
                    } else {
                      setLifestyleDNA([...lifestyleDNA, trait]);
                    }
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-500/30 to-rose-500/30 border border-amber-400/50 text-amber-200 shadow-md scale-102'
                      : 'bg-white/5 border border-white/10 text-slate-400 hover:bg-white/10'
                  }`}
                >
                  {trait} {isSelected && '✓'}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* PRIORITY 1.D: Dedicated Location & Map Privacy Section */}
      <div className="p-6 rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 shadow-md mb-8 space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-darkbg-100">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Location & Map Privacy Settings
              </h2>
              <p className="text-xs text-slate-500">
                Control your profile location, locality precision, and People Map discovery
              </p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300">
            {enableMapDiscovery ? 'Discovery Enabled' : 'Ghost Mode'}
          </span>
        </div>

        {/* Discovery Toggle Switch */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-darkbg-100 border border-slate-100 dark:border-darkbg-200 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-900 dark:text-white block">
              Enable People Map Discovery
            </span>
            <span className="text-[11px] text-slate-500">
              When enabled, your profile marker appears in {city} for nearby verified members.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setEnableMapDiscovery(!enableMapDiscovery)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              enableMapDiscovery
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {enableMapDiscovery ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            <span>{enableMapDiscovery ? 'Enabled' : 'Disabled'}</span>
          </button>
        </div>

        {/* Quick Presets (Gurugram, Delhi, Bengaluru, Mumbai, Pune) */}
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
            Popular Profile Location Presets
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {[
              { country: 'India', state: 'Haryana', city: 'Gurugram', area: 'DLF Phase 3', lat: 28.4950, lng: 77.0890 },
              { country: 'India', state: 'Haryana', city: 'Gurugram', area: 'DLF Cyber Hub', lat: 28.4952, lng: 77.0886 },
              { country: 'India', state: 'Delhi', city: 'Delhi', area: 'Connaught Place', lat: 28.6315, lng: 77.2167 },
              { country: 'India', state: 'Karnataka', city: 'Bengaluru', area: 'Indiranagar', lat: 12.9784, lng: 77.6408 },
            ].map((preset) => {
              const isSelected = city === preset.city && localityArea === preset.area;
              return (
                <button
                  key={preset.area}
                  type="button"
                  onClick={() => handleSelectPresetLocation(preset)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 font-bold'
                      : 'border-slate-200 dark:border-darkbg-100 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <span className="block truncate">{preset.area}</span>
                  <span className="text-[10px] text-slate-400 block">{preset.city}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Location Form Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Country
            </label>
            <input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white text-xs"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              State
            </label>
            <input
              type="text"
              value={state}
              onChange={(e) => setState(e.target.value)}
              placeholder="e.g. Haryana, Delhi, Karnataka"
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white text-xs"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              City
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Gurugram, Delhi, Bengaluru"
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white text-xs"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Area / Locality
            </label>
            <input
              type="text"
              value={localityArea}
              onChange={(e) => setLocalityArea(e.target.value)}
              placeholder="e.g. DLF Phase 3, Cyber Hub"
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white text-xs"
            />
          </div>
        </div>

        {/* Display Precision Radio */}
        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-darkbg-100 text-xs">
          <span className="font-bold text-slate-700 dark:text-slate-300 block">
            Public Profile Location Display:
          </span>
          <div className="flex flex-col sm:flex-row gap-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="precision"
                checked={showLocality}
                onChange={() => setShowLocality(true)}
                className="accent-rose-600"
              />
              <span className="text-slate-700 dark:text-slate-300">
                Show Approximate Locality (e.g. <strong>{localityArea || 'DLF Phase 3'}, {city}</strong>)
              </span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="precision"
                checked={!showLocality}
                onChange={() => setShowLocality(false)}
                className="accent-rose-600"
              />
              <span className="text-slate-700 dark:text-slate-300">
                Show City Only (e.g. <strong>{city}</strong>)
              </span>
            </label>
          </div>
          <p className="text-[11px] text-slate-400">
            Note: Your declared profile location and device GPS are kept strictly separate. Exact home addresses are never exposed.
          </p>
        </div>
      </div>

      {/* Feature 1: 15-Second Voice Bio Studio */}
      <div className="p-6 rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 shadow-md mb-8 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-darkbg-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-purple-600 to-rose-600 text-white shadow-md">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>15-Second Voice Bio Studio</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-600 dark:text-rose-300 font-bold uppercase">
                  3.5x Matches
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                Let your voice express your warmth and personality before the first date
              </p>
            </div>
          </div>

          {hasVoiceBio && (
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
              <Check className="w-3.5 h-3.5" />
              <span>Voice Intro Active</span>
            </span>
          )}
        </div>

        {/* Prompt Selection */}
        <div className="space-y-1.5 text-xs">
          <label className="font-bold text-slate-700 dark:text-slate-300">
            Select Your Voice Intro Topic
          </label>
          <div className="flex flex-wrap gap-2">
            {[
              'My Sunday morning ritual in Gurugram ☕',
              'What genuinely makes me laugh out loud 😂',
              'My idea of a perfect low-key first date 🌆',
              'The playlist I never get tired of 🎶',
            ].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setVoiceBioPrompt(p)}
                className={`px-3 py-1.5 rounded-xl border font-semibold text-xs transition-all ${
                  voiceBioPrompt === p
                    ? 'bg-rose-50 border-rose-500 text-rose-700 dark:bg-rose-950/30 dark:text-rose-300'
                    : 'bg-slate-50 dark:bg-darkbg-100 border-slate-200 dark:border-darkbg-300 text-slate-600 dark:text-slate-300'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Recording Visualizer or Active Player */}
        {isRecordingVoice ? (
          <div className="p-5 rounded-2xl bg-gradient-to-r from-rose-900/40 to-purple-950/40 border border-rose-500/40 text-center space-y-3">
            <div className="flex items-center justify-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
              <span className="text-xs font-bold text-rose-300 uppercase tracking-wider">
                Recording Voice Intro ({15 - voiceRecordSec}s remaining)
              </span>
            </div>
            {/* Animated Equalizer Waveform during record */}
            <div className="flex items-center justify-center gap-1 h-12 w-full max-w-xs mx-auto">
              {[40, 75, 95, 60, 85, 100, 70, 90, 50, 80, 65, 45, 90, 60, 30].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${Math.max(25, (h + (voiceRecordSec * 19)) % 100)}%` }}
                  className="w-1.5 rounded-full bg-rose-400 animate-pulse transition-all"
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleStopVoiceRecording}
              className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg transition-transform hover:scale-105"
            >
              Done Recording
            </button>
          </div>
        ) : hasVoiceBio ? (
          <div className="space-y-3">
            <VoiceBioPlayer
              audioUrl="https://actions.google.com/sounds/v1/human_voices/applause_and_cheering.ogg"
              durationSec={15}
              prompt={voiceBioPrompt}
              waveform={[25, 45, 80, 65, 90, 70, 50, 85, 95, 60, 40, 75, 55, 30, 20]}
              variant="card"
            />
            <button
              type="button"
              onClick={handleStartVoiceRecording}
              className="flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 dark:text-rose-400"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Re-record 15-Second Intro</span>
            </button>
          </div>
        ) : (
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-darkbg-100 border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-3">
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              You haven't recorded a Voice Bio yet. Speak for 15 seconds to stand out immediately on dating and relationship cards!
            </p>
            <button
              type="button"
              onClick={handleStartVoiceRecording}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-rose-600 text-white font-bold text-xs shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 mx-auto"
            >
              <Mic className="w-4 h-4" />
              <span>Start 15s Recording</span>
            </button>
          </div>
        )}
      </div>

      {/* Mode Visibility Control Strip */}
      <div className="p-5 rounded-3xl bg-slate-50 dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 shadow-xs mb-8">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
          Relationship Mode Visibility Controls
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {[
            { id: 'dating' as RelationshipMode, label: 'Dating Mode', key: 'hideFromDating' },
            { id: 'serious' as RelationshipMode, label: 'Serious Relationship', key: 'hideFromSerious' },
            { id: 'matrimony' as RelationshipMode, label: 'Matrimonial Mode', key: 'hideFromMatrimony' },
          ].map((item) => {
            const isHidden = (currentUser.relationshipModes as any)?.[item.key];
            return (
              <div
                key={item.id}
                className="p-3 rounded-2xl bg-white dark:bg-darkbg-100 border border-slate-100 dark:border-darkbg-200 flex items-center justify-between"
              >
                <div>
                  <span className="font-bold text-slate-900 dark:text-white block">
                    {item.label}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {isHidden ? 'Profile Hidden' : 'Profile Visible'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleModeVisibility(item.id, Boolean(isHidden))}
                  className={`p-2 rounded-xl transition-colors ${
                    isHidden
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-emerald-100 text-emerald-700'
                  }`}
                  title={isHidden ? 'Click to show' : 'Click to hide'}
                >
                  {isHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Edit Form */}
      <form onSubmit={handleSave} className="space-y-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Basic Profile Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Occupation
              </label>
              <input
                type="text"
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Education
              </label>
              <input
                type="text"
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1 text-xs">
              General Introduction (Visible across all modes)
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Diet
              </label>
              <select
                value={diet}
                onChange={(e) => setDiet(e.target.value)}
                className="w-full p-2 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white"
              >
                <option value="Vegetarian">Vegetarian</option>
                <option value="Eggetarian">Eggetarian</option>
                <option value="Non-Vegetarian">Non-Vegetarian</option>
                <option value="Jain">Jain</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Smoking
              </label>
              <select
                value={smoking}
                onChange={(e) => setSmoking(e.target.value)}
                className="w-full p-2 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white"
              >
                <option value="Never">Never</option>
                <option value="Socially">Socially</option>
                <option value="Regularly">Regularly</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Drinking
              </label>
              <select
                value={drinking}
                onChange={(e) => setDrinking(e.target.value)}
                className="w-full p-2 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white"
              >
                <option value="Never">Never</option>
                <option value="Socially">Socially</option>
                <option value="Regularly">Regularly</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mode Specific Custom Bios */}
        <div className="p-6 rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-darkbg-100 pb-3">
            <button
              type="button"
              onClick={() => setActiveTab('dating')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'dating'
                  ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40'
                  : 'text-slate-400'
              }`}
            >
              Dating Specific Bio
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('serious')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'serious'
                  ? 'bg-purple-50 text-purple-700 dark:bg-purple-950/40'
                  : 'text-slate-400'
              }`}
            >
              Serious Goals
            </button>
          </div>

          {activeTab === 'dating' && (
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1 text-xs">
                Casual / Dating Introduction
              </label>
              <textarea
                rows={3}
                value={datingBio}
                onChange={(e) => setDatingBio(e.target.value)}
                placeholder="What excites you on weekends? Favorite date spot in Gurugram or Delhi?"
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white"
              />
            </div>
          )}

          {activeTab === 'serious' && (
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1 text-xs">
                Long-Term Relationship Intentions (1 per line)
              </label>
              <textarea
                rows={3}
                value={seriousGoals}
                onChange={(e) => setSeriousGoals(e.target.value)}
                placeholder="e.g. Building an emotionally secure life partnership"
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white"
              />
            </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-burgundy-800 text-white font-bold text-xs shadow-lg hover:scale-[1.01] transition-transform flex items-center justify-center gap-2"
        >
          <Check className="w-4 h-4" />
          <span>Save Profile & Location Settings</span>
        </button>
      </form>
    </div>
  );
};
