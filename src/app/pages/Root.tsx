import { Outlet, useLocation } from 'react-router';
import { Sidebar } from '../components/Sidebar';
import { BottomPlayer } from '../components/BottomPlayer';
import { PlayerProvider } from '../context/PlayerContext';

export function Root() {
  const location = useLocation();
  const isLogin = location.pathname === '/';

  if (isLogin) {
    return (
      <PlayerProvider>
        <Outlet />
      </PlayerProvider>
    );
  }

  return (
    <PlayerProvider>
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: '#07080e', overflow: 'hidden' }}>
        <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
          <Sidebar />
          <main style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none' }}>
            <Outlet />
          </main>
        </div>
        <BottomPlayer />
      </div>
    </PlayerProvider>
  );
}
