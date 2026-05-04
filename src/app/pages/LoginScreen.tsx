import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Zap, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import { PrismaHero } from '../components/ui/prisma-hero';

const sora: React.CSSProperties = { fontFamily: 'Sora, sans-serif' };

/* ── colour tokens that match the hero's warm sand palette ── */
const C = {
  sand:        '#E1E0CC',
  sandFaded:   'rgba(225,224,204,0.7)',
  sandSubtle:  'rgba(225,224,204,0.12)',
  border:      'rgba(225,224,204,0.22)',
  borderFocus: 'rgba(225,224,204,0.55)',
  text:        '#1a1814',
  textSub:     'rgba(30,27,20,0.55)',
  accent:      '#7c5c2e',
};

export function LoginScreen() {
  const navigate = useNavigate();
  const { connectMetaMask, isLoading } = useWallet();
  const [showPw, setShowPw] = useState(false);
  const [email, setEmail]   = useState('');
  const [pw, setPw]         = useState('');
  const [walletError, setWalletError] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<'email' | 'pw' | null>(null);

  const handleConnectWallet = async () => {
    setWalletError(null);
    try {
      await connectMetaMask();
      navigate('/home');
    } catch (err) {
      setWalletError(err instanceof Error ? err.message : 'Failed to connect wallet');
    }
  };

  const fieldStyle = (focused: boolean): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '14px 18px',
    borderRadius: '14px',
    background: focused ? 'rgba(255,253,245,0.82)' : 'rgba(255,253,245,0.55)',
    border: `1px solid ${focused ? C.borderFocus : C.border}`,
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    transition: 'all 0.2s ease',
    boxShadow: focused
      ? 'inset 0 1px 0 rgba(255,255,255,0.9), 0 0 0 3px rgba(225,224,204,0.25)'
      : 'inset 0 1px 0 rgba(255,255,255,0.6)',
  });

  return (
    <div style={{ ...sora, minHeight: '100vh', display: 'flex', background: '#0d0c0a' }}>

      {/* Left — PrismaHero full-height */}
      <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
        <PrismaHero />
      </div>

      {/* Right — light glass sign-in panel */}
      <div
        style={{
          width: '480px',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 40px',
          position: 'relative',
          /* warm frosted glass */
          background: 'rgba(240,236,220,0.72)',
          backdropFilter: 'blur(32px) saturate(180%)',
          WebkitBackdropFilter: 'blur(32px) saturate(180%)',
          borderLeft: `1px solid ${C.border}`,
          boxShadow: '-24px 0 80px rgba(0,0,0,0.35)',
        }}
      >
        {/* inner glow top */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
          background: 'rgba(255,255,255,0.85)', pointerEvents: 'none',
        }} />

        <div style={{ width: '100%', maxWidth: '380px' }}>

          {/* App badge */}
          <div style={{ marginBottom: '32px' }}>
            <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.2em', color: C.accent, textTransform: 'uppercase', marginBottom: '4px' }}>
              Velai
            </p>
            <h2 style={{ fontSize: '28px', fontWeight: 700, color: C.text, marginBottom: '6px', letterSpacing: '-0.5px', lineHeight: 1.2 }}>
              Welcome back
            </h2>
            <p style={{ fontSize: '14px', color: C.textSub }}>
              Sign in to your account to continue
            </p>
          </div>

          {/* Email */}
          <div style={{ marginBottom: '14px' }}>
            <label style={{ fontSize: '11px', color: C.textSub, fontWeight: 700, display: 'block', marginBottom: '7px', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
              Email Address
            </label>
            <div style={fieldStyle(focusedField === 'email')}>
              <Mail size={16} color={C.textSub} />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                style={{ background: 'transparent', border: 'none', outline: 'none', color: C.text, fontSize: '14px', flex: 1, ...sora }}
              />
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: '10px' }}>
            <label style={{ fontSize: '11px', color: C.textSub, fontWeight: 700, display: 'block', marginBottom: '7px', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
              Password
            </label>
            <div style={fieldStyle(focusedField === 'pw')}>
              <Lock size={16} color={C.textSub} />
              <input
                type={showPw ? 'text' : 'password'}
                placeholder="Your password"
                value={pw}
                onChange={e => setPw(e.target.value)}
                onFocus={() => setFocusedField('pw')}
                onBlur={() => setFocusedField(null)}
                style={{ background: 'transparent', border: 'none', outline: 'none', color: C.text, fontSize: '14px', flex: 1, ...sora }}
              />
              <button onClick={() => setShowPw(v => !v)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, lineHeight: 0 }}>
                {showPw
                  ? <EyeOff size={16} color={C.textSub} />
                  : <Eye size={16} color={C.textSub} />}
              </button>
            </div>
          </div>

          <div style={{ textAlign: 'right', marginBottom: '24px' }}>
            <span style={{ fontSize: '13px', color: C.accent, cursor: 'pointer', fontWeight: 600 }}>
              Forgot password?
            </span>
          </div>

          {/* Sign In CTA */}
          <button
            onClick={() => navigate('/home')}
            style={{
              width: '100%', padding: '16px', borderRadius: '14px',
              background: C.text,
              color: C.sand,
              fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer',
              marginBottom: '16px',
              boxShadow: '0 6px 24px rgba(26,24,20,0.3)',
              transition: 'opacity 0.2s',
              ...sora,
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.88')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            Sign In
          </button>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ flex: 1, height: '1px', background: C.border }} />
            <span style={{ fontSize: '12px', color: C.textSub }}>or continue with</span>
            <div style={{ flex: 1, height: '1px', background: C.border }} />
          </div>

          {/* Google */}
          <button
            style={{
              width: '100%', padding: '14px', borderRadius: '14px',
              background: 'rgba(255,253,245,0.65)',
              border: `1px solid ${C.border}`,
              backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
              color: C.text, fontSize: '14px', fontWeight: 500,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
              cursor: 'pointer', marginBottom: '10px',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8)',
              ...sora,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Continue with Google
          </button>

          {/* Crypto Wallet */}
          <button
            onClick={handleConnectWallet}
            disabled={isLoading}
            style={{
              width: '100%', padding: '14px', borderRadius: '14px',
              background: isLoading ? 'rgba(124,92,46,0.06)' : 'rgba(124,92,46,0.1)',
              border: `1px solid rgba(124,92,46,0.35)`,
              backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
              color: C.accent, fontSize: '14px', fontWeight: 600,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              opacity: isLoading ? 0.6 : 1,
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.6)',
              ...sora,
            }}
          >
            <Zap size={16} />
            {isLoading ? 'Connecting...' : 'Connect Crypto Wallet'}
          </button>

          {walletError && (
            <div style={{ marginTop: '14px', padding: '12px 16px', borderRadius: '12px', background: 'rgba(220,60,60,0.08)', border: '1px solid rgba(220,60,60,0.25)' }}>
              <p style={{ fontSize: '12px', color: '#b91c1c' }}>{walletError}</p>
            </div>
          )}

          <p style={{ textAlign: 'center', fontSize: '13px', color: C.textSub, marginTop: '28px' }}>
            Don't have an account?{' '}
            <span style={{ color: C.accent, cursor: 'pointer', fontWeight: 600 }}>Sign Up</span>
          </p>
        </div>
      </div>
    </div>
  );
}
