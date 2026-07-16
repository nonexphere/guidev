/**
 * Tests drive shipped theme helpers in src/theme/resolve.ts + static contracts.
 * Run: npm test
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  nextPreference,
  readStoredPreference,
  resolveTheme,
  THEME_STORAGE_KEY,
} from "./resolve.ts";

describe("resolveTheme (shipped)", () => {
  it("maps explicit dark/light", () => {
    assert.equal(resolveTheme("dark", true), "dark");
    assert.equal(resolveTheme("light", false), "light");
  });

  it("maps system to OS preference", () => {
    assert.equal(resolveTheme("system", true), "light");
    assert.equal(resolveTheme("system", false), "dark");
  });
});

describe("nextPreference (shipped)", () => {
  it("cycles dark -> light -> system -> dark", () => {
    assert.equal(nextPreference("dark"), "light");
    assert.equal(nextPreference("light"), "system");
    assert.equal(nextPreference("system"), "dark");
  });
});

describe("readStoredPreference (shipped)", () => {
  it("reads valid values and defaults to system", () => {
    const store = {
      getItem(key: string) {
        return key === THEME_STORAGE_KEY ? "light" : null;
      },
    };
    assert.equal(readStoredPreference(store), "light");
    assert.equal(readStoredPreference({ getItem: () => null }), "system");
    assert.equal(readStoredPreference(null), "system");
  });
});

describe("light token + inventory contracts", () => {
  it("tokens.css declares light page and text colors from design-system", async () => {
    const fs = await import("node:fs/promises");
    const path = new URL("../styles/tokens.css", import.meta.url);
    const css = await fs.readFile(path, "utf8");
    assert.match(css, /html\[data-theme="light"\]/);
    assert.match(css, /--bg-page:\s*#f6f1e8/i);
    assert.match(css, /--text-primary:\s*#1c1915/i);
    assert.match(css, /--accent-primary:\s*#a67c42/i);
    assert.match(css, /--duration-theme-reveal:\s*900ms/);
    assert.match(css, /--duration-default:\s*280ms/);
    assert.match(css, /cubic-bezier\(0\.22,\s*1,\s*0\.36,\s*1\)/);
  });

  it("motion.css has reveal and reduced-motion guards", async () => {
    const fs = await import("node:fs/promises");
    const path = new URL("../styles/motion.css", import.meta.url);
    const css = await fs.readFile(path, "utf8");
    assert.match(css, /\.reveal/);
    assert.match(css, /prefers-reduced-motion:\s*reduce/);
    assert.match(css, /theme-reveal-layer/);
    assert.match(css, /page-enter/);
  });

  it("pending assets inventory lists blocking light media", async () => {
    const fs = await import("node:fs/promises");
    const path = new URL(
      "../../ref/PENDING_ASSETS_LIGHT_MOTION.md",
      import.meta.url,
    );
    const md = await fs.readFile(path, "utf8");
    assert.match(md, /hero-horizon-light\.webp/);
    assert.match(md, /noise-grain-light\.png/);
    assert.match(md, /missing/i);
  });
});
