---
title: The neutron lifetime puzzle
short_title: Neutron lifetime
family: measurement
kind: measurement-tension
region: particle
standing: open
trend: stable
last_reviewed: 2026-11-21
summary: Neutrons counted in a beam seem to live several seconds longer than neutrons stored in a bottle, and nobody knows which experiments are off.
propositions:
  - Beam experiments, which count the protons from neutron decays, give the neutron lifetime correctly within their stated uncertainty.
  - Bottle experiments, which count the neutrons that survive in a trap, give the neutron lifetime correctly within their stated uncertainty.
  - Both methods measure the same quantity, because every neutron that disappears has decayed into a proton, an electron and an antineutrino.
headline:
  value: "about 5 sigma"
  basis: The average of beam experiments against the average of magnetic bottle experiments, as reported by CERN Courier in January 2026.
  verified: false
figure:
  type: whisker
  data: neutron-lifetime
  caption: The beam average sits about ten seconds above the bottle results. A beam experiment of a different design, at J-PARC, lands with the bottles.
  alt: A whisker plot of the neutron lifetime in seconds, ordered by year. The J-PARC pulsed-beam result from 2024 is near 877 with a wide error bar of 4.5. The UCNtau bottle result from 2025 is near 877.8 with no bar drawn. The bottle average is 877.8 with a bar of 0.3. The beam average is 888.1 with a bar of 2.0, well separated from the bottle values.
relations:
  - type: parallels
    target: newtons-constant
    note: The two cleanest cases of one quantity, different apparatus and incompatible answers, with no widely accepted new-physics account.
    provenance: editorial
references:
  - label: CERN Courier, The beam-bottle debate at PSI, January 2026
    url: https://cerncourier.com/a/the-beam-bottle-debate-at-psi/
    verified: false
  - label: Los Alamos National Laboratory, UCNtau result, July 2025
    url: https://www.lanl.gov/media/news/0731-free-neutron-record
    verified: false
  - label: Fermilab Lattice and MILC, first-row CKM unitarity, 2026 (preliminary)
    url: https://arxiv.org/html/2604.04715v1
    verified: false
---

<div data-level="1">

A neutron outside an atomic nucleus is unstable. It survives a little under fifteen minutes on average, then decays into a proton and two lighter particles.

There are two ways to time this. In the bottle method, very slow neutrons are stored in a trap, and the survivors are counted after a wait. In the beam method, neutrons fly through a detector that counts the protons their decays leave behind.

Both are careful experiments, refined over decades. The figure shows that they disagree. Beam neutrons seem to live several seconds longer than bottled ones, and the gap is much larger than the stated uncertainties.

</div>

<div data-level="2">

The two methods count different things. A bottle counts neutrons that disappear, whatever the cause. A beam counts decays that produce a proton. If neutrons could vanish in some way that leaves no proton, bottles would report a shorter lifetime, which is the direction observed. An uncounted loss of protons in the beam experiments would have the same effect.

The newest clue comes from J-PARC in Japan. It is a beam experiment of a different design: a pulsed beam passes through a gas chamber that records the decay electrons, and no protons are collected. Its value agrees with the bottles, though its uncertainty is still too large to settle the matter.

</div>

<div data-level="3">

The headline compares averages as reported in early 2026. The most precise single bottle result is UCNtau's. The J-PARC result is why suspicion now falls on the proton-counting beam experiments, but no specific flaw has been identified.

The lifetime is an input elsewhere. Together with the neutron's axial coupling it determines the quark-mixing element Vud, so the choice between beam and bottle shifts the first-row CKM unitarity test (the Cabibbo angle anomaly), itself a tension of two to three sigma. It is also an input to predictions of the light elements made in the first minutes of the universe.

All plotted values come from news reports and summaries, not from the experimental papers.

</div>
