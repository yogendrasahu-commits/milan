// ====================================================================
// MILAN PLATFORM — AUTHENTICATION: FORGOT PASSWORD
// Password recovery via verified email link or SMS OTP reset
// ====================================================================

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-ivory-100 via-white to-burgundy-50 dark:from-darkbg-400 dark:via-darkbg-300 dark:to-burgundy-950/40">
      <div className="w-full max-w-md bg-white dark:bg-darkbg-200 rounded-3xl shadow-2xl p-6 sm:p-8 border border-burgundy-100 dark:border-darkbg-100">
        <Link
          to="/login"
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-burgundy-800 dark:hover:text-rose-400 mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Sign In</span>
        </Link>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-burgundy-50 dark:bg-darkbg-100 text-burgundy-800 dark:text-rose-400 flex items-center justify-center mx-auto mb-3">
            <Mail className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Reset Password</h2>
          <p className="text-xs text-slate-500 mt-1">
            Enter your registered email address to receive password reset instructions.
          </p>
        </div>

        {submitted ? (
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-center">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
            <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
              Reset Link Sent
            </h4>
            <p className="text-[11px] text-emerald-700 dark:text-emerald-300 mt-1">
              If an account is associated with <strong>{email}</strong>, you will receive instructions within a few minutes.
            </p>
            <Link
              to="/login"
              className="mt-4 inline-block px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
            >
              Return to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Your Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-bold text-xs bg-gradient-to-r from-rose-600 to-burgundy-800 text-white shadow-md hover:scale-[1.01] transition-transform"
            >
              Send Password Reset Link
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
