import { useState } from 'react';
import { PageLayout } from '../components/PageLayout';
import { Wallet, Copy, Send, CheckCircle2, Clock, XCircle, ExternalLink, ChevronRight, AlertCircle, Zap } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import { sendTip } from '../../utils/walletUtils';

const s = { fontFamily: 'Sora,sans-serif' };

const transactions = [
  { id: 1, type: 'tip', to: 'NOVA', amount: '0.05', currency: 'ETH', status: 'success', time: '2m ago', hash: '0x7a8f...3d2c' },
  { id: 2, type: 'tip', to: 'ZARA', amount: '0.02', currency: 'MATIC', status: 'success', time: '1h ago', hash: '0x9bc4...7e1a' },
  { id: 3, type: 'tip', to: 'KRYPT', amount: '0.08', currency: 'ETH', status: 'pending', time: '3h ago', hash: '0x3f1d...9a4b' },
  { id: 4, type: 'deposit', to: 'Your Wallet', amount: '1.00', currency: 'ETH', status: 'success', time: '1d ago', hash: '0xc5e2...6b8f' },
  { id: 5, type: 'tip', to: 'VELA', amount: '0.03', currency: 'MATIC', status: 'failed', time: '2d ago', hash: '0x2a9c...4d7e' },
];

const ARTIST_WALLETS: { [key: string]: string } = {
  'NOVA': '0x0000000000000000000000000000000000000001',
  'ZARA': '0x0000000000000000000000000000000000000002',
  'KRYPT': '0x0000000000000000000000000000000000000003',
  'VELA': '0x0000000000000000000000000000000000000004',
};

export function CryptoWalletScreen() {
  const { wallet, connectMetaMask, disconnectMetaMask, isLoading, error } = useWallet();
  const [selectedTx, setSelectedTx] = useState<typeof transactions[0] | null>(null);
  const [tipAmount, setTipAmount] = useState('');
  const [isSendingTip, setIsSendingTip] = useState(false);
  const [tipError, setTipError] = useState<string | null>(null);
  const [tipSuccess, setTipSuccess] = useState<string | null>(null);

  const formatAddress = (addr: string | null) => {
    if (!addr) return '';
    return addr.slice(0, 6) + '...' + addr.slice(-4);
  };

  const handleConnectWallet = async () => {
    try { await connectMetaMask(); } catch (err) { console.error('Failed to connect:', err); }
  };

  const handleSendTip = async () => {
    if (!tipAmount || parseFloat(tipAmount) <= 0) { setTipError('Please enter a valid tip amount'); return; }
    if (!wallet.address) { setTipError('Wallet not connected'); return; }
    setIsSendingTip(true);
    setTipError(null);
    setTipSuccess(null);
    try {
      const txHash = await sendTip(ARTIST_WALLETS['NOVA'], tipAmount);
      setTipSuccess(`Tip sent! TX: ${txHash.slice(0, 10)}...`);
      setTipAmount('');
      setTimeout(() => setTipSuccess(null), 5000);
    } catch (err) {
      setTipError(err instanceof Error ? err.message : 'Failed to send tip');
    } finally {
      setIsSendingTip(false);
    }
  };

  const copyAddress = () => { if (wallet.address) navigator.clipboard.writeText(wallet.address); };

  return (
    <PageLayout>
      <div style={{ ...s, minHeight: '100%', padding: '36px 40px 48px' }}>
        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '13px', background: 'linear-gradient(135deg,rgba(139,92,246,0.3),rgba(34,211,238,0.2))', border: '1px solid rgba(139,92,246,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Wallet size={20} color="#a78bfa" />
            </div>
            <h1 style={{ fontSize: '26px', fontWeight: 700, color: '#fff' }}>Crypto Wallet</h1>
          </div>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', paddingLeft: '52px' }}>Connect your wallet to tip artists directly on-chain</p>
        </div>

        {!wallet.isConnected ? (
          /* Not connected — centered */
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '500px' }}>
            <div style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
              <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg,rgba(139,92,246,0.15),rgba(34,211,238,0.1))', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', border: '1px solid rgba(139,92,246,0.2)', boxShadow: '0 0 40px rgba(139,92,246,0.15)' }}>
                <Wallet size={44} color="#a78bfa" />
              </div>
              <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#fff', marginBottom: '10px' }}>Connect Your Wallet</h2>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)', marginBottom: '36px', lineHeight: 1.7 }}>
                Connect your crypto wallet to tip artists and manage your funds on the blockchain.
              </p>

              {error && (
                <div style={{ marginBottom: '20px', padding: '14px 16px', borderRadius: '14px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', display: 'flex', gap: '10px', textAlign: 'left' }}>
                  <AlertCircle size={16} color="#ef4444" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <p style={{ fontSize: '13px', color: '#fca5a5' }}>{error}</p>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
                <button
                  onClick={handleConnectWallet}
                  disabled={isLoading}
                  style={{ width: '100%', padding: '17px', borderRadius: '16px', background: isLoading ? 'rgba(139,92,246,0.5)' : 'linear-gradient(135deg,#8b5cf6,#7c3aed)', border: 'none', cursor: isLoading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', boxShadow: '0 0 24px rgba(139,92,246,0.4)', opacity: isLoading ? 0.6 : 1, ...s }}
                >
                  <div style={{ width: '26px', height: '26px', borderRadius: '7px', background: 'rgba(255,255,255,0.15)' }} />
                  <span style={{ fontSize: '15px', fontWeight: 700, color: '#fff' }}>{isLoading ? 'Connecting...' : 'Connect MetaMask'}</span>
                </button>
                <button disabled style={{ width: '100%', padding: '17px', borderRadius: '16px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)', cursor: 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', opacity: 0.45, ...s }}>
                  <div style={{ width: '26px', height: '26px', borderRadius: '7px', background: 'rgba(34,211,238,0.2)' }} />
                  <span style={{ fontSize: '15px', fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>WalletConnect (Soon)</span>
                </button>
              </div>

              <div style={{ padding: '16px 20px', borderRadius: '14px', background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.15)' }}>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.7 }}>
                  <span style={{ color: '#a78bfa', fontWeight: 600 }}>Secure & Decentralized</span><br />
                  Your wallet keys never leave your device. We don't have access to your funds.
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Connected — two-column layout */
          <div style={{ display: 'flex', gap: '24px' }}>
            {/* Left: status + tip form */}
            <div style={{ width: '400px', flexShrink: 0 }}>
              {/* Wallet status */}
              <div style={{ padding: '24px', borderRadius: '22px', background: 'linear-gradient(135deg,rgba(139,92,246,0.12),rgba(34,211,238,0.08))', border: '1px solid rgba(139,92,246,0.22)', marginBottom: '16px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, right: 0, width: '180px', height: '180px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,211,238,0.1) 0%, transparent 70%)', filter: 'blur(30px)', pointerEvents: 'none' }} />
                <div style={{ position: 'relative' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22d3ee', boxShadow: '0 0 8px #22d3ee' }} />
                      <span style={{ fontSize: '12px', color: '#22d3ee', fontWeight: 600 }}>Connected</span>
                    </div>
                    <button onClick={disconnectMetaMask} style={{ padding: '7px 14px', borderRadius: '9px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', cursor: 'pointer', ...s }}>
                      Disconnect
                    </button>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                    <span style={{ fontSize: '15px', fontFamily: 'monospace', color: 'rgba(255,255,255,0.75)' }}>{formatAddress(wallet.address)}</span>
                    <button onClick={copyAddress} style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(255,255,255,0.08)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                      <Copy size={13} color="rgba(255,255,255,0.5)" />
                    </button>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div style={{ padding: '14px', borderRadius: '14px', background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.07)' }}>
                      <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '6px' }}>ETH Balance</p>
                      <p style={{ fontSize: '20px', fontWeight: 700, color: '#fff' }}>{wallet.ethBalance}</p>
                    </div>
                    <div style={{ padding: '14px', borderRadius: '14px', background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.07)' }}>
                      <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '6px' }}>Network</p>
                      <p style={{ fontSize: '20px', fontWeight: 700, color: '#fff' }}>{wallet.chainId || 'N/A'}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tip sending */}
              <div style={{ padding: '22px', borderRadius: '20px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
                  <Zap size={15} color="#22d3ee" />
                  <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#fff' }}>Send Tip to Artist</h3>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px', borderRadius: '14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', marginBottom: '18px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', overflow: 'hidden', border: '2px solid #8b5cf6' }}>
                    <img src="https://images.unsplash.com/photo-1742163512400-7af30b2d17cc?w=200&q=80" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="NOVA" />
                  </div>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '2px' }}>NOVA</p>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>AI Music Artist</p>
                  </div>
                </div>

                <label style={{ fontSize: '11px', color: 'rgba(255,255,255,0.45)', marginBottom: '8px', display: 'block', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Tip Amount</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '14px 16px', borderRadius: '12px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '10px' }}>
                  <input type="number" placeholder="0.00" value={tipAmount} onChange={e => setTipAmount(e.target.value)} step="0.001" min="0" style={{ ...s, flex: 1, fontSize: '16px', color: '#fff', background: 'none', border: 'none', outline: 'none' }} />
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>ETH</span>
                </div>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                  {['0.01', '0.05', '0.1'].map(amt => (
                    <button key={amt} onClick={() => setTipAmount(amt)} style={{ flex: 1, padding: '8px', borderRadius: '10px', background: tipAmount === amt ? 'rgba(139,92,246,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${tipAmount === amt ? 'rgba(139,92,246,0.4)' : 'rgba(255,255,255,0.08)'}`, fontSize: '12px', fontWeight: 600, color: tipAmount === amt ? '#a78bfa' : 'rgba(255,255,255,0.5)', cursor: 'pointer', ...s }}>
                      {amt} ETH
                    </button>
                  ))}
                </div>

                {tipError && (
                  <div style={{ marginBottom: '12px', padding: '12px', borderRadius: '12px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', display: 'flex', gap: '8px' }}>
                    <AlertCircle size={15} color="#ef4444" style={{ flexShrink: 0 }} />
                    <p style={{ fontSize: '12px', color: '#fca5a5' }}>{tipError}</p>
                  </div>
                )}
                {tipSuccess && (
                  <div style={{ marginBottom: '12px', padding: '12px', borderRadius: '12px', background: 'rgba(34,211,238,0.1)', border: '1px solid rgba(34,211,238,0.3)', display: 'flex', gap: '8px' }}>
                    <CheckCircle2 size={15} color="#22d3ee" style={{ flexShrink: 0 }} />
                    <p style={{ fontSize: '12px', color: '#67e8f9' }}>{tipSuccess}</p>
                  </div>
                )}

                <button
                  onClick={handleSendTip}
                  disabled={isSendingTip}
                  style={{ width: '100%', padding: '16px', borderRadius: '14px', background: isSendingTip ? 'rgba(139,92,246,0.5)' : 'linear-gradient(135deg,#8b5cf6,#22d3ee)', border: 'none', fontSize: '14px', fontWeight: 700, color: '#fff', cursor: isSendingTip ? 'not-allowed' : 'pointer', boxShadow: '0 0 24px rgba(139,92,246,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: isSendingTip ? 0.6 : 1, ...s }}
                >
                  <Send size={15} />
                  {isSendingTip ? 'Sending...' : 'Send Tip'}
                </button>
              </div>
            </div>

            {/* Right: transaction history */}
            <div style={{ flex: 1 }}>
              <div style={{ padding: '24px', borderRadius: '20px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff' }}>Transaction History</h3>
                  <span style={{ fontSize: '12px', color: '#a78bfa', cursor: 'pointer' }}>View on Explorer</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {transactions.map(tx => (
                    <button
                      key={tx.id}
                      onClick={() => setSelectedTx(tx)}
                      style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', cursor: 'pointer', textAlign: 'left' }}
                    >
                      <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: tx.status === 'success' ? 'rgba(34,211,238,0.12)' : tx.status === 'pending' ? 'rgba(251,191,36,0.12)' : 'rgba(239,68,68,0.12)', border: `1px solid ${tx.status === 'success' ? 'rgba(34,211,238,0.3)' : tx.status === 'pending' ? 'rgba(251,191,36,0.3)' : 'rgba(239,68,68,0.3)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        {tx.status === 'success' && <CheckCircle2 size={18} color="#22d3ee" />}
                        {tx.status === 'pending' && <Clock size={18} color="#fbbf24" />}
                        {tx.status === 'failed' && <XCircle size={18} color="#ef4444" />}
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '3px' }}>
                          {tx.type === 'tip' ? `Tip to ${tx.to}` : 'Deposit'}
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', fontFamily: 'monospace' }}>{tx.hash}</p>
                          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.2)' }}>·</span>
                          <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>{tx.time}</p>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '14px', fontWeight: 600, color: tx.type === 'deposit' ? '#22d3ee' : '#fff', marginBottom: '3px' }}>
                          {tx.type === 'deposit' ? '+' : '-'}{tx.amount} {tx.currency}
                        </p>
                        <p style={{ fontSize: '11px', color: tx.status === 'success' ? 'rgba(34,211,238,0.7)' : tx.status === 'pending' ? 'rgba(251,191,36,0.7)' : 'rgba(239,68,68,0.7)', textTransform: 'capitalize' }}>
                          {tx.status}
                        </p>
                      </div>
                      <ChevronRight size={15} color="rgba(255,255,255,0.2)" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Transaction receipt modal */}
        {selectedTx && (
          <div onClick={() => setSelectedTx(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '20px' }}>
            <div onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: '380px', padding: '28px', borderRadius: '24px', background: '#0a0b12', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 24px 72px rgba(0,0,0,0.6)' }}>
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <div style={{ width: '68px', height: '68px', borderRadius: '50%', background: selectedTx.status === 'success' ? 'rgba(34,211,238,0.15)' : selectedTx.status === 'pending' ? 'rgba(251,191,36,0.15)' : 'rgba(239,68,68,0.15)', border: `2px solid ${selectedTx.status === 'success' ? 'rgba(34,211,238,0.4)' : selectedTx.status === 'pending' ? 'rgba(251,191,36,0.4)' : 'rgba(239,68,68,0.4)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  {selectedTx.status === 'success' && <CheckCircle2 size={32} color="#22d3ee" />}
                  {selectedTx.status === 'pending' && <Clock size={32} color="#fbbf24" />}
                  {selectedTx.status === 'failed' && <XCircle size={32} color="#ef4444" />}
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '4px', textTransform: 'capitalize' }}>{selectedTx.status}</h3>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>Transaction Receipt</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
                <div>
                  <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '5px' }}>Amount</p>
                  <p style={{ fontSize: '22px', fontWeight: 700, color: '#fff' }}>{selectedTx.amount} {selectedTx.currency}</p>
                </div>
                <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)' }} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  <div>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '4px' }}>To</p>
                    <p style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>{selectedTx.to}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '4px' }}>Time</p>
                    <p style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>{selectedTx.time}</p>
                  </div>
                </div>
                <div>
                  <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '4px' }}>Transaction Hash</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <p style={{ fontSize: '12px', fontFamily: 'monospace', color: 'rgba(255,255,255,0.6)' }}>{selectedTx.hash}</p>
                    <button style={{ width: '24px', height: '24px', borderRadius: '6px', background: 'rgba(255,255,255,0.06)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                      <Copy size={11} color="rgba(255,255,255,0.4)" />
                    </button>
                  </div>
                </div>
              </div>
              <button style={{ width: '100%', padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.7)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px', marginBottom: '8px', ...s }}>
                <ExternalLink size={13} />
                View on Explorer
              </button>
              <button onClick={() => setSelectedTx(null)} style={{ width: '100%', padding: '12px', borderRadius: '12px', background: 'none', border: 'none', fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.4)', cursor: 'pointer', ...s }}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
}
