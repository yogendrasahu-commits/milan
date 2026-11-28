// ====================================================================
// MILAN PLATFORM — TERMS OF SERVICE
// 18+ eligibility, code of conduct, subscription policies & liabilities
// ====================================================================

import React from 'react';

export const TermsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[calc(100vh-4rem)] text-xs text-slate-700 dark:text-slate-300 leading-relaxed space-y-6">
      <h1 className="text-3xl font-serif font-black text-slate-900 dark:text-white mb-4">
        Terms of Service
      </h1>
      <p className="text-slate-500">Effective Date: January 1, 2026 • Target: India & Worldwide</p>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">1. Eligibility (Strictly 18+)</h2>
        <p>
          You must be at least 18 years of age to create an account on MILAN or use the Service. By creating an account and using the Service, you represent and warrant that you are at least 18 years old and legally competent to enter into a binding contract under the laws of India and applicable jurisdictions.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">2. Scope of Services</h2>
        <p>
          MILAN provides a multi-mode relationship platform incorporating Dating, Serious Relationships, and Matrimonial discovery. Users may voluntarily disclose personal, lifestyle, and family information. Sensitive personal attributes are entirely optional and are governed by strict user consent.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">3. Member Conduct & Prohibited Activities</h2>
        <p>
          You agree not to impersonate any person or entity, solicit money or financial favors from other members, harass, stalk, or transmit non-consensual sexually explicit material. Violation of these terms results in immediate account termination and reporting to relevant cyber authorities.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">4. 100% Free Forever Guarantee & Business Model</h2>
        <p>
          MILANLY is 100% free forever for all members worldwide. There are no paid memberships, no recurring subscriptions, no premium paywalls, and no paid locks on messaging, audio/video calling, or connection requests. Revenue is generated ethically via clearly marked sponsorships with verified local businesses (such as curated cafes, wedding destinations, and bridal designers) and brand partnerships. Advertisements are never placed inside private conversations or intimate interactions.
        </p>
      </section>
    </div>
  );
};
