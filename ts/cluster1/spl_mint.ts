import { Keypair, PublicKey, Connection, Commitment } from "@solana/web3.js";
import { getOrCreateAssociatedTokenAccount, mintTo } from '@solana/spl-token';
import wallet from "../bfl-wallet.json"

// Import our keypair from the wallet file
const keypair = Keypair.fromSecretKey(new Uint8Array(wallet.secretKey));

//Create a Solana devnet connection
const commitment: Commitment = "confirmed";
const connection = new Connection("https://api.devnet.solana.com", commitment);

const token_decimals = 1_000_000n;

// Mint address
const mint = new PublicKey("8s2Ccu5onVyCdGUdHY8AS2HEhemJ1tGuusSyQdJHAYj7");

(async () => {
    try {
        // Create an ATA
        const ata = await getOrCreateAssociatedTokenAccount(
        connection,          // Which network
        keypair,             // Who pays for account creation
        mint,                // Which token
        keypair.publicKey    // Whose ATA to create (yours)
    );
console.log(`Your ata is: ${ata.address.toBase58()}`);
        // console.log(`Your ata is: ${ata.address.toBase58()}`);

        // Mint to ATA
        const mintTx = await mintTo(
        connection,          // Which network
        keypair,             // Who pays the fee
        mint,                // Which token to mint
        ata.address,         // Where to mint TO (your ATA)
        keypair,             // Mint authority (must match createMint)
        1000n * token_decimals  // Amount: 1000 tokens (with 6 decimals)
    );
console.log(`Your mint txid: ${mintTx}`);

        // console.log(`Your mint txid: ${mintTx}`);
    } catch(error) {
        console.log(`Oops, something went wrong: ${error}`)
    }
})()
