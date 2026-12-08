# Performance

Numbers from `pnpm bench` (`packages/angular/src/perf/render-200.perf.ts`), so a later change
can be compared with something. It is not part of `pnpm test` and has no pass or fail budget:
timings depend on the machine.

## 200 native fields

Recorded 2026-11-27 on an Intel Core i7-10700 (16 threads), Node 22.15, jsdom, zoneless. Median
of 15 runs after 2 warm-up runs; three runs of the whole benchmark gave the spread shown.

Two forms of 200 top-level fields: **text only**, and **mixed**: about 40% text, 20% select, 20%
checkbox, 20% radio, and five field arrays of three rows each (so more than 200 inputs).

| Scenario | Text only | Mixed |
|---|---|---|
| Initial render (build and first stable render) | about 180 ms (178 to 185) | about 247 ms (245 to 249) |
| One keystroke in one text field | about 4 ms (3.6 to 4.0) | about 4.5 ms (4.4 to 4.5) |
| One keystroke that runs a trigger updating another field | about 3.2 ms (3.1 to 3.4) | about 5.2 ms (5.1 to 5.4) |

The trigger in the mixed form updates a select, which costs more than updating a text field.

What it does not measure:

- **Layout and paint.** jsdom has neither, so a real browser adds to the render time. The
  benchmark counts Angular and library work only.
- **How many components were checked.** There is no count: a zoneless app schedules its own
  checks, and counting them needs Angular's private profiler hooks. The keystroke time is the
  guide.
- **Material and fetches.** The forms use native fields. Long arrays are measured below.
- **Bundle size.** See `pnpm size` and `pnpm treeshake`.

Reading it for SIG-4 (OnPush): at 200 fields a keystroke costs a few milliseconds in jsdom, text
or mixed, so there is no measured cost for OnPush to remove. Measure a form with the fields you
actually use before changing it.

## Long field arrays

`pnpm bench` also runs `packages/angular/src/perf/array-rows.perf.ts`: one array of N rows with three
text fields each, native renderer, same machine and settings as above (median of 9 runs).

| Rows | Initial render | Add one row | DOM elements |
|---|---|---|---|
| 50 | 193 ms | 9.4 ms | 2,207 |
| 200 | 652 ms | 15 ms | 8,657 |
| 500 | 1,625 ms | 31 ms | 21,557 |

Cost grows with the rows, about 3 ms a row to draw (PERF-2). `deferRowsAfter: 20` on the array
draws only rows from 20 on when they scroll into view (`@defer (on viewport)`):

| Rows | Initial render | Add one row | DOM elements |
|---|---|---|---|
| 50 | 92 ms | 5.5 ms | 905 |
| 200 | 118 ms | 5 ms | 1,055 |
| 500 | 275 ms | 6 ms | 1,355 |

The deferred runs use a stand-in `IntersectionObserver` that never fires, because jsdom has none,
so they show the cost with no later row scrolled in. The rest is building each row's controls
(about 0.5 ms a row); the rows still exist in the form, so values, validation and submit cover
all of them. A submit that finds an error in the array draws every row, so the user can reach it.

What deferring costs: a row that is not drawn is not in the DOM, so the browser's find and a
screen reader skip it until it scrolls in, and the space kept for it (56 px) is a guess, so the
scroll bar can shift as taller rows load. It is off by default; use it for arrays long enough
that the first render is slow.
