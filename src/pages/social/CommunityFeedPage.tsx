// ====================================================================
// MILAN PLATFORM — SOCIAL COMMUNITY & ENGAGEMENT FEED
// Instagram-style feeds, create post modal, likes, comments, bookmarking,
// trending interest topics, and direct connection links.
// ====================================================================

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Post, Profile } from '../../types';
import { ProfileDetailsModal } from '../../components/discovery/ProfileDetailsModal';
import { AIService } from '../../services/aiService';
import { 
  Heart, 
  MessageCircle, 
  Bookmark, 
  Share2, 
  Image, 
  Send, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  X, 
  Plus 
} from 'lucide-react';

export const CommunityFeedPage: React.FC = () => {
  const { posts, createPost, likePost, savePost, addComment, currentUser } = useAppStore();
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostMedia, setNewPostMedia] = useState('');
  const [newPostTag, setNewPostTag] = useState('Lifestyle');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [filterTag, setFilterTag] = useState<string>('All');

  const trendingTags = ['All', 'Architecture', 'Art', 'StartupLife', 'BakingJoy', 'Mindfulness', 'Travel'];

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    // AI moderation check
    const mod = AIService.moderateContent(newPostContent);
    if (!mod.isSafe) {
      alert(`Content Notice: ${mod.reason}`);
      return;
    }

    createPost(
      newPostContent.trim(),
      newPostMedia ? [newPostMedia] : [],
      newPostMedia ? 'image' : 'text',
      [newPostTag]
    );

    setNewPostContent('');
    setNewPostMedia('');
    setIsCreateOpen(false);
  };

  const handleCommentSubmit = (postId: string) => {
    if (!commentText.trim()) return;
    addComment(postId, commentText.trim());
    setCommentText('');
  };

  const filteredPosts = posts.filter((p) => {
    if (filterTag === 'All') return true;
    return p.tags?.includes(filterTag);
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-4rem)]">
      
      {/* Feed Header & Create Post Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black tracking-tight text-slate-900 dark:text-white">
            Milan Social Circle
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Authentic life stories, passions, and cultural reflections from verified members
          </p>
        </div>

        <button
          onClick={() => setIsCreateOpen(true)}
          className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-rose-600 to-burgundy-800 text-white font-bold text-xs shadow-md hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Share Story</span>
        </button>
      </div>

      {/* Trending Tags Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-4 scrollbar-none">
        <TrendingUp className="w-4 h-4 text-rose-500 shrink-0 mr-1" />
        {trendingTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setFilterTag(tag)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              filterTag === tag
                ? 'bg-burgundy-800 text-white shadow-xs'
                : 'bg-white dark:bg-darkbg-200 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-darkbg-100 hover:bg-slate-50'
            }`}
          >
            #{tag}
          </button>
        ))}
      </div>

      {/* Create Post Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-lg bg-white dark:bg-darkbg-200 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-darkbg-100">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-darkbg-100 mb-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Create a Social Story</h3>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-4">
              <textarea
                rows={4}
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="What inspires you today? Share a travel memory, favorite recipe, or artistic reflection..."
                className="w-full p-3 rounded-2xl border border-slate-200 dark:border-darkbg-100 bg-slate-50 dark:bg-darkbg-300 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-rose-500"
              />

              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Image Attachment URL (Optional)
                </label>
                <input
                  type="url"
                  value={newPostMedia}
                  onChange={(e) => setNewPostMedia(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Interest Category
                </label>
                <select
                  value={newPostTag}
                  onChange={(e) => setNewPostTag(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white"
                >
                  <option value="Lifestyle">Lifestyle</option>
                  <option value="Architecture">Architecture</option>
                  <option value="StartupLife">Startup & Career</option>
                  <option value="Travel">Travel</option>
                  <option value="Art">Art & Culture</option>
                  <option value="Mindfulness">Mindfulness</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md"
                >
                  Publish Story
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Posts List */}
      <div className="space-y-6">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className="rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Post Header */}
            <div className="p-4 flex items-center justify-between border-b border-slate-100 dark:border-darkbg-100">
              <div
                onClick={() => setSelectedProfile(post.author)}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <img
                  src={post.author.avatarUrl}
                  alt={post.author.displayName}
                  className="w-10 h-10 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:underline">
                      {post.author.displayName}
                    </h4>
                    {post.author.verifiedBadges?.govtId && (
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                    )}
                  </div>
                  <p className="text-[10px] text-slate-400">
                    {post.author.occupation} • {post.author.city} • {post.createdAt}
                  </p>
                </div>
              </div>

              {post.tags && post.tags.length > 0 && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-300">
                  #{post.tags[0]}
                </span>
              )}
            </div>

            {/* Media Image if present */}
            {post.mediaUrls && post.mediaUrls.length > 0 && (
              <div className="relative w-full max-h-[480px] bg-slate-950 overflow-hidden">
                <img
                  src={post.mediaUrls[0]}
                  alt="Post media"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Content Text */}
            <div className="p-4 sm:p-5">
              <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                {post.content}
              </p>

              {/* Interaction Bar */}
              <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-100 dark:border-darkbg-100">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => likePost(post.id)}
                    className={`flex items-center gap-1.5 text-xs font-bold transition-transform hover:scale-110 active:scale-95 ${
                      post.hasLiked ? 'text-rose-600' : 'text-slate-500 hover:text-rose-600'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${post.hasLiked ? 'fill-current' : ''}`} />
                    <span>{post.likesCount}</span>
                  </button>

                  <button
                    onClick={() =>
                      setActiveCommentPostId(
                        activeCommentPostId === post.id ? null : post.id
                      )
                    }
                    className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.commentsCount}</span>
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => savePost(post.id)}
                    className={`p-1 text-slate-500 hover:text-slate-800 ${
                      post.hasSaved ? 'text-amber-500' : ''
                    }`}
                    title="Save Post"
                  >
                    <Bookmark className={`w-4 h-4 ${post.hasSaved ? 'fill-current' : ''}`} />
                  </button>
                  <button className="p-1 text-slate-500 hover:text-slate-800" title="Share Post">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Comment Input Box */}
              {activeCommentPostId === post.id && (
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-darkbg-100 flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Write a thoughtful comment..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleCommentSubmit(post.id);
                    }}
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-darkbg-100 bg-slate-50 dark:bg-darkbg-300 text-xs text-slate-900 dark:text-white focus:outline-hidden"
                  />
                  <button
                    onClick={() => handleCommentSubmit(post.id)}
                    className="p-2 rounded-xl bg-rose-600 text-white hover:bg-rose-500"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Profile Details Modal */}
      <ProfileDetailsModal
        profile={selectedProfile}
        onClose={() => setSelectedProfile(null)}
        onLike={() => setSelectedProfile(null)}
        onPass={() => setSelectedProfile(null)}
        onSuperLike={() => setSelectedProfile(null)}
      />
    </div>
  );
};
