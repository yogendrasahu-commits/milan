// ====================================================================
// MILAN PLATFORM — PRIVACY POLICY
// Compliance with Digital Personal Data Protection (DPDP) Act of India & GDPR
// ====================================================================

import React from 'react';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[calc(100vh-4rem)] text-xs text-slate-700 dark:text-slate-300 leading-relaxed space-y-6">
      <h1 className="text-3xl font-serif font-black text-slate-900 dark:text-white mb-4">
        Privacy Policy & Data Protection
      </h1>
      <p className="text-slate-500">Last Updated: January 1, 2026</p>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">1. Information We Collect</h2>
        <p>
          We collect basic registration information (name, date of birth, phone/email, gender), profile photographs, career and educational background, and voluntarily supplied questionnaire answers. We do NOT infer or force the disclosure of sensitive personal attributes.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">2. Approximate Location Protection</h2>
        <p>
          Exact residential GPS coordinates are never displayed to other users. We apply coordinate perturbation (~1.5 km random privacy zone displacement) before displaying your marker on any map or discovery feed.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">3. Family-Assisted Profile Privacy</h2>
        <p>
          If you invite a family member to co-manage your matrimonial profile, they are strictly barred from accessing private 1-on-1 messages, voice notes, or incoming calls. All delegated actions are logged in an immutable audit trail.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">4. User Rights & Account Deletion</h2>
        <p>
          You retain full rights to inspect, export, or permanently delete your account and personal data at any time directly through the Settings screen.
        </p>
      </section>
    </div>
  );
};
