import { Heart, SkipBack, Play, Pause, SkipForward, Shuffle, Repeat, Volume2, Maximize2, Zap } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import { useNavigate } from 'react-router';
import { fmtTime } from '../../data/artists';

const s = { fontFamily: 'Sora,sans-serif' };

export function BottomPlayer() {
  const { currentTrack, isPlaying, progress, currentTime, duration, liked, volume, setPlaying, setProgress, toggleLike, setVolume } = usePlayer();
  const navigate = useNavigate();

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
    <div style={{
      height: '90px',
      flexShrink: 0,
      background: 'rgba(5,6,16,0.98)',
      borderTop: '1px solid rgba(255,255,255,0.07)',
      backdropFilter: 'blur(24px)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 28px',
      gap: '20px',
    }}>
      {/* Left: track info */}
      <div style={{ width: '260px', flexShrink: 0, display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div
          onClick={() => navigate('/player')}
          style={{ width: '54px', height: '54px', borderRadius: '10px', overflow: 'hidden', cursor: 'pointer', boxShadow: '0 0 20px rgba(139,92,246,0.25)', flexShrink: 0 }}
        >
          <img src={currentTrack.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={currentTrack.title} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', ...s, marginBottom: '2px' }}>{currentTrack.title}</p>
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)', ...s }}>{currentTrack.artist}</p>
        </div>
        <button onClick={toggleLike} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', flexShrink: 0 }}>
          <Heart size={17} fill={liked ? '#ec4899' : 'none'} color={liked ? '#ec4899' : 'rgba(255,255,255,0.35)'} />
        </button>
      </div>

      {/* Center: controls + progress */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, opacity: 0.7 }}>
            <Shuffle size={16} color="rgba(255,255,255,0.5)" />
          </button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
            <SkipBack size={20} color="rgba(255,255,255,0.8)" fill="rgba(255,255,255,0.8)" />
          </button>
          <button
            onClick={() => setPlaying(!isPlaying)}
            style={{
              width: '40px', height: '40px', borderRadius: '50%',
              background: 'linear-gradient(135deg,#7c3aed,#a855f7)',
              boxShadow: '0 0 20px rgba(124,58,237,0.55)',
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            {isPlaying ? <Pause size={18} color="#fff" /> : <Play size={18} color="#fff" fill="#fff" />}
          </button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
            <SkipForward size={20} color="rgba(255,255,255,0.8)" fill="rgba(255,255,255,0.8)" />
          </button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, opacity: 0.7 }}>
            <Repeat size={16} color="#a78bfa" />
          </button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '60%' }}>
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', ...s, flexShrink: 0 }}>{elapsed}</span>
          <div
            style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', cursor: 'pointer', position: 'relative' }}
            onClick={handleProgressClick}
          >
            <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(90deg,#8b5cf6,#22d3ee)', borderRadius: '2px', position: 'relative' }}>
              <div style={{ position: 'absolute', right: '-5px', top: '50%', transform: 'translateY(-50%)', width: '10px', height: '10px', borderRadius: '50%', background: '#fff', boxShadow: '0 0 8px rgba(139,92,246,0.8)' }} />
            </div>
          </div>
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', ...s, flexShrink: 0 }}>{total}</span>
        </div>
      </div>

      {/* Right: volume + extras */}
      <div style={{ width: '240px', flexShrink: 0, display: 'flex', alignItems: 'center', gap: '14px', justifyContent: 'flex-end' }}>
        <button
          onClick={() => navigate('/tip')}
          style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', borderRadius: '8px', background: 'rgba(34,211,238,0.1)', border: '1px solid rgba(34,211,238,0.28)', color: '#22d3ee', fontSize: '12px', fontWeight: 600, cursor: 'pointer', ...s, flexShrink: 0 }}
        >
          <Zap size={12} />
          Tip
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Volume2 size={16} color="rgba(255,255,255,0.4)" />
          <div
            style={{ width: '80px', height: '4px', background: 'rgba(255,255,255,0.12)', borderRadius: '2px', cursor: 'pointer' }}
            onClick={handleVolumeClick}
          >
            <div style={{ width: `${volume}%`, height: '100%', background: 'rgba(255,255,255,0.5)', borderRadius: '2px' }} />
          </div>
        </div>
        <button onClick={() => navigate('/player')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
          <Maximize2 size={15} color="rgba(255,255,255,0.35)" />
        </button>
      </div>
    </div>
  );
}
