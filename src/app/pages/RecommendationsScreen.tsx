import { useState } from 'react';
import { PageLayout } from '../components/PageLayout';
import { Sparkles, Play, Download, Check } from 'lucide-react';

const s = { fontFamily: 'Sora,sans-serif' };

const basedOnYou = [
  { id: 1, title: 'Midnight Drive', artist: 'VELA', img: 'https://images.unsplash.com/photo-1695844011292-429b1a316a8d?w=400&q=80' },
  { id: 2, title: 'Cyber Dreams', artist: 'NOVA', img: 'https://images.unsplash.com/photo-1768766525092-adbc1cffa02d?w=400&q=80' },
  { id: 3, title: 'Neon Pulse', artist: 'ZARA', img: 'https://images.unsplash.com/photo-1737302998863-6e7252d55a02?w=400&q=80' },
  { id: 4, title: 'Digital Rain', artist: 'KRYPT', img: 'https://images.unsplash.com/photo-1561964301-c3a222c2ad41?w=400&q=80' },
  { id: 5, title: 'Quantum Haze', artist: 'ECHO', img: 'https://images.unsplash.com/photo-1571974599782-87624638275c?w=400&q=80' },
  { id: 6, title: 'Solar Wind', artist: 'LYRA', img: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80' },
];

const trending = [
  { id: 5, title: 'Crystal Nights', artist: 'LUNA', img: 'https://images.unsplash.com/photo-1634833740183-3193a06cac2b?w=400&q=80', aiPick: true },
  { id: 6, title: 'Quantum Flow', artist: 'ECHO', img: 'https://images.unsplash.com/photo-1762289581607-fc292299dc87?w=400&q=80', aiPick: true },
  { id: 7, title: 'Sonic Waves', artist: 'NOVA', img: 'https://images.unsplash.com/photo-1695844011292-429b1a316a8d?w=400&q=80', aiPick: false },
  { id: 8, title: 'Void Pulse', artist: 'KRYPT', img: 'https://images.unsplash.com/photo-1768766525092-adbc1cffa02d?w=400&q=80', aiPick: true },
  { id: 9, title: 'Binary Star', artist: 'VELA', img: 'https://images.unsplash.com/photo-1737302998863-6e7252d55a02?w=400&q=80', aiPick: false },
];

const becauseYouLiked = [
  { id: 10, title: 'Starlight', artist: 'NOVA', album: 'Cosmic', img: 'https://images.unsplash.com/photo-1737302998863-6e7252d55a02?w=300&q=80', aiPick: false },
  { id: 11, title: 'Gravity', artist: 'NOVA', album: 'Cosmic', img: 'https://images.unsplash.com/photo-1768766525092-adbc1cffa02d?w=300&q=80', aiPick: true },
  { id: 12, title: 'Void Echo', artist: 'VELA', album: 'Shadows', img: 'https://images.unsplash.com/photo-1561964301-c3a222c2ad41?w=300&q=80', aiPick: false },
  { id: 13, title: 'Binary Star', artist: 'KRYPT', album: 'Data', img: 'https://images.unsplash.com/photo-1634833740183-3193a06cac2b?w=300&q=80', aiPick: true },
  { id: 14, title: 'Neon Circuit', artist: 'ZARA', album: 'Electric', img: 'https://images.unsplash.com/photo-1571974599782-87624638275c?w=300&q=80', aiPick: false },
];

const offline = [
  { id: 15, title: 'Neon Dreams', artist: 'NOVA', duration: '3:42', size: '8.2 MB', downloaded: true },
  { id: 16, title: 'Electric Soul', artist: 'ZARA', duration: '4:15', size: '9.1 MB', downloaded: true },
  { id: 17, title: 'Blockchain Flow', artist: 'KRYPT', duration: '3:58', size: '8.7 MB', downloaded: true },
  { id: 18, title: 'Void Walker', artist: 'NOVA', duration: '2:49', size: '6.4 MB', downloaded: true },
];

export function RecommendationsScreen() {
  const [offlineMode, setOfflineMode] = useState(false);

  return (
    <PageLayout>
      <div style={{ ...s, minHeight: '100%', padding: '36px 40px 48px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '36px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '13px', background: 'linear-gradient(135deg,#8b5cf6,#22d3ee)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 24px rgba(139,92,246,0.4)' }}>
              <Sparkles size={20} color="#fff" />
            </div>
            <div>
              <h1 style={{ fontSize: '26px', fontWeight: 700, color: '#fff', marginBottom: '2px' }}>Recommended for You</h1>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>AI-curated picks based on your listening patterns</p>
            </div>
          </div>

          {/* Offline toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>Offline Mode</span>
            <button
              onClick={() => setOfflineMode(!offlineMode)}
              style={{ width: '44px', height: '24px', borderRadius: '12px', background: offlineMode ? 'linear-gradient(135deg,#8b5cf6,#22d3ee)' : 'rgba(255,255,255,0.12)', border: 'none', cursor: 'pointer', position: 'relative', boxShadow: offlineMode ? '0 0 16px rgba(139,92,246,0.4)' : 'none' }}
            >
              <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#fff', position: 'absolute', top: '3px', left: offlineMode ? '23px' : '3px', transition: 'left 0.25s', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }} />
            </button>
          </div>
        </div>

        {!offlineMode ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            {/* Based on your listening — 6-column grid */}
            <section>
              <div style={{ marginBottom: '16px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>Based on your listening</h3>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>AI-curated from your recent activity</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '14px' }}>
                {basedOnYou.map(track => (
                  <div key={track.id} style={{ cursor: 'pointer' }}>
                    <div style={{ position: 'relative', width: '100%', aspectRatio: '1', borderRadius: '16px', overflow: 'hidden', marginBottom: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                      <img src={track.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={track.title} />
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 50%)' }} />
                      <button style={{ position: 'absolute', bottom: '10px', right: '10px', width: '34px', height: '34px', borderRadius: '50%', background: 'linear-gradient(135deg,#8b5cf6,#22d3ee)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 0 16px rgba(139,92,246,0.5)' }}>
                        <Play size={13} color="#fff" fill="#fff" />
                      </button>
                    </div>
                    <p style={{ fontSize: '13px', fontWeight: 600, color: '#fff', marginBottom: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{track.title}</p>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>{track.artist}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Trending — horizontal scroll cards */}
            <section>
              <div style={{ marginBottom: '16px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>Trending for you</h3>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>Popular tracks matching your taste</p>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                {trending.map(track => (
                  <div key={track.id} style={{ flexShrink: 0, width: '220px', borderRadius: '16px', overflow: 'hidden', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0' }}>
                    <div style={{ width: '88px', height: '88px', position: 'relative', flexShrink: 0 }}>
                      <img src={track.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={track.title} />
                      {track.aiPick && (
                        <div style={{ position: 'absolute', top: '6px', left: '6px', padding: '3px 7px', borderRadius: '6px', background: 'rgba(139,92,246,0.9)', backdropFilter: 'blur(8px)' }}>
                          <span style={{ fontSize: '8px', color: '#fff', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '3px' }}>
                            <Sparkles size={8} />
                            AI
                          </span>
                        </div>
                      )}
                    </div>
                    <div style={{ flex: 1, padding: '14px 12px' }}>
                      <p style={{ fontSize: '12px', fontWeight: 600, color: '#fff', marginBottom: '3px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{track.title}</p>
                      <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginBottom: '10px' }}>{track.artist}</p>
                      <button style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(139,92,246,0.8)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                        <Play size={11} color="#fff" fill="#fff" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Because you liked — 5 columns */}
            <section>
              <div style={{ marginBottom: '16px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>Because you liked NOVA</h3>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>Similar artists and tracks you might enjoy</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '14px' }}>
                {becauseYouLiked.map(track => (
                  <div key={track.id} style={{ borderRadius: '16px', padding: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', cursor: 'pointer', position: 'relative' }}>
                    {track.aiPick && (
                      <div style={{ position: 'absolute', top: '10px', right: '10px', width: '20px', height: '20px', borderRadius: '50%', background: 'linear-gradient(135deg,#8b5cf6,#22d3ee)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 12px rgba(139,92,246,0.4)' }}>
                        <Sparkles size={10} color="#fff" />
                      </div>
                    )}
                    <div style={{ width: '100%', aspectRatio: '1', borderRadius: '12px', overflow: 'hidden', marginBottom: '10px', position: 'relative' }}>
                      <img src={track.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={track.title} />
                      <button style={{ position: 'absolute', bottom: '8px', right: '8px', width: '30px', height: '30px', borderRadius: '50%', background: 'rgba(139,92,246,0.95)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 0 12px rgba(139,92,246,0.5)' }}>
                        <Play size={12} color="#fff" fill="#fff" />
                      </button>
                    </div>
                    <p style={{ fontSize: '13px', fontWeight: 600, color: '#fff', marginBottom: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{track.title}</p>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>{track.artist}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div style={{ maxWidth: '720px' }}>
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>Downloaded Songs</h3>
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>Available for offline listening</p>
            </div>
            <div style={{ borderRadius: '18px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.07)' }}>
              {offline.map((track, i) => (
                <div
                  key={track.id}
                  style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 20px', background: 'rgba(255,255,255,0.03)', borderBottom: i < offline.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}
                >
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg,rgba(139,92,246,0.2),rgba(34,211,238,0.15))', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(139,92,246,0.3)', flexShrink: 0 }}>
                    <Play size={16} color="#a78bfa" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '2px' }}>{track.title}</p>
                    <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>{track.artist} · {track.duration}</p>
                  </div>
                  <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)', marginRight: '8px' }}>{track.size}</span>
                  {track.downloaded ? (
                    <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'rgba(34,211,238,0.15)', border: '1px solid rgba(34,211,238,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Check size={13} color="#22d3ee" strokeWidth={2.5} />
                    </div>
                  ) : (
                    <button style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                      <Download size={13} color="rgba(255,255,255,0.4)" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div style={{ marginTop: '20px', padding: '18px 20px', borderRadius: '14px', background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Download size={20} color="#a78bfa" />
              <div>
                <p style={{ fontSize: '13px', fontWeight: 600, color: '#a78bfa', marginBottom: '2px' }}>Offline Mode Active</p>
                <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>Only downloaded tracks are available</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
}
