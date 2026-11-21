---
title: The Hubble tension
short_title: Hubble tension
family: measurement
kind: measurement-tension
kind_alternatives:
  - kind: prediction-anomaly
    note: The early-universe value is a model inference from the standard cosmological model, not a direct measurement of today's expansion.
region: cosmology
standing: open
trend: growing
last_reviewed: 2026-11-21
summary: Two ways of finding how fast the universe expands today give different answers, and the gap has grown as both have become more precise.
propositions:
  - Distance-ladder measurements of the nearby universe by the SH0ES team give the present expansion rate correctly within their stated uncertainty.
  - Measurements of the cosmic microwave background give the early-universe conditions correctly within their stated uncertainty.
  - The standard cosmological model correctly connects the early universe to the present one.
headline:
  value: "6.2 to 6.4 sigma"
  basis: The SH0ES distance-ladder value against cosmic microwave background values (SPT-3G alone, and Planck, ACT and SPT-3G combined), as quoted in the SPT-3G paper.
  verified: false
depends_on:
  - The standard cosmological model holds between the release of the microwave background and today.
  - The SH0ES value is taken as the nearby measurement. With the CCHP values the gap largely closes.
figure:
  type: whisker
  data: hubble-constant
  caption: Early-universe inferences cluster low and the SH0ES ladder value sits high. The CCHP ladder values fall in between, so there are two disagreements in one picture.
  alt: A whisker plot of the Hubble constant in kilometres per second per megaparsec. Three values inferred from the cosmic microwave background lie between about 66.6 and 67.2 with small error bars, and a shaded band marks the combined value. The SH0ES distance-ladder value lies near 73.2 with an error bar that does not reach the band. Three CCHP distance-ladder values lie between about 67.8 and 70.4 with wider bars. One lensing value near 71.6 has no error bar.
relations:
  - type: shares_input_with
    target: cosmological-constant-problem
    note: The early-universe value assumes dark energy is a cosmological constant, the same quantity whose size the other entry cannot explain.
    provenance: editorial
  - type: shares_input_with
    target: dark-matter-null-searches
    note: The model that turns early-universe data into an expansion rate assumes cold dark matter, which has not been detected directly.
    provenance: editorial
  - type: parallels
    target: neutron-lifetime
    note: In both, two classes of method agree internally and disagree with each other at high significance.
    provenance: editorial
references:
  - label: SPT-3G D1 cosmology results, 2025 (source of the CMB values and the quoted SH0ES value)
    url: https://arxiv.org/pdf/2506.20707
    verified: false
  - label: Freedman et al., CCHP status report with JWST, 2024
    url: https://arxiv.org/abs/2408.06153
    verified: false
  - label: Physics World, Cosmic conflict continues
    url: https://physicsworld.com/a/cosmic-conflict-continues-new-data-fuel-the-hubble-tension-debate/
    verified: false
  - label: Pantos and Perivolaropoulos, sound-horizon-free measurements, 2026
    url: https://arxiv.org/abs/2601.00650v1
    verified: false
  - label: SPT-3G constraints on early dark energy, 2025
    url: https://www.arxiv.org/abs/2507.23355
    verified: false
  - label: Cepheid-only measurement at 2 percent precision, 2026 revision
    url: https://arxiv.org/abs/2509.09665
    verified: false
  - label: CosmoVerse white paper, 2025
    url: https://arxiv.org/pdf/2504.01669
    verified: false
---

<div data-level="1">

The universe is expanding. The Hubble constant says how fast. There are two main ways to find it. One measures distances to nearby galaxies step by step, like rungs on a ladder, and watches how fast those galaxies recede. The other studies the oldest light in the sky, the afterglow of the hot early universe, and uses the standard model of cosmology to work out what today's expansion rate should be.

In the figure the two groups sit apart, and the most precise results on each side do not overlap. Either a measurement has an undiscovered flaw, or the model that connects the early universe to today is missing something.

</div>

<div data-level="2">

The early-universe value is not a direct measurement. The cosmic microwave background (CMB) fixes the sound horizon, the distance sound waves travelled in the early plasma, and the standard model (LCDM) extrapolates forward from there. Three CMB experiments now agree with one another, and their shrinking error bars are what makes the gap grow.

On the nearby side there is a second disagreement. The SH0ES team calibrates exploding stars (type Ia supernovae) with Cepheid variable stars and finds the high value. The CCHP team calibrates them with other kinds of star and finds values in between, which it reads as consistent with the CMB. That conclusion has met opposition. The two teams' distances to individual galaxies agree to about one percent, yet their final values differ.

</div>

<div data-level="3">

The leading class of fix shrinks the sound horizon with early dark energy. SPT-3G now bounds that component tightly, and with it a residual tension between roughly 2.3 and 3.6 sigma remains, depending on the data combination. Pantos and Perivolaropoulos argue the split is better described as the distance ladder against all other methods than as early against late. Time-delay lensing (TDCOSMO) lands nearer SH0ES but lacks the precision to decide, and a 2026 Cepheid-only analysis sits between the camps.

Two cautions about the figure. CCHP quotes statistical and systematic uncertainties separately; the bars here are their quadrature sums, an atlas simplification. The SH0ES value is the one quoted in the SPT-3G paper. The CosmoVerse white paper is the standard compilation.

</div>
