# Table Reading Room

![Original print specimen catalogue illustration](site/art/room.svg)

**A fictional catalogue, a real native table.** An independently authored editorial studio and practical UI-behavior workbench that demonstrates stable sorting, explicit missing values, column visibility, native row and column headers, and focus-preserving updates. Every specimen and value is invented; no actual product, inventory, price, person or financial/medical decision is represented.

## Contents

- [Live reading room](https://brajesh31-dev.github.io/table-reading-room/)
- [Table bench](site/lab.html)
- [Method and semantic table guidance](site/method.html)
- [Data model](docs/MODEL.md)
- [Design](docs/DESIGN.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Verification](docs/TESTING.md)
- [Provenance](docs/PROVENANCE.md)
- [Security](SECURITY.md) · [Contribution](CONTRIBUTING.md) · [Support](SUPPORT.md)

## Explore the catalogue

Eight authored fictional sample records form a fixed dataset. Specimen is the permanent first column and each body specimen is an actual native row header. Family, Index, Edition and Tone are optional reading fields with independently adjustable order and visibility. Missing values are shown explicitly as Not set rather than zero or an empty misleading cell.

| Specimen | Family | Index | Edition | Tone |
|---|---|---:|---:|---|
| Arch | Paper | 12 | 2 | Umber |
| Bloom | Ink | 7 | 1 | Blue |
| Cairn | Paper | Not set | 2 | Ochre |
| Drift | Cloth | 7 | 3 | Not set |
| Echo | Ink | 15 | 1 | Blue |
| Fold | Cloth | 12 | 3 | Umber |
| Grain | Paper | Not set | 1 | Ochre |
| Hinge | Ink | 3 | 2 | Blue |

1. Open the table bench and activate the Index header. The first sort is ascending, so Hinge appears first, Bloom and Drift remain in original relative order, and missing Cairn and Grain remain last.
2. Activate the same header again. The result is descending, with Echo first. Arch and Fold remain in that order for the equal value 12, and both missing values remain last.
3. Uncheck Index. Because the current sorted field is removed, the sort clears to the original source order. Undo restores both the active column and its sorted rows.
4. Select Index in the priority editor and move earlier. The native header and corresponding cells actually move ahead of Family. Sorting stays applied and the fixed Specimen row-header column stays first.
5. Hide and show another column, or hide every optional one; the native table still has its fixed row header. Reset restores original priority, visibility and source row order.

## Semantics and state

The table is semantic HTML rather than a simulated grid widget. Header buttons use native keyboard activation and exactly the sorted visible column has aria-sort, while the direction is shown textually in the receipt. The DOM header nodes are not replaced when only sorting changes, retaining actual button focus. The body rows contain text and can be recreated when the stable ordering changes. When column order or visibility changes, the header/cell structures themselves match the chosen arrangement rather than merely applying CSS visual reordering. Hidden optional columns are removed from the current table view and their internal priority is retained for later showing. User history stores at most 32 previously applied configurations and skips exact no-op changes.

```mermaid
flowchart LR
 A[Fixed fictional records] --> B[Single active sort]
 C[Column priority and visibility] --> D[Native visible headers]
 C --> B
 B --> E[Stable row ordering]
 E --> F[Actual table body cells]
 D --> F
 B --> G[Direction and row receipts]
 C --> G
```

## Local development

Serve the site directory over a local HTTP server. No runtime dependency or external service is required. Node 24 runs the model suite.

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chromium npm run test:browser
```

Independent tests compare all 4,224 order/visibility/sort states and 2,048 synthetic sort settings against a bucket-extraction oracle. The actual Chromium journey verifies row and cell order, native header focus, ascending/descending aria-sort, missing labels, active-column hiding, undo, priority, full reset, and a one-column native table at four viewport widths and two motion settings. Pages and CodeQL use pinned action revisions. Actual hosted results are recorded below; no release or package is claimed.

## Scope and provenance

Official W3C WAI table and sortable-table guidance informs semantic headers and active sort indication. The public Framer Catalogue listing informs only broad editorial presentation and archive hierarchy. The implementation, synthetic data, written text, and cover artwork are original independent work. This is not a WCAG certification or production table framework, copyrighted template copy, connected real database, inventory system or live commercial catalogue. No license grant or package publication is implied.

## Verified live checkpoint — 2026-12-29

All 32 original frozen files matched source commit [c1e3d0d](https://github.com/brajesh31-dev/table-reading-room/commit/c1e3d0df554fed9c3fe445e77ff7cdcbb899a4b6). The initial hosted gate [52590870882](https://github.com/brajesh31-dev/table-reading-room/actions/runs/52590870882) blocked deployment because the fixture referenced a Node-side column variable inside the browser evaluation. The fix explicitly passes expected columns as an argument without weakening the assertion. The next gate [52591009073](https://github.com/brajesh31-dev/table-reading-room/actions/runs/52591009073) passed six viewport/motion combinations but identified horizontal overflow at 320 pixels. The CSS repair allows narrow grid tracks and table containers to shrink; the browser test now also requires scrollable table content to stay reachable inside its own region, with no page overflow. [Repaired Pages 52591234278](https://github.com/brajesh31-dev/table-reading-room/actions/runs/52591234278) passed all six Node tests and eight actual browser journeys and deployed successfully.

The initial CodeQL run reported successful analysis but actually skipped two compact original files. Commit [e994df9](https://github.com/brajesh31-dev/table-reading-room/commit/e994df96481e8257ebdefd24664e578c0e6efab9) opts into compact JavaScript extraction without suppressing findings. [Pages 52591581215](https://github.com/brajesh31-dev/table-reading-room/actions/runs/52591581215) and [CodeQL 52591581323](https://github.com/brajesh31-dev/table-reading-room/actions/runs/52591581323) both passed. Extractor logs explicitly show all four tracked JavaScript runtime/test files finished extracting, with no compact-file skips and both successful result uploads. CodeQL's summary separately reports 3/3 JavaScript files and 2/2 Actions files; the extractor log is the direct evidence for all four tracked sources. The independent root oracle verified 4,608 configurations and 8,192 synthetic sorts (22,055 assertions) against grouped stable values and a null-last rule.

Directly on the deployed bench, Index Space sorted Hinge, Bloom, Drift, Arch, Fold, Echo, Cairn, Grain; Enter reversed value order to Echo, Arch, Fold, Bloom, Drift, Hinge, Cairn, Grain, preserving ties and missing values last. Real focus remained on Index and aria-sort toggled. Hiding Index restored all eight source rows; Undo restored descending order. Moving Index earlier changed native header and cell priority, and hiding Tone preserved sort. Hiding all optional columns retained eight native row headers; Reset restored original state. Five canonical pages and custom 404 rendered; original artwork loaded, with no checked page-origin errors or overflow. Actual code, dependency, malware and secret alerts displayed zero open entries; code scanning was rechecked after full extraction. Only main and no open PRs/issues. This is an observed educational checkpoint, not a production inventory, accessibility certification or general security guarantee.
