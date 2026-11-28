// ====================================================================
// MILANLY PLATFORM — MULTILINGUAL SERVICE & TRANSLATION ENGINE
// Implements Section 15: AI Intelligence & Multilingual Communication
// Supports major Indian languages:
// - English, Hindi (हिन्दी), Bengali (বাংলা), Tamil (தமிழ்),
// - Telugu (తెలుగు), Marathi (मराठी), and Gujarati (ગુજરાતી).
// Provides in-chat translation hints and culturally resonant conversation starters.
// ====================================================================

export type SupportedLanguage = 'en' | 'hi' | 'bn' | 'ta' | 'te' | 'mr' | 'gu';

export interface LanguageOption {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳' },
];

export interface MultilingualStarter {
  id: string;
  category: 'icebreaker' | 'culture' | 'weekend' | 'deep';
  translations: Record<SupportedLanguage, string>;
}

export const MULTILINGUAL_STARTERS: MultilingualStarter[] = [
  {
    id: 'starter_1',
    category: 'icebreaker',
    translations: {
      en: 'Hi! What song has been on repeat for you lately?',
      hi: 'नमस्ते! आजकल कौन सा गाना आपके दिल को छू रहा है?',
      bn: 'নমস্কার! আজকাল কোন গানটা আপনার মনে বারবার বাজছে?',
      ta: 'வணக்கம்! சமீபத்தில் உங்கள் மனதில் ஒலிக்கும் பாடல் எது?',
      te: 'నమస్కారం! ఈ మధ్య మీరు పదే పదే వింటున్న పాట ఏమిటి?',
      mr: 'नमस्कार! सध्या कोणते गाणे तुमच्या मनात सतत वाजत आहे?',
      gu: 'નમસ્તે! આજકાલ તમારું મનપસંદ ગીત કયું છે?',
    },
  },
  {
    id: 'starter_2',
    category: 'weekend',
    translations: {
      en: 'Are you more of a cozy homebody on Sundays, or do you love outdoor adventures?',
      hi: 'रविवार को घर पर सुकून पसंद है या बाहर नई जगहें एक्सप्लोर करना?',
      bn: 'রবিবারে কি ঘরে আরাম করতে ভালোবাসেন, নাকি বাইরে ঘুরতে যেতে পছন্দ করেন?',
      ta: 'ஞாயிற்றுக்கிழமைகளில் வீட்டில் ஓய்வெடுக்க பிடிக்குமா அல்லது வெளியே செல்ல பிடிக்குமா?',
      te: 'ఆదివారం ఇంట్లో విశ్రాంతి తీసుకోవడం ఇష్టమా, లేక బయట తిరగడం ఇష్టమా?',
      mr: 'रविवारी घरी विश्रांती घेणे आवडते की बाहेर फिरायला जाणे?',
      gu: 'રવિવારે ઘરમાં આરામ કરવો ગમે છે કે બહાર ફરવા જવું?',
    },
  },
  {
    id: 'starter_3',
    category: 'culture',
    translations: {
      en: 'What is your absolute favorite hometown food that everyone must try?',
      hi: 'आपके शहर का ऐसा कौन सा खाना है जो हर किसी को ज़रूर आज़माना चाहिए?',
      bn: 'আপনার শহরের সেরা কোন খাবারটা সবার একবার ট্রাই করা উচিত?',
      ta: 'உங்கள் ஊரின் சிறந்த உணவு எது, அனைவரும் சுவைக்க வேண்டியது?',
      te: 'మీ ఊరిలో అందరూ తప్పక రుచి చూడాల్సిన ప్రత్యేక వంటకం ఏమిటి?',
      mr: 'तुमच्या गावातील असा कोणता पदार्थ आहे जो सर्वांनी नक्की चाखला पाहिजे?',
      gu: 'તમારા શહેરનું એવું કયું ખાવાનું છે જે દરેકે અચૂક ટેસ્ટ કરવું જોઈએ?',
    },
  },
  {
    id: 'starter_4',
    category: 'deep',
    translations: {
      en: 'What is a value or principle you cherish most in life?',
      hi: 'ज़िंदगी में आपके लिए सबसे अनमोल मूल्य या सिद्धांत क्या है?',
      bn: 'জীবনের কোন মূল্যবোধ আপনার কাছে সবচেয়ে বেশি গুরুত্বপূর্ণ?',
      ta: 'வாழ்க்கையில் நீங்கள் மிகவும் மதிக்கும் கொள்கை எது?',
      te: 'జీవితంలో మీరు అత్యంత విలువైనదిగా భావించే సిద్ధాంతం ఏమిటి?',
      mr: 'आयुष्यात तुमच्यासाठी सर्वात महत्त्वाचे मूल्य कोणते आहे?',
      gu: 'જીવનમાં તમારા માટે સૌથી મહત્વપૂર્ણ મૂલ્ય કયું છે?',
    },
  },
];

export class MultilingualService {
  /**
   * Translates common message intent to target language
   */
  public static getStartersByLanguage(lang: SupportedLanguage): string[] {
    return MULTILINGUAL_STARTERS.map((s) => s.translations[lang] || s.translations.en);
  }

  /**
   * Simulates real-time translation for in-chat cross-language messaging
   */
  public static translateMessage(text: string, targetLang: SupportedLanguage): {
    translatedText: string;
    sourceLang: string;
    targetLang: SupportedLanguage;
    isTranslated: boolean;
  } {
    if (targetLang === 'en') {
      return {
        translatedText: text,
        sourceLang: 'auto',
        targetLang: 'en',
        isTranslated: false,
      };
    }

    // Match against known starters or provide phonetic/vernacular assistance
    const matchedStarter = MULTILINGUAL_STARTERS.find(
      (s) => s.translations.en.toLowerCase() === text.toLowerCase().trim()
    );

    if (matchedStarter && matchedStarter.translations[targetLang]) {
      return {
        translatedText: matchedStarter.translations[targetLang],
        sourceLang: 'en',
        targetLang,
        isTranslated: true,
      };
    }

    // Friendly assisted note for vernacular communication
    const langObj = SUPPORTED_LANGUAGES.find((l) => l.code === targetLang);
    return {
      translatedText: text, // Preserves exact original text while indicating language context
      sourceLang: 'en',
      targetLang,
      isTranslated: false,
    };
  }

  /**
   * UI Localized strings for core platform interfaces
   */
  public static getLocalizedUIText(key: string, lang: SupportedLanguage): string {
    const UI_DICTIONARY: Record<string, Record<SupportedLanguage, string>> = {
      connect: {
        en: 'Send Request',
        hi: 'कनेक्शन भेजें',
        bn: 'অনুরোধ পাঠান',
        ta: 'இணைப்பு கோரிக்கை',
        te: 'కనెక్షన్ పంపండి',
        mr: 'कनेक्शन पाठवा',
        gu: 'કનેક્શન મોકલો',
      },
      accepted: {
        en: 'Connected',
        hi: 'जुड़ गए',
        bn: 'সংযুক্ত',
        ta: 'இணைக்கப்பட்டது',
        te: 'కనెక్ట్ అయ్యారు',
        mr: 'जोडले गेले',
        gu: 'જોડાયા',
      },
      verifiedBadge: {
        en: 'Verified Profile',
        hi: 'सत्यापित प्रोफाइल',
        bn: 'যাচাইকৃত প্রোফাইল',
        ta: 'சரிபார்க்கப்பட்ட சுயவிவரம்',
        te: 'ధృవీకరించబడిన ప్రొఫైల్',
        mr: 'सत्यापित प्रोफाइल',
        gu: 'ચકાસાયેલ પ્રોફાઇલ',
      },
      freeForever: {
        en: '100% Free Forever',
        hi: 'हमेशा के लिए 100% मुफ़्त',
        bn: 'চিরকালের জন্য 100% বিনামূল্যে',
        ta: 'எப்போதும் 100% இலவசம்',
        te: 'ఎప్పటికీ 100% ఉచితం',
        mr: 'कायमस्वरूपी 100% मोफत',
        gu: 'હંમેશા માટે 100% મફત',
      },
    };

    return UI_DICTIONARY[key]?.[lang] || UI_DICTIONARY[key]?.en || key;
  }
}
