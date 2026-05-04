import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Zap, CheckCircle, Copy, ExternalLink, Loader2, ChevronDown } from 'lucide-react';
import { PageLayout } from '../components/PageLayout';
import { ARTISTS } from '../../data/artists';
import { sendTip } from '../../utils/walletUtils';
import { useWallet } from '../context/WalletContext';

const amounts = ['0.01', '0.05', '0.10', '0.50'];

const s = { fontFamily: 'Sora,sans-serif' };

export function TipScreen() {
  const navigate = useNavigate();
  const { wallet, connectMetaMask, refreshBalance } = useWallet();
  const [selectedArtist, setSelectedArtist] = useState(0);
  const [showArtistDrop, setShowArtistDrop] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState(1);
  const [customAmount, setCustomAmount] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [sendError, setSendError] = useState<string | null>(null);

  const artist = ARTISTS[selectedArtist];
  const amount = customAmount || amounts[selectedAmount];
  const fee = '0.001';

  const handleSend = async () => {
    if (!wallet.isConnected) {
      try { await connectMetaMask(); } catch { return; }
    }
    setSendError(null);
    setIsSending(true);
    try {
      const hash = await sendTip(artist.walletAddress, amount);
      setTxHash(hash);
      await refreshBalance();
    } catch (err) {
      setSendError(err instanceof Error ? err.message : 'Transaction failed');
    } finally {
      setIsSending(false);
    }
  };

  const shortAddr = `${artist.walletAddress.slice(0, 8)}...${artist.walletAddress.slice(-6)}`;

  if (txHash) {
    return (
      <PageLayout>
        <div style={{ ...s, minHeight: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 40px' }}>
          <div style={{ maxWidth: '480px', width: '100%', textAlign: 'center' }}>
            <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg,rgba(34,211,238,0.18),rgba(139,92,246,0.18))', border: '2px solid rgba(34,211,238,0.5)', boxShadow: '0 0 56px rgba(34,211,238,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px' }}>
              <CheckCircle size={46} color="#22d3ee" />
            </div>
            <h2 style={{ fontSize: '30px', fontWeight: 700, color: '#fff', marginBottom: '10px' }}>Tip Sent!</h2>
            <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.5)', marginBottom: '6px' }}>
              You sent <span style={{ color: '#22d3ee', fontWeight: 700 }}>{amount} ETH</span> to
            </p>
            <p style={{ fontSize: '20px', fontWeight: 700, color: '#fff', marginBottom: '32px' }}>{artist.name}</p>

            <div style={{ padding: '20px', borderRadius: '18px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '12px', textAlign: 'left' }}>
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.38)', marginBottom: '8px' }}>Transaction Hash</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', fontFamily: 'monospace', wordBreak: 'break-all', flex: 1, marginRight: '12px' }}>
                  {txHash.slice(0, 20)}...{txHash.slice(-8)}
                </p>
                <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                  <button onClick={() => navigator.clipboard?.writeText(txHash)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                    <Copy size={14} color="rgba(255,255,255,0.35)" />
                  </button>
                  <a href={`https://sepolia.etherscan.io/tx/${txHash}`} target="_blank" rel="noopener noreferrer" style={{ display: 'flex' }}>
                    <ExternalLink size={14} color="rgba(255,255,255,0.35)" />
                  </a>
                </div>
              </div>
            </div>

            <div style={{ padding: '14px', borderRadius: '14px', background: 'rgba(34,211,238,0.07)', border: '1px solid rgba(34,211,238,0.18)', marginBottom: '32px' }}>
              <p style={{ fontSize: '13px', color: 'rgba(34,211,238,0.9)' }}>✓ Transaction submitted to Sepolia testnet</p>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => navigate('/home')}
                style={{ flex: 1, padding: '16px', borderRadius: '16px', background: 'linear-gradient(135deg,#6d28d9,#8b5cf6)', boxShadow: '0 6px 24px rgba(109,40,217,0.4)', color: '#fff', fontSize: '15px', fontWeight: 600, border: 'none', cursor: 'pointer', ...s }}
              >
                Back to Home
              </button>
              <button
                onClick={() => { setTxHash(null); setSendError(null); }}
                style={{ flex: 1, padding: '16px', borderRadius: '16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.65)', fontSize: '15px', cursor: 'pointer', ...s }}
              >
                Send Another
              </button>
            </div>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div style={{ ...s, minHeight: '100%' }}>
        {/* Header */}
        <div style={{ padding: '36px 40px 0', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '13px', background: 'linear-gradient(135deg,rgba(6,182,212,0.3),rgba(139,92,246,0.2))', border: '1px solid rgba(34,211,238,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={20} color="#22d3ee" />
            </div>
            <div>
              <h1 style={{ fontSize: '26px', fontWeight: 700, color: '#fff', marginBottom: '2px' }}>Send Tip</h1>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>Support artists directly on Sepolia testnet</p>
            </div>
            {wallet.isConnected && (
              <div style={{ marginLeft: 'auto', padding: '8px 16px', borderRadius: '12px', background: 'rgba(34,211,238,0.08)', border: '1px solid rgba(34,211,238,0.2)' }}>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginBottom: '2px' }}>Balance</p>
                <p style={{ fontSize: '15px', fontWeight: 700, color: '#22d3ee' }}>{wallet.ethBalance} ETH</p>
              </div>
            )}
          </div>
        </div>

        {/* Two-column layout */}
        <div style={{ display: 'flex', gap: '24px', padding: '0 40px 40px' }}>
          {/* Left: artist + message */}
          <div style={{ width: '360px', flexShrink: 0 }}>
            {/* Artist selector */}
            <div style={{ padding: '24px', borderRadius: '22px', background: 'linear-gradient(135deg,rgba(139,92,246,0.1),rgba(6,182,212,0.06))', border: '1px solid rgba(139,92,246,0.25)', marginBottom: '20px', position: 'relative' }}>
              <p style={{ fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: '16px' }}>Tipping</p>

              {/* Selected artist display */}
              <button
                onClick={() => setShowArtistDrop(!showArtistDrop)}
                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px', background: 'none', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'left' }}
              >
                <div style={{ width: '64px', height: '64px', borderRadius: '18px', overflow: 'hidden', flexShrink: 0, boxShadow: '0 0 20px rgba(139,92,246,0.3)' }}>
                  <img src={artist.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={artist.name} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <p style={{ fontSize: '20px', fontWeight: 700, color: '#fff' }}>{artist.name}</p>
                    {artist.verified && <span style={{ fontSize: '10px', padding: '2px 6px', borderRadius: '4px', background: 'rgba(34,211,238,0.15)', color: '#22d3ee' }}>✓</span>}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', fontFamily: 'monospace' }}>{shortAddr}</p>
                    <button
                      onClick={e => { e.stopPropagation(); navigator.clipboard?.writeText(artist.walletAddress); }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                    >
                      <Copy size={11} color="rgba(255,255,255,0.28)" />
                    </button>
                  </div>
                </div>
                <ChevronDown size={16} color="rgba(255,255,255,0.4)" />
              </button>

              {/* Artist dropdown */}
              {showArtistDrop && (
                <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 10, marginTop: '8px', borderRadius: '16px', background: 'rgba(15,16,28,0.98)', border: '1px solid rgba(255,255,255,0.12)', overflow: 'hidden', backdropFilter: 'blur(20px)', boxShadow: '0 16px 48px rgba(0,0,0,0.6)' }}>
                  {ARTISTS.map((a, i) => (
                    <button
                      key={a.id}
                      onClick={() => { setSelectedArtist(i); setShowArtistDrop(false); }}
                      style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: i === selectedArtist ? 'rgba(139,92,246,0.15)' : 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', borderBottom: i < ARTISTS.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}
                    >
                      <div style={{ width: '40px', height: '40px', borderRadius: '12px', overflow: 'hidden', flexShrink: 0 }}>
                        <img src={a.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={a.name} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff' }}>{a.name}</p>
                        <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', fontFamily: 'monospace' }}>{a.walletAddress.slice(0, 12)}...</p>
                      </div>
                      <p style={{ fontSize: '11px', color: '#22d3ee' }}>{a.tipsReceived} ETH</p>
                    </button>
                  ))}
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'rgba(0,0,0,0.25)' }}>
                  <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', marginBottom: '4px' }}>Total Tips Received</p>
                  <p style={{ fontSize: '16px', fontWeight: 700, color: '#22d3ee' }}>{artist.tipsReceived} ETH</p>
                </div>
                <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'rgba(0,0,0,0.25)' }}>
                  <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', marginBottom: '4px' }}>Monthly Plays</p>
                  <p style={{ fontSize: '16px', fontWeight: 700, color: '#a78bfa' }}>{artist.monthlyPlays}</p>
                </div>
              </div>
            </div>

            {/* Message */}
            <div style={{ padding: '20px', borderRadius: '18px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <p style={{ fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: '12px' }}>Message (Optional)</p>
              <textarea
                placeholder="Say something to the artist..."
                value={message}
                onChange={e => setMessage(e.target.value)}
                style={{ width: '100%', padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)', color: '#fff', fontSize: '13px', resize: 'none', height: '100px', outline: 'none', ...s, boxSizing: 'border-box' }}
              />
            </div>
          </div>

          {/* Right: amount + confirm */}
          <div style={{ flex: 1 }}>
            {/* Amount */}
            <div style={{ marginBottom: '24px' }}>
              <p style={{ fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: '12px' }}>Amount (ETH — Sepolia)</p>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                {amounts.map((a, i) => {
                  const on = selectedAmount === i && !customAmount;
                  return (
                    <button
                      key={a}
                      onClick={() => { setSelectedAmount(i); setCustomAmount(''); }}
                      style={{ flex: 1, padding: '14px 0', borderRadius: '14px', background: on ? 'linear-gradient(135deg,#6d28d9,#8b5cf6)' : 'rgba(255,255,255,0.06)', border: `1px solid ${on ? 'transparent' : 'rgba(255,255,255,0.09)'}`, color: on ? '#fff' : 'rgba(255,255,255,0.55)', fontSize: '14px', fontWeight: on ? 600 : 400, cursor: 'pointer', boxShadow: on ? '0 4px 16px rgba(109,40,217,0.38)' : 'none', ...s }}
                    >
                      {a}
                    </button>
                  );
                })}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 18px', borderRadius: '14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)' }}>
                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.38)' }}>Custom:</span>
                <input
                  type="number"
                  placeholder="Enter ETH amount"
                  value={customAmount}
                  onChange={e => { setCustomAmount(e.target.value); setSelectedAmount(-1); }}
                  style={{ background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '14px', flex: 1, ...s }}
                />
              </div>
            </div>

            {/* Summary */}
            <div style={{ padding: '20px', borderRadius: '20px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '16px' }}>
              {[
                { label: 'Tip Amount', value: `${amount} ETH` },
                { label: 'Est. Network Fee', value: `≈ ${fee} ETH` },
                { label: 'Recipient', value: shortAddr },
              ].map(row => (
                <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.45)' }}>{row.label}</span>
                  <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)', fontWeight: 500, fontFamily: row.label === 'Recipient' ? 'monospace' : undefined }}>{row.value}</span>
                </div>
              ))}
              <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', marginBottom: '14px' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '15px', fontWeight: 600, color: '#fff' }}>Total</span>
                <span style={{ fontSize: '16px', fontWeight: 700, color: '#22d3ee' }}>
                  {(parseFloat(amount || '0') + parseFloat(fee)).toFixed(4)} ETH
                </span>
              </div>
            </div>

            {sendError && (
              <div style={{ padding: '14px', borderRadius: '14px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', marginBottom: '14px' }}>
                <p style={{ fontSize: '13px', color: '#f87171' }}>{sendError}</p>
              </div>
            )}

            {!wallet.isConnected && (
              <div style={{ padding: '12px 16px', borderRadius: '12px', background: 'rgba(251,146,60,0.1)', border: '1px solid rgba(251,146,60,0.25)', marginBottom: '14px' }}>
                <p style={{ fontSize: '13px', color: '#fb923c' }}>Wallet not connected — clicking Confirm will prompt MetaMask to connect.</p>
              </div>
            )}

            <button
              onClick={handleSend}
              disabled={isSending}
              style={{ width: '100%', padding: '18px', borderRadius: '18px', background: isSending ? 'rgba(255,255,255,0.08)' : 'linear-gradient(135deg,#06b6d4,#8b5cf6)', boxShadow: isSending ? 'none' : '0 6px 28px rgba(6,182,212,0.32)', color: '#fff', fontSize: '16px', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', border: 'none', cursor: isSending ? 'default' : 'pointer', ...s }}
            >
              {isSending ? (
                <><Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> Waiting for MetaMask...</>
              ) : (
                <><Zap size={18} /> Confirm Transaction</>
              )}
            </button>

            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
