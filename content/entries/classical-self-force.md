---
title: The self-force of a point charge
short_title: Classical self-force
family: contradiction
kind: internal-inconsistency
region: classical
standing: partly-resolved
last_reviewed: 2026-11-21
summary: In classical electromagnetism a point-like charge should feel its own field, but working out that force gives infinities, runaway motion, or effects that come before their causes.
propositions:
  - Maxwell's equations hold exactly, including for the field a charge produces itself.
  - A charge moves according to the Lorentz force law applied to the total field at its position.
  - Energy and momentum are conserved, so a radiating charge loses the energy it radiates.
  - Charged particles are points with no size.
relations:
  - type: parallels
    target: cosmological-constant-problem
    note: In both, a divergent or enormous self-energy is absorbed into a measured parameter, the particle's mass here and the cosmological constant there.
    provenance: editorial
  - type: parallels
    target: measurement-problem
    note: Each is stated as a short list of propositions that cannot all hold, and whether it is a true inconsistency depends on what is taken to be the theory.
    provenance: editorial
references:
  - label: Dirac 1938, doi:10.1098/rspa.1938.0124
    url: https://doi.org/10.1098/rspa.1938.0124
    verified: false
  - label: Rohrlich 1997, doi:10.1119/1.18719
    url: https://doi.org/10.1119/1.18719
    verified: false
  - label: Gralla, Harte and Wald, arXiv:0905.2391
    url: https://arxiv.org/abs/0905.2391
    verified: false
  - label: Spohn, arXiv:math-ph/9908024
    url: https://arxiv.org/abs/math-ph/9908024
    verified: false
  - label: Vickers 2008, arXiv:0711.3092, on the Frisch debate
    url: https://arxiv.org/abs/0711.3092
    verified: false
  - label: Frisch, Conceptual problems in classical electrodynamics, Philosophy of Science, 2008
    url: https://www.cambridge.org/core/journals/philosophy-of-science/article/conceptual-problems-in-classical-electrodynamics/64F3F1A9A862946EC19A6C5A42B43ED3
    verified: false
  - label: Notre Dame Philosophical Reviews, review of Frisch, Inconsistency, Asymmetry, and Non-Locality
    url: https://ndpr.nd.edu/reviews/inconsistency-asymmetry-and-non-locality-a-philosophical-investigation-of-classical-electrodynamics/
    verified: false
---

<div data-level="1">

An electric charge creates an electric field around itself, and fields push on charges. Does a charge feel its own field?

It must, somehow. A charge that is shaken gives off light, and the light carries energy away, so something has to push back on the charge. Classical electromagnetism, the theory behind radio and electric motors, struggles to say what.

If the charge is a point with no size, its own field is infinite exactly where it sits. The standard repair leads to an equation with absurd solutions: a particle that speeds up forever with nothing pushing it, or one that starts to move before the push arrives. The textbook ingredients cannot all be exactly true together.

</div>

<div data-level="2">

The equation is the Abraham-Lorentz-Dirac equation. It is obtained by absorbing the infinite self-energy into the particle's measured mass, an early form of renormalization. It contains the third time derivative of position, so the starting position and velocity no longer fix the motion. The extra freedom admits runaway solutions, and removing them by hand produces pre-acceleration.

Physicists have a working answer. For a small extended body the self-force can be derived rigorously, and the derivation shows that the pathological equation is not the fundamental one. The reduced-order (Landau-Lifshitz) form, which treats the self-force as a small correction, is the self-consistent approximation.

What remains disputed is the strictly point-like charge.

</div>

<div data-level="3">

This is the philosophy literature's central case of an allegedly inconsistent yet successful theory. Frisch (2005) argued that the standard modelling assumptions are jointly inconsistent, so accepting a theory cannot require its consistency. Belot questioned whether the force law Frisch used is necessary. Muller called the argument flawed and the problems solved. Vickers argued that both replies miss Frisch's background assumptions. Frisch later conceded that the inconsistency "in itself is less telling" than first suggested, while maintaining that the case undermines the traditional picture of theories.

The lesson this atlas takes from the debate: whether "classical electrodynamics" is inconsistent has no answer until its propositions are fixed, which is why the four above are listed separately.

A related puzzle, the 4/3 problem of electromagnetic mass, is regarded as resolved.

</div>
