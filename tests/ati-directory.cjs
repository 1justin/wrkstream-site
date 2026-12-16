const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const env = {};
const cache = new Map();
function load(filename) {
  if (cache.has(filename)) return cache.get(filename);
  const exports = {};
  cache.set(filename, exports);
  const code = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  vm.runInNewContext(code, { exports, process: { env }, require: name => load(path.resolve(path.dirname(filename), name + '.ts')) }, { filename });
  return exports;
}
const moduleData = { exports: load(path.join(root, 'app/agency-technology-index/directory/data.ts')) };
const { products, integrations, filterProducts, directoryEnabled, directoryIsPublic, relatedIntegrations } = moduleData.exports;
const { connectivity, connectivitySources } = load(path.join(root, 'app/agency-technology-index/directory/connectivity.ts'));
const expected = {
  agencyzoom: 'ATI-118', canva: 'ATI-051', elevenlabs: 'ATI-007', ezlynx: 'ATI-001',
  harboriq: 'ATI-004', hawksoft: 'ATI-003', higgsfield: 'ATI-008', highlevel: 'ATI-005',
  hubspot: 'ATI-006', insuredmine: 'ATI-066', outmarket: 'ATI-002', zapier: 'ATI-158',
  'applied-epic': 'ATI-174', ams360: 'ATI-111', qqcatalyst: 'ATI-116', 'partner-platform': 'ATI-112',
  agencybloc: 'ATI-115', 'better-agency': 'ATI-117', 'momentum-amp': 'ATI-113',
  'agency-revolution': 'ATI-041', levitate: 'ATI-048', clientcircle: 'ATI-045',
  'lightspeed-voice': 'ATI-081', ringcentral: 'ATI-034', jotform: 'ATI-031', 'ivans-exchange': 'ATI-161',
};
assert.deepEqual(Object.fromEntries(products.map(p => [p.slug, p.id])), expected);
assert.equal(new Set(products.map(p => p.id)).size, 26);
assert.deepEqual(Array.from(products, p => p.name), Array.from(products, p => p.name).sort((a, b) => a.localeCompare(b)));
assert.equal(filterProducts('  GOHIGHLEVEL  ')[0].id, 'ATI-005');
assert.equal(filterProducts('', 'policies').length, 8);
assert.equal(filterProducts('NowCerts')[0].id, 'ATI-113');
assert.equal(filterProducts('Applied Systems Epic')[0].id, 'ATI-174');
assert.equal(filterProducts('', 'communications').length, 2);
assert.equal(filterProducts('', 'marketing').length, 3);
assert.equal(filterProducts('', 'marketing', 'insurance').length, 2);
assert.equal(filterProducts('', 'marketing', 'general')[0].id, 'ATI-048');
assert.equal(filterProducts('', 'intake').length, 1);
assert.equal(filterProducts('', 'content', 'general').length, 3);
assert.equal(filterProducts('no-match-here').length, 0);
assert.equal(integrations.length, 3);
assert.deepEqual(Object.keys(connectivity).sort(), Object.values(expected).sort());
assert.equal(moduleData.exports.CHECKED_LABEL, 'Second half of 2026');
for (const p of products) {
  assert(p.sources.length && p.priceLimits && p.limits);
  assert(relatedIntegrations(p).every(i => i.productIds.includes(p.id)));
  const profile = connectivity[p.id];
  assert(profile.summary && profile.setup && profile.connections.length);
  for (const capability of [profile.api, profile.mcp]) {
    assert(capability.status && capability.detail && capability.sources.length);
  }
  assert.equal(connectivitySources(profile).length, new Set(connectivitySources(profile).map(s => s.url)).size);
  for (const price of p.prices) {
    assert(Number.isFinite(price.amount) && price.amount >= 0);
    assert(price.unit && price.basis && price.source.url);
    if (price.calculated) assert(price.note && /calculat/i.test(price.basis));
  }
}
for (const i of integrations) {
  assert(i.supported && i.unresolved && i.sources.length);
  assert(i.productIds.every(id => products.some(p => p.id === id)));
}
assert.match(connectivity['ATI-007'].mcp.status, /Official server/);
assert.match(connectivity['ATI-007'].mcp.detail, /other direction/);
assert.match(connectivity['ATI-004'].connections[0].route, /File import/);
assert.match(connectivity['ATI-002'].setup, /Lite.*Enterprise/);
const urls = [...products.flatMap(p => [p.official, ...p.sources.map(s => s.url), ...p.prices.map(price => price.source.url), ...connectivitySources(connectivity[p.id]).map(s => s.url)]), ...integrations.flatMap(i => i.sources.map(s => s.url))];
for (const url of urls) {
  const parsed = new URL(url);
  assert.equal(parsed.protocol, 'https:');
  assert(!/notion|github|localhost|127\.0\.0\.1/i.test(parsed.hostname));
}
assert.equal(directoryEnabled(), false);
env.ATI_DIRECTORY_PREVIEW = '1';
assert.equal(directoryEnabled(), true);
env.VERCEL_ENV = 'production';
assert.equal(directoryEnabled(), true);
assert.equal(directoryIsPublic(), true);
env.VERCEL_ENV = 'preview';
assert.equal(directoryEnabled(), true);
env.ATI_DIRECTORY_PREVIEW = '0';
assert.equal(directoryEnabled(), true);
assert.equal(directoryIsPublic(), false);
env.VERCEL_ENV = 'development';
assert.equal(directoryEnabled(), false);
console.log('ATI directory: product identities, filters, pricing provenance, integration references and preview visibility passed.');
