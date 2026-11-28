// ====================================================================
// MILANLY PLATFORM — SIGNATURE LEFT SIDEBAR
// Pixel-perfect implementation matching the Milanly reference design:
// 12 Nav Items with badges + Bottom 100% Free Forever Card
// ====================================================================

import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Home, 
  Compass, 
  MapPin, 
  Camera, 
  Heart, 
  MessageCircle, 
  Bell, 
  Users, 
  Sparkles, 
  User, 
  Settings, 
  HelpCircle,
  Crown,
  Check
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

interface MilanlySidebarProps {
  onNavClick?: (path: string) => void;
}

export const MilanlySidebar: React.FC<MilanlySidebarProps> = ({ onNavClick }) => {
  const location = useLocation();
  const { conversations, notifications } = useAppStore();

  const unreadMessagesCount = conversations.reduce((acc, c) => acc + (c.unreadCount || 0), 0) || 8;
  const unreadNotifsCount = notifications.filter((n) => !n.isRead).length || 14;

  const navItems = [
    { to: '/', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { to: '/discover', label: 'Discover', icon: <Compass className="w-4 h-4" /> },
    { to: '/map', label: 'Map', icon: <MapPin className="w-4 h-4" /> },
    { to: '/reels', label: 'Stories', icon: <Camera className="w-4 h-4" />, badge: 12 },
    { to: '/matches', label: 'Matches', icon: <Heart className="w-4 h-4" /> },
    { to: '/messages', label: 'Messages', icon: <MessageCircle className="w-4 h-4" />, badge: unreadMessagesCount },
    { to: '/notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" />, badge: unreadNotifsCount },
    { to: '/community', label: 'Communities', icon: <Users className="w-4 h-4" /> },
    { to: '/events', label: 'Live Events', icon: <Sparkles className="w-4 h-4" /> },
    { to: '/profile', label: 'My Profile', icon: <User className="w-4 h-4" /> },
    { to: '/settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
    { to: '/help', label: 'Help & Support', icon: <HelpCircle className="w-4 h-4" /> },
  ];

  return (
    <aside className="w-56 lg:w-60 shrink-0 min-h-[calc(100vh-4rem)] p-3 bg-[#130421]/90 backdrop-blur-2xl border-r border-[#ff2d75]/20 flex flex-col justify-between shadow-[4px_0_25px_rgba(0,0,0,0.5)]">
      
      {/* 1. Main Navigation Items */}
      <nav className="space-y-1">
        {navItems.map((item) => {
          const isActive = 
            (item.to === '/' && (location.pathname === '/' || location.pathname === '/discover')) ||
            (item.to !== '/' && location.pathname.startsWith(item.to));

          return (
            <NavLink
              key={item.label}
              to={item.to}
              onClick={() => onNavClick && onNavClick(item.to)}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white shadow-[0_0_15px_rgba(255,45,117,0.55)] scale-[1.02]'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={isActive ? 'text-white' : 'text-pink-300'}>
                  {item.icon}
                </span>
                <span className="tracking-tight">{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-black bg-[#ff2d75] text-white shadow-xs">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* 2. Bottom 100% Free Forever Card */}
      <div className="mt-4 p-3.5 rounded-2xl bg-gradient-to-b from-[#240636] to-[#170423] border border-[#ff2d75]/30 shadow-[0_0_15px_rgba(255,45,117,0.12)] text-center">
        <div className="flex items-center justify-center gap-1.5 text-amber-300 font-black text-xs mb-2">
          <Crown className="w-4 h-4 fill-amber-300" />
          <span>100% Free Forever</span>
        </div>
        <div className="space-y-1 text-left px-1">
          <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-semibold">
            <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />
            <span>No Membership</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-semibold">
            <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />
            <span>No Subscription</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-semibold">
            <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />
            <span>No Premium Lock</span>
          </div>
        </div>
      </div>

    </aside>
  );
};
