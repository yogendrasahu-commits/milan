// ====================================================================
// MILAN PLATFORM — EVENTS & COMMUNITIES HUB
// Interest-based groups, social meetups, online virtual mixers,
// and RSVP attendance tracking.
// ====================================================================

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Community, CommunityEvent } from '../../types';
import { 
  Users, 
  Calendar, 
  MapPin, 
  Clock, 
  Check, 
  Plus, 
  ExternalLink, 
  Sparkles, 
  Video 
} from 'lucide-react';

export const EventsCommunitiesPage: React.FC = () => {
  const { communities, joinCommunity, events, rsvpEvent, addNotification } = useAppStore();
  const [activeTab, setActiveTab] = useState<'events' | 'communities'>('events');

  const handleRsvp = (event: CommunityEvent) => {
    rsvpEvent(event.id);
    addNotification({
      title: event.isAttending ? 'RSVP Updated' : 'RSVP Confirmed! 🎉',
      body: event.isAttending
        ? `You updated attendance for ${event.title}.`
        : `You are confirmed for ${event.title}. Calendar reminder set.`,
      type: 'system',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-4rem)]">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black tracking-tight text-slate-900 dark:text-white">
            Communities & Events
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Connect around shared hobbies, weekend adventures, and curated singles mixers
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex rounded-2xl bg-slate-100 dark:bg-darkbg-200 p-1 text-xs font-bold">
          <button
            onClick={() => setActiveTab('events')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
              activeTab === 'events'
                ? 'bg-white dark:bg-darkbg-100 text-burgundy-900 dark:text-white shadow-xs'
                : 'text-slate-500'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 text-rose-500" />
            <span>Upcoming Mixers ({events.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('communities')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
              activeTab === 'communities'
                ? 'bg-white dark:bg-darkbg-100 text-burgundy-900 dark:text-white shadow-xs'
                : 'text-slate-500'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-indigo-500" />
            <span>Interest Circles ({communities.length})</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Upcoming Events */}
      {activeTab === 'events' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((evt) => (
            <div
              key={evt.id}
              className="rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 overflow-hidden shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 w-full bg-slate-900">
                  <img
                    src={evt.coverUrl}
                    alt={evt.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/60 text-white backdrop-blur-xs flex items-center gap-1">
                    {evt.eventType === 'online' ? (
                      <>
                        <Video className="w-3 h-3 text-rose-400" />
                        <span>Virtual Mixer</span>
                      </>
                    ) : (
                      <>
                        <MapPin className="w-3 h-3 text-emerald-400" />
                        <span>In-Person Meetup</span>
                      </>
                    )}
                  </span>

                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <span className="text-[10px] font-bold text-rose-300 block">
                      {evt.communityName}
                    </span>
                    <h3 className="text-base font-bold leading-snug line-clamp-1">
                      {evt.title}
                    </h3>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {evt.description}
                  </p>

                  <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-darkbg-100">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{evt.eventDate}</span>
                    </div>
                    <div className="flex items-center gap-2 truncate">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{evt.locationName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      <span>{evt.attendeeCount} confirmed attendees</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* RSVP Action Bar */}
              <div className="p-4 bg-slate-50 dark:bg-darkbg-100 border-t border-slate-100 dark:border-darkbg-200 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {evt.price || 'Free Admission'}
                </span>

                <button
                  onClick={() => handleRsvp(evt)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    evt.isAttending
                      ? 'bg-emerald-600 text-white'
                      : 'bg-rose-600 hover:bg-rose-500 text-white shadow-xs'
                  }`}
                >
                  {evt.isAttending ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Attending</span>
                    </>
                  ) : (
                    <>
                      <span>RSVP Free</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Communities */}
      {activeTab === 'communities' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {communities.map((comm) => (
            <div
              key={comm.id}
              className="p-6 rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl p-2 rounded-2xl bg-slate-50 dark:bg-darkbg-100">
                      {comm.iconUrl}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {comm.name}
                      </h3>
                      <span className="text-xs text-slate-400">
                        {comm.category} • {comm.memberCount} members
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => joinCommunity(comm.id)}
                    className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      comm.isJoined
                        ? 'bg-slate-100 dark:bg-darkbg-100 text-slate-600 dark:text-slate-300'
                        : 'bg-burgundy-800 text-white hover:bg-burgundy-700 shadow-xs'
                    }`}
                  >
                    {comm.isJoined ? 'Joined' : 'Join Circle'}
                  </button>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {comm.description}
                </p>

                {/* Recent Discussion Topics */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Recent Group Discussions
                  </span>
                  {comm.recentTopics.map((topic, idx) => (
                    <div
                      key={idx}
                      className="p-2 rounded-xl bg-slate-50 dark:bg-darkbg-100 text-xs text-slate-700 dark:text-slate-300 flex items-center justify-between"
                    >
                      <span className="truncate font-medium">• {topic}</span>
                      <span className="text-[10px] text-slate-400 ml-2">Active</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
