// ====================================================================
// MILAN PLATFORM — AI DATING & COMPATIBILITY SUITE
// Bio generator, icebreakers, date ideas generator & content guardrails
// ====================================================================

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { AIService } from '../../services/aiService';
import { 
  Bot, 
  Sparkles, 
  Coffee, 
  MessageSquare, 
  FileText, 
  Check, 
  Copy, 
  ShieldCheck, 
  Lightbulb 
} from 'lucide-react';

export const AiAssistantPage: React.FC = () => {
  const { currentUser, updateCurrentUser, addNotification } = useAppStore();

  const [activeTab, setActiveTab] = useState<'bio' | 'icebreaker' | 'date_ideas'>('bio');
  
  // Bio Generator State
  const [occupation, setOccupation] = useState(currentUser.occupation || 'Software Architect');
  const [city, setCity] = useState(currentUser.city || 'Bengaluru');
  const [hobbies, setHobbies] = useState(currentUser.interests.join(', ') || 'Coffee, Cycling, Indie films');
  const [generatedBios, setGeneratedBios] = useState<{ title: string; text: string }[]>([]);

  // Date Ideas State
  const [dateCity, setDateCity] = useState(currentUser.city || 'Bengaluru');
  const [dateIdeas, setDateIdeas] = useState<{ title: string; category: string; description: string }[]>([]);

  const handleGenerateBio = () => {
    const hobbyArr = hobbies.split(',').map((h) => h.trim());
    const bios = AIService.generateBioSuggestions(occupation, city, hobbyArr);
    setGeneratedBios(bios);
  };

  const handleApplyBio = (bioText: string) => {
    updateCurrentUser({ bio: bioText });
    addNotification({
      title: 'Profile Bio Updated! ✨',
      body: 'Your new AI-refined introduction has been saved to your profile.',
      type: 'system',
    });
  };

  const handleGenerateDateIdeas = () => {
    const ideas = AIService.generateDateIdeas(dateCity, currentUser.interests);
    setDateIdeas(ideas);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-4rem)]">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-950 via-burgundy-900 to-darkbg-300 text-white mb-8 border border-purple-900/40 shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center">
            <Bot className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-purple-300">
            Milan Intelligence Suite
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-black tracking-tight">
          AI Dating & Compatibility Assistant
        </h1>
        <p className="text-xs text-purple-200/80 mt-1 max-w-xl leading-relaxed">
          Craft compelling profile introductions, discover effortless icebreakers, and curate charming first-date itineraries without awkward guesswork.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex rounded-2xl bg-slate-100 dark:bg-darkbg-200 p-1 mb-8 text-xs font-bold">
        <button
          onClick={() => setActiveTab('bio')}
          className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeTab === 'bio'
              ? 'bg-white dark:bg-darkbg-100 text-purple-900 dark:text-white shadow-xs'
              : 'text-slate-500'
          }`}
        >
          <FileText className="w-4 h-4 text-purple-500" />
          <span>AI Bio Generator</span>
        </button>
        <button
          onClick={() => setActiveTab('icebreaker')}
          className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeTab === 'icebreaker'
              ? 'bg-white dark:bg-darkbg-100 text-purple-900 dark:text-white shadow-xs'
              : 'text-slate-500'
          }`}
        >
          <MessageSquare className="w-4 h-4 text-rose-500" />
          <span>Icebreaker Prompts</span>
        </button>
        <button
          onClick={() => setActiveTab('date_ideas')}
          className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeTab === 'date_ideas'
              ? 'bg-white dark:bg-darkbg-100 text-purple-900 dark:text-white shadow-xs'
              : 'text-slate-500'
          }`}
        >
          <Coffee className="w-4 h-4 text-amber-500" />
          <span>Curated Date Ideas</span>
        </button>
      </div>

      {/* Tab 1: Bio Generator */}
      {activeTab === 'bio' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Personalize Your AI Bio
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Profession / Calling
                </label>
                <input
                  type="text"
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  City
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Passions & Hobbies (Comma separated)
                </label>
                <input
                  type="text"
                  value={hobbies}
                  onChange={(e) => setHobbies(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <button
              onClick={handleGenerateBio}
              className="px-6 py-3 rounded-xl bg-purple-700 hover:bg-purple-600 text-white font-bold text-xs shadow-md flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate 3 Bio Styles</span>
            </button>
          </div>

          {generatedBios.length > 0 && (
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Recommended Bios
              </h4>
              <div className="grid grid-cols-1 gap-4">
                {generatedBios.map((bio, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 shadow-sm space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-purple-700 dark:text-purple-300">
                        {bio.title}
                      </span>
                      <button
                        onClick={() => handleApplyBio(bio.text)}
                        className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-[11px] font-bold shadow-xs hover:bg-rose-500"
                      >
                        Apply to Profile
                      </button>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed italic">
                      "{bio.text}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Icebreaker Prompts */}
      {activeTab === 'icebreaker' && (
        <div className="space-y-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
              High-Engagement Conversation Starters
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Skip boring "hey" messages. These prompts stimulate thoughtful responses.
            </p>

            <div className="space-y-3">
              {[
                'Between a peaceful mountain getaway or a vibrant bustling food city, what is your ideal spontaneous weekend?',
                'What is an album, book, or movie that fundamentally changed how you view your creative passions?',
                'If you could master any musical instrument or artisan craft by tomorrow morning, which would you pick?',
                'What is the best piece of wisdom an elder or mentor ever gave you about relationships?',
                'What is an eccentric culinary combination that you swear by, even if people give you funny looks?'
              ].map((prompt, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-darkbg-100 text-xs text-slate-800 dark:text-slate-200 flex items-center justify-between border border-slate-100 dark:border-darkbg-200"
                >
                  <span className="italic">"{prompt}"</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(prompt);
                      alert('Copied prompt to clipboard!');
                    }}
                    className="p-1.5 text-slate-400 hover:text-purple-600 shrink-0 ml-3"
                    title="Copy Prompt"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Curated Date Ideas */}
      {activeTab === 'date_ideas' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Discover Low-Pressure, Memorable Date Ideas
            </h3>
            <div className="flex gap-3">
              <input
                type="text"
                value={dateCity}
                onChange={(e) => setDateCity(e.target.value)}
                placeholder="Enter city (e.g. Bengaluru, Mumbai, Pune)"
                className="flex-1 p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 text-xs bg-slate-50 dark:bg-darkbg-300 text-slate-900 dark:text-white"
              />
              <button
                onClick={handleGenerateDateIdeas}
                className="px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-600 text-white font-bold text-xs shadow-md"
              >
                Find Ideas
              </button>
            </div>
          </div>

          {dateIdeas.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {dateIdeas.map((idea, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      {idea.category}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                      {idea.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      {idea.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
