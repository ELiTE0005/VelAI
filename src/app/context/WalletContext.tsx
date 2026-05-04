import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import {
  connectMetaMask as connectMetaMaskUtil,
  disconnectMetaMask as disconnectMetaMaskUtil,
  refreshWalletBalance,
  WalletState,
  onAccountChanged,
  onChainChanged,
  getConnectedAddress,
  saveWalletAddress,
  clearWalletAddress,
} from '../../utils/walletUtils';

interface WalletContextType {
  wallet: WalletState;
  connectMetaMask: () => Promise<void>;
  disconnectMetaMask: () => void;
  refreshBalance: () => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

const initialWalletState: WalletState = {
  address: null,
  ethBalance: '0.00',
  maticBalance: '0.00',
  isConnected: false,
  chainId: null,
};

export function WalletProvider({ children }: { children: ReactNode }) {
  const [wallet, setWallet] = useState<WalletState>(initialWalletState);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const connectMetaMask = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const walletState = await connectMetaMaskUtil();
      setWallet(walletState);
      saveWalletAddress(walletState.address!);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to connect wallet';
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const disconnectMetaMask = useCallback(() => {
    disconnectMetaMaskUtil();
    setWallet(initialWalletState);
    clearWalletAddress();
  }, []);

  const refreshBalance = useCallback(async () => {
    if (!wallet.address) return;
    try {
      const { ethBalance, chainId } = await refreshWalletBalance(wallet.address);
      setWallet(prev => ({ ...prev, ethBalance, chainId }));
    } catch (err) {
      console.error('Failed to refresh balance:', err);
    }
  }, [wallet.address]);

  // Listen for account and chain changes
  useEffect(() => {
    const unsubscribeAccount = onAccountChanged((accounts) => {
      if (accounts.length === 0) {
        disconnectMetaMask();
      } else if (wallet.isConnected) {
        connectMetaMask().catch(() => {});
      }
    });

    const unsubscribeChain = onChainChanged(() => {
      if (wallet.isConnected) {
        connectMetaMask().catch(() => {});
      }
    });

    return () => {
      unsubscribeAccount();
      unsubscribeChain();
    };
  }, [wallet.isConnected, connectMetaMask, disconnectMetaMask]);

  // Restore connection on mount
  useEffect(() => {
    const checkConnection = async () => {
      const storedAddress = getConnectedAddress();
      if (storedAddress && window.ethereum) {
        try {
          const accounts = await window.ethereum.request({ method: 'eth_accounts' });
          if (accounts.includes(storedAddress)) {
            await connectMetaMask();
          }
        } catch (err) {
          console.error('Failed to restore connection:', err);
        }
      }
    };
    checkConnection();
  }, []);

  return (
    <WalletContext.Provider value={{ wallet, connectMetaMask, disconnectMetaMask, refreshBalance, isLoading, error }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error('useWallet must be used within WalletProvider');
  return ctx;
}
