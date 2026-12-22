# Residuals

A public atlas of the places where physics does not fit together, built as a
static Astro site from one Markdown file per entry. `README.md` says what is
where, `content/README.md` is the contract for writing an entry; read both
before changing content.

## Rules

- **This repository is public.** Everything pushed, commit messages included,
  is published at once. No private notes, session links or local paths.
- **`verified: true` is earned.** Set it only after opening the primary source
  and confirming the claim there: the value, both uncertainties, the units and
  the citation, or for an attributed position, the author's own words. An
  abstract page, a press release, a review or a search result does not count
  for a claim it only repeats. When in doubt it stays `false`.
- **A correction reaches every copy.** A number can appear in the measurements
  file, the headline, the caption, the alt text and the body. Change one, then
  search the entry for the others.
- **Links are claims.** Follow rule 4 of `content/README.md`; a loose
  `parallels` link is left out.
- **The taxonomy is provisional.** `src/lib/taxonomy.ts` is this project's own
  synthesis. Add a kind only when an entry does not fit the existing ones.
- **Living documents.** Text describes the current state; git is the history.
  No em dashes.

## Checking a change

`npm ci`, then `npm run build` (Node 22.23.4 or later). The build fails on
front matter that breaks the schema and on a relation to an entry that does not
exist. For a visual change, look at the page at desktop width and at 390 px.
