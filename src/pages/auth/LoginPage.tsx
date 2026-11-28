// ====================================================================
// MILAN PLATFORM — AUTHENTICATION: SIGN IN / LOGIN
// Email/Password, Mobile OTP, 1-Click Demo Profiles & 18+ Protection
// ====================================================================

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { 
  ShieldCheck, 
  Mail, 
  Lock, 
  Phone, 
  ArrowRight, 
  Sparkles, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  AlertCircle,
  Users
} from 'lucide-react';

const DEMO_ACCOUNTS = [
  {
    name: 'Aarav Sharma',
    role: 'FinTech Lead (Gurugram)',
    email: 'aarav.sharma@milan.app',
    phone: '9876543210',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    mode: 'dating' as const,
  },
  {
    name: 'Ananya Roy',
    role: 'UI/UX Designer (Bengaluru)',
    email: 'ananya.roy@milan.app',
    phone: '9876543211',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    mode: 'serious' as const,
  },
  {
    name: 'Kabir Verma',
    role: 'Growth Lead (Cyber Hub)',
    email: 'kabir.verma@milan.app',
    phone: '9876543212',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    mode: 'matrimony' as const,
  },
];

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAppStore();

  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('aarav.sharma@milan.app');
  const [password, setPassword] = useState('MilanSecure2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState('9876543210');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (authMethod === 'email') {
      if (!email.trim() || !email.includes('@')) {
        setErrorMsg('Please enter a valid email address.');
        return;
      }
      if (!password.trim()) {
        setErrorMsg('Please enter your account password.');
        return;
      }
    } else {
      if (!phone.trim() || phone.length < 10) {
        setErrorMsg('Please enter a valid 10-digit mobile number.');
        return;
      }
      if (!otp.trim()) {
        setErrorMsg('Please enter the 6-digit OTP code.');
        return;
      }
    }

    setLoading(true);

    setTimeout(() => {
      const identifier = authMethod === 'email' ? email.trim() : phone.trim();
      login(identifier, password);
      setLoading(false);
      navigate('/discover');
    }, 500);
  };

  const handleSendOtp = () => {
    if (!phone.trim() || phone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number first.');
      return;
    }
    setErrorMsg('');
    setOtpSent(true);
    setOtp('528140'); // Pre-fill mock OTP for smooth testing
  };

  const handleQuickDemoLogin = (account: typeof DEMO_ACCOUNTS[0]) => {
    setEmail(account.email);
    setPhone(account.phone);
    setPassword('MilanSecure2026!');
    setLoading(true);
    setTimeout(() => {
      login(account.email, 'MilanSecure2026!');
      setLoading(false);
      navigate('/discover');
    }, 400);
  };

  return (
    <div className="min-h-screen py-10 px-4 flex items-center justify-center bg-gradient-to-br from-ivory-100 via-white to-burgundy-50 dark:from-darkbg-400 dark:via-darkbg-300 dark:to-burgundy-950/40">
      <div className="w-full max-w-md bg-white dark:bg-darkbg-200 rounded-3xl shadow-2xl p-6 sm:p-8 border border-burgundy-100 dark:border-darkbg-100 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Logo and Brand */}
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-2 mb-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-burgundy-800 via-rose-600 to-amber-500 flex items-center justify-center p-1.5 shadow-md group-hover:scale-105 transition-transform">
              <img src="/logo.svg" alt="Milan" className="w-full h-full object-contain" />
            </div>
            <span className="font-serif text-2xl font-black text-burgundy-900 dark:text-rose-100">
              MILAN
            </span>
          </Link>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Welcome Back</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Sign in to your verified Milan account</p>
        </div>

        {/* 1-Click Fast Demo Switcher */}
        <div className="mb-6 p-3 rounded-2xl bg-slate-50 dark:bg-darkbg-100/70 border border-slate-200/80 dark:border-darkbg-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-amber-500" />
            <span>Instant Demo Sign In (1-Click)</span>
          </span>
          <div className="grid grid-cols-3 gap-2">
            {DEMO_ACCOUNTS.map((acc, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleQuickDemoLogin(acc)}
                className="p-2 rounded-xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-slate-700 hover:border-rose-500 hover:scale-102 transition-all text-center group shadow-xs"
              >
                <img
                  src={acc.avatar}
                  alt={acc.name}
                  className="w-8 h-8 rounded-full object-cover mx-auto mb-1 border border-rose-300"
                />
                <span className="text-[10px] font-bold text-slate-800 dark:text-slate-200 block truncate group-hover:text-rose-600">
                  {acc.name.split(' ')[0]}
                </span>
                <span className="text-[8px] text-slate-400 capitalize block">
                  {acc.mode}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Method Toggle: Email vs Phone OTP */}
        <div className="flex rounded-xl bg-slate-100 dark:bg-darkbg-100 p-1 mb-5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setAuthMethod('email');
              setErrorMsg('');
            }}
            className={`flex-1 py-2 rounded-lg transition-all ${
              authMethod === 'email'
                ? 'bg-white dark:bg-darkbg-300 text-burgundy-900 dark:text-white shadow-xs font-bold'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
            }`}
          >
            Email & Password
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMethod('phone');
              setErrorMsg('');
            }}
            className={`flex-1 py-2 rounded-lg transition-all ${
              authMethod === 'phone'
                ? 'bg-white dark:bg-darkbg-300 text-burgundy-900 dark:text-white shadow-xs font-bold'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
            }`}
          >
            Mobile & OTP
          </button>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {authMethod === 'email' ? (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-[11px] font-semibold text-rose-600 hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Mobile Number (India +91)
                </label>
                <div className="flex gap-2">
                  <span className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 bg-slate-50 dark:bg-darkbg-100 text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center">
                    🇮🇳 +91
                  </span>
                  <div className="relative flex-1">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                      placeholder="98765 43210"
                    />
                  </div>
                  {!otpSent && (
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="px-3.5 py-2.5 rounded-xl bg-burgundy-800 text-white text-xs font-bold whitespace-nowrap hover:bg-burgundy-700"
                    >
                      Get OTP
                    </button>
                  )}
                </div>
              </div>

              {otpSent && (
                <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200">
                  <label className="block text-xs font-bold text-emerald-800 dark:text-emerald-300 mb-1">
                    Enter 6-Digit OTP
                  </label>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength={6}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white text-center tracking-widest font-bold"
                    placeholder="••••••"
                  />
                  <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1">
                    ✓ Demo OTP: 528140 filled automatically.
                  </p>
                </div>
              )}
            </>
          )}

          {/* Remember Me */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-rose-600 rounded"
              />
              <span className="text-slate-600 dark:text-slate-400">Remember this device</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-bold text-xs bg-gradient-to-r from-rose-600 to-burgundy-800 hover:from-rose-500 hover:to-burgundy-700 text-white shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.98] flex items-center justify-center gap-2 mt-4"
          >
            {loading ? (
              <span>Signing in...</span>
            ) : (
              <>
                <span>Sign In to Milan</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-slate-500">
          <span>Don't have an account? </span>
          <Link to="/signup" className="font-bold text-burgundy-800 dark:text-rose-400 hover:underline">
            Create an Account (18+)
          </Link>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-darkbg-100 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Strictly 18+ • Certified DPDP Privacy Protections</span>
        </div>
      </div>
    </div>
  );
};