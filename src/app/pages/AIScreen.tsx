import { useState } from 'react';
import { Sparkles, Play, RefreshCw } from 'lucide-react';
import { PageLayout } from '../components/PageLayout';
import { getRecommendedTracks, fmtTime, Track } from '../../data/artists';
import { usePlayer } from '../context/PlayerContext';

const moods = [
  '🌙 Late Night', '😌 Chill', '🎯 Focused', '⚡ Energetic',
  '💭 Melancholic', '🔥 Hype', '🌊 Flow State', '💫 Dreamy',
  '🎸 Upbeat', '🌿 Nature', '🏙️ Urban', '🎭 Dramatic',
];

const s = { fontFamily: 'Sora,sans-serif' };

type ScoredTrack = Track & { matchPct?: number };

export function AIScreen() {
  const [selected, setSelected] = useState<number[]>([0, 1]);
  const [results, setResults] = useState<ScoredTrack[]>([]);
  const [generated, setGenerated] = useState(false);
  const { setTrack } = usePlayer();

  const toggle = (i: number) =>
    setSelected(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);

  const generate = () => {
    const selectedMoods = selected.map(i => moods[i]);
    const tracks = getRecommendedTracks(selectedMoods, 9) as ScoredTrack[];
    // If no matches (no moods selected), show all tracks
    setResults(tracks.length > 0 ? tracks : getRecommendedTracks(['😌 Chill', '🌙 Late Night'], 9) as ScoredTrack[]);
    setGenerated(true);
  };

  const playTrack = (t: ScoredTrack) => {
    setTrack({ id: t.id, title: t.title, artist: t.artist, img: t.img, duration: t.duration, audioUrl: t.audioUrl });
  };

  return (
    <PageLayout>
      <div style={{ ...s, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Page header */}
        <div style={{ padding: '36px 40px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '6px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '13px', background: 'linear-gradient(135deg,#7c3aed,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 24px rgba(124,58,237,0.45)' }}>
              <Sparkles size={20} color="#fff" />
            </div>
            <div>
              <h1 style={{ fontSize: '26px', fontWeight: 700, color: '#fff', marginBottom: '2px' }}>AI Playlist Generator</h1>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>Tell the AI how you're feeling — it'll do the rest</p>
            </div>
          </div>
        </div>

        {/* Main two-column layout */}
        <div style={{ flex: 1, display: 'flex', gap: '0', marginTop: '28px' }}>
          {/* Left panel */}
          <div style={{ width: '380px', flexShrink: 0, borderRight: '1px solid rgba(255,255,255,0.06)', padding: '0 40px 40px' }}>
            <div style={{ padding: '22px', borderRadius: '20px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', marginBottom: '20px' }}>
              <p style={{ fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: '14px' }}>Select Mood(s)</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {moods.map((mood, i) => {
                  const on = selected.includes(i);
                  return (
                    <button
                      key={i}
                      onClick={() => toggle(i)}
                      style={{
                        padding: '8px 14px', borderRadius: '999px',
                        background: on ? 'linear-gradient(135deg,rgba(124,58,237,0.45),rgba(34,211,238,0.2))' : 'rgba(255,255,255,0.05)',
                        border: `1px solid ${on ? 'rgba(139,92,246,0.65)' : 'rgba(255,255,255,0.08)'}`,
                        color: on ? '#fff' : 'rgba(255,255,255,0.45)',
                        fontSize: '12px', fontWeight: on ? 600 : 400,
                        boxShadow: on ? '0 0 12px rgba(139,92,246,0.2)' : 'none',
                        cursor: 'pointer', ...s,
                      }}
                    >
                      {mood}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Context inputs */}
            <div style={{ padding: '22px', borderRadius: '20px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', marginBottom: '20px' }}>
              <p style={{ fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: '14px' }}>Listening Context</p>
              {[
                { label: 'Activity', options: ['Working', 'Relaxing', 'Exercising', 'Commuting', 'Studying'] },
                { label: 'Energy Level', options: ['Very Low', 'Low', 'Medium', 'High', 'Very High'] },
              ].map(({ label, options }) => (
                <div key={label} style={{ marginBottom: '14px' }}>
                  <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', marginBottom: '8px' }}>{label}</p>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {options.map((opt, idx) => (
                      <button key={opt} style={{
                        padding: '5px 11px', borderRadius: '8px', fontSize: '11px', cursor: 'pointer', ...s,
                        background: idx === 0 ? 'rgba(139,92,246,0.2)' : 'rgba(255,255,255,0.04)',
                        border: `1px solid ${idx === 0 ? 'rgba(139,92,246,0.4)' : 'rgba(255,255,255,0.07)'}`,
                        color: idx === 0 ? '#a78bfa' : 'rgba(255,255,255,0.4)',
                      }}>{opt}</button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={generate}
              style={{
                width: '100%', padding: '16px', borderRadius: '16px',
                background: 'linear-gradient(135deg,#6d28d9,#8b5cf6 50%,#06b6d4)',
                boxShadow: '0 6px 28px rgba(109,40,217,0.42)',
                color: '#fff', fontSize: '15px', fontWeight: 600,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                border: 'none', cursor: 'pointer', ...s,
              }}
            >
              <Sparkles size={18} />
              Generate AI Playlist
            </button>
          </div>

          {/* Right panel */}
          <div style={{ flex: 1, padding: '0 40px 40px', overflowY: 'auto' }}>
            {!generated ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '16px', paddingTop: '80px' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)' }}>
                  <Sparkles size={36} color="rgba(139,92,246,0.5)" />
                </div>
                <p style={{ fontSize: '20px', fontWeight: 600, color: 'rgba(255,255,255,0.5)' }}>Your playlist will appear here</p>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.25)', textAlign: 'center', maxWidth: '340px', lineHeight: 1.7 }}>
                  Select your mood on the left and click Generate to let the AI craft a perfect playlist for this moment.
                </p>
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div>
                    <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>Generated For You</h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Sparkles size={13} color="#22d3ee" />
                      <span style={{ fontSize: '12px', color: 'rgba(34,211,238,0.8)' }}>
                        Based on <strong>{selected.map(i => moods[i]).join(', ')}</strong>
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => { setGenerated(false); setResults([]); }}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#a78bfa', fontSize: '12px', fontWeight: 600, cursor: 'pointer', ...s }}
                  >
                    <RefreshCw size={13} />
                    Reset
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
                  {results.map(track => (
                    <div
                      key={track.id}
                      style={{ borderRadius: '18px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden', cursor: 'pointer' }}
                      onClick={() => playTrack(track)}
                    >
                      <div style={{ position: 'relative', height: '150px' }}>
                        <img src={track.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={track.title} />
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(7,8,14,0.85) 100%)' }} />
                        {track.matchPct !== undefined && (
                          <div style={{ position: 'absolute', top: '10px', right: '10px', padding: '3px 8px', borderRadius: '6px', background: 'rgba(124,58,237,0.75)', backdropFilter: 'blur(6px)', fontSize: '10px', fontWeight: 700, color: '#fff' }}>
                            {track.matchPct}% match
                          </div>
                        )}
                        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(124,58,237,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 24px rgba(124,58,237,0.5)' }}>
                            <Play size={20} color="#fff" fill="#fff" />
                          </div>
                        </div>
                      </div>
                      <div style={{ padding: '14px' }}>
                        <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '2px' }}>{track.title}</p>
                        <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)', marginBottom: '8px' }}>{track.artist} · {track.album}</p>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {track.moods.slice(0, 3).map(tag => (
                            <span key={tag} style={{ fontSize: '10px', padding: '2px 7px', borderRadius: '4px', background: 'rgba(139,92,246,0.15)', color: 'rgba(167,139,250,0.9)', border: '1px solid rgba(139,92,246,0.2)' }}>
                              {tag}
                            </span>
                          ))}
                          <span style={{ marginLeft: 'auto', fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>{fmtTime(track.durationSecs)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
