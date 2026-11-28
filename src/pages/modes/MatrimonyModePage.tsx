// ====================================================================
// MILAN PLATFORM — MODE C: MATRIMONIAL PLATFORM
// Shaadi.com-style detailed matrimonial profiles, family introduction,
// education, career & income, horoscope/manglik status, express interest,
// family-assisted badges, and downloadable biodata summary.
// ====================================================================

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { Profile } from '../../types';
import { ProfileDetailsModal } from '../../components/discovery/ProfileDetailsModal';
import { 
  HeartHandshake, 
  ShieldCheck, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Users, 
  FileText, 
  Send, 
  Search, 
  SlidersHorizontal,
  CheckCircle,
  Crown
} from 'lucide-react';

export const MatrimonyModePage: React.FC = () => {
  const { discoveryProfiles, currentUser, createMutualMatch, addNotification } = useAppStore();
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [biodataPreviewProfile, setBiodataPreviewProfile] = useState<Profile | null>(null);
  const [searchCity, setSearchCity] = useState('');
  const [filterReligion, setFilterReligion] = useState('All');
  const [sentInterests, setSentInterests] = useState<string[]>([]);

  const matrimonialProfiles = discoveryProfiles.filter(
    (p) => p.userId !== currentUser.userId && p.relationshipModes?.matrimony
  );

  const filtered = matrimonialProfiles.filter((p) => {
    if (searchCity && !p.city.toLowerCase().includes(searchCity.toLowerCase())) return false;
    if (filterReligion !== 'All' && p.religion !== filterReligion) return false;
    return true;
  });

  const handleExpressInterest = (profile: Profile) => {
    setSentInterests([...sentInterests, profile.id]);
    createMutualMatch(profile, 'matrimony');
    addNotification({
      title: 'Matrimonial Interest Sent',
      body: `You expressed formal matrimonial interest in ${profile.displayName}.`,
      type: 'match',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Matrimonial Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-burgundy-950 via-burgundy-900 to-amber-950 text-white mb-8 border border-gold-600/30 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 text-xs font-bold uppercase tracking-wider mb-2">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Trusted Matrimonial Sanctuary</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-black tracking-tight">
              Verified Life Partner Discovery
            </h1>
            <p className="text-xs text-amber-100/80 mt-1 max-w-xl leading-relaxed">
              Find partners with verified educational credentials, professional transparency, and family background. Optional family-assisted profile co-management.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/family"
              className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-xs font-black shadow-md flex items-center gap-1.5 transition-transform hover:scale-102"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Family Connect Sanctuary →</span>
            </Link>
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center">
              <span className="block text-xl font-black text-amber-300">100%</span>
              <span className="text-[10px] uppercase font-bold text-slate-300">ID Verified Options</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-darkbg-200 p-4 rounded-2xl border border-slate-200 dark:border-darkbg-100 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by city (e.g. Bengaluru, Mumbai, Pune)..."
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            className="w-full text-xs bg-transparent border-none focus:outline-hidden text-slate-800 dark:text-slate-200"
          />
        </div>

        <div className="flex items-center gap-3">
          <select
            value={filterReligion}
            onChange={(e) => setFilterReligion(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-darkbg-100 bg-slate-50 dark:bg-darkbg-100 text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            <option value="All">All Religions</option>
            <option value="Hindu">Hindu</option>
            <option value="Sikh">Sikh</option>
            <option value="Jain">Jain</option>
            <option value="Christian">Christian</option>
            <option value="Muslim">Muslim</option>
          </select>
        </div>
      </div>

      {/* Matrimonial Profile Cards */}
      <div className="space-y-6">
        {filtered.map((profile) => {
          const hasSent = sentInterests.includes(profile.id);

          return (
            <div
              key={profile.id}
              className="p-6 rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 shadow-md hover:shadow-xl transition-all flex flex-col md:flex-row gap-6 items-start justify-between"
            >
              {/* Left: Photos & Verification */}
              <div className="flex items-center sm:items-start gap-4 shrink-0">
                <div className="relative w-28 h-36 sm:w-36 sm:h-44 rounded-2xl overflow-hidden bg-slate-800 shadow-md">
                  <img
                    src={profile.photos[0]?.url || profile.avatarUrl}
                    alt={profile.displayName}
                    className="w-full h-full object-cover"
                  />
                  {profile.verifiedBadges?.govtId && (
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-bold bg-blue-600 text-white flex items-center gap-1 shadow-xs">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Verified</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Center: Comprehensive Details */}
              <div className="flex-1 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-serif font-black text-slate-900 dark:text-white">
                      {profile.displayName}, {profile.age} yrs
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{profile.city}, {profile.state || profile.country}</span>
                    </p>
                  </div>

                  {profile.matrimonialDetails?.familyAssisted && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-amber-600" />
                      <span>{profile.matrimonialDetails.familyManagerRole || 'Family-Assisted'}</span>
                    </span>
                  )}
                </div>

                {/* 4-cell Quick Info Matrix */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-darkbg-100 border border-slate-100 dark:border-darkbg-200">
                    <span className="text-[10px] text-slate-400 block">Education</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 truncate block">
                      {profile.education}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-darkbg-100 border border-slate-100 dark:border-darkbg-200">
                    <span className="text-[10px] text-slate-400 block">Profession</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 truncate block">
                      {profile.occupation}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-darkbg-100 border border-slate-100 dark:border-darkbg-200">
                    <span className="text-[10px] text-slate-400 block">Annual Income</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400 block">
                      {profile.annualIncome || 'Disclosed to matches'}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-darkbg-100 border border-slate-100 dark:border-darkbg-200">
                    <span className="text-[10px] text-slate-400 block">Community / Religion</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 truncate block">
                      {profile.religion} ({profile.motherTongue})
                    </span>
                  </div>
                </div>

                {/* Family Summary Line */}
                {profile.matrimonialDetails && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-amber-50/40 dark:bg-amber-950/20 p-2.5 rounded-xl border border-amber-100 dark:border-amber-900/30">
                    <strong>Family Background:</strong> {profile.matrimonialDetails.familyType} family ({profile.matrimonialDetails.familyValues} values). Father is {profile.matrimonialDetails.fatherOccupation}; Mother is {profile.matrimonialDetails.motherOccupation}. {profile.matrimonialDetails.siblings ? `Siblings: ${profile.matrimonialDetails.siblings}.` : ''}
                  </p>
                )}
              </div>

              {/* Right: Actions */}
              <div className="flex md:flex-col items-center justify-end gap-2.5 w-full md:w-48 shrink-0">
                <button
                  onClick={() => setBiodataPreviewProfile(profile)}
                  className="flex-1 md:w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-darkbg-100 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-50 dark:hover:bg-darkbg-100 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>View Biodata</span>
                </button>

                <button
                  onClick={() => setSelectedProfile(profile)}
                  className="flex-1 md:w-full py-2.5 px-3 rounded-xl border border-burgundy-200 text-burgundy-700 dark:text-rose-400 text-xs font-bold hover:bg-burgundy-50 dark:hover:bg-burgundy-950/20 transition-colors"
                >
                  Full Profile
                </button>

                <button
                  onClick={() => handleExpressInterest(profile)}
                  disabled={hasSent}
                  className={`flex-1 md:w-full py-2.5 px-3 rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5 ${
                    hasSent
                      ? 'bg-emerald-600 text-white cursor-default'
                      : 'bg-gradient-to-r from-burgundy-800 to-rose-700 text-white hover:scale-[1.02] active:scale-[0.98]'
                  }`}
                >
                  {hasSent ? (
                    <>
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Interest Sent</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Express Interest</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Biodata Preview Modal */}
      {biodataPreviewProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl bg-white dark:bg-darkbg-200 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-darkbg-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-darkbg-100 mb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-gold-600" />
                <h3 className="text-base font-serif font-black text-slate-900 dark:text-white">
                  Matrimonial Biodata Summary
                </h3>
              </div>
              <button
                onClick={() => setBiodataPreviewProfile(null)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-burgundy-50/50 dark:bg-burgundy-950/20 border border-burgundy-100">
                <img
                  src={biodataPreviewProfile.avatarUrl}
                  alt={biodataPreviewProfile.displayName}
                  className="w-16 h-16 rounded-full object-cover border-2 border-gold-500 shadow-sm"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {biodataPreviewProfile.displayName}
                  </h4>
                  <p className="text-slate-500">
                    {biodataPreviewProfile.age} yrs • {biodataPreviewProfile.city}
                  </p>
                  <span className="text-[10px] text-emerald-600 font-bold">
                    ✓ Verified Credentials on MILAN
                  </span>
                </div>
              </div>

              <div>
                <h5 className="font-bold uppercase tracking-wider text-slate-400 mb-1">
                  1. Education & Professional Background
                </h5>
                <p className="text-slate-700 dark:text-slate-300">
                  {biodataPreviewProfile.occupation} ({biodataPreviewProfile.education}). Annual Compensation: {biodataPreviewProfile.annualIncome || 'Disclosed to mutual matches'}.
                </p>
              </div>

              {biodataPreviewProfile.matrimonialDetails && (
                <div>
                  <h5 className="font-bold uppercase tracking-wider text-slate-400 mb-1">
                    2. Family Background
                  </h5>
                  <p className="text-slate-700 dark:text-slate-300">
                    {biodataPreviewProfile.matrimonialDetails.familyType} family from {biodataPreviewProfile.city}. Father: {biodataPreviewProfile.matrimonialDetails.fatherOccupation}. Mother: {biodataPreviewProfile.matrimonialDetails.motherOccupation}. Siblings: {biodataPreviewProfile.matrimonialDetails.siblings || 'None'}.
                  </p>
                </div>
              )}

              <div>
                <h5 className="font-bold uppercase tracking-wider text-slate-400 mb-1">
                  3. Partner Expectations & Timeline
                </h5>
                <p className="text-slate-700 dark:text-slate-300">
                  Seeking an educated, warm, and ambitious life partner. Looking to settle down within 12-18 months.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-darkbg-100 flex gap-3">
              <button
                onClick={() => setBiodataPreviewProfile(null)}
                className="flex-1 py-3 rounded-xl border border-slate-200 dark:border-darkbg-100 font-bold text-xs text-slate-600 dark:text-slate-300"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleExpressInterest(biodataPreviewProfile);
                  setBiodataPreviewProfile(null);
                }}
                className="flex-1 py-3 rounded-xl bg-burgundy-800 text-white font-bold text-xs shadow-md hover:bg-burgundy-700"
              >
                Express Interest Directly
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Profile Details Modal */}
      <ProfileDetailsModal
        profile={selectedProfile}
        onClose={() => setSelectedProfile(null)}
        onLike={() => selectedProfile && handleExpressInterest(selectedProfile)}
        onPass={() => setSelectedProfile(null)}
        onSuperLike={() => selectedProfile && handleExpressInterest(selectedProfile)}
      />
    </div>
  );
};
