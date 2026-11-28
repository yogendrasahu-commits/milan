// ====================================================================
// MILAN PLATFORM — RELATIONSHIP MODE SELECTOR
// Allows seamless switching between Dating, Serious Relationships,
// and Matrimonial modes with granular visibility settings.
// ====================================================================

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { RelationshipMode } from '../../types';
import { Flame, HeartHandshake, Sparkles, Check, Settings, Eye, EyeOff, ShieldCheck } from 'lucide-react';

interface Props {
  className?: string;
  variant?: 'compact' | 'full';
}

export const RelationshipModeSwitcher: React.FC<Props> = ({ className = '', variant = 'compact' }) => {
  const { relationshipMode, setRelationshipMode, currentUser, toggleModeVisibility } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);

  const modes: {
    id: RelationshipMode;
    label: string;
    subtitle: string;
    icon: React.ReactNode;
    color: string;
    badge: string;
  }[] = [
    {
      id: 'dating',
      label: 'Dating Mode',
      subtitle: 'Spontaneous discovery, swipe cards & chemistry',
      icon: <Flame className="w-4 h-4 text-rose-500" />,
      color: 'from-rose-500 to-coral-500',
      badge: 'Casual & Open',
    },
    {
      id: 'serious',
      label: 'Serious Relationship',
      subtitle: 'Compatibility questions, deep values & life vision',
      icon: <Sparkles className="w-4 h-4 text-purple-400" />,
      color: 'from-burgundy-700 to-purple-800',
      badge: 'Intentional',
    },
    {
      id: 'matrimony',
      label: 'Matrimonial Mode',
      subtitle: 'Family background, career, education & life partner criteria',
      icon: <HeartHandshake className="w-4 h-4 text-gold-500" />,
      color: 'from-burgundy-900 to-gold-700',
      badge: 'Life Partner',
    },
  ];

  const currentConfig = modes.find((m) => m.id === relationshipMode) || modes[0];

  return (
    <div className={`relative ${className}`}>
      {/* Switcher Pill Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-darkbg-200 border border-burgundy-200 dark:border-darkbg-100 shadow-sm hover:shadow-md transition-all group"
      >
        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-burgundy-50 dark:bg-darkbg-100">
          {currentConfig.icon}
        </span>
        <div className="text-left">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-slate-900 dark:text-white capitalize">
              {currentConfig.label}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
          </div>
        </div>
        <span className="text-[10px] text-slate-400 group-hover:text-slate-600 transition-transform">
          ▼
        </span>
      </button>

      {/* Dropdown Modal */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-xs"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-11 z-50 w-80 sm:w-96 p-4 rounded-2xl bg-white dark:bg-darkbg-200 border border-burgundy-100 dark:border-darkbg-100 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-darkbg-100">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Active Relationship Mode
                </h4>
                <p className="text-xs text-slate-500">
                  Switch your discovery and matching focus anytime
                </p>
              </div>
              <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider text-burgundy-700 uppercase bg-burgundy-50 dark:bg-darkbg-100 dark:text-gold-400 rounded-md">
                1 Account
              </span>
            </div>

            <div className="space-y-2.5 mt-3">
              {modes.map((m) => {
                const isActive = m.id === relationshipMode;
                const isHidden =
                  m.id === 'dating'
                    ? currentUser.relationshipModes?.hideFromDating
                    : m.id === 'serious'
                    ? currentUser.relationshipModes?.hideFromSerious
                    : currentUser.relationshipModes?.hideFromMatrimony;

                return (
                  <div
                    key={m.id}
                    onClick={() => {
                      setRelationshipMode(m.id);
                      setIsOpen(false);
                    }}
                    className={`relative p-3 rounded-xl border cursor-pointer transition-all ${
                      isActive
                        ? 'border-rose-500 bg-rose-50/50 dark:bg-rose-950/20 shadow-xs'
                        : 'border-slate-200 dark:border-darkbg-100 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br ${m.color} text-white shadow-xs`}
                        >
                          {m.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-900 dark:text-white">
                              {m.label}
                            </span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium bg-slate-100 dark:bg-darkbg-100 text-slate-600 dark:text-slate-300">
                              {m.badge}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                            {m.subtitle}
                          </p>
                        </div>
                      </div>

                      {isActive && (
                        <div className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-3" />
                        </div>
                      )}
                    </div>

                    {/* Mode visibility indicator */}
                    <div className="mt-2 pt-2 border-t border-slate-100 dark:border-darkbg-100 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="flex items-center gap-1">
                        {isHidden ? (
                          <>
                            <EyeOff className="w-3 h-3 text-amber-500" />
                            <span className="text-amber-600 dark:text-amber-400">Hidden from this mode</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3 h-3 text-emerald-500" />
                            <span className="text-emerald-600 dark:text-emerald-400">Visible to candidates</span>
                          </>
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleModeVisibility(m.id, Boolean(isHidden));
                        }}
                        className="text-burgundy-700 hover:underline dark:text-rose-400"
                      >
                        {isHidden ? 'Show profile' : 'Hide profile'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-darkbg-100 text-center">
              <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                Discovery preferences & conversations remain strictly separated by mode.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
