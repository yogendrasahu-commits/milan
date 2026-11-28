// ====================================================================
// MILAN PLATFORM — USER REGISTRATION & SIGN UP
// Complete 18+ verified sign-up with Email/Phone, Location & Modes
// ====================================================================

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { RelationshipMode, Gender } from '../../types';
import { 
  ShieldCheck, 
  Mail, 
  Lock, 
  Phone, 
  User, 
  Calendar, 
  MapPin, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  Sparkles, 
  Heart, 
  HeartHandshake, 
  Flame,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

const PRESET_AVATARS = {
  male: [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80',
  ],
  female: [
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
  ],
};

const CITY_OPTIONS = [
  { city: 'Gurugram', state: 'Haryana', locality: 'DLF Cyber City' },
  { city: 'Gurugram', state: 'Haryana', locality: 'Sector 29' },
  { city: 'Delhi', state: 'Delhi', locality: 'Connaught Place' },
  { city: 'Bengaluru', state: 'Karnataka', locality: 'Indiranagar' },
  { city: 'Bengaluru', state: 'Karnataka', locality: 'Koramangala' },
  { city: 'Mumbai', state: 'Maharashtra', locality: 'Bandra West' },
  { city: 'Pune', state: 'Maharashtra', locality: 'Koregaon Park' },
  { city: 'Hyderabad', state: 'Telangana', locality: 'Hitec City' },
];

export const SignUpPage: React.FC = () => {
  const navigate = useNavigate();
  const { registerUser } = useAppStore();

  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [dob, setDob] = useState('2000-01-15');
  const [gender, setGender] = useState<Gender>('female');
  const [selectedCityIndex, setSelectedCityIndex] = useState(0);
  const [relationshipMode, setRelationshipMode] = useState<RelationshipMode>('dating');
  const [selectedAvatar, setSelectedAvatar] = useState(PRESET_AVATARS.female[0]);
  const [agree18Plus, setAgree18Plus] = useState(false);
  
  // OTP state for phone sign-up
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Validate 18+ eligibility strictly
  const calculateAge = (birthDate: string): number => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const age = calculateAge(dob);
  const isAdult = age >= 18;

  // Password strength calculation
  const getPasswordStrength = (pass: string): { score: number; label: string; color: string } => {
    if (!pass) return { score: 0, label: '', color: 'bg-slate-200' };
    let score = 0;
    if (pass.length >= 6) score++;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 2) return { score, label: 'Weak', color: 'bg-rose-500' };
    if (score <= 4) return { score, label: 'Medium', color: 'bg-amber-500' };
    return { score, label: 'Strong', color: 'bg-emerald-500' };
  };

  const passwordStrength = getPasswordStrength(password);

  const handleGenderChange = (newGender: Gender) => {
    setGender(newGender);
    if (newGender === 'male') {
      setSelectedAvatar(PRESET_AVATARS.male[0]);
    } else {
      setSelectedAvatar(PRESET_AVATARS.female[0]);
    }
  };

  const handleSendOtp = () => {
    if (!phone || phone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    setErrorMsg('');
    setOtpSent(true);
    setOtpCode('528140'); // Pre-fill mock OTP for smooth testing
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!displayName.trim()) {
      setErrorMsg('Please enter your full name or display name.');
      return;
    }

    if (authMethod === 'email') {
      if (!email.trim() || !email.includes('@')) {
        setErrorMsg('Please enter a valid email address.');
        return;
      }
      if (!password || password.length < 6) {
        setErrorMsg('Password must be at least 6 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Passwords do not match. Please check and try again.');
        return;
      }
    } else {
      if (!phone || phone.length < 10) {
        setErrorMsg('Please enter a valid mobile number.');
        return;
      }
      if (!otpCode || otpCode.length < 4) {
        setErrorMsg('Please enter the 6-digit OTP sent to your phone.');
        return;
      }
    }

    if (!isAdult) {
      setErrorMsg('You must be strictly 18 years or older to register on MILAN.');
      return;
    }

    if (!agree18Plus) {
      setErrorMsg('Please confirm that you are 18+ and agree to the Terms of Service.');
      return;
    }

    setLoading(true);

    const cityObj = CITY_OPTIONS[selectedCityIndex];

    setTimeout(() => {
      registerUser({
        displayName: displayName.trim(),
        email: authMethod === 'email' ? email.trim() : `${phone}@milan.app`,
        phone: phone ? phone.trim() : '9876543210',
        dob,
        gender,
        city: cityObj.city,
        state: cityObj.state,
        localityArea: cityObj.locality,
        relationshipMode,
        avatarUrl: selectedAvatar,
      });

      setLoading(false);
      navigate('/discover');
    }, 600);
  };

  return (
    <div className="min-h-screen py-10 px-4 flex items-center justify-center bg-gradient-to-br from-ivory-100 via-white to-burgundy-50 dark:from-darkbg-400 dark:via-darkbg-300 dark:to-burgundy-950/40">
      <div className="w-full max-w-xl bg-white dark:bg-darkbg-200 rounded-3xl shadow-2xl p-6 sm:p-10 border border-burgundy-100/80 dark:border-darkbg-100 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header & Brand Identity */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-2 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-burgundy-800 via-rose-600 to-amber-500 flex items-center justify-center p-2 shadow-lg shadow-rose-900/20 group-hover:scale-105 transition-transform">
              <img src="/logo.svg" alt="Milan" className="w-full h-full object-contain" />
            </div>
            <div className="text-left">
              <span className="font-serif text-2xl font-black text-burgundy-900 dark:text-rose-100 block leading-tight">
                MILAN
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-burgundy-600 dark:text-rose-400">
                Real Connections
              </span>
            </div>
          </Link>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            Create Your Account
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Join India's premier verified dating, serious relationship & matrimonial network
          </p>
        </div>

        {/* Auth Method Switcher: Email vs Phone */}
        <div className="flex rounded-2xl bg-slate-100 dark:bg-darkbg-100 p-1 mb-6 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setAuthMethod('email');
              setErrorMsg('');
            }}
            className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
              authMethod === 'email'
                ? 'bg-white dark:bg-darkbg-300 text-burgundy-900 dark:text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            <Mail className="w-4 h-4 text-rose-500" />
            <span>Sign Up with Email</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMethod('phone');
              setErrorMsg('');
            }}
            className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
              authMethod === 'phone'
                ? 'bg-white dark:bg-darkbg-300 text-burgundy-900 dark:text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            <Phone className="w-4 h-4 text-emerald-500" />
            <span>Sign Up with Mobile & OTP</span>
          </button>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="mb-6 p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/40 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2.5 animate-in fade-in duration-200">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* 1. Name & Gender */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Full Name / Display Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="e.g. Riya Sen"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50/50 dark:bg-darkbg-300 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Gender *
              </label>
              <div className="flex gap-2">
                {(['female', 'male', 'non_binary'] as Gender[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => handleGenderChange(g)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold capitalize transition-all border ${
                      gender === g
                        ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                        : 'bg-slate-50 dark:bg-darkbg-300 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-darkbg-100 hover:bg-slate-100'
                    }`}
                  >
                    {g === 'non_binary' ? 'Other' : g}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Email or Phone Inputs */}
          {authMethod === 'email' ? (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50/50 dark:bg-darkbg-300 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Passwords */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min 6 characters"
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50/50 dark:bg-darkbg-300 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {password && (
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="flex-1 h-1 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${passwordStrength.color}`}
                          style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-bold text-slate-500">
                        {passwordStrength.label}
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50/50 dark:bg-darkbg-300 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Mobile Number (India) *
                </label>
                <div className="flex gap-2">
                  <span className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 bg-slate-100 dark:bg-darkbg-100 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center">
                    🇮🇳 +91
                  </span>
                  <div className="relative flex-1">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98765 43210"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50/50 dark:bg-darkbg-300 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden font-medium"
                    />
                  </div>
                  {!otpSent && (
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="px-4 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-white text-xs font-bold transition-colors whitespace-nowrap"
                    >
                      Get OTP
                    </button>
                  )}
                </div>
              </div>

              {otpSent && (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40 animate-in fade-in">
                  <label className="block text-xs font-bold text-emerald-800 dark:text-emerald-300 mb-1.5">
                    Enter 6-Digit OTP *
                  </label>
                  <input
                    type="text"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    maxLength={6}
                    placeholder="••••••"
                    className="w-full py-2.5 px-4 rounded-xl border border-emerald-300 dark:border-emerald-700 text-center text-sm font-black tracking-widest bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                  />
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1 block">
                    ✓ Demo OTP: 528140 auto-filled for instant verification.
                  </span>
                </div>
              )}
            </div>
          )}

          {/* 3. Date of Birth & 18+ Verification */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-rose-500" />
                <span>Date of Birth (Strictly 18+) *</span>
              </label>
              <span className={`text-[11px] font-bold ${isAdult ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600'}`}>
                Age: {age} years {isAdult ? '✓ Eligible' : '✗ Under 18'}
              </span>
            </div>
            <input
              type="date"
              required
              value={dob}
              max={new Date().toISOString().split('T')[0]}
              onChange={(e) => setDob(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50/50 dark:bg-darkbg-300 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
            />
            {!isAdult && (
              <p className="text-[11px] font-semibold text-rose-600 mt-1">
                You must be at least 18 years old to join Milan.
              </p>
            )}
          </div>

          {/* 4. Location Selection (City & Area) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-rose-500" />
              <span>Location (For 3D Map Discovery) *</span>
            </label>
            <select
              value={selectedCityIndex}
              onChange={(e) => setSelectedCityIndex(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50/50 dark:bg-darkbg-300 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden font-medium"
            >
              {CITY_OPTIONS.map((c, idx) => (
                <option key={idx} value={idx}>
                  {c.locality}, {c.city} ({c.state})
                </option>
              ))}
            </select>
          </div>

          {/* 5. Primary Relationship Intent */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Primary Relationship Goal *
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setRelationshipMode('dating')}
                className={`p-3 rounded-2xl border text-center transition-all ${
                  relationshipMode === 'dating'
                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 shadow-sm scale-102 font-bold'
                    : 'border-slate-200 dark:border-darkbg-100 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
                }`}
              >
                <Flame className="w-4 h-4 mx-auto mb-1 text-rose-500" />
                <span className="text-[11px] block">Dating</span>
              </button>

              <button
                type="button"
                onClick={() => setRelationshipMode('serious')}
                className={`p-3 rounded-2xl border text-center transition-all ${
                  relationshipMode === 'serious'
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-300 shadow-sm scale-102 font-bold'
                    : 'border-slate-200 dark:border-darkbg-100 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
                }`}
              >
                <Sparkles className="w-4 h-4 mx-auto mb-1 text-purple-500" />
                <span className="text-[11px] block">Serious</span>
              </button>

              <button
                type="button"
                onClick={() => setRelationshipMode('matrimony')}
                className={`p-3 rounded-2xl border text-center transition-all ${
                  relationshipMode === 'matrimony'
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 shadow-sm scale-102 font-bold'
                    : 'border-slate-200 dark:border-darkbg-100 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
                }`}
              >
                <HeartHandshake className="w-4 h-4 mx-auto mb-1 text-amber-500" />
                <span className="text-[11px] block">Matrimony</span>
              </button>
            </div>
          </div>

          {/* 6. Avatar Preview & Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              Choose Profile Photo *
            </label>
            <div className="flex items-center gap-3">
              {(gender === 'male' ? PRESET_AVATARS.male : PRESET_AVATARS.female).map((url, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedAvatar(url)}
                  className={`relative w-14 h-14 rounded-2xl overflow-hidden cursor-pointer border-2 transition-transform ${
                    selectedAvatar === url
                      ? 'border-rose-600 ring-2 ring-rose-500/40 scale-105 shadow-md'
                      : 'border-slate-200 dark:border-slate-700 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={url} alt="Avatar" className="w-full h-full object-cover" />
                  {selectedAvatar === url && (
                    <span className="absolute bottom-0 right-0 p-0.5 rounded-full bg-rose-600 text-white">
                      <CheckCircle2 className="w-3 h-3" />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 7. Terms & 18+ Legal Confirmation */}
          <label className="flex items-start gap-2.5 cursor-pointer pt-2">
            <input
              type="checkbox"
              required
              checked={agree18Plus}
              onChange={(e) => setAgree18Plus(e.target.checked)}
              className="mt-0.5 rounded accent-rose-600 w-4 h-4"
            />
            <span className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              I certify that I am at least <strong>18 years of age</strong> and accept Milan's{' '}
              <Link to="/terms" className="text-rose-600 underline">Terms of Service</Link>,{' '}
              <Link to="/privacy" className="text-rose-600 underline">Privacy Policy</Link>, and{' '}
              <Link to="/guidelines" className="text-rose-600 underline">Community Guidelines</Link>.
            </span>
          </label>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !isAdult || !agree18Plus}
            className="w-full py-4 px-6 rounded-2xl font-bold text-xs bg-gradient-to-r from-rose-600 via-rose-700 to-burgundy-800 hover:from-rose-500 hover:to-burgundy-700 text-white shadow-xl shadow-rose-900/20 transition-all hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <span>Creating your profile...</span>
            ) : (
              <>
                <span>Complete Sign Up & Discover Profiles</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Bottom Link to Sign In */}
        <div className="mt-8 text-center text-xs text-slate-500">
          <span>Already have an account? </span>
          <Link to="/login" className="font-bold text-burgundy-800 dark:text-rose-400 hover:underline">
            Sign In here
          </Link>
        </div>

        {/* Security Badge */}
        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-darkbg-100 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Strictly 18+ • Certified Indian DPDP Act Compliant</span>
        </div>
      </div>
    </div>
  );
};