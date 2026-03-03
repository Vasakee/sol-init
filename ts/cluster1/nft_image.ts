import wallet from "../bfl-wallet.json"
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults"
import { createGenericFile, createSignerFromKeypair, signerIdentity } from "@metaplex-foundation/umi"
import { irysUploader } from "@metaplex-foundation/umi-uploader-irys"
import { readFile } from "fs/promises"

// Create a devnet connection
const umi = createUmi('https://api.devnet.solana.com');

let keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(wallet.secretKey));
const signer = createSignerFromKeypair(umi, keypair);

umi.use(irysUploader());
umi.use(signerIdentity(signer));

(async () => {
    try {
        // 1. Load and convert your image
    const imageFile = await readFile("./cluster1/Pic.jpeg"); // Your image path
    const image = createGenericFile(imageFile, "Pic.jpeg", {
    contentType: "image/jpeg"   // Match your file type
});
    
        const [myUri] = await umi.uploader.upload([image]);
        console.log("Your image URI: ", myUri);
        // console.log("Your image URI: ", myUri);
    }
    catch(error) {
        console.log("Oops.. Something went wrong", error);
    }
})();
