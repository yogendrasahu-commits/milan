// ====================================================================
// MILAN PLATFORM — COMMUNITY GUIDELINES
// Code of respect, zero-tolerance harassment policy, and content rules
// ====================================================================

import React from 'react';

export const GuidelinesPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[calc(100vh-4rem)] text-xs text-slate-700 dark:text-slate-300 leading-relaxed space-y-6">
      <h1 className="text-3xl font-serif font-black text-slate-900 dark:text-white mb-4">
        Community Guidelines
      </h1>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">1. Mutual Respect & Kindness</h2>
        <p>
          MILAN is built on authentic human connections. Treat every member with empathy and respect. Ghosting, insults, hate speech, or derogatory remarks regarding religion, caste, gender, or lifestyle will not be tolerated.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">2. Authentic Profiles Only</h2>
        <p>
          Do not impersonate celebrities, brands, or other individuals. Photos must depict you clearly without deceptive alterations.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">3. Zero Tolerance for Scams or Solicitation</h2>
        <p>
          Any attempt to solicit funds, promote commercial goods, or lure members into financial investments will result in immediate bans.
        </p>
      </section>
    </div>
  );
};
