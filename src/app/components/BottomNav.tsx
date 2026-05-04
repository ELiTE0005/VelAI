import { Home, Sparkles, Disc3, Wallet, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router';

const navItems = [
  { icon: Home, label: 'Home', path: '/home' },
  { icon: Sparkles, label: 'AI Mix', path: '/ai' },
  { icon: Disc3, label: 'Player', path: '/player' },
  { icon: Wallet, label: 'Wallet', path: '/wallet' },
  { icon: User, label: 'Profile', path: '/profile' },
];

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div
      className="shrink-0 flex items-start justify-around"
      style={{
        height: '72px',
        paddingTop: '10px',
        paddingLeft: '8px',
        paddingRight: '8px',
        background: 'linear-gradient(to top, #07080e 70%, rgba(7,8,14,0.95))',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {navItems.map(({ icon: Icon, label, path }) => {
        const active = location.pathname === path;
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            className="flex flex-col items-center gap-1 relative"
            style={{ minWidth: '52px', paddingBottom: '4px' }}
          >
            {active && (
              <div
                className="absolute"
                style={{
                  top: '-10px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '32px',
                  height: '2px',
                  borderRadius: '999px',
                  background: 'linear-gradient(to right, #8b5cf6, #22d3ee)',
                }}
              />
            )}
            <div
              className="flex items-center justify-center"
              style={{
                width: '38px',
                height: '30px',
                borderRadius: '12px',
                background: active ? 'rgba(139,92,246,0.18)' : 'transparent',
                transition: 'background 0.2s',
              }}
            >
              <Icon
                size={19}
                strokeWidth={active ? 2.2 : 1.6}
                style={{ color: active ? '#a78bfa' : 'rgba(255,255,255,0.38)' }}
              />
            </div>
            <span
              style={{
                fontSize: '10px',
                color: active ? '#a78bfa' : 'rgba(255,255,255,0.35)',
                fontFamily: 'Sora,sans-serif',
                fontWeight: active ? 600 : 400,
                transition: 'color 0.2s',
              }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
