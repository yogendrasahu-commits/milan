// ====================================================================
// MILANLY PLATFORM — ADMINISTRATIVE CONTROL CENTER & GOVERNANCE
// Signature Milanly dark purple & hot-pink glassmorphism design.
// Complies with Section 15 of Specification:
// 1. Meaningful Analytics & User Satisfaction | 2. Verification Queue
// 3. Trust, Scam & Harassment Moderation | 4. Human Review & Appeals Queue
// 5. Suspicious Account Behavior Alerts | 6. Ethical Ads & Local Partners
// 7. Security Audit Logs | 8. Data Minimization & Retention Policies
// ====================================================================

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { 
  Building2, 
  Users, 
  ShieldCheck, 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  UserX, 
  Search, 
  FileText, 
  Lock, 
  Sparkles, 
  Heart, 
  Store, 
  Activity, 
  Plus, 
  Pause, 
  Play, 
  BadgeCheck,
  Scale,
  Radar,
  AlertTriangle,
  Clock,
  RotateCcw
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface VerificationSubmission {
  id: string;
  userId: string;
  userName: string;
  userCity: string;
  avatarUrl: string;
  documentType: 'Aadhaar Card' | 'Passport' | 'Driving License';
  documentNumberMasked: string;
  selfieUrl: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

interface SponsoredBusinessCampaign {
  id: string;
  title: string;
  category: 'Wedding Venue' | 'First Date Cafe' | 'Jewellery & Bridal' | 'Photography';
  partnerName: string;
  city: string;
  impressions: number;
  clicks: number;
  revenueGeneratedInr: number;
  isActive: boolean;
  bannerUrl: string;
}

interface AuditLogEntry {
  id: string;
  adminName: string;
  action: string;
  target: string;
  ipAddress: string;
  timestamp: string;
}

interface AccountAppeal {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  originalReason: string;
  userStatement: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

interface SuspiciousDetection {
  id: string;
  userId: string;
  userName: string;
  anomalyType: 'Rapid Request Spam' | 'Financial Solicitation Keywords' | 'Impossible Velocity Jump' | 'Repetitive Message Copy';
  riskScore: number;
  timestamp: string;
  actionTaken: 'Rate Limited' | 'Flagged for Review' | 'Temporary Freeze';
}

export const AdminDashboardPage: React.FC = () => {
  const {
    adminMetrics,
    reportedItems,
    resolveReport,
    banUser,
    verifyUserAccount,
    discoveryProfiles,
    addNotification,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<
    'analytics' | 'verification' | 'moderation' | 'appeals' | 'suspicious' | 'advertisements' | 'audit_logs' | 'settings'
  >('analytics');

  // Verification Queue State
  const [verificationQueue, setVerificationQueue] = useState<VerificationSubmission[]>([
    {
      id: 'ver_01',
      userId: 'prof_rohan_01',
      userName: 'Rohan Mehta',
      userCity: 'Mumbai',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
      documentType: 'Passport',
      documentNumberMasked: 'P****7891',
      selfieUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
      submittedAt: '15 mins ago',
      status: 'pending',
    },
    {
      id: 'ver_02',
      userId: 'prof_anjali_01',
      userName: 'Anjali Sharma',
      userCity: 'Delhi NCR',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      documentType: 'Aadhaar Card',
      documentNumberMasked: 'XXXX-XXXX-4512',
      selfieUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      submittedAt: '45 mins ago',
      status: 'pending',
    },
    {
      id: 'ver_03',
      userId: 'prof_sneha_01',
      userName: 'Sneha Kapoor',
      userCity: 'Gurgaon',
      avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80',
      documentType: 'Driving License',
      documentNumberMasked: 'DL-04****82',
      selfieUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80',
      submittedAt: '2 hours ago',
      status: 'pending',
    },
  ]);

  // Appeals Queue
  const [appeals, setAppeals] = useState<AccountAppeal[]>([
    {
      id: 'app_01',
      userId: 'usr_susp_892',
      userName: 'Varun Khanna',
      userEmail: 'varun.k@example.com',
      originalReason: 'Spam Rate Limit Exceeded (Sent 28 requests in 30 seconds)',
      userStatement: 'I apologize, my internet connection lagged and I clicked multiple times repeatedly. I respect all community rules and wish to have my account restored.',
      submittedAt: '35 mins ago',
      status: 'pending',
    },
    {
      id: 'app_02',
      userId: 'usr_susp_411',
      userName: 'Aditya Oberoi',
      userEmail: 'aditya.o@example.com',
      originalReason: 'Automated Keyword Flag (Shared freelance web design link)',
      userStatement: 'My match asked about my design portfolio and I sent my GitHub/Behance link. Was not soliciting commercial services on Milanly.',
      submittedAt: '3 hours ago',
      status: 'pending',
    },
  ]);

  // Suspicious Behavior Alerts
  const [suspiciousAlerts, setSuspiciousAlerts] = useState<SuspiciousDetection[]>([
    {
      id: 'anom_01',
      userId: 'usr_bot_910',
      userName: 'QuickDateBot_X',
      anomalyType: 'Rapid Request Spam',
      riskScore: 92,
      timestamp: '12 mins ago',
      actionTaken: 'Rate Limited',
    },
    {
      id: 'anom_02',
      userId: 'usr_scam_302',
      userName: 'CryptoTrader_Global',
      anomalyType: 'Financial Solicitation Keywords',
      riskScore: 98,
      timestamp: '28 mins ago',
      actionTaken: 'Temporary Freeze',
    },
    {
      id: 'anom_03',
      userId: 'usr_spoof_118',
      userName: 'Karan Malhotra',
      anomalyType: 'Impossible Velocity Jump',
      riskScore: 84,
      timestamp: '1 hour ago',
      actionTaken: 'Flagged for Review',
    },
  ]);

  // Sponsored Business Campaigns
  const [campaigns, setCampaigns] = useState<SponsoredBusinessCampaign[]>([
    {
      id: 'camp_01',
      title: 'Taj Falaknuma Palace — Royal Matrimonial Destination',
      category: 'Wedding Venue',
      partnerName: 'Taj Hotels & Resorts',
      city: 'Hyderabad / Pan-India',
      impressions: 48500,
      clicks: 2940,
      revenueGeneratedInr: 245000,
      isActive: true,
      bannerUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop&q=80',
    },
    {
      id: 'camp_02',
      title: 'Blue Tokai Coffee Roasters — Milanly Verified First Date Cafes',
      category: 'First Date Cafe',
      partnerName: 'Blue Tokai Roasters',
      city: 'Delhi, Mumbai & Bangalore',
      impressions: 72100,
      clicks: 4830,
      revenueGeneratedInr: 180000,
      isActive: true,
      bannerUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80',
    },
    {
      id: 'camp_03',
      title: 'Sabyasachi Heritage Bridal Wear',
      category: 'Jewellery & Bridal',
      partnerName: 'Sabyasachi Couture',
      city: 'Pan-India',
      impressions: 34200,
      clicks: 1980,
      revenueGeneratedInr: 320000,
      isActive: true,
      bannerUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&auto=format&fit=crop&q=80',
    },
  ]);

  // Security Audit Logs
  const [auditLogs] = useState<AuditLogEntry[]>([
    {
      id: 'log_01',
      adminName: 'SuperAdmin (Yogendra)',
      action: 'APPROVED_ID_VERIFICATION',
      target: 'User: Anjali Sharma (prof_anjali_01)',
      ipAddress: '103.21.244.12',
      timestamp: 'Today at 16:24 IST',
    },
    {
      id: 'log_02',
      adminName: 'SuperAdmin (Yogendra)',
      action: 'RESOLVED_REPORTED_USER',
      target: 'Report #rep_8891 (Flagged False Positive)',
      ipAddress: '103.21.244.12',
      timestamp: 'Today at 15:40 IST',
    },
    {
      id: 'log_03',
      adminName: 'SafetyBot v3',
      action: 'BLOCKED_SUSPICIOUS_IP',
      target: 'IP: 185.220.101.4 (Bot Pattern)',
      ipAddress: 'Internal System Gateway',
      timestamp: 'Today at 14:10 IST',
    },
  ]);

  const handleApproveVerification = (sub: VerificationSubmission) => {
    setVerificationQueue(prev =>
      prev.map(item => item.id === sub.id ? { ...item, status: 'approved' } : item)
    );
    verifyUserAccount(sub.userId);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#38bdf8', '#0ea5e9', '#0284c7'],
    });
    addNotification({
      title: '✓ Profile Verified & Badge Granted',
      body: `${sub.userName}'s identity was verified. Blue Verification Badge activated.`,
      type: 'system',
    });
  };

  const handleRejectVerification = (sub: VerificationSubmission) => {
    setVerificationQueue(prev =>
      prev.map(item => item.id === sub.id ? { ...item, status: 'rejected' } : item)
    );
    addNotification({
      title: 'Verification Request Rejected',
      body: `Notification sent to ${sub.userName} to resubmit valid government identification.`,
      type: 'system',
    });
  };

  const handleApproveAppeal = (appeal: AccountAppeal) => {
    setAppeals(prev =>
      prev.map(a => a.id === appeal.id ? { ...a, status: 'approved' } : a)
    );
    addNotification({
      title: '✓ Appeal Approved & Account Restored',
      body: `${appeal.userName}'s appeal was approved. Full access restored.`,
      type: 'system',
    });
  };

  const handleRejectAppeal = (appeal: AccountAppeal) => {
    setAppeals(prev =>
      prev.map(a => a.id === appeal.id ? { ...a, status: 'rejected' } : a)
    );
    addNotification({
      title: 'Appeal Rejected',
      body: `${appeal.userName}'s suspension upheld following human review.`,
      type: 'system',
    });
  };

  const toggleCampaign = (id: string) => {
    setCampaigns(prev =>
      prev.map(c => c.id === id ? { ...c, isActive: !c.isActive } : c)
    );
  };

  const totalAdRevenue = campaigns.reduce((acc, c) => acc + c.revenueGeneratedInr, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 min-h-[calc(100vh-4rem)]">
      
      {/* 1. Admin Header */}
      <div className="mb-6 p-6 rounded-3xl bg-gradient-to-r from-[#210534]/95 via-[#31094d]/90 to-[#190428]/95 border border-[#ff2d75]/30 shadow-[0_0_30px_rgba(255,45,117,0.15)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#ff2d75] mb-1">
            <Building2 className="w-4 h-4" />
            <span>Milanly Governance Console • Super Admin</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-white tracking-tight">
            Administrative Control Center
          </h1>
          <p className="text-xs text-pink-200/80 mt-1">
            100% Free platform governance: Ethical ads & local businesses, verification queue, trust & safety.
          </p>
        </div>

        {/* Status Pill */}
        <div className="px-4 py-2.5 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center gap-2.5 self-start md:self-auto">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <div>
            <span className="text-[10px] text-emerald-300 uppercase font-bold tracking-wider block">System Status</span>
            <span className="text-xs font-black text-white">All 26 Services Nominal</span>
          </div>
        </div>
      </div>

      {/* 2. Admin Navigation Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-white/10 pb-3">
        {[
          { id: 'analytics', label: 'Meaningful Analytics' },
          { id: 'verification', label: `Verification Queue (${verificationQueue.filter(v => v.status === 'pending').length})` },
          { id: 'moderation', label: `Moderation (${reportedItems.filter(r => r.status === 'pending').length})` },
          { id: 'appeals', label: `User Appeals (${appeals.filter(a => a.status === 'pending').length})` },
          { id: 'suspicious', label: `Suspicious Behavior (${suspiciousAlerts.length})` },
          { id: 'advertisements', label: 'Ethical Ads & Local Partners' },
          { id: 'audit_logs', label: 'Security Audit Logs' },
          { id: 'settings', label: 'DPDPA 2023 & Retention Rules' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white shadow-[0_0_15px_rgba(255,45,117,0.4)] scale-102'
                : 'text-slate-300 hover:text-white bg-white/5 border border-white/5'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 3. Tab Contents */}

      {/* TAB 1: MEANINGFUL ANALYTICS & ETHICAL METRICS */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          {/* Top KPI Cards (Meaningful Quality Metrics, not addictive doomscrolling) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/25 shadow-lg">
              <span className="text-[10px] font-bold uppercase tracking-wider text-pink-300/70 block mb-1">
                Total Registered Users
              </span>
              <span className="text-2xl sm:text-3xl font-black text-white">
                {adminMetrics.totalUsers.toLocaleString()}
              </span>
              <span className="text-[10px] text-emerald-400 font-bold block mt-1">
                +18.4% month-over-month
              </span>
            </div>

            <div className="p-5 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/25 shadow-lg">
              <span className="text-[10px] font-bold uppercase tracking-wider text-pink-300/70 block mb-1">
                Mutual Connection Rate
              </span>
              <span className="text-2xl sm:text-3xl font-black text-[#ff2d75]">
                94.2%
              </span>
              <span className="text-[10px] text-pink-200/60 block mt-1">
                High mutual intent matches
              </span>
            </div>

            <div className="p-5 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/25 shadow-lg">
              <span className="text-[10px] font-bold uppercase tracking-wider text-pink-300/70 block mb-1">
                Quality Conversations
              </span>
              <span className="text-2xl sm:text-3xl font-black text-purple-400">
                12,410
              </span>
              <span className="text-[10px] text-emerald-400 font-bold block mt-1">
                Exchanges exceeding 5+ messages
              </span>
            </div>

            <div className="p-5 rounded-3xl bg-[#1d052d]/90 border border-emerald-500/30 shadow-lg">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 block mb-1">
                Ad & Partner Revenue (INR)
              </span>
              <span className="text-2xl sm:text-3xl font-black text-emerald-400">
                ₹{(totalAdRevenue / 100000).toFixed(2)} Lakhs
              </span>
              <span className="text-[10px] text-emerald-200/70 block mt-1">
                100% Free Users • Zero Subscriptions
              </span>
            </div>
          </div>

          {/* Ethical Metrics Sub-Row: User Satisfaction & Non-Addictive Design */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-3xl bg-white/5 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-white">Net Promoter / User Satisfaction</span>
                <span className="text-sm font-black text-amber-300">★ 4.8 / 5.0</span>
              </div>
              <p className="text-[11px] text-slate-400">
                96% of surveyed members report finding genuine connections without algorithmic exhaustion.
              </p>
            </div>

            <div className="p-4 rounded-3xl bg-white/5 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-white">Safety Incident Resolution Time</span>
                <span className="text-sm font-black text-emerald-400">12.4 Minutes</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Human safety officers review scam and harassment complaints 24/7 with immediate response times.
              </p>
            </div>

            <div className="p-4 rounded-3xl bg-white/5 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-white">Non-Addictive Design Pledge</span>
                <span className="text-xs font-black text-sky-400">ENFORCED</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Zero infinite doom-scrolling, no artificial notification spam, and no dopamine manipulation.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VERIFICATION QUEUE */}
      {activeTab === 'verification' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#ff2d75]" />
              <span>Pending Government ID & Live Selfie Submissions</span>
            </h3>
            <span className="text-xs text-pink-300/70">
              Only verified identities receive the Blue Verified Profile Badge.
            </span>
          </div>

          {verificationQueue.filter(v => v.status === 'pending').length === 0 ? (
            <div className="p-8 text-center bg-[#1d052d]/80 rounded-3xl border border-[#ff2d75]/20 text-xs text-slate-400">
              All identity verification submissions have been reviewed!
            </div>
          ) : (
            verificationQueue.filter(v => v.status === 'pending').map((sub) => (
              <div
                key={sub.id}
                className="p-5 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/25 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <img src={sub.avatarUrl} alt={sub.userName} className="w-14 h-14 rounded-2xl object-cover border-2 border-[#ff2d75]/40" />
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <span>{sub.userName}</span>
                      <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-bold">
                        {sub.userCity}
                      </span>
                    </h4>
                    <p className="text-xs text-pink-200/70 mt-0.5">
                      Submitted: <strong>{sub.documentType}</strong> ({sub.documentNumberMasked}) • {sub.submittedAt}
                    </p>
                    <span className="text-[10px] text-emerald-400 font-bold block mt-1">
                      Live Selfie Match Confidence: 99.2% (Facial Biometric Verified)
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end md:self-auto">
                  <button
                    onClick={() => handleRejectVerification(sub)}
                    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-rose-500/20 text-rose-300 text-xs font-bold transition-all flex items-center gap-1.5"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Reject</span>
                  </button>
                  <button
                    onClick={() => handleApproveVerification(sub)}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white text-xs font-bold shadow-[0_0_15px_rgba(14,165,233,0.4)] hover:shadow-[0_0_20px_rgba(14,165,233,0.6)] transition-all flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Approve & Grant Badge</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 3: MODERATION & REPORTS */}
      {activeTab === 'moderation' && (
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#ff2d75]" />
            <span>Active Reports & Content Moderation</span>
          </h3>

          {reportedItems.length === 0 ? (
            <div className="p-8 text-center bg-[#1d052d]/80 rounded-3xl border border-[#ff2d75]/20 text-xs text-slate-400">
              No pending reports in queue. All community interactions safe and compliant!
            </div>
          ) : (
            reportedItems.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/25 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 border border-rose-500/40 text-rose-300 uppercase">
                      {item.reason}
                    </span>
                    <h4 className="text-xs font-bold text-white">Target User: {item.userName}</h4>
                  </div>
                  <p className="text-xs text-pink-200/70">Complaint Details: "{item.details}"</p>
                  <span className="text-[10px] text-slate-400 block mt-1">Status: {item.status}</span>
                </div>

                <div className="flex items-center gap-2 self-end md:self-auto">
                  <button
                    onClick={() => resolveReport(item.id)}
                    className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-slate-300 hover:bg-white/10"
                  >
                    Dismiss Report
                  </button>
                  <button
                    onClick={() => banUser(item.userId)}
                    className="px-4 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <UserX className="w-3.5 h-3.5" />
                    <span>Ban User Account</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 4: HUMAN REVIEW & USER APPEALS QUEUE */}
      {activeTab === 'appeals' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Scale className="w-4 h-4 text-amber-400" />
                <span>Human Review & Account Appeals</span>
              </h3>
              <p className="text-xs text-pink-200/70 mt-0.5">
                Review formal user appeals following suspensions or algorithmic rate limits.
              </p>
            </div>
            <span className="text-xs text-amber-300 font-bold">
              {appeals.filter(a => a.status === 'pending').length} Pending Human Review
            </span>
          </div>

          {appeals.filter(a => a.status === 'pending').length === 0 ? (
            <div className="p-8 text-center bg-[#1d052d]/80 rounded-3xl border border-[#ff2d75]/20 text-xs text-slate-400">
              No pending user appeals in queue.
            </div>
          ) : (
            appeals.filter(a => a.status === 'pending').map((appeal) => (
              <div
                key={appeal.id}
                className="p-5 rounded-3xl bg-[#1d052d]/90 border border-amber-500/30 shadow-lg space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{appeal.userName}</h4>
                    <span className="text-xs text-slate-400 font-mono">({appeal.userEmail})</span>
                  </div>
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {appeal.submittedAt}
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300">
                  <strong>Original Action Trigger:</strong> {appeal.originalReason}
                </div>

                <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-xs text-slate-200">
                  <strong className="text-pink-300 block mb-1">User's Appeal Statement:</strong>
                  "{appeal.userStatement}"
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
                  <button
                    onClick={() => handleRejectAppeal(appeal)}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-rose-500/20 text-rose-300 text-xs font-bold transition-all flex items-center gap-1.5"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Uphold Suspension</span>
                  </button>
                  <button
                    onClick={() => handleApproveAppeal(appeal)}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold shadow-md hover:scale-102 transition-all flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Approve Appeal & Restore Account</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 5: SUSPICIOUS ACCOUNT BEHAVIOR ALERTS */}
      {activeTab === 'suspicious' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Radar className="w-4 h-4 text-rose-400" />
                <span>Suspicious Behavior & Anomaly Detections</span>
              </h3>
              <p className="text-xs text-pink-200/70 mt-0.5">
                Automated heuristics monitoring spam bursts, financial solicitations, and location velocity spoofing.
              </p>
            </div>
            <span className="text-xs text-rose-400 font-bold">
              {suspiciousAlerts.length} Active Anomaly Signals
            </span>
          </div>

          <div className="space-y-3">
            {suspiciousAlerts.map((alert) => (
              <div
                key={alert.id}
                className="p-4 rounded-2xl bg-[#1d052d]/90 border border-rose-500/30 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold text-xs shrink-0">
                    {alert.riskScore}%
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white flex items-center gap-2">
                      <span>{alert.userName}</span>
                      <span className="text-[10px] font-mono text-slate-400">({alert.userId})</span>
                    </h4>
                    <p className="text-xs text-rose-300 font-medium mt-0.5">{alert.anomalyType}</p>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{alert.timestamp}</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {alert.actionTaken}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: ETHICAL ADS & SPONSORED LOCAL BUSINESSES */}
      {activeTab === 'advertisements' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Store className="w-4 h-4 text-[#ff2d75]" />
                <span>Sponsored Local Businesses & Brand Partnerships</span>
              </h3>
              <p className="text-xs text-pink-200/70 mt-0.5">
                Clearly labelled non-intrusive sponsor cards in discover & local guides. Never placed inside private chats.
              </p>
            </div>

            <button
              onClick={() => {
                addNotification({
                  title: '✨ Campaign Wizard Opened',
                  body: 'New ethical sponsor onboarding modal triggered.',
                  type: 'system',
                });
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white text-xs font-bold flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Partner Campaign</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {campaigns.map((camp) => (
              <div
                key={camp.id}
                className="rounded-3xl overflow-hidden bg-[#1d052d]/90 border border-[#ff2d75]/25 shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-36 w-full">
                    <img src={camp.bannerUrl} alt={camp.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1d052d] via-transparent to-black/40" />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[9px] font-bold text-white border border-white/10 uppercase">
                      Sponsored • {camp.category}
                    </span>
                    <span className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-[9px] font-bold ${camp.isActive ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-300'}`}>
                      {camp.isActive ? 'Active' : 'Paused'}
                    </span>
                  </div>

                  <div className="p-4 space-y-2">
                    <h4 className="text-xs font-bold text-white line-clamp-1">{camp.title}</h4>
                    <p className="text-[11px] text-pink-200/70">{camp.partnerName} • {camp.city}</p>
                    
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5">
                      <div className="p-2 rounded-xl bg-white/5 text-center">
                        <span className="text-[10px] text-slate-400 block">Impressions</span>
                        <span className="text-xs font-black text-white">{camp.impressions.toLocaleString()}</span>
                      </div>
                      <div className="p-2 rounded-xl bg-white/5 text-center">
                        <span className="text-[10px] text-slate-400 block">Revenue</span>
                        <span className="text-xs font-black text-emerald-400">₹{(camp.revenueGeneratedInr / 1000).toFixed(0)}k</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <button
                    onClick={() => toggleCampaign(camp.id)}
                    className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white flex items-center justify-center gap-1.5 transition-all"
                  >
                    {camp.isActive ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
                    <span>{camp.isActive ? 'Pause Campaign' : 'Activate Campaign'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 7: SECURITY AUDIT LOGS */}
      {activeTab === 'audit_logs' && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#ff2d75]" />
            <span>Immutable Administrative Security Audit Trail</span>
          </h3>

          <div className="space-y-2">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="p-4 rounded-2xl bg-[#1d052d]/90 border border-[#ff2d75]/20 flex items-center justify-between gap-4 font-mono text-xs"
              >
                <div>
                  <div className="flex items-center gap-2 text-pink-300 font-bold">
                    <span className="text-white">{log.adminName}</span>
                    <span>•</span>
                    <span className="text-[#ff2d75]">{log.action}</span>
                  </div>
                  <span className="text-slate-300 text-[11px] block mt-0.5">{log.target}</span>
                </div>
                <div className="text-right text-[10px] text-slate-400">
                  <span>{log.ipAddress}</span>
                  <span className="block">{log.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 8: DPDPA 2023 & DATA MINIMIZATION RETENTION RULES */}
      {activeTab === 'settings' && (
        <div className="p-6 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/25 space-y-4">
          <div className="flex items-center gap-2 text-[#ff2d75] text-xs font-bold uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>India Digital Personal Data Protection Act 2023 Compliance</span>
          </div>
          <h3 className="text-sm font-bold text-white">Data Minimization & Automated Purge Schedules</h3>
          
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5">
              <div>
                <span className="font-bold text-white block">Identity Document Auto-Expunge (30 Days)</span>
                <span className="text-pink-200/70 text-[11px]">All uploaded Aadhaar/Passport raw image copies purged permanently 30 days post-verification</span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-black">AUTOMATED PURGE</span>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5">
              <div>
                <span className="font-bold text-white block">Account Erasure 30-Day Recovery Window</span>
                <span className="text-pink-200/70 text-[11px]">User deletion requests maintain 30-day grace period, then zero-trace permanent wipe across all tables</span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-black">ACTIVE</span>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5">
              <div>
                <span className="font-bold text-white block">Approximate Geolocation Fuzzing (1.5km)</span>
                <span className="text-pink-200/70 text-[11px]">Zero raw home coordinates stored; coordinates fuzzed with random Gaussian jitter</span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-black">ACTIVE</span>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5">
              <div>
                <span className="font-bold text-white block">Mandatory 18+ Legal Age Assurance Gate</span>
                <span className="text-pink-200/70 text-[11px]">Real-time DOB age calculation blocks any minor under 18 years from account registration</span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-black">ENFORCED</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
