// ====================================================================
// MILAN PLATFORM — REELS VERTICAL FEED
// Immersive full-screen short video player, vertical snap gestures,
// double-tap heart like, comments drawer, location-tag navigation to Map,
// and creator follow actions.
// ====================================================================

import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { Reel, Profile } from '../../types';
import { ReelUploadModal } from '../../components/reels/ReelUploadModal';
import { ProfileDetailsModal } from '../../components/discovery/ProfileDetailsModal';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  MapPin, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  Plus, 
  Music, 
  ShieldCheck, 
  Send, 
  X, 
  MoreVertical, 
  Sparkles,
  ChevronUp,
  ChevronDown
} from 'lucide-react';

export const ReelsPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    reels,
    likeReel,
    saveReel,
    followReelCreator,
    addReelComment,
    setMapSelectedLocation,
    setMapDisplayMode,
    currentUser,
  } = useAppStore();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [showHeartBurst, setShowHeartBurst] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [creatorProfileModal, setCreatorProfileModal] = useState<Profile | null>(null);

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const currentReel: Reel = reels[currentIndex] || reels[0];

  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (video) {
        if (idx === currentIndex) {
          video.currentTime = 0;
          video.play().catch(() => {});
          setIsPlaying(true);
        } else {
          video.pause();
        }
      }
    });
  }, [currentIndex, reels]);

  const handleTogglePlay = () => {
    const video = videoRefs.current[currentIndex];
    if (video) {
      if (video.paused) {
        video.play();
        setIsPlaying(true);
      } else {
        video.pause();
        setIsPlaying(false);
      }
    }
  };

  const handleDoubleTap = () => {
    if (!currentReel.hasLiked) {
      likeReel(currentReel.id);
    }
    setShowHeartBurst(true);
    setTimeout(() => setShowHeartBurst(false), 900);
  };

  const handleLocationClick = (reel: Reel) => {
    setMapSelectedLocation({
      name: reel.locationName,
      lat: reel.approxLat,
      lng: reel.approxLng,
    });
    setMapDisplayMode('reels');
    navigate('/map');
  };

  const handleShare = async (reel: Reel) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Reel by ${reel.creator.displayName} on MILAN`,
          text: reel.caption,
          url: window.location.href,
        });
      } catch (e) {}
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link to Reel copied to clipboard!');
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    addReelComment(currentReel.id, commentInput.trim());
    setCommentInput('');
  };

  const goToNextReel = () => {
    if (currentIndex < reels.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const goToPrevReel = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="relative w-full h-[calc(100vh-4rem)] bg-black text-white flex items-center justify-center overflow-hidden select-none">
      
      {/* Upload Floating CTA */}
      <button
        onClick={() => setUploadModalOpen(true)}
        className="absolute top-4 right-4 z-30 px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-rose-600 hover:from-purple-500 hover:to-rose-500 text-white font-bold text-xs shadow-xl flex items-center gap-1.5 transition-transform hover:scale-105 active:scale-95"
      >
        <Plus className="w-4 h-4" />
        <span>Create Reel</span>
      </button>

      {/* Up / Down Navigation Controls (Desktop Helper) */}
      <div className="hidden lg:flex flex-col gap-2 absolute right-8 top-1/2 -translate-y-1/2 z-20">
        <button
          onClick={goToPrevReel}
          disabled={currentIndex === 0}
          className="p-3 rounded-full bg-slate-900/80 border border-slate-700 text-white hover:bg-slate-800 disabled:opacity-30 transition-all"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
        <button
          onClick={goToNextReel}
          disabled={currentIndex === reels.length - 1}
          className="p-3 rounded-full bg-slate-900/80 border border-slate-700 text-white hover:bg-slate-800 disabled:opacity-30 transition-all"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>

      {/* Main Video Viewport Container (9:16 mobile aspect ratio) */}
      <div className="relative w-full max-w-sm sm:max-w-md h-full max-h-[820px] bg-slate-950 overflow-hidden shadow-2xl flex flex-col justify-between sm:rounded-3xl border border-slate-800">
        
        {/* Background Video Player */}
        <div
          className="relative w-full h-full cursor-pointer"
          onClick={handleTogglePlay}
          onDoubleClick={handleDoubleTap}
        >
          <video
            ref={(el) => {
              videoRefs.current[currentIndex] = el;
            }}
            src={currentReel.videoUrl}
            poster={currentReel.thumbnailUrl}
            loop
            playsInline
            muted={isMuted}
            className="w-full h-full object-cover"
          />

          {/* Double-Tap Heart Burst Animation */}
          {showHeartBurst && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none animate-in zoom-in-50 duration-200">
              <Heart className="w-24 h-24 fill-rose-500 text-rose-500 drop-shadow-2xl animate-pulse" />
            </div>
          )}

          {/* Pause Indicator overlay */}
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 pointer-events-none">
              <div className="w-16 h-16 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center">
                <Play className="w-8 h-8 fill-white text-white ml-1" />
              </div>
            </div>
          )}

          {/* Top Audio Toggle & Reel Counter */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsMuted(!isMuted);
              }}
              className="p-2.5 rounded-full bg-black/50 backdrop-blur-md text-white hover:bg-black/70 transition-colors"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-black/50 backdrop-blur-md text-slate-300">
              {currentIndex + 1} / {reels.length}
            </span>
          </div>

          {/* Gradient Overlay for bottom text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-black/20 pointer-events-none" />

          {/* Right Floating Action Sidebar */}
          <div className="absolute bottom-20 right-3 z-20 flex flex-col items-center gap-4 text-center pointer-events-auto">
            {/* Creator Avatar with Follow Badge */}
            <div className="relative mb-1">
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setCreatorProfileModal(currentReel.creator);
                }}
                className="w-11 h-11 rounded-full overflow-hidden border-2 border-rose-500 shadow-xl cursor-pointer"
              >
                <img
                  src={currentReel.creator.avatarUrl}
                  alt={currentReel.creator.displayName}
                  className="w-full h-full object-cover"
                />
              </div>
              {!currentReel.isFollowing && currentReel.userId !== currentUser.userId && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    followReelCreator(currentReel.userId);
                  }}
                  className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-md hover:scale-110"
                >
                  <Plus className="w-3 h-3 stroke-3" />
                </button>
              )}
            </div>

            {/* Like Action */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                likeReel(currentReel.id);
              }}
              className="flex flex-col items-center gap-1 group"
            >
              <div
                className={`p-3 rounded-full backdrop-blur-md transition-transform group-hover:scale-110 active:scale-90 ${
                  currentReel.hasLiked
                    ? 'bg-rose-600 text-white'
                    : 'bg-black/50 text-white hover:bg-black/70'
                }`}
              >
                <Heart className={`w-5 h-5 ${currentReel.hasLiked ? 'fill-white' : ''}`} />
              </div>
              <span className="text-[10px] font-bold drop-shadow-md">
                {currentReel.likesCount}
              </span>
            </button>

            {/* Comments Action */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setCommentsOpen(true);
              }}
              className="flex flex-col items-center gap-1 group"
            >
              <div className="p-3 rounded-full bg-black/50 backdrop-blur-md text-white hover:bg-black/70 transition-transform group-hover:scale-110 active:scale-90">
                <MessageCircle className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold drop-shadow-md">
                {currentReel.commentsCount}
              </span>
            </button>

            {/* Save / Bookmark Action */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                saveReel(currentReel.id);
              }}
              className="flex flex-col items-center gap-1 group"
            >
              <div
                className={`p-3 rounded-full backdrop-blur-md transition-transform group-hover:scale-110 active:scale-90 ${
                  currentReel.hasSaved
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-black/50 text-white hover:bg-black/70'
                }`}
              >
                <Bookmark className={`w-5 h-5 ${currentReel.hasSaved ? 'fill-current' : ''}`} />
              </div>
              <span className="text-[10px] font-bold drop-shadow-md">Save</span>
            </button>

            {/* Share Action */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleShare(currentReel);
              }}
              className="flex flex-col items-center gap-1 group"
            >
              <div className="p-3 rounded-full bg-black/50 backdrop-blur-md text-white hover:bg-black/70 transition-transform group-hover:scale-110 active:scale-90">
                <Share2 className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold drop-shadow-md">Share</span>
            </button>
          </div>

          {/* Bottom Reel Caption & Location Tag */}
          <div className="absolute bottom-4 left-4 right-16 z-20 text-white pointer-events-auto">
            {/* Clickable Location Tag -> Navigates to Map! */}
            <div
              onClick={(e) => {
                e.stopPropagation();
                handleLocationClick(currentReel);
              }}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-black/60 hover:bg-rose-950/80 border border-rose-500/40 text-rose-300 text-[11px] font-bold cursor-pointer transition-colors shadow-md mb-2 group"
            >
              <MapPin className="w-3.5 h-3.5 text-rose-400 group-hover:animate-bounce" />
              <span className="truncate max-w-[200px]">{currentReel.locationName}</span>
              <span className="text-[9px] text-rose-400 font-semibold ml-1">Explore Map →</span>
            </div>

            {/* Creator Name & Verification */}
            <div className="flex items-center gap-2 mb-1.5">
              <h4
                onClick={(e) => {
                  e.stopPropagation();
                  setCreatorProfileModal(currentReel.creator);
                }}
                className="text-sm font-bold cursor-pointer hover:underline"
              >
                {currentReel.creator.displayName}
              </h4>
              {currentReel.creator.verifiedBadges?.govtId && (
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              )}
            </div>

            {/* Caption */}
            <p className="text-xs text-slate-200 leading-relaxed line-clamp-2">
              {currentReel.caption}
            </p>

            {/* Hashtags */}
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {currentReel.hashtags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-semibold text-rose-400 hover:underline"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Audio Track Info & Spinning Vinyl Disc */}
            <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-white/10 text-[10px] text-slate-300">
              <div className="flex items-center gap-2">
                <Music className="w-3.5 h-3.5 text-purple-400" />
                <span className="truncate max-w-[180px] font-medium">{currentReel.audioTrackName || 'Original Audio'}</span>
              </div>
              <div className="relative w-7 h-7 rounded-full bg-slate-950 border-2 border-white/40 flex items-center justify-center animate-spin-slow shadow-lg ring-2 ring-purple-500/40 shrink-0">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-xs" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Comments Bottom Drawer */}
      {commentsOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-xs">
          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl h-[65vh] flex flex-col justify-between text-white animate-in slide-in-from-bottom-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-bold">Comments ({currentReel.comments?.length || 0})</h3>
              <button
                onClick={() => setCommentsOpen(false)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {currentReel.comments && currentReel.comments.length > 0 ? (
                currentReel.comments.map((c) => (
                  <div key={c.id} className="flex items-start gap-3 text-xs">
                    <img
                      src={c.author.avatarUrl}
                      alt={c.author.displayName}
                      className="w-8 h-8 rounded-full object-cover border border-slate-700 mt-0.5"
                    />
                    <div className="flex-1 bg-slate-800/60 p-2.5 rounded-2xl">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-bold text-white text-[11px]">
                          {c.author.displayName}
                        </span>
                        <span className="text-[9px] text-slate-400">{c.createdAt}</span>
                      </div>
                      <p className="text-slate-300 leading-snug">{c.content}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-xs text-slate-400">
                  No comments yet. Be the first to share your thoughts!
                </div>
              )}
            </div>

            <form onSubmit={handleCommentSubmit} className="pt-3 border-t border-slate-800 flex items-center gap-2">
              <input
                type="text"
                placeholder="Add a comment on this Reel..."
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-xs text-white focus:outline-hidden focus:ring-2 focus:ring-purple-500"
              />
              <button
                type="submit"
                disabled={!commentInput.trim()}
                className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Creator Profile Modal */}
      <ProfileDetailsModal
        profile={creatorProfileModal}
        onClose={() => setCreatorProfileModal(null)}
        onLike={() => setCreatorProfileModal(null)}
        onPass={() => setCreatorProfileModal(null)}
        onSuperLike={() => setCreatorProfileModal(null)}
      />

      {/* Reel Upload Modal */}
      <ReelUploadModal
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
      />
    </div>
  );
};
