import wallet from "../bfl-wallet.json"
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults"
import { createGenericFile, createSignerFromKeypair, signerIdentity } from "@metaplex-foundation/umi"
import { irysUploader } from "@metaplex-foundation/umi-uploader-irys"

// Create a devnet connection
const umi = createUmi('https://api.devnet.solana.com');

let keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(wallet.secretKey));
const signer = createSignerFromKeypair(umi, keypair);

umi.use(irysUploader());
umi.use(signerIdentity(signer));

(async () => {
    try {
        // Follow this JSON structure
        // https://docs.metaplex.com/programs/token-metadata/changelog/v1.0#json-structure

         const image = "https://gateway.irys.xyz/Gx3zr5CZY9Ff5GXnDKog2y53AjRRHNsPBYnXXHqoAFNn";
        const metadata = {
        name: "Vasman NFT",
        symbol: "VSMNFT",
        description: "An NFT created during BlockFuse Week 2",
        image: image,
        attributes: [
        { trait_type: "Cohort", value: "2" },
        { trait_type: "Rarity", value: "Legendary" }
        ],
        properties: {
        files: [
            {
                type: "image/jpeg",
                uri: image
            },
        ]
    },
    creators: []
};

// 3. Upload the metadata JSON to Irys
const myUri = await umi.uploader.uploadJson(metadata);
console.log("Your metadata URI: ", myUri);

    }
    catch(error) {
        console.log("Oops.. Something went wrong", error);
    }
})();
