# Part V — CFA-0: A Reference Specification

*This part specifies what a conformant **CFA-0** — a bounded, accountable software realisation on
conventional hardware — must provide, stated **technology-neutrally**: capabilities and invariants, not a
description of any particular system's modules. A companion implementation paper describes one concrete
realisation, its mechanisms, and its instrumentation; nothing here reports what that or any system
measures. The point of a reference specification is that two independent implementations could each claim
conformance and be checked against the same criteria.*

## 24. Required capabilities

A conformant CFA-0 provides the following. They are tagged by profile (§3a): **[Core]** capabilities are
required of *any* CFA; **[Accountable]** capabilities are required of this reference realisation, whose
domain demands defensible decisions, but a low-stakes CFA could omit or weaken them and still be a CFA.
The distinction matters: a reviewer should not read the Accountable choices below — exact-key identity,
the four specific memory policies, auto-discovered regions, calibrated autonomy — as claims about the
universal paradigm. They are one profile's commitments.

1. **[Core] A persistent world-model** — a typed graph of entities and relations, derived continuously from an
   append-only event record rather than held as static weights, whose relations strengthen on
   confirmation, weaken on contradiction, and decay when unused. (Principles 1, 8.)
2. **[Core] Continuous operation** — a long-running process that maintains state between interactions and resumes
   from a checkpoint on restart rather than rebuilding from scratch. (Principle 1.)
3. **[Accountable] Bounded-instrument reasoning** — on any path that asserts facts, answers are assembled by
   deterministic retrieval over the persistent state, with any generative model restricted *by mechanism*,
   not by prompting alone, to phrasing evidence the retrieval step already produced, each claim traceable
   to a source. A claim the retrieval step did not produce is structurally excluded from assembly. (§6.)
   (A core CFA may reason more freely; the *by-mechanism* restriction is an accountability commitment.)
4. **[Core] Surprise-gated computation** — expensive work (a costly re-read, a re-derivation) is gated behind a
   cheap prediction-error check, so cost is spent principally where a prediction and a fresh observation
   disagree — **subject to the economic-gating condition of §37** (gate only when the check is cheaper than
   the work it can avoid). (§9–10.)
5. **[Core mechanism; Accountable in this form] Expectation-anchored regions** — deterministic checks
   wrapped as cells that predict a normal state and are surprised by a deviation, *auto-discovered* from
   whatever checks a deployment defines rather than a fixed list, and *dormant* — holding belief and
   spending nothing — until their input changes. (Regions-as-stateful-predictors is Core; the specific
   *auto-discovery-from-deterministic-checks* form is this profile's choice.) (§5, §11.)
6. **[Core] A prediction-error-weighted attention scheduler** — recently-surprising work is revisited sooner;
   quiet work backs off toward a heartbeat, cold-start-guarded so a fresh deployment does not start slow.
   (§9, §11.)
7. **[Core mechanism; Accountable gating] A curiosity probe loop** — a cell carrying latent, unresolved
   prediction error becomes a target for a cheap, bounded, logged probe; under the accountability
   constraint the probe is *proposed*, a human or precision-verified process *approves*, then it *executes*
   — each step recorded. (The propose→approve gate is the Accountable commitment.) (§12, §14a.)
8. **[Core] A self-maintenance pass** — a periodic operation that prunes settled-unimportant-old cells and pulls
   confidence back toward reality where a cell is confident and recently wrong. (§13.)
9. **[Core] Derived propagation** — coupling edges the fabric derives from its own structure (not hand-declared
   per domain), so a surprised region raises coupled regions' attention, bounded and logged. (§14.)
10. **[Accountable] Deterministic identity with a propose-only similarity rail** — identity restricted to a closed
    exact-match key set, merge as lossless set-union, similarity/learned signals writing only proposals,
    and every merge and reversal a discrete attributed event (Part III), with erasure-compatible
    accountability (§22).
11. **[Accountable] Differentiated memory with accountable forgetting** — the four logical policies of Part IV, each
    with a stated retention/decay rule, an audit trail that survives erasure of regulated content, and a
    deciding (not newest-wins) survivorship rule.
12. **[Accountable] Calibrated autonomy** — action gated by the law of §14a: autonomous execution only above a
    calibrated precision bar, proposal-and-review below it, and continuous refitting on human rulings.

## 25. Required invariants

A conformant CFA-0 must also guarantee, and be able to demonstrate:

- **Idempotence** — a repeated tick over unchanged input produces no new effect (deduped notifications, a
  maintenance operator that reaches a fixed point, an acyclic propagation graph).
- **Order-independence of identity** — the entity partition is invariant to evidence-replay order (P-I1).
- **Graceful degradation** — a malformed, hostile, or absent source contributes nothing and cannot halt
  the fabric; a failing source is surfaced as a signal, not swallowed.
- **Cold-start liveness** — a cell with no prior is awake; the low-energy state is the *steady* state
  reached after quiescence, never a slow start.

## 26. The bounded/accountable stance, and what it refuses

Per the profile split (§3a), CFA-0 implements the **Accountable** profile and **refuses emergence** for
domains where a human must defend a decision: every belief carries provenance, every decision is
inspectable, every probe is logged — the same Core principles in authored, traceable mechanisms rather
than the emergent ones of the pure fabric (§5). This is not a weaker version of the paradigm for such
domains; it is the only version that should ship. Full emergence (Principle 7, the Experimental profile)
is an open question (§7, §35), earned empirically, never assumed.

---
