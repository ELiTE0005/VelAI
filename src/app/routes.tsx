import { createBrowserRouter } from 'react-router';
import { Root } from './pages/Root';
import { LoginScreen } from './pages/LoginScreen';
import { HomeScreen } from './pages/HomeScreen';
import { AIScreen } from './pages/AIScreen';
import { PlayerScreen } from './pages/PlayerScreen';
import { ArtistScreen } from './pages/ArtistScreen';
import { TipScreen } from './pages/TipScreen';
import { WalletScreen } from './pages/WalletScreen';
import { ProfileScreen } from './pages/ProfileScreen';
import { ArtistDashboard } from './pages/ArtistDashboard';
import { RecommendationsScreen } from './pages/RecommendationsScreen';
import { CryptoWalletScreen } from './pages/CryptoWalletScreen';
import { AnalyticsDashboard } from './pages/AnalyticsDashboard';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: LoginScreen },
      { path: 'home', Component: HomeScreen },
      { path: 'ai', Component: AIScreen },
      { path: 'player', Component: PlayerScreen },
      { path: 'artist', Component: ArtistScreen },
      { path: 'tip', Component: TipScreen },
      { path: 'wallet', Component: WalletScreen },
      { path: 'profile', Component: ProfileScreen },
      { path: 'dashboard', Component: ArtistDashboard },
      { path: 'recommendations', Component: RecommendationsScreen },
      { path: 'crypto', Component: CryptoWalletScreen },
      { path: 'analytics', Component: AnalyticsDashboard },
    ],
  },
]);
