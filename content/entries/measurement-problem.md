---
title: The measurement problem
short_title: Measurement problem
family: interpretive
kind: interpretation
kind_alternatives:
  - kind: internal-inconsistency
    note: Hossenfelder and Maudlin read it as a genuine inconsistency within quantum theory as usually stated, not as a question of interpretation.
region: quantum-foundations
standing: open
last_reviewed: 2026-11-21
summary: Quantum theory's basic equation says a measurement should end in a blend of all possible results, yet every measurement ever made has shown exactly one.
propositions:
  - The wavefunction of a system is a complete description of it.
  - The wavefunction always evolves according to a linear equation, the Schrödinger equation.
  - Measurements have single, definite outcomes.
figure:
  type: polygon
  caption: Maudlin's trilemma. Any two corners together rule out the third, and each major account of quantum mechanics gives up a different one.
  alt: A triangle whose corners are three statements. The first, that the wavefunction is a complete description, is given up by hidden-variable theories such as pilot-wave theory. The second, that the wavefunction always evolves linearly, is given up by collapse theories. The third, that measurements have single definite outcomes, is given up by Everett's many-worlds theory.
  vertices:
    - label: The wavefunction is complete
      dropped_by: Hidden-variable theories (pilot wave)
    - label: It always evolves linearly
      dropped_by: Collapse theories
    - label: Measurements have single outcomes
      dropped_by: Everett (many worlds)
relations:
  - type: bears_on
    target: black-hole-information
    note: Both turn on whether quantum evolution is always unitary. An account that modifies unitary evolution to explain measurement outcomes changes the premises of the black hole paradox.
    provenance: editorial
references:
  - label: Maudlin 1995, doi:10.1007/BF00763473
    url: https://doi.org/10.1007/BF00763473
    verified: false
  - label: Stanford Encyclopedia of Philosophy, Philosophical Issues in Quantum Theory
    url: https://plato.stanford.edu/entries/qt-issues/
    verified: false
  - label: Hossenfelder, Good problems in the foundations of physics, Backreaction, 2019
    url: https://backreaction.blogspot.com/2019/01/good-problems-in-foundations-of-physics.html
    verified: false
  - label: Schlosshauer 2004, arXiv:quant-ph/0312059, on decoherence
    url: https://arxiv.org/abs/quant-ph/0312059
    verified: false
  - label: Pusey, Barrett and Rudolph, arXiv:1111.3328
    url: https://arxiv.org/abs/1111.3328
    verified: false
  - label: Leifer, review, arXiv:1409.1570
    url: https://arxiv.org/abs/1409.1570
    verified: false
  - label: Frauchiger and Renner 2018, arXiv:1604.07422
    url: https://arxiv.org/abs/1604.07422
    verified: false
  - label: Bong et al., Nature Physics 2020, arXiv:1907.05607
    url: https://arxiv.org/abs/1907.05607
    verified: false
  - label: Cavalcanti and Wiseman, arXiv:2106.04065
    url: https://arxiv.org/abs/2106.04065
    verified: false
  - label: Okon, Entropy 2025, PhilSci Archive 25504
    url: https://philsci-archive.pitt.edu/25504
    verified: false
  - label: Schmid, Yīng and Leifer, arXiv:2308.16220, review of six extended Wigner's friend arguments
    url: https://arxiv.org/abs/2308.16220
    verified: false
---

<div data-level="1">

Quantum mechanics is the most precisely tested theory in physics. Its central object, the wavefunction, usually describes a particle as a blend of possibilities at once, for example here and also there. Such a blend is called a superposition.

The theory's main equation says what happens when a measuring device meets such a particle. The device should become a blend too, with its pointer showing left and right together. Yet every measurement ever made shows one result.

The triangle states the problem exactly. Each corner is a statement that seems hard to give up, and logic allows at most two of them to be true. Every worked-out account of quantum mechanics drops one corner.

</div>

<div data-level="2">

The argument is short. Let a device measure a spin prepared in a superposition of up and down. If the Schrödinger equation is linear and applies to the device as well, the final state is a superposition of "device reads up" and "device reads down". If the wavefunction is the complete description, nothing in that state singles out one reading. Yet one reading occurs.

Textbooks add a collapse rule for measurements, without saying which physical processes count as measurements.

Each corner has a developed theory that drops it. Pilot-wave theories add definite particle positions to the wavefunction. Collapse theories change the equation. Everett's account keeps the equation and denies that only one outcome occurs. Decoherence explains why the alternatives stop interfering, but by wide agreement it does not select one. So far the dispute is empirically silent.

</div>

<div data-level="3">

The classification is itself contested. Hossenfelder counts this as a real inconsistency, since a postulated collapse conflicts with reductionism, and Maudlin's formulation is an inconsistency proof. The atlas files it as interpretive because the predictions of the formalism are agreed.

Others regard it as a pseudo-problem: if the quantum state represents knowledge and not a physical condition, nothing physical has to collapse. The Pusey-Barrett-Rudolph theorem restricts such views, which survive by rejecting one of its assumptions.

Extended Wigner's-friend arguments treat an observer as a quantum system. Frauchiger and Renner derive contradictory predictions from universal quantum theory, consistency between agents, and single outcomes. Bong and colleagues derive "Local Friendliness" inequalities and report a proof-of-principle violation. The force of these results is disputed: Okon argues they impose no interesting constraints, while Schmid, Yīng and Leifer read the strongest versions as supporting observer-relative outcomes.

</div>
