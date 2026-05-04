import { useNavigate } from 'react-router';
import { Search, Bell, Play, Heart, Sparkles, LayoutDashboard, Brain, Wallet as WalletIcon, BarChart3, ChevronRight, TrendingUp } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import { TRACKS, ARTISTS } from '../../data/artists';

const aiPicks = [
  { id: 1, title: 'Neon Dreams', artist: 'NOVA', genre: 'Ambient', img: 'https://images.unsplash.com/photo-1737302998863-6e7252d55a02?w=400&q=80' },
  { id: 2, title: 'Electric Soul', artist: 'ZARA', genre: 'Pop', img: 'https://images.unsplash.com/photo-1561964301-c3a222c2ad41?w=400&q=80' },
  { id: 3, title: 'Digital Rain', artist: 'CIPHER', genre: 'Electronic', img: 'https://images.unsplash.com/photo-1768766525092-adbc1cffa02d?w=400&q=80' },
  { id: 4, title: 'Void Walker', artist: 'NOVA', genre: 'Electronic', img: 'https://images.unsplash.com/photo-1695844011292-429b1a316a8d?w=400&q=80' },
  { id: 5, title: 'Crystal Nights', artist: 'LUNA', genre: 'Dream Pop', img: 'https://images.unsplash.com/photo-1634833740183-3193a06cac2b?w=400&q=80' },
];

const playlists = [
  { id: 1, name: 'Late Night Vibes', count: '24 tracks', img: 'https://images.unsplash.com/photo-1695844011292-429b1a316a8d?w=300&q=80' },
  { id: 2, name: 'Deep Focus', count: '18 tracks', img: 'https://images.unsplash.com/photo-1768766525092-adbc1cffa02d?w=300&q=80' },
  { id: 3, name: 'Crypto Energy', count: '32 tracks', img: 'https://images.unsplash.com/photo-1737302998863-6e7252d55a02?w=300&q=80' },
  { id: 4, name: 'AI Dreams', count: '15 tracks', img: 'https://images.unsplash.com/photo-1561964301-c3a222c2ad41?w=300&q=80' },
  { id: 5, name: 'Midnight Protocol', count: '12 tracks', img: 'https://images.unsplash.com/photo-1634833740183-3193a06cac2b?w=300&q=80' },
];

const recent = [
  { title: 'Neon Dreams', artist: 'NOVA', album: 'Midnight Protocol', img: 'https://images.unsplash.com/photo-1737302998863-6e7252d55a02?w=100&q=80' },
  { title: 'Electric Soul', artist: 'ZARA', album: 'Pulse', img: 'https://images.unsplash.com/photo-1561964301-c3a222c2ad41?w=100&q=80' },
  { title: 'Digital Rain', artist: 'CIPHER', album: 'Glitch City', img: 'https://images.unsplash.com/photo-1768766525092-adbc1cffa02d?w=100&q=80' },
  { title: 'Void Walker', artist: 'NOVA', album: 'Neural Beats', img: 'https://images.unsplash.com/photo-1695844011292-429b1a316a8d?w=100&q=80' },
  { title: 'Crystal Nights', artist: 'LUNA', album: 'Ethereal Drift', img: 'https://images.unsplash.com/photo-1634833740183-3193a06cac2b?w=100&q=80' },
];

const s = { fontFamily: 'Sora,sans-serif' };

function resolveTrack(title: string) {
  return TRACKS.find(t => t.title === title) ?? TRACKS[0];
}

export function HomeScreen() {
  const navigate = useNavigate();
  const { setTrack } = usePlayer();

  const playByTitle = (title: string) => {
    const t = resolveTrack(title);
    setTrack({ id: t.id, title: t.title, artist: t.artist, img: t.img, duration: t.duration, audioUrl: t.audioUrl });
  };

  return (
    <div style={{ ...s, background: '#07080e', minHeight: '100%' }}>
      {/* Top bar */}
      <div style={{ position: 'sticky', top: 0, zIndex: 20, background: 'rgba(7,8,14,0.92)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '16px 40px', display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ flex: 1, maxWidth: '520px', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 18px', borderRadius: '14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <Search size={16} color="rgba(255,255,255,0.35)" />
          <input placeholder="Search songs, artists, playlists..." style={{ background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '14px', flex: 1, ...s }} />
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.09)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative' }}>
            <Bell size={17} color="rgba(255,255,255,0.7)" />
            <div style={{ position: 'absolute', top: '8px', right: '8px', width: '7px', height: '7px', borderRadius: '50%', background: '#8b5cf6', border: '1.5px solid #07080e' }} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '50%', overflow: 'hidden', border: '2px solid #8b5cf6' }}>
              <img src="https://images.unsplash.com/photo-1742163512400-7af30b2d17cc?w=100&q=80" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="avatar" />
            </div>
            <div>
              <p style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>Alex Rivera</p>
              <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.38)' }}>Good evening 👋</p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '36px 40px 48px' }}>
        {/* Hero featured track */}
        <div style={{ position: 'relative', height: '240px', borderRadius: '28px', overflow: 'hidden', marginBottom: '40px', cursor: 'pointer' }}>
          <img src="https://images.unsplash.com/photo-1555086156-e6c7353d283f?w=1400&q=80" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="featured" />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(7,8,14,0.92) 0%, rgba(7,8,14,0.6) 50%, rgba(7,8,14,0.2) 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', padding: '40px 48px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <div style={{ padding: '4px 12px', borderRadius: '999px', background: 'linear-gradient(135deg,#8b5cf6,#22d3ee)', fontSize: '11px', fontWeight: 700, color: '#fff' }}>FEATURED</div>
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>New Release</span>
              </div>
              <h2 style={{ fontSize: '38px', fontWeight: 700, color: '#fff', marginBottom: '8px', letterSpacing: '-0.5px' }}>Neon Dreams</h2>
              <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.55)', marginBottom: '24px' }}>NOVA · Ambient Electronic · 3:42</p>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={() => playByTitle('Neon Dreams')}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '12px', background: 'linear-gradient(135deg,#7c3aed,#a855f7)', border: 'none', color: '#fff', fontSize: '14px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 0 24px rgba(124,58,237,0.5)', ...s }}
                >
                  <Play size={16} fill="#fff" /> Play Now
                </button>
                <button
                  onClick={() => navigate('/artist')}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '12px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', fontSize: '14px', fontWeight: 500, cursor: 'pointer', ...s }}
                >
                  View Artist
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Access */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#fff' }}>Quick Access</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' }}>
            {[
              { icon: LayoutDashboard, title: 'Artist Dashboard', sub: 'Manage your music', path: '/dashboard', gradient: 'linear-gradient(135deg,rgba(139,92,246,0.18),rgba(124,58,237,0.1))', border: 'rgba(139,92,246,0.3)', iconColor: '#a78bfa' },
              { icon: Brain, title: 'AI Recommendations', sub: 'Curated just for you', path: '/recommendations', gradient: 'linear-gradient(135deg,rgba(34,211,238,0.16),rgba(6,182,212,0.08))', border: 'rgba(34,211,238,0.3)', iconColor: '#22d3ee' },
              { icon: WalletIcon, title: 'Crypto Wallet', sub: 'Manage your assets', path: '/crypto', gradient: 'linear-gradient(135deg,rgba(251,146,60,0.16),rgba(234,88,12,0.08))', border: 'rgba(251,146,60,0.3)', iconColor: '#fb923c' },
              { icon: BarChart3, title: 'Analytics', sub: 'Track performance', path: '/analytics', gradient: 'linear-gradient(135deg,rgba(99,102,241,0.16),rgba(79,70,229,0.08))', border: 'rgba(99,102,241,0.3)', iconColor: '#818cf8' },
            ].map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  style={{ padding: '20px', borderRadius: '18px', background: item.gradient, border: `1px solid ${item.border}`, textAlign: 'left', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '14px' }}
                >
                  <div style={{ width: '44px', height: '44px', borderRadius: '13px', background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={20} color={item.iconColor} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '2px' }}>{item.title}</p>
                    <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.38)' }}>{item.sub}</p>
                  </div>
                  <ChevronRight size={16} color="rgba(255,255,255,0.3)" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-column: AI Picks + Trending Artists */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '32px', marginBottom: '40px' }}>
          {/* AI Picks */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'linear-gradient(135deg,#8b5cf6,#22d3ee)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Sparkles size={14} color="#fff" />
                </div>
                <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#fff' }}>AI Picks For You</h2>
              </div>
              <span style={{ fontSize: '13px', color: '#a78bfa', cursor: 'pointer' }}>See all</span>
            </div>
            <div style={{ display: 'flex', gap: '14px', overflowX: 'auto', paddingBottom: '8px', scrollbarWidth: 'none' }}>
              {aiPicks.map(pick => (
                <button
                  key={pick.id}
                  onClick={() => playByTitle(pick.title)}
                  style={{ flexShrink: 0, width: '175px', height: '220px', borderRadius: '20px', overflow: 'hidden', position: 'relative', border: 'none', padding: 0, cursor: 'pointer' }}
                >
                  <img src={pick.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={pick.title} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.1) 55%)' }} />
                  <div style={{ position: 'absolute', top: '12px', right: '12px', width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(139,92,246,0.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 14px rgba(139,92,246,0.6)' }}>
                    <Play size={13} color="#fff" fill="#fff" />
                  </div>
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '14px', textAlign: 'left' }}>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginBottom: '3px' }}>{pick.genre}</p>
                    <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff' }}>{pick.title}</p>
                    <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>{pick.artist}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Trending Artists */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <TrendingUp size={18} color="#a78bfa" />
                <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#fff' }}>Trending</h2>
              </div>
              <span style={{ fontSize: '13px', color: '#a78bfa', cursor: 'pointer' }}>See all</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {ARTISTS.slice(0, 6).map((artist, i) => (
                <button
                  key={artist.id}
                  onClick={() => navigate('/artist')}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 12px', borderRadius: '14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', cursor: 'pointer', textAlign: 'left' }}
                >
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.25)', width: '20px', textAlign: 'center', flexShrink: 0 }}>{i + 1}</span>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '1.5px solid rgba(139,92,246,0.4)' }}>
                    <img src={artist.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={artist.name} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>{artist.name}</p>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.38)' }}>{artist.monthlyPlays} plays/mo</p>
                  </div>
                  <Play size={14} color="rgba(255,255,255,0.3)" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Playlists */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#fff' }}>Featured Playlists</h2>
            <span style={{ fontSize: '13px', color: '#a78bfa', cursor: 'pointer' }}>See all</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px' }}>
            {playlists.map(pl => (
              <button
                key={pl.id}
                onClick={() => playByTitle(TRACKS[pl.id - 1]?.title ?? 'Neon Dreams')}
                style={{ borderRadius: '16px', overflow: 'hidden', position: 'relative', border: 'none', cursor: 'pointer', padding: 0, background: 'none', textAlign: 'left' }}
              >
                <div style={{ position: 'relative', paddingTop: '100%' }}>
                  <img src={pl.img} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px' }} alt={pl.name} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.82), rgba(0,0,0,0.05))', borderRadius: '16px' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, padding: '12px 14px' }}>
                    <p style={{ fontSize: '13px', fontWeight: 600, color: '#fff', marginBottom: '2px' }}>{pl.name}</p>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>{pl.count}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Recently Played */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#fff' }}>Recently Played</h2>
            <span style={{ fontSize: '13px', color: '#a78bfa', cursor: 'pointer' }}>See all</span>
          </div>
          <div style={{ borderRadius: '18px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '40px 2fr 1fr 1fr 80px 60px', gap: '12px', padding: '10px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              {['#', 'Title', 'Artist', 'Album', 'Duration', ''].map(h => (
                <span key={h} style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase' }}>{h}</span>
              ))}
            </div>
            {recent.map((item, i) => {
              const t = resolveTrack(item.title);
              return (
                <button
                  key={i}
                  onClick={() => playByTitle(item.title)}
                  style={{ width: '100%', display: 'grid', gridTemplateColumns: '40px 2fr 1fr 1fr 80px 60px', gap: '12px', padding: '12px 20px', background: 'rgba(255,255,255,0.02)', borderBottom: i < recent.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none', cursor: 'pointer', alignItems: 'center', textAlign: 'left', border: 'none' }}
                >
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)', textAlign: 'center' }}>{i + 1}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                      <img src={item.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={item.title} />
                    </div>
                    <span style={{ fontSize: '14px', fontWeight: 600, color: '#fff' }}>{item.title}</span>
                  </div>
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>{item.artist}</span>
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)' }}>{item.album}</span>
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)' }}>{t.duration}</span>
                  <Heart size={15} color="rgba(255,255,255,0.25)" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
