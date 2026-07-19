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
