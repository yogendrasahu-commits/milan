// ====================================================================
// MILAN PLATFORM — SPATIAL TOP ISLAND STATUS BAR (VISIONOS / APPLE STYLE)
// Ultra-Modern, Floating Spatial Island with Zero Viewport Clutter:
// Left: 3D Logo + Mode Switcher | Center: Ambient Spatial Radar | Right: Notifications & Profile
// ====================================================================

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { RelationshipModeSwitcher } from './RelationshipModeSwitcher';
import { 
  Heart, 
  MessageCircle, 
  Compass, 
  MapPin, 
  PlaySquare, 
  Users, 
  User,
  Bell, 
  Moon, 
  Sun, 
  ShieldCheck, 
  Settings, 
  UserCheck, 
  LogOut, 
  Bot, 
  Building2, 
  Sparkles,
  HeartHandshake,
  Radio
} from 'lucide-react';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const { 
    currentUser, 
    isLoggedIn,
    theme, 
    toggleTheme, 
    notifications, 
    markAllNotificationsRead,
    conversations,
    logout
  } = useAppStore();

  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const unreadNotifsCount = notifications.filter((n) => !n.isRead).length;

  const auraBorderClass = 
    currentUser.profileAura === 'violet' 
      ? 'ring-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.5)]' 
      : currentUser.profileAura === 'emerald'
      ? 'ring-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.5)]'
      : currentUser.profileAura === 'champagne'
      ? 'ring-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.5)]'
      : 'ring-rose-400 shadow-[0_0_15px_rgba(225,91,126,0.5)]';

  return (
    <header className="sticky top-2 sm:top-4 z-40 w-full pointer-events-none px-3 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left Island: Brand Identity & Active Relationship Mode Pill */}
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3 p-1.5 sm:p-2 rounded-full spatial-top-island">
          <Link to="/" className="flex items-center gap-2 pl-1 group">
            <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-burgundy-800 via-rose-600 to-amber-500 flex items-center justify-center p-1.5 shadow-md shadow-rose-900/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 ring-1 ring-white/30">
              <img src="/logo.svg" alt="Milan" className="w-full h-full object-contain filter drop-shadow-xs" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-1 ring-white animate-pulse" />
            </div>
            <div className="hidden sm:block pr-1">
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-lg font-black tracking-tight bg-gradient-to-r from-white via-rose-200 to-amber-200 bg-clip-text text-transparent">
                  MILAN
                </span>
                <span className="text-[9px] font-black uppercase tracking-widest px-1.5 py-0.2 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  3D
                </span>
              </div>
            </div>
          </Link>

          {/* Active Relationship Mode Switcher Capsule */}
          <div className="border-l border-white/10 pl-2">
            <RelationshipModeSwitcher />
          </div>
        </div>

        {/* Center Island: Ambient Spatial Radar Beacon (Desktop / Large Viewports) */}
        <div className="pointer-events-auto hidden lg:flex items-center gap-2 px-4 py-2 rounded-full spatial-top-island text-xs font-semibold text-slate-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-slate-400">Radar:</span>
          <span className="text-white font-bold">DLF Cyber City, Gurugram</span>
          <span className="text-white/20">•</span>
          <span className="text-rose-300 font-medium">18 Active</span>
          <span className="text-white/20">•</span>
          <span className="bg-gradient-to-r from-amber-300 to-rose-400 bg-clip-text text-transparent font-bold">
            ✨ 96% Cosmic Harmony
          </span>
        </div>

        {/* Right Island: Theme, Notifications & User Profile Menu */}
        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-full spatial-top-island">
          
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            title="Toggle Theme"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-300" />}
          </button>

          {!isLoggedIn ? (
            <div className="flex items-center gap-1.5">
              <Link
                to="/login"
                className="px-3 py-1.5 rounded-full text-xs font-bold text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-rose-600 to-burgundy-700 hover:from-rose-500 hover:to-burgundy-600 text-white shadow-md hover:scale-105 active:scale-95 transition-all ring-1 ring-white/20"
              >
                Sign Up
              </Link>
            </div>
          ) : (
            <>
              {/* Notifications Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsNotifOpen(!isNotifOpen)}
                  className="relative p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                  title="Notifications"
                  aria-label="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  {unreadNotifsCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-slate-950 animate-ping" />
                  )}
                </button>

                {isNotifOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsNotifOpen(false)} />
                    <div className="absolute right-0 top-12 z-50 w-80 p-4 rounded-3xl spatial-sheet animate-in fade-in zoom-in-95 duration-150 text-white">
                      <div className="flex items-center justify-between pb-2 border-b border-white/10">
                        <span className="text-sm font-bold text-white">Notifications</span>
                        <button
                          onClick={markAllNotificationsRead}
                          className="text-xs text-rose-400 hover:underline"
                        >
                          Mark all read
                        </button>
                      </div>
                      <div className="divide-y divide-white/10 max-h-72 overflow-y-auto mt-2 scrollbar-none">
                        {notifications.length === 0 ? (
                          <p className="py-6 text-center text-xs text-slate-400">No new notifications</p>
                        ) : (
                          notifications.map((n) => (
                            <div key={n.id} className="py-2.5">
                              <p className="text-xs font-semibold text-white">{n.title}</p>
                              <p className="text-[11px] text-slate-400 mt-0.5">{n.body}</p>
                              <span className="text-[9px] text-slate-500 mt-1 block">{n.createdAt}</span>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* User Profile Capsule with Dynamic Aura Glow Ring */}
              <div className="relative">
                <button
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className={`flex items-center gap-2 p-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all ${auraBorderClass}`}
                  aria-label="User Profile Menu"
                >
                  <div className="relative w-7 h-7 rounded-full overflow-hidden">
                    <img
                      src={currentUser.avatarUrl}
                      alt={currentUser.displayName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="hidden lg:inline-block text-xs font-bold text-white pr-2">
                    {currentUser.displayName.split(' ')[0]}
                  </span>
                </button>

                {isProfileMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsProfileMenuOpen(false)} />
                    <div className="absolute right-0 top-12 z-50 w-68 p-3 rounded-3xl spatial-sheet animate-in fade-in zoom-in-95 duration-150 text-white">
                      <div className="p-3 bg-gradient-to-r from-rose-950/60 to-purple-950/60 border border-white/10 rounded-2xl mb-2">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-bold text-white">
                            {currentUser.displayName}
                          </p>
                          <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                            Diamond
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 truncate mt-0.5">
                          {currentUser.localityArea || currentUser.city}
                        </p>
                        <div className="flex items-center gap-1.5 mt-2 text-[11px] font-semibold text-emerald-400">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>{currentUser.enableMapDiscovery ? 'Radar Discovery Active' : 'Ghost Stealth Mode'}</span>
                        </div>
                      </div>

                      <div className="space-y-0.5 text-xs text-slate-200 font-medium">
                        <Link
                          to="/profile"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 transition-colors"
                        >
                          <UserCheck className="w-4 h-4 text-rose-400" />
                          <span>Profile & 3D Aura Studio</span>
                        </Link>
                        <Link
                          to="/matches"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 transition-colors"
                        >
                          <Heart className="w-4 h-4 text-rose-400" />
                          <span>Connections & Requests</span>
                        </Link>
                        <Link
                          to="/family-assisted"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 transition-colors"
                        >
                          <HeartHandshake className="w-4 h-4 text-amber-400" />
                          <span>Family-Assisted Matrimony</span>
                        </Link>
                        <Link
                          to="/ai-assistant"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 transition-colors"
                        >
                          <Bot className="w-4 h-4 text-purple-400" />
                          <span>AI Dating & Rizz Wingman</span>
                        </Link>
                        <Link
                          to="/community"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 transition-colors"
                        >
                          <Users className="w-4 h-4 text-indigo-400" />
                          <span>Community & Speed Events</span>
                        </Link>
                        <Link
                          to="/verification"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 transition-colors"
                        >
                          <ShieldCheck className="w-4 h-4 text-sky-400" />
                          <span>Trust & Verification (100% Free)</span>
                        </Link>
                        <Link
                          to="/admin"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 font-bold text-rose-300 transition-colors"
                        >
                          <Building2 className="w-4 h-4" />
                          <span>Admin Console</span>
                        </Link>
                        <Link
                          to="/settings"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 transition-colors"
                        >
                          <Settings className="w-4 h-4 text-slate-400" />
                          <span>Settings & Privacy</span>
                        </Link>
                      </div>

                      <div className="pt-2 mt-2 border-t border-white/10">
                        <button
                          onClick={() => {
                            setIsProfileMenuOpen(false);
                            logout();
                            navigate('/login');
                          }}
                          className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-950/40 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </>
          )}

        </div>
      </div>
    </header>
  );
};
