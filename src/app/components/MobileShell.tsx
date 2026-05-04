import React from 'react';

export function MobileShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: '#020307' }}
    >
      {/* Ambient glows */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '15%',
          left: '20%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '15%',
          right: '20%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Phone frame */}
      <div
        className="relative flex flex-col overflow-hidden"
        style={{
          width: '390px',
          height: '844px',
          borderRadius: '44px',
          background: '#07080e',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow:
            '0 0 0 8px #0c0d17, 0 0 0 9px rgba(255,255,255,0.04), 0 40px 100px rgba(0,0,0,0.9), 0 0 80px rgba(124,58,237,0.08)',
        }}
      >
        {/* Status bar */}
        <div
          className="shrink-0 flex items-center justify-between relative"
          style={{ height: '48px', padding: '12px 28px 0' }}
        >
          <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.75)', fontFamily: 'Sora,sans-serif', fontWeight: 500 }}>
            9:41
          </span>
          {/* Dynamic island */}
          <div
            className="absolute left-1/2 top-3"
            style={{
              transform: 'translateX(-50%)',
              width: '100px',
              height: '28px',
              background: '#000',
              borderRadius: '20px',
              zIndex: 60,
            }}
          />
          {/* Battery / signal */}
          <div className="flex items-center gap-1.5">
            <div className="flex gap-px items-end">
              {[3, 5, 7, 9].map((h, i) => (
                <div
                  key={i}
                  style={{ width: '3px', height: `${h}px`, background: 'rgba(255,255,255,0.75)', borderRadius: '1px' }}
                />
              ))}
            </div>
            <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
              <path d="M7.5 9a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" fill="rgba(255,255,255,0.75)" />
              <path d="M5 7A3.5 3.5 0 0 1 7.5 6a3.5 3.5 0 0 1 2.5 1" stroke="rgba(255,255,255,0.75)" strokeWidth="1.3" fill="none" strokeLinecap="round" />
              <path d="M2 4.5A7.5 7.5 0 0 1 7.5 2a7.5 7.5 0 0 1 5.5 2.5" stroke="rgba(255,255,255,0.45)" strokeWidth="1.3" fill="none" strokeLinecap="round" />
            </svg>
            <div className="flex items-center gap-px">
              <div style={{ width: '22px', height: '12px', border: '1px solid rgba(255,255,255,0.6)', borderRadius: '3px', padding: '2px' }}>
                <div style={{ width: '65%', height: '100%', background: 'rgba(255,255,255,0.75)', borderRadius: '1px' }} />
              </div>
              <div style={{ width: '2px', height: '6px', background: 'rgba(255,255,255,0.5)', borderRadius: '0 1px 1px 0' }} />
            </div>
          </div>
        </div>

        {/* Content area */}
        <div className="flex-1 overflow-hidden relative" style={{ zIndex: 10 }}>
          {children}
        </div>
      </div>
    </div>
  );
}
