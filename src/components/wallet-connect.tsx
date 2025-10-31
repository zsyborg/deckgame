import css from './wallet-connect.module.css'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useWallet } from '@solana/wallet-adapter-react';
import { Core } from '../core';
export function WalletConnector() {

    let { publicKey, connected } = useWallet();
    

    return (

    <>
        {publicKey ? (
            <Core/>
        ) : (
            <div className={css['row']}>
                <WalletMultiButton />
            </div>
        )}
        
    </>
        
    )
}
