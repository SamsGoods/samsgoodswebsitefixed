// Define pricing tiers
export const pricingTiers = {
  basic: {
    name: 'Basic License',
    price: 29.99,
    features: [
      'MP3 File',
      'Non-exclusive rights',
      'Radio play allowed',
      'Up to 2,000 copies sold',
      'Basic mixing/mastering'
    ]
  },
  premium: {
    name: 'Premium License',
    price: 59.99,
    features: [
      'WAV + MP3 Files',
      'Non-exclusive rights',
      'Radio & TV play allowed',
      'Up to 10,000 copies sold',
      'Professional mixing/mastering',
      'Trackout stems included'
    ]
  },
  exclusive: {
    name: 'Exclusive License',
    price: 199.99,
    features: [
      'WAV + MP3 Files',
      'Exclusive rights',
      'Unlimited distribution',
      'Commercial use allowed',
      'Professional mixing/mastering',
      'Trackout stems included',
      'Producer credit removal'
    ]
  }
};

// Beat data
export const beats = [
  {
    id: 'blood-season',
    title: 'Blood Season',
    bpm: 85,
    genre: 'Trap',
    mood: 'Dark',
    key: 'C Minor',
    duration: '3:24',
    audioUrl: '/placeholder-audio.mp3', // Placeholder audio
    coverArt: '/placeholder-beat-cover.jpg', // Placeholder cover
    tags: ['trap', 'dark', 'heavy', '85bpm'],
    description: 'A dark and heavy trap beat with haunting melodies and hard-hitting drums.',
    featured: true,
    dateAdded: '2024-01-15'
  },
  {
    id: 'buried-tempo',
    title: 'Buried Tempo',
    bpm: 69,
    genre: 'Lo-Fi Hip Hop',
    mood: 'Chill',
    key: 'F Major',
    duration: '2:58',
    audioUrl: '/placeholder-audio.mp3',
    coverArt: '/placeholder-beat-cover.jpg',
    tags: ['lofi', 'chill', 'slow', '69bpm'],
    description: 'A laid-back lo-fi hip hop beat perfect for relaxed vibes and smooth flows.',
    featured: false,
    dateAdded: '2024-01-12'
  },
  {
    id: 'mirror-path',
    title: 'Mirror Path',
    bpm: 94,
    genre: 'Hip Hop',
    mood: 'Reflective',
    key: 'G Minor',
    duration: '3:45',
    audioUrl: '/placeholder-audio.mp3',
    coverArt: '/placeholder-beat-cover.jpg',
    tags: ['hiphop', 'reflective', 'melodic', '94bpm'],
    description: 'A reflective hip hop beat with introspective melodies and clean production.',
    featured: true,
    dateAdded: '2024-01-10'
  },
  {
    id: 'ruthless-momentum',
    title: 'Ruthless Momentum',
    bpm: 155,
    genre: 'Drill',
    mood: 'Aggressive',
    key: 'D Minor',
    duration: '2:47',
    audioUrl: '/placeholder-audio.mp3',
    coverArt: '/placeholder-beat-cover.jpg',
    tags: ['drill', 'aggressive', 'fast', '155bpm'],
    description: 'High-energy drill beat with relentless pace and aggressive sound design.',
    featured: false,
    dateAdded: '2024-01-08'
  },
  {
    id: 'shadow-circuit',
    title: 'Shadow Circuit',
    bpm: 132,
    genre: 'Trap',
    mood: 'Mysterious',
    key: 'A Minor',
    duration: '3:12',
    audioUrl: '/placeholder-audio.mp3',
    coverArt: '/placeholder-beat-cover.jpg',
    tags: ['trap', 'mysterious', 'electronic', '132bpm'],
    description: 'A mysterious trap beat with electronic elements and atmospheric soundscapes.',
    featured: true,
    dateAdded: '2024-01-05'
  },
  {
    id: 'smoke-ritual',
    title: 'Smoke Ritual',
    bpm: 107,
    genre: 'Hip Hop',
    mood: 'Smooth',
    key: 'E Minor',
    duration: '3:33',
    audioUrl: '/placeholder-audio.mp3',
    coverArt: '/placeholder-beat-cover.jpg',
    tags: ['hiphop', 'smooth', 'jazzy', '107bpm'],
    description: 'Smooth hip hop beat with jazzy undertones and sophisticated arrangement.',
    featured: false,
    dateAdded: '2024-01-03'
  },
  {
    id: 'solar-ledge',
    title: 'Solar Ledge',
    bpm: 92,
    genre: 'R&B',
    mood: 'Uplifting',
    key: 'C Major',
    duration: '3:18',
    audioUrl: '/placeholder-audio.mp3',
    coverArt: '/placeholder-beat-cover.jpg',
    tags: ['rnb', 'uplifting', 'soulful', '92bpm'],
    description: 'Uplifting R&B beat with soulful melodies and warm, inviting production.',
    featured: false,
    dateAdded: '2024-01-01'
  },
  {
    id: 'trap-relic',
    title: 'Trap Relic',
    bpm: 97,
    genre: 'Trap',
    mood: 'Vintage',
    key: 'B Minor',
    duration: '2:55',
    audioUrl: '/placeholder-audio.mp3',
    coverArt: '/placeholder-beat-cover.jpg',
    tags: ['trap', 'vintage', 'classic', '97bpm'],
    description: 'Classic trap beat with vintage elements and timeless appeal.',
    featured: false,
    dateAdded: '2023-12-28'
  },
  {
    id: 'voltage-echo',
    title: 'Voltage Echo',
    bpm: 116,
    genre: 'Electronic Hip Hop',
    mood: 'Energetic',
    key: 'F# Minor',
    duration: '3:07',
    audioUrl: '/placeholder-audio.mp3',
    coverArt: '/placeholder-beat-cover.jpg',
    tags: ['electronic', 'energetic', 'futuristic', '116bpm'],
    description: 'Energetic electronic hip hop beat with futuristic sounds and driving rhythm.',
    featured: false,
    dateAdded: '2023-12-25'
  },
  {
    id: 'wide-open-sky',
    title: 'Wide Open Sky',
    bpm: 73,
    genre: 'Ambient Hip Hop',
    mood: 'Peaceful',
    key: 'D Major',
    duration: '4:12',
    audioUrl: '/placeholder-audio.mp3',
    coverArt: '/placeholder-beat-cover.jpg',
    tags: ['ambient', 'peaceful', 'atmospheric', '73bpm'],
    description: 'Peaceful ambient hip hop beat with expansive soundscapes and gentle rhythms.',
    featured: false,
    dateAdded: '2023-12-22'
  }
];

export default beats;


// Helper functions
export const getBeatById = (id) => {
  return beats.find(beat => beat.id === id);
};

export const getBeatsByGenre = (genre) => {
  return beats.filter(beat => beat.genre === genre);
};

export const getFeaturedBeats = () => {
  return beats.filter(beat => beat.featured);
};

