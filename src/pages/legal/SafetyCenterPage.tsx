// ====================================================================
// MILAN PLATFORM — SAFETY & TRUST CENTER
// Guidelines for meeting in person, romance scam prevention, emergency helplines
// ====================================================================

import React from 'react';
import { ShieldCheck, PhoneCall, AlertTriangle, Lock, Eye, HeartHandshake } from 'lucide-react';

export const SafetyCenterPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-4rem)]">
      
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center mx-auto mb-3">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-serif font-black tracking-tight text-slate-900 dark:text-white">
          Milan Trust & Safety Center
        </h1>
        <p className="text-xs text-slate-500 mt-2">
          Your physical and emotional safety is our absolute highest priority.
        </p>
      </div>

      <div className="space-y-6">
        {/* Rule 1: Financial Solicitation Warning */}
        <div className="p-6 rounded-3xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 space-y-2">
          <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-bold text-sm">
            <AlertTriangle className="w-4 h-4 text-rose-600" />
            <span>Never Send Money or Financial Information</span>
          </div>
          <p className="text-xs text-rose-700/90 dark:text-rose-300/80 leading-relaxed">
            Never wire money, provide UPI PINs, bank details, or send financial assistance to someone you met online, regardless of how convincing or emotional the circumstances seem. Immediately report any account that requests financial transfers.
          </p>
        </div>

        {/* Rule 2: In-Person Meetup Protocol */}
        <div className="p-6 rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Eye className="w-4 h-4 text-emerald-500" />
            <span>In-Person Date Protocols</span>
          </h3>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">•</span>
              <span><strong>Meet in Public:</strong> Always arrange your first few meetings in well-lit, populated public spots (such as cafes, restaurants, or galleries).</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">•</span>
              <span><strong>Tell a Friend:</strong> Inform a trusted friend or family member about where you are going, who you are meeting, and when you expect to return.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">•</span>
              <span><strong>Arrange Your Own Transportation:</strong> Do not rely on your date to pick you up or drop you off at your home address on initial meetings.</span>
            </li>
          </ul>
        </div>

        {/* Rule 3: Helpline Information (India) */}
        <div className="p-6 rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-blue-500" />
            <span>Emergency Contacts & Support Numbers (India)</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-darkbg-100">
              <span className="text-slate-400 block text-[10px]">National Emergency</span>
              <span className="text-base font-black text-rose-600">112</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-darkbg-100">
              <span className="text-slate-400 block text-[10px]">Women Helpline</span>
              <span className="text-base font-black text-purple-600">1091 / 181</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-darkbg-100">
              <span className="text-slate-400 block text-[10px]">Cyber Crime Reporting</span>
              <span className="text-base font-black text-blue-600">1930</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
