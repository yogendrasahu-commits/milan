// ====================================================================
// MILAN PLATFORM — PREMIUM LANDING PAGE
// High-conversion landing page presenting Dating, Serious & Matrimonial
// modes, safety certifications, testimonials, FAQs, and app downloads.
// ====================================================================

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { 
  Heart, 
  Flame, 
  Sparkles, 
  HeartHandshake, 
  ShieldCheck, 
  Lock, 
  PhoneCall, 
  MapPin, 
  Users, 
  CheckCircle2, 
  ChevronDown, 
  Smartphone, 
  ArrowRight,
  Star
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { setRelationshipMode } = useAppStore();
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const startInMode = (mode: 'dating' | 'serious' | 'matrimony') => {
    setRelationshipMode(mode);
    navigate(`/${mode}`);
  };

  const faqs = [
    {
      q: 'How does MILAN combine Dating, Serious Relationships, and Matrimony in one app?',
      a: 'MILAN uses a single verified identity account with three distinct discovery modes. Your profile presentations, matching algorithms, and search criteria remain strictly separated. You decide which modes can display your profile and can switch between them with one tap.'
    },
    {
      q: 'Is my exact residential location ever exposed on the map?',
      a: 'Never. MILAN employs strict coordinate perturbation (approx. 1.2–2 km randomized privacy jitter) and distance zones. Exact GPS coordinates are never stored or shared with other members.'
    },
    {
      q: 'How does the Family-Assisted Matrimonial mode work?',
      a: 'For members who desire parental or family guidance in their matrimonial search, you can invite a trusted family member with granular permissions (e.g., browse profiles and shortlist candidates). Family delegates can never access your private 1-on-1 chats or voice/video calls.'
    },
    {
      q: 'What is required for the Blue Tick verification badge?',
      a: 'Members complete liveness selfie check alongside government ID review. Once verified, a blue shield badge appears on all your profile modes, boosting your match rate significantly.'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-ivory-50 dark:bg-darkbg-400">
      
      {/* 1. Grand Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-32 bg-gradient-to-b from-burgundy-950 via-burgundy-900 to-darkbg-400 text-white">
        {/* Ambient subtle glow background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-rose-200 text-xs font-semibold uppercase tracking-wider mb-6 animate-in fade-in slide-in-from-top-4 duration-500">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>India's Premier All-In-One Relationship Platform</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-black tracking-tight text-white max-w-4xl mx-auto leading-tight sm:leading-none">
            Find Your Connection. <br />
            <span className="bg-gradient-to-r from-rose-300 via-coral-400 to-amber-200 bg-clip-text text-transparent italic">
              Find Your Milan.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-rose-100/90 max-w-2xl mx-auto font-normal leading-relaxed">
            One account. Three distinct paths to love. Explore spontaneous modern dating, build deep emotional compatibility, or find your lifelong marriage partner with trusted safety.
          </p>

          {/* Primary Calls to Action */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/signup"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-burgundy-700 hover:from-rose-500 hover:to-burgundy-600 text-white font-bold text-sm shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <span>Create Free Account (18+)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/login"
              className="px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold text-sm border border-white/20 hover:scale-105 active:scale-95 transition-all"
            >
              Sign In to Milan
            </Link>
          </div>

          {/* 3 Relationship Modes Interactive 3D Showcase */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto text-left perspective-1000">
            {/* Mode A: Dating */}
            <div
              onClick={() => startInMode('dating')}
              className="card-3d group p-7 rounded-3xl bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-white/20 cursor-pointer shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/20 rounded-full blur-2xl pointer-events-none" />
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-rose-500 to-coral-500 flex items-center justify-center text-white mb-5 shadow-lg shadow-rose-900/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <Flame className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-2 flex items-center gap-2">
                <span>Dating Mode</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/30 text-rose-200 font-sans font-bold uppercase tracking-wider">
                  Casual & Open
                </span>
              </h3>
              <p className="text-xs text-rose-100/80 leading-relaxed mb-5 font-normal">
                Tinder-style swipe discovery, super likes, nearby encounters, and audio/video dates with verified mutual interest.
              </p>
              <span className="text-xs font-bold text-coral-300 flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                <span>Start Dating</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            {/* Mode B: Serious */}
            <div
              onClick={() => startInMode('serious')}
              className="card-3d group p-7 rounded-3xl bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-white/20 cursor-pointer shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl pointer-events-none" />
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-burgundy-600 via-purple-600 to-indigo-600 flex items-center justify-center text-white mb-5 shadow-lg shadow-purple-900/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-2 flex items-center gap-2">
                <span>Serious Relationship</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/30 text-purple-200 font-sans font-bold uppercase tracking-wider">
                  Intentional
                </span>
              </h3>
              <p className="text-xs text-rose-100/80 leading-relaxed mb-5 font-normal">
                Comprehensive personality compatibility, shared core values, lifestyle matching, and long-term intentions.
              </p>
              <span className="text-xs font-bold text-purple-300 flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                <span>Find Meaningful Partner</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            {/* Mode C: Matrimony */}
            <div
              onClick={() => startInMode('matrimony')}
              className="card-3d group p-7 rounded-3xl bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-white/20 cursor-pointer shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/20 rounded-full blur-2xl pointer-events-none" />
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-amber-500 via-gold-500 to-rose-700 flex items-center justify-center text-white mb-5 shadow-lg shadow-amber-900/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <HeartHandshake className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-2 flex items-center gap-2">
                <span>Matrimonial Platform</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/30 text-amber-200 font-sans font-bold uppercase tracking-wider">
                  Life Partner
                </span>
              </h3>
              <p className="text-xs text-rose-100/80 leading-relaxed mb-5 font-normal">
                Verified life partner discovery with education, career, family introduction, and optional family co-pilot assistance.
              </p>
              <span className="text-xs font-bold text-gold-300 flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                <span>Explore Matrimony</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Safety & Verification Pillar */}
      <section className="py-16 sm:py-24 bg-white dark:bg-darkbg-300 border-b border-slate-200 dark:border-darkbg-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-burgundy-700 dark:text-rose-400">
              Trust, Security & Privacy
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-slate-900 dark:text-white mt-2">
              Engineered for Authentic, Safe Connections
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-3">
              We uphold strict trust benchmarks so you can connect with complete peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-ivory-50 dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/50 text-blue-600 flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">Govt ID & Liveness Check</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Optional government identity card and selfie liveness verification eliminate catfishing and bots.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-ivory-50 dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">Privacy Coordinate Blur</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Exact residences are never displayed. Discovery radius uses fuzzy approximation zones.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-ivory-50 dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100">
              <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950/50 text-purple-600 flex items-center justify-center mb-4">
                <Lock className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">End-to-End Chat Privacy</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Chats only unlock with mutual consent. Granular block, report, and unmatch controls are always 1 click away.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-ivory-50 dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100">
              <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/50 text-rose-600 flex items-center justify-center mb-4">
                <PhoneCall className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">Direct HD Voice & Video</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Call your matches directly inside Milan via encrypted LiveKit WebRTC without sharing phone numbers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Clearly Labelled Testimonials / Success Stories */}
      <section className="py-16 sm:py-24 bg-ivory-100 dark:bg-darkbg-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 text-[11px] font-bold uppercase tracking-wider">
              Sample Demo Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-slate-900 dark:text-white mt-3">
              Real Stories Born on MILAN
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-darkbg-300 shadow-md border border-slate-100 dark:border-darkbg-100">
              <div className="flex items-center gap-1 text-amber-400 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 italic leading-relaxed">
                "We matched on Serious Relationship mode in Bangalore. The in-depth values questionnaire broke the ice immediately. We just got engaged in Coorg!"
              </p>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-darkbg-100 flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
                  alt="Ananya & Rohan"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h5 className="text-xs font-bold text-slate-900 dark:text-white">Ananya & Rohan (Bengaluru)</h5>
                  <span className="text-[10px] text-slate-500">Engaged October 2026</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-darkbg-300 shadow-md border border-slate-100 dark:border-darkbg-100">
              <div className="flex items-center gap-1 text-amber-400 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 italic leading-relaxed">
                "The family-assisted matrimonial mode was a lifesaver. My parents shortlisted matches they were comfortable with, while I had full control over my chats."
              </p>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-darkbg-100 flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
                  alt="Meera & Siddharth"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h5 className="text-xs font-bold text-slate-900 dark:text-white">Dr. Meera & Siddharth (Mumbai)</h5>
                  <span className="text-[10px] text-slate-500">Married September 2026</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-darkbg-300 shadow-md border border-slate-100 dark:border-darkbg-100">
              <div className="flex items-center gap-1 text-amber-400 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 italic leading-relaxed">
                "Found my favorite cafe date partner through Milan Dating mode! Smooth voice calling gave us the confidence to meet in person without any awkwardness."
              </p>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-darkbg-100 flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=200&q=80"
                  alt="Tanya & Kabir"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h5 className="text-xs font-bold text-slate-900 dark:text-white">Tanya & Kabir (Delhi NCR)</h5>
                  <span className="text-[10px] text-slate-500">Dating 1 Year</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Frequently Asked Questions */}
      <section className="py-16 sm:py-24 bg-white dark:bg-darkbg-300">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-black tracking-tight text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-slate-500 mt-2">Everything you need to know about getting started</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-darkbg-100 overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full p-4 text-left flex items-center justify-between text-sm font-bold text-slate-900 dark:text-white bg-slate-50/50 dark:bg-darkbg-200"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 transition-transform ${
                      activeFaq === idx ? 'rotate-180 text-rose-600' : ''
                    }`}
                  />
                </button>
                {activeFaq === idx && (
                  <div className="p-4 bg-white dark:bg-darkbg-300 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-darkbg-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Mobile App Download CTA */}
      <section className="py-16 bg-gradient-to-r from-burgundy-900 to-rose-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Download Everywhere
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-black tracking-tight mt-1">
              Milan on Web, Android & iPhone
            </h2>
            <p className="text-xs text-rose-100/80 mt-2 max-w-md">
              Synchronize your matches, conversations, and notifications seamlessly across desktop, PWA, Android, and iOS.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/onboarding"
              className="px-6 py-3.5 rounded-xl bg-white text-burgundy-900 hover:bg-rose-50 font-bold text-xs shadow-lg transition-transform hover:scale-105"
            >
              Open Web App
            </Link>
            <div className="px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-xs flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-amber-300" />
              <span>Android APK Ready</span>
            </div>
            <div className="px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-xs flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-rose-300" />
              <span>iOS Archive Ready</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Footer */}
      <footer className="py-12 bg-slate-950 text-slate-400 text-xs border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img src="/logo.svg" alt="Milan" className="w-6 h-6" />
              <span className="font-serif text-lg font-bold text-white">MILAN</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Real Connections. Meaningful Relationships. Built with integrity, dignity, and love for modern India and worldwide.
            </p>
          </div>
          <div>
            <h5 className="font-bold text-white mb-2 uppercase text-[10px] tracking-wider">Modes</h5>
            <ul className="space-y-1.5 text-[11px]">
              <li><Link to="/dating" className="hover:text-rose-400">Dating Mode</Link></li>
              <li><Link to="/serious" className="hover:text-purple-400">Serious Relationship</Link></li>
              <li><Link to="/matrimony" className="hover:text-gold-400">Matrimonial Platform</Link></li>
              <li><Link to="/family-assisted" className="hover:text-amber-400">Family Assistance</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white mb-2 uppercase text-[10px] tracking-wider">Features & Safety</h5>
            <ul className="space-y-1.5 text-[11px]">
              <li><Link to="/safety" className="hover:text-white">Safety Center & Rules</Link></li>
              <li><Link to="/verification" className="hover:text-white">Verification (Blue Tick)</Link></li>
              <li><Link to="/community" className="hover:text-white">Community Feeds</Link></li>
              <li><Link to="/events" className="hover:text-white">Events & Mixers</Link></li>
              <li><Link to="/map" className="hover:text-white">Discovery Map (People & Reels)</Link></li>
              <li><Link to="/reels" className="hover:text-white">Milan Short Reels</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white mb-2 uppercase text-[10px] tracking-wider">Legal & Compliance</h5>
            <ul className="space-y-1.5 text-[11px]">
              <li><Link to="/terms" className="hover:text-white">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/guidelines" className="hover:text-white">Community Guidelines</Link></li>
              <li><span className="text-[10px] text-slate-500">18+ Eligibility Enforced</span></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-slate-900 text-center text-[10px] text-slate-600">
          © {new Date().getFullYear()} MILAN Platform. All rights reserved. Target: India & Worldwide.
        </div>
      </footer>
    </div>
  );
};
