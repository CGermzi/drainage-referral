// Run before every publish:  node test/check.mjs
// Checks every area's own answer, and the wrong answers found on 29 Dec 2026 so a new export can't bring them back.
import fs from "node:fs";
import assert from "node:assert/strict";

const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const code = html.slice(html.indexOf("/* drainage:start */"), html.indexOf("const $ = id"));
const A = new Function(`const BORDER_ASK = "border";${code}; return { drainLookup, drainIndex, DRAIN_DATA, DRAIN_PATH, PATH_NAME };`)();
const codes = t => [...new Set(A.drainLookup(t).paths.flatMap(P => P.areas.map(a => a.code)))].sort().join("+");
const asks = t => A.drainLookup(t).asks.join(" ");

const rows = A.DRAIN_DATA.split("\n").map(l => l.split("|"));
assert(rows.length > 1300, "areas went missing");
for (const r of rows) {
  assert.equal(r.length, 5, "wrong number of columns: " + r.join("|"));
  assert(r[0].trim() && r[2].trim(), "no name or source: " + r.join("|"));
  assert(!/[^eib]/.test(r[3]), "unknown flag: " + r.join("|"));
  for (const c of r[1].split("+")) {
    assert(A.PATH_NAME[A.DRAIN_PATH[c]], "unknown hospital: " + r.join("|"));
    assert(codes(r[0]).split("+").includes(c), `"${r[0]}" typed in full doesn't give ${c}`);
  }
}

const want = {
  "Site B": "KDH", "Site C": "KDH", "12 Site C, Khayelitsha": "KDH", "Site 5": "NSH",          // was Doornbach, New Somerset
  "Duynefontein": "", "Duinefontein": "HEC",                                                   // was Duinefontein (Manenberg side)
  "Vredenberg - Somerset West": "HBH", "Helderberg Village": "HBH", "La Montagne": "HBH", "Vredenzicht": "HBH",   // was Karl Bremer
  "Vredenberg": "KBH", "Vredenberg, Bellville": "KBH",
  "Silvertown": "GSH+KDH", "Silvertown Athlone": "GSH", "Silvertown Khayelitsha": "KDH", "SST Section": "KDH",    // was Khayelitsha only
  "Wimbledon Est.": "ERH", "Burgundy Est": "KBH", "Sonnestraal": "KBH",
  "Goodwoord": "KBH", "Hannover Park": "GSH", "Mitchells plane": "MPH", "Philipi": "MPH", "7784": "KDH", "NY 74": "HEC", "Bloemfontein": "",
};
for (const [t, c] of Object.entries(want)) assert.equal(codes(t), c, `"${t}"`);
assert.match(asks("Goodwoord"), /Read "goodwoord" as Goodwood/);
assert.match(asks("Vredenburg"), /Similar name: Vredenberg/);
assert.match(asks("Silvertown"), /Ask which part/);
console.log(`OK: ${rows.length} areas and ${Object.keys(want).length} special cases`);
