import { useNavigate, useLocation } from 'react-router';
import { Home, Sparkles, Wallet, User, BarChart3, LayoutDashboard, Brain, Disc3, Music2, Zap } from 'lucide-react';

const s = { fontFamily: 'Sora,sans-serif' };

const mainNav = [
  { icon: Home, label: 'Home', path: '/home' },
  { icon: Sparkles, label: 'AI Mix', path: '/ai' },
  { icon: Brain, label: 'Discover', path: '/recommendations' },
  { icon: Disc3, label: 'Now Playing', path: '/player' },
];

const creatorNav = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: BarChart3, label: 'Analytics', path: '/analytics' },
];

const accountNav = [
  { icon: Wallet, label: 'Wallet', path: '/wallet' },
  { icon: User, label: 'Profile', path: '/profile' },
];

function NavItem({ icon: Icon, label, path, active, onClick }: {
  icon: React.ElementType; label: string; path: string; active: boolean; onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        ...s,
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '10px 16px',
        borderRadius: '12px',
        background: active ? 'rgba(139,92,246,0.15)' : 'transparent',
        border: `1px solid ${active ? 'rgba(139,92,246,0.3)' : 'transparent'}`,
        color: active ? '#a78bfa' : 'rgba(255,255,255,0.55)',
        fontSize: '14px',
        fontWeight: active ? 600 : 400,
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'background 0.15s, color 0.15s',
      }}
    >
      <Icon size={18} strokeWidth={active ? 2.2 : 1.7} />
      <span style={{ flex: 1 }}>{label}</span>
      {active && <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'linear-gradient(135deg,#8b5cf6,#22d3ee)', flexShrink: 0 }} />}
    </button>
  );
}

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div style={{
      width: '240px',
      flexShrink: 0,
      height: '100%',
      background: 'rgba(0,0,0,0.35)',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 12px',
      overflowY: 'auto',
      scrollbarWidth: 'none',
    }}>
      {/* Logo */}
      <div
        onClick={() => navigate('/home')}
        style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0 8px', marginBottom: '28px', cursor: 'pointer' }}
      >
        <div style={{ width: '36px', height: '36px', borderRadius: '11px', background: 'linear-gradient(135deg,#7c3aed,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(124,58,237,0.4)', flexShrink: 0 }}>
          <Music2 size={18} color="#fff" />
        </div>
        <span style={{ fontSize: '17px', fontWeight: 700, color: '#fff', ...s }}>SoundChain</span>
      </div>

      {/* DISCOVER */}
      <div style={{ marginBottom: '6px' }}>
        <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.25)', fontWeight: 600, letterSpacing: '1.2px', padding: '0 16px', marginBottom: '4px', ...s }}>DISCOVER</p>
        {mainNav.map(item => (
          <NavItem key={item.path} {...item} active={location.pathname === item.path} onClick={() => navigate(item.path)} />
        ))}
      </div>

      <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '10px 4px' }} />

      {/* CREATOR */}
      <div style={{ marginBottom: '6px' }}>
        <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.25)', fontWeight: 600, letterSpacing: '1.2px', padding: '0 16px', marginBottom: '4px', ...s }}>CREATOR</p>
        {creatorNav.map(item => (
          <NavItem key={item.path} {...item} active={location.pathname === item.path} onClick={() => navigate(item.path)} />
        ))}
      </div>

      <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '10px 4px' }} />

      {/* ACCOUNT */}
      <div style={{ marginBottom: '6px' }}>
        <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.25)', fontWeight: 600, letterSpacing: '1.2px', padding: '0 16px', marginBottom: '4px', ...s }}>ACCOUNT</p>
        {accountNav.map(item => (
          <NavItem key={item.path} {...item} active={location.pathname === item.path} onClick={() => navigate(item.path)} />
        ))}
      </div>

      <div style={{ flex: 1 }} />

      {/* MetaMask CTA */}
      <button
        onClick={() => navigate('/crypto')}
        style={{
          ...s,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '12px 14px',
          borderRadius: '14px',
          background: 'linear-gradient(135deg,rgba(34,211,238,0.08),rgba(139,92,246,0.06))',
          border: '1px solid rgba(34,211,238,0.18)',
          cursor: 'pointer',
        }}
      >
        <Zap size={15} color="#22d3ee" />
        <div style={{ flex: 1, textAlign: 'left' }}>
          <p style={{ fontSize: '12px', fontWeight: 600, color: '#22d3ee' }}>MetaMask</p>
          <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)' }}>Crypto Wallet</p>
        </div>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 6px #22c55e', flexShrink: 0 }} />
      </button>
    </div>
  );
}
