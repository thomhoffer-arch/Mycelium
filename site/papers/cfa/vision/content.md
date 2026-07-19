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
