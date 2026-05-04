import { useNavigate } from 'react-router';
import { Edit3, Music, Users, Zap, Clock, ChevronRight, Bell, Shield, HelpCircle, LogOut, Settings, Play } from 'lucide-react';
import { PageLayout } from '../components/PageLayout';

const stats = [
  { icon: Music, label: 'Liked Tracks', value: '248', color: '#a78bfa' },
  { icon: Users, label: 'Following', value: '12', color: '#22d3ee' },
  { icon: Zap, label: 'Tips Sent', value: '0.14 ETH', color: '#fb923c' },
];

const listening = [
  { title: 'Neon Dreams', artist: 'NOVA', time: '2 hrs ago', img: 'https://images.unsplash.com/photo-1737302998863-6e7252d55a02?w=100&q=80' },
  { title: 'Electric Soul', artist: 'ZARA', time: 'Yesterday', img: 'https://images.unsplash.com/photo-1561964301-c3a222c2ad41?w=100&q=80' },
  { title: 'Block Flow', artist: 'KRYPT', time: '3 days ago', img: 'https://images.unsplash.com/photo-1768766525092-adbc1cffa02d?w=100&q=80' },
  { title: 'Digital Rain', artist: 'Cipher', time: '4 days ago', img: 'https://images.unsplash.com/photo-1695844011292-429b1a316a8d?w=100&q=80' },
  { title: 'Astral Plane', artist: 'Lyra', time: '5 days ago', img: 'https://images.unsplash.com/photo-1571974599782-87624638275c?w=100&q=80' },
];

const tipping = [
  { artist: 'NOVA', amount: '0.05 ETH', time: '2 hrs ago', img: 'https://images.unsplash.com/photo-1762289581607-fc292299dc87?w=80&q=80' },
  { artist: 'ZARA', amount: '0.02 ETH', time: 'Yesterday', img: 'https://images.unsplash.com/photo-1742163512400-7af30b2d17cc?w=80&q=80' },
  { artist: 'KRYPT', amount: '5 USDT', time: '5 days ago', img: 'https://images.unsplash.com/photo-1634833740183-3193a06cac2b?w=80&q=80' },
];

const settingsItems = [
  { icon: Bell, label: 'Notifications', sub: 'Manage alerts' },
  { icon: Shield, label: 'Privacy & Security', sub: 'Wallet & data' },
  { icon: Settings, label: 'Preferences', sub: 'Audio & display' },
  { icon: HelpCircle, label: 'Help & Support', sub: 'Get help' },
  { icon: LogOut, label: 'Sign Out', sub: '', danger: true },
];

const s = { fontFamily: 'Sora,sans-serif' };

export function ProfileScreen() {
  const navigate = useNavigate();

  return (
    <PageLayout>
      <div style={{ ...s, minHeight: '100%', padding: '36px 40px 48px' }}>
        {/* Page header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
          <div>
            <h1 style={{ fontSize: '26px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>Profile</h1>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>Manage your account and listening history</p>
          </div>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: 500, cursor: 'pointer', ...s }}>
            <Edit3 size={14} />
            Edit Profile
          </button>
        </div>

        <div style={{ display: 'flex', gap: '24px' }}>
          {/* Left column */}
          <div style={{ width: '320px', flexShrink: 0 }}>
            {/* Profile card */}
            <div style={{ padding: '28px', borderRadius: '24px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', textAlign: 'center', marginBottom: '16px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-40px', left: '50%', transform: 'translateX(-50%)', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(124,58,237,0.12)', filter: 'blur(40px)', pointerEvents: 'none' }} />
              <div style={{ position: 'relative' }}>
                <div style={{ width: '88px', height: '88px', borderRadius: '24px', padding: '2.5px', background: 'linear-gradient(135deg,#8b5cf6,#22d3ee)', margin: '0 auto 14px' }}>
                  <div style={{ width: '100%', height: '100%', borderRadius: '22px', overflow: 'hidden', border: '2.5px solid #07080e' }}>
                    <img src="https://images.unsplash.com/photo-1742163512400-7af30b2d17cc?w=200&q=80" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="avatar" />
                  </div>
                </div>

                <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#fff', marginBottom: '3px' }}>Alex Rivera</h2>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.38)', marginBottom: '4px' }}>@alex.rivera</p>
                <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.22)', fontFamily: 'monospace', marginBottom: '18px' }}>0x742d35...3D5f</p>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', flexWrap: 'wrap' }}>
                  {['Web3 Listener', 'Top Tipper', 'AI Curator'].map(badge => (
                    <span key={badge} style={{ padding: '4px 10px', borderRadius: '999px', background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.28)', color: '#a78bfa', fontSize: '10px', fontWeight: 600 }}>
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
              {stats.map(({ icon: Icon, label, value, color }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 18px', borderRadius: '16px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '11px', background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={16} color={color} />
                  </div>
                  <span style={{ flex: 1, fontSize: '13px', color: 'rgba(255,255,255,0.55)' }}>{label}</span>
                  <span style={{ fontSize: '15px', fontWeight: 700, color: '#fff' }}>{value}</span>
                </div>
              ))}
            </div>

            {/* Settings */}
            <div style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
              {settingsItems.map(({ icon: Icon, label, sub, danger }, i) => (
                <button
                  key={label}
                  onClick={danger ? () => navigate('/') : undefined}
                  style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', background: 'rgba(255,255,255,0.04)', borderBottom: i < settingsItems.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none', border: 'none', cursor: 'pointer', color: danger ? '#f87171' : 'rgba(255,255,255,0.75)' }}
                >
                  <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: danger ? 'rgba(248,113,113,0.12)' : 'rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={15} color={danger ? '#f87171' : 'rgba(255,255,255,0.6)'} />
                  </div>
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <p style={{ fontSize: '13px', fontWeight: 500, color: danger ? '#f87171' : '#fff' }}>{label}</p>
                    {sub && <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>{sub}</p>}
                  </div>
                  {!danger && <ChevronRight size={14} color="rgba(255,255,255,0.22)" />}
                </button>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Listening history */}
            <div style={{ padding: '24px', borderRadius: '20px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
                <Clock size={16} color="#a78bfa" />
                <span style={{ fontSize: '16px', fontWeight: 700, color: '#fff' }}>Listening History</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {listening.map((track, i) => (
                  <div
                    key={i}
                    onClick={() => navigate('/player')}
                    style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '12px 14px', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer' }}
                  >
                    <div style={{ position: 'relative', width: '44px', height: '44px', borderRadius: '10px', overflow: 'hidden', flexShrink: 0 }}>
                      <img src={track.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={track.title} />
                      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Play size={14} color="#fff" fill="#fff" style={{ opacity: 0 }} />
                      </div>
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: '13px', fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{track.title}</p>
                      <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.38)' }}>{track.artist}</p>
                    </div>
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.28)', flexShrink: 0 }}>{track.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tipping history */}
            <div style={{ padding: '24px', borderRadius: '20px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
                <Zap size={16} color="#22d3ee" />
                <span style={{ fontSize: '16px', fontWeight: 700, color: '#fff' }}>Tipping History</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {tipping.map((tx, i) => (
                  <div
                    key={i}
                    style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
                  >
                    <div style={{ width: '44px', height: '44px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '2px solid rgba(139,92,246,0.3)' }}>
                      <img src={tx.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={tx.artist} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '2px' }}>{tx.artist}</p>
                      <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.38)' }}>{tx.time}</p>
                    </div>
                    <span style={{ fontSize: '14px', fontWeight: 700, color: '#22d3ee' }}>-{tx.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
