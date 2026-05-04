import { useState } from 'react';
import { PageLayout } from '../components/PageLayout';
import { Upload, BarChart3, Play, Heart, MoreVertical, TrendingUp, Users, DollarSign, Zap, CheckCircle } from 'lucide-react';

const s = { fontFamily: 'Sora,sans-serif' };

const tracks = [
  { id: 1, title: 'Neon Dreams', plays: '124K', duration: '3:42', likes: 4200, status: 'trending', img: 'https://images.unsplash.com/photo-1737302998863-6e7252d55a02?w=100&q=80' },
  { id: 2, title: 'Electric Soul', plays: '98K', duration: '4:15', likes: 3800, status: 'new', img: 'https://images.unsplash.com/photo-1695844011292-429b1a316a8d?w=100&q=80' },
  { id: 3, title: 'Blockchain Flow', plays: '156K', duration: '3:58', likes: 5100, status: 'hot', img: 'https://images.unsplash.com/photo-1768766525092-adbc1cffa02d?w=100&q=80' },
  { id: 4, title: 'Void Walker', plays: '87K', duration: '2:49', likes: 2900, status: '', img: 'https://images.unsplash.com/photo-1561964301-c3a222c2ad41?w=100&q=80' },
  { id: 5, title: 'Cyber Nights', plays: '203K', duration: '4:32', likes: 7200, status: 'trending', img: 'https://images.unsplash.com/photo-1571974599782-87624638275c?w=100&q=80' },
  { id: 6, title: 'Digital Rain', plays: '71K', duration: '3:22', likes: 2100, status: '', img: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80' },
];

const recentTips = [
  { user: 'Alex R.', amount: '0.05 ETH', time: '2h ago', avatar: 'https://images.unsplash.com/photo-1742163512400-7af30b2d17cc?w=60&q=80' },
  { user: 'Jordan K.', amount: '10 USDT', time: '5h ago', avatar: 'https://images.unsplash.com/photo-1634833740183-3193a06cac2b?w=60&q=80' },
  { user: 'Sam P.', amount: '0.02 ETH', time: 'Yesterday', avatar: 'https://images.unsplash.com/photo-1762289581607-fc292299dc87?w=60&q=80' },
];

export function ArtistDashboard() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  return (
    <PageLayout>
      <div style={{ ...s, minHeight: '100%', padding: '36px 40px 48px' }}>
        {/* Artist profile header */}
        <div style={{ position: 'relative', height: '200px', borderRadius: '24px', overflow: 'hidden', marginBottom: '32px' }}>
          <img src="https://images.unsplash.com/photo-1768766525092-adbc1cffa02d?w=1600&q=80" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35 }} alt="banner" />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(124,58,237,0.4) 0%, rgba(7,8,14,0.7) 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, padding: '28px 32px', display: 'flex', alignItems: 'flex-end', gap: '20px' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', overflow: 'hidden', border: '3px solid rgba(139,92,246,0.6)', boxShadow: '0 0 24px rgba(139,92,246,0.4)', flexShrink: 0 }}>
              <img src="https://images.unsplash.com/photo-1742163512400-7af30b2d17cc?w=200&q=80" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="NOVA" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#fff' }}>NOVA</h2>
                <CheckCircle size={18} color="#8b5cf6" fill="#8b5cf6" />
              </div>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', marginBottom: '12px' }}>842K Followers · AI Music Artist</p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{ padding: '8px 18px', borderRadius: '10px', background: 'linear-gradient(135deg,#8b5cf6,#7c3aed)', border: 'none', fontSize: '12px', fontWeight: 600, color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', boxShadow: '0 0 16px rgba(139,92,246,0.4)', ...s }}>
                  <Upload size={13} />
                  Upload Music
                </button>
                <button style={{ padding: '8px 18px', borderRadius: '10px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', fontSize: '12px', fontWeight: 600, color: 'rgba(255,255,255,0.8)', cursor: 'pointer', ...s }}>
                  Edit Profile
                </button>
                <button style={{ padding: '8px 18px', borderRadius: '10px', background: 'rgba(34,211,238,0.12)', border: '1px solid rgba(34,211,238,0.3)', fontSize: '12px', fontWeight: 600, color: '#22d3ee', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', ...s }}>
                  <BarChart3 size={13} />
                  Analytics
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '28px' }}>
          {[
            { icon: TrendingUp, label: 'Total Streams', value: '668K', color: '#a78bfa', bg: 'rgba(139,92,246,0.08)', border: 'rgba(139,92,246,0.2)' },
            { icon: Users, label: 'Followers', value: '842K', color: '#22d3ee', bg: 'rgba(34,211,238,0.08)', border: 'rgba(34,211,238,0.2)' },
            { icon: DollarSign, label: 'Earnings', value: '$4,280', color: '#34d399', bg: 'rgba(52,211,153,0.08)', border: 'rgba(52,211,153,0.2)' },
            { icon: Zap, label: 'Tips Received', value: '12.4 ETH', color: '#fb923c', bg: 'rgba(251,146,60,0.08)', border: 'rgba(251,146,60,0.2)' },
          ].map(({ icon: Icon, label, value, color, bg, border }) => (
            <div key={label} style={{ padding: '20px', borderRadius: '18px', background: bg, border: `1px solid ${border}` }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '11px', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
                <Icon size={17} color={color} />
              </div>
              <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</p>
              <p style={{ fontSize: '22px', fontWeight: 700, color: '#fff' }}>{value}</p>
            </div>
          ))}
        </div>

        {/* Two-column: tracks table + recent tips */}
        <div style={{ display: 'flex', gap: '20px' }}>
          {/* Tracks table */}
          <div style={{ flex: 1, borderRadius: '20px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '15px', fontWeight: 700, color: '#fff' }}>Your Tracks</span>
              <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>{tracks.length} songs</span>
            </div>
            <div style={{ padding: '8px 8px 8px' }}>
              {tracks.map((track, idx) => (
                <div
                  key={track.id}
                  onMouseEnter={() => setHoveredRow(idx)}
                  onMouseLeave={() => setHoveredRow(null)}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', background: hoveredRow === idx ? 'rgba(255,255,255,0.04)' : 'transparent', cursor: 'pointer' }}
                >
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', width: '20px', textAlign: 'center', flexShrink: 0 }}>
                    {hoveredRow === idx ? <Play size={13} color="#fff" fill="#fff" /> : idx + 1}
                  </span>
                  <div style={{ width: '38px', height: '38px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                    <img src={track.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={track.title} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                      <p style={{ fontSize: '13px', fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{track.title}</p>
                      {track.status && (
                        <span style={{ fontSize: '8px', padding: '2px 7px', borderRadius: '4px', flexShrink: 0, background: track.status === 'trending' ? 'rgba(34,211,238,0.15)' : track.status === 'new' ? 'rgba(139,92,246,0.15)' : 'rgba(251,146,60,0.15)', color: track.status === 'trending' ? '#22d3ee' : track.status === 'new' ? '#a78bfa' : '#fb923c', fontWeight: 700 }}>
                          {track.status.toUpperCase()}
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>{track.plays} plays</p>
                  </div>
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', flexShrink: 0 }}>{track.duration}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', minWidth: '56px', justifyContent: 'flex-end' }}>
                    <Heart size={12} color="rgba(255,255,255,0.3)" />
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>{(track.likes / 1000).toFixed(1)}K</span>
                  </div>
                  <button style={{ width: '26px', height: '26px', borderRadius: '7px', background: hoveredRow === idx ? 'rgba(255,255,255,0.06)' : 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
                    <MoreVertical size={13} color="rgba(255,255,255,0.4)" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Recent tips */}
          <div style={{ width: '280px', flexShrink: 0 }}>
            <div style={{ padding: '20px', borderRadius: '20px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
                <Zap size={15} color="#22d3ee" />
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#fff' }}>Recent Tips</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {recentTips.map((tip, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
                      <img src={tip.avatar} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={tip.user} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: '12px', fontWeight: 600, color: '#fff', marginBottom: '1px' }}>{tip.user}</p>
                      <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)' }}>{tip.time}</p>
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#22d3ee', flexShrink: 0 }}>{tip.amount}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '16px', padding: '14px', borderRadius: '14px', background: 'rgba(34,211,238,0.07)', border: '1px solid rgba(34,211,238,0.15)', textAlign: 'center' }}>
                <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}>Total earned this month</p>
                <p style={{ fontSize: '20px', fontWeight: 700, color: '#22d3ee' }}>2.8 ETH</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
