import React from 'react';

export function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: '100%', background: '#07080e' }}>
      {children}
    </div>
  );
}
