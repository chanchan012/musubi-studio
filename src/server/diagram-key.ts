import { deckIdFromKey } from "@/lib/r2";

/** Returns an error message, or null when `key` is under the deck's prefix and the object exists in R2. */
export async function checkDiagramKey(
  deckId: string,
  key: string,
  exists: (key: string) => Promise<boolean>,
): Promise<string | null> {
  if (key.includes("..") || deckIdFromKey(key) !== deckId) return "r2Key must live under this deck's prefix";
  let found: boolean;
  try {
    found = await exists(key);
  } catch {
    return "could not check storage right now; try again";
  }
  return found ? null : "no uploaded object at that r2Key; upload it through the uploads API first";
}
