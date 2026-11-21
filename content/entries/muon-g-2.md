---
title: The muon's magnetic moment
short_title: Muon g-2
family: anomaly
kind: prediction-anomaly
kind_alternatives:
  - kind: measurement-tension
    note: What remains is a disagreement between two ways of obtaining one theory input, electron-positron data and lattice calculations.
region: particle
standing: partly-resolved
trend: shrinking
last_reviewed: 2026-11-21
summary: A long-standing gap between the measured and predicted magnetism of the muon closed when the prediction changed, leaving two ways of calculating it that disagree with each other.
propositions:
  - The Fermilab and Brookhaven measurements give the muon's anomalous magnetic moment correctly within their uncertainty.
  - The Standard Model prediction built on electron-positron collision data is correct within its uncertainty.
  - The Standard Model prediction built on lattice QCD calculations is correct within its uncertainty.
headline:
  value: "38 ± 63 (in units of 10^-11)"
  basis: The experimental world average minus the 2025 Theory Initiative prediction, which uses lattice QCD for the leading hadronic contribution.
  verified: false
depends_on:
  - The hadronic vacuum polarization is taken from lattice QCD and not from electron-positron data.
resolution: The measurement held while the Standard Model prediction moved to a lattice-based value in 2025. The earlier data-driven way of computing the same input still disagrees with the lattice, for reasons not yet understood.
figure:
  type: whisker
  data: muon-g-2
  caption: The measurement and the current prediction overlap. The prediction's error bar is now several times wider than the measurement's.
  alt: A whisker plot of the muon anomalous magnetic moment in units of ten to the minus eleven. The Fermilab final result and the experimental world average lie near 116592071 with error bars of about 15. The 2025 Theory Initiative prediction lies at 116592033 with an error bar of 62, which reaches the measured values.
relations:
  - type: parallels
    target: w-boson-mass
    note: The two headline particle anomalies of the early 2020s both closed without new physics, one by a changed prediction and one by an isolated outlier.
    provenance: editorial
  - type: parallels
    target: proton-radius
    note: Both were read as hints that muons behave differently from electrons, and both ended with a revision on the conventional side.
    provenance: editorial
references:
  - label: Muon g-2 Collaboration, final Fermilab result, 2025
    url: https://arxiv.org/abs/2506.03069
    verified: false
  - label: Muon g-2 Theory Initiative, White Paper 2025
    url: https://arxiv.org/abs/2505.21476
    verified: false
  - label: CNRS, on the BMW/DMZ hybrid calculation (Nature 653, 373, 2026)
    url: https://www.inp.cnrs.fr/en/cnrsinfo/reconciling-standard-model-muon-anomaly
    verified: false
  - label: Physics World, Muon g-2 achieves record precision but theoretical tensions remain, 2025
    url: https://physicsworld.com/a/muon-g-2-achieves-record-precision-but-theoretical-tensions-remain/
    verified: false
  - label: ScienceBlog, on the lattice against collider-data window comparison (secondary)
    url: https://scienceblog.com/sb-n-muon-g-2-calculations-match-fermilab-but-clash-with-four-decades-of-collider-data/
    verified: false
  - label: Preprint on rho-gamma mixing corrections, 2026
    url: https://arxiv.org/html/2601.08101v1
    verified: false
---

<div data-level="1">

The muon is a heavier cousin of the electron. It behaves like a tiny magnet, and the strength of that magnet can be both calculated and measured with extraordinary precision.

For years the two numbers disagreed. Many hoped the gap was the fingerprint of undiscovered particles. The experiment was repeated at Fermilab near Chicago, and its result held firm. What moved was the calculation.

One ingredient, the effect of quarks flickering in and out of empty space, is very hard to work out. A newer way of computing it on supercomputers gives a prediction that agrees with the measurement, as the figure shows. The older way still disagrees with the new one, and nobody knows why.

</div>

<div data-level="2">

The quantity is the anomalous magnetic moment, written a_mu = (g-2)/2. The hard ingredient is hadronic vacuum polarization (HVP). It can be obtained in two ways: from measured rates of electron-positron collisions that produce hadrons, or from first principles with lattice QCD, a numerical treatment of the strong force on a spacetime grid.

Predictions built on the collision data stood about five sigma from experiment. The 2025 Theory Initiative White Paper switched to the lattice value, and the difference became consistent with zero. A 2026 hybrid calculation by the BMW/DMZ group, more precise still, is reported to agree with experiment at about half a sigma.

</div>

<div data-level="3">

The anomaly migrated instead of vanishing. The electron-positron data sets disagree among themselves: CMD-3 finds a larger HVP than earlier experiments, for unknown reasons, and the data-driven method is described as currently unable to give a reliable estimate. In one intermediate-distance window the 2026 lattice-based value is reported to differ from the KLOE-based value by about six sigma and from the BaBar-based one by about 3.5. That comparison rests on a secondary source. A January 2026 preprint attributes most of the gap to rho-gamma mixing corrections. If the older data prevailed, the original discrepancy could return.

Left out of the figure for lack of sourced values: the earlier data-driven prediction and the 2026 hybrid result.

</div>
