// ====================================================================
// MILAN PLATFORM — ADVANCED DISCOVERY & MATCHING FILTERS
// Granular controls for age range, location radius, diet, lifestyle,
// religion, and verified account priority.
// ====================================================================

import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { X, SlidersHorizontal, RotateCcw, Check } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const FilterDrawer: React.FC<Props> = ({ isOpen, onClose }) => {
  const { filters, setFilters, resetFilters } = useAppStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-md h-full bg-white dark:bg-darkbg-200 shadow-2xl flex flex-col justify-between border-l border-slate-200 dark:border-darkbg-100 overflow-y-auto">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-darkbg-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-burgundy-700 dark:text-rose-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Discovery Filters
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Controls */}
        <div className="p-6 space-y-6 flex-1 overflow-y-auto">
          {/* Age Range Slider */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">
              <span>Age Range</span>
              <span className="text-rose-600 font-bold">
                {filters.minAge} — {filters.maxAge} years
              </span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="18"
                max="50"
                value={filters.minAge}
                onChange={(e) => setFilters({ minAge: Math.min(Number(e.target.value), filters.maxAge - 1) })}
                className="w-full accent-rose-600 cursor-pointer"
              />
              <input
                type="range"
                min="18"
                max="60"
                value={filters.maxAge}
                onChange={(e) => setFilters({ maxAge: Math.max(Number(e.target.value), filters.minAge + 1) })}
                className="w-full accent-rose-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Maximum Distance Slider */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">
              <span>Maximum Distance</span>
              <span className="text-rose-600 font-bold">{filters.maxDistanceKm} km</span>
            </div>
            <input
              type="range"
              min="5"
              max="250"
              step="5"
              value={filters.maxDistanceKm}
              onChange={(e) => setFilters({ maxDistanceKm: Number(e.target.value) })}
              className="w-full accent-rose-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>Nearby (5km)</span>
              <span>Citywide (50km)</span>
              <span>Regional (250km)</span>
            </div>
          </div>

          {/* Diet Preferences */}
          <div>
            <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">
              Dietary Preference
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {['Any', 'Vegetarian', 'Eggetarian', 'Non-Vegetarian', 'Jain', 'Vegan'].map((diet) => (
                <button
                  key={diet}
                  onClick={() => setFilters({ diet })}
                  className={`p-2 rounded-xl border text-left font-medium transition-all ${
                    filters.diet === diet
                      ? 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                      : 'border-slate-200 dark:border-darkbg-100 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {diet}
                </button>
              ))}
            </div>
          </div>

          {/* Religion / Community */}
          <div>
            <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">
              Religion & Community
            </label>
            <select
              value={filters.religion}
              onChange={(e) => setFilters({ religion: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 bg-white dark:bg-darkbg-300 text-xs text-slate-800 dark:text-slate-200"
            >
              <option value="Any">Open to all backgrounds</option>
              <option value="Hindu">Hindu</option>
              <option value="Muslim">Muslim</option>
              <option value="Sikh">Sikh</option>
              <option value="Christian">Christian</option>
              <option value="Jain">Jain</option>
              <option value="Buddhist">Buddhist</option>
              <option value="Parsi">Parsi</option>
              <option value="Spiritual / Non-Religious">Spiritual / Non-Religious</option>
            </select>
          </div>

          {/* Verified Accounts Only Toggle */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-darkbg-100 border border-slate-100 dark:border-darkbg-100">
            <div>
              <span className="text-xs font-bold text-slate-900 dark:text-white block">
                Govt ID Verified Only
              </span>
              <span className="text-[11px] text-slate-500">
                Only show profiles with verified identity badges
              </span>
            </div>
            <input
              type="checkbox"
              checked={filters.verifiedOnly}
              onChange={(e) => setFilters({ verifiedOnly: e.target.checked })}
              className="w-4 h-4 accent-rose-600 rounded cursor-pointer"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-200 dark:border-darkbg-100 flex items-center gap-3">
          <button
            onClick={resetFilters}
            className="flex-1 py-3 px-4 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-darkbg-100 flex items-center justify-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All</span>
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-burgundy-700 text-white text-xs font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            <span>Apply Filters</span>
          </button>
        </div>
      </div>
    </div>
  );
};
