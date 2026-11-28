// ====================================================================
// MILANLY V4.0 — PROFILE CREATION & EDITORIAL STUDIO (Page 6)
// Complete 5-step profile builder with live preview & mode visibility
// ====================================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Camera, 
  Mic, 
  Sparkles, 
  Heart, 
  Briefcase, 
  GraduationCap, 
  MapPin, 
  Eye, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  Shield,
  Lock,
  Plus,
  Trash2
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { AiBioAssistantModal } from '../../components/modals/AiBioAssistantModal';

export const ProfileCreationPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, updateCurrentUser } = useAppStore();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isAiBioModalOpen, setIsAiBioModalOpen] = useState(false);

  // Form State initialized from currentUser
  const [formData, setFormData] = useState({
    displayName: currentUser.displayName || '',
    dob: currentUser.dob || '1998-05-14',
    gender: currentUser.gender || 'male',
    bio: currentUser.bio || '',
    occupation: currentUser.occupation || '',
    education: currentUser.education || '',
    annualIncome: currentUser.annualIncome || '₹25 - ₹35 Lakhs',
    heightCm: currentUser.heightCm || 178,
    city: currentUser.city || 'Gurugram',
    state: currentUser.state || 'Haryana',
    localityArea: currentUser.localityArea || 'DLF Phase 3',
    diet: currentUser.diet || 'Vegetarian',
    smoking: currentUser.smoking || 'Never',
    drinking: currentUser.drinking || 'Socially',
    religion: currentUser.religion || 'Hindu',
    motherTongue: currentUser.motherTongue || 'Hindi',
    zodiacSign: currentUser.zodiacSign || 'Taurus',
    musicAnthem: currentUser.musicAnthem?.song || 'Starboy - The Weeknd',
    lifestyleDNA: currentUser.lifestyleDNA || ['Specialty Coffee', 'Minimalist Architecture', 'Weekend Cycling'],
    voiceBioPrompt: currentUser.voiceBioPrompt || 'My Sunday morning ritual in Gurugram ☕',
    // Photos
    photos: currentUser.photos && currentUser.photos.length > 0 ? currentUser.photos : [
      { id: 'p1', url: currentUser.avatarUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80', isPrimary: true, order: 0, isPrivateVault: false }
    ],
    // Modes
    modeDating: currentUser.relationshipModes?.dating ?? true,
    modeMatrimony: currentUser.relationshipModes?.matrimony ?? true,
    modeFriendship: currentUser.relationshipModes?.friendship ?? true,
  });

  const handleSave = () => {
    updateCurrentUser({
      displayName: formData.displayName,
      dob: formData.dob,
      gender: formData.gender as any,
      bio: formData.bio,
      occupation: formData.occupation,
      education: formData.education,
      annualIncome: formData.annualIncome,
      heightCm: formData.heightCm,
      city: formData.city,
      state: formData.state,
      localityArea: formData.localityArea,
      diet: formData.diet,
      smoking: formData.smoking,
      drinking: formData.drinking,
      religion: formData.religion,
      motherTongue: formData.motherTongue,
      zodiacSign: formData.zodiacSign,
      photos: formData.photos,
      relationshipModes: {
        ...currentUser.relationshipModes,
        dating: formData.modeDating,
        matrimony: formData.modeMatrimony,
        friendship: formData.modeFriendship,
        currentActive: currentUser.relationshipModes?.currentActive || 'matrimony',
      }
    });

    navigate('/profile');
  };

  const handleAddSamplePhoto = () => {
    const sampleUrls = [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80'
    ];
    const nextUrl = sampleUrls[formData.photos.length % sampleUrls.length];
    setFormData({
      ...formData,
      photos: [
        ...formData.photos,
        { id: `photo_${Date.now()}`, url: nextUrl, isPrimary: false, order: formData.photos.length, isPrivateVault: false }
      ]
    });
  };

  const toggleVaultPhoto = (id: string) => {
    setFormData({
      ...formData,
      photos: formData.photos.map((p) => p.id === id ? { ...p, isPrivateVault: !p.isPrivateVault } : p)
    });
  };

  const removePhoto = (id: string) => {
    if (formData.photos.length <= 1) return;
    setFormData({
      ...formData,
      photos: formData.photos.filter((p) => p.id !== id)
    });
  };

  return (
    <div className="min-h-screen milanly-bg py-8 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-4xl mx-auto">
        
        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#d81783] mb-1">
              <Sparkles className="w-4 h-4" /> Editorial Studio
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white">Create & Perfect Your Profile</h1>
            <p className="text-sm text-slate-300">Complete all steps for maximum 100% profile strength & verified genuine status.</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPreviewOpen(!isPreviewOpen)}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold flex items-center gap-2 transition-all"
            >
              <Eye className="w-4 h-4 text-[#d81783]" />
              {isPreviewOpen ? 'Hide Preview' : 'Preview Profile'}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#d81783] to-[#ad1457] hover:scale-105 text-xs font-bold shadow-[0_0_15px_rgba(216,23,131,0.5)] transition-all"
            >
              Save Profile
            </button>
          </div>
        </div>

        {/* Step Progress Tracker */}
        <div className="grid grid-cols-5 gap-2 mb-8">
          {[
            { num: 1, label: 'Basics' },
            { num: 2, label: 'Experiences' },
            { num: 3, label: 'Photos & Vault' },
            { num: 4, label: 'Voice Bio' },
            { num: 5, label: 'Cultural DNA' },
          ].map((s) => (
            <button
              key={s.num}
              onClick={() => setStep(s.num as any)}
              className={`p-3 rounded-2xl border text-left transition-all ${
                step === s.num
                  ? 'bg-[#d81783]/20 border-[#d81783] shadow-[0_0_15px_rgba(216,23,131,0.3)]'
                  : step > s.num
                  ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                  : 'bg-black/30 border-white/10 text-slate-400'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold">Step {s.num}</span>
                {step > s.num && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
              </div>
              <p className="text-xs font-semibold text-white truncate">{s.label}</p>
            </button>
          ))}
        </div>

        {/* Live Preview Modal Overlay */}
        {isPreviewOpen && (
          <div className="mb-8 p-6 rounded-3xl bg-[#26113d]/95 border-2 border-[#d81783]/60 shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-[#d81783]" /> Public Card Preview (How others see you)
              </span>
              <button onClick={() => setIsPreviewOpen(false)} className="text-xs text-rose-300 hover:underline">
                Close Preview
              </button>
            </div>
            
            <div className="max-w-md mx-auto rounded-3xl overflow-hidden bg-black/60 border border-white/20 shadow-2xl">
              <div className="relative h-72">
                <img
                  src={formData.photos[0]?.url || currentUser.avatarUrl}
                  alt={formData.displayName}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-2xl font-black text-white">{formData.displayName || 'Your Name'}, 28</h3>
                    <span className="px-2 py-0.5 rounded-full bg-blue-500/30 border border-blue-400 text-blue-300 text-[10px] font-bold">
                      ✓ ID Verified
                    </span>
                  </div>
                  <p className="text-xs text-slate-200 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-[#d81783]" /> {formData.occupation || 'Profession'} • <MapPin className="w-3.5 h-3.5 text-[#d81783]" /> {formData.city}
                  </p>
                </div>
              </div>
              <div className="p-4 space-y-3 text-xs">
                <p className="text-slate-300 line-clamp-2">{formData.bio || 'Add your bio to inspire genuine connections...'}</p>
                <div className="flex flex-wrap gap-1.5">
                  {formData.lifestyleDNA.map((tag, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-full bg-white/10 text-slate-200 text-[11px]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Basics */}
        {step === 1 && (
          <div className="p-8 rounded-3xl bg-[#26113d]/80 backdrop-blur-2xl border border-white/10 shadow-2xl space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <User className="w-5 h-5 text-[#d81783]" /> Basic Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Display Name</label>
                <input
                  type="text"
                  value={formData.displayName}
                  onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-white/20 text-white text-sm focus:outline-none focus:border-[#d81783]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Date of Birth</label>
                <input
                  type="date"
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-white/20 text-white text-sm focus:outline-none focus:border-[#d81783]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Profession / Occupation</label>
                <input
                  type="text"
                  value={formData.occupation}
                  onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                  placeholder="e.g. Lead Product Designer"
                  className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-white/20 text-white text-sm focus:outline-none focus:border-[#d81783]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Education Degree</label>
                <input
                  type="text"
                  value={formData.education}
                  onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                  placeholder="e.g. B.Des, National Institute of Design"
                  className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-white/20 text-white text-sm focus:outline-none focus:border-[#d81783]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">City & Locality</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="e.g. Gurugram"
                  className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-white/20 text-white text-sm focus:outline-none focus:border-[#d81783]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Annual Income (Optional)</label>
                <input
                  type="text"
                  value={formData.annualIncome}
                  onChange={(e) => setFormData({ ...formData, annualIncome: e.target.value })}
                  placeholder="e.g. ₹25 - ₹35 Lakhs"
                  className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-white/20 text-white text-sm focus:outline-none focus:border-[#d81783]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-300">About Me Bio</label>
                <button
                  type="button"
                  onClick={() => setIsAiBioModalOpen(true)}
                  className="px-2.5 py-1 rounded-xl bg-gradient-to-r from-[#d81783]/20 to-violet-600/20 hover:from-[#d81783] hover:to-violet-600 border border-[#d81783]/40 text-[#ff6699] hover:text-white text-[11px] font-bold transition-all flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" /> AI Bio Assistant
                </button>
              </div>
              <textarea
                rows={4}
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder="Share your values, passions, and what brings you joy in life..."
                className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-white/20 text-white text-sm focus:outline-none focus:border-[#d81783]"
              />
            </div>
          </div>
        )}

        {/* Step 2: Experiences */}
        {step === 2 && (
          <div className="p-8 rounded-3xl bg-[#26113d]/80 backdrop-blur-2xl border border-white/10 shadow-2xl space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#d81783]" /> Choose Where You Are Active
            </h2>
            <p className="text-xs text-slate-300">
              MILANLY allows you to be active across serious matrimony, romantic dating, and friendship. You control visibility completely.
            </p>

            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 rounded-2xl bg-black/40 border border-white/10 cursor-pointer hover:border-[#d81783]/50 transition-all">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💍</span>
                  <div>
                    <h4 className="font-bold text-white text-sm">Matrimony Mode</h4>
                    <p className="text-xs text-slate-400">Lifelong partner discovery with family collaboration & values alignment.</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={formData.modeMatrimony}
                  onChange={(e) => setFormData({ ...formData, modeMatrimony: e.target.checked })}
                  className="w-5 h-5 accent-[#d81783]"
                />
              </label>

              <label className="flex items-center justify-between p-4 rounded-2xl bg-black/40 border border-white/10 cursor-pointer hover:border-[#d81783]/50 transition-all">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💖</span>
                  <div>
                    <h4 className="font-bold text-white text-sm">Dating Mode</h4>
                    <p className="text-xs text-slate-400">Casual and romantic dating based on shared passions, music, and vibes.</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={formData.modeDating}
                  onChange={(e) => setFormData({ ...formData, modeDating: e.target.checked })}
                  className="w-5 h-5 accent-[#d81783]"
                />
              </label>

              <label className="flex items-center justify-between p-4 rounded-2xl bg-black/40 border border-white/10 cursor-pointer hover:border-[#d81783]/50 transition-all">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">☕</span>
                  <div>
                    <h4 className="font-bold text-white text-sm">Friendship Mode</h4>
                    <p className="text-xs text-slate-400">Platonic discovery for coffee, gym buddies, travel, and local communities.</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={formData.modeFriendship}
                  onChange={(e) => setFormData({ ...formData, modeFriendship: e.target.checked })}
                  className="w-5 h-5 accent-[#d81783]"
                />
              </label>
            </div>
          </div>
        )}

        {/* Step 3: Photos & Vault */}
        {step === 3 && (
          <div className="p-8 rounded-3xl bg-[#26113d]/80 backdrop-blur-2xl border border-white/10 shadow-2xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Camera className="w-5 h-5 text-[#d81783]" /> Profile Photos & Private Vault
                </h2>
                <p className="text-xs text-slate-300">Add up to 6 high-resolution photos. Mark sensitive photos as "Vault Locked" to keep them blurred until you accept a connection.</p>
              </div>
              <button
                type="button"
                onClick={handleAddSamplePhoto}
                className="px-4 py-2 rounded-xl bg-[#d81783]/20 border border-[#d81783] text-[#d81783] hover:bg-[#d81783] hover:text-white text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add Photo
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {formData.photos.map((photo, idx) => (
                <div key={photo.id} className="relative rounded-2xl overflow-hidden bg-black/50 border border-white/20 group">
                  <img src={photo.url} alt={`Upload ${idx + 1}`} className="w-full h-52 object-cover" />
                  
                  {photo.isPrivateVault && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center text-white">
                      <Lock className="w-6 h-6 text-[#d81783] mb-1" />
                      <span className="text-[11px] font-bold">Vault Locked</span>
                    </div>
                  )}

                  <div className="absolute top-2 left-2 flex items-center gap-1.5">
                    {idx === 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-[#d81783] text-white text-[10px] font-bold">
                        Primary
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between bg-black/80 backdrop-blur-md p-1.5 rounded-xl text-xs">
                    <button
                      type="button"
                      onClick={() => toggleVaultPhoto(photo.id)}
                      className="px-2 py-1 rounded-lg hover:bg-white/10 text-[11px] flex items-center gap-1 text-slate-300"
                    >
                      <Lock className="w-3 h-3 text-[#d81783]" />
                      {photo.isPrivateVault ? 'Unlock' : 'Lock Vault'}
                    </button>
                    {formData.photos.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removePhoto(photo.id)}
                        className="p-1 rounded-lg hover:bg-rose-500/20 text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Voice Bio */}
        {step === 4 && (
          <div className="p-8 rounded-3xl bg-[#26113d]/80 backdrop-blur-2xl border border-white/10 shadow-2xl space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Mic className="w-5 h-5 text-[#d81783]" /> 15-Second Voice Introduction
            </h2>
            <p className="text-xs text-slate-300">
              Profiles with a voice introduction receive 3.8x more accepted connection requests. Let matches hear the genuine warmth in your voice.
            </p>

            <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Choose an Audio Prompt</label>
                <select
                  value={formData.voiceBioPrompt}
                  onChange={(e) => setFormData({ ...formData, voiceBioPrompt: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-black/70 border border-white/20 text-white text-sm focus:outline-none focus:border-[#d81783]"
                >
                  <option value="My Sunday morning ritual in Gurugram ☕">My Sunday morning ritual in Gurugram ☕</option>
                  <option value="What makes me laugh out loud without fail 🎬">What makes me laugh out loud without fail 🎬</option>
                  <option value="My absolute favorite travel memory ✈️">My absolute favorite travel memory ✈️</option>
                  <option value="A core value I never compromise on ✨">A core value I never compromise on ✨</option>
                </select>
              </div>

              {/* Simulated Recording Waveform */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#d81783] flex items-center justify-center text-white shadow-[0_0_15px_rgba(216,23,131,0.6)]">
                    <Mic className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-xs">{formData.voiceBioPrompt}</h5>
                    <p className="text-[11px] text-slate-400">15 Seconds • Recorded & Ready</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-emerald-400 font-bold">0:15 / 0:15</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Cultural DNA */}
        {step === 5 && (
          <div className="p-8 rounded-3xl bg-[#26113d]/80 backdrop-blur-2xl border border-white/10 shadow-2xl space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#d81783]" /> Lifestyle DNA & Cultural Values
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Dietary Preference</label>
                <select
                  value={formData.diet}
                  onChange={(e) => setFormData({ ...formData, diet: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-black/60 border border-white/20 text-white text-sm"
                >
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Eggetarian">Eggetarian</option>
                  <option value="Non-Vegetarian">Non-Vegetarian</option>
                  <option value="Vegan">Vegan</option>
                  <option value="Jain">Jain</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Astrological Zodiac Sign</label>
                <select
                  value={formData.zodiacSign}
                  onChange={(e) => setFormData({ ...formData, zodiacSign: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-black/60 border border-white/20 text-white text-sm"
                >
                  <option value="Aries">Aries ♈</option>
                  <option value="Taurus">Taurus ♉</option>
                  <option value="Gemini">Gemini ♊</option>
                  <option value="Cancer">Cancer ♋</option>
                  <option value="Leo">Leo ♌</option>
                  <option value="Virgo">Virgo ♍</option>
                  <option value="Libra">Libra ♎</option>
                  <option value="Scorpio">Scorpio ♏</option>
                  <option value="Sagittarius">Sagittarius ♐</option>
                  <option value="Capricorn">Capricorn ♑</option>
                  <option value="Aquarius">Aquarius ♒</option>
                  <option value="Pisces">Pisces ♓</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Mother Tongue</label>
                <input
                  type="text"
                  value={formData.motherTongue}
                  onChange={(e) => setFormData({ ...formData, motherTongue: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-black/60 border border-white/20 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Favorite Music Anthem</label>
                <input
                  type="text"
                  value={formData.musicAnthem}
                  onChange={(e) => setFormData({ ...formData, musicAnthem: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-black/60 border border-white/20 text-white text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step Navigation Bottom Bar */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s - 1) as any)}
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> Previous Step
            </button>
          ) : <div />}

          {step < 5 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s + 1) as any)}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#d81783] to-[#ad1457] hover:scale-105 text-xs font-bold shadow-[0_0_15px_rgba(216,23,131,0.5)] flex items-center gap-2"
            >
              Next Step <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSave}
              className="px-8 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:scale-105 text-xs font-bold shadow-[0_0_15px_rgba(16,185,129,0.5)] flex items-center gap-2"
            >
              Complete & Launch Profile ✨
            </button>
          )}
        </div>

        {/* AI Bio Assistant Modal */}
        <AiBioAssistantModal
          isOpen={isAiBioModalOpen}
          onClose={() => setIsAiBioModalOpen(false)}
          onApplyBio={(newBio) => setFormData({ ...formData, bio: newBio })}
        />

      </div>
    </div>
  );
};
