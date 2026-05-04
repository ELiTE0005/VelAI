import { BrowserProvider, parseEther } from 'ethers';

export interface WalletState {
  address: string | null;
  ethBalance: string;
  maticBalance: string;
  isConnected: boolean;
  chainId: number | null;
}

const SUPPORTED_CHAINS: Record<number, string> = {
  1: 'Ethereum',
  11155111: 'Sepolia',
  137: 'Polygon',
  80002: 'Polygon Amoy',
};

export async function connectMetaMask(): Promise<WalletState> {
  if (!window.ethereum) {
    throw new Error('MetaMask is not installed. Please install it from https://metamask.io');
  }

  const accounts: string[] = await window.ethereum.request({ method: 'eth_requestAccounts' });
  const account = accounts[0];

  const provider = new BrowserProvider(window.ethereum);
  const network = await provider.getNetwork();
  const chainId = Number(network.chainId);

  const balanceWei = await provider.getBalance(account);
  const ethBalance = parseFloat((Number(balanceWei) / 1e18).toFixed(6)).toString();

  let maticBalance = '0.0000';
  if (chainId === 137 || chainId === 80002) {
    maticBalance = parseFloat((Number(balanceWei) / 1e18).toFixed(6)).toString();
  }

  return { address: account, ethBalance, maticBalance, isConnected: true, chainId };
}

/** Re-fetch balance for an already-connected address (call after sending a tx). */
export async function refreshWalletBalance(address: string): Promise<{ ethBalance: string; chainId: number }> {
  if (!window.ethereum) throw new Error('MetaMask not installed');
  const provider = new BrowserProvider(window.ethereum);
  const [balanceWei, network] = await Promise.all([
    provider.getBalance(address),
    provider.getNetwork(),
  ]);
  return {
    ethBalance: parseFloat((Number(balanceWei) / 1e18).toFixed(6)).toString(),
    chainId: Number(network.chainId),
  };
}

export async function disconnectMetaMask(): Promise<void> {
  // MetaMask has no programmatic disconnect — we just clear local state.
}

export function getConnectedAddress(): string | null {
  try { return localStorage.getItem('walletAddress'); } catch { return null; }
}

export function saveWalletAddress(address: string): void {
  try { localStorage.setItem('walletAddress', address); } catch { /* ignore */ }
}

export function clearWalletAddress(): void {
  try { localStorage.removeItem('walletAddress'); } catch { /* ignore */ }
}

/** Send a native ETH tip on whatever network MetaMask is connected to. */
export async function sendTip(
  recipientAddress: string,
  amountEth: string,
): Promise<string> {
  if (!window.ethereum) throw new Error('MetaMask is not installed');

  const provider = new BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  const network = await provider.getNetwork();
  const chainId = Number(network.chainId);

  if (!SUPPORTED_CHAINS[chainId]) {
    throw new Error(
      `Unsupported network (chain ${chainId}). Please switch to Sepolia or Ethereum in MetaMask.`,
    );
  }

  // parseEther correctly handles decimal strings like "0.05"
  const tx = await signer.sendTransaction({
    to: recipientAddress,
    value: parseEther(amountEth),
  });

  return tx.hash;
}

export function onAccountChanged(callback: (accounts: string[]) => void): () => void {
  if (!window.ethereum) return () => {};
  window.ethereum.on('accountsChanged', callback);
  return () => window.ethereum?.removeListener('accountsChanged', callback);
}

export function onChainChanged(callback: (chainId: string) => void): () => void {
  if (!window.ethereum) return () => {};
  window.ethereum.on('chainChanged', callback);
  return () => window.ethereum?.removeListener('chainChanged', callback);
}

// Extend window type for MetaMask
declare global {
  interface Window { ethereum?: any; }
}
