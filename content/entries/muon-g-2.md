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
last_reviewed: 2026-12-22
summary: A long-standing gap between the measured and predicted magnetism of the muon closed when the prediction changed, leaving two ways of calculating it that disagree with each other.
propositions:
  - The Fermilab and Brookhaven measurements give the muon's anomalous magnetic moment correctly within their uncertainty.
  - The 2020 Standard Model prediction, built on electron-positron collision data, is correct within its uncertainty, and no undiscovered particles add to it.
  - Lattice QCD calculations of the same hadronic ingredient are correct within their uncertainty.
headline:
  value: "38 ± 63 (in units of 10^-11)"
  basis: The experimental world average minus the 2025 Theory Initiative prediction, which uses lattice QCD for the leading hadronic contribution, as stated by the Theory Initiative.
  verified: true
  checked: { on: 2026-12-22, where: "arXiv:2505.21476v3, p. 4 and p. 172" }
depends_on:
  - The leading-order hadronic vacuum polarization is taken from lattice QCD and not from electron-positron data.
figure:
  type: whisker
  data: muon-g-2
  caption: The 2020 prediction, built on collision data, sits well below the measurement. The newer predictions, built mainly on lattice calculations, overlap with it.
  alt: A whisker plot of the muon anomalous magnetic moment in units of ten to the minus eleven. The Fermilab final result and the experimental world average lie near 116592071 with error bars of about 15. The 2020 prediction from collision data lies at 116591810 with a bar of 43, far below them. The 2025 lattice-based prediction lies at 116592033 with a bar of 62, and the 2026 mostly lattice prediction at 116592052 with a bar of 36. Both of these reach the measured values.
relations:
  - type: parallels
    target: proton-radius
    note: Both were read as hints that muons behave differently from electrons, and both ended with a revision on the conventional side.
    provenance: editorial
references:
  - label: "Muon g-2 Collaboration, final Fermilab result, arXiv:2506.03069v1, 2025"
    url: https://arxiv.org/abs/2506.03069v1
    supports: "The Fermilab result and the experimental world average."
    verified: true
    checked: { on: 2026-12-22, where: "v1, p. 2 and p. 6" }
  - label: "Muon g-2 Collaboration, Run-2/3 result, arXiv:2308.06230v2, 2023"
    url: https://arxiv.org/abs/2308.06230v2
    supports: "The 2020 prediction lay 5.0 sigma from the Fermilab result of 2023."
    verified: true
    checked: { on: 2026-12-22, where: "v2, p. 6" }
  - label: "Muon g-2 Theory Initiative, White Paper 2020, arXiv:2006.04822v2"
    url: https://arxiv.org/abs/2006.04822v2
    supports: "The prediction built on collision data."
    verified: true
    checked: { on: 2026-12-22, where: "v2, p. 3 and p. 7" }
  - label: "Muon g-2 Theory Initiative, White Paper 2025, arXiv:2505.21476v3"
    url: https://arxiv.org/abs/2505.21476v3
    supports: "The lattice-based prediction, its agreement with experiment, and the statement that the collision data cannot be combined in a meaningful way."
    verified: true
    checked: { on: 2026-12-22, where: "v3, p. 4, p. 8, p. 172 and p. 173" }
  - label: "Boccaletti et al. (BMW/DMZ), hybrid calculation, arXiv:2407.10913v2, 2026"
    url: https://arxiv.org/abs/2407.10913v2
    supports: "The 2026 prediction, its half-sigma agreement with experiment, the comparison with KLOE, BaBar and CMD-3 in one window, and the 5.8 sigma of the 2020 prediction."
    verified: true
    checked: { on: 2026-12-22, where: "v2, p. 2, p. 6 and p. 7" }
  - label: "CMD-3 collaboration, arXiv:2302.08834v3, 2024"
    url: https://arxiv.org/abs/2302.08834v3
    supports: "The reason for the discrepancies between the collision experiments is unknown."
    verified: true
    checked: { on: 2026-12-22, where: "v3, p. 45" }
  - label: "Jegerlehner, rho-gamma mixing corrections, arXiv:2601.08101v1, 2026"
    url: https://arxiv.org/abs/2601.08101v1
    supports: "The mixing correction explains at least part of the gap, and most of it if the BMW value holds."
    verified: true
    checked: { on: 2026-12-22, where: "v1, p. 1 and p. 10" }
---

<div data-level="1">

The muon is a heavier cousin of the electron. It behaves like a tiny magnet, and the strength of that magnet can be both calculated and measured with extraordinary precision.

For years the two numbers disagreed. Many hoped the gap was the fingerprint of undiscovered particles. The experiment was repeated at Fermilab near Chicago, and its result held firm. What moved was the calculation.

One ingredient, the effect of quarks flickering in and out of empty space, is very hard to work out. A newer way of computing it on supercomputers gives a prediction that agrees with the measurement, as the figure shows. The older way, as it stood in 2020, disagrees with both, and the reason is not settled.

</div>

<div data-level="2">

The quantity is the anomalous magnetic moment, written a_mu = (g-2)/2. The hard ingredient is hadronic vacuum polarization (HVP). It can be obtained in two ways: from measured rates of electron-positron collisions that produce hadrons, or from first principles with lattice QCD, a numerical treatment of the strong force on a spacetime grid.

The 2020 prediction, built on the collision data, stood five sigma from Fermilab's 2023 result, and nearly six from the final average. The 2025 Theory Initiative White Paper switched to the lattice value, and the difference became consistent with zero. A 2026 calculation by the BMW/DMZ group, mostly lattice with a small part taken from experiments, is more precise still and agrees with experiment at half a sigma.

</div>

<div data-level="3">

The anomaly migrated instead of vanishing. The electron-positron data sets disagree among themselves: CMD-3 finds a larger HVP than earlier experiments, for reasons unknown. The 2025 White Paper finds it impossible to combine them in a meaningful way, gives no estimate from them, and calls resolving these tensions particularly important.

In one intermediate-distance window the BMW/DMZ lattice value differs from the KLOE-based one by about six sigma and from the BaBar-based one by 3.5, but from the CMD-3-based one by only 1.3. The authors suggest that the treatment of radiative corrections may be partly responsible. Jegerlehner argues that rho-gamma mixing explains at least part of the gap between the two methods, and most of it if the lower BMW value holds.

The White Papers quote total uncertainties only, and so does the experiment for the final value.

</div>
