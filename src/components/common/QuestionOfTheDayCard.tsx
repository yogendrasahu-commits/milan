// ====================================================================
// MILANLY V4.0 — QUESTION OF THE DAY (Section 7)
// Interactive daily icebreaker sparking organic, values-based connections
// ====================================================================

import React, { useState } from 'react';
import { 
  Sparkles, 
  MessageCircle, 
  Send, 
  Heart, 
  CheckCircle, 
  ThumbsUp, 
  Users,
  ChevronRight
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const QuestionOfTheDayCard: React.FC = () => {
  const { currentUser, registeredUsers, sendConnectionRequest, addNotification } = useAppStore();

  const [userAnswer, setUserAnswer] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [likedAnswers, setLikedAnswers] = useState<Record<string, boolean>>({});

  const dailyPrompt = {
    id: 'qotd_2026_11_19',
    category: 'Values & Lifestyle',
    question: 'What is a small, everyday gesture that makes you feel genuinely appreciated in a relationship?',
    date: 'Today • Nov 19',
  };

  const sampleCommunityAnswers = [
    {
      id: 'ans_01',
      author: registeredUsers[0] || { displayName: 'Anjali Sharma', age: 26, city: 'Delhi', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80', occupation: 'Architect' },
      answer: 'Remembering how I take my morning pour-over coffee and bringing me a fresh cup before a long design review.',
      likes: 24,
    },
    {
      id: 'ans_02',
      author: registeredUsers[1] || { displayName: 'Rohan Mehta', age: 29, city: 'Mumbai', avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80', occupation: 'Fintech Founder' },
      answer: 'Unplugging phones during dinner to have an uninterrupted, laugh-filled conversation about life and ideas.',
      likes: 31,
    },
  ];

  const handleSubmitAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer.trim()) return;

    setHasSubmitted(true);
    addNotification({
      title: '🌟 Question of the Day Answered',
      body: 'Your perspective is now visible to daily matches with shared values.',
      type: 'system',
    });
  };

  const toggleLikeAnswer = (id: string) => {
    setLikedAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleConnectOverAnswer = (author: any, answerText: string) => {
    sendConnectionRequest(author as any, `Loved your answer to the Question of the Day: "${answerText}" ✨`);
    addNotification({
      title: '💌 Connection Request Sent',
      body: `You connected with ${author.displayName} based on today's Question of the Day!`,
      type: 'match',
    });
  };

  return (
    <div className="p-6 rounded-3xl bg-[#26113d]/90 border border-[#d81783]/30 shadow-2xl backdrop-blur-2xl space-y-5 text-white">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#d81783] to-[#ad1457] flex items-center justify-center text-white shadow-[0_0_12px_rgba(216,23,131,0.6)]">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white flex items-center gap-1.5">
              Question of the Day
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#d81783]/20 text-[#ff6699] font-bold">
                {dailyPrompt.date}
              </span>
            </h3>
            <p className="text-[10px] text-slate-400">{dailyPrompt.category}</p>
          </div>
        </div>

        <span className="text-[10px] text-slate-400 flex items-center gap-1">
          <Users className="w-3 h-3 text-[#d81783]" /> 1,420 Responses
        </span>
      </div>

      {/* Question Prompt */}
      <div className="p-4 rounded-2xl bg-black/40 border border-white/10">
        <p className="font-serif italic text-base text-pink-100 leading-snug">
          "{dailyPrompt.question}"
        </p>
      </div>

      {/* Answer Form or User's Submission */}
      {hasSubmitted ? (
        <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 space-y-1 text-xs">
          <div className="flex items-center justify-between text-emerald-400 font-bold">
            <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4" /> Your Answer Posted</span>
            <span className="text-[10px] text-slate-400">Visible to compatible matches</span>
          </div>
          <p className="text-slate-200 italic pt-1">"{userAnswer}"</p>
        </div>
      ) : (
        <form onSubmit={handleSubmitAnswer} className="space-y-3">
          <textarea
            rows={2}
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Share your perspective (answers spark 3.2x more connection requests)..."
            className="w-full p-3 rounded-2xl bg-black/50 border border-white/15 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#d81783] resize-none"
          />
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-400">Authentic answers foster genuine connections.</span>
            <button
              type="submit"
              disabled={!userAnswer.trim()}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#d81783] to-[#ad1457] hover:scale-102 text-white font-bold text-xs shadow-[0_0_12px_rgba(216,23,131,0.5)] transition-all flex items-center gap-1.5 disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" /> Submit Answer
            </button>
          </div>
        </form>
      )}

      {/* Community Answers Preview */}
      <div className="space-y-3 pt-2 border-t border-white/10">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
          Recent Community Perspectives
        </h4>

        <div className="space-y-2.5">
          {sampleCommunityAnswers.map((ans) => {
            const isLiked = likedAnswers[ans.id];
            return (
              <div
                key={ans.id}
                className="p-3.5 rounded-2xl bg-black/30 border border-white/10 hover:border-[#d81783]/40 transition-all space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={ans.author.avatarUrl}
                      alt={ans.author.displayName}
                      className="w-7 h-7 rounded-full object-cover border border-[#d81783]"
                    />
                    <div>
                      <span className="font-bold text-white text-xs">{ans.author.displayName}</span>
                      <span className="text-[10px] text-slate-400 ml-1.5">{ans.author.city}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleLikeAnswer(ans.id)}
                      className={`text-[11px] flex items-center gap-1 transition-colors ${
                        isLiked ? 'text-[#ff6699] font-bold' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <ThumbsUp className="w-3 h-3" />
                      <span>{ans.likes + (isLiked ? 1 : 0)}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleConnectOverAnswer(ans.author, ans.answer)}
                      className="px-2.5 py-1 rounded-lg bg-[#d81783]/20 hover:bg-[#d81783] text-[#ff6699] hover:text-white text-[10px] font-bold transition-all flex items-center gap-1"
                    >
                      <Heart className="w-3 h-3 fill-current" /> Connect
                    </button>
                  </div>
                </div>

                <p className="text-slate-300 italic text-xs leading-relaxed">
                  "{ans.answer}"
                </p>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
