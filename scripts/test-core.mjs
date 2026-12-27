import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

test("PWA assets exist and are non-empty", () => {
  const required = [
    "public/sw.js",
    "public/offline.html",
    "public/icons/icon-192.png",
    "public/icons/icon-512.png",
    "public/icons/icon-maskable-512.png",
    "public/icons/apple-touch-icon.png",
  ];
  for (const rel of required) {
    const full = path.resolve(rel);
    assert.ok(fs.existsSync(full), `Missing asset: ${rel}`);
    assert.ok(fs.statSync(full).size > 200, `Asset looks too small: ${rel}`);
  }
});

test("English alphabet has all 26 unique letters and 5 vowels", () => {
  const src = fs.readFileSync(path.resolve("src/data/english.ts"), "utf8");
  const matches = [...src.matchAll(/upper:\s*"([A-Z])"/g)].map((m) => m[1]);
  assert.equal(matches.length, 26, "Expected 26 letters A-Z");
  assert.equal(new Set(matches).size, 26, "Letters must be unique");
  const vowelCount = [...src.matchAll(/isVowel:\s*true/g)].length;
  assert.equal(vowelCount, 5, "Expected 5 vowels (A, E, I, O, U)");
});

test("Gujarati curriculum covers vowels, consonants, and 0-20 numbers", () => {
  const src = fs.readFileSync(path.resolve("src/data/gujarati.ts"), "utf8");
  const vowels = [...src.matchAll(/id:\s*"swar-[^"]+"/g)].length;
  const consonants = [...src.matchAll(/id:\s*"v-[^"]+"/g)].length;
  assert.ok(vowels >= 12, `Expected >= 12 Gujarati vowels, got ${vowels}`);
  assert.ok(consonants >= 30, `Expected >= 30 Gujarati consonants, got ${consonants}`);
  for (let n = 0; n <= 20; n++) {
    assert.ok(src.includes(`value: ${n},`), `Missing Gujarati number value: ${n}`);
  }
});

test("General Knowledge includes all 12 required categories", () => {
  const src = fs.readFileSync(path.resolve("src/data/gk.ts"), "utf8");
  const expected = [
    "fruits",
    "vegetables",
    "animals",
    "birds",
    "colours",
    "body",
    "days",
    "months",
    "seasons",
    "family",
    "transport",
    "nature",
  ];
  for (const id of expected) {
    assert.ok(src.includes(`id: "${id}"`), `Missing GK category: ${id}`);
  }
});

test("Math module defines all 100 Gujarati number words (1-100)", () => {
  const src = fs.readFileSync(path.resolve("src/data/math.ts"), "utf8");
  for (let n = 0; n <= 100; n++) {
    const regex = new RegExp(`\\b${n}:\\s*"[^"]+"`);
    assert.ok(regex.test(src), `Missing Gujarati word for number ${n}`);
  }
});

test("No external ad SDKs or unsafe external links in app pages", () => {
  const appDir = path.resolve("src/app");
  const stack = [appDir];
  while (stack.length > 0) {
    const dir = stack.pop();
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
      } else if (entry.name.endsWith(".tsx")) {
        const content = fs.readFileSync(full, "utf8");
        assert.ok(!/googlesyndication|doubleclick|admob|facebook\.net/i.test(content), `Ad SDK found in ${full}`);
        assert.ok(!/href=["']https?:\/\//i.test(content), `External link found in kid page ${full}`);
      }
    }
  }
});

test("Service Worker uses v8 cache name and includes all core routes", () => {
  const sw = fs.readFileSync(path.resolve("public/sw.js"), "utf8");
  assert.ok(sw.includes("kids-learning-world-v8"), "Expected SW cache v8");
  for (const route of ["/", "/english", "/gujarati", "/math", "/gk", "/games", "/tracing", "/stories", "/rewards", "/parent", "/profiles"]) {
    assert.ok(sw.includes(`"${route}"`), `SW missing precache route: ${route}`);
  }
});

test("Dexie profiles table indexes createdAt in schema v2", () => {
  const schema = fs.readFileSync(path.resolve("src/lib/db/schema.ts"), "utf8");
  assert.ok(schema.includes("this.version(2)"), "Expected Dexie schema version 2");
  assert.ok(schema.includes("createdAt"), "Expected createdAt index in schema v2");
});

test("Barakhadi covers 12 matras and Stories & Stickers datasets exist", () => {
  const bara = fs.readFileSync(path.resolve("src/data/barakhadi.ts"), "utf8");
  const matraCount = [...bara.matchAll(/translit:\s*"[^"]+"/g)].length;
  assert.equal(matraCount, 12, "Expected 12 Gujarati matras");
  const stories = fs.readFileSync(path.resolve("src/data/stories.ts"), "utf8");
  assert.ok([...stories.matchAll(/id:\s*"/g)].length >= 6, "Expected >= 6 stories/rhymes");
  const stickers = fs.readFileSync(path.resolve("src/data/stickers.ts"), "utf8");
  assert.ok([...stickers.matchAll(/id:\s*"st-/g)].length >= 8, "Expected >= 8 stickers");
});

test("Centralized WORLDS registry matches app routes and SW cache", () => {
  const worldsSrc = fs.readFileSync(path.resolve("src/config/worlds.ts"), "utf8");
  const sw = fs.readFileSync(path.resolve("public/sw.js"), "utf8");
  const appCfg = fs.readFileSync(path.resolve("src/config/app.ts"), "utf8");

  const swMatch = appCfg.match(/swCacheVersion:\s*"([^"]+)"/);
  assert.ok(swMatch, "APP_CONFIG must define swCacheVersion");
  assert.ok(sw.includes(swMatch[1]), `sw.js must match APP_CONFIG.swCacheVersion (${swMatch[1]})`);

  const hrefs = [...worldsSrc.matchAll(/href:\s*"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(hrefs.length >= 7, `Expected >= 7 registered worlds, got ${hrefs.length}`);
  for (const href of hrefs) {
    const pagePath = path.resolve(`src/app${href}/page.tsx`);
    assert.ok(fs.existsSync(pagePath), `World route missing page file: ${pagePath}`);
    assert.ok(sw.includes(`"${href}"`), `World route missing from SW precache: ${href}`);
  }
});

test("English i18n dictionary contains zero Gujarati script leaks", () => {
  const i18n = fs.readFileSync(path.resolve("src/data/i18n.ts"), "utf8");
  const guStart = i18n.indexOf("\n  gu: {");
  assert.ok(guStart > 0, "Expected gu dictionary section in i18n.ts");
  const enBlock = i18n.slice(0, guStart);
  assert.ok(!/[\u0A80-\u0AFF]/.test(enBlock), "Found Gujarati characters inside English i18n dictionary!");
});

test("Standard 1 is enabled and Indian English audio provider exists", () => {
  const typesSrc = fs.readFileSync(path.resolve("src/data/types.ts"), "utf8");
  const std1Match = typesSrc.match(/id:\s*"std-1"[\s\S]*?enabled:\s*(true|false)/);
  assert.ok(std1Match && std1Match[1] === "true", "Expected std-1 grade to be enabled");
  const providerSrc = fs.readFileSync(path.resolve("src/lib/audio-provider.ts"), "utf8");
  assert.ok(providerSrc.includes("isIndianEnglishVoice"), "Missing en-IN voice detection helper");
  assert.ok(providerSrc.includes("selectBestVoice"), "Missing selectBestVoice helper");
});

test("Daily Learning Plan defines plans for Nursery, Jr KG, Sr KG, and Std 1 in both mediums", () => {
  const src = fs.readFileSync(path.resolve("src/lib/daily-plan.ts"), "utf8");
  for (const key of ["en-nursery-abc", "en-jr-phonics", "en-sr-cvc", "en-std1-read", "gu-nursery-swar", "gu-jr-vyanjan", "gu-sr-bara", "gu-std1-read"]) {
    assert.ok(src.includes(`"${key}"`), `Missing daily plan task: ${key}`);
  }
  assert.ok(src.includes("getOrderedWorldsForMedium"), "Missing medium-aware world ordering helper");
});

test("Standard 1 curriculum packs exist (Sight words, Opposites, Rhymes, Jodakshar, ₹ Money)", () => {
  const src = fs.readFileSync(path.resolve("src/data/std1.ts"), "utf8");
  for (const exportName of [
    "STD1_SIGHT_WORDS",
    "STD1_EN_OPPOSITES",
    "STD1_RHYMES",
    "STD1_GU_OPPOSITES",
    "STD1_GU_SYNONYMS",
    "STD1_GU_JODAKSHAR",
    "INDIAN_CURRENCY",
    "SHOP_QUESTIONS",
  ]) {
    assert.ok(src.includes(`export const ${exportName}`), `Missing Std 1 pack: ${exportName}`);
  }
});
