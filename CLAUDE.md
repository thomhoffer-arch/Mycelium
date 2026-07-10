# Mycelium — the open connective network for AEC data

## What this is

The open interoperability standard ("the Connective Spine") + reference
connector ecosystem for AEC/BIM data: a shared record shape — **identity ·
freshness · provenance** — so fragmented construction data sources (Revit
model, clash detection, ERP/finance, BCF inspection) can be joined across
tools without a central hub. Apache-2.0, zero runtime dependencies
(`node:crypto` / `node:fs` only), pure Node.js ESM (`.mjs`).

**Mycelium Studio is the private orchestrator built on this open substrate —
it is the `Loam` repo.** Git history here shows a deliberate scrub ("Rename
Loam to Mycelium Studio on the public site", "Scrub internal 'Loam' name
from public repo") — the two names refer to the same thing in different
audiences. `lib/provenance.mjs` documents this directly: "Mycelium Studio's
production ledger lives at `orchestrator/src/core/ledger.js` in the private
repo; both produce the same on-disk format and verify against each other."
When working across both repos, keep the public/private naming split
intact — don't leak "Loam" into anything under `site/` or public-facing docs.

**PDRA** is referenced as a commercial superset that may implement the same
contract but ships separately (`README.md`, `connectors/README.md`, spec
worked examples use `"source":"pdra"`). **ClashControl** is the clash
connector (`connectors/README.md`; `test/provenance.test.mjs` uses
`source: 'clashcontrol'`). Both are separate repos in the same account.

## Layout

```
spec/         The Connective Spine contract (identity · freshness · provenance), v0.1
              — prose (connective-spine.md) + JSON Schemas (spec/schema/) + examples (spec/examples/)
conformance/  Zero-dependency validators so a connector can self-certify:
              validate.mjs (MUST-key + join-key checks), schema-check.mjs (validates
              spec/examples/ against spec/schema/ — a JSON Schema draft-2020-12 SUBSET
              validator, not general-purpose; see its file header for exactly what it supports)
connectors/   How to build a connector: templates + a runnable reference connector
              + three runnable examples (email, erpnext, bcf)
hub/          REGISTRY.md — the connector index — + lint-registry.mjs to keep it honest
lib/          Reference implementations: orchestrator.mjs (join + freshness guard),
              provenance.mjs (hash-chained append-only ledger), spine-adapter.mjs,
              derive-ifc-guid.mjs (Revit UniqueId → IFC GlobalId — the JS twin of the
              C# algorithm in RevitSync/PDRA)
packages/     Publishable units: mycelium-sdk (bundles conformance + adapter + ledger +
              GUID derivation), bcf-api (canonical BCF-topic → spine mapping, vendored
              into each BCF connector rather than shared as a dependency — deliberate,
              see the file header for the "vendored canonical mapping" house rule)
site/         Static GitHub Pages site — hardened CSP, vendored JS (no CDN scripts)
```

## Conventions

- **Prose and schema must agree.** `spec/connective-spine.md` and the
  matching `spec/schema/*.schema.json` are edited together — never one
  without the other. `test/schema-check.test.mjs` validates
  `spec/examples/*.example.json` against the schemas, but does NOT check
  the prose against either; that's still a human review responsibility.
- **Contract semver, not code semver.** Versions the *contract*: additive
  change (new optional key/edge type/example) → minor; breaking change
  (removing/renaming a MUST key, changing shape or join semantics) → major
  + documented migration. See `CONTRIBUTING.md`.
- **Actors are always pseudonymous.** Every `actor` field (provenance
  events, identity records) must match `^(human|agent|service|did):` —
  enforced in both `lib/provenance.mjs` and `conformance/validate.mjs`.
  Never a raw PII identifier.
- **A connector self-certifies by running, not just validating a sample.**
  `ci.yml` executes every connector in `connectors/*/connector.mjs` and
  feeds its output through the same conformance checks a third party would
  run. If you add a connector, wire it into `ci.yml` the same way.
- **GlobalId (IFC) / UniqueId (Revit) is the universal cross-tool join
  key** — the same convention RevitSync, PDRA, and ClashControl all use.
  `lib/derive-ifc-guid.mjs` is this repo's implementation; keep it in sync
  with the C# algorithm (`ClashControlConnector/src/Core/GlobalIdEncoder.cs`,
  `RevitSync/ifc2ifc-reference/`) if either changes — there's no shared
  test-vector file linking them yet (a known gap, not yet automated).

## Known drift (surfaced, not hidden)

`connectors/README.md` and `hub/REGISTRY.md` disagree on naming/org
conventions in a few places (old `clashcontrol-io/connective-spine` org
reference, a `CONNECTORS.md` pointer that doesn't exist in this repo,
`mycelium-connector-<source>` vs. `mycelium-for-<tool>` naming). Reconcile
opportunistically when touching either file — not urgent enough to block
other work, but don't let it get worse.

## CI

`.github/workflows/ci.yml` runs on every push/PR: the conformance sample,
every connector self-certifying, the provenance hash-chain round-trip test,
the GUID derivation test, `hub/lint-registry.mjs` against the real
`hub/REGISTRY.md`, `schema-check.test.mjs` (spec examples vs. schemas), and
the orchestrator join/freshness-guard test. Tests are hand-rolled
`node:assert` scripts run directly (`node test/*.test.mjs`), not a test
framework — keep new tests in that style for consistency.
