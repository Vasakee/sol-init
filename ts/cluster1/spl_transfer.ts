import { Commitment, Connection, Keypair, PublicKey } from "@solana/web3.js"
import wallet from "../bfl-wallet.json"
import { getOrCreateAssociatedTokenAccount, transfer } from "@solana/spl-token";

// We're going to import our keypair from the wallet file
const keypair = Keypair.fromSecretKey(new Uint8Array(wallet.secretKey));

//Create a Solana devnet connection
const commitment: Commitment = "confirmed";
const connection = new Connection("https://api.devnet.solana.com", commitment);

// Mint address
const mint = new PublicKey("8s2Ccu5onVyCdGUdHY8AS2HEhemJ1tGuusSyQdJHAYj7");

// Recipient address
const to = new PublicKey("5ynajLCE3ksmkzMgcDrAi1gZTgeZtGAzT3EqjfKR9FnY");

(async () => {
    try {
        // Get the token account of the fromWallet address, and if it does not exist, create it
        const fromAta = await getOrCreateAssociatedTokenAccount(
        connection, keypair, mint, keypair.publicKey
    );


        // Get the token account of the toWallet address, and if it does not exist, create it
        const toAta = await getOrCreateAssociatedTokenAccount(
        connection, keypair, mint, to    // Note: keypair pays, but ATA is for `to`
    );

        // Transfer the new token to the "toTokenAccount" we just created
        const tx = await transfer(
        connection,
        keypair,              // Fee payer + authority
        fromAta.address,      // Source token account
        toAta.address,        // Destination token account
        keypair.publicKey,    // Owner of source account
        1n * 1_000_000n       // Amount (1 token with 6 decimals)
    );
    console.log(`Transfer txid: ${tx}`);
        } catch(e) {
        console.error(`Oops, something went wrong: ${e}`)
        }
})();