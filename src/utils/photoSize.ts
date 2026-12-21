import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { imageMetadata } from "astro/assets/utils";

// Largest width and height of a photo in the news and blog lists, in pixels.
const MAX_SIZE = 300;

// Works out the display size of a photo in public/, keeping its own shape.
// Returns nothing if the file is missing.
export async function getPhotoSize(image: string) {
    const file = path.join(process.cwd(), "public", image);
    if (!existsSync(file)) return {};

    const { width, height } = await imageMetadata(readFileSync(file), file);
    const scale = Math.min(1, MAX_SIZE / width, MAX_SIZE / height);

    return { width: Math.round(width * scale), height: Math.round(height * scale) };
}
