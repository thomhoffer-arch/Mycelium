#!/usr/bin/env node
// Smoke tests for the Revit UniqueId → IFC GlobalId derivation.
// We assert: (a) the output is a syntactically valid IFC GlobalId
// (22 chars from the IFC base-64 alphabet); (b) it's deterministic for a
// given input; (c) it changes when the ElementId portion changes (so the
// XOR step is wired up); (d) invalid input is rejected.
import assert from 'node:assert/strict';
import { deriveIfcGuid } from '../lib/derive-ifc-guid.mjs';

const IFC_GUID = /^[0-9A-Za-z_$]{22}$/;

const uid1 = 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee-00000001';
const uid2 = 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee-00000002';

const g1 = deriveIfcGuid(uid1);
const g2 = deriveIfcGuid(uid2);

assert.match(g1, IFC_GUID, `g1 not a valid IFC GlobalId: ${g1}`);
assert.match(g2, IFC_GUID, `g2 not a valid IFC GlobalId: ${g2}`);
assert.equal(g1, deriveIfcGuid(uid1), 'derivation must be deterministic');
assert.notEqual(g1, g2, 'different ElementId must produce different IfcGuid');

assert.throws(() => deriveIfcGuid('not-a-uniqueid'), /invalid Revit UniqueId/);
assert.throws(() => deriveIfcGuid(''), /invalid Revit UniqueId/);

// Cross-repo conformance vectors, shared verbatim with
// ClashControlConnector/tests/ClashControlConnector.Tests/GlobalIdEncoderTests.cs
// (GlobalIdEncoder.FromUniqueId). Both implementations were independently
// cross-checked against Autodesk's own open-source Revit.IFC.Export
// GUIDUtil.ConvertToIFCGuid and IfcOpenShell's ifcopenshell.guid.compress
// before landing — this pair of test files is what keeps them from
// silently re-diverging (Connector's prior implementation did diverge,
// undetected, until this cross-check surfaced it). If you change either
// implementation, update both files with matching vectors.
const sharedVectors = [
  ['aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee-00000001', '2gggggkxlCpDtTxkxkxkxl'],
  ['12345678-1234-5678-9abc-def012345678-0004d2a1', '0ID5Pu4ZHMU9gytl0IC8JP'],
  ['b1e3cc7c-7430-4ede-a6e3-d3ce4bdfc342-003e2235', '2nuynyT31EtgRZqyvBuU5t'],
  ['00000000-0000-0000-0000-000000000000-00000000', '0000000000000000000000'],
  ['ffffffff-ffff-ffff-ffff-ffffffffffff-ffffffff', '3$$$$$$$$$$$$$$$y00000'],
  ['4f2c8a91-6b3d-4e77-9c1a-8f5e2d3b7a90-00001a2b', '1FB8gHQprETvmQZrujEs2x'],
];
for (const [uid, expected] of sharedVectors) {
  assert.equal(deriveIfcGuid(uid), expected, `shared vector mismatch for ${uid}`);
}

console.log(JSON.stringify({ ok: true, uid1, g1, uid2, g2, sharedVectorsChecked: sharedVectors.length }, null, 2));
