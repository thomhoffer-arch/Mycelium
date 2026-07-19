# Part III — Accountable Identity and Grounding

*A persistent world-model is only as trustworthy as its ability to say that two observations, from
sources that share no schema and are mutually unaware, refer to the same real-world thing. This part
states that grounding problem as theory — a falsifiable design principle for any accountable fabric, not
a status report on any system.*

## 17. The grounding problem

A world-model accumulates observations from sources never designed to agree: a structural record keyed by
an internal identifier, a financial record keyed by a code, a free-text record keyed by nothing, an event
log keyed by yet another identifier. No global schema unifies them; an attribute that looks shared (a
category, a location label) is often shared by many distinct things, while the truly discriminating
attribute appears in only some sources. Any fabric wanting one coherent world-model rather than
disconnected fragments must decide, from evidence alone, that observation *a* from source *X* and
observation *b* from source *Y* denote the same entity.

Two families answer this. **Probabilistic record linkage** [FS69, SPLINK] scores candidate pairs on
shared or similar attributes, thresholds, and merges — optimising *recall*. **Deterministic linkage**
merges only on an exact match against a narrow, discriminating key — optimising *precision and
auditability* at recall's expense. The trade is well stated in the record-linkage literature [DUS14]:
deterministic where a false match is costly and must be explainable; probabilistic where completeness
matters more than any single decision being defensible.

CFA takes a position **for the case that matters to an acting fabric**: wherever the fabric's beliefs
license consequential action — a payment, a physical change, an instruction acted on — a false merge is
not a recall statistic to be tuned away later but a wrong action already taken. Under that condition,
deterministic identity should be the default, and any similarity-based or learned signal should be
demoted to a *proposal* a human (or an independently precision-verified process) approves before it
affects identity — never a silent automatic merge. This is a design principle, not a universal law: a
fabric where a missed match costs more than a false one (exploratory search, recommendation) may
rationally invert the trade, and should say so explicitly rather than inherit determinism by default.

**One honesty this revision adds:** exact identifiers buy *determinism*, not *correctness*. A globally
unique key is reproducibly matchable, but the source that emitted it can still be wrong — a mistyped code,
a duplicated identifier, a copy-paste across records. Deterministic identity guarantees that the *same
evidence yields the same graph*; it does not guarantee the evidence was true. An accountable fabric must
therefore treat even exact-key merges as revisable in light of a later correction (§19), not as
infallible.

## 18. A structural theorem: order-independence for free

The Swoosh framework [BEN09] treats match and merge as black boxes and asks when entity resolution has a
single, order-free answer. Its answer is four properties — **I**dempotence, **C**ommutativity,
**A**ssociativity, **R**epresentativity (a merge never hides a match its parts would have made), or ICAR
— and a theorem: when they hold, the result is finite, unique, and independent of processing order.

The design principle follows: **if identity is a closed set of exact-match keys, and merge is lossless
set-union over co-occurring keys — never collapsed into a lossy representative — then match and merge
satisfy ICAR by construction.** Set-union is trivially idempotent, commutative, and associative; and
because every component retains every member key, a later exact match against any retained key still
unions correctly, so representativity holds without separate argument. The general-case pathology Swoosh
names for similarity-merge (**G-Swoosh** — a merge synthesising new matchable values, blowing up
combinatorially) cannot arise, because lossless set-union synthesises nothing.

Two boundary conditions keep the theorem honest. **The key set must stay closed:** admit one fuzzy or
merely-probable key into the exact-match identity set and transitivity — the property the theorem depends
on — can break, since two things each resembling a third need not resemble each other. Promotion of a
signal from a grouping key (which links without merging) to an identity key must be a deliberate, reviewed
step. **Retraction is not covered by the base theorem:** Swoosh's world is monotone, and un-merging is a
different operation. A fabric supporting retraction needs explicit, separate accounting for what a
retraction can and cannot undo — and must say so honestly when a retraction cannot fully take effect
because other still-standing evidence continues to connect the pair.

## 19. Accountability, and the alternatives it rejects

Order-independence answers "does the fabric reach the same graph regardless of evidence order?" It does
not answer "can a human trust and defend any single edge?" That needs its own principle: **every merge,
and every reversal, should be a discrete, attributable event** — who or what asserted it, when, on what
evidence — rather than an anonymous mutation of shared state. "Why does the fabric believe *X* and *Y* are
the same" should be answerable by pointing at a record, not by re-running an opaque score and hoping it
reproduces. Held to that standard, several shortcuts fail, and it is worth stating why as design guidance:

- **Auto-merge on a similarity threshold** is retroactively unstable *when the threshold and scorer are
  unversioned* — silently recalibrating the threshold or retraining the scorer changes which past pairs
  would have merged, with no record of the change [LIN20]. The precise objection is **silent, uncontrolled
  revision**, not learning as such: a threshold decision whose scorer version, threshold value, and input
  are all frozen and logged at decision time *is* auditable and replayable, and CFA does not forbid it.
  What it forbids is a merge whose basis cannot be reconstructed because the function that produced it has
  since moved underneath the record.
- **Hashing surrogate keys** solves nothing about key drift (a changed key hashes differently) and adds
  opacity; the remedy is an explicit, dated, human-approved *equivalence record* between drifted keys
  [VOS17].
- **Phonetic/fuzzy normalisation** collapses genuinely distinct values — an unauthorised auto-merge in a
  normalisation costume — and is meaningless for identifiers with no phonetic structure.
- **Voting or averaging fusion** is provably wrong under source *copying*, where "independent" sources
  derive from one origin and voting counts that origin repeatedly [DBS09]; averaging additionally mints a
  value nobody asserted.
- **Learned trust weights** ("source X is 0.83 reliable this quarter" [LI16]) are unsafe *as a live,
  continuously-reassigned input to an irreversible merge* — but they too become admissible once **frozen,
  versioned, and governed**: a trust weight fixed at a released model version, recorded with the decision,
  and changed only through a reviewed promotion is an approvable rule, not a moving number no human can
  sign off on. Where that governance is absent, a deterministic human-set priority with a recency tiebreak
  captures the operational value without it.

The unifying principle is therefore not "never learn" but **never let an unversioned, silently-revised
function write an irreversible identity-merge**. Learned and probabilistic signals are legitimate ways to
*find candidates worth attention*, and — when frozen, versioned, reversible, and attributable — may even
earn calibrated autonomy over time (§14a). What the accountable core requires is that every merge remain
reconstructable and reversible, whoever or whatever proposed it. The action law (§14a) is the same
discipline in time: **propose → decide → approve → calibrate**, with autonomy a privilege that grows only
as measured precision earns it.

## 20. Falsifiable predictions and open questions

- **P-I1 (order-independence).** A fabric whose identity-merge is lossless set-union over a closed
  exact-match key set resolves to the identical entity partition under any replay order of the same
  evidence — variance zero, by construction. Non-zero variance under replay falsifies either the
  closedness of the key set or the losslessness of the merge, and is a defect to report, not to tune away.
- **P-I2 (the accountability/recall trade is measurable).** Demoting similarity signals to a propose-only
  rail produces a measurable gap between *candidate recall* (what the signals surface) and *approved
  recall* (what is confirmed). Its size is an empirical question a paper making this choice should report
  honestly rather than assume negligible.

Open questions: is there a principled, domain-general bound on false-merge cost past which probabilistic
linkage becomes the *correct* default? Can the propose-only boundary relax for low-stakes domains without
losing the ICAR guarantee, and what does the relaxed guarantee become? And how should an exact-key merge
be revised when a later correction shows the source evidence itself was wrong (§17)?

---
