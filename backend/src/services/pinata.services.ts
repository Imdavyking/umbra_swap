import { PinataSDK } from "pinata";
import dotenv from "dotenv";

dotenv.config();

const pinata = new PinataSDK({
  pinataJwt: process.env.PINATA_JWT,
});

export const pinNote = async (encrypted: string): Promise<string | null> => {
  try {
    const { cid } = await pinata.upload.public.json({ encrypted });
    return cid;
  } catch (_) {
    return null;
  }
};
