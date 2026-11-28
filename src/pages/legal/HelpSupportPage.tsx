// ====================================================================
// MILANLY V4.0 — HELP & SUPPORT / GRIEVANCE REDRESSAL (Page 33)
// 24/7 user assistance, safety contacts & Grievance Officer compliance
// ====================================================================

import React, { useState } from 'react';
import { 
  HelpCircle, 
  ShieldCheck, 
  Mail, 
  Phone, 
  MessageSquare, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle, 
  Send,
  AlertTriangle
} from 'lucide-react';

export const HelpSupportPage: React.FC = () => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState('account');
  const [ticketMessage, setTicketMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const faqs = [
    {
      q: 'Is MILANLY truly 100% free with no hidden charges?',
      a: 'Yes, absolutely. MILANLY is built on an unwavering brand promise: 100% Free Forever. There are zero membership subscriptions, no pay-to-message locks, no paid matching, no pay-to-boost tiers, and no paid family access. All features are universally open to every verified member.',
    },
    {
      q: 'How does the Connection Request privacy gate protect me?',
      a: 'Private 1-on-1 text messaging and HD video calling remain strictly locked until the recipient explicitly accepts your connection request. This prevents unsolicited spam, harassment, and awkward interactions before mutual interest is established.',
    },
    {
      q: 'Can my family members read my private chats in Family Connect?',
      a: 'Never. Family members can only view public matrimonial details, suggest candidates, and participate in shared shortlists. Private messages and calling remain strictly confidential between you and your mutual match.',
    },
    {
      q: 'How does MILANLY protect my exact location on the interactive map?',
      a: 'MILANLY uses privacy-preserving spatial fuzzing. Your exact street address or GPS coordinate is never stored or revealed. Nearby discovery displays randomized approximate distances fuzzed by approximately 500 meters.',
    },
    {
      q: 'How do I obtain the verified Blue Badge?',
      a: 'Navigate to Verification in your profile. Submit a government-issued photo ID (Aadhaar, Passport, or Voter ID) along with a live 3D selfie. Our safety team verifies genuine authenticity within 2 to 4 hours.',
    },
  ];

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMessage.trim()) return;
    setIsSubmitted(true);
    setTicketSubject('');
    setTicketMessage('');
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <div className="min-h-screen milanly-bg py-8 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-2">
          <div className="w-14 h-14 mx-auto rounded-3xl bg-gradient-to-tr from-[#d81783] to-[#ad1457] flex items-center justify-center text-white shadow-[0_0_25px_rgba(216,23,131,0.6)]">
            <HelpCircle className="w-7 h-7" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Help & Grievance Support</h1>
          <p className="text-xs text-slate-300">
            We are here to support genuine relationships, answer questions, and ensure an entirely safe environment.
          </p>
        </div>

        {/* Quick Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#26113d]/80 border border-white/10 text-center space-y-2">
            <Mail className="w-6 h-6 text-[#d81783] mx-auto" />
            <h4 className="font-bold text-sm text-white">Email Assistance</h4>
            <p className="text-xs text-slate-300">support@milanly.com</p>
            <p className="text-[10px] text-slate-400">Response within 2 hours</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#26113d]/80 border border-white/10 text-center space-y-2">
            <ShieldCheck className="w-6 h-6 text-emerald-400 mx-auto" />
            <h4 className="font-bold text-sm text-white">Trust & Safety Desk</h4>
            <p className="text-xs text-slate-300">safety@milanly.com</p>
            <p className="text-[10px] text-slate-400">24/7 Priority escalation</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#26113d]/80 border border-white/10 text-center space-y-2">
            <AlertTriangle className="w-6 h-6 text-amber-400 mx-auto" />
            <h4 className="font-bold text-sm text-white">Emergency Helpline</h4>
            <p className="text-xs text-slate-300">1800-MILANLY (Toll-Free)</p>
            <p className="text-[10px] text-slate-400">Immediate incident support</p>
          </div>
        </div>

        {/* Frequently Asked Questions */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#26113d]/80 border border-white/10 shadow-xl space-y-4">
          <h2 className="text-lg font-bold text-white mb-2">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl bg-black/40 border border-white/10 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
                  className="w-full p-4 text-left flex items-center justify-between text-xs font-bold text-white hover:text-[#ff6699] transition-colors"
                >
                  <span>{faq.q}</span>
                  {openFaqIdx === idx ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                </button>
                {openFaqIdx === idx && (
                  <div className="p-4 pt-0 text-xs text-slate-300 leading-relaxed border-t border-white/5">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Submit a Support Ticket */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#26113d]/80 border border-white/10 shadow-xl space-y-5">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#d81783]" /> Submit a Support or Grievance Ticket
          </h2>

          {isSubmitted ? (
            <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/50 text-center space-y-2">
              <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto" />
              <h4 className="text-base font-bold text-white">Ticket Submitted Successfully!</h4>
              <p className="text-xs text-slate-300">
                Ticket Reference #ML-{Math.floor(100000 + Math.random() * 900000)} has been assigned. Our support agent will respond to your registered email shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmitTicket} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1.5">Category</label>
                  <select
                    value={ticketCategory}
                    onChange={(e) => setTicketCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-black/60 border border-white/20 text-white"
                  >
                    <option value="account">Account & Profile Verification</option>
                    <option value="safety">Safety, Scam or Harassment Report</option>
                    <option value="family">Family Connect Assistance</option>
                    <option value="privacy">DPDP Act / Data Request</option>
                    <option value="other">General Feedback / Inquiries</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1.5">Subject</label>
                  <input
                    type="text"
                    required
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    placeholder="Brief summary of your inquiry..."
                    className="w-full px-4 py-3 rounded-2xl bg-black/60 border border-white/20 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1.5">Description & Details</label>
                <textarea
                  rows={4}
                  required
                  value={ticketMessage}
                  onChange={(e) => setTicketMessage(e.target.value)}
                  placeholder="Provide comprehensive details so our team can assist you effectively..."
                  className="w-full p-4 rounded-2xl bg-black/60 border border-white/20 text-white"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#d81783] to-[#ad1457] hover:scale-102 text-white font-bold text-xs shadow-[0_0_15px_rgba(216,23,131,0.5)] transition-all flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5" /> Submit Support Ticket
              </button>
            </form>
          )}
        </div>

        {/* Grievance Officer Notice (Mandatory Indian IT Rules 2021) */}
        <div className="p-6 rounded-2xl bg-black/40 border border-white/10 text-xs text-slate-400 space-y-2">
          <h4 className="font-bold text-slate-200">Grievance Officer Designation (Rule 3(2) Information Technology Rules 2021)</h4>
          <p>
            <strong>Name:</strong> Mr. Vikramaditya Sen, Chief Compliance & Safety Officer<br />
            <strong>Office:</strong> MILANLY Technologies Pvt. Ltd., DLF Cyber City, Tower 10C, 12th Floor, Gurugram, Haryana - 122002, India.<br />
            <strong>Grievance Email:</strong> grievance.officer@milanly.com • Tel: +91 124 492 8100<br />
            Grievances are acknowledged within 24 hours and redressed within 15 days in accordance with applicable laws.
          </p>
        </div>

      </div>
    </div>
  );
};
