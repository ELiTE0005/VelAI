import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Heart, MoreHorizontal, Shuffle, SkipBack, Play, Pause, SkipForward, Repeat, Volume2, Zap, ListMusic, Music2, ChevronLeft } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import { TRACKS, fmtTime } from '../../data/artists';

const s = { fontFamily: 'Sora,sans-serif' };

export function PlayerScreen() {
  const navigate = useNavigate();
  const { currentTrack, isPlaying, progress, currentTime, duration, liked, volume, setPlaying, setProgress, toggleLike, setVolume } = usePlayer();
  const [showQueue, setShowQueue] = useState(true);

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setProgress(Math.round(((e.clientX - rect.left) / rect.width) * 100));
  };

  const handleVolumeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setVolume(Math.round(((e.clientX - rect.left) / rect.width) * 100));
  };

  const elapsed = duration > 0 ? fmtTime(currentTime) : '0:00';
  const total = duration > 0 ? fmtTime(duration) : currentTrack.duration;

  return (
    <div style={{ ...s, height: '100%', display: 'flex', overflow: 'hidden', position: 'relative', background: '#07080e' }}>
      {/* Ambient background from album art */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <img
          src={currentTrack.img}
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.12, filter: 'blur(40px)', transform: 'scale(1.2)' }}
          alt=""
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(7,8,14,0.7) 0%, rgba(7,8,14,0.9) 100%)' }} />
      </div>

      {/* Left: main player */}
      <div style={{ flex: 1, position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 60px' }}>
        {/* Back button */}
        <div style={{ position: 'absolute', top: '28px', left: '32px' }}>
          <button
            onClick={() => navigate('/home')}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.09)', color: 'rgba(255,255,255,0.6)', fontSize: '13px', cursor: 'pointer', ...s }}
          >
            <ChevronLeft size={15} />
            Back
          </button>
        </div>
        <div style={{ position: 'absolute', top: '28px', right: '32px' }}>
          <button style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.09)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <MoreHorizontal size={18} color="rgba(255,255,255,0.5)" />
          </button>
        </div>

        <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', letterSpacing: '2.5px', textTransform: 'uppercase', marginBottom: '36px' }}>Now Playing</p>

        {/* Album art */}
        <div style={{ width: '300px', height: '300px', borderRadius: '28px', overflow: 'hidden', marginBottom: '36px', boxShadow: '0 0 0 1px rgba(255,255,255,0.06), 0 16px 60px rgba(0,0,0,0.75), 0 0 80px rgba(124,58,237,0.35)' }}>
          <img
            src={currentTrack.img}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            alt={currentTrack.title}
          />
        </div>

        {/* Song info */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: '420px', marginBottom: '28px' }}>
          <div>
            <h2 style={{ fontSize: '26px', fontWeight: 700, color: '#fff', marginBottom: '6px' }}>{currentTrack.title}</h2>
            <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.45)' }}>{currentTrack.artist}</p>
          </div>
          <button
            onClick={toggleLike}
            style={{ width: '44px', height: '44px', borderRadius: '12px', background: liked ? 'rgba(236,72,153,0.15)' : 'rgba(255,255,255,0.07)', border: `1px solid ${liked ? 'rgba(236,72,153,0.4)' : 'rgba(255,255,255,0.1)'}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Heart size={20} fill={liked ? '#ec4899' : 'none'} color={liked ? '#ec4899' : 'rgba(255,255,255,0.5)'} />
          </button>
        </div>

        {/* Progress bar */}
        <div style={{ width: '100%', maxWidth: '420px', marginBottom: '28px' }}>
          <div
            style={{ height: '5px', borderRadius: '999px', background: 'rgba(255,255,255,0.1)', position: 'relative', cursor: 'pointer', marginBottom: '10px' }}
            onClick={handleProgressClick}
          >
            <div style={{ position: 'relative', left: 0, top: 0, height: '100%', borderRadius: '999px', width: `${progress}%`, background: 'linear-gradient(to right,#8b5cf6,#22d3ee)' }}>
              <div style={{ position: 'absolute', right: '-7px', top: '50%', transform: 'translateY(-50%)', width: '14px', height: '14px', borderRadius: '50%', background: '#fff', boxShadow: '0 0 10px rgba(139,92,246,0.9)' }} />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>{elapsed}</span>
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>{total}</span>
          </div>
        </div>

        {/* Playback controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '28px' }}>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px' }}>
            <Shuffle size={20} color="rgba(255,255,255,0.4)" />
          </button>
          <button style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <SkipBack size={22} color="#fff" fill="#fff" />
          </button>
          <button
            onClick={() => setPlaying(!isPlaying)}
            style={{ width: '68px', height: '68px', borderRadius: '50%', border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#7c3aed,#a855f7)', boxShadow: '0 0 36px rgba(124,58,237,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            {isPlaying ? <Pause size={28} color="#fff" /> : <Play size={28} color="#fff" fill="#fff" />}
          </button>
          <button style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <SkipForward size={22} color="#fff" fill="#fff" />
          </button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px' }}>
            <Repeat size={20} color="#a78bfa" />
          </button>
        </div>

        {/* Volume */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', maxWidth: '320px', marginBottom: '32px' }}>
          <Volume2 size={15} color="rgba(255,255,255,0.3)" />
          <div
            style={{ flex: 1, height: '4px', borderRadius: '999px', background: 'rgba(255,255,255,0.1)', cursor: 'pointer' }}
            onClick={handleVolumeClick}
          >
            <div style={{ width: `${volume}%`, height: '100%', borderRadius: '999px', background: 'rgba(255,255,255,0.45)' }} />
          </div>
          <Volume2 size={18} color="rgba(255,255,255,0.5)" />
        </div>

        {/* Tip CTA */}
        <button
          onClick={() => navigate('/tip')}
          style={{ padding: '14px 32px', borderRadius: '16px', background: 'linear-gradient(135deg,rgba(6,182,212,0.2),rgba(34,211,238,0.08))', border: '1px solid rgba(34,211,238,0.4)', color: '#22d3ee', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 0 28px rgba(6,182,212,0.15)', cursor: 'pointer', ...s }}
        >
          <Zap size={16} />
          Tip Artist with Crypto
        </button>
      </div>

      {/* Right: queue */}
      {showQueue && (
        <div style={{ width: '320px', flexShrink: 0, position: 'relative', zIndex: 1, borderLeft: '1px solid rgba(255,255,255,0.07)', display: 'flex', flexDirection: 'column', background: 'rgba(0,0,0,0.25)', backdropFilter: 'blur(16px)' }}>
          <div style={{ padding: '24px 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ListMusic size={16} color="#a78bfa" />
              <span style={{ fontSize: '14px', fontWeight: 700, color: '#fff' }}>Up Next</span>
            </div>
            <button
              onClick={() => setShowQueue(false)}
              style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', background: 'none', border: 'none', cursor: 'pointer', ...s }}
            >
              Hide
            </button>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', padding: '8px 8px 24px' }}>
            {TRACKS.map(track => {
              const active = track.id === currentTrack.id;
              return (
                <div
                  key={track.id}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 12px', borderRadius: '12px', cursor: 'pointer', marginBottom: '2px', background: active ? 'rgba(139,92,246,0.15)' : 'transparent', border: `1px solid ${active ? 'rgba(139,92,246,0.3)' : 'transparent'}` }}
                >
                  <div style={{ position: 'relative', width: '44px', height: '44px', borderRadius: '10px', overflow: 'hidden', flexShrink: 0 }}>
                    <img src={track.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={track.title} />
                    {active && (
                      <div style={{ position: 'absolute', inset: 0, background: 'rgba(124,58,237,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Music2 size={16} color="#fff" />
                      </div>
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: '13px', fontWeight: active ? 700 : 500, color: active ? '#a78bfa' : '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{track.title}</p>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.38)' }}>{track.artist}</p>
                  </div>
                  <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', flexShrink: 0 }}>{track.duration}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {!showQueue && (
        <button
          onClick={() => setShowQueue(true)}
          style={{ position: 'absolute', bottom: '32px', right: '24px', zIndex: 2, display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 16px', borderRadius: '12px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.6)', fontSize: '13px', cursor: 'pointer', ...s }}
        >
          <ListMusic size={15} />
          Queue
        </button>
      )}
    </div>
  );
}
