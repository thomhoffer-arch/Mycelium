# Cognitive Fabric Architecture
### A New Integration and Operating Model for Persistent AI

**Author:** Thom Hoffer · **Contact:** thomhoffer@gmail.com
**Version:** v0.5 (public, theoretical edition) · **Date:** July 2026
**Licence:** text released under Creative Commons Attribution 4.0 (CC BY 4.0); accompanying reference code Apache-2.0.

> **How to read this paper.** This is the *theoretical* paper of a three-paper set. It defines the
> paradigm, its proposed dynamical laws, and the protocol by which it could be confirmed or refuted —
> and deliberately makes **no claim about any running system's measured performance.** A companion
> a companion **CFA-0 implementation paper** (in preparation) describes one concrete software realisation
> (its mechanisms, tests, and instrumentation); a future **empirical paper** will report measured energy
> and performance once the protocol of Part VI has actually been run. The separation is deliberate — theory
> is judged on coherence and falsifiability, an implementation on what it does, an efficiency claim on
> measurement — so that no reader mistakes one kind of support for another. A short version history is in
> Appendix D.

---

## Abstract

Modern artificial intelligence has shown that large-scale statistical learning can produce sophisticated
cognitive behaviour. Yet the dominant architectures are optimised for arithmetic throughput on inputs
that, at the task level, arrive without memory of previous ones: standard model inference reconstructs
its working context from scratch each session, and computation — not persistence — is treated as the
organising primitive. We argue this inverts the organising principle of natural intelligence, which is
continuous, sparse, and memory-first. We propose the **Cognitive Fabric Architecture (CFA)**, stated as
one central claim:

> **CFA is a substrate-independent architecture for persistent, event-driven intelligence in which
> computation is allocated according to prediction error over a maintained world-model under an explicit
> resource budget.**

We are explicit about the nature of the contribution: **the novelty is in the integration and operating
model, not in inventing the underlying mechanisms** — persistence, predictive coding, event-driven
computation, blackboard/actor coordination, incremental computation, and confidence calibration each have
substantial precedent (§33). Their combination into one organising principle, plus accountable identity,
differentiated memory, and calibrated action, is what makes this a distinctive *systems* architecture
rather than a new elementary mechanism. We therefore position CFA not as a replacement for the
stored-program computer but as **an alternative organisation for persistent, accountable intelligent
systems**, whose larger claims about hardware and efficiency are deferred until measurement justifies
them.

We define the paradigm by what it *explains* — the continuity, energy proportionality, and lifelong
adaptivity of biological cognition — seeking the *substrate-independent* principles behind those
properties rather than imitating biology. We separate a universal **CFA-Core** (persistent state,
prediction, surprise-gating, propagation, resource budgeting) from an **Accountable CFA** profile
(provenance, deterministic identity, memory governance, calibrated action) and an **Experimental CFA**
profile (learned topology, emergence), so the fundamentals are not conflated with one implementation's
choices (§3a). The paper gives first principles and proposed dynamical laws with falsifiable predictions
(Parts I–II), two theoretical extensions — identity grounding and differentiated memory (Parts III–IV) —
a technology-neutral reference specification for a bounded realisation, CFA-0 (Part V), an evaluation
protocol with baselines and advance-committed failure criteria (Part VI), a future-hardware sketch and a
situating against prior art (Parts VII–VIII), and an explicit account of applicability and limits (Part
IX). We report no measured efficiency result; that is the subject of a separate empirical paper, written
only after the protocol here is run.

---

## Premise: principles, not imitation

This paper is often read as "a successor to the von Neumann architecture." That is true, and it is
secondary. The deeper claim is scientific:

> Biological intelligence is the only known example of a general-purpose cognitive system that learns
> continuously, adapts autonomously, operates under severe energy constraints, and maintains a coherent
> identity over time. Rather than reproduce its biological *implementation*, CFA seeks the computational
> **principles** that make these properties possible, and uses them as the foundation of an alternative
> organisation for persistent intelligent systems — a stronger claim (a new class of computing
> architecture) is held in reserve until hardware and measurement earn it.

Stated as an objective: **the goal is not to replicate the brain, but to identify the smallest set of
computational principles required for biological-like intelligence to emerge.** The paper does not claim
to have found them; it defines the search.

Most of the field asks *"how do we build more intelligent machines?"* — an engineering question. CFA asks
*"why is biological intelligence organised the way it is?"* — a scientific one. Why is memory distributed
rather than centralised? Why is almost all of the system idle at any instant? Why does it predict
continuously instead of reacting? Why does learning never stop, with no line between training and
inference? These are not accidents; they are what optimisation under energy and survival constraints
tended to preserve, and they deserve study as computational primitives.

**The reference is not the blueprint.** Aircraft do not flap; submarines have no gills. Birds fly because
they generate lift, and *lift* is the principle. Intelligence, likewise, does not exist because brains
have neurons; neurons are one implementation of deeper principles. Observations of biology therefore
enter as *questions*, never *instructions*: that the brain is event-driven does not tell us to implement
spikes — it tells us to ask what problem event-driven computation solves. A useful framing: perhaps
evolution optimised not intelligence but something else — *maintain an accurate model of reality, at
minimum energy, robustly, while adapting under uncertainty* — and intelligence is the best available
solution to that problem. If so, we need not imitate the solution; we need to solve the same problem.

**The discipline this imposes.** Every construct here — the cell, the fabric, persistent state,
energy-aware adaptation, propagation, curiosity, self-maintenance — must answer one question: *does it
help explain why a generally-intelligent system is organised the way it is?* If yes, it belongs. If it is
merely a clever mechanism explaining nothing about that organisation, it does not. That test, applied
without exception, is what could make this a candidate scientific framework rather than one more
architecture proposal (§26). This is not a programme to build an electronic brain or recreate life; it is
a programme to find organisational principles and express them in engineered, **accountable** systems.

---

# Part I — The Vision

## 1. The limits of the stored-program assumption

This chapter observes; it does not disparage. The **CPU** made computation programmable; the **GPU** made
arithmetic massively parallel; the **Transformer** made sequence modelling learnable at scale. Each was
the right tool.

All three are, of course, full of state — registers, caches, gigabytes of RAM. The claim is narrower and
architectural: they inherit from the stored-program computer the assumption that **computation is
primary and memory is a passive store computation fetches from and returns to.** With respect to a given
*task*, the relevant systems are typically stateless *between invocations* — a language model serving a
new session reconstructs its working context from the prompt rather than carrying a maintained model of
the world forward, and most of the energy spent goes to *moving data* through the arithmetic units, not
to maintaining an understanding. Every query wakes much of the apparatus; every answer is rebuilt; the
internal state assembled to produce it is discarded.

That architectural assumption has rarely been examined *as* an assumption. This paper examines it:

> **What if persistence, rather than computation, is the organising primitive?**

## 2. What is cognition?

We need a definition owing nothing to AI. Not language, not reasoning, not planning — those are
consequences.

> **Cognition is the capacity of a physical system to build, maintain, and improve an internal model of
> its environment over time, under bounded energy.**

Every clause carries weight. *Internal model*, not an input–output map. *Maintain*, so it persists
between stimuli. *Improve*, so experience changes it. *Over time*, so continuity is intrinsic. *Bounded
energy*, because that constraint is what forces the system to be sparse, to predict, and to forget. By
this definition a thermostat has a trivial cognition, a brain a vast one — and a language model has
powerful behaviour but, at the architectural level, no maintained model carried between sessions. This
definition is the load-bearing choice of the paper; everything follows from it.

## 3. First principles

Stated as principles, closer to axioms than theorems. We propose ten.

1. **Persistence** — state carries forward continuously; the system never fully resets.
2. **Prediction** — every element continuously anticipates its local slice of reality; expectation is the
   default output.
3. **Adaptation** — change is driven principally by *prediction error*; the system updates where reality
   violated expectation, and agreement costs little.
4. **Energy** — activity is costly and budgeted; the system minimises change and activation, not raw
   computation. Quiescence is the default.
5. **Locality** — state and the computation over it are co-located; information does not travel to a
   central processor and back.
6. **Propagation** — a change spreads only to the elements it affects, with its own dynamics: some
   perturbations die at once, some become thoughts, some become memories, rare ones go global.
7. **Emergence** — capabilities arise from many local interactions rather than being programmed.
8. **Identity** — the continuity of maintained state over time *is* the system's identity.
9. **Curiosity** — the system acts to reduce its own uncertainty, seeking information it was not asked
   for, not only reacting to surprise.
10. **Self-maintenance** — the system spends energy repairing itself: strengthening what is used, decaying
    what is not, correcting beliefs that no longer predict.

## 3a. Three profiles: Core, Accountable, Experimental

A recurring critique of ambitious architectures is that they bundle universal fundamentals with one
project's design choices and then defend the whole bundle as though it were the fundamentals. CFA
deliberately does not. It separates three profiles, and is explicit about which claims live in which — a
reader may accept the core while rejecting a profile's commitments, and a builder may implement one
profile without the others.

- **CFA-Core (the universal claim).** Principles 1–6: **persistent state, prediction, surprise-gating
  (adaptation on prediction error), locality, propagation, and resource budgeting**. This is the paradigm
  proper — the substrate-independent claim that the maintained world-model is the primary computational
  object and that computation is allocated by prediction error under a budget. Everything the paper calls
  a *proposed dynamical law* (Part II) belongs here.
- **Accountable CFA (a profile, not a universal requirement).** Provenance, deterministic identity
  grounding (Part III), governed differentiated memory (Part IV), and calibrated autonomy (§14a). These
  make a CFA *auditable and safe to act on* in consequential domains, but they are engineering commitments
  a core CFA need not make — a low-stakes exploratory system could omit them and still be a CFA. The
  reference realisation CFA-0 (Part V) implements this profile because its guiding domain requires
  defensible decisions.
- **Experimental CFA (open research).** Principle 7 — **emergence** — together with learned coupling
  topology and unsupervised self-organisation. These are the paradigm's most speculative reach and are
  claimed nowhere in the buildable system; they are a research branch (§35), not a load-bearing
  assumption.

There is a genuine tension between the Accountable and Experimental profiles, and the paper states it
rather than hiding it: **the more authored, deterministic, and auditable a CFA is, the less it can appeal
to emergence to explain its intelligence.** These may simply be different branches of the same core —
accountable bounded intelligence and emergent unbounded intelligence — and this paper commits to the
accountable branch for any domain where a decision must be defended, treating emergence as a separate,
later question. Principles 8–10 (identity, curiosity, self-maintenance) span the split: their *mechanism*
is Core, while their *accountable form* (provenance-carrying identity, ledgered curiosity, calibrated
repair) is the Accountable profile.

## 4. The cognitive cell

The atom of the architecture — an abstract computational object, as the transistor or the Turing cell is
an abstraction before it is a thing. A cell holds **state, not weights**: a prediction (μ) about its
local input, a confidence (c) in that belief, an energy reserve (e) it spends to change or communicate, a
recent surprise (s), a plasticity (π), and a slowly-varying identity core (ι). Its operation is not
gradient descent. On input it computes **surprise** — the gap between prediction and reality. Below
threshold it stays dormant and preserves energy; above threshold it updates its belief, spends energy,
and signals affected neighbours only if the change is large enough. Over time a cell sleeps by default,
grows where surprise persists, and decays where it has gone quiet. It behaves less like a network unit
and more like a small dynamical system relaxing toward equilibrium, perturbed by reality, neighbours, and
its energy budget.

## 5. The cognitive fabric

Assemble many cells with mostly-local connectivity and structure appears that was never programmed.
**Regions** specialise by exposure, not design. **Concepts** are stable configurations across many cells.
**Memory** is the persistence of those configurations, and it differentiates naturally because different
jobs demand different storage characteristics (Part IV). **Attention** is where prediction error, and
therefore energy, concentrates. The **world model** is the fabric's global, continuously maintained state
— and grounding that model's entities against each other across unrelated sources is itself a first-class
problem (Part III). The central claim about scale follows: **the intelligence is not located in any
cell.** It is the maintained, evolving configuration of the whole fabric — an object that exists *between*
interactions, not one generated *during* them.

## 6. The cognitive model

What replaces today's language model is not a larger network but **the dynamic state of the fabric
itself.** The system thinks in that state — concepts, relations, predictions, goals — and a **language
faculty** is one interface into it, translating to and from human words. Language is where thinking
becomes visible, not where it happens. Today, knowledge is frozen into weights and any working memory is
retrieved beside the model; here, knowledge *is* the living state — a graph whose connections strengthen
when confirmed, weaken when contradicted, and fade when unused — and language reads it out. A chatbot
answers; a cognitive model *is a maintained model of reality that happens to speak.*

## 7. Roadmap: two inventions, not one

The **Cognitive Model** (how intelligence should be organised: persistent, prediction-driven,
self-maintaining, sparse) must not be conflated with the **Cognitive Fabric** (the physical machine that
would run it efficiently). Tangled together they sound decades away; separated, the first is buildable
*today, in software, on ordinary hardware*, and the resulting prototype becomes the experiment that tells
us what the second should be. The paradigm proceeds in stages — the concept before the silicon, as the
stored-program idea preceded the microprocessor:

- **Stage 1 — CFA-0 (software, conventional hardware).** Reorganise a system so that persistent state,
  not a large model, is the intelligence, and the model becomes one reasoning instrument among several.
- **Stage 2 — Hybrid.** Move sparse, stateful, event-driven work onto specialised runtimes; keep dense
  matrix math only where it earns its cost.
- **Stage 3 — Dedicated hardware.** Memory and compute co-located, communication event-driven, energy
  first-class (Part VII).
- **Stage 4 — Future materials.** Analog, in-memory, photonic, or neuromorphic devices as the physics
  allows.

These four Stages name the software→hardware roadmap. Part V, the reference specification, deliberately
does not use a second numbered scheme; it names required capabilities instead.

---

# Part II — Proposed Dynamical Laws

*This part states the paradigm as mathematics so that it can be broken. A cell that "updates on surprise"
is a story; a cell whose steady-state confidence must equal one minus its mean surprise is a claim a
measurement can refute. The equations below are offered as **proposed dynamical laws** — hypotheses in
the language of nonlinear dynamics, statistical mechanics, and control, not results established by
experiment. There is no global loss and no backpropagation; the mathematics is that of systems that
persist and relax, not systems that fit. Which of these are empirical claims and which are internal
consistency conditions is stated explicitly in §15.*

## 8. The cell as a state vector

A cell *i* is a point in state space moving through time, `x_i(t) = (μ_i, c_i, e_i, s_i, π_i, ι_i)` —
prediction, confidence ∈ [0,1], energy ∈ [0,E], surprise ∈ [0,1], plasticity, identity. A Transformer's
parameters are fit once and frozen; **x_i evolves continuously and is never fit by a loss.** That
distinction is the whole subject.

## 9. Surprise as the principal driving variable

Given observation *o_i*, surprise is a bounded distance from prediction, `s_i = D(μ_i, o_i) ∈ [0,1]` —
categorical (`0 iff equal, else 1`), scalar (`min(1, |o−μ|/λ)`), or set (Jaccard distance). The proposed
law: any modality supplies a bounded metric *D*, and **prediction error is the principal signal the rest
of the dynamics needs** — the quantity that decides where energy is spent. This is a claim about the
*organising* signal, not a claim that no other quantity ever matters; a cognitively necessary update that
no prediction-error signal anticipates would bound how far the principle reaches, and finding one is a
meaningful partial refutation rather than a mere detail.

## 10. The update law (not gradient descent)

Three coupled rules, each with a continuous-time analog whose equilibrium is the refutable part.

**(a) Confidence relaxes toward agreement.** `ċ_i = α·[(1 − s_i) − c_i] ⇒ c_i* = 1 − s̄_i`. Predicted
steady-state: a cell's confidence equals one minus its time-averaged surprise.

**(b) Belief updates in proportion to surprise** (predictive coding, not least squares):
`μ̇_i = π_i·g(s_i)·(o_i − μ_i)`, with *g* increasing and *g(0)=0*. When nothing is surprising the belief
does not move and no energy is spent moving it — the formal root of "agreement costs little."

**(c) Activation is a gated, *hysteretic* event.** Hysteresis means two thresholds, not one: a cell that
is quiescent fires only when surprise clears an upper bound `θ_on`, and a cell that is active returns to
quiescent only when surprise falls below a strictly lower bound `θ_off < θ_on`. The gap `θ_on − θ_off`
is what prevents chatter around a single threshold — a cell hovering at the boundary does not
fire-and-unfire every tick. Each bound is modulated by importance *w_i* and a dormancy lift *β_i* (a
long-quiet cell wakes more easily): `θ_on,i = clamp(θ_on/w_i − β_i, θ_min, θ_max)`, and similarly for
`θ_off,i`, where `clamp(x, a, b)` bounds the effective threshold to a fixed, sane interval so that a large
importance or dormancy term can never drive it to zero (fire always) or above one (fire never). Firing is
discrete; the fabric is an event system, not a synchronous forward pass. (The single-threshold form
`s_i ≥ θ_eff` used elsewhere in this paper is the `θ_on = θ_off` degenerate case, kept only where the
hysteresis gap is immaterial to the point being made.)

## 11. Energy makes quiescence the attractor

Energy is budgeted — firing and communicating spend it, dormancy restores it:
`ė_i = −κ·fire_i + ρ·(E − e_i)`. Because firing is thresholded and energy-limited, the active fraction of
the fabric is bounded and self-regulating. **Sparsity is proposed as a consequence of the energy law, not
a heuristic bolted on.**

**The system-level energy claim, stated correctly.** Aggregated over the fabric, total energy is *not*
predicted to be independent of query volume — answering a query necessarily spends energy. The honest
model is additive:

```
E_total  =  E_idle  +  β_change · (rate of world-change)  +  β_query · (rate of queries)
```

with `E_idle` the standing cost of maintaining state, `β_change` the marginal energy per unit of
world-change the fabric must reconcile, and `β_query` the marginal energy per query. The CFA claim is a
claim about the **coefficients**, not about a zero: relative to an architecture that reconstructs its
working context per call, CFA predicts a **substantially smaller `β_query` at equal answer quality**,
because a query is answered by reading maintained state rather than re-deriving it, while `β_change`
carries the reconciliation cost that a stateless system defers to query time. A refutation is therefore
not "energy depended on queries" (it always will) but "`β_query` was not materially lower than the best
stateful baseline's, at equal quality." This corrected form governs P3 (§15) and the evaluation protocol
(§28).

## 12. Curiosity as an information-seeking potential

Each cell carries a curiosity potential `U_i = u_i·w_i·ℓ_i/γ_i`, with uncertainty
`u_i = max(1 − c_i, s_i/2)`, importance *w_i*, bounded lingering *ℓ_i* in the cell's age, and probe cost
*γ_i*. A bounded attention budget is spent on the top-*U* cells: the system perturbs itself where
resolving uncertainty is most valuable per unit energy — active inference made concrete and *bounded* so
it cannot run away. Falsifiable: probed cells must show reduced subsequent surprise; curiosity that spends
energy without lowering future prediction error is noise.

## 13. Self-maintenance: the homeostatic operator

An operator **H** acts over the cell population between ticks. **Calibration repair:** miscalibration
`m_i = max(0, c_i + s_i − 1)` marks a cell confident *and* just surprised; where it exceeds threshold,
confidence is pulled to reality (`c ← min(c, 1 − s)`). **Structural forgetting:** cells that are settled,
unimportant, and old are removed, per the per-tier policy of Part IV. By loose analogy with
statistical mechanics, H plays the role of negentropy the fabric spends to resist drift — an analogy for
intuition, not a formal thermodynamic identity, which would require defining the fabric's entropy and
energy in commensurable units (an open question, §16). A system with persistence but no H does not stay
intelligent; it rots.

## 14. Propagation as an excitable medium

Cells sit on a graph *G = (V, E)*. When *i* fires it injects `s_j += A_ij·m_i` into neighbour *j*, which
fires iff `s_j ≥ θ_eff,j`. This is a **threshold cascade on a network** — the mathematics of excitable
media and neuronal avalanches [BEG03], not of message passing. Most injections die at once; some produce
a small cascade (a "thought"); some settle into persistent state (a "memory"); rare ones go global. The
associated hypothesis is that a well-tuned fabric operates **near criticality**, so cascade sizes are
heavy-tailed. A measured Gaussian cascade distribution would refute the *criticality hypothesis* — not the
existence of threshold propagation, which is a mechanism, but the claim that the fabric is tuned to the
critical regime.

**Two honesty caveats on this claim.** First, the criticality hypothesis is *borrowed from neuroscience,
where it is itself contested*: power-law avalanche statistics are real and reproducible [BEG03], but a
power law is necessary, not sufficient, evidence for criticality — thresholded stochastic processes with
no interaction at all can produce apparent power laws [TOU10], and subsampling-corrected estimates suggest
cortex may sit *slightly subcritical* rather than exactly critical [WIL18]. CFA therefore imports
criticality as a *motivating hypothesis to test in an engineered fabric*, not as an established fact about
brains. Second, even for the fabric, "heavy-tailed cascades" must be established with a proper power-law
test [CSN], not an eyeballed log-log line, or P4 proves nothing.

## 14a. The action law: calibrated autonomy

The laws above cover the perceiving half. A cognitive system also *acts*, and an accountable one may not
act on confidence it has not earned. We propose one rule for the acting half:

```
act_i  ⇔  P̂(correct | score_i) ≥ τ ,     P̂ calibrated, τ set at a target precision
```

A decision executes autonomously only when its **calibrated** probability of being right (e.g. a Platt
fit over adjudicated outcomes, thresholded to a target precision) clears a pre-set bar; below it, the
system *proposes* and a human *rules*, and every human ruling is a new label the calibration refits on.
Autonomy is therefore not a mode switched on but a **measured privilege** that expands as calibration
earns it and contracts when it stops holding (the miscalibration alarm of §13 applied to the system's own
decision confidence). This is the only proposed law with no biological analog claimed: it exists because a
deployed cognitive system answers to someone, and that constraint deserves the same formal treatment as
the energy budget. It is what connects cognition to *accountable action* — the difference between a system
that knows and one that may act on what it knows.

## 15. Falsifiable predictions — and what kind of claim each is

| # | Prediction | Stated condition / control | Refuted if |
|---|---|---|---|
| P1 | Steady-state confidence ≈ 1 − mean surprise, per cell | **under a (locally) stationary input** — the time-average s̄ is only defined where the input distribution is not itself drifting; measured over windows tested for stationarity | c* diverges from 1 − s̄ on stationary windows |
| P2 | Active fraction stays low and ~constant under a stable world; spikes only on world-change | held at fixed query load while world-change is varied, and vice-versa | activity tracks queries, not change |
| P3 | **Marginal query energy β_query is substantially lower than the best stateful baseline's at equal answer quality** (the additive model of §11, *not* zero query-dependence) | joules measured on four axes against baselines, §28 | β_query not materially below the strongest stateful/incremental baseline at matched quality |
| P4 | Cascade-size distribution is heavy-tailed (the criticality hypothesis) | judged by a formal power-law test [CSN], not an eyeballed log-log line | distribution is not heavy-tailed under the [CSN] test (Gaussian/exponential) |
| P5 | Curiosity-probed regions show lower subsequent surprise than controls | **against randomised and time-matched controls** (a probed region compared to itself under a withheld probe on a matched later window, and to randomly-selected unprobed peers) — not merely "matched" observations, which confound with a region's own trend | no difference versus randomised/time-aware controls |
| P6 | Removing the maintenance operator H makes calibration error **increase** | ablation on vs. off, same inputs | calibration error does not increase materially without H |
| P7 | Autonomy expands only as calibration earns it; observed precision of autonomous decisions stays at/above the promised bound | **rolling, time-aware validation under distribution drift** (threshold fit on a past window, judged on the next, walked forward) — not a single train/test split | auto-decision precision falls below the bound on any forward window, or autonomy grows without precision holding |

These are not all the same kind of claim. **P1 and P6 are internal consistency conditions**, not
empirical tests of the paradigm: P1 is the fixed point of the confidence update (holding only under the
stationarity condition — a drifting input has no fixed s̄ to equal), and P6 confirms an operator does what
it was written to do (predicting calibration error *increases* without H, not necessarily *diverges*,
since other mechanisms may bound it). A failure of either signals a *defect* in a realisation, not a
refutation of the paradigm. **P2, P4, P5, P7 are behavioural empirical predictions**, each with its
honesty-preserving control stated in the table. **P3 is the one energy claim** — energy being a different
quantity from compute cost, dollar spend, or call volume; Part VI defines its genuine test, and every
mention of P3 elsewhere is subject to the additive model of §11.

## 16. Open formal questions

The exact metric *D* per modality; the coupling *A_ij* and whether it must be learned; conditions for
stable regional specialisation (a bifurcation analysis of the fabric); a conservation law linking energy
and identity, if one exists; and whether criticality is *necessary* for intelligence or merely a
well-tuned operating point.

---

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

# Part VI — Evaluation Protocol

*This part defines how the paradigm's central claim, P3, could be confirmed or refuted, without reporting
any result. It is written so that an independent group could run it against any conformant CFA-0 and get a
verdict this paper would accept. No result is stated here because none has been produced under this
protocol; a spend or utilisation proxy is explicitly **not** an energy measurement (§27), and reporting a
proxy as if it settled P3 is exactly the error this separation exists to prevent.*

## 27. Why a proxy is not a measurement

It is tempting to report language-model spend (tokens or dollars per call) correlated against how often
the world changed versus how often the system was queried, and to call a spend-tracks-change result
evidence for P3. It is not. Such a result tests only whether a *scheduling mechanism* behaves as designed;
it is a legitimate *mechanism test* and belongs in an implementation paper, but token and dollar spend are
at best loose correlates of energy — they ignore idle power, the non-model compute the rest of the system
performs, hardware-generation and pricing differences behind the same dollar, and batching effects that
move cost and energy in opposite directions. **P3 is a claim about joules under a changing world**, and
only a joules measurement, controlled against baselines and answer quality, can support or refute it.

## 28. The measurement, on four axes, against baselines

P3 must be measured on four axes *together*, because reporting one alone can hide a regression in another:

1. **Energy (joules).** Direct power integrated across the full task window, *including idle time between
   events*. The gold standard is **full-system wall power** with a certified external analyzer, as MLPerf
   Power requires [TSC24] — software counters alone are known to mislead: RAPL covers CPU package and DRAM
   but not NICs, disks, fans, or PSU losses [KHA18], and GPU on-board telemetry (NVML/nvidia-smi) has
   documented sampling gaps large enough that optimising against it has *increased* real energy [YAN23].
   Where only counter-based or FLOP-based estimation is possible, the method and its error bars must be
   reported alongside, never presented as a direct reading.
2. **Compute.** Wall-clock time and CPU/GPU-seconds, reported separately from cost, since dollars conflate
   compute with hardware generation and vendor pricing.
3. **Latency.** The full end-to-end response-time distribution. A mechanism that saves energy by deferring
   or batching can trade it for worse latency; reporting energy without latency hides that trade.
4. **Answer quality.** A task-specific correctness metric on a held-out set from the served distribution.
   A system trivially reduces spend on every other axis by answering *less* — retrieving, checking, or
   probing less — and quality is the only axis that catches that failure.

Because the claim is the *additive* one of §11 — a lower marginal query coefficient `β_query` at equal
quality, not zero query-dependence — the measurement design must **vary query rate and world-change rate
independently** and fit the coefficients, rather than reporting a single aggregate energy number. The
decisive quantity is `β_query` (energy per additional query at fixed world-change), compared across
systems at matched answer quality.

**Baselines — and the one that actually matters.** The comparison must include: (a) a stateless baseline
that rebuilds context per query (the current default); (b) a retrieval-augmented baseline with an external
store but no maintained world-model or surprise gate; (c) the CFA-0 under test with its surprise gate and
dormancy *disabled* (an ablation isolating what the paradigm's mechanisms, not merely its retrieval,
contribute); and — the strongest and least dismissible — (d) **a well-engineered conventional stateful,
event-driven, incremental baseline**: event-sourcing with materialised views, incremental view
maintenance / differential dataflow [MCS13], and ordinary caching, *without* CFA's prediction-error
gating or cognitive framing. Baseline (d) is essential because a reviewer can otherwise reasonably argue
that any efficiency CFA shows comes from caching, event sourcing, or incremental recomputation — decades-old
techniques — rather than from anything distinctive to the paradigm. **CFA's efficiency claim is credible
only if it beats (d), not merely (a) and (b).** The workload must include both a **stable-world** regime
(few real changes, many queries) and a **changing-world** regime (frequent real changes), because P3 is
precisely a claim about how energy responds to that difference.

## 29. Failure criteria, stated in advance

The protocol commits to these verdicts before any run:

- **P3 is supported** only if, on the four axes jointly, the CFA-0's fitted marginal query energy
  `β_query` is materially below that of **the strongest stateful/incremental baseline (d)** — not only the
  stateless and RAG baselines — at matched answer quality, across both regimes.
- **P3 is refuted** if `β_query` is not materially below baseline (d)'s once idle power and non-model
  compute are included, or if the ablation (c) shows retrieval/caching alone accounts for the effect, or if
  the advantage appears only alongside a material quality regression.
- A result showing lower energy/compute/latency *at the cost of* worse quality is reported as a **trade**,
  in full, never as a selective win.

This paper commits to reporting a null or negative outcome on any axis as readily as a positive one. No
future revision will describe a proxy or a mechanism test as if it had met this bar.

## 30. Evaluation standard for the paradigm as a whole

Beyond P3, the framework is judged by the Premise's discipline: it earns the status of a scientific
framework rather than an architecture proposal only if it **explains** why biological cognition is
continuous, adaptive, capable of lifelong learning, and — the open empirical question — energy-proportional
under a changing world, and if it predicts working software mechanisms (Part V) ahead of building them.
The test applies per construct: each earns its place only by helping explain a property of general
intelligence, independent of substrate.

---

# Part VII — The Machine: A Future-Hardware Sketch

*Parts I–VI are substrate-neutral by design; the Cognitive Model is what a software CFA-0 can validate on
ordinary hardware. But the paradigm implies a machine, sketched here as the Stage-3/4 destination (§7) the
software experiment should inform — a hypothesis, not a present claim. The state of the enabling
technologies is summarised honestly in §32; several are real today, several are lab-stage, and the paper
does not depend on any of them arriving.*

## 31. What the paradigm asks of a substrate

The unit is a **tile**, not a core: local memory, a small compute element, a router, and a sleep/energy
controller, co-located, with state living in the tile and computation happening where the state is
(Principle 5). Tiles connect in a mostly-local topology with a small-world minority of longer-range links,
so a perturbation travels short distances by default and rarely broadcasts (Principle 6). Three properties
distinguish such a fabric from a CPU-plus-GPU-plus-RAM stack:

- **Event routing, not a clocked datapath.** A tile signals a neighbour only when its state changes enough
  to matter (address-event style [MEA90]). Quiescence costs almost nothing; energy is spent where
  prediction error is, not on a synchronous march through all weights.
- **Energy as a first-class, budgeted quantity.** A global budget the scheduler draws from — not an
  after-the-fact power figure — so sparsity is a consequence of the budget (§11), not a heuristic.
- **A heterogeneous fabric.** A reliable **digital control plane** (routing, timing, accountability —
  still bits, because bits are auditable) over a **data plane** that may be analog, multi-level, or
  in-memory where that cuts the energy of state and state-updates. The paradigm demands *locality and
  event-driven sparsity*, not analog specifically, and admits analog only where physics rewards it.

Nothing here is required to run a software CFA-0 — the software realisation exists on today's silicon
precisely so the *model* can be validated before any of this is built. The honest order is Model →
measured software prototype → hardware, and this section stays a hypothesis until the protocol of Part VI
justifies it.

## 32. The enabling technologies, assessed honestly

The paradigm's hardware direction overlaps several active research fronts. It is essential to state their
maturity accurately; the paper's credibility depends on not overclaiming here. The recurring pattern in
this field is an "N× more efficient" figure quoted without its three qualifiers — the baseline, the
process node, and whether the result is a component demo, an end-to-end system, or a purchasable product.
This section keeps the three separate.

- **Neuromorphic / event-driven hardware.** Real silicon exists at scale (Intel's Loihi 2 and the
  1,152-chip Hala Point, 2024; the commercially sold SpiNNaker2; IBM's NorthPole; edge IP such as Akida),
  with peer-reviewed order-of-magnitude energy/latency wins on **sparse, streaming, batch-1 workloads** —
  ~149× lower energy on audio denoising vs. an *edge* GPU [SHR24], 25× better frames/s/W than a
  comparable-node GPU on ResNet-50 [MOD23]. The caveats are structural: headline multipliers are
  vendor-measured on favourable workloads, sometimes across nodes; there are no neutral-benchmark (MLPerf)
  results; SNN training is unsolved; and — tellingly — NorthPole is itself *digital and non-spiking*, IBM
  having kept TrueNorth's memory-locality lesson and dropped the spikes. This fits CFA's position: it
  shares event-driven sparsity and locality but **requires no spikes** and claims no neuromorphic superiority.
- **In-memory / analog / compute-in-memory.** Peer-reviewed analog silicon exists (IBM's 14-nm PCM chips
  at ~12.4 TOPS/W chip-sustained on real speech [AMB23, LEG23]) and digital-in-memory parts ship. The
  ceiling: analog's "free multiply" is largely eaten at the analog↔digital boundary (ADCs dominate CIM
  energy and area); variability and drift cap precision near 4-bit without hardware-aware retraining; and
  limited write endurance confines it to weight-stationary *inference* — the opposite of the
  continuously-updated state CFA needs. A decade of TOPS/W claims, no MLPerf submission. One *optional*
  data-plane backend, never the centre of the machine.
- **Photonic / optical computing.** The field's capital has voted: photonic *interconnect* (co-packaged
  optics, interposers) is commercial, while photonic *compute* reached peer-reviewed **energy parity, not
  superiority** — the strongest demonstration runs ResNet and BERT near FP32 at roughly the system-level
  pJ/op of digital accelerators once lasers, conversion, and control are counted [AHM25]. Every
  demonstrator keeps state in electronics; light transits, it does not stay — so for a paradigm whose
  primitive is *persistent local state*, photonics is at best a transport and linear-algebra layer, cited
  as promising, not proven.
- **Energy-proportional computing** [BAR07]. The target — power tracking useful work — has improved since
  2007 (idle draw down from ~50% toward ~30% of peak on good servers [TRO24]) but was never reached: a
  large fixed floor persists, "dark silicon" caps how much of a chip may switch at once [ESM11], AI
  accelerators are conspicuously non-proportional at low utilisation, and *aggregate* datacenter energy
  rises as demand outpaces per-op gains. The closest neighbour to P3, at the system level: §28 extends its
  question from "does spend track utilisation?" to "does spend track the world's rate of change?"
- **Adjacent theory-to-hardware programmes**, for calibration: active-inference tooling is *research
  software* with no production control deployments; thermodynamic/probabilistic-computing energy claims
  are test-chip projections, not measured production silicon; and mainstream AI's own move toward
  persistent state — state-space hybrids in production, test-time memorisation in research [SUN24, BEH24] —
  validates the *direction* while confirming that shipped "memory" is still retrieval bolted onto
  stateless models, exactly the gap §1 names.

The synthesis: **event-driven sparsity, memory–compute locality, and the energy-proportionality gap are
real, well-evidenced foundations to build on; spiking purism, analog persistence, photonic cognition, and
thermodynamic computing are lab-stage or contested and are cited here only as motivation.** The paradigm
is deliberately built so that its software realisation stands on today's hardware and none of these must
arrive for the *model* to be validated.

---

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

# Part IX — Applicability, Limits, and the Operating Model

*A theory that predicts where it will fail is more credible than one claiming to replace everything. This
part states, as sharply as the paper can, the domains where CFA is expected to win, the failure boundary
where it has no advantage at all, the operating model that keeps it from spending more than it saves, and
the new risks that persistence itself introduces. None of this is a hedge; it is part of the claim.*

## 36. Where CFA is expected to win — and where it is not

CFA is expected to be advantageous exactly when its assumptions hold. It is compelling for systems that:

- observe the **same world continuously** rather than answering disconnected one-shot questions;
- receive **many queries about relatively slowly changing state**, so a maintained answer is reused often;
- must **preserve provenance and explain decisions** after the fact;
- **learn from corrections over long periods**, so accumulated calibration pays off;
- **cannot afford to recompute everything** for every interaction; and
- perform **consequential actions requiring calibrated confidence**.

Construction, infrastructure and industrial operations, digital twins, compliance, and long-running
project coordination are unusually good fits: the world persists, changes are sparse relative to queries,
state is reused, recomputation is expensive, and decisions must be defensible.

It is, with equal honesty, **not** expected to be advantageous for:

- **one-shot questions with no reusable state** — there is nothing to maintain, so maintenance is pure
  overhead;
- **purely creative or generative tasks**, where there is no external ground truth to predict against;
- **highly volatile worlds** where nearly everything is continuously surprising, so the surprise gate
  almost never saves work (§37 handles this as a degraded mode, not a win);
- **domains without reliable identity or observable ground truth**, where the accountable-identity core
  (Part III) has nothing exact to anchor on; and
- **tasks where a cheap surprise test is nearly as expensive as the computation it would avoid** (§37).

For these, the right behaviour is not to force the paradigm but to **call a language model or another
specialist instrument directly**. The fabric remains the coordinator and the memory; it is not obliged to
be the universal solver. Trying to make CFA universal would weaken it — a paradigm defined by *where* it
allocates computation is stronger for naming where that allocation does not pay.

**The failure boundary, stated exactly.** CFA has no advantage when **the cost of maintaining its
world-model meets or exceeds the cost of reconstructing the answer on demand.** Below that boundary,
maintenance is amortised across many cheap reads and wins; at or above it, the stateless reconstruction is
simply cheaper, and an honest CFA should detect the condition and step aside (§37).

## 37. The operating model: economic gating and hybrid modes

The paradigm's efficiency is not automatic; it is a bet that must remain economically positive tick by
tick. Two mechanisms keep it honest.

**Economically-aware gating.** A surprise check is only worth running when it is cheaper than the
computation it might avoid. For a region, define the per-decision benefit of maintaining state and gating
on it as:

```
benefit  =  avoided_recomputation  −  maintenance_cost  −  gating_cost  −  storage_cost
```

When `benefit` is reliably negative for a region — the gate costs about what the work costs, or the region
is surprised so often that little is avoided — the fabric should **bypass or suspend** that region and
compute directly, rather than pay for a gate that saves nothing. This makes capability §24.4 conditional
by design: surprise-gating is a Core mechanism, but applying it where it does not pay is a mis-application,
not a requirement.

**A hybrid operating model.** A CFA need not run one way. Four modes, selected per region and per moment:

- **Maintained-state mode** — the default for stable, recurring domains where the bet is positive.
- **Direct-computation mode** — when maintaining state offers no advantage (the failure boundary, §36):
  answer from a called instrument and store nothing.
- **Deep-reasoning mode** — for genuinely novel questions with no maintained answer, invoke a heavier
  reasoning instrument, then optionally fold the result back into state if it will be reused.
- **Safe degraded mode** — during a **surprise storm** (a volatile world where nearly everything is
  active), stop trying to gate everything: batch and coalesce related events, lengthen or drop polling,
  impose cascade and compute budgets, temporarily lower model resolution, and fall back to ordinary
  processing until the world settles. The goal is graceful degradation to a conventional system's
  behaviour, never a runaway cascade.

The through-line: CFA is the *coordinator and memory* that decides, per region, which mode is economical —
not a doctrine that everything must be maintained state.

## 38. Living with persistence: the new risks, and how to bound them

Persistence buys reuse and accountability, but it introduces failure modes a stateless system does not
have — **stale beliefs, state poisoning, cascading errors, feedback loops, and overconfidence in an
internally coherent but wrong world-model.** A paper proposing persistent intelligence must say how these
are bounded, or it is proposing a hazard. The Accountable profile (§3a) exists largely to answer this:

- **Separate observations from derived beliefs.** Keep raw evidence (the episodic record) distinct from
  the conclusions derived from it, so a wrong conclusion can be recomputed from evidence that is still
  correct, and so poisoning a belief does not silently rewrite history.
- **Preserve provenance and belief versions.** Every belief carries where it came from and when; contested
  values are **represented as contradictions**, not silently overwritten (the deciding-survivorship rule,
  §22), so the fabric can hold "these disagree" rather than guessing.
- **Quarantine suspicious sources.** A source that repeatedly injects rejected or incoherent data is
  isolated — its input contributes nothing and is surfaced — rather than trusted by default (the
  graceful-degradation invariant, §25).
- **Allow replay, correction, and rollback.** Because state is derived from an append-only record,
  correcting an input and re-folding is always possible; identity merges are reversible and attributable
  (Part III), so a cascade traced to one bad merge can be undone.
- **Reduce confidence when the world stops confirming a belief.** The self-maintenance operator (§13) and
  recency decay (§22) pull confidence down as supporting evidence ages, so a belief nothing has confirmed
  lately does not keep asserting itself at full strength — the direct antidote to overconfidence in a
  coherent-but-stale model.
- **Keep identity dual-railed.** Exact identifiers form the accountable core; probabilistic, visual, and
  language-based matching improve recall but begin as proposals, and only earn calibrated autonomy — while
  every decision stays reversible and attributable (§14a, §19).

The strategy is therefore not to eliminate CFA's limitations but to **define them precisely, engineer
graceful escape routes for each, and let the empirical work (Part VI) show where the paradigm wins.** A
system that maintains an internally coherent world-model is at its most dangerous exactly when that model
is wrong and confident; the mechanisms above exist so that such a state is detectable, correctable, and
accountable rather than silent.

---

# Appendices

## Appendix A — Notation

| Symbol | Meaning (defined in) |
|---|---|
| μ, c, e, s, π, ι | a cell's prediction, confidence, energy, surprise, plasticity, identity (§8) |
| D(μ, o) | bounded prediction-error metric (§9) |
| α | confidence relaxation rate; c\* = 1 − s̄ (§10a) |
| g(s) | surprise-gain on the belief update, g(0)=0, increasing (§10b) |
| θ_on, θ_off | hysteresis thresholds, θ_off < θ_on, each `clamp(θ/w − β, θ_min, θ_max)`; w importance, β dormancy lift (§10c) |
| κ, ρ | energy spend-per-fire and recovery rates (§11) |
| E_idle, β_change, β_query | additive system-energy coefficients: standing cost, per-world-change, per-query (§11, P3) |
| U, u, ℓ, γ | curiosity potential, uncertainty, lingering, probe cost (§12) |
| m, H | miscalibration `max(0, c+s−1)`; homeostatic operator (§13) |
| A_ij, G | inter-cell/region coupling; the propagation graph (§14) |
| P̂, τ | calibrated correctness probability and precision threshold, action law (§14a) |

## Appendix B — Glossary

- **Cognitive cell** — the atom: a stateful object holding a prediction and its confidence/energy, not a
  weight (§4).
- **Cognitive fabric** — many cells with local connectivity; the maintained global configuration is the
  intelligence (§5).
- **Cognitive model** — what replaces "the LLM": the dynamic state of the fabric, language as one
  interface (§6).
- **Surprise / prediction error** — the principal driving variable; computation concentrates where it is
  nonzero (§9).
- **Propagation / criticality** — change spreading as a threshold cascade (§14); the hypothesis that a
  tuned fabric sits near criticality, giving heavy-tailed cascades.
- **Self-maintenance / homeostasis (H)** — the inward operator that prunes, forgets, and re-calibrates
  (§13).
- **Curiosity** — the drive that spends a bounded budget to reduce the fabric's own uncertainty (§12).
- **Action law / calibrated autonomy** — autonomous action only above a calibrated precision bar,
  proposal-and-review below it (§14a).
- **ICAR** — the four properties (idempotence, commutativity, associativity, representativity) making an
  entity resolution order-independent (§18).
- **Deterministic identity** — entity-merge restricted to a closed exact-match key set, similarity signals
  demoted to human-approved proposals (§17, §19).
- **Four memory policies** — episodic, semantic, working, procedural — as *logical retention rules*, not
  necessarily physical stores (§22).
- **CFA-0** — the bounded, accountable software realisation the reference specification (Part V) defines.
- **Energy proxy** — a measurable stand-in (e.g. token/dollar spend) for energy, explicitly *not* a joule
  measurement (§27).

## Appendix C — References

*The identity-resolution literature (Part III) was adversarially verified before adoption: an earlier
AI-assisted reading list contained a misattributed lead author, a paraphrased title, and fabricated
titles/authors, all caught and excluded. References below are checked against their publication venues;
where a full citation is still being confirmed it is marked (to verify) rather than presented as final.*

- [ACA09] Acar. *Self-Adjusting Computation: (An Overview).* PEPM, 2009.
- [AND04] Anderson, Bothell, Byrne, Douglass, Lebiere, Qin. *An Integrated Theory of the Mind.*
  Psychological Review 111(4), 2004 (ACT-R).
- [BAR07] Barroso, Hölzle. *The Case for Energy-Proportional Computing.* IEEE Computer 40(12), 2007.
- [BEG03] Beggs, Plenz. *Neuronal Avalanches in Neocortical Circuits.* Journal of Neuroscience 23(35),
  2003.
- [BEH24] Behrouz, Zhong, Mirrokni. *Titans: Learning to Memorize at Test Time.* arXiv:2501.00663, 2024.
  (Cited as a research direction; an independent reimplementation reports its advantage over baselines is
  inconsistent — noted so the citation is not read as settled.)
- [BEN09] Benjelloun, Garcia-Molina, Menestrina, Su, Whang, Widom. *Swoosh: a generic approach to entity
  resolution.* VLDB Journal 18(1), 2009.
- [BLE09] Bleiholder, Naumann. *Data Fusion.* ACM Computing Surveys 41(1), 2009.
- [CHR12] Christen. *A Survey of Indexing Techniques for Scalable Record Linkage and Deduplication.* IEEE
  TKDE 24(9), 2012.
- [CSN] Clauset, Shalizi, Newman. *Power-law distributions in empirical data.* SIAM Review 51(4):661–703,
  2009. (The standard test against eyeballed log-log fits; used for P4, §14.)
- [DBS09] Dong, Berti-Équille, Srivastava. *Truth Discovery and Copying Detection in a Dynamic World.*
  PVLDB 2(1), 2009.
- [DUS14] Dusetzina, Tyree, Meyer, Green, Carpenter. *An Overview of Record Linkage Methods.* In: Linking
  Data for Health Services Research, AHRQ, 2014.
- [ERM80] Erman, Hayes-Roth, Lesser, Reddy. *The Hearsay-II Speech-Understanding System.* ACM Computing
  Surveys 12(2), 1980.
- [FRI10] Friston. *The free-energy principle: a unified brain theory?* Nature Reviews Neuroscience 11(2),
  2010.
- [FS69] Fellegi, Sunter. *A Theory for Record Linkage.* JASA 64(328), 1969.
- [KIR17] Kirkpatrick et al. *Overcoming catastrophic forgetting in neural networks.* PNAS 114(13), 2017.
- [KUM16] Kumaran, Hassabis, McClelland. *What Learning Systems Do Intelligent Agents Need? Complementary
  Learning Systems Theory Updated.* Trends in Cognitive Sciences 20(7), 2016.
- [LAI87] Laird, Newell, Rosenbloom. *Soar: An Architecture for General Intelligence.* Artificial
  Intelligence 33(1), 1987.
- [LI16] Li et al. *A Survey on Truth Discovery.* SIGKDD Explorations 17(2), 2016.
- [LIN20] Lin, Wang, Li, Gao. *Efficient Entity Resolution on Heterogeneous Records.* IEEE TKDE 32(4),
  2020.
- [MCS13] McSherry, Murray, Isaacs, Isard. *Differential Dataflow.* CIDR, 2013.
- [MEA90] Mead. *Neuromorphic Electronic Systems.* Proceedings of the IEEE 78(10), 1990.
- [RAO99] Rao, Ballard. *Predictive coding in the visual cortex.* Nature Neuroscience 2(1), 1999.
- [SPLINK] Linacre et al. *Splink: MoJ's open source library for probabilistic record linkage at scale.*
  International Journal of Population Data Science 7(3), 2022 (software; UK Ministry of Justice).
- [SUN06] Sun. *The CLARION Cognitive Architecture.* In: Cognition and Multi-Agent Interaction, 2006.
- [TOU10] Touboul, Destexhe. *Can Power-Law Scaling and Neuronal Avalanches Arise from Stochastic
  Dynamics?* PLoS ONE 5(2):e8982, 2010.
- [VOS17] Vos. *Using a Natural Business Key — the end of hash keys?* roelantvos.com, 2017 (industry note,
  not peer-reviewed).
- [WIL18] Wilting, Priesemann. *Inferring collective dynamical states from widely unobserved systems.*
  Nature Communications 9:2325, 2018.

*Enabling technologies, measurement, and the persistent-state landscape (§28, §32, §33), verified 2026.
Peer-reviewed silicon measurements and vendor/product claims are distinguished in the text; vendor
numbers are flagged unaudited where they appear, and no efficiency multiplier is cited without its
baseline and process node.*

- [AHM25] Ahmed, Baghdadi, Bunandar, et al. *Universal photonic artificial intelligence acceleration.*
  Nature 640:368–374, 2025. *(Photonic compute at energy parity with digital, not superiority.)*
- [AMB23] Ambrogio, Narayanan, Okazaki, et al. *An analog-AI chip for energy-efficient speech recognition
  and transcription.* Nature 620:768–775, 2023.
- [ESM11] Esmaeilzadeh, Blem, St. Amant, Sankaralingam, Burger. *Dark Silicon and the End of Multicore
  Scaling.* ISCA, 2011.
- [GU23] Gu, Dao. *Mamba: Linear-Time Sequence Modeling with Selective State Spaces.* arXiv:2312.00752,
  2023 (COLM 2024).
- [KHA18] Khan, Hirki, Niemi, Nurminen, Ou. *RAPL in Action: Experiences in Using RAPL for Power
  Measurements.* ACM TOMPECS 3(2), 2018.
- [LEG23] Le Gallo, Khaddam-Aljameh, Stanisavljevic, et al. *A 64-core mixed-signal in-memory compute
  chip based on phase-change memory for DNN inference.* Nature Electronics 6:680–693, 2023.
- [MOD23] Modha, et al. *Neural inference at the frontier of energy, space, and time.* Science
  382(6668):329–335, 2023 (IBM NorthPole; digital, non-spiking).
- [SHR24] Shrestha, Timcheck, Frady, Campos-Macias, Davies. *Efficient Video and Audio Processing with
  Loihi 2.* IEEE ICASSP, 2024.
- [SUN24] Sun, et al. *Learning to (Learn at Test Time): RNNs with Expressive Hidden States.*
  arXiv:2407.04620, 2024 (ICML 2025).
- [TRO24] Tröpgen, et al. *16 Years of SPEC Power: An Analysis of x86 Energy Efficiency Trends.*
  arXiv:2411.07062, 2024.
- [TSC24] Tschand, et al. (MLCommons). *MLPerf Power: Benchmarking the Energy Efficiency of ML Systems
  from Microwatts to Megawatts.* IEEE HPCA 2025 (arXiv:2410.12032), 2024.
- [YAN23] Yang, Adamek, Armour. *Part-time Power Measurements: nvidia-smi's Lack of Attention.*
  arXiv:2312.02741, 2023 (extended in Proc. SC '24).

## Appendix D — Version history

- **v0.5 (this edition).** Retitled to *A New Integration and Operating Model for Persistent AI* and
  repositioned as an alternative organisation for persistent, accountable systems rather than a
  replacement for the stored-program computer. Sharpened the central claim; added an explicit
  **CFA-Core / Accountable CFA / Experimental CFA** profile split (§3a) and tagged the reference
  specification's capabilities by profile, so universal fundamentals are not conflated with one
  implementation's choices. Corrected P3 to an **additive energy model** (`E = E_idle + β_change·change +
  β_query·queries`) predicting lower *marginal query energy*, not zero query-dependence, and required the
  evaluation to compare against a **strong stateful/incremental baseline**, not only stateless/RAG.
  Tightened formal claims (two-threshold hysteresis with clamping; P1 stationarity; P5 randomised/time-aware
  controls; P6 "increases" not "diverges"; P7 rolling validation under drift; "negentropy" as analogy).
  Moderated two identity claims (versioned threshold decisions and frozen/governed learned weights are
  auditable; the real objection is *silent, uncontrolled revision*). Added an honest novelty
  self-assessment (§33) and a new **Part IX — Applicability, Limits, and the Operating Model** (the
  win/lose domains, the failure boundary, economic gating, hybrid modes, and persistence risks with
  mitigations). Cleaned the bibliography (deduped, resolved provisional references, integrated CSN).
- **v0.4.** Split into a three-paper set: this theoretical paper, a separate CFA-0
  implementation paper, and a future empirical paper. Replaced the implementation report with a
  technology-neutral reference specification (Part V) and a measurement-free evaluation protocol (Part
  VI). Moderated claims: architectures are stateless *between task invocations/sessions*, not absolutely;
  the dynamical laws are labelled *proposed*; prediction error is the *principal* signal; a Gaussian
  cascade refutes the *criticality hypothesis*, not propagation. Refined memory (four *logical* policies;
  authority/event-time/provenance survivorship over newest-wins; GDPR-compatible, erasure-compatible
  accountability) and identity (exact keys give determinism, not correctness). Restored the calibrated-
  autonomy action law (§14a) and prediction P7. Added a title block (author, date, contact, licence),
  inline references and a verified bibliography, and an honest maturity assessment of the enabling
  hardware (§32). Removed absolute claims ("cannot hallucinate", "first machine of its kind").
- **v0.3.** Separated theory / mechanism / evidence / hardware into distinct parts; demoted the P3 energy
  result to a mechanism test; resolved a Stage-numbering collision; expanded prior art.
- **v0.2.** Added the Premise, prior-art and objections, a fuller machine treatment, and appendices.
- **v0.1.** First public edition.

---

*Correspondence on the reference specification (Part V) and the evaluation protocol (Part VI) is welcome
at the contact above. The accompanying CFA-0 implementation paper describes one concrete realisation; a
future empirical paper will report measured results once the protocol here has been run.*
