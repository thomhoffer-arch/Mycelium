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
