// ====================================================================
// MILAN PLATFORM — 6-STEP ONBOARDING WIZARD
// Step 1: Basic Info (18+ Validation) | Step 2: Relationship Goals
// Step 3: Profile & Photos | Step 4: Preferences | Step 5: Personality
// Step 6: Preview & Privacy Confirmation
// ====================================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { RelationshipMode, Gender } from '../../types';
import { 
  ShieldCheck, 
  Flame, 
  Sparkles, 
  HeartHandshake, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Camera, 
  Upload, 
  User, 
  Calendar, 
  MapPin, 
  Briefcase, 
  GraduationCap 
} from 'lucide-react';

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { updateCurrentUser, currentUser, setRelationshipMode } = useAppStore();

  const [step, setStep] = useState(1);
  const [errorMsg, setErrorMsg] = useState('');

  // Step 1 State: Basics
  const [displayName, setDisplayName] = useState('Aarav Sharma');
  const [dob, setDob] = useState('1998-05-14');
  const [gender, setGender] = useState<Gender>('male');
  const [city, setCity] = useState('Bengaluru');

  // Step 2 State: Goals (Multi-select supported!)
  const [selectedModes, setSelectedModes] = useState<RelationshipMode[]>(['dating', 'serious', 'matrimony']);

  // Step 3 State: Profile Details
  const [bio, setBio] = useState('Product Designer who loves minimalism, filter coffee, and weekend cycling.');
  const [occupation, setOccupation] = useState('Lead Product Designer');
  const [education, setEducation] = useState('National Institute of Design (NID)');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Design', 'Coffee', 'Cycling', 'Indie Music', 'Photography'
  ]);

  // Step 4 State: Preferences
  const [minAge, setMinAge] = useState(24);
  const [maxAge, setMaxAge] = useState(32);
  const [maxDistance, setMaxDistance] = useState(40);
  const [diet, setDiet] = useState('Vegetarian');

  // Step 5 State: Personality
  const [valuesAnswer, setValuesAnswer] = useState('Mutual empathy, emotional maturity, and celebrating each other\'s dreams.');
  const [sundayAnswer, setSundayAnswer] = useState('Pour-over coffee, 30km bike ride, and watching an indie film.');

  // Validate 18+ eligibility
  const validateAge = (birthDate: string): boolean => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age >= 18;
  };

  const handleNext = () => {
    setErrorMsg('');

    if (step === 1) {
      if (!displayName.trim()) {
        setErrorMsg('Please enter your display name.');
        return;
      }
      if (!validateAge(dob)) {
        setErrorMsg('You must be at least 18 years of age to register on MILAN.');
        return;
      }
    }

    if (step === 2) {
      if (selectedModes.length === 0) {
        setErrorMsg('Please choose at least one relationship mode.');
        return;
      }
    }

    if (step === 6) {
      // Save full profile and enter app
      updateCurrentUser({
        displayName,
        dob,
        gender,
        city,
        bio,
        occupation,
        education,
        interests: selectedInterests,
        diet,
        relationshipModes: {
          dating: selectedModes.includes('dating'),
          serious: selectedModes.includes('serious'),
          matrimony: selectedModes.includes('matrimony'),
          currentActive: selectedModes[0] || 'dating',
        },
        preferences: {
          minAge,
          maxAge,
          maxDistanceKm: maxDistance,
          preferredGenders: ['female'],
        },
      });

      setRelationshipMode(selectedModes[0] || 'dating');
      navigate('/discover');
      return;
    }

    setStep(step + 1);
  };

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter((i) => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const toggleMode = (mode: RelationshipMode) => {
    if (selectedModes.includes(mode)) {
      if (selectedModes.length === 1) {
        setErrorMsg('Please keep at least one active mode.');
        return;
      }
      setSelectedModes(selectedModes.filter((m) => m !== mode));
    } else {
      setSelectedModes([...selectedModes, mode]);
    }
  };

  const allInterests = [
    'Design', 'Coffee', 'Cycling', 'Indie Music', 'Photography', 'Travel', 
    'Architecture', 'Fitness', 'Cooking', 'Trekking', 'Reading', 'Art', 'Cinema', 'Yoga'
  ];

  return (
    <div className="min-h-screen bg-ivory-50 dark:bg-darkbg-400 py-8 px-4 flex flex-col justify-between">
      <div className="max-w-xl mx-auto w-full bg-white dark:bg-darkbg-200 rounded-3xl shadow-xl p-6 sm:p-8 border border-burgundy-100 dark:border-darkbg-100">
        
        {/* Progress Bar & Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
            <span>STEP {step} OF 6</span>
            <span className="text-burgundy-700 dark:text-rose-400">
              {step === 1 && 'Basic Information'}
              {step === 2 && 'Relationship Goals'}
              {step === 3 && 'Your Profile'}
              {step === 4 && 'Match Preferences'}
              {step === 5 && 'Personality Answers'}
              {step === 6 && 'Profile Preview'}
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-darkbg-100 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-rose-500 to-burgundy-700 transition-all duration-300"
              style={{ width: `${(step / 6) * 100}%` }}
            />
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 mb-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs text-rose-700 dark:text-rose-300">
            {errorMsg}
          </div>
        )}

        {/* STEP 1: Basic Information */}
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <h2 className="text-xl font-serif font-black text-slate-900 dark:text-white">
              Let's Start with the Basics
            </h2>
            <p className="text-xs text-slate-500">
              MILAN strictly requires all members to be 18 years of age or older.
            </p>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white"
                placeholder="Your Name"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Date of Birth (Must be 18+)
              </label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Gender Identity
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'male', label: 'Male' },
                  { id: 'female', label: 'Female' },
                  { id: 'non_binary', label: 'Non-Binary' }
                ].map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGender(g.id as Gender)}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                      gender === g.id
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
                        : 'border-slate-200 dark:border-darkbg-100 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                City / Location
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white"
                placeholder="e.g. Bengaluru, Mumbai, Delhi NCR"
              />
            </div>
          </div>
        )}

        {/* STEP 2: Relationship Goals */}
        {step === 2 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <h2 className="text-xl font-serif font-black text-slate-900 dark:text-white">
              What are you looking for on MILAN?
            </h2>
            <p className="text-xs text-slate-500">
              You can select more than one relationship mode. You can adjust visibility later.
            </p>

            <div className="space-y-3">
              {[
                {
                  id: 'dating' as RelationshipMode,
                  title: 'Dating Mode',
                  desc: 'Discover people, casual or intentional dates, and explore chemistry.',
                  icon: <Flame className="w-5 h-5 text-rose-500" />
                },
                {
                  id: 'serious' as RelationshipMode,
                  title: 'Serious Relationship Mode',
                  desc: 'Find compatible partners for deep, long-term commitment and mutual growth.',
                  icon: <Sparkles className="w-5 h-5 text-purple-500" />
                },
                {
                  id: 'matrimony' as RelationshipMode,
                  title: 'Matrimonial Platform',
                  desc: 'Find a life partner with family background, career, and matrimonial verification.',
                  icon: <HeartHandshake className="w-5 h-5 text-gold-500" />
                }
              ].map((m) => {
                const isSelected = selectedModes.includes(m.id);
                return (
                  <div
                    key={m.id}
                    onClick={() => toggleMode(m.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${
                      isSelected
                        ? 'border-rose-500 bg-rose-50/50 dark:bg-rose-950/20 shadow-xs'
                        : 'border-slate-200 dark:border-darkbg-100 hover:border-slate-300'
                    }`}
                  >
                    <div className="p-2 rounded-xl bg-white dark:bg-darkbg-300 shadow-xs">
                      {m.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {m.title}
                        </span>
                        {isSelected && (
                          <div className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center">
                            <Check className="w-3 h-3 stroke-3" />
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {m.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: Profile & Photos */}
        {step === 3 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <h2 className="text-xl font-serif font-black text-slate-900 dark:text-white">
              Your Professional & Personal Profile
            </h2>

            {/* Profile Photos Preview */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                Profile Photos (Add at least 1)
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                <div className="relative h-32 rounded-2xl overflow-hidden border-2 border-rose-500 shadow-sm">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
                    alt="Main"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-1 left-2 text-[9px] font-bold bg-black/60 text-white px-1.5 py-0.5 rounded">
                    Primary
                  </span>
                </div>
                <div className="h-32 rounded-2xl border-2 border-dashed border-slate-200 dark:border-darkbg-100 flex flex-col items-center justify-center text-slate-400 hover:border-slate-400 cursor-pointer">
                  <Camera className="w-6 h-6 mb-1" />
                  <span className="text-[10px]">Add Photo</span>
                </div>
                <div className="h-32 rounded-2xl border-2 border-dashed border-slate-200 dark:border-darkbg-100 flex flex-col items-center justify-center text-slate-400 hover:border-slate-400 cursor-pointer">
                  <Upload className="w-6 h-6 mb-1" />
                  <span className="text-[10px]">Add Photo</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Short Bio / Introduction
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white"
                placeholder="Tell potential matches about your passions and personality..."
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Occupation
                </label>
                <input
                  type="text"
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Education / University
                </label>
                <input
                  type="text"
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                Interests & Hobbies (Tap to pick)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {allInterests.map((interest) => {
                  const isSelected = selectedInterests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        isSelected
                          ? 'bg-rose-600 text-white shadow-xs'
                          : 'bg-slate-100 dark:bg-darkbg-100 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Match Preferences */}
        {step === 4 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <h2 className="text-xl font-serif font-black text-slate-900 dark:text-white">
              Your Partner Preferences
            </h2>

            <div>
              <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                <span>Preferred Age Range</span>
                <span className="text-rose-600">{minAge} — {maxAge} years</span>
              </div>
              <div className="flex gap-3">
                <input
                  type="range"
                  min="18"
                  max="45"
                  value={minAge}
                  onChange={(e) => setMinAge(Number(e.target.value))}
                  className="w-full accent-rose-600 cursor-pointer"
                />
                <input
                  type="range"
                  min="18"
                  max="55"
                  value={maxAge}
                  onChange={(e) => setMaxAge(Number(e.target.value))}
                  className="w-full accent-rose-600 cursor-pointer"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                <span>Maximum Distance</span>
                <span className="text-rose-600">{maxDistance} km</span>
              </div>
              <input
                type="range"
                min="5"
                max="150"
                value={maxDistance}
                onChange={(e) => setMaxDistance(Number(e.target.value))}
                className="w-full accent-rose-600 cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Dietary Habit
              </label>
              <select
                value={diet}
                onChange={(e) => setDiet(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white"
              >
                <option value="Vegetarian">Vegetarian</option>
                <option value="Eggetarian">Eggetarian</option>
                <option value="Non-Vegetarian">Non-Vegetarian</option>
                <option value="Jain">Jain</option>
              </select>
            </div>
          </div>
        )}

        {/* STEP 5: Personality Questionnaire */}
        {step === 5 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <h2 className="text-xl font-serif font-black text-slate-900 dark:text-white">
              Personality & Compatibility
            </h2>
            <p className="text-xs text-slate-500">
              Optional questions to help our recommendation engine suggest harmonious matches.
            </p>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                What is non-negotiable for you in a partner?
              </label>
              <textarea
                rows={2}
                value={valuesAnswer}
                onChange={(e) => setValuesAnswer(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                How do you spend an ideal Sunday?
              </label>
              <textarea
                rows={2}
                value={sundayAnswer}
                onChange={(e) => setSundayAnswer(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white"
              />
            </div>
          </div>
        )}

        {/* STEP 6: Complete & Enter */}
        {step === 6 && (
          <div className="space-y-4 animate-in fade-in duration-200 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-2 shadow-xs">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-serif font-black text-slate-900 dark:text-white">
              You're Ready to Milan!
            </h2>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Your profile has been created across your selected relationship modes. You can customize private fields, upload more photos, or switch modes at any time.
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-darkbg-100 border border-slate-100 dark:border-darkbg-100 text-left text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Display Name:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{displayName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Active Modes:</span>
                <span className="font-bold text-rose-600 capitalize">{selectedModes.join(', ')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Location:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{city}</span>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 pt-4 border-t border-slate-100 dark:border-darkbg-100 flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={handleNext}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-burgundy-800 text-white font-bold text-xs shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
          >
            <span>{step === 6 ? 'Enter Milan Platform' : 'Continue'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
