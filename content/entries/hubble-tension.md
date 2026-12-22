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
last_reviewed: 2026-12-22
summary: Two ways of finding how fast the universe expands today give different answers, and the disagreement has become more significant as both have become more precise.
propositions:
  - Distance-ladder measurements of the nearby universe by the SH0ES team give the present expansion rate correctly within their stated uncertainty.
  - Measurements of the cosmic microwave background give the early-universe conditions correctly within their stated uncertainty.
  - The standard cosmological model correctly connects the early universe to the present one.
headline:
  value: "6.2 to 6.4 sigma"
  basis: The SH0ES distance-ladder value against cosmic microwave background values (SPT-3G alone, and Planck, ACT and SPT-3G combined), as stated by the SPT-3G collaboration.
  verified: true
  checked: { on: 2026-12-22, where: "arXiv:2506.20707v2, p. 40" }
depends_on:
  - The standard cosmological model holds between the release of the microwave background and today.
  - The SH0ES value is taken as the nearby measurement. With the CCHP values the gap largely closes.
figure:
  type: whisker
  data: hubble-constant
  caption: Early-universe inferences cluster low and the SH0ES ladder value sits high. The CCHP ladder values fall in between, so there are two disagreements in one picture. The Local Distance Network value reuses SH0ES and some CCHP data, so it is not a separate confirmation.
  alt: A whisker plot of the Hubble constant in kilometres per second per megaparsec. Three values inferred from the cosmic microwave background lie between about 66.6 and 67.2 with small error bars, and a shaded band marks the combined value. The SH0ES distance-ladder value lies near 73.2 with an error bar that does not reach the band. The Local Distance Network value, near 73.5 with a similar error bar, does not reach it either. Three CCHP distance-ladder values lie between about 67.8 and 70.4 with wider bars. One lensing value near 71.6 has a bar of about 3.5 on each side, wide enough to reach the SH0ES value but not the band.
relations:
  - type: shares_input_with
    target: cosmological-constant-problem
    note: The early-universe value assumes dark energy is a cosmological constant, the same quantity whose size the other entry cannot explain.
    provenance: editorial
  - type: shares_input_with
    target: dark-matter-null-searches
    note: The model that turns early-universe data into an expansion rate assumes cold dark matter, which has not been detected directly.
    provenance: editorial
references:
  - label: "SPT-3G D1 cosmology results, arXiv:2506.20707v2, 2026"
    url: https://arxiv.org/abs/2506.20707v2
    supports: "The three microwave background values, their mutual agreement, and the 6.2 and 6.4 sigma tensions with SH0ES."
    verified: true
    checked: { on: 2026-12-22, where: "v2, p. 2, p. 7, p. 39 and p. 40" }
  - label: "Breuval et al. (SH0ES), arXiv:2404.08038v2, 2024"
    url: https://arxiv.org/abs/2404.08038v2
    supports: "The SH0ES value and its uncertainty."
    verified: true
    checked: { on: 2026-12-22, where: "v2, p. 1 and p. 12" }
  - label: "Freedman et al. (CCHP), arXiv:2408.06153v3, 2025"
    url: https://arxiv.org/abs/2408.06153v3
    supports: "The three CCHP values, their reading as consistent with the standard model, the agreement of distances with SH0ES to about one percent on average, and the reply that the larger sample supersedes the SH0ES criticism."
    verified: true
    checked: { on: 2026-12-22, where: "v3, p. 1, p. 39 and p. 57" }
  - label: "Riess et al., arXiv:2408.11770v2, 2024"
    url: https://arxiv.org/abs/2408.11770v2
    supports: "The SH0ES side attributes the lower value of the CCHP JWST program, as it stood in 2024, to which supernovae were selected."
    verified: true
    checked: { on: 2026-12-22, where: "v2, title and p. 1" }
  - label: "H0DN Collaboration, The Local Distance Network, arXiv:2510.23823v1, 2025"
    url: https://arxiv.org/abs/2510.23823v1
    supports: "The Local Distance Network value, the data it combines, and its 7.1 sigma difference from an earlier combined microwave background value."
    verified: true
    checked: { on: 2026-12-22, where: "v1, p. 2, p. 13, p. 15 and p. 16" }
  - label: "TDCOSMO collaboration, arXiv:2506.03023v4, 2025"
    url: https://arxiv.org/abs/2506.03023v4
    supports: "The lensing value and its uncertainty."
    verified: true
    checked: { on: 2026-12-22, where: "v4, p. 1 and p. 17" }
  - label: "Early dark energy constraints with SPT-3G D1, arXiv:2507.23355v2, 2026"
    url: https://arxiv.org/abs/2507.23355v2
    supports: "Early dark energy shrinks the sound horizon; the residual tensions with and without DESI data; no strong evidence for the component."
    verified: true
    checked: { on: 2026-12-22, where: "v2, p. 2, p. 3 and p. 6" }
  - label: "Pantos and Perivolaropoulos, arXiv:2601.00650v2, 2026"
    url: https://arxiv.org/abs/2601.00650v2
    supports: "The split described as the distance ladder against all other methods."
    verified: true
    checked: { on: 2026-12-22, where: "v2, p. 1" }
  - label: "Cepheid-only distance ladder, arXiv:2509.09665v3, 2026"
    url: https://arxiv.org/abs/2509.09665v3
    supports: "A ladder without supernova distances gives a value between the camps, and other assumptions about the selection of host galaxies can raise it."
    verified: true
    checked: { on: 2026-12-22, where: "v3, p. 1" }
  - label: "CosmoVerse white paper, arXiv:2504.01669v3, 2025"
    url: https://arxiv.org/abs/2504.01669v3
    supports: "It is a community review of the observational tensions in cosmology."
    verified: true
    checked: { on: 2026-12-22, where: "v3, p. 1" }
---

<div data-level="1">

The universe is expanding. The Hubble constant says how fast. There are two main ways to find it. One measures distances to nearby galaxies step by step, like rungs on a ladder, and watches how fast those galaxies recede. The other studies the oldest light in the sky, the afterglow of the hot early universe, and uses the standard model of cosmology to work out what today's expansion rate should be.

In the figure the two groups sit apart, and the most precise results on each side do not overlap. Either a measurement has an undiscovered flaw, or the model that connects the early universe to today is missing something.

</div>

<div data-level="2">

The early-universe value is not a direct measurement. The cosmic microwave background (CMB) fixes the sound horizon, the distance sound waves travelled in the early plasma, and the standard model (LCDM) extrapolates forward from there. Three CMB experiments now agree with one another, and the smaller the error bars become, the harder the gap is to put down to chance.

On the nearby side there is a second disagreement. The SH0ES team calibrates exploding stars (type Ia supernovae) with Cepheid variable stars and finds the high value. The CCHP team calibrates them with other kinds of star and finds values in between, which it reads as consistent with the CMB. The SH0ES team traced the lower values of CCHP's earlier, smaller sample to the choice of supernovae. CCHP replies that its larger sample supersedes that criticism. The two teams' distances to galaxies agree on average to about one percent, yet their final values differ. A community project, the Local Distance Network, combines many distance methods, data from both teams among them, and lands on the high side.

</div>

<div data-level="3">

One proposed fix adds early dark energy, which shrinks the sound horizon. CMB data alone then leave a residual tension of 2.3 sigma (SPT-3G only) to 3.6 sigma (all three experiments). Adding DESI galaxy distances lowers this to 1.5 to 2.6 sigma, without strong evidence that the component exists.

Pantos and Perivolaropoulos argue the split is better described as the distance ladder against all other methods than as early against late. Their comparison leaves out CMB values that rely on the sound horizon. Time-delay lensing (TDCOSMO) lands nearer SH0ES but lacks the precision to decide. A ladder built on Cepheids without supernova distances falls between the camps, nearer SH0ES, and other assumptions about how its host galaxies were selected can raise it by up to one standard deviation.

A caution about the figure: CCHP quotes statistical and systematic uncertainties separately, and the bars are their quadrature sums, an atlas simplification. The Local Distance Network authors quote 7.1 sigma, but against an earlier combined CMB value than the band drawn here. The CosmoVerse white paper is a broad community review.

</div>
