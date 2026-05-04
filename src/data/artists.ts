// Central data file — single source of truth for artists, tracks, and wallet addresses

export interface Artist {
  id: string;
  name: string;
  img: string;
  bannerImg: string;
  bio: string;
  genres: string[];
  followers: string;
  monthlyPlays: string;
  tipsReceived: string;
  /** Unique Sepolia testnet address for receiving crypto tips */
  walletAddress: string;
  verified: boolean;
}

export interface Track {
  id: number;
  title: string;
  artistId: string;
  artist: string;
  album: string;
  img: string;
  duration: string;
  durationSecs: number;
  /** Royalty-free audio URL for actual playback */
  audioUrl: string;
  plays: string;
  /**
   * Mood/genre tags used by the AI recommendation algorithm.
   * Tags: ambient | electronic | lo-fi | chill | focused | dark |
   *       dreamy | energetic | upbeat | urban | dramatic | flow
   */
  moods: string[];
}

// ---------------------------------------------------------------------------
// Artists — each has a unique Sepolia testnet receiving address
// ---------------------------------------------------------------------------
export const ARTISTS: Artist[] = [
  {
    id: 'nova',
    name: 'NOVA',
    img: 'https://images.unsplash.com/photo-1762289581607-fc292299dc87?w=400&q=80',
    bannerImg: 'https://images.unsplash.com/photo-1555086156-e6c7353d283f?w=1600&q=80',
    bio: 'NOVA is an AI-assisted ambient electronic artist blending generative soundscapes with human emotion. Based in Berlin, crafting music at the intersection of technology and art since 2021.',
    genres: ['Ambient', 'Electronic', 'AI Artist'],
    followers: '248K',
    monthlyPlays: '5.2M',
    tipsReceived: '12.4',
    walletAddress: '0x4B20993Bc481177ec7E8f571ceCaE8A9e22C02db',
    verified: true,
  },
  {
    id: 'zara',
    name: 'ZARA',
    img: 'https://images.unsplash.com/photo-1742163512400-7af30b2d17cc?w=400&q=80',
    bannerImg: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1600&q=80',
    bio: 'ZARA blends neo-soul with cutting-edge production. Her music is a reflection of urban life and raw emotion, released independently on-chain since 2022.',
    genres: ['Neo-Soul', 'Pop', 'Electronic'],
    followers: '189K',
    monthlyPlays: '3.8M',
    tipsReceived: '7.2',
    walletAddress: '0x78731D3Ca6b7E34aC0F824c42a7cC18A495cabaB',
    verified: true,
  },
  {
    id: 'krypt',
    name: 'KRYPT',
    img: 'https://images.unsplash.com/photo-1634833740183-3193a06cac2b?w=400&q=80',
    bannerImg: 'https://images.unsplash.com/photo-1571974599782-87624638275c?w=1600&q=80',
    bio: 'KRYPT is a Berlin-based dark electronic producer pushing the boundaries of industrial techno and dystopian sound design.',
    genres: ['Dark Electronic', 'Industrial', 'Techno'],
    followers: '142K',
    monthlyPlays: '2.9M',
    tipsReceived: '5.8',
    walletAddress: '0x617F2E2fD72FD9D5503197092AC168c91465E7f2',
    verified: false,
  },
  {
    id: 'vela',
    name: 'VELA',
    img: 'https://images.unsplash.com/photo-1499364615650-ec38552f4f34?w=400&q=80',
    bannerImg: 'https://images.unsplash.com/photo-1695844011292-429b1a316a8d?w=1600&q=80',
    bio: 'VELA creates lo-fi and chill beats inspired by late-night city drives and distant neon lights. Every track is a story.',
    genres: ['Lo-Fi', 'Chill', 'Hip-Hop'],
    followers: '97K',
    monthlyPlays: '1.7M',
    tipsReceived: '3.1',
    walletAddress: '0x17F6AD8Ef982297579C203069C1DbfFE4348c372',
    verified: false,
  },
  {
    id: 'lyra',
    name: 'LYRA',
    img: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&q=80',
    bannerImg: 'https://images.unsplash.com/photo-1768766525092-adbc1cffa02d?w=1600&q=80',
    bio: 'LYRA crafts uplifting electronic anthems that bridge the gap between club culture and emotional depth. Debut NFT album sold out in 48 hours.',
    genres: ['Electronic', 'Dance', 'Progressive'],
    followers: '203K',
    monthlyPlays: '4.1M',
    tipsReceived: '9.7',
    walletAddress: '0x5c6B0f7Bf3E7ce046039Bd8FABdfD3f9F5021678',
    verified: true,
  },
  {
    id: 'echo',
    name: 'ECHO',
    img: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80',
    bannerImg: 'https://images.unsplash.com/photo-1737302998863-6e7252d55a02?w=1600&q=80',
    bio: 'ECHO specialises in modular synthesis and generative ambient compositions. His music flows like water — never the same twice.',
    genres: ['Ambient', 'Modular', 'Experimental'],
    followers: '76K',
    monthlyPlays: '1.1M',
    tipsReceived: '2.4',
    walletAddress: '0x03C6FcED478cBbC9a4FAB34eF9f40767739D1Ff7',
    verified: false,
  },
  {
    id: 'luna',
    name: 'LUNA',
    img: 'https://images.unsplash.com/photo-1571974599782-87624638275c?w=400&q=80',
    bannerImg: 'https://images.unsplash.com/photo-1561964301-c3a222c2ad41?w=1600&q=80',
    bio: 'LUNA composes ethereal dream-pop with lush synthesizers and ghostly vocals. Based in Tokyo, her music sounds like the space between waking and dreaming.',
    genres: ['Dream-Pop', 'Synth', 'Ambient'],
    followers: '131K',
    monthlyPlays: '2.3M',
    tipsReceived: '4.9',
    walletAddress: '0x1aE0EA34a72D944a8C7603FfB3eC30a6669E454c',
    verified: true,
  },
  {
    id: 'cipher',
    name: 'CIPHER',
    img: 'https://images.unsplash.com/photo-1561964301-c3a222c2ad41?w=400&q=80',
    bannerImg: 'https://images.unsplash.com/photo-1634833740183-3193a06cac2b?w=1600&q=80',
    bio: 'CIPHER builds soundscapes from broken machines and corrupted code. Influenced by glitch art and cyberpunk aesthetics.',
    genres: ['Glitch', 'Dark Electronic', 'Industrial'],
    followers: '58K',
    monthlyPlays: '890K',
    tipsReceived: '1.8',
    walletAddress: '0x0A098Eda01Ce92ff4A4CCb7A4fF7C27EE2852e40',
    verified: false,
  },
];

// ---------------------------------------------------------------------------
// Tracks — with royalty-free SoundHelix audio for real playback
// ---------------------------------------------------------------------------
export const TRACKS: Track[] = [
  {
    id: 1,
    title: 'Neon Dreams',
    artistId: 'nova',
    artist: 'NOVA',
    album: 'Midnight Protocol',
    img: 'https://images.unsplash.com/photo-1737302998863-6e7252d55a02?w=400&q=80',
    duration: '3:42',
    durationSecs: 222,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    plays: '2.1M',
    moods: ['ambient', 'electronic', 'dreamy', 'dark'],
  },
  {
    id: 2,
    title: 'Cosmic Signal',
    artistId: 'nova',
    artist: 'NOVA',
    album: 'Midnight Protocol',
    img: 'https://images.unsplash.com/photo-1695844011292-429b1a316a8d?w=400&q=80',
    duration: '4:08',
    durationSecs: 248,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    plays: '1.8M',
    moods: ['electronic', 'focused', 'flow', 'upbeat'],
  },
  {
    id: 3,
    title: 'Digital Rain',
    artistId: 'cipher',
    artist: 'CIPHER',
    album: 'Glitch City',
    img: 'https://images.unsplash.com/photo-1768766525092-adbc1cffa02d?w=400&q=80',
    duration: '3:55',
    durationSecs: 235,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    plays: '956K',
    moods: ['dark', 'electronic', 'urban', 'dramatic'],
  },
  {
    id: 4,
    title: 'Void Walker',
    artistId: 'nova',
    artist: 'NOVA',
    album: 'Neural Beats',
    img: 'https://images.unsplash.com/photo-1561964301-c3a222c2ad41?w=400&q=80',
    duration: '5:12',
    durationSecs: 312,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    plays: '743K',
    moods: ['ambient', 'dark', 'dreamy', 'melancholic'],
  },
  {
    id: 5,
    title: 'Electric Soul',
    artistId: 'zara',
    artist: 'ZARA',
    album: 'Pulse',
    img: 'https://images.unsplash.com/photo-1571974599782-87624638275c?w=400&q=80',
    duration: '3:28',
    durationSecs: 208,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    plays: '1.4M',
    moods: ['upbeat', 'energetic', 'electronic', 'urban'],
  },
  {
    id: 6,
    title: 'Midnight Drive',
    artistId: 'vela',
    artist: 'VELA',
    album: 'City After Dark',
    img: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80',
    duration: '4:15',
    durationSecs: 255,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    plays: '678K',
    moods: ['lo-fi', 'chill', 'ambient', 'dark'],
  },
  {
    id: 7,
    title: 'Quantum Flow',
    artistId: 'echo',
    artist: 'ECHO',
    album: 'Modular Dreams',
    img: 'https://images.unsplash.com/photo-1634833740183-3193a06cac2b?w=400&q=80',
    duration: '6:04',
    durationSecs: 364,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    plays: '412K',
    moods: ['ambient', 'flow', 'focused', 'electronic'],
  },
  {
    id: 8,
    title: 'Crystal Nights',
    artistId: 'luna',
    artist: 'LUNA',
    album: 'Ethereal Drift',
    img: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&q=80',
    duration: '4:33',
    durationSecs: 273,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    plays: '891K',
    moods: ['dreamy', 'ambient', 'chill', 'lo-fi'],
  },
  {
    id: 9,
    title: 'Binary Star',
    artistId: 'krypt',
    artist: 'KRYPT',
    album: 'Dystopia',
    img: 'https://images.unsplash.com/photo-1499364615650-ec38552f4f34?w=400&q=80',
    duration: '4:48',
    durationSecs: 288,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    plays: '521K',
    moods: ['dark', 'electronic', 'dramatic', 'urban'],
  },
  {
    id: 10,
    title: 'Solar Wind',
    artistId: 'lyra',
    artist: 'LYRA',
    album: 'Ascension',
    img: 'https://images.unsplash.com/photo-1762289581607-fc292299dc87?w=400&q=80',
    duration: '3:51',
    durationSecs: 231,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    plays: '1.2M',
    moods: ['upbeat', 'energetic', 'flow', 'electronic'],
  },
  {
    id: 11,
    title: 'Neural Echo',
    artistId: 'nova',
    artist: 'NOVA',
    album: 'Neural Beats',
    img: 'https://images.unsplash.com/photo-1742163512400-7af30b2d17cc?w=400&q=80',
    duration: '5:05',
    durationSecs: 305,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    plays: '634K',
    moods: ['focused', 'electronic', 'ambient', 'flow'],
  },
  {
    id: 12,
    title: 'Astral Circuit',
    artistId: 'nova',
    artist: 'NOVA',
    album: 'Ethereal Drift',
    img: 'https://images.unsplash.com/photo-1695844011292-429b1a316a8d?w=400&q=80',
    duration: '4:22',
    durationSecs: 262,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    plays: '489K',
    moods: ['dreamy', 'ambient', 'dramatic', 'electronic'],
  },
];

// ---------------------------------------------------------------------------
// Mood → tag mapping for the AI recommendation algorithm
// ---------------------------------------------------------------------------
export const MOOD_TAG_MAP: Record<string, string[]> = {
  '🌙 Late Night':  ['ambient', 'dark', 'lo-fi', 'chill'],
  '😌 Chill':       ['chill', 'lo-fi', 'ambient', 'flow'],
  '🎯 Focused':     ['focused', 'electronic', 'flow', 'ambient'],
  '⚡ Energetic':   ['energetic', 'upbeat', 'electronic', 'urban'],
  '💭 Melancholic': ['dark', 'ambient', 'lo-fi', 'melancholic', 'dreamy'],
  '🔥 Hype':        ['energetic', 'upbeat', 'electronic', 'urban', 'dramatic'],
  '🌊 Flow State':  ['flow', 'ambient', 'electronic', 'focused', 'chill'],
  '💫 Dreamy':      ['dreamy', 'ambient', 'lo-fi', 'chill'],
  '🎸 Upbeat':      ['upbeat', 'energetic', 'electronic', 'flow'],
  '🌿 Nature':      ['ambient', 'chill', 'lo-fi', 'dreamy'],
  '🏙️ Urban':       ['urban', 'electronic', 'dark', 'upbeat'],
  '🎭 Dramatic':    ['dramatic', 'dark', 'ambient', 'electronic'],
};

/** Score a track against a list of selected mood labels. Returns 0–1. */
export function scoreTrack(track: Track, selectedMoods: string[]): number {
  if (selectedMoods.length === 0) return 0;
  const wantedTags = new Set(selectedMoods.flatMap(m => MOOD_TAG_MAP[m] ?? []));
  let hits = 0;
  for (const tag of track.moods) {
    if (wantedTags.has(tag)) hits++;
  }
  return hits / Math.max(track.moods.length, 1);
}

/** Return tracks sorted by match score, highest first. */
export function getRecommendedTracks(selectedMoods: string[], limit = 9): Track[] {
  return TRACKS
    .map(t => ({ track: t, score: scoreTrack(t, selectedMoods) }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(x => ({ ...x.track, matchPct: Math.round(x.score * 100) }));
}

// Helper: look up artist by id
export function getArtist(id: string): Artist | undefined {
  return ARTISTS.find(a => a.id === id);
}

// Format seconds → "m:ss"
export function fmtTime(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}
