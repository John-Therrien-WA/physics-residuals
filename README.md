# Residuals

A residual is what is left over when the model has been subtracted from the
data. Mercury's orbit left one, and it took a new theory of gravity to
remove it. This is an atlas of the places where physics does not fit together:
measurements that disagree, predictions that miss, phenomena nobody can
explain, theories that contradict each other, and formalisms whose meaning is
not agreed. The aim is to make the boundaries of physical understanding
visible in one place, with figures doing most of the explaining.

A working draft. Four entries have been checked against their primary sources:
the Hubble tension, the muon's magnetic moment, the neutron lifetime and the
measurement problem. In the others no value or citation has been checked yet,
and each is marked as unverified: read them as leads.

The site: https://wildanimalmusic.com/residuals/

## What is here

| Path | What it holds |
|---|---|
| `content/entries/` | One Markdown file per conflict. The source of record. |
| `content/measurements/` | Every plotted number, with its source and whether it has been checked. |
| `content/README.md` | How to write an entry. |
| `src/lib/taxonomy.ts` | Families, kinds, standings and the relation vocabulary. |
| `src/content.config.ts` | The schema every entry is validated against at build time. |
| `src/components/` | The shared figures: whisker plot, incompatibility polygon, neighbourhood diagram. |
| `src/pages/` | The board (home), the entry page, and the reading guide. |

## Principles

- **State the clash.** Each entry lists the statements that cannot all hold.
- **Mark what is unchecked.** Values and citations not yet confirmed against a
  primary source are published, visibly marked as unverified.
- **Say whose link it is.** A connection between two entries is either drawn
  by a cited source or by the atlas, and the page shows which. The atlas calls
  two entries parallel only when it can name the mechanism or method they share.
- **Figures first.** A small set of shared figure types, each readable at
  rest, on a phone, and without colour.
- **Depth is the reader's choice.** Three cumulative layers per entry, set
  globally or per topic, shareable as a link.

## Running it

```
npm ci
npm run dev      # local preview
npm run build    # static site in dist/; fails on an invalid entry or a dangling link
```

Requires Node 22.23.4 or later. Every address starts with `/residuals/`, in the
preview too.

The site is served from the folder `residuals/` of the repository
`John-Therrien-WA/website`. To publish, build into that folder of a checkout
beside this one, then commit and push there:

```
npm run build -- --outDir ../<website checkout>/residuals
```

## Corrections

The atlas is curated by one person. Corrections are welcome as GitHub issues:
name the entry, the value or claim, and the source that settles it.

## Licence

Everything in `content/`, the text of the site's pages, and the original
figures: CC BY 4.0 (`LICENSE-CONTENT`). Code: MIT (`LICENSE-CODE`).
