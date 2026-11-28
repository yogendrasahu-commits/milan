// ====================================================================
// MILAN PLATFORM — PREMIUM PLANS & RAZORPAY SUBSCRIPTION
// Free, Milan Plus, Milan Premium & VIP Matrimony packages with
// Razorpay checkout simulation, receipt verification & entitlement unlocks.
// ====================================================================

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { SUBSCRIPTION_PLANS } from '../../data/mockData';
import { SubscriptionPlan } from '../../types';
import { PaymentService, PaymentSuccessResponse } from '../../services/paymentService';
import { 
  Crown, 
  Check, 
  ShieldCheck, 
  Sparkles, 
  CreditCard, 
  Zap, 
  Lock, 
  CheckCircle2 
} from 'lucide-react';

export const PremiumPlansPage: React.FC = () => {
  const { activePlanCode, upgradePlan, currentUser } = useAppStore();
  const [loadingPlanCode, setLoadingPlanCode] = useState<string | null>(null);
  const [successReceipt, setSuccessReceipt] = useState<PaymentSuccessResponse | null>(null);

  const handleSubscribe = async (plan: SubscriptionPlan) => {
    if (plan.code === 'free') {
      upgradePlan('free');
      return;
    }

    setLoadingPlanCode(plan.code);
    try {
      const receipt = await PaymentService.processPayment(
        plan,
        currentUser.email || 'user@milan.app',
        currentUser.phone || '9876543210'
      );
      upgradePlan(plan.code);
      setSuccessReceipt(receipt);
    } catch (err: any) {
      alert(err.message || 'Payment could not be processed.');
    } finally {
      setLoadingPlanCode(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-4rem)]">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
          <Crown className="w-4 h-4" />
          <span>Milan VIP Entitlements</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-slate-900 dark:text-white">
          Elevate Your Search for Meaningful Love
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
          Unlock admiring profiles, bypass daily like limits, and access AI-driven compatibility insights.
        </p>
      </div>

      {/* Subscription Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isCurrent = activePlanCode === plan.code;
          const isHighlight = plan.code === 'premium';

          return (
            <div
              key={plan.id}
              className={`rounded-3xl p-6 flex flex-col justify-between transition-all relative ${
                isHighlight
                  ? 'bg-gradient-to-b from-burgundy-950 via-darkbg-200 to-slate-950 text-white border-2 border-gold-500 shadow-2xl scale-[1.02]'
                  : 'bg-white dark:bg-darkbg-200 text-slate-900 dark:text-white border border-slate-200 dark:border-darkbg-100 shadow-md'
              }`}
            >
              {plan.badgeText && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-gradient-to-r from-amber-400 to-gold-500 text-slate-950 shadow-md">
                  {plan.badgeText}
                </span>
              )}

              <div>
                <h3 className="text-lg font-serif font-bold mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 my-4">
                  <span className="text-3xl sm:text-4xl font-black">
                    {plan.priceInr === 0 ? 'Free' : `₹${plan.priceInr}`}
                  </span>
                  {plan.priceInr > 0 && (
                    <span className="text-xs text-slate-400">
                      /{plan.durationMonths === 1 ? 'month' : `${plan.durationMonths} months`}
                    </span>
                  )}
                </div>

                <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4">
                <button
                  onClick={() => handleSubscribe(plan)}
                  disabled={loadingPlanCode === plan.code}
                  className={`w-full py-3 rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 ${
                    isCurrent
                      ? 'bg-emerald-600 text-white cursor-default'
                      : isHighlight
                      ? 'bg-gradient-to-r from-amber-400 to-gold-500 hover:from-amber-300 hover:to-gold-400 text-slate-950'
                      : 'bg-burgundy-800 hover:bg-burgundy-700 text-white'
                  }`}
                >
                  {loadingPlanCode === plan.code ? (
                    <span>Processing with Razorpay...</span>
                  ) : isCurrent ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Current Active Plan</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 fill-current" />
                      <span>{plan.priceInr === 0 ? 'Switch to Free' : 'Upgrade Plan'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Payment Security Assurance */}
      <div className="max-w-2xl mx-auto p-4 rounded-2xl bg-slate-50 dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 flex items-center justify-center gap-6 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>PCI-DSS Level 1 Encrypted</span>
        </span>
        <span className="flex items-center gap-1.5">
          <CreditCard className="w-4 h-4 text-rose-500" />
          <span>UPI / Cards / NetBanking</span>
        </span>
        <span className="flex items-center gap-1.5">
          <Lock className="w-4 h-4 text-blue-500" />
          <span>Zero Saved Card Data</span>
        </span>
      </div>

      {/* Success Receipt Modal */}
      {successReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white dark:bg-darkbg-200 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-darkbg-100 text-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Subscription Activated!
            </h3>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Your payment has been verified. All entitlements are live immediately.
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-darkbg-100 text-left text-xs space-y-1.5 mb-6">
              <div className="flex justify-between">
                <span className="text-slate-400">Order ID:</span>
                <span className="font-mono text-slate-800 dark:text-slate-200">{successReceipt.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Payment ID:</span>
                <span className="font-mono text-slate-800 dark:text-slate-200">{successReceipt.paymentId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Amount Paid:</span>
                <span className="font-bold text-emerald-600">₹{successReceipt.amountInr}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Status:</span>
                <span className="font-bold text-emerald-600">Captured & Verified</span>
              </div>
            </div>

            <button
              onClick={() => setSuccessReceipt(null)}
              className="w-full py-3 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 text-white font-bold text-xs"
            >
              Continue Exploring Milan
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
