---
title: The measurement problem
short_title: Measurement problem
family: interpretive
kind: interpretation
kind_alternatives:
  - kind: internal-inconsistency
    note: Hossenfelder calls it an actual inconsistency, and a mistake to treat as a problem of interpretation.
region: quantum-foundations
standing: open
last_reviewed: 2026-12-22
summary: Quantum theory's basic equation says a measurement should end in a blend of all possible results, yet every measurement ever made has shown exactly one.
propositions:
  - The wavefunction of a system is a complete description of it.
  - The wavefunction always evolves according to a linear equation, such as the Schrödinger equation.
  - Measurements have single, definite outcomes.
figure:
  type: polygon
  caption: Maudlin's trilemma. Any two corners together speak against the third, and the three best-known realist accounts of quantum mechanics each give up a different one.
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
  - label: "Maudlin, Three measurement problems, Topoi 14, 7, 1995"
    url: https://doi.org/10.1007/BF00763473
    supports: "The three claims and the argument that they conflict. The paper is behind a paywall and was read only as quoted by Muller."
    verified: false
  - label: "Muller, arXiv:2305.10206v2, 2023"
    url: https://arxiv.org/abs/2305.10206v2
    supports: "Quotes Maudlin's three claims, and his remark that they are not strictly incompatible without a symmetry argument."
    verified: true
    checked: { on: 2026-12-22, where: "v2, p. 10 and p. 11" }
  - label: "Myrvold, Philosophical Issues in Quantum Theory, Stanford Encyclopedia of Philosophy, revised 2022"
    url: https://plato.stanford.edu/entries/qt-issues/
    supports: "Which accounts deny completeness, change the dynamics, or keep both, and that some deny the quantum state represents reality at all."
    verified: true
    checked: { on: 2026-12-22, where: "section 4.2, revision of 23 March 2022" }
  - label: "Fan et al., arXiv:2209.13084v2, 2022"
    url: https://arxiv.org/abs/2209.13084v2
    supports: "The most precise confrontation of theory and measurement, the electron's magnetic moment."
    verified: true
    checked: { on: 2026-12-22, where: "v2, p. 1" }
  - label: "Hossenfelder, Good problems in the foundations of physics, Backreaction, 2019"
    url: https://backreaction.blogspot.com/2019/01/good-problems-in-foundations-of-physics.html
    supports: "The measurement problem is an actual inconsistency, because the measurement postulate conflicts with reductionism."
    verified: true
    checked: { on: 2026-12-22, where: "section The Measurement Problem" }
  - label: "Schlosshauer, arXiv:quant-ph/0312059v4, on decoherence"
    url: https://arxiv.org/abs/quant-ph/0312059v4
    supports: "Within the orthodox interpretation decoherence cannot explain the step to single outcomes."
    verified: true
    checked: { on: 2026-12-22, where: "v4, p. 21" }
  - label: "Carlesso and Donadi, arXiv:2508.18822v1, 2025, on collapse models"
    url: https://arxiv.org/abs/2508.18822v1
    supports: "Collapse models predict differently from quantum mechanics, and experiments have excluded part of their parameter range."
    verified: true
    checked: { on: 2026-12-22, where: "v1, p. 1 and p. 20" }
  - label: "Pusey, Barrett and Rudolph, arXiv:1111.3328v3, 2012"
    url: https://arxiv.org/abs/1111.3328v3
    supports: "The theorem, its two main assumptions, and who would deny the first."
    verified: true
    checked: { on: 2026-12-22, where: "v3, p. 1 and p. 4" }
  - label: "Leifer, review, arXiv:1409.1570v2, 2014"
    url: https://arxiv.org/abs/1409.1570v2
    supports: "The theorem was never intended to rule out neo-Copenhagen approaches."
    verified: true
    checked: { on: 2026-12-22, where: "v2, p. 45 and p. 50" }
  - label: "Frauchiger and Renner, arXiv:1604.07422v2, 2018"
    url: https://arxiv.org/abs/1604.07422v2
    supports: "The three assumptions and the contradictory statements that follow from them."
    verified: true
    checked: { on: 2026-12-22, where: "v2, p. 2 and p. 8" }
  - label: "Bong et al., arXiv:1907.05607v4, 2023"
    url: https://arxiv.org/abs/1907.05607v4
    supports: "The Local Friendliness theorem and the proof-of-principle experiment with a photon's path as observer."
    verified: true
    checked: { on: 2026-12-22, where: "v4, p. 1, p. 2 and p. 6" }
  - label: "Cavalcanti and Wiseman, arXiv:2106.04065v2, 2021"
    url: https://arxiv.org/abs/2106.04065v2
    supports: "They suggest that keeping Leibniz's principle requires rejecting the absoluteness of observed events."
    verified: true
    checked: { on: 2026-12-22, where: "v2, p. 1, p. 2 and p. 5" }
  - label: "Okon, arXiv:2204.12015v2, 2025"
    url: https://arxiv.org/abs/2204.12015v2
    supports: "Local Friendliness fails to set interesting constraints on physical reality."
    verified: true
    checked: { on: 2026-12-22, where: "v2, p. 1 and p. 3" }
  - label: "Schmid, Yīng and Leifer, arXiv:2308.16220v3, 2024, review of extended Wigner's friend arguments"
    url: https://arxiv.org/abs/2308.16220v3
    supports: "Local Friendliness is the most compelling argument, and forces a choice between a weak locality and absolute outcomes."
    verified: true
    checked: { on: 2026-12-22, where: "v3, p. 3" }
---

<div data-level="1">

Quantum theory underlies the most precise agreement between calculation and measurement in physics. Its central object, the wavefunction, usually describes a particle as a blend of possibilities at once, for example here and also there. Such a blend is called a superposition.

The theory's main equation says what happens when a measuring device meets such a particle. The device should become a blend too, with its pointer showing left and right together. Yet every measurement ever made shows one result.

The triangle states the problem. Each corner seems hard to give up, yet together the three appear to conflict. The best-known accounts that take the wavefunction to describe reality each drop one corner. Others deny that it describes reality at all.

</div>

<div data-level="2">

The argument is short. Let a device measure a spin prepared in a superposition of up and down. If the Schrödinger equation is linear and applies to the device as well, the final state is a superposition of "device reads up" and "device reads down". If the wavefunction is the complete description, nothing in that state singles out one reading, since it treats both alike. Yet one reading occurs.

Textbooks add a collapse rule for measurements, without saying which physical processes count as measurements.

Each corner has a developed theory that drops it. Pilot-wave theories add definite particle positions to the wavefunction. Collapse theories change the equation. Everett's account keeps the equation and denies that only one outcome occurs. Decoherence explains why the alternatives stop interfering, but within the orthodox interpretation it cannot explain why a single one occurs. Collapse theories make predictions of their own, and experiments have ruled out part of their range.

</div>

<div data-level="3">

The classification is itself contested. Hossenfelder counts this as an actual inconsistency, since the measurement postulate conflicts with reductionism. Maudlin argues that the three claims conflict, but, as quoted by Muller, grants that this takes a symmetry argument and not logic alone. The atlas files it as interpretive because the formalism's predictions for ordinary experiments are agreed.

If the quantum state represents knowledge and not a physical condition, nothing physical has to collapse. The Pusey-Barrett-Rudolph theorem rules this out for systems that have real physical states, when independently prepared systems have independent ones. Views that reject the first premise, such as Copenhagen-type ones, lie outside its scope.

Extended Wigner's-friend arguments treat an observer as a quantum system. Frauchiger and Renner derive contradictory statements from universal quantum theory, consistency between agents, and single outcomes. Bong and colleagues prove a "Local Friendliness" theorem and test it in a proof-of-principle experiment, with a photon's path as the observer. Okon argues that it sets no interesting constraints. Schmid, Yīng and Leifer find it the most compelling argument, forcing a choice between a weak locality and absolute outcomes. Cavalcanti and Wiseman suggest that keeping Leibniz's principle (what no experiment can tell apart should be modelled as the same) requires giving up absolute outcomes.

</div>
