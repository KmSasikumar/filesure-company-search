import { readFileSync } from "node:fs";
import assert from "node:assert";

const src = readFileSync(new URL("../data.js", import.meta.url), "utf8");
const window = {};
eval(src.replace("window.COMPANIES", "window.COMPANIES"));
const companies = window.COMPANIES;

assert.ok(companies.length >= 20, `need >=20 companies, got ${companies.length}`);
const cins = new Set();
for (const c of companies) {
  for (const f of ["name","cin","status","incorporated","type","roc","address","city","state","industry"])
    assert.ok(c[f] && String(c[f]).trim(), `${c.name} missing ${f}`);
  assert.match(c.cin, /^[LU]\d{5}[A-Z]{2}\d{4}(PLC|PTC)\d{6}$/, `${c.name} bad CIN ${c.cin}`);
  assert.ok(!cins.has(c.cin), `duplicate CIN ${c.cin}`); cins.add(c.cin);
  assert.ok(Array.isArray(c.directors) && c.directors.length >= 2, `${c.name} needs >=2 directors`);
  assert.match(c.incorporated, /^\d{1,2} [A-Z][a-z]{2} \d{4}$/, `${c.name} bad date`);
  // CIN year must match incorporation year
  assert.equal(c.cin.slice(8, 12), c.incorporated.slice(-4), `${c.name} CIN year != incorporation year`);
}
// file:// safety: no modules, no fetch in shipped JS
for (const f of ["script.js", "data.js"]) {
  const code = readFileSync(new URL("../" + f, import.meta.url), "utf8");
  assert.ok(!/\bfetch\s*\(|^\s*import\s|type="module"/m.test(code), `${f} must work from file://`);
}
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
assert.ok(html.includes("Where this data comes from"), "on-page source note missing");
assert.ok(html.includes('src="data.js"') && html.includes('src="script.js"') && html.includes('href="style.css"'));
console.log(`OK ${companies.length} companies, all fields, CIN format, >=2 directors, file:// safe`);
