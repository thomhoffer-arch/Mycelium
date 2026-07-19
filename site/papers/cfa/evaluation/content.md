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
