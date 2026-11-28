// ====================================================================
// MILAN PLATFORM — IN-CHAT MINI GAME SERVICE
// Interactive game templates for "Would You Rather" and "2 Truths & 1 Lie".
// Designed to keep conversation lively, spontaneous, and high-retention.
// ====================================================================

import { MiniGameSession, MiniGameType } from '../types';

export class MiniGameService {
  private static WOULD_YOU_RATHER_BANK = [
    {
      title: 'Late Night Food Dilemma',
      prompt: 'It’s 1:30 AM on a Friday night in NCR. Which spontaneous date are we picking?',
      optionA: '🍢 Street food night drive in Old Delhi for steaming kebabs & chai',
      optionB: '🍸 Rooftop jazz lounge cocktails & dessert at Cyber Hub Gurugram',
    },
    {
      title: 'Vacation Aesthetic',
      prompt: 'We just booked a spontaneous 1-week getaway. Where are we landing?',
      optionA: '🎒 Cozy backpacker hiking & indie cafes in Himachal / Europe',
      optionB: '🏖️ Sun-soaked private beach pool villa with sunset cocktails in South Goa',
    },
    {
      title: 'Ultimate Superpower Tradeoff',
      prompt: 'You have to sacrifice one forever:',
      optionA: '🔇 Never listen to any music or podcasts ever again',
      optionB: '🎬 Never watch any movies, shows, or reels ever again',
    },
    {
      title: 'Sunday Morning Vibe',
      prompt: 'Sunday 11:00 AM wake up ritual:',
      optionA: '🍳 Whipping up homemade fluffy pancakes & artisan coffee in cozy PJs',
      optionB: '🌿 Heading out for a brisk cycling trail followed by iced matcha at a café',
    },
  ];

  private static TWO_TRUTHS_ONE_LIE_BANK = [
    {
      title: 'Celebrity & Travel Confessions',
      prompt: 'One of these 3 statements is a complete lie! Can you spot which one?',
      options: [
        { text: 'I accidentally made eye contact with Shah Rukh Khan at Mumbai airport.', isLie: false },
        { text: 'I have never ever broken a single bone in my body.', isLie: false },
        { text: 'I can speak fluent conversational French after 3 Duolingo weeks.', isLie: true },
      ],
    },
    {
      title: 'Kitchen & Quirks',
      prompt: 'One of these is pure fiction! Guess the lie:',
      options: [
        { text: 'I put hot Maggi noodles between buttered toast slices.', isLie: false },
        { text: 'I have won a school-level chess championship medal.', isLie: false },
        { text: 'I can wake up at 5:00 AM every single morning without an alarm.', isLie: true },
      ],
    },
    {
      title: 'Adventures & Fears',
      prompt: 'Spot the lie in my life story:',
      options: [
        { text: 'I have done river rafting in Rishikesh in freezing January water.', isLie: false },
        { text: 'I am secretly terrified of butterflies and moths.', isLie: false },
        { text: 'I have never binge-watched an entire 10-episode series in one night.', isLie: true },
      ],
    },
  ];

  public static createWouldYouRatherGame(creatorId: string, index?: number): MiniGameSession {
    const idx = index !== undefined ? index % this.WOULD_YOU_RATHER_BANK.length : Math.floor(Math.random() * this.WOULD_YOU_RATHER_BANK.length);
    const item = this.WOULD_YOU_RATHER_BANK[idx];

    return {
      id: `game_wyr_${Date.now()}`,
      gameType: 'would_you_rather',
      creatorId,
      title: `🤔 ${item.title}`,
      prompt: item.prompt,
      options: [
        { id: 'opt_a', text: item.optionA },
        { id: 'opt_b', text: item.optionB },
      ],
      selectedOptionByUserId: {},
      isRevealed: false,
    };
  }

  public static createTwoTruthsOneLieGame(creatorId: string, index?: number): MiniGameSession {
    const idx = index !== undefined ? index % this.TWO_TRUTHS_ONE_LIE_BANK.length : Math.floor(Math.random() * this.TWO_TRUTHS_ONE_LIE_BANK.length);
    const item = this.TWO_TRUTHS_ONE_LIE_BANK[idx];

    return {
      id: `game_ttol_${Date.now()}`,
      gameType: 'two_truths_one_lie',
      creatorId,
      title: `🕵️ ${item.title}`,
      prompt: item.prompt,
      options: item.options.map((opt, i) => ({
        id: `opt_${i + 1}`,
        text: opt.text,
        isLie: opt.isLie,
      })),
      selectedOptionByUserId: {},
      isRevealed: false,
    };
  }
}
