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
- **Material, fetches and large field arrays.** The mixed form uses native fields and small arrays.
- **Bundle size.** See `pnpm size` and `pnpm treeshake`.

Reading it for SIG-4 (OnPush): at 200 fields a keystroke costs a few milliseconds in jsdom, text
or mixed, so there is no measured cost for OnPush to remove. Measure a form with the fields you
actually use before changing it.
