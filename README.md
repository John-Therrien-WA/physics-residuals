# Residuals

A residual is what is left over when the model has been subtracted from the
data. Mercury's orbit left one, and it took a new theory of gravity to
remove it. This is an atlas of the places where physics does not fit together: measurements that
disagree, predictions that miss, phenomena nobody can explain, theories that
contradict each other, and formalisms whose meaning is not agreed. The aim is
to make the boundaries of physical understanding visible in one place, with
figures doing most of the explaining.

A working draft. This folder is self-contained and is meant to
become its own public repository.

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
  by a cited source or by the atlas, and the page shows which.
- **Figures first.** A small set of shared figure types, each readable at
  rest, on a phone, and without colour.
- **Depth is the reader's choice.** Three cumulative layers per entry, set
  globally or per topic, shareable as a link.

## Running it

```
npm install
npm run dev      # local preview
npm run build    # static site in dist/; fails on an invalid entry or a dangling link
```

Requires Node 22 or later.

## Licence

Text, data and original figures: CC BY 4.0. Code: MIT. (Licence files to be
added when the repository is created.)
