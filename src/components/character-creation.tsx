'use client'

import { type SyntheticEvent } from 'react'
import { useMachine } from '@xstate/react'
import { appMachine } from '../machines/app-machine/app-machine'
import { Button } from './button'
import css from './character-creation.module.css'
import { resolveModules } from '../helpers/vite'
import { Stack } from './stack'
import { Buffer } from 'buffer'
import { useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import * as web3 from '@solana/web3.js'
import * as splToken from '@solana/spl-token'
import { Transaction, SystemProgram, Keypair, Connection, clusterApiUrl } from '@solana/web3.js';
    import * as buffer from "buffer";
    window.Buffer = buffer.Buffer;
import { 
  createSolanaRpc,
  createSolanaRpcSubscriptions,
  address, 
  pipe,
  createTransactionMessage,
  setTransactionMessageFeePayerSigner,
  setTransactionMessageLifetimeUsingBlockhash,
  appendTransactionMessageInstruction,
  signTransactionMessageWithSigners,
  sendAndConfirmTransactionFactory,
  airdropFactory,
  lamports,
  getSignatureFromTransaction,
  createKeyPairFromBytes,
  createSignerFromKeyPair,
  isSolanaError,
  SOLANA_ERROR__BLOCK_HEIGHT_EXCEEDED,
  signAndSendTransactionMessageWithSigners
} from '@solana/kit';

import { 
  TOKEN_PROGRAM_ADDRESS,
  fetchToken,
  getTransferInstruction,
  findAssociatedTokenPda,
  getCreateAssociatedTokenIdempotentInstruction
} from '@solana-program/token';


globalThis.Buffer = Buffer


const PLAYER_PORTRAIT_MODULES = import.meta.glob('../images/player-portraits/*.(png|webp)', {
  eager: true,
})

const PLAYER_PORTRAITS = resolveModules<string>(PLAYER_PORTRAIT_MODULES)

/** UI view for character creation */
export function CharacterCreation({
  onCreate,
}: {
  onCreate: (data: Record<string, FormDataEntryValue>) => void
}) {
  const [{ context }] = useMachine(appMachine)

  /** Handler for the form submit event */
  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()

    const target = e.target as HTMLFormElement
    const formData = new FormData(target)
    const json = Object.fromEntries(formData)

    onCreate(json)
  }

  const [loadingWall, setLoadingWal] = useState(false)
  let { publicKey, connected } = useWallet();
  const [IsNotHolder, setIsNotHolder] = useState(true)
  const [IsHolder, setIstHolder] = useState(true)
  const solana = new web3.Connection("https://devnet.helius-rpc.com/?api-key=94bbbe48-ef56-48fb-86df-20f564aead0f");
  const owner = new web3.PublicKey("pipXEtFz2B3NKu5XiJKr67fJkPWvQKxyHwPKrv3tWnN");
  const mintacc = new web3.PublicKey("HVgh1R3DFARPrqmH15dZfxB4eMKrX2oaR4mjcTwdmZDg");
  const programid = new web3.PublicKey("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA");
  (async () => {
    // const account = await solana.getTokenAccountsByOwner(owner, {mint: mintacc});
    // const account1 = await solana.getTokenLargestAccounts(mintacc);
    // const acc = await solana.getProgramAccounts(owner)
      // console.log(account.value[0].pubkey.toString());
      // console.log(account1.value[0].uiAmount);
      // console.log(acc)
  })()

  const rpcEndpoint = 'https://api.devnet.solana.com';
  const solanaConnection = new web3.Connection(rpcEndpoint);
  const wallet = "pipXEtFz2B3NKu5XiJKr67fJkPWvQKxyHwPKrv3tWnN0;"



  const secret = [99,182,202,17,18,130,192,18,155,18,72,7,120,202,246,33,62,66,92,230,104,23,168,12,5,223,69,238,253,119,133,79,12,57,149,83,7,62,1,134,33,80,33,40,103,11,62,255,184,13,248,23,204,57,62,226,230,176,107,237,35,31,162,211]

  const senderPrivateKey = Uint8Array.from([99,182,202,17,18,130,192,18,155,18,72,7,120,202,246,33,62,66,92,230,104,23,168,12,5,223,69,238,253,119,133,79,12,57,149,83,7,62,1,134,33,80,33,40,103,11,62,255,184,13,248,23,204,57,62,226,230,176,107,237,35,31,162,211])


  const heliushttp = "https://devnet.helius-rpc.com/?api-key=94bbbe48-ef56-48fb-86df-20f564aead0f"
  const rpc = createSolanaRpc(heliushttp)

  const recipientPublicKey = new web3.PublicKey("5inzPvtcS6jnyss9ZTfRbp34Jy5ySM1Lq8fVYMaywfph")
  const senderWallet = web3.Keypair.fromSecretKey(senderPrivateKey)



  async function getNumberDecimals(mintAddress:any) {
    const accountInfo = await rpc.getAccountInfo(mintAddress, { encoding: 'base64' }).send();
    if (!accountInfo.value?.data) {
        throw new Error('Failed to find mint account');
    }
    
    // Parse mint account data - decimals is at byte offset 44
    const data = new Uint8Array(Buffer.from(accountInfo.value.data[0], 'base64'));
    const decimals = data[44];
    return decimals;
  }




// Define the recipient's wallet public key
const desti = new web3.PublicKey('5inzPvtcS6jnyss9ZTfRbp34Jy5ySM1Lq8fVYMaywfph')

// Create a connection to the Devnet cluster
const connection = new web3.Connection(web3.clusterApiUrl('devnet'));

// Define the token mint address
const tokenMintAddress = new web3.PublicKey("HVgh1R3DFARPrqmH15dZfxB4eMKrX2oaR4mjcTwdmZDg");

// Get the sender's associated token account
async function getSenderTokenAccount() {
  const senderTokenAccount = await splToken.getAssociatedTokenAddress(
    tokenMintAddress,
    senderWallet.publicKey
  );
  return senderTokenAccount;
}

// Get the recipient's associated token account
async function getRecipientTokenAccount() {
  const recipientTokenAccount = await splToken.getAssociatedTokenAddress(
    tokenMintAddress,
    recipientPublicKey
  );
  return recipientTokenAccount;
}

// Transfer tokens
async function transferTokens() {
  try {
    const senderTokenAccount = await getSenderTokenAccount();
    const recipientTokenAccount = await getRecipientTokenAccount();

    // Check if the recipient's token account exists, if not create it
    const recipientTokenAccountInfo = await connection.getAccountInfo(recipientTokenAccount);
    if (!recipientTokenAccountInfo) {
      const createTokenAccountIx = splToken.createAssociatedTokenAccountInstruction(
        senderWallet.publicKey,
        recipientTokenAccount,
        recipientPublicKey,
        tokenMintAddress
      );
      const createTokenAccountTx = new web3.Transaction().add(createTokenAccountIx);
      await web3.sendAndConfirmTransaction(connection, createTokenAccountTx, [senderWallet]);
    }

    // Transfer tokens
    const transferIx = splToken.createTransferInstruction(
      senderTokenAccount,
      recipientTokenAccount,
      senderWallet.publicKey,
      10000000000, // Amount of tokens to transfer
      [],
      splToken.TOKEN_PROGRAM_ID
    );

    const tx = new web3.Transaction().add(transferIx);
    const signature = await web3.sendAndConfirmTransaction(connection, tx, [senderWallet]);
    console.log(`Transaction successful: ${signature}`);
  } catch (error) {
    console.error(`Error transferring tokens: ${error}`);
  }
}

transferTokens()

// send()

  return (
    <div className={css['backy']}>
      <form onSubmit={handleSubmit} className={css['form']}>
        <Stack>
          <div className={css['row']} style={{width:"100%"}}>
            <div style={{width:"100%"}}>
              <h1>Create your character</h1>
            </div>
            <div>
                  <WalletMultiButton />
                  <p>

                  </p>
            </div>
          </div>
          <div className={css['input-ctrl']}>
            <label htmlFor="character-name" className={css['input-label']}>
              Enter your character's name
            </label>
            <input
              className={css['input']}
              defaultValue="Nick"
              id="character-name"
              type="text"
              name="characterName"
              autoComplete="off"
              required
            />
          </div>

          <div className={css['input-ctrl']} hidden>
            <label htmlFor="character-class" className={css['input-label']}>
              Character class
            </label>

            <select id="character-class" name="characterClass" required className={css['input']}>
              {context.assets.characterClasses.map((characterClass, index) => {
                return (
                  <option key={`${characterClass.id}${index}`} value={characterClass.id}>
                    {characterClass.name}
                  </option>
                )
              })}
            </select>
          </div>

          <fieldset className={css['character-portrait-fieldset']}>
            {/* <legend className={css['mt-2']}>Character portrait</legend> */}

            {PLAYER_PORTRAITS.map((portrait, index) => {
              return (
                <label key={`portrait-ratio-${index}`} className={css['character-portrait-label']}>
                  <input
                    name="characterPortrait"
                    type="radio"
                    value={portrait}
                    className={css['character-portrait-input']}
                    defaultChecked={index === 0}
                  />

                  <img src={portrait} className={css['character-portrait-img']} />
                </label>
              )
            })}
          </fieldset>

          <Button type="submit">Start Battling</Button>
        </Stack>
      </form>
    </div>
  )
}
