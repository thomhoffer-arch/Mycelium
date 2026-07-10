#!/usr/bin/env node
// Conformance validator tests — the checker must enforce every MUST in spec §7, including the
// conditional modelInstanceId rule: a record carrying a model-derived key (uniqueId/ifcGuid)
// MUST name its document instance, or joins could silently cross copies (the exact field
// failure the spec's publish note documents). Non-model sources may omit it.
import assert from 'node:assert/strict';
import { checkConformance, SPINE_VERSION } from '../conformance/validate.mjs';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

// A fully conformant model-derived sample passes.
const ok = checkConformance({
  identity: { source: 'pdra', sourceLocalId: '4071989', projectKey: 'demo', modelInstanceId: 'verguid-1', uniqueId: 'u-1' },
  freshness: { source: 'pdra', revisionId: 'r58', confidence: 'live' },
});
assert.equal(ok.conformant, true, JSON.stringify(ok.errors));
assert.equal(ok.spineVersion, SPINE_VERSION);

// MUST-keys: each missing identity key is named.
const bare = checkConformance({ identity: {}, freshness: {} });
assert.equal(bare.conformant, false);
for (const k of ['source', 'sourceLocalId', 'projectKey']) {
  assert.ok(bare.errors.some((e) => e.includes(`identity.${k}`)), `names missing ${k}`);
}

// modelInstanceId is REQUIRED when a model-derived key is present…
for (const modelKey of ['uniqueId', 'ifcGuid']) {
  const r = checkConformance({
    identity: { source: 's', sourceLocalId: '1', projectKey: 'p', [modelKey]: 'x' },
    freshness: { source: 's', revisionId: 'r', confidence: 'live' },
  });
  assert.equal(r.conformant, false, `${modelKey} without modelInstanceId must fail`);
  assert.ok(r.errors.some((e) => e.includes('modelInstanceId') && e.includes(modelKey)), 'the error names both keys');
}

// …and NOT required for non-model sources (cost/mail/ERP shapes join on classification etc.).
const nonModel = checkConformance({
  identity: { source: 'erp', sourceLocalId: 'po-1', projectKey: 'p', workPackage: 'PO-8841' },
  freshness: { source: 'erp', revisionId: 'etag-9', confidence: 'snapshot' },
});
assert.equal(nonModel.conformant, true, JSON.stringify(nonModel.errors));

// Join-key floor: a record with only the MUST triple is not joinable.
const noJoin = checkConformance({
  identity: { source: 's', sourceLocalId: '1', projectKey: 'p' },
  freshness: { source: 's', revisionId: 'r', confidence: 'live' },
});
assert.equal(noJoin.conformant, false);
assert.ok(noJoin.errors.some((e) => e.includes('join key')));

// Freshness: the full enum (live | snapshot | derived) is accepted; junk is not; a missing stamp is named.
for (const c of ['live', 'snapshot', 'derived']) {
  const r = checkConformance({
    identity: { source: 's', sourceLocalId: '1', projectKey: 'p', classification: '22.20' },
    freshness: { source: 's', revisionId: 'r', confidence: c },
  });
  assert.equal(r.conformant, true, `confidence '${c}' is valid: ${JSON.stringify(r.errors)}`);
}
assert.ok(checkConformance({
  identity: { source: 's', sourceLocalId: '1', projectKey: 'p', classification: '22.20' },
  freshness: { source: 's', revisionId: 'r', confidence: 'weird' },
}).errors.some((e) => e.includes('confidence')));
assert.ok(checkConformance({ identity: { source: 's', sourceLocalId: '1', projectKey: 'p', classification: 'c' } })
  .errors.some((e) => e.includes('freshness stamp')));

// Pseudonymous actor rule.
assert.ok(checkConformance({
  identity: { source: 's', sourceLocalId: '1', projectKey: 'p', classification: 'c', actor: 'Jan Jansen' },
  freshness: { source: 's', revisionId: 'r', confidence: 'live' },
}).errors.some((e) => e.includes('actor')));

// The repo's own sample MUST be conformant — it is the copy-paste starting point for connector authors.
const sample = JSON.parse(readFileSync(join(here, '../conformance/sample.json'), 'utf8'));
const sampleResult = checkConformance(sample);
assert.equal(sampleResult.conformant, true, `conformance/sample.json must pass its own validator: ${JSON.stringify(sampleResult.errors)}`);

console.log('conformance.test.mjs: all assertions passed');
