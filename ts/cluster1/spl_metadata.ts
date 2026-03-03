import wallet from "../bfl-wallet.json"
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults"
import { 
    createMetadataAccountV3, 
    CreateMetadataAccountV3InstructionAccounts, 
    CreateMetadataAccountV3InstructionArgs,
    DataV2Args
} from "@metaplex-foundation/mpl-token-metadata";
import { createSignerFromKeypair, signerIdentity, publicKey } from "@metaplex-foundation/umi";
import bs58 from "bs58";

// Define our Mint address
const mint = publicKey("8s2Ccu5onVyCdGUdHY8AS2HEhemJ1tGuusSyQdJHAYj7")

// Create a UMI connection
const umi = createUmi('https://api.devnet.solana.com');
const keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(wallet.secretKey));
const signer = createSignerFromKeypair(umi, keypair);
umi.use(signerIdentity(createSignerFromKeypair(umi, keypair)));

(async () => {
    try {
        // Start here
        let accounts: CreateMetadataAccountV3InstructionAccounts = {
        mint: mint,
        mintAuthority: signer,
    }

        let data: DataV2Args = {
        name: "Vasman Token",       // Pick your own name
        symbol: "VSMNT",                 // Pick your own symbol (max 10 chars)
        uri: "",                       // Empty for now (could point to JSON)
        sellerFeeBasisPoints: 0,       // Royalty: 0% (not an NFT)
        creators: null,                // No creators list
        collection: null,              // Not part of a collection
        uses: null                     // No usage tracking
    }
       let args: CreateMetadataAccountV3InstructionArgs = {
        data,
        isMutable: true,              // Can update metadata later
        collectionDetails: null       // Not a collection parent
    }
        let tx = createMetadataAccountV3(
        umi,
    {
        ...accounts,
        ...args
    }
)

    let result = await tx.sendAndConfirm(umi);
    console.log(bs58.encode(result.signature));
    } catch(e) {
        console.error(`Oops, something went wrong: ${e}`)
    }
})();
