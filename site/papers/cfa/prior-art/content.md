# Part VIII — Situating the Work

## 33. Related work and prior art

CFA invents few of its mechanisms; its claim is *integration* — that ideas usually pursued separately
become one paradigm when organised around persistence and prediction error under an accountability
constraint, with a realisation that makes the whole thing testable. We name for each line what CFA shares
and where it differs.

- **Predictive coding & the free-energy principle** [RAO99, FRI10]. *Shares:* continuous prediction,
  computation on prediction error, curiosity as uncertainty reduction. *Differs:* CFA treats these as
  *engineering* primitives with bounded budgets and an accountability requirement, not only a normative
  theory of brain function; curiosity here is a bounded, logged spend, not an unbounded free-energy term.
- **Neuromorphic & event-driven hardware** [MEA90]. *Shares:* event-driven sparsity, memory–compute
  co-location, quiescence as default. *Differs:* CFA is defined first at the model level and requires no
  spikes; neuromorphic hardware is a destination the software experiment should *inform* (§32).
- **Mixture-of-experts & conditional computation.** *Shares:* a society of specialists with sparse
  activation. *Differs:* MoE experts are **stateless** blocks re-selected per token by a learned gate;
  CFA's regions **persist between inputs** and are woken by prediction error, not a gate over transient
  activations (§34).
- **State-space models, test-time learning, and agent memory** (Mamba and the production hybrid families
  built on it [GU23]; test-time-training layers whose hidden state is itself a small model trained on the
  sequence [SUN24]; inference-time long-term memory modules updated by a surprise signal [BEH24];
  production agent-memory layers built as retrieval over frozen models). *Shares:* the mainstream field's
  own accelerating move toward persistent, adaptive state — including, in [BEH24], gradient updates gated
  by *surprise*, CFA's organising variable arrived at independently. *Differs:* within-sequence recurrent
  state resets per session, test-time-learned weights are discarded per request in every shipped instance,
  and production "memory" is retrieved text injected into a stateless model's context; CFA's claim is
  about a world-model that is persistent, updatable, *and inspectable* across sessions, with forgetting
  and identity governed by the accountable policies of Parts III–IV rather than by context-window
  mechanics.
- **Memory-augmented & retrieval-based models.** *Shares:* differentiated memory and retrieval. *Differs:*
  here memory is the *structure of the intelligence* (§6), not an external store a frozen model queries
  beside itself.
- **Continual / lifelong learning & complementary learning systems** [KUM16, KIR17]. *Shares:* learning
  across time without erasing the past. *Differs:* Part IV's operator H and its
  accountability-preserving, erasure-compatible forgetting are engineered per-policy mechanisms with an
  explicit audit-trail requirement — a narrower, stronger guarantee than performance-preservation.
- **Classical cognitive architectures** (Soar [LAI87]; ACT-R [AND04]; CLARION [SUN06]). *Shares:*
  persistent state distinct from transient processing, a working/long-term split, goal-directed control
  over many specialists. *Differs:* these organise around symbolic production rules and explicit goal
  stacks matched against working memory; CFA's primitive is continuous prediction error over a distributed
  fabric, with no commitment to symbolic productions or a central match cycle.
- **Blackboard systems** (Hearsay-II [ERM80]). *Shares:* independent specialists reading and writing
  shared persistent state, activating opportunistically — close in spirit to CFA's regions. *Differs:*
  blackboard activation is typically a hand-tuned scheduler heuristic; CFA formalises activation as a
  bounded, energy-budgeted prediction-error threshold (§10c, §11), with curiosity and self-maintenance as
  standing loops blackboard systems do not specify.
- **Incremental computation** (self-adjusting computation [ACA09]; differential dataflow [MCS13]).
  *Shares:* recompute only what a change affects, propagating deltas. *Differs:* incremental computation is
  *exact* recomputation under a fixed known dependency graph; CFA's propagation runs over a fabric whose
  graph and beliefs both evolve, governed by a *predictive* threshold — it can legitimately choose to
  under-recompute where incremental computation cannot.
- **Energy-proportional computing** [BAR07]. The closest neighbour to P3, discussed in §32.
- **Deterministic entity resolution & record linkage** [FS69, BEN09, CHR12, BLE09, DBS09]. Part III's
  prior art in full.

**Synthesis.** No mechanism above is individually novel, and the paper is stronger for saying so. CFA's
contribution is three-fold: (a) the *integration* of prediction-error computation, persistent
differentiated memory, sparse routing, curiosity, self-maintenance, calibrated action, and accountable
identity under one energy-budgeted substrate; (b) the *accountability constraint* — authored, auditable
regions, a deterministic identity core, and action gated by measured calibration, which is what lets the
paradigm ship where decisions must be defended; and (c) a *software-first* reference specification (Part
V) and *evaluation protocol* (Part VI) that render the whole claim falsifiable, with theory, mechanism,
and measurement kept separate.

**An honest self-assessment of the novelty**, so a reader need not extract it from the prose. CFA is
neither obviously revolutionary nor nothing new; its importance will ultimately depend on the empirical
result (Part VI), and the paper is written to make that dependence explicit rather than to pre-empt it:

| Dimension | Assessment |
|---|---|
| Individual mechanisms | Low-to-moderate novelty (each has substantial precedent) |
| Combination and systems architecture | Meaningful novelty |
| Formal theory (Part II laws) | Promising but immature — *proposed*, not established |
| Practical relevance | High for the suitable domains named in §36 |
| Demonstrated scientific breakthrough | **Not yet established** — contingent on Part VI |

The defensible claim is thus "a new integration and operating model for persistent AI," not "the first use
of prediction, memory, or event-driven computation." If the empirical work (Part VI) demonstrates lower
marginal query energy at equal quality against a *strong stateful baseline* (§28d), the contribution rises
from architectural synthesis to a measured systems result; until then it is offered as an architectural
research programme with meaningful systems-level originality.

## 34. Objections and responses

**"This is just Mixture-of-Experts plus a vector database."** From outside, a first CFA-0 will resemble
that, and we accept the resemblance as a starting point. The difference is not cosmetic: MoE experts are
stateless and re-chosen every token, and a vector store is queried beside a frozen model; in CFA the
regions **persist and accumulate**, are woken by prediction error not a learned gate, and memory is the
*structure* rather than an external lookup. Crucially the difference is measurable — P2, P4, P5, P7 (§15)
distinguish the two — and if a CFA-0's measurements match MoE+RAG, the objection wins and we report it.

**"Sparsity and event-driven computing are decades old."** They are, and §33 cites them. CFA does not
claim to invent sparsity; it claims to make **prediction error the organising primitive** across model,
memory, identity, action, and an accountability layer at once, and to ship a testable specification. The
novelty is the composition and the falsifiability, not the ingredients.

**"The energy claim is unfalsifiable hand-waving."** It is not unfalsifiable, and as of this revision it is
explicitly **unmeasured** rather than dressed up as measured — a more defensible position than proxy-based
drafts took. P3 names a specific correlation and §28–29 name the four-axis protocol, baselines, and
advance-committed failure criteria that would confirm or refute it. An unfalsifiable claim would refuse to
name the measurement that sinks it, or redefine "energy" as "dollars"; this paper does neither.

**"Emergence is doing the work, and emergence is hand-waving."** Agreed — which is why CFA-0 **refuses
emergence** (§26) and uses authored regions, a deterministic identity core, and calibrated action.
Emergence (Principle 7) is deferred to Stage 3/4 as an open question, never load-bearing in the buildable
system.

**"You cannot beat dense GPUs on real workloads."** Perhaps not on throughput, and CFA does not compete on
FLOPs. Its claim is *intelligence per joule under a changing world*, evaluable only via §28, and it claims
no hardware superiority at all — that is a Stage-3/4 hypothesis to be earned.

**"Large language models already have world models, emergently, in their weights."** They may hold
*latent* world models, but those reset each session and are neither persistent, updatable, nor inspectable
between interactions. CFA's claim is precisely about **persistence, updatability, and accountability of
state across time.**

**"Accountability will cap how intelligent CFA-0 can get."** Possibly — the honest tension, raised as the
first governance question (§35): how much of a fabric can stay fully auditable before emergence or
probabilistic linkage becomes indispensable? We would rather ship the auditable version and find its
ceiling empirically than assume the unbounded one and lose accountability by default.

**"Deterministic identity sacrifices the recall a growing network needs."** Possibly, and P-I2 (§20)
commits to *measuring* the candidate-vs-approved-recall gap rather than assuming it negligible.

## 35. Open research programme

- The per-modality metric *D*, and whether coupling *A_ij* must be learned or can stay declared (§16).
- Whether criticality is *necessary* or merely a well-tuned operating point (§16), and a conservation law
  linking energy and identity, if one exists.
- A domain-general bound on false-merge cost past which probabilistic identity becomes the correct default
  (§20), and how to revise an exact-key merge when the source evidence itself was wrong (§17).
- Whether a fifth *meta-memory* policy is needed for full accountability, and whether per-entity decay can
  be learned without weakening it (§23).
- The governance question (§26, §34): how much of a fabric can stay auditable before emergence becomes
  indispensable, and what an accountable inversion of Stage 3/4 looks like if the answer is "not all."
- **The evaluation protocol of Part VI, run to completion** on a conformant CFA-0 — the paper's single
  highest-value open request, and the subject of the planned empirical paper.

---
