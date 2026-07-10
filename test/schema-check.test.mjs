#!/usr/bin/env node
// Validates every spec/examples/*.example.json against its matching
// spec/schema/*.schema.json. Before this test, the schemas were pure
// documentation — nothing checked them against the examples they're meant
// to describe, or against conformance/validate.mjs's separate hand-written
// MUST-key checks, so all three could silently drift from each other.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateAgainstSchema } from '../conformance/schema-check.mjs';

const PAIRS = ['identity-record', 'freshness-stamp', 'provenance-event'];

function load(rel) {
  return JSON.parse(readFileSync(new URL(`../${rel}`, import.meta.url), 'utf8'));
}

for (const name of PAIRS) {
  const schema = load(`spec/schema/${name}.schema.json`);
  const instance = load(`spec/examples/${name}.example.json`);
  const errors = validateAgainstSchema(schema, instance);
  assert.deepEqual(errors, [], `spec/examples/${name}.example.json must satisfy spec/schema/${name}.schema.json: ${errors.join('; ')}`);
}

// Negative cases — confirm the validator actually has teeth, not just a
// pass-through. Each of these must be an instance the real schema rejects.
const identitySchema = load('spec/schema/identity-record.schema.json');
assert.notEqual(
  validateAgainstSchema(identitySchema, { source: 'pdra', sourceLocalId: '1' }).length, 0,
  'missing projectKey must fail identity-record schema'
);
assert.notEqual(
  validateAgainstSchema(identitySchema, { source: 123, sourceLocalId: '1', projectKey: 'demo' }).length, 0,
  'non-string source must fail identity-record schema'
);
assert.notEqual(
  validateAgainstSchema(identitySchema, {
    source: 's', sourceLocalId: '1', projectKey: 'demo',
    classification: [{ system: 'NL-SfB' }], // missing required "code"
  }).length, 0,
  'classification missing "code" must fail identity-record schema'
);

const provenanceSchema = load('spec/schema/provenance-event.schema.json');
assert.notEqual(
  validateAgainstSchema(provenanceSchema, { source: 's', action: 'a', ts: 't', result: 'not-a-real-result' }).length, 0,
  'invalid result enum must fail provenance-event schema'
);
assert.notEqual(
  validateAgainstSchema(provenanceSchema, { source: 's', action: 'a', ts: 't', result: 'executed', actor: 'not-pseudonymous' }).length, 0,
  'non-pseudonymous actor must fail provenance-event schema'
);

const freshnessSchema = load('spec/schema/freshness-stamp.schema.json');
assert.notEqual(
  validateAgainstSchema(freshnessSchema, { source: 's', revisionId: 'r', confidence: 'maybe' }).length, 0,
  'invalid confidence enum must fail freshness-stamp schema'
);

console.log(JSON.stringify({ ok: true, checked: PAIRS.length, negativeCasesPassed: 6 }, null, 2));
