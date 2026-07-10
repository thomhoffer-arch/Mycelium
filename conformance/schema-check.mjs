#!/usr/bin/env node
// Minimal, zero-dependency JSON Schema (draft 2020-12) SUBSET validator.
//
// spec/schema/*.schema.json existed as documentation only — nothing in the
// repo ever validated spec/examples/*.example.json against them, so the
// schemas and the hand-maintained MUST-key arrays in conformance/validate.mjs
// could silently diverge from each other and from the examples. This closes
// that gap without adding a runtime dependency (ajv, etc.) — Mycelium's
// stated house rule is zero deps.
//
// Supports exactly the subset the three schemas under spec/schema/ use:
// type (string | array of types, including "null"), required, properties,
// enum, pattern, local $ref (#/$defs/Name only), oneOf, items (for arrays),
// description (ignored). Anything else in a schema is ignored rather than
// rejected — this is a conformance aid for THIS repo's schemas, not a
// general-purpose validator.
//
// Usage:
//   node conformance/schema-check.mjs <schema.json> <instance.json>
//   validateAgainstSchema(schema, instance, rootSchema) -> string[] errors

function typeOf(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value; // 'object' | 'string' | 'number' | 'boolean'
}

function resolveRef(ref, rootSchema) {
  // Only local "#/$defs/Name" refs are supported (the only kind used here).
  const m = /^#\/\$defs\/(.+)$/.exec(ref);
  if (!m || !rootSchema.$defs || !rootSchema.$defs[m[1]]) {
    throw new Error(`Unsupported or unresolvable $ref: ${ref}`);
  }
  return rootSchema.$defs[m[1]];
}

function validateNode(schema, value, path, rootSchema, errors) {
  if (schema.$ref) {
    validateNode(resolveRef(schema.$ref, rootSchema), value, path, rootSchema, errors);
    return;
  }

  if (schema.oneOf) {
    const subErrorSets = schema.oneOf.map((sub) => {
      const subErrors = [];
      validateNode(sub, value, path, rootSchema, subErrors);
      return subErrors;
    });
    if (!subErrorSets.some((e) => e.length === 0)) {
      errors.push(`${path}: matched none of ${schema.oneOf.length} oneOf alternatives (first errors: ${subErrorSets[0].join('; ')})`);
    }
    return; // oneOf branches carry their own type/property checks
  }

  if (schema.type) {
    const allowed = Array.isArray(schema.type) ? schema.type : [schema.type];
    const actual = typeOf(value);
    // JSON Schema "integer" is a number with no fractional part; not needed
    // by these schemas today, but harmless to support.
    const ok = allowed.includes(actual) || (allowed.includes('integer') && actual === 'number' && Number.isInteger(value));
    if (!ok) {
      errors.push(`${path}: expected type ${allowed.join('|')}, got ${actual}`);
      return; // further checks assume the right shape
    }
  }

  if (schema.enum && !schema.enum.includes(value)) {
    errors.push(`${path}: value ${JSON.stringify(value)} not in enum [${schema.enum.join(', ')}]`);
  }

  if (schema.pattern && typeof value === 'string' && !new RegExp(schema.pattern).test(value)) {
    errors.push(`${path}: "${value}" does not match pattern ${schema.pattern}`);
  }

  if (schema.type === 'object' || (value && typeof value === 'object' && !Array.isArray(value) && schema.properties)) {
    for (const key of schema.required || []) {
      if (value == null || !(key in value)) errors.push(`${path}: missing required property "${key}"`);
    }
    for (const [key, subSchema] of Object.entries(schema.properties || {})) {
      if (value && key in value) validateNode(subSchema, value[key], `${path}.${key}`, rootSchema, errors);
    }
  }

  if (schema.type === 'array' && schema.items && Array.isArray(value)) {
    value.forEach((item, i) => validateNode(schema.items, item, `${path}[${i}]`, rootSchema, errors));
  }
}

export function validateAgainstSchema(schema, instance, rootSchema = schema) {
  const errors = [];
  validateNode(schema, instance, '$', rootSchema, errors);
  return errors;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const { readFileSync } = await import('node:fs');
  const [, , schemaPath, instancePath] = process.argv;
  if (!schemaPath || !instancePath) {
    console.error('usage: node conformance/schema-check.mjs <schema.json> <instance.json>');
    process.exit(2);
  }
  const schema = JSON.parse(readFileSync(schemaPath, 'utf8'));
  const instance = JSON.parse(readFileSync(instancePath, 'utf8'));
  const errors = validateAgainstSchema(schema, instance);
  console.log(JSON.stringify({ ok: errors.length === 0, errors }, null, 2));
  process.exit(errors.length === 0 ? 0 : 1);
}
