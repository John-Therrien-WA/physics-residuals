# Writing an entry

One conflict per file in `entries/`, named `<slug>.md`. The slug is the entry's
permanent identity and its URL. The schema that validates the front matter is
`src/content.config.ts`; the allowed values for `family`, `kind`, `region`,
`standing`, `trend` and relation `type` are in `src/lib/taxonomy.ts`.

## Rules

1. **State the clash as propositions.** `propositions` lists the specific
   statements that cannot all hold. "Theory X is inconsistent" is not an entry;
   "A, B and C cannot all be true" is. For a phenomenon without a theory, state
   what is observed and what the candidate framework fails to deliver.
2. **Numbers live in data, not prose.** Every measured value goes in a
   `measurements/<quantity>.yaml` file with its source. Prose may say "about
   five sigma" but never carries the values themselves.
3. **Mark what has been checked.** `verified: true` on a reference, a
   measurement or the headline means someone opened the primary source and
   confirmed the claim against it. It comes with `checked`: the day, and where
   the claim stands (version and page), because later versions of a paper can
   carry other values. A reference also says what it `supports`: the flag is
   about that claim, not about the paper as a whole. The build fails when
   either is missing. Anything else stays `false` and the site shows it as
   unverified. Never set `true` on trust.
4. **Say whose connection it is.** Each relation carries `provenance`:
   `literature` when a cited source draws the link, `editorial` when the atlas
   draws it. Editorial links are drawn dashed. A `parallels` link names, in its
   `note`, the mechanism or method the two entries share. Being the same kind of
   conflict, or having ended in a similar way, is not enough.
5. **Depth is cumulative.** The body has three blocks. Level 1 must stand
   alone for a curious reader with no physics. Level 2 adds what a physics
   student needs. Level 3 adds what a researcher wants: the live disputes, the
   assumption dependence, the best reviews. A higher level adds to the lower
   ones and never restates them.
6. **Figures carry the explanation.** Write the body as commentary on the key
   figure, not the other way round. Keep each level short: level 1 under about
   120 words, levels 2 and 3 under about 180 each.
7. **No em dashes.** Use commas, colons, parentheses or sentence breaks.

## Front matter

```yaml
---
title: The Hubble tension
short_title: Hubble tension          # optional, for cards
family: measurement                  # see taxonomy.ts
kind: measurement-tension
kind_alternatives:                   # optional: classification is often contested
  - kind: prediction-anomaly
    note: The early-universe value is a model inference, not a direct measurement.
region: cosmology
standing: open                       # open | partly-resolved | resolved | disputed-as-problem
trend: growing                       # optional: growing | stable | shrinking
first_noted: 2013                    # optional year
last_reviewed: 2026-11-21
summary: One sentence, at most 240 characters, readable by anyone.
propositions:
  - First statement.
  - Second statement.
headline:                            # optional: the one number people quote
  value: "about 6 sigma"
  basis: Which two results it compares, and whose comparison it is.
  verified: false
depends_on:                          # optional: assumptions the headline number rests on
  - The standard cosmological model holds between recombination and today.
resolution: How it ended.            # resolved entries only, one or two sentences
figure:
  type: whisker                      # whisker | polygon
  data: hubble-constant              # whisker only: measurements/<data>.yaml
  caption: What the reader should see in the figure.
  alt: A full description for a reader who cannot see it.
relations:
  - type: bears_on                   # see RELATIONS in taxonomy.ts
    target: some-other-slug          # must be an existing entry
    note: One line saying why.
    provenance: editorial            # literature | editorial
    reference: Optional citation when provenance is literature.
references:
  - label: Author, short title, year
    url: https://arxiv.org/abs/0000.00000v2     # the version that was read
    supports: The claim in this entry that rests on it, in one sentence.
    verified: true
    checked: { on: 2026-12-22, where: "v2, p. 4" }   # PDF page; required with verified: true
---
```

A `polygon` figure draws the propositions as the corners of a triangle (or a
square or pentagon) and shows which known position gives up which corner:

```yaml
figure:
  type: polygon
  caption: Any two can be kept. Each known response gives up the third.
  alt: ...
  vertices:
    - label: Short form of proposition 1    # at most about 6 words
      dropped_by: Who or what denies it
```

## Body

```markdown
<div data-level="1">

Plain-language paragraph or two.

</div>

<div data-level="2">

Student-level addition.

</div>

<div data-level="3">

Researcher-level addition.

</div>
```

The blank lines inside each block are required for the Markdown to render.

## Measurements file

```yaml
quantity: Hubble constant
symbol: H0
unit: km/s/Mpc
order: listed                # listed | year (year draws a history, oldest first)
methods:                     # at most three method classes, key: label
  early: Inferred from the early universe
  late: Measured in the nearby universe
reference_band:              # optional shaded band to compare against
  label: Combined CMB
  value: 67.2
  err: 0.4
points:
  - label: Experiment or collaboration, year
    value: 73.2
    err: 0.9                 # total, or err_plus / err_minus; omit for values without one
    quoted: 73.2 ± 0.7 (stat) ± 0.6 (sys)   # as printed, when err combines its parts in quadrature
    method: late
    year: 2025               # year of the version cited
    note: Optional short note.
    source: Author, title or arXiv id
    url: https://arxiv.org/abs/0000.00000
    verified: false
```
