import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

import { chefs } from "@/lib/chefs";

/**
 * Photo URLs for the chef roster.
 *
 * Next's image optimizer keys its cache on the URL, and the docs are explicit
 * that there is no way to invalidate an entry: replacing a file without
 * changing its name keeps serving the old bitmap, from the dev disk cache or
 * from the CDN in production. Hashing the bytes and appending them gives every
 * version of a photo its own cache entry, so dropping a new file into
 * `assets-src/foto-chef` and re-running `scripts/optimize-chef.mjs` is enough —
 * no cache clearing, no renaming.
 *
 * Server-only: reads from disk at render/build time and hands plain strings to
 * the client component.
 */
export async function chefPhotoSources(): Promise<Record<string, string>> {
  const entries = await Promise.all(
    chefs.map(async (chef) => {
      try {
        const bytes = await readFile(
          path.join(process.cwd(), "public", "foto-chef", chef.photo),
        );
        const version = createHash("sha1").update(bytes).digest("hex").slice(0, 10);
        return [chef.photo, `/foto-chef/${chef.photo}?v=${version}`] as const;
      } catch {
        return [chef.photo, `/foto-chef/${chef.photo}`] as const;
      }
    }),
  );

  return Object.fromEntries(entries);
}
