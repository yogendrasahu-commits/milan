// ====================================================================
// MILAN PLATFORM — REEL UPLOAD MODAL
// Video file upload/recording, caption, hashtags, thumbnail preview,
// and explicit location tagging (Cyber Hub, Gurugram, etc.)
// ====================================================================

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { 
  X, 
  Upload, 
  Video, 
  MapPin, 
  Sparkles, 
  Check, 
  Play, 
  Search 
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const LOCATION_PRESETS = [
  { name: 'Cyber Hub, Gurugram', locality: 'DLF Cyber City', city: 'Gurugram', state: 'Haryana', lat: 28.4952, lng: 77.0886 },
  { name: 'DLF Phase 3, Gurugram', locality: 'DLF Phase 3', city: 'Gurugram', state: 'Haryana', lat: 28.4950, lng: 77.0890 },
  { name: 'Sector 29, Gurugram', locality: 'Sector 29', city: 'Gurugram', state: 'Haryana', lat: 28.4682, lng: 77.0632 },
  { name: 'Connaught Place, Delhi', locality: 'Connaught Place', city: 'Delhi', state: 'Delhi', lat: 28.6315, lng: 77.2167 },
  { name: 'Indiranagar, Bengaluru', locality: '100ft Road', city: 'Bengaluru', state: 'Karnataka', lat: 12.9784, lng: 77.6408 },
  { name: 'Bandra Bandstand, Mumbai', locality: 'Bandra West', city: 'Mumbai', state: 'Maharashtra', lat: 19.0596, lng: 72.8295 },
  { name: 'Koregaon Park, Pune', locality: 'North Main Road', city: 'Pune', state: 'Maharashtra', lat: 18.5362, lng: 73.8940 },
];

export const ReelUploadModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { uploadReel } = useAppStore();

  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState('CyberHub, GurugramVibes, MilanReels');
  const [selectedLocation, setSelectedLocation] = useState(LOCATION_PRESETS[0]);
  const [customLocationName, setCustomLocationName] = useState('');
  const [videoUrl, setVideoUrl] = useState('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4');
  const [thumbnailUrl, setThumbnailUrl] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  if (!isOpen) return null;

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!caption.trim()) return;

    setIsUploading(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 25;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          const loc = customLocationName.trim()
            ? {
                name: customLocationName,
                locality: customLocationName.split(',')[0] || 'Locality',
                city: selectedLocation.city,
                state: selectedLocation.state,
                country: 'India',
                lat: selectedLocation.lat,
                lng: selectedLocation.lng,
              }
            : {
                name: selectedLocation.name,
                locality: selectedLocation.locality,
                city: selectedLocation.city,
                state: selectedLocation.state,
                country: 'India',
                lat: selectedLocation.lat,
                lng: selectedLocation.lng,
              };

          uploadReel({
            videoUrl,
            thumbnailUrl,
            caption: caption.trim(),
            hashtags: hashtags.split(',').map((h) => h.trim().replace(/^#/, '')),
            locationName: loc.name,
            localityArea: loc.locality,
            city: loc.city,
            state: loc.state,
            country: 'India',
            approxLat: loc.lat,
            approxLng: loc.lng,
          });

          setIsUploading(false);
          setUploadProgress(0);
          onClose();
        }, 500);
      }
    }, 200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl text-white max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
            <Video className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Create & Publish a Reel</h3>
            <p className="text-xs text-slate-400">
              Share your moments and tag a location to get discovered on the MILAN Map
            </p>
          </div>
        </div>

        <form onSubmit={handlePublish} className="space-y-4 text-xs">
          {/* Video Preview */}
          <div className="relative h-48 w-full rounded-2xl bg-black border border-slate-800 overflow-hidden flex items-center justify-center">
            <video
              src={videoUrl}
              poster={thumbnailUrl}
              className="w-full h-full object-cover opacity-75"
              muted
              playsInline
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-center p-3">
              <Upload className="w-6 h-6 text-purple-400 mb-1" />
              <span className="font-bold text-white text-xs">Video Selected & Ready</span>
              <span className="text-[10px] text-slate-300">HD 1080p MP4 Format</span>
            </div>
          </div>

          {/* Caption */}
          <div>
            <label className="block font-bold text-slate-300 mb-1">
              Caption
            </label>
            <textarea
              rows={2}
              required
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write a catchy caption about this spot..."
              className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-xs focus:ring-2 focus:ring-purple-500 focus:outline-hidden"
            />
          </div>

          {/* Hashtags */}
          <div>
            <label className="block font-bold text-slate-300 mb-1">
              Hashtags (Comma separated)
            </label>
            <input
              type="text"
              value={hashtags}
              onChange={(e) => setHashtags(e.target.value)}
              placeholder="CyberHub, GurugramVibes, Sunset"
              className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-xs focus:ring-2 focus:ring-purple-500 focus:outline-hidden"
            />
          </div>

          {/* Location Selector (Explicit Selection Required) */}
          <div>
            <label className="block font-bold text-slate-300 mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>Select Reel Location (For Map Discovery)</span>
              </span>
              <span className="text-[10px] text-emerald-400 font-semibold">
                ✓ Discovered on Map
              </span>
            </label>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2 max-h-36 overflow-y-auto">
              {LOCATION_PRESETS.map((loc) => {
                const isSelected = selectedLocation.name === loc.name && !customLocationName;
                return (
                  <button
                    key={loc.name}
                    type="button"
                    onClick={() => {
                      setSelectedLocation(loc);
                      setCustomLocationName('');
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'border-purple-500 bg-purple-950/40 text-white'
                        : 'border-slate-800 bg-slate-800/60 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="font-bold block truncate">{loc.name}</span>
                    <span className="text-[10px] text-slate-500 block">{loc.city}, {loc.state}</span>
                  </button>
                );
              })}
            </div>

            {/* Custom Location input */}
            <input
              type="text"
              value={customLocationName}
              onChange={(e) => setCustomLocationName(e.target.value)}
              placeholder="Or enter custom place (e.g. DLF Cyber Hub, Sector 29)..."
              className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-xs focus:ring-2 focus:ring-purple-500 focus:outline-hidden"
            />
          </div>

          {/* Upload Progress Bar */}
          {isUploading && (
            <div className="space-y-1.5 py-2">
              <div className="flex justify-between text-[11px] font-bold text-purple-300">
                <span>Processing & Publishing Reel...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-rose-500 transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              disabled={isUploading}
              className="px-4 py-2.5 rounded-xl text-slate-400 hover:text-white font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isUploading}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-rose-600 text-white font-bold shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>{isUploading ? 'Publishing...' : 'Publish Reel'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
