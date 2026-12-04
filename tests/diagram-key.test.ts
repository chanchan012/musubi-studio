import { describe, expect, it, vi } from "vitest";
import { checkDiagramKey } from "@/server/diagram-key";

const D = "00000000-0000-4000-8000-0000000000bb";

describe("checkDiagramKey", () => {
  it("accepts a key under the deck prefix that exists", async () => {
    const exists = vi.fn().mockResolvedValue(true);
    expect(await checkDiagramKey(D, `decks/${D}/a.png`, exists)).toBeNull();
    expect(exists).toHaveBeenCalledWith(`decks/${D}/a.png`);
  });
  it("rejects a missing object", async () => {
    expect(await checkDiagramKey(D, `decks/${D}/a.png`, async () => false)).toMatch(/no uploaded object/);
  });
  it("rejects other decks' prefixes and traversal without touching storage", async () => {
    const exists = vi.fn();
    expect(await checkDiagramKey(D, "decks/00000000-0000-4000-8000-0000000000cc/a.png", exists)).toMatch(/prefix/);
    expect(await checkDiagramKey(D, `decks/${D}/../x.png`, exists)).toMatch(/prefix/);
    expect(exists).not.toHaveBeenCalled();
  });
  it("reports a storage failure instead of attaching", async () => {
    expect(await checkDiagramKey(D, `decks/${D}/a.png`, async () => { throw new Error("boom"); })).toMatch(/try again/);
  });
});
