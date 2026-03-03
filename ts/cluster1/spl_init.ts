import { Keypair, Connection, Commitment } from "@solana/web3.js";
import { createMint } from '@solana/spl-token';
import wallet from "../bfl-wallet.json"

// Import our keypair from the wallet file
const keypair = Keypair.fromSecretKey(new Uint8Array(wallet.secretKey));

//Create a Solana devnet connection
const commitment: Commitment = "confirmed";
const connection = new Connection("https://api.devnet.solana.com", commitment);

(async () => {
    try {
        // Start here
      const mint = await createMint(
    connection,          // Which network
    keypair,             // Who pays for the transaction
    keypair.publicKey,   // Mint authority (who can create tokens)
    keypair.publicKey,   // Freeze authority (who can freeze accounts)
    6                    // Decimals (6 = like USDC)
);
console.log(`Your mint address: ${mint.toBase58()}`);
    } catch(error) {
        console.log(`Oops, something went wrong: ${error}`)
    }
})()
