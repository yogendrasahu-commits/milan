// ====================================================================
// MILANLY PLATFORM — SIGNATURE 3D NEXT-GEN HEADER & NAVIGATION
// Pixel-perfect implementation matching the Milanly reference design:
// 1. Brand Logo: Hot-pink heart + Milanly ("Connect. Love. Belong.")
// 2. Center: 3D Grouped Navigation Dock (All 12 icons with 3D bevels & badges, labels hidden)
// 3. Search: Rounded 3D pill ("Search people, interests, or cities...") + purple search button
// 4. Right: Virtual Gift, ((•)) Live pill, User Avatar, and 3D Hamburger Menu
// 5. Right-Side Drawer: Modern next-gen 3D slide-out panel with full options
// ====================================================================

import React, { useState } from 'react';
import { Link, useNavigate, useLocation, NavLink } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { 
  Search, 
  Sparkles, 
  Gift, 
  Radio, 
  Heart, 
  User, 
  Settings, 
  ShieldCheck, 
  LogOut, 
  X, 
  Users, 
  Award,
  Sun,
  Moon,
  Menu,
  Home,
  Compass,
  MapPin,
  Camera,
  MessageCircle,
  Bell,
  HelpCircle,
  Crown,
  Check,
  ChevronRight
} from 'lucide-react';
import { WeeklyMatchSummaryModal } from '../modals/WeeklyMatchSummaryModal';

interface MilanlyHeaderProps {
  onSearch?: (query: string) => void;
  onLiveClick?: () => void;
}

export const MilanlyHeader: React.FC<MilanlyHeaderProps> = ({ onSearch, onLiveClick }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, theme, toggleTheme, logout, conversations, notifications } = useAppStore();

  const [searchVal, setSearchVal] = useState('');
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isGiftsModalOpen, setIsGiftsModalOpen] = useState(false);
  const [isWeeklySummaryOpen, setIsWeeklySummaryOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const unreadMessagesCount = conversations.reduce((acc, c) => acc + (c.unreadCount || 0), 0) || 1;
  const unreadNotifsCount = notifications.filter((n) => !n.isRead).length || 1;

  // Full 12 Navigation Items
  const navItems = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/discover', label: 'Discover', icon: Compass },
    { to: '/map', label: 'Map', icon: MapPin },
    { to: '/reels', label: 'Stories', icon: Camera, badge: 12 },
    { to: '/matches', label: 'Matches', icon: Heart },
    { to: '/messages', label: 'Messages', icon: MessageCircle, badge: unreadMessagesCount },
    { to: '/notifications', label: 'Notifications', icon: Bell, badge: unreadNotifsCount },
    { to: '/community', label: 'Communities', icon: Users },
    { to: '/events', label: 'Live Events', icon: Sparkles },
    { to: '/profile', label: 'My Profile', icon: User },
    { to: '/settings', label: 'Settings', icon: Settings },
    { to: '/help', label: 'Help & Support', icon: HelpCircle },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) onSearch(searchVal);
  };

  const isItemActive = (to: string) => {
    if (to === '/') {
      return location.pathname === '/' || location.pathname === '/dashboard';
    }
    return location.pathname.startsWith(to);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full h-16 px-3 sm:px-6 bg-[#0f031b]/95 backdrop-blur-2xl border-b border-[#ff2d75]/25 flex items-center justify-between gap-2 shadow-[0_6px_30px_rgba(0,0,0,0.7)] transition-all">
        
        {/* 1. Left: Brand Identity (Milanly Logo) */}
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <div className="relative flex items-center justify-center">
            {/* Glowing 3D heart icon */}
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#ff2d75] via-[#ff4d94] to-[#c2185b] flex items-center justify-center shadow-[0_0_15px_rgba(255,45,117,0.75),inset_0_1px_1px_rgba(255,255,255,0.4)] group-hover:scale-105 transition-transform">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#ff2d75] ring-2 ring-[#0f031b] animate-ping" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-0.5 leading-none">
              Milan<span className="text-[#ff2d75]">ly</span>
            </span>
            <span className="text-[9px] font-semibold tracking-wider text-[#ff6699] mt-0.5 hidden xs:block">
              Connect. Love. Belong.
            </span>
          </div>
        </Link>

        {/* 2. Center: 3D Next-Gen Grouped Header Navigation Dock */}
        <div className="hidden lg:flex items-center">
          <nav className="flex items-center gap-1 p-1 rounded-2xl bg-gradient-to-r from-[#1b052d]/95 via-[#290745]/95 to-[#1b052d]/95 border border-[#ff2d75]/35 shadow-[0_4px_20px_rgba(0,0,0,0.6),inset_0_1px_2px_rgba(255,255,255,0.15)] backdrop-blur-xl">
            {navItems.map((item) => {
              const active = isItemActive(item.to);
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  title={item.label}
                  className={`relative p-2 rounded-xl transition-all duration-200 group flex items-center justify-center ${
                    active
                      ? 'bg-gradient-to-tr from-[#ff2d75] to-[#c2185b] text-white shadow-[0_0_16px_rgba(255,45,117,0.85),inset_0_1px_1px_rgba(255,255,255,0.4)] scale-105 border border-white/30'
                      : 'text-slate-300 hover:text-white hover:bg-white/10 hover:shadow-[0_0_12px_rgba(255,45,117,0.35)]'
                  }`}
                >
                  <Icon className="w-4 h-4 transition-transform group-hover:scale-110" />

                  {/* Notification Badge */}
                  {item.badge !== undefined && (
                    <span className="absolute -top-1.5 -right-1.5 px-1 min-w-[16px] h-4 rounded-full bg-gradient-to-r from-[#ff0055] to-[#ff2d75] text-[9px] font-black text-white flex items-center justify-center shadow-[0_0_8px_rgba(255,0,85,0.9),inset_0_1px_1px_rgba(255,255,255,0.5)] border border-white/20 animate-pulse">
                      {item.badge}
                    </span>
                  )}

                  {/* 3D Tooltip on Hover */}
                  <span className="absolute -bottom-8 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none px-2 py-0.5 rounded-lg bg-[#180426] border border-[#ff2d75]/40 text-[10px] font-bold text-pink-200 whitespace-nowrap shadow-[0_4px_12px_rgba(0,0,0,0.7)] z-50">
                    {item.label}
                  </span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* 3. Center Search: 3D Rounded Pill */}
        <form 
          onSubmit={handleSearchSubmit}
          className="w-36 lg:w-44 xl:w-52 shrink-0 hidden md:flex items-center mx-1.5"
        >
          <div className="w-full relative flex items-center rounded-full bg-[#1e0631]/90 border border-[#ff2d75]/35 hover:border-[#ff2d75]/70 transition-colors shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] px-2.5 py-1">
            <Search className="w-3 h-3 text-slate-400 shrink-0 ml-0.5" />
            <input
              type="text"
              value={searchVal}
              onChange={(e) => {
                setSearchVal(e.target.value);
                if (onSearch) onSearch(e.target.value);
              }}
              placeholder="Search..."
              className="flex-1 bg-transparent px-2 text-[11px] text-white placeholder-slate-400 outline-none font-medium"
            />
            {searchVal && (
              <button
                type="button"
                onClick={() => {
                  setSearchVal('');
                  if (onSearch) onSearch('');
                }}
                className="p-0.5 text-slate-400 hover:text-white mr-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="submit"
              className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#ff2d75] via-[#a80860] to-[#6a0dad] hover:from-[#ff4d94] hover:to-[#8e24aa] flex items-center justify-center text-white shadow-xs transition-all shrink-0 hover:scale-105 active:scale-95"
              title="Search"
            >
              <Search className="w-2.5 h-2.5" />
            </button>
          </div>
        </form>

        {/* 4. Right: Action Buttons, User Avatar & Hamburger Menu */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          
          {/* Virtual Gift Box */}
          <div className="relative">
            <button
              onClick={() => setIsGiftsModalOpen(!isGiftsModalOpen)}
              className="p-2 rounded-xl bg-[#220638]/80 hover:bg-[#ff2d75]/20 border border-[#ff2d75]/30 text-pink-300 hover:text-white transition-all shadow-[0_2px_8px_rgba(0,0,0,0.4)] hover:scale-105"
              title="Virtual Gifts"
            >
              <Gift className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#ff2d75] text-[9px] font-bold text-white flex items-center justify-center shadow-[0_0_8px_rgba(255,45,117,0.8)] border border-white/20">
                1
              </span>
            </button>

            {isGiftsModalOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsGiftsModalOpen(false)} />
                <div className="absolute right-0 top-12 z-50 w-72 p-4 rounded-3xl bg-[#1c072e] border border-[#ff2d75]/40 shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-white animate-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between pb-2 border-b border-[#ff2d75]/20">
                    <span className="text-xs font-bold text-pink-200">Virtual Gifts Sent to You</span>
                    <span className="text-[10px] text-pink-400 font-bold">1 New</span>
                  </div>
                  <div className="py-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#ff2d75]/20 border border-[#ff2d75]/40 flex items-center justify-center text-xl">
                      🌹
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">Red Velvet Rose</p>
                      <p className="text-[10px] text-slate-300">From Rohan Mehta • Just now</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setIsGiftsModalOpen(false);
                      navigate('/gifts');
                    }}
                    className="w-full mt-2 py-1.5 rounded-xl bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white text-[11px] font-bold text-center block shadow-md hover:opacity-90"
                  >
                    Send Free Virtual Gifts →
                  </button>
                </div>
              </>
            )}
          </div>

          {/* ((•)) Live Pill Button */}
          <button
            onClick={() => {
              if (onLiveClick) onLiveClick();
              else navigate('/speed-chemistry');
            }}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#ff2d75] to-[#c2185b] hover:from-[#ff4d94] hover:to-[#e91e63] text-white text-xs font-black shadow-[0_0_16px_rgba(255,45,117,0.7),inset_0_1px_1px_rgba(255,255,255,0.3)] flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95"
            title="Speed Dating Live Lobby"
          >
            <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            <span className="hidden xs:inline">((•)) Live</span>
          </button>

          {/* User Avatar with Glowing Pink Ring */}
          <div className="relative">
            <button
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              className="relative w-9 h-9 rounded-full ring-2 ring-[#ff2d75] shadow-[0_0_12px_rgba(255,45,117,0.5)] overflow-hidden cursor-pointer hover:scale-105 transition-transform"
              title="User Profile Menu"
            >
              <img
                src={currentUser?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
                alt={currentUser?.displayName || 'User'}
                className="w-full h-full object-cover"
              />
            </button>

            {isProfileMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsProfileMenuOpen(false)} />
                <div className="absolute right-0 top-12 z-50 w-64 p-3 rounded-3xl bg-[#1c072e] border border-[#ff2d75]/40 shadow-[0_25px_60px_rgba(0,0,0,0.9)] text-white animate-in zoom-in-95 duration-150">
                  <div className="p-3 bg-gradient-to-r from-[#ff2d75]/20 to-[#99004d]/20 border border-[#ff2d75]/30 rounded-2xl mb-2">
                    <p className="text-xs font-black text-white">{currentUser?.displayName || 'User'}</p>
                    <p className="text-[10px] text-pink-300 truncate">{currentUser?.localityArea || currentUser?.city || 'India'}</p>
                    <span className="inline-block mt-1 text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      ✓ Verified Profile
                    </span>
                  </div>

                  <div className="space-y-1 text-xs font-semibold text-slate-200">
                    <button
                      onClick={() => {
                        toggleTheme();
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/10 transition-colors text-left"
                    >
                      <div className="flex items-center gap-2.5">
                        {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-violet-300" />}
                        <span>{theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
                      </div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-white/10 text-slate-300 uppercase">{theme}</span>
                    </button>

                    <button
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        setIsWeeklySummaryOpen(true);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 transition-colors text-left text-amber-300"
                    >
                      <Award className="w-4 h-4" />
                      <span>Weekly Match Summary</span>
                    </button>

                    <Link
                      to="/ai-assistant"
                      onClick={() => setIsProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 transition-colors text-pink-300"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>AI Matchmaker Studio</span>
                    </Link>

                    <Link
                      to="/profile"
                      onClick={() => setIsProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 transition-colors"
                    >
                      <User className="w-4 h-4 text-pink-400" />
                      <span>My Profile & Photos</span>
                    </Link>

                    <Link
                      to="/settings"
                      onClick={() => setIsProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 transition-colors"
                    >
                      <Settings className="w-4 h-4 text-slate-400" />
                      <span>Settings & Privacy</span>
                    </Link>

                    <button
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        logout();
                        navigate('/login');
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-rose-400 hover:bg-rose-950/40 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* 5. 3D Hamburger Menu Button (Opens Right-Side Overlay Panel) */}
          <button
            onClick={() => setIsDrawerOpen(!isDrawerOpen)}
            className="p-2 rounded-xl bg-gradient-to-b from-[#2a083f] to-[#150322] border border-[#ff2d75]/40 hover:border-[#ff2d75] shadow-[0_2px_12px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.2)] hover:scale-105 active:scale-95 transition-all text-pink-300 hover:text-white"
            title="Navigation Menu"
            aria-label="Toggle Navigation Drawer"
          >
            <Menu className="w-5 h-5" />
          </button>

        </div>
      </header>

      {/* ==================================================================== */}
      {/* 6. NEXT-GEN 3D RIGHT-SIDE SLIDING OVERLAY PANEL (DRAWER)             */}
      {/* ==================================================================== */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop Blur */}
          <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setIsDrawerOpen(false)}
          />

          {/* Right Sliding Panel */}
          <div className="relative w-80 sm:w-88 h-full bg-gradient-to-b from-[#1c052e]/98 via-[#140322]/98 to-[#090112]/98 border-l border-[#ff2d75]/35 shadow-[-15px_0_50px_rgba(0,0,0,0.9)] z-50 flex flex-col justify-between p-4 sm:p-5 backdrop-blur-2xl overflow-y-auto animate-in slide-in-from-right duration-300">
            
            <div>
              {/* Drawer Top Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-[#ff2d75]/25">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#ff2d75] to-[#c2185b] flex items-center justify-center shadow-[0_0_12px_rgba(255,45,117,0.6)]">
                    <Heart className="w-4 h-4 text-white fill-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-white tracking-tight">Milanly Menu</h3>
                    <p className="text-[10px] text-pink-300 font-medium">Right Sanctuary Navigation</p>
                  </div>
                </div>

                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-1.5 rounded-xl bg-white/5 hover:bg-[#ff2d75]/20 border border-white/10 hover:border-[#ff2d75]/40 text-slate-300 hover:text-white transition-all"
                  title="Close Menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* User Mini Profile Card */}
              <div className="mt-3.5 p-3 rounded-2xl bg-gradient-to-r from-[#ff2d75]/15 via-[#99004d]/15 to-[#4b0082]/15 border border-[#ff2d75]/30 flex items-center gap-3 shadow-inner">
                <img
                  src={currentUser?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
                  alt={currentUser?.displayName || 'User'}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-[#ff2d75]"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-black text-white truncate">{currentUser?.displayName || 'Milanly Member'}</p>
                  <p className="text-[10px] text-pink-300 truncate">{currentUser?.localityArea || currentUser?.city || 'India'}</p>
                  <span className="inline-block mt-0.5 text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    ✓ 100% Free Verified
                  </span>
                </div>
              </div>

              {/* Navigation Items (Icons + Labels + Badges) */}
              <nav className="mt-4 space-y-1.5">
                {navItems.map((item) => {
                  const active = isItemActive(item.to);
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      onClick={() => setIsDrawerOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all duration-200 ${
                        active
                          ? 'bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white shadow-[0_0_18px_rgba(255,45,117,0.6),inset_0_1px_1px_rgba(255,255,255,0.3)] scale-[1.02]'
                          : 'text-slate-300 hover:text-white hover:bg-white/5 hover:translate-x-1'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`p-1 rounded-lg ${active ? 'bg-white/20 text-white' : 'bg-white/5 text-pink-300'}`}>
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="tracking-tight">{item.label}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {item.badge !== undefined && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-[#ff2d75] text-white shadow-[0_0_8px_rgba(255,45,117,0.7)] border border-white/20">
                            {item.badge}
                          </span>
                        )}
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                      </div>
                    </NavLink>
                  );
                })}
              </nav>
            </div>

            {/* Bottom 100% Free Forever Luxury Card */}
            <div className="mt-4 pt-3 border-t border-[#ff2d75]/20">
              <div className="p-3.5 rounded-2xl bg-gradient-to-b from-[#290740] to-[#170324] border border-[#ff2d75]/35 shadow-[0_4px_16px_rgba(0,0,0,0.5)] text-center">
                <div className="flex items-center justify-center gap-1.5 text-amber-300 font-black text-xs mb-2">
                  <Crown className="w-4 h-4 fill-amber-300" />
                  <span>100% Free Forever</span>
                </div>
                <div className="space-y-1 text-left px-1">
                  <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-semibold">
                    <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />
                    <span>No Membership Lock</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-semibold">
                    <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />
                    <span>Free Unlimited Chat & Calls</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-semibold">
                    <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />
                    <span>No Hidden Fees</span>
                  </div>
                </div>
              </div>

              {/* Drawer Footer Actions */}
              <div className="mt-3 flex items-center justify-between text-xs">
                <button
                  onClick={() => toggleTheme()}
                  className="flex items-center gap-1.5 text-pink-300 hover:text-white transition-colors"
                >
                  {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5 text-violet-300" />}
                  <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                </button>

                <button
                  onClick={() => {
                    setIsDrawerOpen(false);
                    logout();
                    navigate('/login');
                  }}
                  className="flex items-center gap-1 text-rose-400 hover:text-rose-300 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Weekly Match Summary Modal */}
      <WeeklyMatchSummaryModal
        isOpen={isWeeklySummaryOpen}
        onClose={() => setIsWeeklySummaryOpen(false)}
      />
    </>
  );
};
