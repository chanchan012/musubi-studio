import { mkdirSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { ARIA, D1, POST1 } from "./fixtures";

const DIRS = (process.env.DIRS ?? "current,washi,lamp,sticker").split(",");
const VPS = { desktop: { width: 1440, height: 900 }, mobile: { width: 375, height: 812 } } as const;
const OUT = "design-options";

for (const dir of DIRS) for (const [vp, size] of Object.entries(VPS)) {
  test(`${dir} ${vp}`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: vp === "mobile" ? 2 : 1, colorScheme: dir === "lamp" ? "dark" : "light" });
    await ctx.addCookies([{ name: "e2e_user", value: ARIA, url: "http://localhost:3100" }, ...(dir === "current" ? [] : [{ name: "dir", value: dir, url: "http://localhost:3100" }])]);
    const page = await ctx.newPage();
    mkdirSync(`${OUT}/${dir}`, { recursive: true });
    const shot = async (name: string, full = false) => { await page.waitForTimeout(500); await page.screenshot({ path: `${OUT}/${dir}/${name}-${vp}.png`, fullPage: full }); };

    await page.goto("/", { waitUntil: "load" }); await shot("1-landing", true);
    await page.setViewportSize({ width: size.width, height: vp === "mobile" ? 1900 : 1250 });
    await page.goto("/dashboard", { waitUntil: "load" }); await shot("2-dashboard");
    await page.setViewportSize(size);
    await page.goto(`/study/${D1}`, { waitUntil: "load" }); await page.keyboard.press("Space"); await shot("3-study");
    await page.goto(`/exam/${D1}`, { waitUntil: "load" });
    const opt = page.getByRole("radio").first(); if (await opt.count()) await opt.click();
    await shot("4-exam");
    await page.goto(`/studio/${D1}`, { waitUntil: "load" }); await page.waitForTimeout(800); await shot("5-studio");
    await page.goto(`/community/${POST1}`, { waitUntil: "load" }); await shot("6-community-deck", true);
    await page.goto("/community", { waitUntil: "load" }); await shot("7-community", true);
    expect(true).toBe(true);
    await ctx.close();
  });
}
