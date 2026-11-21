---
title: Turbulence
family: unexplained
kind: not-computable
kind_alternatives:
  - kind: rigor-gap
    note: Part of the gap is mathematical. It is not proved that the fluid equations always have smooth solutions in three dimensions.
region: classical
standing: open
last_reviewed: 2026-11-21
summary: The equations for flowing fluids are known and trusted, yet the regular patterns measured in turbulent flow have never been derived from them.
propositions:
  - "Observed: turbulent flows share measured regularities, among them a fixed law for how energy is spread across swirl sizes, energy loss that stays finite as viscosity shrinks, and steady departures from the simplest scaling."
  - "Expected source: the Navier-Stokes equations, the accepted description of fluid motion, should yield all of these."
  - "Not delivered: no derivation of the energy spectrum, of the finite energy loss or of the departures from simple scaling exists, and it is not proved that smooth solutions of the equations always exist."
relations:
  - type: bears_on
    target: coronal-heating
    note: One of the two leading explanations of the hot corona relies on turbulence in magnetised gas, which inherits this gap.
    provenance: editorial
references:
  - label: Frisch, Turbulence, The Legacy of A. N. Kolmogorov, Cambridge University Press, 1995
    verified: false
  - label: Sreenivasan and Antonia, The phenomenology of small-scale turbulence, Annual Review of Fluid Mechanics 29, 435, 1997
    verified: false
  - label: Clay Mathematics Institute, Navier-Stokes equation, Millennium Prize Problem page
    url: https://www.claymath.org/millennium/navier-stokes-equation/
    verified: false
  - label: Avila, Barkley and Hof, Transition to turbulence in pipe flow, Annual Review of Fluid Mechanics 55, 575, 2023
    url: https://research-explorer.ista.ac.at/download/12682/12691/2023_AnnReviewFluidMech_Avila.pdf
    verified: false
  - label: Hof, Directed percolation and the transition to turbulence, Nature Reviews Physics, 2023
    url: https://www.nature.com/articles/s42254-022-00539-y
    verified: false
  - label: Deng, Hani and Ma, Hilbert's sixth problem, derivation of fluid equations via Boltzmann's kinetic theory, arXiv 2503.01800, 2025
    url: https://arxiv.org/abs/2503.01800
    verified: false
---

<div data-level="1">

Stir milk into coffee and the liquid breaks into swirls within swirls. That is turbulence. It is in every river, in the air behind a moving car and in the smoke above a candle.

The equations that describe how a fluid moves are known and trusted. Yet nobody has managed to work out from them the simple patterns that experiments find in turbulent flow, such as how the energy of the motion is shared between large swirls and small ones.

Mathematicians cannot even prove that the equations always have a sensible solution. One piece has been solved: how smooth flow in a pipe first turns turbulent.

</div>

<div data-level="2">

Three regularities are measured again and again. The energy spectrum falls off with wavenumber as a power law with exponent minus five thirds over the range of scales between stirring and friction (the Kolmogorov law). The rate of energy dissipation stays finite as viscosity goes to zero, sometimes called the zeroth law of turbulence. And higher-order structure functions, which measure velocity differences between nearby points, depart steadily from Kolmogorov's 1941 scaling. That departure is called intermittency.

Kolmogorov's argument is dimensional reasoning, not a derivation. From the Navier-Stokes equations themselves, only one exact result of this kind is known: the four-fifths law for the third-order structure function.

</div>

<div data-level="3">

Multifractal and She-Leveque models fit the anomalous exponents without deriving them. Renormalisation-group and closure approaches are uncontrolled. Onsager's conjecture on the minimal regularity needed for anomalous dissipation was proved by Isett in 2018 for weak solutions of the Euler equations, which does not show that physical turbulence realises it. Global existence and smoothness for the three-dimensional equations is a Millennium Prize Problem.

The solved part is the onset in pipes. Pipe flow is linearly stable, yet becomes turbulent near a Reynolds number of about two thousand. Turbulence first appears as localised puffs that decay or split, and the critical point is where splitting outpaces decay. The transition is argued to belong to the directed percolation class, with open details for pipes proper.

The 2025 preprint by Deng, Hani and Ma derives fluid equations from colliding hard spheres in the dilute limit. It does not address turbulence or regularity. No source newer than 2024 on the scaling problem was found for this entry.

</div>
