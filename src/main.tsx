'use client'
import React, { useMemo, useState, useEffect } from 'react'
// import { inject } from '@vercel/analytics'
import ReactDOM from 'react-dom/client'
import { App } from './app.tsx'
import './global.css'
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import {
  PhantomWalletAdapter,
  LedgerWalletAdapter,
  SolflareWalletAdapter,
  TorusWalletAdapter
} from '@solana/wallet-adapter-wallets';
import {
  WalletModalProvider,
} from '@solana/wallet-adapter-react-ui';
import { clusterApiUrl } from '@solana/web3.js';

// Default styles that can be overridden by your app
import '@solana/wallet-adapter-react-ui/styles.css'
  
// NOTE: React hooks (useMemo etc) cannot be used at module scope. We create
// a small provider wrapper component so wallets and endpoint are computed
// inside a component and the Wallet adapters work as expected.
const RootProviders: React.FC = () => {
   const [isClient, setIsClient] = useState(false);

   useEffect(() => {
    setIsClient(true);
  }, []);

  const network = WalletAdapterNetwork.Devnet;
  const endpoint = useMemo(() => {
    if (isClient) {
      return clusterApiUrl(network);
    }
    return null;
  }, [network, isClient]);

  const wallets = useMemo(() => {
    if (isClient) {
      return [
        new PhantomWalletAdapter(),
        new SolflareWalletAdapter({ network }),
        new TorusWalletAdapter(),
        new LedgerWalletAdapter(),
      ];
    }
    return [];
  }, [network, isClient]);

  if (!isClient) {
    return null;
  }

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <App />
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}

// inject()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RootProviders />
  </React.StrictMode>
)
