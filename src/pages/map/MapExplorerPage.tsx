// ====================================================================
// MILAN PLATFORM — REAL INTERACTIVE STREET MAP (GOOGLE MAPS / OLA / UBER STYLE)
// Powered by Leaflet + CartoDB Voyager / Dark Matter Cartography
// Features:
// 1. Real street network with roads, landmarks, DLF Cyber City, Sector 29
// 2. High-precision User GPS Marker (pulsing blue beacon like Google Maps / Ola / Uber)
// 3. 3 Sub-sections: People, Reels, Both with interactive photo pins
// 4. Ola/Uber style "Locate Me" crosshair button, zoom controls, and theme toggle
// 5. Autocomplete search and quick-jump neighborhood chips
// ====================================================================

import React, { useState, useMemo, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useAppStore } from '../../store/useAppStore';
import { Profile, Reel, MapDisplayMode } from '../../types';
import { ProfileDetailsModal } from '../../components/discovery/ProfileDetailsModal';
import { 
  Search, 
  MapPin, 
  Users, 
  PlaySquare, 
  Layers, 
  ShieldCheck, 
  SlidersHorizontal, 
  Heart, 
  Eye, 
  EyeOff, 
  List, 
  Map as MapIcon, 
  Check, 
  Sparkles, 
  X, 
  Play, 
  Compass, 
  Flame, 
  Navigation,
  Crosshair,
  Plus,
  Minus,
  Sun,
  Moon,
  Radio,
  Loader2,
  Globe
} from 'lucide-react';

export type MapTileProvider = 'osm' | 'voyager' | 'dark' | 'topo';

export const TILE_PROVIDERS: Record<
  MapTileProvider,
  { name: string; url: string; attribution: string; maxZoom: number; subdomains?: string; desc: string }
> = {
  osm: {
    name: 'OpenStreetMap (Official)',
    desc: 'Free Worldwide Street Cartography',
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  },
  voyager: {
    name: 'CARTO Voyager',
    desc: 'High-contrast Modern Streets',
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
    maxZoom: 19,
    subdomains: 'abcd',
  },
  dark: {
    name: 'CARTO Dark Matter',
    desc: 'Cyber-Luxe Night Cartography',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
    maxZoom: 19,
    subdomains: 'abcd',
  },
  topo: {
    name: 'OpenTopoMap',
    desc: 'Topographic Contour Relief',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: 'Map data: &copy; OpenStreetMap contributors, SRTM | Map style: &copy; OpenTopoMap',
    maxZoom: 17,
    subdomains: 'abc',
  },
};

interface LocationSuggestion {
  name: string;
  locality: string;
  city: string;
  state: string;
  country: string;
  lat: number;
  lng: number;
}

const PRESET_LOCATIONS: LocationSuggestion[] = [
  {
    name: 'Cyber Hub, Gurugram',
    locality: 'DLF Cyber City',
    city: 'Gurugram',
    state: 'Haryana',
    country: 'India',
    lat: 28.4952,
    lng: 77.0886,
  },
  {
    name: 'DLF Phase 3, Gurugram',
    locality: 'DLF Phase 3',
    city: 'Gurugram',
    state: 'Haryana',
    country: 'India',
    lat: 28.4950,
    lng: 77.0890,
  },
  {
    name: 'Sector 29, Gurugram',
    locality: 'Sector 29',
    city: 'Gurugram',
    state: 'Haryana',
    country: 'India',
    lat: 28.4682,
    lng: 77.0632,
  },
  {
    name: 'Connaught Place, Delhi',
    locality: 'Connaught Place',
    city: 'Delhi',
    state: 'Delhi',
    country: 'India',
    lat: 28.6315,
    lng: 77.2167,
  },
  {
    name: 'Indiranagar, Bengaluru',
    locality: '100ft Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    lat: 12.9784,
    lng: 77.6408,
  },
  {
    name: 'Bandra West, Mumbai',
    locality: 'Bandstand & Pali Hill',
    city: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    lat: 19.0596,
    lng: 72.8295,
  },
];

export const MapExplorerPage: React.FC = () => {
  const {
    discoveryProfiles,
    reels,
    currentUser,
    createMutualMatch,
    mapDisplayMode,
    setMapDisplayMode,
    mapSelectedLocation,
    setMapSelectedLocation,
    updateLocationSettings,
    addNotification,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<MapDisplayMode>(mapDisplayMode || 'both');
  const [searchQuery, setSearchQuery] = useState(mapSelectedLocation?.name || 'Gurugram, Haryana');
  const [selectedCenter, setSelectedCenter] = useState({
    lat: mapSelectedLocation?.lat || 28.4950,
    lng: mapSelectedLocation?.lng || 77.0890,
  });

  const [showSuggestions, setShowSuggestions] = useState(false);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);
  const [selectedTileProvider, setSelectedTileProvider] = useState<MapTileProvider>('osm');
  const [showLayerMenu, setShowLayerMenu] = useState(false);
  const [isSearchingApi, setIsSearchingApi] = useState(false);
  const [apiSuggestions, setApiSuggestions] = useState<LocationSuggestion[]>([]);

  // Filters State
  const [selectedModeFilter, setSelectedModeFilter] = useState<'all' | 'dating' | 'serious' | 'matrimony'>('all');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  // Preview Modals
  const [activeProfilePreview, setActiveProfilePreview] = useState<Profile | null>(null);
  const [activeReelPreview, setActiveReelPreview] = useState<Reel | null>(null);
  const [fullProfileModal, setFullProfileModal] = useState<Profile | null>(null);

  // Leaflet Map Refs
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    setMapDisplayMode(activeTab);
  }, [activeTab]);

  // Live Free Geocoding API with Debounce (OpenStreetMap Nominatim API)
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed || trimmed.length < 2) {
      setApiSuggestions([]);
      setIsSearchingApi(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsSearchingApi(true);
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            trimmed
          )}&addressdetails=1&limit=6`,
          {
            signal: controller.signal,
            headers: {
              'Accept-Language': 'en',
            },
          }
        );
        if (res.ok) {
          const data = await res.json();
          const parsed: LocationSuggestion[] = data.map((item: any) => ({
            name: item.display_name.split(',')[0],
            locality:
              item.address?.suburb ||
              item.address?.neighbourhood ||
              item.address?.residential ||
              item.address?.road ||
              item.display_name.split(',')[0],
            city:
              item.address?.city ||
              item.address?.town ||
              item.address?.county ||
              item.address?.state_district ||
              'City',
            state: item.address?.state || '',
            country: item.address?.country || '',
            lat: parseFloat(item.lat),
            lng: parseFloat(item.lon),
          }));
          setApiSuggestions(parsed);
        }
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          console.warn('Geocoding search API:', err);
        }
      } finally {
        setIsSearchingApi(false);
      }
    }, 380);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery]);

  // Combined Autocomplete: Live Free API suggestions first, then presets
  const locationSuggestions = useMemo(() => {
    if (apiSuggestions.length > 0) return apiSuggestions;
    if (!searchQuery.trim()) return PRESET_LOCATIONS.slice(0, 4);
    const q = searchQuery.toLowerCase();
    return PRESET_LOCATIONS.filter(
      (loc) =>
        loc.name.toLowerCase().includes(q) ||
        loc.city.toLowerCase().includes(q) ||
        loc.locality.toLowerCase().includes(q) ||
        loc.state.toLowerCase().includes(q)
    );
  }, [apiSuggestions, searchQuery]);

  // Eligible Users on Map
  const discoverableUsers = useMemo(() => {
    return discoveryProfiles.filter((profile) => {
      if (!profile.enableMapDiscovery) return false;
      if (profile.userId === currentUser.userId) return false;

      if (selectedModeFilter === 'dating' && !profile.relationshipModes?.dating) return false;
      if (selectedModeFilter === 'serious' && !profile.relationshipModes?.serious) return false;
      if (selectedModeFilter === 'matrimony' && !profile.relationshipModes?.matrimony) return false;

      if (verifiedOnly && !profile.verifiedBadges?.govtId) return false;

      return true;
    });
  }, [discoveryProfiles, selectedModeFilter, verifiedOnly, currentUser.userId]);

  // Location-Tagged Reels on Map
  const discoverableReels = useMemo(() => {
    return reels;
  }, [reels]);

  // Initialize Leaflet Map with Free Tile Provider & Reverse Geocoding API
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return; // already initialized

    const initialLat = selectedCenter.lat || 28.4950;
    const initialLng = selectedCenter.lng || 77.0890;

    const map = L.map(mapContainerRef.current, {
      center: [initialLat, initialLng],
      zoom: 14,
      zoomControl: false,
      attributionControl: true,
    });

    const provider = TILE_PROVIDERS[selectedTileProvider];
    const tiles = L.tileLayer(provider.url, {
      attribution: provider.attribution,
      maxZoom: provider.maxZoom,
      subdomains: provider.subdomains || 'abc',
    }).addTo(map);

    tileLayerRef.current = tiles;

    // Free Reverse Geocoding on Map Click (Nominatim OpenStreetMap API)
    map.on('click', async (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=16&addressdetails=1`
        );
        if (res.ok) {
          const data = await res.json();
          const title = data.display_name?.split(',')[0] || `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
          const addressLine = data.display_name?.substring(0, 75) || '';
          
          L.popup()
            .setLatLng([lat, lng])
            .setContent(`
              <div style="padding: 6px; font-family: inherit; max-width: 210px; color: #0f172a;">
                <p style="margin: 0; font-size: 11px; font-weight: 800; color: #ff2d75;">📍 OpenStreetMap Spot</p>
                <p style="margin: 2px 0; font-size: 12px; font-weight: 700; color: #0f172a;">${title}</p>
                <p style="margin: 0; font-size: 10px; color: #64748b; line-height: 1.3;">${addressLine}...</p>
                <span style="display: inline-block; margin-top: 4px; padding: 2px 8px; border-radius: 9999px; background: #fdf2f8; color: #db2777; font-size: 9px; font-weight: 700;">Free Nominatim Geocoded</span>
              </div>
            `)
            .openOn(map);
        }
      } catch (err) {
        // silent fallback
      }
    });

    const markersGroup = L.layerGroup().addTo(map);
    markersLayerRef.current = markersGroup;

    mapInstanceRef.current = map;

    // Invalidate size after layout settles
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      clearTimeout(timer);
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Tile Layer when tile provider changes
  useEffect(() => {
    if (!mapInstanceRef.current || !tileLayerRef.current) return;
    mapInstanceRef.current.removeLayer(tileLayerRef.current);

    const provider = TILE_PROVIDERS[selectedTileProvider];
    const newTiles = L.tileLayer(provider.url, {
      attribution: provider.attribution,
      maxZoom: provider.maxZoom,
      subdomains: provider.subdomains || 'abc',
    }).addTo(mapInstanceRef.current);

    tileLayerRef.current = newTiles;
  }, [selectedTileProvider]);

  // Update Markers on the Map
  useEffect(() => {
    if (!markersLayerRef.current || !mapInstanceRef.current) return;
    const layer = markersLayerRef.current;
    layer.clearLayers();

    // 1. OLA / UBER / GOOGLE MAPS STYLE USER LOCATION BEACON ("jahan pe user ho, us location pe wo kuch dikhao chhota sa")
    const userLat = currentUser.approxLat || 28.4950;
    const userLng = currentUser.approxLng || 77.0890;

    const userBeaconIcon = L.divIcon({
      className: 'custom-user-marker',
      html: `
        <div style="position: relative; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; transform: translate(-50%, -50%);">
          <!-- Dynamic Accuracy Ping Wave (Ola / Uber style) -->
          <div style="position: absolute; width: 40px; height: 40px; border-radius: 9999px; background: rgba(37, 99, 235, 0.25); border: 1.5px solid rgba(96, 165, 250, 0.6); animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
          <!-- Semi-transparent GPS accuracy circle -->
          <div style="position: absolute; width: 28px; height: 28px; border-radius: 9999px; background: rgba(59, 130, 246, 0.2);"></div>
          <!-- High-Precision Blue Core Dot (Google Maps style) -->
          <div style="position: relative; width: 16px; height: 16px; border-radius: 9999px; background: #2563eb; border: 2.5px solid #ffffff; box-shadow: 0 0 10px rgba(37, 99, 235, 0.85); display: flex; align-items: center; justify-content: center;">
            <div style="width: 4px; height: 4px; border-radius: 9999px; background: #ffffff;"></div>
          </div>
          <!-- Floating "You" Badge -->
          <div style="position: absolute; top: -24px; padding: 2px 8px; border-radius: 9999px; background: #0f172a; color: #60a5fa; font-size: 10px; font-weight: 800; border: 1px solid rgba(59, 130, 246, 0.4); box-shadow: 0 4px 12px rgba(0,0,0,0.5); white-space: nowrap; display: flex; align-items: center; gap: 4px;">
            <span style="width: 6px; height: 6px; border-radius: 9999px; background: #22c55e;"></span>
            <span>You</span>
          </div>
        </div>
      `,
      iconSize: [44, 44],
      iconAnchor: [0, 0],
    });

    const userMarker = L.marker([userLat, userLng], { icon: userBeaconIcon, zIndexOffset: 1000 });
    userMarker.bindPopup(`
      <div style="padding: 6px; text-align: center; font-family: inherit;">
        <p style="font-weight: 800; font-size: 13px; color: #0f172a; margin: 0;">📍 Your Live Location</p>
        <p style="font-size: 11px; color: #64748b; margin: 2px 0 0;">${currentUser.localityArea || 'DLF Cyber City'}, ${currentUser.city || 'Gurugram'}</p>
        <span style="display: inline-block; margin-top: 4px; padding: 2px 8px; border-radius: 9999px; background: #dcfce7; color: #15803d; font-size: 9px; font-weight: 700;">GPS Active • Neighborhood Zone</span>
      </div>
    `);
    layer.addLayer(userMarker);

    // 2. PEOPLE PROFILE PINS (when tab is 'people' or 'both')
    if (activeTab === 'people' || activeTab === 'both') {
      discoverableUsers.forEach((profile) => {
        const lat = profile.approxLat || 28.4950 + (Math.random() - 0.5) * 0.02;
        const lng = profile.approxLng || 77.0890 + (Math.random() - 0.5) * 0.02;

        const isDiamond = profile.verificationTier === 'diamond';
        const auraColor = profile.profileAura === 'violet' ? '#a855f7' : profile.profileAura === 'emerald' ? '#10b981' : profile.profileAura === 'champagne' ? '#f59e0b' : '#e15b7e';

        const personIcon = L.divIcon({
          className: 'custom-person-marker',
          html: `
            <div style="position: relative; width: 50px; height: 62px; display: flex; flex-direction: column; align-items: center; cursor: pointer; transform: translate(-50%, -100%);">
              <!-- Pin Head with User Photo -->
              <div style="position: relative; width: 44px; height: 44px; border-radius: 9999px; border: 2.5px solid ${auraColor}; box-shadow: 0 8px 20px rgba(0,0,0,0.45); overflow: hidden; background: #1e293b;">
                <img src="${profile.avatarUrl}" alt="${profile.displayName}" style="width: 100%; height: 100%; object-fit: cover;" />
                ${profile.verifiedBadges?.govtId ? `
                  <div style="position: absolute; top: -1px; right: -1px; width: 14px; height: 14px; border-radius: 9999px; background: #3b82f6; color: white; display: flex; align-items: center; justify-content: center; font-size: 8px; border: 1.5px solid #0f172a;">✓</div>
                ` : ''}
              </div>
              <!-- 3D Anchor Stem -->
              <div style="width: 8px; height: 8px; background: ${auraColor}; transform: rotate(45deg); margin-top: -4px; box-shadow: 0 4px 6px rgba(0,0,0,0.3);"></div>
              <!-- Pin Ground Shadow -->
              <div style="width: 12px; height: 4px; border-radius: 9999px; background: rgba(0,0,0,0.35); margin-top: 2px;"></div>
              <!-- Floating Name Pill -->
              <div style="margin-top: 2px; padding: 1px 6px; border-radius: 9999px; background: rgba(15, 23, 42, 0.9); color: #ffffff; font-size: 9px; font-weight: 700; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 2px 8px rgba(0,0,0,0.4); white-space: nowrap;">
                ${profile.displayName.split(' ')[0]} ${profile.age ? `• ${profile.age}` : ''}
              </div>
            </div>
          `,
          iconSize: [50, 62],
          iconAnchor: [0, 0],
        });

        const marker = L.marker([lat, lng], { icon: personIcon });
        marker.on('click', () => {
          setActiveProfilePreview(profile);
          setActiveReelPreview(null);
          mapInstanceRef.current?.flyTo([lat, lng], 15, { animate: true, duration: 0.8 });
        });
        layer.addLayer(marker);
      });
    }

    // 3. REELS PINS (when tab is 'reels' or 'both')
    if (activeTab === 'reels' || activeTab === 'both') {
      discoverableReels.forEach((reel) => {
        const lat = reel.approxLat || 28.4950 + (Math.random() - 0.5) * 0.02;
        const lng = reel.approxLng || 77.0890 + (Math.random() - 0.5) * 0.02;

        const reelIcon = L.divIcon({
          className: 'custom-reel-marker',
          html: `
            <div style="position: relative; width: 48px; height: 60px; display: flex; flex-direction: column; align-items: center; cursor: pointer; transform: translate(-50%, -100%);">
              <!-- Video Thumbnail Container -->
              <div style="position: relative; width: 42px; height: 42px; border-radius: 12px; border: 2.5px solid #60a5fa; box-shadow: 0 8px 20px rgba(0,0,0,0.5); overflow: hidden; background: #0f172a;">
                <img src="${reel.thumbnailUrl}" alt="${reel.caption}" style="width: 100%; height: 100%; object-fit: cover;" />
                <div style="position: absolute; inset: 0; background: rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
                  <span style="color: white; font-size: 14px;">▶</span>
                </div>
              </div>
              <!-- 3D Anchor Stem -->
              <div style="width: 6px; height: 6px; background: #60a5fa; transform: rotate(45deg); margin-top: -3px;"></div>
              <!-- Label -->
              <div style="margin-top: 2px; padding: 1px 6px; border-radius: 9999px; background: rgba(30, 58, 138, 0.95); color: #bfdbfe; font-size: 8px; font-weight: 800; border: 1px solid rgba(96,165,250,0.4); white-space: nowrap;">
                REEL
              </div>
            </div>
          `,
          iconSize: [48, 60],
          iconAnchor: [0, 0],
        });

        const marker = L.marker([lat, lng], { icon: reelIcon });
        marker.on('click', () => {
          setActiveReelPreview(reel);
          setActiveProfilePreview(null);
          mapInstanceRef.current?.flyTo([lat, lng], 15, { animate: true, duration: 0.8 });
        });
        layer.addLayer(marker);
      });
    }
  }, [discoverableUsers, discoverableReels, activeTab, currentUser]);

  const handleSelectLocation = (loc: LocationSuggestion) => {
    setSearchQuery(loc.name);
    setSelectedCenter({ lat: loc.lat, lng: loc.lng });
    setMapSelectedLocation({ name: loc.name, lat: loc.lat, lng: loc.lng });
    setShowSuggestions(false);
    mapInstanceRef.current?.flyTo([loc.lat, loc.lng], 14, { animate: true, duration: 1.2 });
  };

  const handleLocateMe = () => {
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          setSelectedCenter({ lat: latitude, lng: longitude });
          mapInstanceRef.current?.flyTo([latitude, longitude], 15, { animate: true, duration: 1.2 });

          // Call Free Reverse Geocoding API to get real area name
          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=14`
            );
            if (res.ok) {
              const data = await res.json();
              const placeName = data.address?.suburb || data.address?.city || data.display_name?.split(',')[0] || 'My Location';
              setSearchQuery(placeName);
              setMapSelectedLocation({ name: placeName, lat: latitude, lng: longitude });
            }
          } catch (err) {
            // fallback
          }
        },
        () => {
          const userLat = currentUser.approxLat || 28.4950;
          const userLng = currentUser.approxLng || 77.0890;
          mapInstanceRef.current?.flyTo([userLat, userLng], 15, { animate: true, duration: 1 });
          setSelectedCenter({ lat: userLat, lng: userLng });
        },
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      const userLat = currentUser.approxLat || 28.4950;
      const userLng = currentUser.approxLng || 77.0890;
      mapInstanceRef.current?.flyTo([userLat, userLng], 15, { animate: true, duration: 1 });
      setSelectedCenter({ lat: userLat, lng: userLng });
    }
  };

  const handleZoomIn = () => {
    mapInstanceRef.current?.zoomIn();
  };

  const handleZoomOut = () => {
    mapInstanceRef.current?.zoomOut();
  };

  const handleToggleMyMapDiscovery = () => {
    const nextVal = !currentUser.enableMapDiscovery;
    updateLocationSettings({ enableMapDiscovery: nextVal });
    addNotification({
      title: nextVal ? '📍 Map Discovery Enabled' : '👻 Map Ghost Mode Activated',
      body: nextVal
        ? `Your profile is now discoverable around ${currentUser.localityArea || currentUser.city}.`
        : 'Your profile is now hidden from People Map discovery.',
      type: 'system',
    });
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-slate-950 text-white flex flex-col overflow-hidden">
      
      {/* 1. TOP FLOATING CONTROL BAR: 3 SUB-SECTIONS (PEOPLE | REELS | BOTH) & SEARCH */}
      <div className="relative z-30 pt-3 px-3 sm:px-4 max-w-5xl mx-auto w-full flex flex-col items-center gap-2.5">
        
        {/* Navigation Sub-Tabs (People / Reels / Both) */}
        <div className="flex items-center p-1.5 rounded-full bg-slate-900/90 backdrop-blur-2xl border border-white/15 shadow-[0_15px_35px_rgba(0,0,0,0.7)] text-xs font-bold gap-1 sm:gap-2">
          {/* Sub-section 1: People */}
          <button
            onClick={() => {
              setActiveTab('people');
              setActiveReelPreview(null);
            }}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full transition-all duration-300 ${
              activeTab === 'people'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/40 scale-105 ring-2 ring-emerald-300/80 font-black'
                : 'bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 border border-emerald-500/20'
            }`}
          >
            <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>People</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-emerald-400/25 text-emerald-200">
              {discoverableUsers.length}
            </span>
          </button>

          {/* Sub-section 2: Reels */}
          <button
            onClick={() => {
              setActiveTab('reels');
              setActiveProfilePreview(null);
            }}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full transition-all duration-300 ${
              activeTab === 'reels'
                ? 'bg-gradient-to-r from-blue-500 to-sky-500 text-white shadow-lg shadow-blue-500/40 scale-105 ring-2 ring-blue-300/80 font-black'
                : 'bg-blue-500/10 text-blue-300 hover:bg-blue-500/20 border border-blue-500/20'
            }`}
          >
            <PlaySquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Reels</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-blue-400/25 text-blue-200">
              {discoverableReels.length}
            </span>
          </button>

          {/* Sub-section 3: Both */}
          <button
            onClick={() => setActiveTab('both')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full transition-all duration-300 ${
              activeTab === 'both'
                ? 'bg-gradient-to-r from-purple-500 to-rose-500 text-white shadow-lg shadow-purple-500/40 scale-105 ring-2 ring-purple-300/80 font-black'
                : 'bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 border border-purple-500/20'
            }`}
          >
            <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Both</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-purple-400/25 text-purple-200">
              {discoverableUsers.length + discoverableReels.length}
            </span>
          </button>
        </div>

        {/* OpenStreetMap / Nominatim Style Floating Search Bar with Live Free API */}
        <div className="relative w-full max-w-2xl">
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-900/90 backdrop-blur-2xl border border-white/15 shadow-xl">
            <div className="pl-2.5 text-rose-400">
              {isSearchingApi ? (
                <Loader2 className="w-4 h-4 animate-spin text-rose-400" />
              ) : (
                <Search className="w-4 h-4" />
              )}
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search any place, city, or sector via Free Map API (e.g. Mumbai, Connaught Place, Bengaluru)..."
              className="flex-1 bg-transparent px-2 py-1 text-xs text-white placeholder-slate-400 outline-none font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setApiSuggestions([]);
                }}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Quick Filter Drawer Toggle */}
            <button
              onClick={() => setShowFilterDrawer(!showFilterDrawer)}
              className={`p-2 rounded-xl border transition-colors ${
                showFilterDrawer
                  ? 'bg-rose-500/20 border-rose-500/50 text-rose-300'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
              }`}
              title="Filters"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </button>

            {/* View Mode Toggle: Map vs List */}
            <button
              onClick={() => setViewMode(viewMode === 'map' ? 'list' : 'map')}
              className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-bold text-slate-300 flex items-center gap-1.5"
            >
              {viewMode === 'map' ? <List className="w-3.5 h-3.5" /> : <MapIcon className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{viewMode === 'map' ? 'List View' : 'Map View'}</span>
            </button>
          </div>

          {/* Autocomplete Dropdown with Live Free API Indicator */}
          {showSuggestions && locationSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 rounded-2xl bg-slate-900/98 border border-white/20 shadow-2xl backdrop-blur-2xl z-50 overflow-hidden divide-y divide-white/5 max-h-72 overflow-y-auto">
              <div className="px-3 py-1.5 bg-rose-950/60 border-b border-rose-500/20 flex items-center justify-between text-[10px] font-bold text-rose-300">
                <span className="flex items-center gap-1.5">
                  <Globe className="w-3 h-3 text-rose-400" />
                  {apiSuggestions.length > 0
                    ? 'Live Free OpenStreetMap Nominatim API'
                    : 'Suggested Locations'}
                </span>
                <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-rose-500/20 text-rose-200">
                  {apiSuggestions.length > 0 ? 'Live API' : 'Quick Presets'}
                </span>
              </div>
              {locationSuggestions.map((loc, idx) => (
                <div
                  key={`${loc.name}-${idx}`}
                  onClick={() => handleSelectLocation(loc)}
                  className="p-3 flex items-center justify-between hover:bg-white/5 cursor-pointer text-xs transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-bold text-white block">{loc.name}</span>
                      <span className="text-[10px] text-slate-400">
                        {loc.locality}, {loc.city}{loc.state ? `, ${loc.state}` : ''}{loc.country ? `, ${loc.country}` : ''}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/10 text-slate-300 font-semibold shrink-0">
                    Fly to Area
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Jump Neighborhood Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full max-w-2xl scrollbar-none pb-1">
          {PRESET_LOCATIONS.map((loc) => (
            <button
              key={loc.name}
              onClick={() => handleSelectLocation(loc)}
              className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/5 hover:bg-white/15 border border-white/10 text-slate-300 hover:text-white whitespace-nowrap transition-colors flex items-center gap-1 shrink-0"
            >
              <MapPin className="w-2.5 h-2.5 text-rose-400" />
              <span>{loc.locality || loc.name.split(',')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Filter Options Bar */}
      {showFilterDrawer && (
        <div className="relative z-30 max-w-2xl mx-auto w-full px-4 mt-2">
          <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-white/15 backdrop-blur-xl shadow-2xl flex flex-wrap items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Filter Relationship Mode
              </span>
              <div className="flex gap-1.5">
                {(['all', 'dating', 'serious', 'matrimony'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setSelectedModeFilter(m)}
                    className={`px-3 py-1 rounded-full font-bold capitalize text-xs transition-all ${
                      selectedModeFilter === m
                        ? 'bg-rose-600 text-white shadow-xs'
                        : 'bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => setVerifiedOnly(e.target.checked)}
                className="accent-rose-600 rounded"
              />
              <span className="font-semibold text-slate-300">Govt ID Verified Only</span>
            </label>
          </div>
        </div>
      )}

      {/* 2. MAIN MAP VIEWPORT (GOOGLE MAPS / OLA / UBER REAL STREET CARTOGRAPHY) */}
      {viewMode === 'map' ? (
        <div className="relative flex-1 w-full h-[calc(100vh-14rem)] sm:h-[calc(100vh-12rem)] mt-2">
          
          {/* Leaflet Map DOM Node */}
          <div 
            ref={mapContainerRef} 
            className="w-full h-full relative z-10"
          />

          {/* FREE MAP API FLOATING CONTROLS (RIGHT CORNER) */}
          <div className="absolute bottom-24 sm:bottom-28 right-4 sm:right-6 z-30 flex flex-col items-center gap-2">
            
            {/* Free Map Tile Layer Switcher */}
            <div className="relative">
              <button
                onClick={() => setShowLayerMenu(!showLayerMenu)}
                className="w-10 h-10 rounded-full bg-slate-950/90 backdrop-blur-md border border-rose-500/40 text-rose-300 hover:text-white shadow-[0_0_15px_rgba(255,45,117,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
                title="Free Map Provider & Style (OpenStreetMap / Carto / Topo)"
              >
                <Layers className="w-4 h-4" />
              </button>

              {showLayerMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowLayerMenu(false)}
                  />
                  <div className="absolute right-12 bottom-0 z-50 w-64 p-3 rounded-2xl bg-slate-900/98 border border-white/20 shadow-2xl backdrop-blur-2xl text-left animate-in zoom-in-95 duration-150 divide-y divide-white/10">
                    <div className="pb-2 flex items-center justify-between">
                      <span className="text-[11px] font-black text-rose-300 flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-rose-400" />
                        Free Map Tile API
                      </span>
                      <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                        100% Free
                      </span>
                    </div>

                    <div className="pt-2 space-y-1">
                      {(Object.keys(TILE_PROVIDERS) as MapTileProvider[]).map((key) => {
                        const prov = TILE_PROVIDERS[key];
                        const isSelected = selectedTileProvider === key;
                        return (
                          <button
                            key={key}
                            onClick={() => {
                              setSelectedTileProvider(key);
                              setShowLayerMenu(false);
                            }}
                            className={`w-full p-2 rounded-xl text-left transition-all flex items-start justify-between ${
                              isSelected
                                ? 'bg-gradient-to-r from-rose-600/30 to-purple-600/30 border border-rose-500/50 text-white'
                                : 'hover:bg-white/5 text-slate-300 hover:text-white'
                            }`}
                          >
                            <div>
                              <p className="text-xs font-bold leading-none mb-1">{prov.name}</p>
                              <p className="text-[10px] text-slate-400">{prov.desc}</p>
                            </div>
                            {isSelected && <Check className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Zoom Controls (+ / -) */}
            <div className="flex flex-col rounded-2xl bg-slate-950/85 backdrop-blur-md border border-white/20 overflow-hidden shadow-xl">
              <button
                onClick={handleZoomIn}
                className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/15 transition-colors border-b border-white/10"
                title="Zoom In"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                onClick={handleZoomOut}
                className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/15 transition-colors"
                title="Zoom Out"
              >
                <Minus className="w-4 h-4" />
              </button>
            </div>

            {/* Ola / Uber Style "Locate Me" Button */}
            <button
              onClick={handleLocateMe}
              className="w-11 h-11 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.6)] flex items-center justify-center ring-2 ring-white/30 hover:scale-110 active:scale-95 transition-all cursor-pointer"
              title="Locate Me (Free Browser Geolocation API)"
            >
              <Crosshair className="w-5 h-5 text-white animate-pulse" />
            </button>
          </div>

          {/* FLOATING STATUS PILL (BOTTOM LEFT) */}
          <div className="absolute bottom-24 sm:bottom-28 left-4 sm:left-6 z-30 flex flex-wrap items-center gap-2 px-3.5 py-2 rounded-full bg-slate-950/90 backdrop-blur-md border border-white/15 text-xs text-white shadow-xl">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-slate-300 flex items-center gap-1 text-[11px]">
              <strong className="text-white">{discoverableUsers.length} People</strong> & <strong className="text-white">{discoverableReels.length} Reels</strong>
              <span className="mx-1 text-slate-500">•</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Globe className="w-3 h-3" /> Free OpenStreetMap API Active
              </span>
            </span>
            <button
              onClick={handleToggleMyMapDiscovery}
              className={`ml-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border transition-colors ${
                currentUser.enableMapDiscovery
                  ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
                  : 'bg-amber-950/60 border-amber-500/50 text-amber-300'
              }`}
            >
              {currentUser.enableMapDiscovery ? 'Visible' : 'Ghost'}
            </button>
          </div>
        </div>
      ) : (
        /* 3. LIST VIEW MODE */
        <div className="max-w-4xl mx-auto w-full p-4 sm:p-6 space-y-6">
          {(activeTab === 'people' || activeTab === 'both') && (
            <div>
              <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-3">
                People Around {searchQuery} ({discoverableUsers.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {discoverableUsers.map((profile) => (
                  <div
                    key={profile.id}
                    onClick={() => setActiveProfilePreview(profile)}
                    className="p-4 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 flex items-center justify-between cursor-pointer transition-all hover:scale-[1.01] shadow-lg backdrop-blur-md"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={profile.avatarUrl}
                        alt={profile.displayName}
                        className="w-14 h-14 rounded-2xl object-cover border border-slate-700"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-sm font-bold text-white">
                            {profile.displayName}, {profile.age}
                          </h4>
                          {profile.verifiedBadges?.govtId && (
                            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                          )}
                        </div>
                        <p className="text-xs text-slate-400">{profile.occupation}</p>
                        <span className="text-[10px] text-emerald-400 font-semibold block mt-0.5">
                          📍 {profile.localityArea || profile.city}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        createMutualMatch(profile);
                      }}
                      className="p-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white shadow-md hover:scale-105 transition-transform"
                    >
                      <Heart className="w-4 h-4 fill-white" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeTab === 'reels' || activeTab === 'both') && (
            <div>
              <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-3">
                Location-Tagged Reels ({discoverableReels.length})
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {discoverableReels.map((reel) => (
                  <div
                    key={reel.id}
                    onClick={() => setActiveReelPreview(reel)}
                    className="group relative rounded-2xl overflow-hidden aspect-9/16 bg-slate-900 border border-slate-800 cursor-pointer shadow-lg hover:scale-102 transition-transform"
                  >
                    <img
                      src={reel.thumbnailUrl}
                      alt={reel.caption}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-3">
                      <span className="text-[10px] font-bold text-blue-300 flex items-center gap-1 truncate">
                        <MapPin className="w-3 h-3 shrink-0" />
                        {reel.locationName}
                      </span>
                      <p className="text-xs text-white line-clamp-1 mt-0.5">{reel.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. GOOGLE MAPS / UBER STYLE FLOATING PROFILE PREVIEW CARD */}
      {activeProfilePreview && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-slate-900/95 border border-white/15 rounded-3xl p-5 shadow-[0_25px_60px_rgba(0,0,0,0.85)] text-white animate-in slide-in-from-bottom-6 backdrop-blur-2xl">
            <button
              onClick={() => setActiveProfilePreview(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3.5 mb-3.5">
              <div className="relative">
                <img
                  src={activeProfilePreview.avatarUrl}
                  alt={activeProfilePreview.displayName}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-400 shadow-md"
                />
                {activeProfilePreview.verifiedBadges?.govtId && (
                  <span className="absolute -top-1 -right-1 p-0.5 rounded-full bg-blue-500 text-white shadow-xs">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-lg font-serif font-black">
                  {activeProfilePreview.displayName}, {activeProfilePreview.age}
                </h3>
                <p className="text-xs text-slate-300">{activeProfilePreview.occupation}</p>
                <span className="text-[11px] text-emerald-400 font-semibold block mt-0.5">
                  📍 {activeProfilePreview.localityArea || activeProfilePreview.city}, {activeProfilePreview.state}
                </span>
              </div>
            </div>

            {/* Relationship Mode Badge */}
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 uppercase">
                {activeProfilePreview.relationshipModes.currentActive} Mode
              </span>
              <span className="text-xs text-slate-400">
                Education: {activeProfilePreview.education}
              </span>
            </div>

            <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-3">
              "{activeProfilePreview.datingBio || activeProfilePreview.bio}"
            </p>

            {/* Actions: View Profile & Connect */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  setFullProfileModal(activeProfilePreview);
                  setActiveProfilePreview(null);
                }}
                className="flex-1 py-2.5 rounded-xl border border-slate-600 text-white font-bold text-xs hover:bg-slate-800 transition-colors"
              >
                View Full Profile
              </button>

              <button
                onClick={() => {
                  createMutualMatch(activeProfilePreview);
                  setActiveProfilePreview(null);
                }}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-burgundy-700 hover:from-rose-500 hover:to-burgundy-600 text-white font-bold text-xs shadow-lg transition-transform hover:scale-[1.02] flex items-center justify-center gap-1.5"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Connect</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. REEL PREVIEW MODAL */}
      {activeReelPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-sm rounded-3xl overflow-hidden bg-slate-900 border border-white/10 shadow-2xl flex flex-col">
            <button
              onClick={() => setActiveReelPreview(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-96 w-full bg-black">
              <video
                src={activeReelPreview.videoUrl}
                poster={activeReelPreview.thumbnailUrl}
                controls
                autoPlay
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-4 bg-slate-900 text-white">
              <div className="flex items-center gap-2 mb-1.5">
                <img
                  src={activeReelPreview.creator.avatarUrl}
                  alt={activeReelPreview.creator.displayName}
                  className="w-7 h-7 rounded-full object-cover border border-slate-600"
                />
                <span className="text-xs font-bold">{activeReelPreview.creator.displayName}</span>
                <span className="text-[10px] text-blue-400 font-semibold ml-auto">
                  📍 {activeReelPreview.locationName}
                </span>
              </div>
              <p className="text-xs text-slate-300 line-clamp-2">{activeReelPreview.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* Full Profile Details Modal */}
      <ProfileDetailsModal
        profile={fullProfileModal}
        onClose={() => setFullProfileModal(null)}
        onLike={() => fullProfileModal && createMutualMatch(fullProfileModal)}
        onPass={() => setFullProfileModal(null)}
        onSuperLike={() => fullProfileModal && createMutualMatch(fullProfileModal)}
      />
    </div>
  );
};
