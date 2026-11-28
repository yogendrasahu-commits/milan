// ====================================================================
// MILAN PLATFORM — REALISTIC INITIAL DATA & MOCK PROFILES
// Diverse profiles across Gurugram, Delhi NCR, Bengaluru, Mumbai, Pune
// with complete hierarchical locations, Reels, Communities & Events
// ====================================================================

import { Profile, Post, Community, CommunityEvent, SubscriptionPlan, Reel, ChemistryQuestion, DateRecommendation, ConnectionRequest } from '../types';

export const CURRENT_USER_MOCK: Profile = {
  id: 'user_current_01',
  userId: 'usr_me',
  displayName: 'Aarav Sharma',
  age: 28,
  dob: '1998-05-14',
  gender: 'male',
  bio: 'Lead Product Designer in Gurugram. Passionate about minimalism, specialty pour-over coffee, indie music, and weekend cycling.',
  occupation: 'Lead Product Designer',
  education: 'B.Des, National Institute of Design (NID)',
  annualIncome: '₹28 - ₹35 Lakhs',
  heightCm: 180,
  
  // Hierarchical Profile Location
  country: 'India',
  state: 'Haryana',
  city: 'Gurugram',
  localityArea: 'DLF Phase 3',
  approxLat: 28.4950,
  approxLng: 77.0890,
  showLocality: true,
  enableMapDiscovery: true, // Appears on the People Map

  languages: ['English', 'Hindi', 'Punjabi'],
  interests: ['Design', 'Coffee', 'Cycling', 'Indie Music', 'Photography', 'Travel'],
  diet: 'Vegetarian',
  smoking: 'Never',
  drinking: 'Socially',
  religion: 'Hindu',
  motherTongue: 'Hindi',
  maritalStatus: 'Never Married',
  avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
  voiceBioUrl: 'https://actions.google.com/sounds/v1/human_voices/applause_and_cheering.ogg',
  voiceBioDurationSec: 15,
  voiceBioPrompt: 'My Sunday morning ritual in Gurugram ☕',
  voiceBioWaveform: [25, 45, 80, 65, 90, 70, 50, 85, 95, 60, 40, 75, 55, 30, 20],
  photos: [
    {
      id: 'photo_me_1',
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
      isPrimary: true,
      order: 1,
    },
    {
      id: 'photo_me_2',
      url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
      isPrimary: false,
      order: 2,
    },
    {
      id: 'photo_me_3',
      url: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80',
      isPrimary: false,
      order: 3,
    }
  ],
  datingBio: 'Looking for someone to explore rooftop cafes at Cyber Hub, exchange podcast recommendations, and cook weekend brunches with.',
  datingIntentions: ['Long-term relationship', 'Dating with intention'],
  seriousGoals: ['Building an emotionally secure partnership', 'Settling down in NCR or Bengaluru within 2 years'],
  relationshipValues: ['Open communication', 'Mutual ambition', 'Kindness', 'Sense of humor'],
  matrimonialDetails: {
    familyType: 'Nuclear',
    familyValues: 'Moderate',
    fatherOccupation: 'Retired Bank Manager',
    motherOccupation: 'Educator',
    siblings: '1 Younger Sister (Married)',
    gotraOrSubcaste: 'Vashishta',
    manglikStatus: 'No',
    horoscopeMatchRequired: false,
    familyAssisted: true,
    familyManagerRole: 'Self & Parents managed'
  },
  relationshipModes: {
    dating: true,
    serious: true,
    matrimony: true,
    currentActive: 'dating',
    hideFromDating: false,
    hideFromSerious: false,
    hideFromMatrimony: false,
  },
  preferences: {
    minAge: 24,
    maxAge: 32,
    maxDistanceKm: 50,
    preferredGenders: ['female'],
    preferredReligions: ['Hindu', 'Any'],
    preferredDiet: ['Vegetarian', 'Eggetarian', 'Any']
  },
  personalityAnswers: [
    {
      category: 'values',
      question: 'What is non-negotiable for you in a partner?',
      answer: 'Mutual empathy, active listening, and celebrating each other\'s professional passions.'
    },
    {
      category: 'lifestyle',
      question: 'How do you spend an ideal Sunday?',
      answer: 'Pour-over coffee, 30km bike ride, morning market visit, and watching an indie film in the evening.'
    },
    {
      category: 'communication',
      question: 'When conflicts arise, how do you handle them?',
      answer: 'Take a short pause to collect thoughts, then talk it out gently without silent treatment.'
    },
    {
      category: 'goals',
      question: 'Where do you see yourself in five years?',
      answer: 'Leading my own design studio, having a cozy home with a large library, and traveling twice a year.'
    }
  ],
  verifiedBadges: {
    email: true,
    phone: true,
    selfie: true,
    govtId: true,
  },
  zodiacSign: 'Taurus ♉',
  zodiacElement: 'Earth',
  cosmicMatchPercent: 96,
  musicAnthem: {
    song: 'Starboy',
    artist: 'The Weeknd',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=200&q=80',
  },
  lifestyleDNA: ['🌙 Night Owl', '☕ Specialty Pour-Over', '🎒 Spontaneous Trips', '🐾 Dog Lover'],
  profileAura: 'crimson',
  verificationTier: 'diamond',
  isOnline: true,
  lastActive: 'Just now'
};

export const MOCK_PROFILES: Profile[] = [
  {
    id: 'prof_ananya_01',
    userId: 'usr_ananya',
    email: 'ananya.roy@milan.app',
    phone: '9876543211',
    displayName: 'Ananya Roy',
    age: 26,
    dob: '2000-03-21',
    gender: 'female',
    bio: 'Architect & urban sketcher in Gurugram. If you enjoy rooftop heritage walks, tacos at Cyber Hub, and vinyl records, we\'ll get along.',
    occupation: 'Senior Urban Architect',
    education: 'B.Arch, CEPT University Ahmedabad',
    annualIncome: '₹22 - ₹26 Lakhs',
    heightCm: 167,
    
    // Gurugram Location
    country: 'India',
    state: 'Haryana',
    city: 'Gurugram',
    localityArea: 'Sector 29 & Cyber Hub',
    approxLat: 28.4682,
    approxLng: 77.0632,
    showLocality: true,
    enableMapDiscovery: true,

    languages: ['English', 'Bengali', 'Hindi'],
    interests: ['Architecture', 'Sketching', 'Indie Music', 'Tacos', 'Art Exhibitions', 'Travel'],
    diet: 'Eggetarian',
    smoking: 'Never',
    drinking: 'Socially',
    religion: 'Hindu',
    motherTongue: 'Bengali',
    maritalStatus: 'Never Married',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    voiceBioUrl: 'https://actions.google.com/sounds/v1/human_voices/crowd_talking_outdoor.ogg',
    voiceBioDurationSec: 15,
    voiceBioPrompt: 'Architectural rooftops & indie music 🎶',
    voiceBioWaveform: [30, 60, 85, 95, 75, 55, 90, 100, 80, 45, 65, 85, 50, 35, 25],
    photos: [
      {
        id: 'photo_ananya_1',
        url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
        isPrimary: true,
        order: 1
      },
      {
        id: 'photo_ananya_2',
        url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
        isPrimary: false,
        order: 2
      },
      {
        id: 'photo_ananya_3',
        url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
        isPrimary: false,
        order: 3,
        isPrivateVault: true, // Private Vault photo: blurred until unlocked
      }
    ],
    datingBio: 'Looking for thoughtful conversations, spontaneous museum dates, and great dessert places around Gurugram & Delhi.',
    datingIntentions: ['Long-term relationship', 'Meaningful connection'],
    seriousGoals: ['Work-life balance with artistic freedom', 'A partner who shares my curiosity for world cultures'],
    relationshipValues: ['Honesty', 'Emotional maturity', 'Creative expression'],
    matrimonialDetails: {
      familyType: 'Nuclear',
      familyValues: 'Liberal',
      fatherOccupation: 'Professor of Literature (Calcutta University)',
      motherOccupation: 'Botanist',
      siblings: 'None (Only child)',
      gotraOrSubcaste: 'Kashyap',
      manglikStatus: 'No',
      horoscopeMatchRequired: false,
      familyAssisted: false
    },
    relationshipModes: {
      dating: true,
      serious: true,
      matrimony: true,
      currentActive: 'dating',
    },
    preferences: {
      minAge: 25,
      maxAge: 32,
      maxDistanceKm: 30,
      preferredGenders: ['male'],
    },
    personalityAnswers: [
      {
        category: 'values',
        question: 'What gives you energy after a long week?',
        answer: 'Brewing Darjeeling tea and filling a sketchbook with urban courtyard designs.'
      },
      {
        category: 'communication',
        question: 'How do you express appreciation?',
        answer: 'Small thoughtful gestures, handwritten notes, and remembering tiny details you mentioned weeks ago.'
      }
    ],
    verifiedBadges: {
      email: true,
      phone: true,
      selfie: true,
      govtId: true
    },
    zodiacSign: 'Scorpio ♏',
    zodiacElement: 'Water',
    cosmicMatchPercent: 94,
    musicAnthem: {
      song: 'Kesariya • Acoustic',
      artist: 'Pritam, Arijit Singh',
      coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=200&q=80',
    },
    lifestyleDNA: ['🎨 Urban Sketcher', '☕ Oat Milk Flat White', '🏖️ South Goa Sunsets', '🌿 Indoor Plant Mom'],
    profileAura: 'violet',
    verificationTier: 'diamond',
    isOnline: true,
    lastActive: '5 mins ago'
  },
  {
    id: 'prof_kabir_06',
    userId: 'usr_kabir',
    email: 'kabir.verma@milan.app',
    phone: '9876543212',
    displayName: 'Kabir Verma',
    age: 29,
    dob: '1997-04-12',
    gender: 'male',
    bio: 'FinTech Growth Lead at DLF Cyber City, Gurugram. Marathon runner, filter coffee addict, and vinyl collector.',
    occupation: 'FinTech Growth Lead',
    education: 'B.Tech IIT Roorkee, MBA FMS Delhi',
    annualIncome: '₹38 - ₹45 Lakhs',
    heightCm: 182,

    // Gurugram Cyber Hub
    country: 'India',
    state: 'Haryana',
    city: 'Gurugram',
    localityArea: 'DLF Cyber Hub',
    approxLat: 28.4952,
    approxLng: 77.0886,
    showLocality: true,
    enableMapDiscovery: true,

    languages: ['English', 'Hindi', 'Punjabi'],
    interests: ['FinTech', 'Running', 'Coffee', 'Startups', 'Rock Climbing'],
    diet: 'Non-Vegetarian',
    smoking: 'Never',
    drinking: 'Socially',
    religion: 'Hindu',
    motherTongue: 'Hindi',
    maritalStatus: 'Never Married',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    voiceBioUrl: 'https://actions.google.com/sounds/v1/human_voices/male_laugh.ogg',
    voiceBioDurationSec: 14,
    voiceBioPrompt: 'Running trail tips & startup debates 🏃‍♂️',
    voiceBioWaveform: [40, 70, 90, 60, 80, 100, 85, 70, 55, 75, 90, 65, 45, 30, 20],
    photos: [
      {
        id: 'photo_kabir_1',
        url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
        isPrimary: true,
        order: 1
      }
    ],
    datingBio: 'Looking for a running buddy and deep dinner conversations after work in Cyber Hub.',
    datingIntentions: ['Long-term relationship'],
    relationshipModes: {
      dating: true,
      serious: true,
      matrimony: false,
      currentActive: 'dating',
    },
    preferences: {
      minAge: 24,
      maxAge: 30,
      maxDistanceKm: 25,
      preferredGenders: ['female']
    },
    verifiedBadges: {
      email: true,
      phone: true,
      selfie: true,
      govtId: true
    },
    zodiacSign: 'Cancer ♋',
    zodiacElement: 'Water',
    cosmicMatchPercent: 95,
    musicAnthem: {
      song: 'Heat Waves',
      artist: 'Glass Animals',
      coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=200&q=80',
    },
    lifestyleDNA: ['🏃 10K Runner', '☕ Cyber Hub Cold Brew', '📚 Non-Fiction Reader', '🏔️ Manali Treks'],
    profileAura: 'champagne',
    verificationTier: 'diamond',
    isOnline: true,
    lastActive: 'Just now'
  },
  {
    id: 'prof_meera_02',
    userId: 'usr_meera',
    displayName: 'Dr. Meera Iyer',
    age: 29,
    dob: '1997-09-10',
    gender: 'female',
    bio: 'Pediatric Resident at Manipal Hospital. Passionate about child health, classical Carnatic violin, and mountain trekking.',
    occupation: 'Pediatric Resident',
    education: 'MBBS, MD Pediatrics, AIIMS New Delhi',
    annualIncome: '₹25 - ₹30 Lakhs',
    heightCm: 164,
    
    // Bengaluru Location
    country: 'India',
    state: 'Karnataka',
    city: 'Bengaluru',
    localityArea: 'Indiranagar',
    approxLat: 12.9784,
    approxLng: 77.6408,
    showLocality: true,
    enableMapDiscovery: true,

    languages: ['English', 'Tamil', 'Hindi', 'Kannada'],
    interests: ['Violin', 'Trekking', 'Medicine', 'Yoga', 'Reading', 'Volunteering'],
    diet: 'Vegetarian',
    smoking: 'Never',
    drinking: 'Never',
    religion: 'Hindu',
    motherTongue: 'Tamil',
    maritalStatus: 'Never Married',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
    photos: [
      {
        id: 'photo_meera_1',
        url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
        isPrimary: true,
        order: 1
      },
      {
        id: 'photo_meera_2',
        url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
        isPrimary: false,
        order: 2
      }
    ],
    datingBio: 'Seeking someone warm, grounded, and intellectually stimulating.',
    datingIntentions: ['Marriage / Matrimony', 'Serious relationship'],
    seriousGoals: ['Looking to marry in late 2026 / early 2027', 'Living a healthy, grounded and compassionate life'],
    relationshipValues: ['Integrity', 'Family closeness', 'Humility', 'Shared discipline'],
    matrimonialDetails: {
      familyType: 'Nuclear',
      familyValues: 'Traditional',
      fatherOccupation: 'Senior Scientist, ISRO',
      motherOccupation: 'Homemaker & Carnatic Music Teacher',
      siblings: '1 Elder Brother (Software Architect in Seattle)',
      gotraOrSubcaste: 'Bharadwaja',
      manglikStatus: 'No',
      horoscopeMatchRequired: true,
      familyAssisted: true,
      familyManagerRole: 'Profile managed jointly with mother'
    },
    relationshipModes: {
      dating: false,
      serious: true,
      matrimony: true,
      currentActive: 'matrimony',
    },
    preferences: {
      minAge: 27,
      maxAge: 33,
      maxDistanceKm: 60,
      preferredGenders: ['male'],
      preferredReligions: ['Hindu'],
      preferredDiet: ['Vegetarian']
    },
    personalityAnswers: [
      {
        category: 'goals',
        question: 'What does a fulfilling marriage look like?',
        answer: 'Being each other\'s safe harbor through demanding careers while keeping spiritual and cultural roots alive.'
      }
    ],
    verifiedBadges: {
      email: true,
      phone: true,
      selfie: true,
      govtId: true
    },
    isOnline: false,
    lastActive: '2 hours ago'
  },
  {
    id: 'prof_tanya_03',
    userId: 'usr_tanya',
    displayName: 'Tanya Kapoor',
    age: 27,
    dob: '1999-01-18',
    gender: 'female',
    bio: 'Product Manager at a FinTech unicorn. Amateur baker, Pilates enthusiast, and avid traveler.',
    occupation: 'Senior Product Manager',
    education: 'B.Tech IIT Delhi, MBA ISB Hyderabad',
    annualIncome: '₹40 - ₹48 Lakhs',
    heightCm: 170,

    // Mumbai Location
    country: 'India',
    state: 'Maharashtra',
    city: 'Mumbai',
    localityArea: 'Bandra West',
    approxLat: 19.0596,
    approxLng: 72.8295,
    showLocality: true,
    enableMapDiscovery: true,

    languages: ['English', 'Hindi', 'Punjabi'],
    interests: ['Fintech', 'Pilates', 'Baking', 'Travel', 'Wine Tasting', 'Tennis'],
    diet: 'Non-Vegetarian',
    smoking: 'Never',
    drinking: 'Socially',
    religion: 'Sikh',
    motherTongue: 'Punjabi',
    maritalStatus: 'Never Married',
    avatarUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80',
    photos: [
      {
        id: 'photo_tanya_1',
        url: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80',
        isPrimary: true,
        order: 1
      },
      {
        id: 'photo_tanya_2',
        url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
        isPrimary: false,
        order: 2
      }
    ],
    datingBio: 'Looking for a witty partner who can banter, enjoys weekend getaways, and doesn’t mind being my dessert taste-tester.',
    datingIntentions: ['Long-term relationship', 'Dating leading to marriage'],
    seriousGoals: ['Looking for someone equally driven yet playful', 'Relocation open for right partner'],
    relationshipValues: ['Equality', 'Humor', 'Ambition', 'Loyalty'],
    matrimonialDetails: {
      familyType: 'Nuclear',
      familyValues: 'Liberal',
      fatherOccupation: 'Businessman (Automobile components)',
      motherOccupation: 'Interior Stylist',
      siblings: '1 Younger Brother (College)',
      manglikStatus: 'Does not matter',
      horoscopeMatchRequired: false,
      familyAssisted: false
    },
    relationshipModes: {
      dating: true,
      serious: true,
      matrimony: true,
      currentActive: 'serious',
    },
    preferences: {
      minAge: 27,
      maxAge: 34,
      maxDistanceKm: 100,
      preferredGenders: ['male']
    },
    personalityAnswers: [
      {
        category: 'lifestyle',
        question: 'What is your favorite travel memory?',
        answer: 'Hiking the Cinque Terre trail in Italy followed by fresh pesto focaccia by the sea.'
      }
    ],
    verifiedBadges: {
      email: true,
      phone: true,
      selfie: true,
      govtId: true
    },
    zodiacSign: 'Cancer ♋',
    zodiacElement: 'Water',
    cosmicMatchPercent: 95,
    musicAnthem: {
      song: 'Heat Waves',
      artist: 'Glass Animals',
      coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=200&q=80',
    },
    lifestyleDNA: ['🏃 10K Runner', '☕ Cyber Hub Cold Brew', '📚 Non-Fiction Reader', '🏔️ Manali Treks'],
    profileAura: 'champagne',
    verificationTier: 'diamond',
    isOnline: true,
    lastActive: 'Just now'
  },
  {
    id: 'prof_riya_07',
    userId: 'usr_riya',
    displayName: 'Riya Sen',
    age: 25,
    dob: '2001-02-14',
    gender: 'female',
    bio: 'Brand Strategist in Central Delhi. Loves art gallery openings, indie bookshops, and vintage film photography.',
    occupation: 'Brand Strategist',
    education: 'M.A. Media & Communications, DU',
    annualIncome: '₹18 - ₹22 Lakhs',
    heightCm: 165,

    // Delhi Location
    country: 'India',
    state: 'Delhi',
    city: 'Delhi',
    localityArea: 'Connaught Place & Mandi House',
    approxLat: 28.6315,
    approxLng: 77.2167,
    showLocality: true,
    enableMapDiscovery: true,

    languages: ['English', 'Hindi', 'Bengali'],
    interests: ['Art Galleries', 'Literature', 'Film Photography', 'History', 'Coffee'],
    diet: 'Vegetarian',
    smoking: 'Never',
    drinking: 'Rarely',
    religion: 'Hindu',
    motherTongue: 'Hindi',
    maritalStatus: 'Never Married',
    avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
    photos: [
      {
        id: 'photo_riya_1',
        url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
        isPrimary: true,
        order: 1
      }
    ],
    datingBio: 'Let’s explore the art cafes around Mandi House and discuss our favorite books.',
    datingIntentions: ['Long-term relationship'],
    relationshipModes: {
      dating: true,
      serious: true,
      matrimony: false,
      currentActive: 'dating',
    },
    preferences: {
      minAge: 25,
      maxAge: 32,
      maxDistanceKm: 35,
      preferredGenders: ['male']
    },
    verifiedBadges: {
      email: true,
      phone: true,
      selfie: true,
      govtId: true
    },
    isOnline: true,
    lastActive: 'Active today'
  },
  {
    id: 'prof_priya_05',
    userId: 'usr_priya',
    displayName: 'Priya Deshmukh',
    age: 28,
    dob: '1998-11-29',
    gender: 'female',
    bio: 'Chartered Accountant in Pune. Classical dance (Kathak), Maharashtrian cuisine, and Sunday morning runs in Koregaon Park.',
    occupation: 'Senior Associate, Ernst & Young',
    education: 'CA, B.Com, St. Xavier\'s College Mumbai',
    annualIncome: '₹26 - ₹32 Lakhs',
    heightCm: 162,

    // Pune Location
    country: 'India',
    state: 'Maharashtra',
    city: 'Pune',
    localityArea: 'Koregaon Park',
    approxLat: 18.5362,
    approxLng: 73.8940,
    showLocality: true,
    enableMapDiscovery: true,

    languages: ['English', 'Marathi', 'Hindi'],
    interests: ['Kathak', 'Running', 'Finance', 'Literature', 'Cooking', 'Gardening'],
    diet: 'Vegetarian',
    smoking: 'Never',
    drinking: 'Never',
    religion: 'Hindu',
    motherTongue: 'Marathi',
    maritalStatus: 'Never Married',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    photos: [
      {
        id: 'photo_priya_1',
        url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
        isPrimary: true,
        order: 1
      }
    ],
    datingBio: 'Seeking a kind, family-oriented partner with shared cultural values and high ambitions.',
    datingIntentions: ['Marriage'],
    seriousGoals: ['Looking to marry a compatible partner within 12-18 months'],
    relationshipValues: ['Trust', 'Family respect', 'Mutual support', 'Positivity'],
    matrimonialDetails: {
      familyType: 'Joint',
      familyValues: 'Traditional',
      fatherOccupation: 'Executive Engineer (PWD)',
      motherOccupation: 'Home Maker',
      siblings: '2 Brothers (Both Engineers)',
      gotraOrSubcaste: 'Deshastha Brahmin',
      manglikStatus: 'No',
      horoscopeMatchRequired: true,
      familyAssisted: true,
      familyManagerRole: 'Profile assisted by parents'
    },
    relationshipModes: {
      dating: false,
      serious: true,
      matrimony: true,
      currentActive: 'matrimony'
    },
    preferences: {
      minAge: 27,
      maxAge: 33,
      maxDistanceKm: 150,
      preferredGenders: ['male'],
      preferredReligions: ['Hindu']
    },
    verifiedBadges: {
      email: true,
      phone: true,
      selfie: true,
      govtId: true
    },
    isOnline: false,
    lastActive: 'Yesterday'
  },
  {
    id: 'prof_anjali_01',
    userId: 'usr_anjali',
    email: 'anjali.sharma@milanly.com',
    phone: '9811223344',
    displayName: 'Anjali Sharma',
    age: 26,
    dob: '2000-08-12',
    gender: 'female',
    bio: 'Software Engineer in Delhi. Passionate about reading, weekend badminton, indie acoustic music, and exploring rooftop cafés.',
    occupation: 'Software Engineer',
    education: 'B.Tech in Computer Science, IIT Delhi',
    annualIncome: '₹24 - ₹30 Lakhs',
    heightCm: 163, // 5'4"
    country: 'India',
    state: 'Delhi',
    city: 'Delhi',
    localityArea: 'Connaught Place & South Delhi',
    approxLat: 28.6315,
    approxLng: 77.2167,
    showLocality: true,
    enableMapDiscovery: true,
    languages: ['English', 'Hindi'],
    interests: ['Travel', 'Music', 'Fitness', 'Books'],
    diet: 'Vegetarian',
    smoking: 'Never',
    drinking: 'Socially',
    religion: 'Hindu',
    motherTongue: 'Hindi',
    maritalStatus: 'Never Married',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    photos: [
      {
        id: 'photo_anjali_1',
        url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
        isPrimary: true,
        order: 1
      }
    ],
    datingBio: 'Looking for a thoughtful, driven partner with a good sense of humor who loves books, fitness, and spontaneous road trips.',
    relationshipModes: {
      dating: true,
      serious: true,
      matrimony: true,
      currentActive: 'dating',
    },
    preferences: {
      minAge: 25,
      maxAge: 32,
      maxDistanceKm: 50,
      preferredGenders: ['male'],
      preferredReligions: ['Hindu']
    },
    verifiedBadges: {
      email: true,
      phone: true,
      selfie: true,
      govtId: true
    },
    zodiacSign: 'Virgo ♍',
    zodiacElement: 'Earth',
    cosmicMatchPercent: 98,
    profileAura: 'crimson',
    verificationTier: 'diamond',
    isOnline: true,
    lastActive: 'Online now'
  },
  {
    id: 'prof_rohan_01',
    userId: 'usr_rohan',
    email: 'rohan.mehta@milanly.com',
    phone: '9822334455',
    displayName: 'Rohan Mehta',
    age: 28,
    dob: '1998-02-14',
    gender: 'male',
    bio: 'Senior Product Strategist in Mumbai. Avid traveler, fitness enthusiast, loves live jazz and conversations over pour-over coffee.',
    occupation: 'Senior Product Strategist',
    education: 'MBA, SPJIMR Mumbai',
    annualIncome: '₹32 - ₹40 Lakhs',
    heightCm: 182,
    country: 'India',
    state: 'Maharashtra',
    city: 'Mumbai',
    localityArea: 'Bandra West',
    approxLat: 19.0596,
    approxLng: 72.8295,
    showLocality: true,
    enableMapDiscovery: true,
    languages: ['English', 'Hindi', 'Gujarati'],
    interests: ['Travel', 'Fitness', 'Coffee', 'Music'],
    diet: 'Vegetarian',
    smoking: 'Never',
    drinking: 'Socially',
    religion: 'Hindu',
    motherTongue: 'Gujarati',
    maritalStatus: 'Never Married',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    photos: [
      {
        id: 'photo_rohan_1',
        url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
        isPrimary: true,
        order: 1
      }
    ],
    relationshipModes: {
      dating: true,
      serious: true,
      matrimony: true,
      currentActive: 'dating',
    },
    preferences: {
      minAge: 24,
      maxAge: 30,
      maxDistanceKm: 100,
      preferredGenders: ['female'],
      preferredReligions: ['Hindu']
    },
    verifiedBadges: {
      email: true,
      phone: true,
      selfie: true,
      govtId: true
    },
    zodiacSign: 'Leo ♌',
    zodiacElement: 'Fire',
    cosmicMatchPercent: 96,
    profileAura: 'crimson',
    verificationTier: 'diamond',
    isOnline: true,
    lastActive: '5 mins ago'
  },
  {
    id: 'prof_sneha_01',
    userId: 'usr_sneha',
    email: 'sneha.kapoor@milanly.com',
    phone: '9833445566',
    displayName: 'Sneha Kapoor',
    age: 26,
    dob: '2000-09-18',
    gender: 'female',
    bio: 'Brand Consultant in Delhi NCR. Weekend baker, dog mom, and travel lover.',
    occupation: 'Senior Brand Consultant',
    education: 'M.A. Communication, Jamia Millia Islamia',
    annualIncome: '₹20 - ₹25 Lakhs',
    heightCm: 165,
    country: 'India',
    state: 'Delhi',
    city: 'Delhi',
    localityArea: 'South Extension, Delhi',
    approxLat: 28.5700,
    approxLng: 77.2200,
    showLocality: true,
    enableMapDiscovery: true,
    languages: ['English', 'Hindi', 'Punjabi'],
    interests: ['Travel', 'Food', 'Design', 'Yoga'],
    diet: 'Vegetarian',
    smoking: 'Never',
    drinking: 'Socially',
    religion: 'Hindu',
    motherTongue: 'Punjabi',
    maritalStatus: 'Never Married',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
    photos: [
      {
        id: 'photo_sneha_1',
        url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
        isPrimary: true,
        order: 1
      }
    ],
    relationshipModes: {
      dating: true,
      serious: true,
      matrimony: true,
      currentActive: 'dating',
    },
    preferences: {
      minAge: 25,
      maxAge: 32,
      maxDistanceKm: 60,
      preferredGenders: ['male'],
      preferredReligions: ['Hindu']
    },
    verifiedBadges: {
      email: true,
      phone: true,
      selfie: true,
      govtId: true
    },
    zodiacSign: 'Taurus ♉',
    zodiacElement: 'Earth',
    cosmicMatchPercent: 94,
    profileAura: 'champagne',
    verificationTier: 'gold',
    isOnline: false,
    lastActive: '20 mins ago'
  }
];

// Complete Location-Tagged Reels Suite
export const MOCK_REELS: Reel[] = [
  {
    id: 'reel_01',
    userId: 'usr_ananya',
    creator: MOCK_PROFILES[0], // Ananya Roy
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    caption: 'Golden hour architectural sketches at Cyber Hub rooftop! The skyline here never fails to inspire 🌇📐',
    hashtags: ['CyberHub', 'Gurugram', 'ArchitectureVibes', 'GoldenHour'],
    locationName: 'Cyber Hub, Gurugram',
    localityArea: 'Cyber Hub',
    city: 'Gurugram',
    state: 'Haryana',
    country: 'India',
    approxLat: 28.4952,
    approxLng: 77.0886,
    viewsCount: 3840,
    likesCount: 642,
    commentsCount: 48,
    sharesCount: 32,
    hasLiked: false,
    hasSaved: true,
    isFollowing: true,
    audioTrackName: 'Prateek Kuhad • Kasoor (Acoustic)',
    createdAt: '2 hours ago',
    comments: [
      {
        id: 'rc_1',
        reelId: 'reel_01',
        author: CURRENT_USER_MOCK,
        content: 'The lighting on that facade sketch is gorgeous!',
        createdAt: '1 hour ago',
        likesCount: 12
      },
      {
        id: 'rc_2',
        reelId: 'reel_01',
        author: MOCK_PROFILES[1],
        content: 'Cyber Hub evenings in winter are unmatched 🙌',
        createdAt: '45 mins ago',
        likesCount: 5
      }
    ]
  },
  {
    id: 'reel_02',
    userId: 'usr_kabir',
    creator: MOCK_PROFILES[1], // Kabir Verma
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    caption: 'Morning 10k run around DLF Phase 3 followed by pour-over Ethiopian roast! Who is up for a weekend run? 🏃‍♂️☕',
    hashtags: ['DLFPhase3', 'GurugramRunners', 'CoffeeTime', 'FitnessSingles'],
    locationName: 'DLF Phase 3, Gurugram',
    localityArea: 'DLF Phase 3',
    city: 'Gurugram',
    state: 'Haryana',
    country: 'India',
    approxLat: 28.4950,
    approxLng: 77.0890,
    viewsCount: 2910,
    likesCount: 418,
    commentsCount: 36,
    sharesCount: 19,
    hasLiked: true,
    hasSaved: false,
    audioTrackName: 'Diljit Dosanjh • Lover (Lo-Fi)',
    createdAt: '5 hours ago',
    comments: [
      {
        id: 'rc_3',
        reelId: 'reel_02',
        author: MOCK_PROFILES[0],
        content: 'That cafe has the best cold brew in Phase 3!',
        createdAt: '3 hours ago',
        likesCount: 8
      }
    ]
  },
  {
    id: 'reel_03',
    userId: 'usr_me',
    creator: CURRENT_USER_MOCK, // Aarav Sharma
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    caption: 'Testing product prototypes and sketching new interface concepts in Indiranagar! 🌿🎨',
    hashtags: ['Indiranagar', 'BengaluruDesign', 'WorkVibes'],
    locationName: 'Indiranagar, Bengaluru',
    localityArea: '100ft Road Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    approxLat: 12.9784,
    approxLng: 77.6408,
    viewsCount: 4520,
    likesCount: 890,
    commentsCount: 62,
    sharesCount: 44,
    hasLiked: false,
    hasSaved: true,
    audioTrackName: 'Anuv Jain • Baarishein',
    createdAt: '1 day ago',
    comments: []
  },
  {
    id: 'reel_04',
    userId: 'usr_tanya',
    creator: MOCK_PROFILES[3], // Tanya Kapoor
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80',
    caption: 'Sunset breeze along Bandra Bandstand! Salt air and good playlists heal everything 🌊🌅',
    hashtags: ['BandraWest', 'MumbaiVibes', 'SunsetStroll'],
    locationName: 'Bandra Bandstand, Mumbai',
    localityArea: 'Bandra West',
    city: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    approxLat: 19.0596,
    approxLng: 72.8295,
    viewsCount: 6810,
    likesCount: 1240,
    commentsCount: 95,
    sharesCount: 78,
    hasLiked: true,
    hasSaved: true,
    audioTrackName: 'AP Dhillon • With You',
    createdAt: '2 days ago',
    comments: []
  },
  {
    id: 'reel_05',
    userId: 'usr_riya',
    creator: MOCK_PROFILES[4], // Riya Sen
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
    caption: 'Vintage book hunting in Connaught Place colonnades on Sunday morning ☕📚',
    hashtags: ['ConnaughtPlace', 'DelhiDiaries', 'BookLovers'],
    locationName: 'Connaught Place, Delhi',
    localityArea: 'Inner Circle CP',
    city: 'Delhi',
    state: 'Delhi',
    country: 'India',
    approxLat: 28.6315,
    approxLng: 77.2167,
    viewsCount: 3120,
    likesCount: 520,
    commentsCount: 42,
    sharesCount: 28,
    hasLiked: false,
    hasSaved: false,
    audioTrackName: 'The Local Train • Choona',
    createdAt: '3 days ago',
    comments: []
  }
];

export const MOCK_COMMUNITIES: Community[] = [
  {
    id: 'comm_cyberhub_singles',
    name: 'Gurugram & Cyber Hub Socialites',
    slug: 'gurugram-cyberhub',
    description: 'Founders, tech professionals, and creatives in Cyber City, Golf Course Road, and DLF Phases meeting for weekend brunches and after-work socials.',
    category: 'Lifestyle & Hobbies',
    bannerUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    iconUrl: '🏙️',
    memberCount: 4120,
    isJoined: true,
    recentTopics: ['Best cafe spots in Cyber Hub for first dates', 'Friday evening rooftop mixer at Sector 29', 'Weekend cycling to Aravali bio-diversity park']
  },
  {
    id: 'comm_coffee_bangalore',
    name: 'Coffee & Conversations Bangalore',
    slug: 'coffee-bangalore',
    description: 'A cozy circle for singles in Bengaluru who appreciate artisanal brews, quiet corners, and rich intellectual banter.',
    category: 'Lifestyle & Hobbies',
    bannerUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    iconUrl: '☕',
    memberCount: 2480,
    isJoined: true,
    recentTopics: ['Best pour-over cafes in Indiranagar', 'Should first dates always be coffee dates?', 'Saturday morning brew meetup']
  },
  {
    id: 'comm_weekend_trekkers',
    name: 'Western Ghats & Aravali Trekkers',
    slug: 'aravali-trekkers',
    description: 'Outdoor enthusiasts, trail runners, and campers. Connecting nature-loving singles for weekend trails and campfires.',
    category: 'Adventure & Outdoors',
    bannerUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    iconUrl: '⛰️',
    memberCount: 3820,
    isJoined: true,
    recentTopics: ['Aravali trail run this Saturday morning', 'Kudremukh trek next weekend', 'Camping under starlight']
  },
  {
    id: 'comm_matrimony_verified',
    name: 'Milan Verified Matrimonial Circle',
    slug: 'matrimony-verified',
    description: 'A trusted, ID-verified sanctuary for families and serious individuals seeking prospective life partners with transparency.',
    category: 'Matrimonial & Marriage',
    bannerUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
    iconUrl: '💍',
    memberCount: 8940,
    isJoined: true,
    recentTopics: ['Questions to ask before family introductions', 'Navigating career relocations post marriage', 'Traditional vs modern rituals']
  }
];

export const MOCK_EVENTS: CommunityEvent[] = [
  {
    id: 'evt_gurugram_rooftop',
    communityId: 'comm_cyberhub_singles',
    communityName: 'Gurugram & Cyber Hub Socialites',
    title: 'Cyber Hub Sunset Acoustic & Cocktail Mixer',
    description: 'Join verified singles in Gurugram for live acoustic jazz, craft cocktails, and low-pressure conversations at a premier Cyber Hub rooftop venue.',
    coverUrl: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80',
    eventType: 'offline',
    locationName: 'Rooftop Lounge, DLF Cyber Hub, Gurugram',
    eventDate: 'This Friday • 7:30 PM',
    organizerName: 'Milan NCR Host Team',
    attendeeCount: 38,
    isAttending: true,
    price: 'Free Entry'
  },
  {
    id: 'evt_coffee_social',
    communityId: 'comm_coffee_bangalore',
    communityName: 'Coffee & Conversations Bangalore',
    title: 'Indiranagar Sunday Morning Coffee Walk',
    description: 'Stroll through 100ft road, taste 3 micro-lot coffees at Araku & Blue Tokai, and meet like-minded Bangalore singles in an easygoing setting.',
    coverUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    eventType: 'offline',
    locationName: 'Araku Coffee, 12th Main Indiranagar, Bengaluru',
    eventDate: 'This Sunday • 10:30 AM',
    organizerName: 'Rohan & Sanya (Community Leads)',
    attendeeCount: 24,
    isAttending: false,
    price: 'Free'
  },
  {
    id: 'evt_matrimony_webinar',
    communityId: 'comm_matrimony_verified',
    communityName: 'Milan Verified Matrimonial Circle',
    title: 'Virtual Mixer: Tech & Creative Professionals (26-32)',
    description: 'A structured, 60-minute video mixer with 5-minute break-out rooms designed for working professionals exploring matrimonial matching.',
    coverUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    eventType: 'online',
    locationName: 'Milan Live Video Room',
    eventDate: 'Next Saturday • 7:00 PM',
    organizerName: 'Milan Matrimony Host',
    attendeeCount: 46,
    isAttending: false,
    price: 'Complimentary for Premium'
  }
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'post_01',
    author: MOCK_PROFILES[0], // Ananya Roy
    content: 'Finished sketching the stone pillars at Somnathpur temple today. There is something profoundly meditative about Indian architecture that modern steel and glass simply cannot recreate. What historical monument in India has touched you the most? 🏛️✨',
    mediaUrls: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'],
    mediaType: 'image',
    visibility: 'public',
    likesCount: 142,
    commentsCount: 28,
    hasLiked: true,
    hasSaved: false,
    tags: ['Architecture', 'Art', 'HeritageIndia', 'WeekendThoughts'],
    createdAt: '3 hours ago'
  },
  {
    id: 'post_02',
    author: MOCK_PROFILES[3], // Tanya Kapoor
    content: 'Just closed our Series B round with the product team in Mumbai! 🎉 Celebrating with handmade pistachio raspberry tart. Remember: work should elevate your soul, not consume it. Always keep room for laughter and good food.',
    mediaUrls: ['https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80'],
    mediaType: 'image',
    visibility: 'public',
    likesCount: 215,
    commentsCount: 34,
    hasLiked: false,
    hasSaved: true,
    tags: ['StartupLife', 'BakingJoy', 'Milestones'],
    createdAt: '6 hours ago'
  }
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'plan_free',
    code: 'free',
    name: 'Milan Free',
    priceInr: 0,
    durationMonths: 1,
    features: [
      'Standard profile creation across all 3 modes',
      'Daily 25 Swipe Likes',
      'Standard mutual matching & 1-on-1 text messaging',
      'Basic age and city filters',
      'People & Reels map discovery'
    ]
  },
  {
    id: 'plan_plus',
    code: 'plus',
    name: 'Milan Plus',
    priceInr: 499,
    durationMonths: 1,
    badgeText: 'POPULAR',
    features: [
      'Unlimited Likes in Dating & Serious modes',
      '5 Super Likes per week to stand out',
      'Rewind / Undo your last swipe anytime',
      '1 Free Profile Boost per month (5x visibility)',
      'Advanced filters (Religion, Diet, Lifestyle, Education)',
      'Ad-free premium browsing experience'
    ]
  },
  {
    id: 'plan_premium',
    code: 'premium',
    name: 'Milan Premium',
    priceInr: 999,
    durationMonths: 1,
    badgeText: 'BEST VALUE',
    features: [
      'Everything in Milan Plus',
      'See Who Liked You (Unlock all admirers immediately)',
      'Incognito Mode (Only be seen by profiles you like)',
      'Passport / Change Discovery Location anywhere in India or worldwide',
      'AI Icebreaker & Deep Compatibility Insights',
      'Priority delivery for chat messages',
      'HD Voice and Video Calling with matches'
    ]
  },
  {
    id: 'plan_vip_matrimony',
    code: 'vip_matrimony',
    name: 'VIP Matrimonial Suite',
    priceInr: 2499,
    durationMonths: 3,
    badgeText: 'SERIOUS INTENTIONS',
    features: [
      'Full Matrimonial Privileges + All Milan Premium features',
      'Verified Trust Shield Badge on your profile',
      'Family-assisted co-pilot controls with role permissions',
      'Direct contact number unlocking upon mutual consent',
      'Dedicated relationship advisor guidance & curated weekly matches',
      'Downloadable PDF Biodata with verified credentials'
    ]
  }
];

// ====================================================================
// 7-MINUTE NIGHT SPEED CHEMISTRY QUESTIONS
// ====================================================================

export const MOCK_CHEMISTRY_QUESTIONS: ChemistryQuestion[] = [
  // Round 1: Vibe Check
  {
    id: 'chem_01',
    round: 1,
    category: 'vibe',
    prompt: 'Ideal Sunday Morning Ritual?',
    optionA: { text: 'Fresh Filter Coffee & Vinyl Music', emoji: '☕' },
    optionB: { text: 'Sunrise 10k Run & Protein Smoothie', emoji: '🏃‍♂️' },
  },
  {
    id: 'chem_02',
    round: 1,
    category: 'vibe',
    prompt: 'Weekend Getaway Choice?',
    optionA: { text: 'Quiet Mountain Cabin in Himachal', emoji: '🏔️' },
    optionB: { text: 'Vibrant Beach Resort & Sunset Shacks in Goa', emoji: '🏖️' },
  },
  {
    id: 'chem_03',
    round: 1,
    category: 'vibe',
    prompt: 'First Date Venue Atmosphere?',
    optionA: { text: 'Cozy Artisanal Cafe with Low Lighting', emoji: '🕯️' },
    optionB: { text: 'Bustling Rooftop Lounge with Live Acoustic Set', emoji: '🌇' },
  },

  // Round 2: Deep Dilemma
  {
    id: 'chem_04',
    round: 2,
    category: 'dilemma',
    prompt: 'When You Disagree with Your Partner?',
    optionA: { text: 'Talk it out immediately before sleeping', emoji: '🗣️' },
    optionB: { text: 'Take 2 hours to calm down & reflect first', emoji: '🧘' },
  },
  {
    id: 'chem_05',
    round: 2,
    category: 'dilemma',
    prompt: 'Relationship Financial Vision?',
    optionA: { text: 'Shared joint account for all life goals', emoji: '🤝' },
    optionB: { text: 'Independent finances + mutual shared pool', emoji: '💳' },
  },
  {
    id: 'chem_06',
    round: 2,
    category: 'dilemma',
    prompt: 'Career Ambition vs Personal Life?',
    optionA: { text: 'Deep hustle now to achieve early financial freedom', emoji: '🚀' },
    optionB: { text: 'Strict 6 PM boundaries to enjoy everyday moments', emoji: '🌿' },
  },

  // Round 3: Values & Green Flags
  {
    id: 'chem_07',
    round: 3,
    category: 'values',
    prompt: 'Biggest Relationship Green Flag?',
    optionA: { text: 'Emotional safety & never having to guess their feelings', emoji: '💚' },
    optionB: { text: 'Great witty banter & laughing together under pressure', emoji: '✨' },
  },
  {
    id: 'chem_08',
    round: 3,
    category: 'values',
    prompt: 'Marriage & Family Dynamics?',
    optionA: { text: 'Close-knit family dinners every single weekend', emoji: '👨‍👩‍👧‍👦' },
    optionB: { text: 'Balanced personal space with warm festival reunions', emoji: '🏡' },
  },
];

// ====================================================================
// AI DATE CONCIERGE — CURATED LOCATION-BASED VENUES
// ====================================================================

export const MOCK_DATE_RECOMMENDATIONS: DateRecommendation[] = [
  // Gurugram / Cyber Hub
  {
    id: 'date_gurugram_01',
    name: 'Di Ghent Café',
    tagline: 'Artisanal Belgian brews & quiet romantic courtyards',
    category: 'Artisan Cafe',
    rating: 4.8,
    costForTwo: '₹1,400 for two',
    address: 'Cross Point Mall, DLF Phase 4, Gurugram',
    localityArea: 'DLF Phase 4 & Cyber Hub',
    city: 'Gurugram',
    approxLat: 28.4715,
    approxLng: 77.0910,
    imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
    sharedVibeReason: 'Matches your mutual passion for pour-over coffees, architecture books, and quiet thoughtful talks.',
    aiSuggestedIcebreaker: 'Ask about her favorite architectural sketching spots in NCR while trying their classic waffles!',
    recommendedTime: 'Saturday, 11:30 AM – 2:00 PM',
  },
  {
    id: 'date_gurugram_02',
    name: 'Santi Wine Bar & Rooftop',
    tagline: 'Panoramic Cyber Hub skyline & live indie acoustics',
    category: 'Romantic Rooftop',
    rating: 4.9,
    costForTwo: '₹2,600 for two',
    address: 'DLF Cyber Hub, Level 2, Gurugram',
    localityArea: 'DLF Cyber Hub',
    city: 'Gurugram',
    approxLat: 28.4952,
    approxLng: 77.0886,
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    sharedVibeReason: 'Perfect sunset lighting overlooking Cyber Hub skyline with mellow indie music background.',
    aiSuggestedIcebreaker: 'Celebrate your 92% chemistry match by sharing your all-time favorite travel disaster story!',
    recommendedTime: 'Friday, 7:30 PM – 10:00 PM',
  },
  {
    id: 'date_gurugram_03',
    name: 'Roots — Café in the Park',
    tagline: 'Sunlit open-air garden cafe under neem trees',
    category: 'Scenic & Outdoor',
    rating: 4.7,
    costForTwo: '₹950 for two',
    address: 'Rajiv Gandhi Renewable Energy Park, Sector 29, Gurugram',
    localityArea: 'Sector 29',
    city: 'Gurugram',
    approxLat: 28.4682,
    approxLng: 77.0632,
    imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    sharedVibeReason: 'Ideal for an unpretentious, nature-friendly morning walk followed by fresh poha and French press coffee.',
    aiSuggestedIcebreaker: 'Ask which morning routine sets her mood for creative design projects!',
    recommendedTime: 'Sunday, 9:00 AM – 11:30 AM',
  },

  // Delhi NCR
  {
    id: 'date_delhi_01',
    name: 'United Coffee House Since 1942',
    tagline: 'Heritage elegance & colonial velvet couches',
    category: 'Fine Dining',
    rating: 4.8,
    costForTwo: '₹2,200 for two',
    address: 'E-15, Inner Circle, Connaught Place, New Delhi',
    localityArea: 'Connaught Place',
    city: 'Delhi',
    approxLat: 28.6315,
    approxLng: 77.2167,
    imageUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
    sharedVibeReason: 'Combines old-world charm, nostalgia, and rich culinary history in the heart of Delhi.',
    aiSuggestedIcebreaker: 'Start by debating whether modern cafes can ever beat the romantic charm of 1940s classic salons!',
    recommendedTime: 'Saturday, 5:00 PM – 7:30 PM',
  },

  // Bengaluru
  {
    id: 'date_blr_01',
    name: 'Third Wave Coffee Roasters',
    tagline: 'Specialty bean origin cupping & leafy outdoor patio',
    category: 'Artisan Cafe',
    rating: 4.8,
    costForTwo: '₹900 for two',
    address: '100ft Road, HAL 2nd Stage, Indiranagar, Bengaluru',
    localityArea: 'Indiranagar',
    city: 'Bengaluru',
    approxLat: 12.9784,
    approxLng: 77.6408,
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
    sharedVibeReason: 'For true coffee aficionados and design geeks who enjoy comparing AeroPress vs V60 brew profiles.',
    aiSuggestedIcebreaker: 'Challenge each other on whether Bengaluru traffic or startup founders are harder to manage!',
    recommendedTime: 'Sunday, 10:00 AM – 1:00 PM',
  },

  // Mumbai
  {
    id: 'date_mumbai_01',
    name: 'Subko Specialty Coffee & Bakehouse',
    tagline: 'Bandstand heritage alleyways & craft sourdough',
    category: 'Artisan Cafe',
    rating: 4.9,
    costForTwo: '₹1,200 for two',
    address: 'Mary Lodge, Chapel Rd, Ranwar, Bandra West, Mumbai',
    localityArea: 'Bandra West',
    city: 'Mumbai',
    approxLat: 19.0596,
    approxLng: 72.8295,
    imageUrl: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80',
    sharedVibeReason: 'Artistic graffiti lanes, hand-crafted pastries, and an intimate aesthetic vibe.',
    aiSuggestedIcebreaker: 'Take a quick stroll down Bandstand after coffee to watch the sea breeze at golden hour!',
    recommendedTime: 'Saturday, 4:30 PM – 7:00 PM',
  },
];

// Initial Connection Requests (Facebook / Instagram Style Privacy Gate)
export const INITIAL_CONNECTION_REQUESTS: ConnectionRequest[] = [
  {
    id: 'req_rohan_01',
    fromUserId: 'usr_rohan',
    toUserId: CURRENT_USER_MOCK.userId,
    fromUser: {
      id: 'prof_rohan_01',
      userId: 'usr_rohan',
      displayName: 'Rohan Mehta',
      age: 28,
      city: 'Mumbai',
      occupation: 'Senior Product Strategist',
      avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
      verifiedBadges: { email: true, phone: true, selfie: true, govtId: true },
      relationshipModes: { dating: true, serious: true, matrimony: true, currentActive: 'dating' },
      interests: ['Travel', 'Fitness', 'Coffee'],
      photos: [{ id: 'p_r1', url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80', isPrimary: true, order: 1 }],
      languages: ['English', 'Hindi'],
      gender: 'male',
      bio: 'Product Strategist in Mumbai. Avid traveler, fitness enthusiast, loves live jazz and conversations over pour-over coffee.',
      dob: '1998-02-14',
      country: 'India',
      state: 'Maharashtra',
      showLocality: true,
      enableMapDiscovery: true
    } as any,
    toUser: CURRENT_USER_MOCK,
    status: 'pending',
    mode: 'dating',
    introNote: 'wants to connect with you. Do you accept this request?',
    createdAt: '5 mins ago',
  },
  {
    id: 'req_sneha_01',
    fromUserId: 'usr_sneha',
    toUserId: CURRENT_USER_MOCK.userId,
    fromUser: {
      id: 'prof_sneha_01',
      userId: 'usr_sneha',
      displayName: 'Sneha Kapoor',
      age: 26,
      city: 'Delhi',
      occupation: 'Senior Brand Consultant',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
      verifiedBadges: { email: true, phone: true, selfie: true, govtId: true },
      relationshipModes: { dating: true, serious: true, matrimony: true, currentActive: 'dating' },
      interests: ['Travel', 'Food', 'Design'],
      photos: [{ id: 'p_s1', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80', isPrimary: true, order: 1 }],
      languages: ['English', 'Hindi'],
      gender: 'female',
      bio: 'Brand Consultant in Delhi NCR. Weekend baker, dog mom, and travel lover.',
      dob: '2000-09-18',
      country: 'India',
      state: 'Delhi',
      showLocality: true,
      enableMapDiscovery: true
    } as any,
    toUser: CURRENT_USER_MOCK,
    status: 'pending',
    mode: 'dating',
    introNote: 'Connecting here! Would love to chat about travel and design 😊',
    createdAt: '12 mins ago',
  },
  {
    id: 'req_meera_01',
    fromUserId: MOCK_PROFILES[1].userId, // Meera Nair
    toUserId: CURRENT_USER_MOCK.userId,
    fromUser: MOCK_PROFILES[1],
    toUser: CURRENT_USER_MOCK,
    status: 'pending',
    mode: 'serious',
    introNote: 'Hi Aarav! Loved your design background and coffee appreciation. Would love to connect and chat!',
    createdAt: '15 mins ago',
  },
  {
    id: 'req_rhea_02',
    fromUserId: MOCK_PROFILES[2].userId, // Rhea Kapoor
    toUserId: CURRENT_USER_MOCK.userId,
    fromUser: MOCK_PROFILES[2],
    toUser: CURRENT_USER_MOCK,
    status: 'pending',
    mode: 'dating',
    introNote: 'Hey! Saw that you enjoy indie records and weekend cycling. Connecting here 😊',
    createdAt: '1 hour ago',
  },
];

