import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Users, Music, Zap, Play, Heart, Share2, CheckCircle, MoreHorizontal, Clock } from 'lucide-react';

const songs = [
  { id: 1, title: 'Neon Dreams', album: 'Midnight Protocol', dur: '3:42', plays: '2.1M', img: 'https://images.unsplash.com/photo-1737302998863-6e7252d55a02?w=100&q=80' },
  { id: 2, title: 'Cosmic Signal', album: 'Midnight Protocol', dur: '4:08', plays: '1.8M', img: 'https://images.unsplash.com/photo-1695844011292-429b1a316a8d?w=100&q=80' },
  { id: 3, title: 'Digital Rain', album: 'Neural Beats', dur: '3:55', plays: '956K', img: 'https://images.unsplash.com/photo-1768766525092-adbc1cffa02d?w=100&q=80' },
  { id: 4, title: 'Void Walker', album: 'Neural Beats', dur: '5:12', plays: '743K', img: 'https://images.unsplash.com/photo-1561964301-c3a222c2ad41?w=100&q=80' },
  { id: 5, title: 'Astral Circuit', album: 'Ethereal Drift', dur: '4:29', plays: '612K', img: 'https://images.unsplash.com/photo-1571974599782-87624638275c?w=100&q=80' },
  { id: 6, title: 'Binary Bloom', album: 'Ethereal Drift', dur: '3:18', plays: '489K', img: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80' },
];

const albums = [
  { id: 1, name: 'Midnight Protocol', year: '2024', tracks: 12, img: 'https://images.unsplash.com/photo-1695844011292-429b1a316a8d?w=300&q=80' },
  { id: 2, name: 'Neural Beats', year: '2023', tracks: 18, img: 'https://images.unsplash.com/photo-1768766525092-adbc1cffa02d?w=300&q=80' },
  { id: 3, name: 'Ethereal Drift', year: '2023', tracks: 15, img: 'https://images.unsplash.com/photo-1737302998863-6e7252d55a02?w=300&q=80' },
];

const s = { fontFamily: 'Sora,sans-serif' };

export function ArtistScreen() {
  const navigate = useNavigate();
  const [following, setFollowing] = useState(false);
  const [tab, setTab] = useState<'songs' | 'albums'>('songs');
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  return (
    <div style={{ ...s, height: '100%', overflowY: 'auto', scrollbarWidth: 'none', background: '#07080e' }}>
      {/* Hero banner */}
      <div style={{ position: 'relative', height: '320px' }}>
        <img
          src="https://images.unsplash.com/photo-1555086156-e6c7353d283f?w=1600&q=80"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          alt="NOVA banner"
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(7,8,14,0.75) 60%, #07080e 100%)' }} />

        {/* Actions top-right */}
        <div style={{ position: 'absolute', top: '20px', right: '24px', display: 'flex', gap: '8px' }}>
          <button style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.12)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Share2 size={16} color="#fff" />
          </button>
          <button style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.12)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <MoreHorizontal size={16} color="#fff" />
          </button>
        </div>

        {/* Artist info overlay */}
        <div style={{ position: 'absolute', bottom: '28px', left: '40px', display: 'flex', alignItems: 'flex-end', gap: '24px' }}>
          <div style={{ width: '100px', height: '100px', borderRadius: '20px', overflow: 'hidden', border: '3px solid rgba(255,255,255,0.15)', boxShadow: '0 0 0 2px #8b5cf6, 0 8px 32px rgba(0,0,0,0.7)', flexShrink: 0 }}>
            <img src="https://images.unsplash.com/photo-1762289581607-fc292299dc87?w=200&q=80" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="NOVA" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <h1 style={{ fontSize: '38px', fontWeight: 700, color: '#fff', textShadow: '0 2px 12px rgba(0,0,0,0.8)' }}>NOVA</h1>
              <CheckCircle size={22} color="#8b5cf6" fill="#8b5cf6" />
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['Ambient', 'Electronic', 'AI Artist'].map(tag => (
                <span key={tag} style={{ padding: '4px 12px', borderRadius: '999px', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(6px)', border: '1px solid rgba(139,92,246,0.35)', color: '#a78bfa', fontSize: '11px' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 40px 48px' }}>
        {/* Action bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px', paddingTop: '20px' }}>
          <button
            style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'linear-gradient(135deg,#7c3aed,#a855f7)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 28px rgba(124,58,237,0.5)' }}
          >
            <Play size={22} color="#fff" fill="#fff" />
          </button>
          <button
            onClick={() => setFollowing(v => !v)}
            style={{ padding: '12px 22px', borderRadius: '12px', background: following ? 'rgba(139,92,246,0.2)' : 'rgba(255,255,255,0.07)', border: `1px solid ${following ? 'rgba(139,92,246,0.5)' : 'rgba(255,255,255,0.12)'}`, color: following ? '#a78bfa' : '#fff', fontSize: '14px', fontWeight: 600, cursor: 'pointer', ...s }}
          >
            {following ? 'Following' : 'Follow'}
          </button>
          <button
            onClick={() => navigate('/tip')}
            style={{ padding: '12px 22px', borderRadius: '12px', background: 'linear-gradient(135deg,rgba(34,211,238,0.18),rgba(6,182,212,0.08))', border: '1px solid rgba(34,211,238,0.42)', color: '#22d3ee', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', ...s }}
          >
            <Zap size={15} />
            Tip NOVA
          </button>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '36px', maxWidth: '600px' }}>
          {[
            { icon: Users, label: 'Followers', value: '248K' },
            { icon: Music, label: 'Monthly Plays', value: '5.2M' },
            { icon: Zap, label: 'Tips Received', value: '12.4 ETH' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} style={{ padding: '18px 20px', borderRadius: '16px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <Icon size={15} color="#a78bfa" />
                <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</span>
              </div>
              <p style={{ fontSize: '22px', fontWeight: 700, color: '#fff' }}>{value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '4px', marginBottom: '20px', background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '4px', width: 'fit-content' }}>
          {(['songs', 'albums'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '8px 20px', borderRadius: '9px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', ...s,
                background: tab === t ? 'rgba(255,255,255,0.1)' : 'transparent',
                border: 'none',
                color: tab === t ? '#fff' : 'rgba(255,255,255,0.4)',
              }}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {tab === 'songs' && (
          <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.07)' }}>
            {/* Table header */}
            <div style={{ display: 'grid', gridTemplateColumns: '40px 1fr 1fr 100px 60px 60px', gap: '0', padding: '12px 20px', background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', textAlign: 'center' }}>#</span>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', paddingLeft: '8px' }}>TITLE</span>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>ALBUM</span>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', textAlign: 'right' }}>PLAYS</span>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', textAlign: 'center' }}><Clock size={11} /></span>
              <span />
            </div>
            {songs.map((song, i) => (
              <div
                key={song.id}
                onMouseEnter={() => setHoveredRow(i)}
                onMouseLeave={() => setHoveredRow(null)}
                onClick={() => navigate('/player')}
                style={{
                  display: 'grid', gridTemplateColumns: '40px 1fr 1fr 100px 60px 60px', gap: '0',
                  padding: '10px 20px', alignItems: 'center', cursor: 'pointer',
                  background: hoveredRow === i ? 'rgba(255,255,255,0.04)' : 'transparent',
                  borderBottom: i < songs.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                }}
              >
                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)', textAlign: 'center' }}>{hoveredRow === i ? <Play size={14} color="#fff" fill="#fff" /> : i + 1}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingLeft: '8px', minWidth: 0 }}>
                  <img src={song.img} style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }} alt={song.title} />
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{song.title}</span>
                </div>
                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{song.album}</span>
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', textAlign: 'right' }}>{song.plays}</span>
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', textAlign: 'center' }}>{song.dur}</span>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    onClick={e => e.stopPropagation()}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', opacity: hoveredRow === i ? 1 : 0 }}
                  >
                    <Heart size={14} color="rgba(255,255,255,0.5)" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'albums' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 220px)', gap: '16px' }}>
            {albums.map(album => (
              <div
                key={album.id}
                onClick={() => navigate('/player')}
                style={{ borderRadius: '16px', overflow: 'hidden', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer' }}
              >
                <img src={album.img} style={{ width: '100%', height: '180px', objectFit: 'cover' }} alt={album.name} />
                <div style={{ padding: '14px' }}>
                  <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '4px' }}>{album.name}</p>
                  <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>{album.year} · {album.tracks} tracks</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bio */}
        <div style={{ marginTop: '32px', padding: '24px', borderRadius: '18px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', maxWidth: '720px' }}>
          <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '10px' }}>About NOVA</p>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.8 }}>
            NOVA is an AI-assisted ambient electronic artist blending generative soundscapes with human emotion. Based in Berlin, crafting music at the intersection of technology and art since 2021. Her work has been featured on major streaming platforms and she's pioneered the use of on-chain music ownership with thousands of NFT holders worldwide.
          </p>
        </div>
      </div>
    </div>
  );
}
