# Part IV — Memory as a Differentiated Substrate

*Biology evolved several memory systems because the tasks memory serves have conflicting requirements —
fast vs. stable, ordered vs. summarised, quickly-learned vs. instantly-executed [KUM16]. A persistent
fabric inherits the same requirement. This part states the resulting policies as theory. Note carefully:
these are **four logical retention policies**, not necessarily four physical stores — one substrate may
implement several policies, or one policy span several stores; the claim is about the policies a fabric
must provide, not its storage layout.*

## 21. Why one policy is not enough

A single retention rule cannot simultaneously satisfy conflicting demands: an ordered record must never
reorder or overwrite; a working estimate must update on every observation without unbounded history; a
settled understanding must stay stable against noise yet be correctable by better evidence; a learned
skill must generalise across many instances while adapting to genuine drift. Several of these are in
direct tension (never-overwrite vs. update-on-every-observation; stay-stable vs. be-correctable), so a
fabric serving all from one policy either drops a guarantee where it is needed or pays to treat every
fast-changing estimate as permanent. Differentiated memory is, on this account, not redundancy but a
consequence of incompatible requirements.

## 22. Four logical policies, and forgetting as first-class and accountable

- **Episodic policy** — an ordered, append-only, ideally tamper-evident record of what happened, when,
  and attributed to whom. Its defining property is that it *does not forget by silent deletion*; it may be
  rolled up or cryptographically anchored for efficiency, but the sequence is authoritative. This is the
  audit trail every identity decision and belief revision (Part III) must trace back to.
- **Semantic policy** — the current-best-understanding per entity, updated as better observations arrive.
  The naive rule is *newest-supersedes-older*, but **"newest" is not always "best."** Recency is one
  signal among several: source *authority* (a surveyed measurement outranks a hallway estimate), *event
  time* vs. *ingestion time* (when the fact became true, not when the fabric heard it), and *provenance*
  (an independent observation outweighs a copy) all bear on which value should win. The policy is
  therefore a *deciding survivorship rule* — authority, then event-time, then recency, with an explicit
  surfaced *conflict* state when they disagree — never a blind "last write wins."
- **Working policy** — fast-changing, short-horizon state (what is open now, what is being attended to),
  best kept *derived* — recomputed cheaply from the other policies plus live signal rather than stored as
  its own source of truth — so forgetting is automatic, falling out of the next recomputation.
- **Procedural policy** — accumulated skill (weights, thresholds, learned associations), slow to update
  but fast to apply. Its natural forgetting rule is *recency-weighted decay*, kept symmetric so a
  correction fades at the same rate as the evidence it corrected, converging toward the prior as stale
  evidence fades.

The central obligation: **forgetting must be an intentional, per-policy rule, not an accident of a line
cap or a disk limit — and must never erase accountability.** A fabric may stop *surfacing* a conclusion
while the episodic record of the evidence that produced it remains, so any forgotten conclusion is
reconstructable. This is stronger than the forgetting studied in continual learning — elastic weight
consolidation and related regularisers [KIR17], complementary learning systems theory [KUM16] — which
target *not losing predictive performance*, not an unbroken evidentiary chain.

**One tension this revision names rather than hides:** "the episodic record is permanent" collides with
data-protection law. A right-to-erasure request, or a legal duty to delete, cannot be answered by an
append-only log that never forgets. The resolution is that permanence is a property of the
*accountability structure*, not of every byte: **redaction must be cryptographically compatible with the
audit trail.** Standard constructions — storing a salted hash or commitment in the chain while the
plaintext lives in a separately erasable store, so deleting the plaintext (crypto-shredding) leaves the
chain verifiable but the personal data unrecoverable — let a fabric honour erasure *and* keep the record
tamper-evident. A CFA realisation handling personal data must provide this; "never deletes" is a
requirement on the *hash chain's integrity*, not a licence to retain regulated content forever.

## 23. Falsifiable predictions and open questions

- **P-M1 (tiered decay beats flat caps).** A per-policy decay tuned to each policy's update frequency
  shows a measurably lower stale-belief rate than one flat retention cap across all of them.
- **P-M2 (procedural decay is load-bearing).** Disabling procedural recency decay produces measurable
  calibration drift over a bounded horizon — a corollary of H (§13): a policy that never forgets stale
  skill is one self-maintenance cannot repair.
- **P-M3 (the deciding survivorship rule matters).** A semantic policy that resolves conflicts by
  authority/event-time/provenance rather than recency alone shows a measurably lower false-confidence rate
  on contested entities than a newest-wins policy.

Open questions: is a four-policy taxonomy complete, or is a fifth *meta-memory* policy — a record of what
has been forgotten and when — needed for full accountability? Can per-entity decay rate be learned without
weakening accountability-preservation? And what is the right unit of "supersede" when partial observations
of one entity arrive out of order across sources — does it inherit ICAR's guarantees (§18) or need its own?

---
