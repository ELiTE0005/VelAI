import { useNavigate } from 'react-router';
import { Wallet, ArrowUpRight, ArrowDownLeft, Copy, ExternalLink, Plus, Zap, TrendingUp } from 'lucide-react';
import { PageLayout } from '../components/PageLayout';

const assets = [
  { symbol: 'ETH', name: 'Ethereum', icon: '⟠', balance: '0.45', usd: '$1,215.00', change: '+2.4%', up: true, color: '#627EEA' },
  { symbol: 'ICP', name: 'Internet Computer', icon: '∞', balance: '120.5', usd: '$843.50', change: '+5.1%', up: true, color: '#29ABE2' },
  { symbol: 'USDT', name: 'Tether USD', icon: '₮', balance: '250.00', usd: '$250.00', change: '0.0%', up: true, color: '#26A17B' },
];

const transactions = [
  { id: 1, type: 'sent', label: 'Tip to NOVA', amount: '0.05 ETH', time: '2 hrs ago', img: 'https://images.unsplash.com/photo-1762289581607-fc292299dc87?w=60&q=80' },
  { id: 2, type: 'sent', label: 'Tip to ZARA', amount: '0.02 ETH', time: 'Yesterday', img: 'https://images.unsplash.com/photo-1742163512400-7af30b2d17cc?w=60&q=80' },
  { id: 3, type: 'received', label: 'Staking Reward', amount: '+50 ICP', time: '3 days ago', img: null },
  { id: 4, type: 'sent', label: 'Tip to KRYPT', amount: '5.00 USDT', time: '5 days ago', img: 'https://images.unsplash.com/photo-1634833740183-3193a06cac2b?w=60&q=80' },
  { id: 5, type: 'received', label: 'ETH Reward', amount: '+0.01 ETH', time: '1 week ago', img: null },
  { id: 6, type: 'sent', label: 'Tip to LYRA', amount: '0.03 ETH', time: '2 weeks ago', img: 'https://images.unsplash.com/photo-1571974599782-87624638275c?w=60&q=80' },
];

const s = { fontFamily: 'Sora,sans-serif' };

export function WalletScreen() {
  const navigate = useNavigate();

  return (
    <PageLayout>
      <div style={{ ...s, minHeight: '100%', padding: '36px 40px 48px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
          <div>
            <h1 style={{ fontSize: '26px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>Wallet</h1>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>Manage your crypto assets and tips</p>
          </div>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: 500, cursor: 'pointer', ...s }}>
            <Plus size={15} />
            Add Token
          </button>
        </div>

        <div style={{ display: 'flex', gap: '24px' }}>
          {/* Left column — balance + assets */}
          <div style={{ width: '420px', flexShrink: 0 }}>
            {/* Balance card */}
            <div style={{ borderRadius: '24px', padding: '28px', marginBottom: '16px', position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg,#1a0a3e 0%,#0f1a40 50%,#091e42 100%)', border: '1px solid rgba(139,92,246,0.22)', boxShadow: '0 8px 40px rgba(0,0,0,0.5)' }}>
              <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '180px', height: '180px', borderRadius: '50%', background: 'rgba(124,58,237,0.25)', filter: 'blur(35px)', pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', bottom: '-40px', left: '-40px', width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(6,182,212,0.16)', filter: 'blur(30px)', pointerEvents: 'none' }} />

              <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <Wallet size={14} color="rgba(255,255,255,0.45)" />
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)' }}>Total Balance</span>
                </div>
                <p style={{ fontSize: '42px', fontWeight: 700, color: '#fff', marginBottom: '4px', letterSpacing: '-1px' }}>$2,308.50</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                  <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.38)' }}>≈ 0.854 ETH</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: '#22d3ee', fontWeight: 600 }}>
                    <TrendingUp size={12} />
                    +3.2% today
                  </span>
                </div>

                {/* Address */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 14px', borderRadius: '14px', background: 'rgba(0,0,0,0.35)', marginBottom: '20px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px rgba(34,197,94,0.6)', flexShrink: 0 }} />
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', fontFamily: 'monospace', flex: 1 }}>0x742d35Cc6634C0532...3D5f</span>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}><Copy size={13} color="rgba(255,255,255,0.35)" /></button>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}><ExternalLink size={13} color="rgba(255,255,255,0.35)" /></button>
                </div>

                {/* Quick actions */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                  {[
                    { icon: ArrowUpRight, label: 'Send', color: '#a78bfa', bg: 'rgba(139,92,246,0.14)', border: 'rgba(139,92,246,0.28)' },
                    { icon: ArrowDownLeft, label: 'Receive', color: '#22d3ee', bg: 'rgba(34,211,238,0.1)', border: 'rgba(34,211,238,0.25)' },
                    { icon: Zap, label: 'Tip Artist', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)', action: () => navigate('/tip') },
                  ].map(({ icon: Icon, label, color, bg, border, action }) => (
                    <button key={label} onClick={action} style={{ padding: '14px 8px', borderRadius: '14px', background: bg, border: `1px solid ${border}`, color, fontSize: '12px', fontWeight: 600, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '7px', cursor: 'pointer', ...s }}>
                      <Icon size={18} />
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Assets */}
            <div style={{ padding: '20px', borderRadius: '20px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <p style={{ fontSize: '14px', fontWeight: 700, color: '#fff', marginBottom: '14px' }}>Assets</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {assets.map(asset => (
                  <div key={asset.symbol} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px', borderRadius: '14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0 }}>
                      {asset.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '2px' }}>{asset.symbol}</p>
                      <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.38)' }}>{asset.name}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '2px' }}>{asset.balance}</p>
                      <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.38)' }}>{asset.usd}</p>
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: asset.up ? '#22d3ee' : '#f87171', flexShrink: 0, minWidth: '44px', textAlign: 'right' }}>
                      {asset.change}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column — transaction history */}
          <div style={{ flex: 1 }}>
            <div style={{ padding: '24px', borderRadius: '20px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                <p style={{ fontSize: '16px', fontWeight: 700, color: '#fff' }}>Transaction History</p>
                <span style={{ fontSize: '12px', color: '#a78bfa', cursor: 'pointer' }}>View all</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {transactions.map(tx => (
                  <div key={tx.id} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 16px', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '50%', flexShrink: 0, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: tx.img ? 'transparent' : (tx.type === 'sent' ? 'rgba(139,92,246,0.18)' : 'rgba(34,211,238,0.15)') }}>
                      {tx.img
                        ? <img src={tx.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
                        : tx.type === 'sent'
                          ? <ArrowUpRight size={18} color="#a78bfa" />
                          : <ArrowDownLeft size={18} color="#22d3ee" />
                      }
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '14px', fontWeight: 500, color: '#fff', marginBottom: '2px' }}>{tx.label}</p>
                      <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>{tx.time}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '14px', fontWeight: 600, color: tx.type === 'sent' ? '#f87171' : '#22d3ee', marginBottom: '2px' }}>
                        {tx.type === 'sent' ? '-' : ''}{tx.amount}
                      </p>
                      <span style={{ fontSize: '10px', color: '#22c55e' }}>✓ confirmed</span>
                    </div>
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
