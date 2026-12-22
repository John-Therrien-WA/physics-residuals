---
title: The neutron lifetime puzzle
short_title: Neutron lifetime
family: measurement
kind: measurement-tension
region: particle
standing: open
trend: stable
last_reviewed: 2026-12-22
summary: Neutrons counted in a beam seem to live several seconds longer than neutrons stored in a bottle, and nobody knows which experiments are off.
propositions:
  - Beam experiments, which count the protons from neutron decays, give the neutron lifetime correctly within their stated uncertainty.
  - Bottle experiments, which count the neutrons that survive in a trap, give the neutron lifetime correctly within their stated uncertainty.
  - Both methods measure the same quantity, because every neutron that disappears has decayed into a proton, an electron and an antineutrino.
headline:
  value: "4.6 sigma"
  basis: The average of the proton-counting beam experiments against the average of the bottle experiments, as stated by the J-PARC experiment in 2024.
  verified: true
  checked: { on: 2026-12-22, where: "arXiv:2412.19519v1, p. 1" }
figure:
  type: whisker
  data: neutron-lifetime
  caption: The two proton-counting beam experiments sit about ten seconds above the bottles. A beam experiment of a different design, at J-PARC, lands with the bottles.
  alt: A whisker plot of the neutron lifetime in seconds. Two beam experiments that count protons lie high, at 889.2 with a bar of 4.8 (1996) and at 887.7 with a bar of 2.3 (NIST, 2013). The J-PARC pulsed-beam result from 2024 lies at 877.2 with a bar of about 4 on each side. The UCNtau bottle result from 2025 lies at 877.83 with a bar of 0.3, and the average of eight bottle results at 878.3 with a bar of 0.4. The bottle bars do not reach either beam value.
references:
  - label: "Yue et al. (NIST beam), arXiv:1309.2623v2, 2013"
    url: https://arxiv.org/abs/1309.2623v2
    supports: "The NIST beam value and its uncertainty."
    verified: true
    checked: { on: 2026-12-22, where: "v2, p. 1 and p. 3" }
  - label: "Fuwa et al. (J-PARC), arXiv:2412.19519v1, 2024, preprint"
    url: https://arxiv.org/abs/2412.19519v1
    supports: "The J-PARC value and design, its agreement with the bottles, the 2.3 and 4.6 sigma figures, the scatter of its data sets, and the use of the lifetime for Vud and for the light elements."
    verified: true
    checked: { on: 2026-12-22, where: "v1, p. 1, p. 2 and p. 4" }
  - label: "Musedinovic et al. (UCNtau), Physical Review C 111, 045501, 2025"
    url: https://par.nsf.gov/servlets/purl/10609520
    supports: "The UCNtau value and its uncertainty."
    verified: true
    checked: { on: 2026-12-22, where: "p. 1 and p. 10" }
  - label: "Particle Data Group, neutron listing, 2026"
    url: https://pdg.lbl.gov/encoder_listings/s017.pdf
    supports: "The bottle average, its scale factor of 1.8, and the choice to average only bottle results."
    verified: true
    checked: { on: 2026-12-22, where: "listing printed 1 June 2026, p. 2 and p. 4" }
  - label: "Serebrov et al., arXiv:2011.13272, 2020"
    url: https://arxiv.org/abs/2011.13272
    supports: "Molecules inside the proton trap are proposed as the most probable explanation."
    verified: true
    checked: { on: 2026-12-22, where: "p. 1" }
  - label: "NIST group, reply to Serebrov et al., arXiv:2209.15049v1, 2022"
    url: https://arxiv.org/abs/2209.15049v1
    supports: "None of the issues raised leads the group to change its value."
    verified: true
    checked: { on: 2026-12-22, where: "v1, p. 1" }
  - label: "Caylor et al., arXiv:2506.01682v2, 2025"
    url: https://arxiv.org/abs/2506.01682v2
    supports: "Charge exchange with molecular hydrogen is unlikely to have affected the NIST result significantly."
    verified: true
    checked: { on: 2026-12-22, where: "v2, p. 1 and p. 16" }
  - label: "First-row CKM unitarity with Fermilab Lattice and MILC, arXiv:2604.04715v1, 2026"
    url: https://arxiv.org/abs/2604.04715v1
    supports: "The first-row deficit of two to three sigma, and neutron decay as not yet competitive."
    verified: true
    checked: { on: 2026-12-22, where: "v1, p. 1 and p. 2" }
---

<div data-level="1">

A neutron outside an atomic nucleus is unstable. It survives a little under fifteen minutes on average, then decays into a proton and two lighter particles.

There are two ways to time this. In the bottle method, very slow neutrons are stored in a trap, and the survivors are counted after a wait. In the beam method, neutrons fly through a detector that counts the protons their decays leave behind.

Both are careful experiments, refined over decades. The figure shows that they disagree. Beam neutrons seem to live several seconds longer than bottled ones, and the gap is several times the stated uncertainties.

</div>

<div data-level="2">

The two methods count different things. A bottle counts neutrons that disappear, whatever the cause. A beam counts decays that produce a proton. If neutrons could vanish in some way that leaves no proton, bottles would report a shorter lifetime, which is the direction observed. An uncounted loss of protons in the beam experiments would have the same effect.

The newest clue comes from J-PARC in Japan. It is a beam experiment of a different design: a pulsed beam passes through a gas chamber that records the decay electrons, and no protons are trapped and counted. Its value agrees with the bottles and lies 2.3 sigma below the average of the proton-counting experiments, too little to settle the matter.

</div>

<div data-level="3">

The two sides are unevenly supported. The proton-counting side rests mainly on one experiment, at NIST. The bottle side has many, but they scatter more than their stated errors allow, so the Particle Data Group enlarges the uncertainty of its bottle average by a factor of 1.8. It leaves the beam result out of that average. The J-PARC data sets also scatter, for a reason the authors have not determined.

Specific flaws have been proposed, and none is established. Serebrov and colleagues argue that molecules inside the proton trap make protons go uncounted. The NIST group replies that nothing raised leads it to change its value, and a later study, by largely the same group, finds charge exchange with molecular hydrogen (one possible gas) unlikely to have mattered.

The lifetime is an input elsewhere. With the neutron's axial coupling it determines the quark-mixing element Vud, which enters the first-row CKM unitarity test (the Cabibbo angle anomaly), itself a tension of two to three sigma. Neutron decay is not yet precise enough to compete there. The lifetime also feeds predictions of the light elements made in the first minutes of the universe.

</div>
