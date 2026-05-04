import { PageLayout } from '../components/PageLayout';
import { TrendingUp, Headphones, DollarSign, Activity, Smartphone, Monitor, Tablet, Check, Users } from 'lucide-react';

const s = { fontFamily: 'Sora,sans-serif' };

const topSongs = [
  { name: 'Neon Dreams', streams: 124000, color: '#8b5cf6' },
  { name: 'Electric Soul', streams: 98000, color: '#a78bfa' },
  { name: 'Block Flow', streams: 156000, color: '#22d3ee' },
  { name: 'Void Walker', streams: 87000, color: '#6366f1' },
  { name: 'Cyber Nights', streams: 203000, color: '#7c3aed' },
];

const devices = [
  { id: 1, name: 'iPhone 15 Pro', type: 'mobile', status: 'active', lastSync: 'Just now', icon: Smartphone },
  { id: 2, name: 'MacBook Pro', type: 'desktop', status: 'synced', lastSync: '5m ago', icon: Monitor },
  { id: 3, name: 'iPad Air', type: 'tablet', status: 'synced', lastSync: '2h ago', icon: Tablet },
];

const recentActivity = [
  { id: 1, user: 'Alex R.', action: 'played', song: 'Neon Dreams', time: '2m ago' },
  { id: 2, user: 'Jordan K.', action: 'liked', song: 'Electric Soul', time: '5m ago' },
  { id: 3, user: 'Sam P.', action: 'played', song: 'Void Walker', time: '8m ago' },
  { id: 4, user: 'Taylor M.', action: 'added to playlist', song: 'Block Flow', time: '12m ago' },
  { id: 5, user: 'Morgan L.', action: 'played', song: 'Cyber Nights', time: '15m ago' },
  { id: 6, user: 'Casey B.', action: 'liked', song: 'Block Flow', time: '18m ago' },
];

const streamData = [
  { day: 'Mon', streams: 4200 },
  { day: 'Tue', streams: 5100 },
  { day: 'Wed', streams: 4800 },
  { day: 'Thu', streams: 6300 },
  { day: 'Fri', streams: 7800 },
  { day: 'Sat', streams: 9200 },
  { day: 'Sun', streams: 8500 },
];

export function AnalyticsDashboard() {
  const maxStreams = Math.max(...streamData.map(d => d.streams));
  const maxSongStreams = Math.max(...topSongs.map(s => s.streams));

  return (
    <PageLayout>
      <div style={{ ...s, minHeight: '100%', padding: '36px 40px 48px' }}>
        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '26px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>Analytics Dashboard</h1>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>Track your music performance and earnings in real-time</p>
        </div>

        {/* Top 4 stat cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '28px' }}>
          {[
            { icon: TrendingUp, label: 'Total Streams', value: '1.2M', change: '+24%', color: '#a78bfa', bg: 'rgba(139,92,246,0.08)', border: 'rgba(139,92,246,0.2)' },
            { icon: DollarSign, label: 'Earnings', value: '$8,472', change: '+18%', color: '#22d3ee', bg: 'rgba(34,211,238,0.08)', border: 'rgba(34,211,238,0.2)' },
            { icon: Headphones, label: 'Active Listeners', value: '42.8K', change: '+32%', color: '#fb923c', bg: 'rgba(251,146,60,0.08)', border: 'rgba(251,146,60,0.2)' },
            { icon: Users, label: 'New Followers', value: '3,241', change: '+15%', color: '#34d399', bg: 'rgba(52,211,153,0.08)', border: 'rgba(52,211,153,0.2)' },
          ].map(({ icon: Icon, label, value, change, color, bg, border }) => (
            <div key={label} style={{ padding: '22px', borderRadius: '18px', background: bg, border: `1px solid ${border}` }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '12px', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                <Icon size={18} color={color} />
              </div>
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '6px' }}>{label}</p>
              <p style={{ fontSize: '26px', fontWeight: 700, color: '#fff', marginBottom: '4px', letterSpacing: '-0.5px' }}>{value}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ fontSize: '12px', color: '#22d3ee', fontWeight: 600 }}>{change}</span>
                <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)' }}>vs last week</span>
              </div>
            </div>
          ))}
        </div>

        {/* Middle row: chart + top songs */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '20px', marginBottom: '20px' }}>
          {/* Bar chart */}
          <div style={{ padding: '24px', borderRadius: '18px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
              <div>
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#fff', marginBottom: '3px' }}>Streams Over Time</h3>
                <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>Last 7 days</p>
              </div>
              <span style={{ fontSize: '22px', fontWeight: 700, color: '#a78bfa' }}>45.9K <span style={{ fontSize: '12px', fontWeight: 400, color: 'rgba(255,255,255,0.35)' }}>this week</span></span>
            </div>

            <div style={{ height: '180px', display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
              {streamData.map((data, idx) => {
                const height = (data.streams / maxStreams) * 100;
                return (
                  <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '100%', position: 'relative', height: '148px', display: 'flex', alignItems: 'flex-end' }}>
                      <div style={{ width: '100%', height: `${height}%`, borderRadius: '8px 8px 0 0', background: idx === streamData.length - 2 ? 'linear-gradient(to top, #7c3aed, #a855f7)' : idx === streamData.length - 1 ? 'linear-gradient(to top, #8b5cf6, #22d3ee)' : 'rgba(139,92,246,0.22)', position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '-22px', left: '50%', transform: 'translateX(-50%)', fontSize: '10px', fontWeight: 600, color: idx >= streamData.length - 2 ? '#a78bfa' : 'rgba(255,255,255,0.35)', whiteSpace: 'nowrap' }}>
                          {(data.streams / 1000).toFixed(1)}K
                        </div>
                      </div>
                    </div>
                    <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', fontWeight: 600 }}>{data.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top songs */}
          <div style={{ padding: '24px', borderRadius: '18px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#fff', marginBottom: '3px' }}>Top Songs</h3>
              <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>Most streamed this month</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {topSongs.map((song, idx) => (
                <div key={idx}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '7px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>{song.name}</span>
                    <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>{(song.streams / 1000).toFixed(0)}K</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', borderRadius: '4px', background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                    <div style={{ width: `${(song.streams / maxSongStreams) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${song.color}, ${song.color}cc)`, borderRadius: '4px', boxShadow: `0 0 12px ${song.color}40` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row: device sync + live activity */}
        <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: '20px' }}>
          {/* Device sync */}
          <div style={{ padding: '24px', borderRadius: '18px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ marginBottom: '18px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#fff', marginBottom: '3px' }}>Device Sync</h3>
              <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>Connected devices and sync status</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
              {devices.map(device => {
                const Icon = device.icon;
                return (
                  <div key={device.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px', borderRadius: '14px', background: device.status === 'active' ? 'rgba(139,92,246,0.07)' : 'rgba(255,255,255,0.02)', border: `1px solid ${device.status === 'active' ? 'rgba(139,92,246,0.22)' : 'rgba(255,255,255,0.05)'}` }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: device.status === 'active' ? 'rgba(139,92,246,0.15)' : 'rgba(255,255,255,0.05)', border: `1px solid ${device.status === 'active' ? 'rgba(139,92,246,0.3)' : 'rgba(255,255,255,0.08)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={18} color={device.status === 'active' ? '#a78bfa' : 'rgba(255,255,255,0.4)'} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '13px', fontWeight: 600, color: '#fff', marginBottom: '2px' }}>{device.name}</p>
                      <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)' }}>Last sync: {device.lastSync}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: device.status === 'active' ? '#22d3ee' : '#6b7280', boxShadow: device.status === 'active' ? '0 0 8px #22d3ee' : 'none' }} />
                      <span style={{ fontSize: '10px', color: device.status === 'active' ? '#22d3ee' : 'rgba(255,255,255,0.4)', fontWeight: 600 }}>{device.status}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 14px', borderRadius: '12px', background: 'rgba(34,211,238,0.06)', border: '1px solid rgba(34,211,238,0.15)' }}>
              <Check size={14} color="#22d3ee" />
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>
                <span style={{ color: '#22d3ee', fontWeight: 600 }}>Sync enabled</span> across all devices
              </p>
            </div>
          </div>

          {/* Live activity */}
          <div style={{ padding: '24px', borderRadius: '18px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Activity size={16} color="#a78bfa" />
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#fff' }}>Live Activity</h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22d3ee', boxShadow: '0 0 8px #22d3ee' }} />
                <span style={{ fontSize: '11px', color: '#22d3ee', fontWeight: 600 }}>Live</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {recentActivity.map(activity => (
                <div key={activity.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 14px', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'linear-gradient(135deg,#8b5cf6,#22d3ee)', flexShrink: 0 }} />
                  <p style={{ flex: 1, fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>
                    <span style={{ fontWeight: 600, color: '#fff' }}>{activity.user}</span> {activity.action}{' '}
                    <span style={{ color: '#a78bfa' }}>{activity.song}</span>
                  </p>
                  <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', flexShrink: 0 }}>{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
