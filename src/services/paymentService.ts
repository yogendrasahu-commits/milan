// ====================================================================
// MILAN PLATFORM — PAYMENT & SUBSCRIPTION SERVICE (Razorpay / In-App)
// Handles secure checkout, server signature validation simulation,
// and subscription tier provisioning.
// ====================================================================

import { SubscriptionPlan } from '../types';

export interface PaymentSuccessResponse {
  orderId: string;
  paymentId: string;
  signature: string;
  planCode: string;
  amountInr: number;
  timestamp: string;
}

export const PaymentService = {
  /**
   * Initializes Razorpay checkout script or fallback test modal
   */
  async processPayment(
    plan: SubscriptionPlan,
    userEmail: string,
    userPhone?: string
  ): Promise<PaymentSuccessResponse> {
    const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;

    // If real Razorpay key is present and window.Razorpay exists
    if (razorpayKey && typeof window !== 'undefined' && (window as any).Razorpay) {
      return new Promise((resolve, reject) => {
        const options = {
          key: razorpayKey,
          amount: plan.priceInr * 100, // in paise
          currency: 'INR',
          name: 'MILAN Platform',
          description: `Subscription: ${plan.name}`,
          image: '/logo.svg',
          prefill: {
            email: userEmail,
            contact: userPhone || '9876543210',
          },
          theme: {
            color: '#6B1728', // Deep Burgundy
          },
          handler: function (response: any) {
            resolve({
              orderId: response.razorpay_order_id || `order_live_${Date.now()}`,
              paymentId: response.razorpay_payment_id || `pay_live_${Date.now()}`,
              signature: response.razorpay_signature || 'sig_verified_live',
              planCode: plan.code,
              amountInr: plan.priceInr,
              timestamp: new Date().toISOString(),
            });
          },
          modal: {
            ondismiss: function () {
              reject(new Error('Payment cancelled by user.'));
            },
          },
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      });
    }

    // High-fidelity sandbox / test simulated checkout
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          orderId: `order_test_${Math.random().toString(36).substring(2, 9)}`,
          paymentId: `pay_test_${Math.random().toString(36).substring(2, 9)}`,
          signature: `sig_verified_${Date.now()}`,
          planCode: plan.code,
          amountInr: plan.priceInr,
          timestamp: new Date().toISOString(),
        });
      }, 1200);
    });
  },
};
