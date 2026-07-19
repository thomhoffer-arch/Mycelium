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
