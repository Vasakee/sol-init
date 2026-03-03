import { createUmi } from "@metaplex-foundation/umi-bundle-defaults"
import { createSignerFromKeypair, signerIdentity, generateSigner, percentAmount } from "@metaplex-foundation/umi"
import { createNft, mplTokenMetadata } from "@metaplex-foundation/mpl-token-metadata";

import wallet from "../bfl-wallet.json"
import base58 from "bs58";

const RPC_ENDPOINT = "https://api.devnet.solana.com";
const umi = createUmi(RPC_ENDPOINT);

let keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(wallet.secretKey));
const myKeypairSigner = createSignerFromKeypair(umi, keypair);
umi.use(signerIdentity(myKeypairSigner));
umi.use(mplTokenMetadata())

const mint = generateSigner(umi);

(async () => {
    let tx = createNft(umi, {
    mint: mint,                    // The generated signer (line 16)
    name: "Vasman NFT",
    symbol: "VSMNFT",
    uri: "https://gateway.irys.xyz/f7xXkv1VDgDUFarWsK2rFzkzfXRXUrPtL8E7JH2fg2b",
    sellerFeeBasisPoints: percentAmount(5),   // 5% royalty
});

    let result = await tx.sendAndConfirm(umi);
    const signature = base58.encode(result.signature);

    console.log(`Successfully Minted! Check out your TX here:
    https://explorer.solana.com/tx/${signature}?cluster=devnet`);

    console.log("Mint Address: ", mint.publicKey);
    console.log("Mint Address: ", mint.publicKey);
})();