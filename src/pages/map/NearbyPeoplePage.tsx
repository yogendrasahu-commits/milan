// ====================================================================
// MILANLY V4.0 — NEARBY PEOPLE DISCOVERY PAGE (Page 17 & Section 9)
// Privacy-preserving nearby discovery with distance filtering & map/list toggle
// ====================================================================

import React, { useState, useMemo } from 'react';
import { 
  MapPin, 
  Navigation, 
  Sliders, 
  List, 
  Map as MapIcon, 
  ShieldCheck, 
  Heart, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { MapExplorerPage } from './MapExplorerPage';

export const NearbyPeoplePage: React.FC = () => {
  const { registeredUsers, currentUser, sendConnectionRequest, connectionRequests } = useAppStore();
  
  const [radiusKm, setRadiusKm] = useState(25);
  const [selectedCity, setSelectedCity] = useState('Gurugram');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const nearbyList = useMemo(() => {
    return registeredUsers
      .filter((p) => p.id !== currentUser.id)
      .map((p) => {
        // Calculate mock fuzzed distance
        const dist = Math.round(Math.abs(p.displayName.length * 2.3 + (radiusKm % 7)));
        return { ...p, calculatedDistanceKm: dist };
      })
      .filter((p) => p.calculatedDistanceKm <= radiusKm)
      .sort((a, b) => a.calculatedDistanceKm - b.calculatedDistanceKm);
  }, [registeredUsers, currentUser.id, radiusKm]);

  return (
    <div className="min-h-screen milanly-bg py-8 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d81783] mb-1">
              <Navigation className="w-4 h-4" /> Proximity Engine
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">Nearby People</h1>
            <p className="text-xs text-slate-300">Discover authentic connections in your neighborhood with privacy-fuzzed coordinates.</p>
          </div>

          {/* View Mode Toggle */}
          <div className="p-1 rounded-2xl bg-black/50 border border-white/10 flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                viewMode === 'list'
                  ? 'bg-[#d81783] text-white shadow-[0_0_12px_rgba(216,23,131,0.5)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <List className="w-3.5 h-3.5" /> List View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                viewMode === 'map'
                  ? 'bg-[#d81783] text-white shadow-[0_0_12px_rgba(216,23,131,0.5)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" /> Map View
            </button>
          </div>
        </div>

        {/* Filter Controls & Privacy Notice */}
        <div className="p-4 rounded-2xl bg-[#26113d]/80 border border-white/10 flex flex-wrap items-center justify-between gap-4 backdrop-blur-xl">
          <div className="flex items-center gap-4 flex-1 min-w-[280px]">
            <span className="text-xs font-semibold text-slate-300">Radius: <strong className="text-white font-bold">{radiusKm} km</strong></span>
            <input
              type="range"
              min={5}
              max={75}
              step={5}
              value={radiusKm}
              onChange={(e) => setRadiusKm(Number(e.target.value))}
              className="accent-[#d81783] flex-1 max-w-xs"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Exact GPS coordinates are NEVER exposed. Locations are fuzzed by ~500m.</span>
          </div>
        </div>

        {/* View Mode: Map or List */}
        {viewMode === 'map' ? (
          <div className="rounded-3xl overflow-hidden border border-white/15 h-[650px] shadow-2xl">
            <MapExplorerPage />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearbyList.map((person) => (
              <div
                key={person.id}
                className="p-5 rounded-3xl bg-[#26113d]/80 border border-white/15 hover:border-[#d81783]/50 transition-all shadow-xl flex gap-4 items-center group"
              >
                <img
                  src={person.avatarUrl}
                  alt={person.displayName}
                  className="w-20 h-24 rounded-2xl object-cover border border-white/20 shrink-0"
                />

                <div className="flex-1 space-y-1.5 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-white text-base truncate">{person.displayName}, {person.age}</h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#d81783]/20 text-[#ff6699] font-bold">
                      ~{person.calculatedDistanceKm} km
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 truncate">{person.occupation || 'Professional'}</p>
                  <p className="text-[11px] text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#d81783]" /> {person.localityArea || person.city}
                  </p>

                  <div className="pt-2 flex items-center justify-between">
                    <a
                      href={`/profile/${person.id}`}
                      className="text-xs text-[#ff6699] hover:underline font-semibold flex items-center gap-1"
                    >
                      View Profile <ArrowRight className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => sendConnectionRequest(person)}
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#d81783] to-[#ad1457] text-white text-xs font-bold hover:scale-105 transition-all flex items-center gap-1"
                    >
                      <Heart className="w-3 h-3 fill-white" /> Connect
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
