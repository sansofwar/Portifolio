import fs from "node:fs";
import path from "node:path";

export type MediaSlotId =
  | "samuel-retrato-editorial.png"
  | "guaxinim-emblema-editorial.png"
  | "case-odo-capa.png"
  | "case-vao-capa.png"
  | "case-casa-mare-capa.png"
  | "case-casa-baoshan-capa.png"
  | "case-gs-ecossistema-capa.png";

export type MediaAvailabilityMap = Record<MediaSlotId, boolean>;

const KNOWN_SLOTS: readonly MediaSlotId[] = [
  "samuel-retrato-editorial.png",
  "guaxinim-emblema-editorial.png",
  "case-odo-capa.png",
  "case-vao-capa.png",
  "case-casa-mare-capa.png",
  "case-casa-baoshan-capa.png",
  "case-gs-ecossistema-capa.png",
] as const;

export function hasPublicImage(filename: MediaSlotId): boolean {
  const fullPath = path.join(process.cwd(), "public", "images", filename);
  try {
    return fs.existsSync(fullPath);
  } catch {
    return false;
  }
}

export function getMediaAvailability(): MediaAvailabilityMap {
  return {
    "samuel-retrato-editorial.png": hasPublicImage(KNOWN_SLOTS[0]),
    "guaxinim-emblema-editorial.png": hasPublicImage(KNOWN_SLOTS[1]),
    "case-odo-capa.png": hasPublicImage(KNOWN_SLOTS[2]),
    "case-vao-capa.png": hasPublicImage(KNOWN_SLOTS[3]),
    "case-casa-mare-capa.png": hasPublicImage(KNOWN_SLOTS[4]),
    "case-casa-baoshan-capa.png": hasPublicImage(KNOWN_SLOTS[5]),
    "case-gs-ecossistema-capa.png": hasPublicImage(KNOWN_SLOTS[6]),
  };
}
