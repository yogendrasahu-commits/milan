// ====================================================================
// MILANLY V4.0 — NOTIFICATIONS HUB (Page 30)
// Centralized notification management with category tabs & actionable click-throughs
// ====================================================================

import React, { useState } from 'react';
import { 
  Bell, 
  Heart, 
  MessageCircle, 
  Users, 
  ShieldCheck, 
  Check, 
  Trash2, 
  Sparkles, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const NotificationsPage: React.FC = () => {
  const { notifications, markAllNotificationsRead } = useAppStore();
  const [filterType, setFilterType] = useState<'all' | 'match' | 'message' | 'system'>('all');

  const filteredNotifs = notifications.filter((n) => {
    if (filterType === 'all') return true;
    return n.type === filterType;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'match':
        return <Heart className="w-4 h-4 text-[#d81783]" />;
      case 'message':
        return <MessageCircle className="w-4 h-4 text-violet-400" />;
      case 'call':
        return <Sparkles className="w-4 h-4 text-amber-400" />;
      default:
        return <ShieldCheck className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div className="min-h-screen milanly-bg py-8 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d81783] mb-1">
              <Bell className="w-4 h-4" /> Activity Center
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">Notifications</h1>
            <p className="text-xs text-slate-300">Stay updated on connection requests, matches, family suggestions, and messages.</p>
          </div>

          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold flex items-center gap-1.5 transition-all self-start sm:self-center"
          >
            <Check className="w-4 h-4 text-emerald-400" /> Mark All as Read
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: 'all', label: 'All Notifications' },
            { id: 'match', label: 'Connections & Matches' },
            { id: 'message', label: 'Messages' },
            { id: 'system', label: 'Security & System' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                filterType === tab.id
                  ? 'bg-[#d81783] text-white shadow-[0_0_12px_rgba(216,23,131,0.5)]'
                  : 'bg-black/40 text-slate-400 hover:text-white border border-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifs.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-black/40 border border-white/10">
              <Bell className="w-12 h-12 text-slate-500 mx-auto mb-3" />
              <h3 className="text-base font-bold text-white">No Notifications in this filter</h3>
              <p className="text-xs text-slate-400 mt-1">You are all caught up!</p>
            </div>
          ) : (
            filteredNotifs.map((notif) => (
              <div
                key={notif.id}
                className={`p-4 rounded-2xl border transition-all flex items-start gap-4 ${
                  notif.isRead
                    ? 'bg-black/30 border-white/10 text-slate-300'
                    : 'bg-[#26113d]/90 border-[#d81783]/40 shadow-lg text-white'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  {getIcon(notif.type)}
                </div>

                <div className="flex-1 space-y-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-white">{notif.title}</h4>
                    <span className="text-[10px] text-slate-400">{notif.createdAt}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{notif.body}</p>
                </div>

                {!notif.isRead && (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#d81783] ring-4 ring-[#d81783]/20 shrink-0 mt-2" />
                )}
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
