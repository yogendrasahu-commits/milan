// ====================================================================
// MILANLY V4.0 — OTP VERIFICATION PAGE (Page 4)
// Secure 6-digit SMS / WhatsApp OTP authentication with 18+ age gate
// ====================================================================

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { ShieldCheck, Heart, ArrowLeft, RefreshCw, CheckCircle, Smartphone, Radio } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { SmsGatewayService, SmsSendResult } from '../../services/smsService';

export const OtpVerificationPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAppStore();

  const phoneOrEmail = (location.state as any)?.phoneOrEmail || '+91 98765 43210';
  const isEmail = phoneOrEmail.includes('@');

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [deliveryChannel, setDeliveryChannel] = useState<'sms' | 'whatsapp'>(isEmail ? 'sms' : 'whatsapp');
  const [gatewayStatus, setGatewayStatus] = useState<string>('Connecting to SMS Gateway...');

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Auto‑focus the first OTP input on mount for smoother UX
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);



  // Dispatch initial OTP via active SMS / WhatsApp gateway
  useEffect(() => {
    let mounted = true;
    SmsGatewayService.sendOtp(phoneOrEmail, deliveryChannel).then((res) => {
      if (!mounted) return;
      if (res.success) {
        const providerName = res.provider === 'msg91' 
          ? 'MSG91 (India DLT Compliant)' 
          : res.provider === 'twilio' 
          ? 'Twilio Gateway'
          : res.provider === 'whatsapp_cloud'
          ? 'WhatsApp Cloud API'
          : 'Live Telephony Simulator';
        setGatewayStatus(`Code dispatched via ${providerName} (${res.deliveryChannel.toUpperCase()})`);
      }
    });
    return () => { mounted = false; };
  }, [deliveryChannel, phoneOrEmail]);

  useEffect(() => {
    let interval: any;
    if (timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) {
      // Handle paste of full 6 digit string
      const pasted = value.replace(/\D/g, '').slice(0, 6);
      if (pasted.length === 6) {
        const newOtp = pasted.split('');
        setOtp(newOtp);
        inputRefs.current[5]?.focus();
        handleVerify(newOtp.join(''));
        return;
      }
    }

    const digit = value.replace(/\D/g, '').slice(-1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (newOtp.every((d) => d !== '')) {
      handleVerify(newOtp.join(''));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (codeToVerify?: string) => {
    const fullCode = codeToVerify || otp.join('');
    if (fullCode.length !== 6) {
      setError('Please enter all 6 digits of the verification code.');
      return;
    }

    setError('');
    setIsVerifying(true);

    try {
      const verifyRes = await SmsGatewayService.verifyOtp(phoneOrEmail, fullCode);
      if (verifyRes.verified) {
        setIsVerifying(false);
        setIsSuccess(true);
        login(phoneOrEmail);
        setTimeout(() => {
          navigate('/onboarding');
        }, 1200);
      } else {
        setIsVerifying(false);
        setError(verifyRes.error || 'Invalid verification passcode.');
      }
    } catch (err: any) {
      setIsVerifying(false);
      setError(err.message || 'Verification service error. Please try again.');
    }
  };

  const handleResend = () => {
    if (!canResend) return;
    setTimer(30);
    setCanResend(false);
    setOtp(['', '', '', '', '', '']);
    setError('');
    inputRefs.current[0]?.focus();
    setIsResending(true);
    SmsGatewayService.sendOtp(phoneOrEmail, deliveryChannel)
      .then((res) => {
        setGatewayStatus(`Fresh code dispatched via ${res.provider.toUpperCase()} (${res.deliveryChannel.toUpperCase()})`);
      })
      .catch((e) => {
        setError(e.message || 'Failed to resend code');
      })
      .finally(() => setIsResending(false));
  };

  const handleFastFillDemo = () => {
    const demoCode = ['8', '8', '2', '9', '1', '4'];
    setOtp(demoCode);
    handleVerify('882914');
  };

  return (
    <div className="min-h-screen milanly-bg flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#d81783]/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md bg-[#26113d]/90 backdrop-blur-2xl border border-[#d81783]/30 rounded-3xl p-8 shadow-[0_20px_60px_rgba(0,0,0,0.8)] relative z-10">
        
        {/* Back Link & Brand Logo */}
        <div className="flex items-center justify-between mb-6">
          <Link to="/login" className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Sign In
          </Link>
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-[#d81783] to-[#ad1457] flex items-center justify-center shadow-[0_0_12px_rgba(216,23,131,0.6)]">
              <Heart className="w-4 h-4 text-white fill-white" />
            </div>
            <span className="font-bold text-white text-lg tracking-tight">Milan<span className="text-[#d81783]">ly</span></span>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-[#d81783]/15 border border-[#d81783]/40 flex items-center justify-center text-[#d81783]">
            <Smartphone className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Verify Phone Number</h1>
          <p className="text-xs text-slate-300">
            We sent a secure 6-digit one-time passcode to{' '}
            <span className="text-white font-semibold">{phoneOrEmail}</span>
          </p>
          
          {/* Channel selector */}
          <div className="inline-flex items-center gap-2 mt-3 p-1 bg-black/40 rounded-full border border-white/10 text-xs">
            <button
              type="button"
              onClick={() => setDeliveryChannel('whatsapp')}
              className={`px-3 py-1 rounded-full font-medium transition-all ${
                deliveryChannel === 'whatsapp' ? 'bg-[#25D366] text-black font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              WhatsApp
            </button>
            <button
              type="button"
              onClick={() => setDeliveryChannel('sms')}
              className={`px-3 py-1 rounded-full font-medium transition-all ${
                deliveryChannel === 'sms' ? 'bg-[#d81783] text-white font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Standard SMS
            </button>
          </div>

          {/* Live Gateway Telephony Status */}
          <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[10px] text-emerald-400/90 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{gatewayStatus}</span>
          </div>
        </div>


        <div className="flex justify-between gap-2 mb-6">
          {otp.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => { inputRefs.current[idx] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className="w-12 h-14 text-center text-xl font-bold rounded-2xl bg-black/50 border border-white/20 text-white focus:outline-none focus:border-[#d81783] focus:ring-2 focus:ring-[#d81783]/40 transition-all shadow-inner"
              disabled={isVerifying || isSuccess}
            />
          ))}
        </div>

        {error && (
          <p className="text-xs text-rose-400 text-center mb-4 font-medium animate-pulse">{error}</p>
        )}

        {/* Verify CTA */}
        <button
          type="button"
          onClick={() => handleVerify()}
          disabled={isVerifying || isSuccess}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#d81783] to-[#ad1457] hover:from-[#e12a8f] hover:to-[#be1561] text-white font-bold text-sm shadow-[0_0_20px_rgba(216,23,131,0.5)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isSuccess ? (
            <>
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              <span>Verified! Redirecting...</span>
            </>
          ) : isVerifying ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              <span>Verifying Passcode...</span>
            </>
          ) : (
            <span>Verify & Continue</span>
          )}
        </button>

        {/* Resend & Fast fill */}
        <div className="flex items-center justify-between text-xs text-slate-400 mt-6 pt-4 border-t border-white/10">
          <div>
            {canResend ? (
              <button
                type="button"
                onClick={handleResend}
                className="text-[#d81783] hover:underline font-semibold flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Resend Code
              </button>
            ) : (
              <span>Resend code in <strong className="text-white">{timer}s</strong></span>
            )}
          </div>
          <button
            type="button"
            onClick={handleFastFillDemo}
            className="text-xs text-violet-300 hover:text-white hover:underline"
          >
            Fill Demo (882914)
          </button>
        </div>

        {/* 18+ Age Assurance Notice */}
        <div className="mt-6 flex items-start gap-2.5 p-3 rounded-xl bg-black/40 border border-white/10 text-[11px] text-slate-300">
          <ShieldCheck className="w-4 h-4 text-[#d81783] shrink-0 mt-0.5" />
          <p>
            By verifying, you confirm that you are <strong>18 years of age or older</strong> and agree to MILANLY’s Community Safety Guidelines and Terms of Service.
          </p>
        </div>

      </div>
    </div>
  );
};
