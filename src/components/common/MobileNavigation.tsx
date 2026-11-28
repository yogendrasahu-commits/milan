// ====================================================================
// MILAN PLATFORM — MOBILE BOTTOM NAVIGATION
// Strictly matches user specification:
// 1. Discover | 2. Map | 3. Reels | 4. Chat | 5. Profile
// ====================================================================

import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { Compass, MapPin, PlaySquare, MessageCircle, User } from 'lucide-react';

export const MobileNavigation: React.FC = () => {
  const { conversations } = useAppStore();
  const unreadMessages = conversations.reduce((acc, c) => acc + (c.unreadCount || 0), 0);

  const tabs = [
    {
      to: '/discover',
      label: 'Discover',
      icon: <Compass className="w-5 h-5" />,
    },
    {
      to: '/map',
      label: 'Map',
      icon: <MapPin className="w-5 h-5 text-rose-500" />,
    },
    {
      to: '/reels',
      label: 'Reels',
      icon: <PlaySquare className="w-5 h-5" />,
    },
    {
      to: '/messages',
      label: 'Chat',
      icon: <MessageCircle className="w-5 h-5" />,
      badge: unreadMessages > 0 ? unreadMessages : undefined,
    },
    {
      to: '/profile',
      label: 'Profile',
      icon: <User className="w-5 h-5" />,
    },
  ];

  return (
    <div className="md:hidden fixed bottom-2 left-3 right-3 z-40 max-w-md mx-auto bg-white/85 dark:bg-slate-950/85 backdrop-blur-2xl border border-slate-200/70 dark:border-white/10 rounded-2xl shadow-[0_12px_35px_rgba(0,0,0,0.28)] pb-safe">
      <div className="flex items-center justify-around h-15 px-2">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center flex-1 py-1 transition-all duration-200 ${
                isActive
                  ? 'text-rose-600 dark:text-rose-400 font-black scale-105'
                  : 'text-slate-400 hover:text-slate-600 dark:text-slate-400 font-medium'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  {tab.icon}
                  {tab.badge !== undefined && (
                    <span className="absolute -top-1 -right-2 px-1.5 py-0.2 text-[9px] font-bold text-white bg-rose-500 rounded-full shadow-xs animate-bounce">
                      {tab.badge}
                    </span>
                  )}
                </div>
                <span className="text-[10px] mt-0.5 tracking-tight">{tab.label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e] mt-0.5 animate-pulse" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  );
};
