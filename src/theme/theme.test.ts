/**
 * Tests drive shipped theme helpers in src/theme/resolve.ts + static contracts.
 * Run: npm test
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { LIGHT_THEME_UI_ENABLED } from "./featureFlags.ts";
import { lightAssetPath } from "./lightAsset.ts";
import {
  nextPreference,
  readStoredPreference,
  resolveTheme,
  themeSwitchMode,
  THEME_STORAGE_KEY,
} from "./resolve.ts";

describe("feature flags", () => {
  it("keeps light theme UI gated off until assets are ready", () => {
    assert.equal(LIGHT_THEME_UI_ENABLED, false);
  });
});

describe("lightAssetPath", () => {
  it("appends -light before extension", () => {
    assert.equal(
      lightAssetPath("/assets/projects/project-card-servers.webp"),
      "/assets/projects/project-card-servers-light.webp",
    );
  });

  it("inserts -light before -mobile", () => {
    assert.equal(
      lightAssetPath("/assets/images/card-ai-lab-mobile.webp"),
      "/assets/images/card-ai-lab-light-mobile.webp",
    );
  });

  it("leaves already-light and remote URLs alone", () => {
    assert.equal(
      lightAssetPath("/assets/images/hero-horizon-light.webp"),
      "/assets/images/hero-horizon-light.webp",
    );
    assert.equal(lightAssetPath("https://cdn.example/x.webp"), undefined);
    assert.equal(lightAssetPath(undefined), undefined);
  });
});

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

describe("themeSwitchMode (shipped) — defer apply for circular/VT/crossfade", () => {
  it("uses immediate only when same resolved", () => {
    assert.equal(
      themeSwitchMode({
        reducedMotion: false,
        sameResolved: true,
        hasViewTransition: true,
      }),
      "immediate",
    );
  });

  it("uses 120ms crossfade when reduced-motion (spec theme_reveal.reduced_motion)", () => {
    assert.equal(
      themeSwitchMode({
        reducedMotion: true,
        sameResolved: false,
        hasViewTransition: true,
      }),
      "crossfade",
    );
    assert.equal(
      themeSwitchMode({
        reducedMotion: true,
        sameResolved: false,
        hasViewTransition: false,
      }),
      "crossfade",
    );
  });

  it("prefers view-transition when available and motion allowed", () => {
    assert.equal(
      themeSwitchMode({
        reducedMotion: false,
        sameResolved: false,
        hasViewTransition: true,
      }),
      "view-transition",
    );
  });

  it("uses circular when no VT and motion allowed (must not pre-apply theme)", () => {
    assert.equal(
      themeSwitchMode({
        reducedMotion: false,
        sameResolved: false,
        hasViewTransition: false,
      }),
      "circular",
    );
  });
});

describe("reduced-motion CSS contract", () => {
  it("global.css does not blanket-zero all animation durations", async () => {
    const fs = await import("node:fs/promises");
    const globalCss = await fs.readFile(
      new URL("../styles/global.css", import.meta.url),
      "utf8",
    );
    // Must NOT kill all animations with 0.01ms !important on *
    assert.equal(
      /animation-duration:\s*0\.01ms\s*!important/.test(globalCss),
      false,
    );
    assert.match(globalCss, /prefers-reduced-motion:\s*reduce/);
  });

  it("motion.css keeps short page-enter fade under reduced motion", async () => {
    const fs = await import("node:fs/promises");
    const css = await fs.readFile(
      new URL("../styles/motion.css", import.meta.url),
      "utf8",
    );
    assert.match(css, /page-enter-reduced/);
    assert.match(css, /--duration-reduced-fade/);
    assert.match(css, /theme-crossfade-in/);
    assert.match(css, /is-crossfade/);
  });
});

describe("light token + inventory contracts", () => {
  it("tokens.css declares light page and text colors from design-system", async () => {
    const fs = await import("node:fs/promises");
    const path = new URL("../styles/tokens.css", import.meta.url);
    const css = await fs.readFile(path, "utf8");
    assert.match(css, /html\[data-theme="light"\]/);
    assert.match(css, /--bg-page:\s*#f6f1e8/i);
    // Contrast-tuned (slightly darker than design-system #1C1915 / #A67C42)
    assert.match(css, /--text-primary:\s*#141210/i);
    assert.match(css, /--accent-primary:\s*#8f6a38/i);
    assert.match(css, /--duration-theme-reveal:\s*900ms/);
    assert.match(css, /--duration-default:\s*280ms/);
    assert.match(css, /cubic-bezier\(0\.22,\s*1,\s*0\.36,\s*1\)/);
    assert.match(css, /--hero-image:/);
    // Light hero from ref/light mock crop + dark cascade fallback
    assert.match(css, /hero-horizon-light\.webp/);
    assert.match(css, /hero-horizon\.webp/);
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
    const path = new URL("../../ref/PENDING_ASSETS.md", import.meta.url);
    const md = await fs.readFile(path, "utf8");
    assert.match(md, /hero-horizon-light\.webp/);
    assert.match(md, /noise-grain-light\.png/);
    assert.match(md, /pendente|regener|falt/i);
  });

  it("ships photo policy: ThemeImage opt-in light + dark hero masters", async () => {
    const fs = await import("node:fs/promises");
    const path = await import("node:path");
    const root = path.join(import.meta.dirname, "../..");

    const themeImage = await fs.readFile(
      path.join(root, "src/components/ThemeImage/ThemeImage.tsx"),
      "utf8",
    );
    // Opt-in only — no auto lightAssetPath derivation for unapproved crops
    assert.doesNotMatch(themeImage, /lightAssetPath/);
    assert.match(themeImage, /preferLight/);
    assert.match(themeImage, /lightSrc/);

    const footer = await fs.readFile(
      path.join(root, "src/components/Footer/Footer.tsx"),
      "utf8",
    );
    assert.match(footer, /social-github-light\.png/);
    assert.doesNotMatch(footer, /projects-cube\.png/);

    const indexHtml = await fs.readFile(path.join(root, "index.html"), "utf8");
    assert.match(indexHtml, /property="og:image"/);

    // Canonical dark photo masters must exist (light theme falls back to these)
    const mustExist = [
      "public/assets/images/hero-horizon.webp",
      "public/assets/images/card-ai-lab.webp",
      "public/assets/images/card-scale-architecture.webp",
      "public/assets/social/social-github-light.png",
    ];
    for (const rel of mustExist) {
      await fs.access(path.join(root, rel));
    }
  });
});



