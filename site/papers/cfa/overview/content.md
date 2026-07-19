# Cognitive Fabric Architecture
### A New Integration and Operating Model for Persistent AI

**Author:** Thom Hoffer · **Contact:** thomhoffer@gmail.com
**Version:** v0.5 (public, theoretical edition) · **Date:** July 2026
**Licence:** text released under Creative Commons Attribution 4.0 (CC BY 4.0); accompanying reference code Apache-2.0.

> **How to read this paper.** This is the *theoretical* paper of a three-paper set. It defines the
> paradigm, its proposed dynamical laws, and the protocol by which it could be confirmed or refuted —
> and deliberately makes **no claim about any running system's measured performance.** A companion
> **CFA-0 implementation paper** (in preparation) describes one concrete software realisation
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
