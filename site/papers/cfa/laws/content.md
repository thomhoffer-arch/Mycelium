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
