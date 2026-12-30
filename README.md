# Continuous Experience Design

**Design the path from intent to evidence before choosing the interface.**

CED v0.3 is a small JavaScript toolkit for composing task flows and deciding which questions can safely be skipped. One booking flow can drive a calendar, a chat or a staff console. The interface owns the presentation. Your application owns identity, consent and real-world operations.

[Explore 24 flows and 6 recipes](docs/graphs.md) · [How to justify a design decision](DESIGN.md) · [16 design principles and experiments](docs/design-evidence.md) · [Design principles](docs/principles.md) · [Implementation guide](docs/implementation.md) · [Research index](docs/sources.md)

## Before skipping a step

Identify the function of the step and where that function will be preserved. A quote can remain useful when a reservation expires. If the price depends on that reservation, the same shortcut becomes misleading. [Work through the decision](DESIGN.md).

## New in 0.3

[Build a continuous experience](docs/continuity.md) with three layouts, a text adapter and interruptible motion. Switch layouts on the same task, change goals without losing reusable facts, and keep the result pending until matching evidence arrives.

Try **Hold expired** in the explorer. Switch from **Reserve a session** to **See the price**. The scheduler check drops away. Switch back and the expired hold matters again. For a creative workflow, run `node examples/review.mjs` to see which work survives a new brief.

## Try it

[Open the live explorer](https://continuous-experience-design.pages.dev/) · [Replace a take](https://continuous-experience-design.pages.dev/#take) · [Review a proposal](https://continuous-experience-design.pages.dev/#director) · [Recover a checkout](https://continuous-experience-design.pages.dev/#store)

Download the repository and open [index.html](index.html) locally. The explorer works offline. Pick a recipe, simulate a handoff or try the booking example. No live bookings, payments or publishing occur.

For the CLI, use Node.js 20+ and npm. No package installation is required.

```sh
git clone https://github.com/PrinceJonaa/Continuous-Experience-Design.git
cd Continuous-Experience-Design
npm run demo
npm run ced -- list
npm run ced -- init my-editor 04
npm run ced -- validate my-editor.json
node tools/ced.mjs compose review 13 23 24 > review.json
npm run check
```

Use the direct Node command for clean JSON output. The init command refuses to overwrite an existing file. Run a command from the repository root.

## Compose a workflow

```mermaid
flowchart LR
  A[Select service] -->|Route selected| B[Collect details]
  B -->|Request receipt| C[Check availability]
  C -->|Hold expires| C
  C -->|Reservation ID| D[Confirmed]
```

| Recipe | Stages | Evidence at the end |
|---|---|---|
| booking | 01 → 07 → 09 | Reservation ID |
| take | 04 → 15 → 21 → 14 | Accepted revision |
| director | 19 → 20 → 23 | Versioned decision |
| store | 02 → 22 → 03 → 12 | Verified receipt |
| admin | 02 → 17 | Per-item receipt |
| delivery | 13 → 23 → 24 | Accessible final artifact |

These are starting points. Add graph 18 when a save conflicts, or use 12 when a submission has an uncertain outcome. Keep concurrent tasks such as a music player in their own running context.

```js
import { compose, choices, step } from './src/index.mjs';
import { flows } from './tools/catalog.mjs';

const route = compose(flows, {
  id: 'review', title: 'Client review', stages: ['13', '23']
});
const first = choices(route, route.entry)[0];
const next = step(route, route.entry, first.event);
console.log(next, choices(route, next));
```

For a browser bundle, import the pure [engine](src/index.mjs) and supply the graphs array from [the catalog](flows/graphs.json). The tools directory uses Node for local file access. The private package flag prevents an accidental npm release.

### How handoffs work

Each stage gets separate state IDs. A stage with one terminal connects to the next through an explicit event. A multi-outcome stage such as 16 may finish a recipe. To use it earlier, define a narrower graph with one chosen outcome. The composer never guesses whether deletion and detachment are equivalent.

For a transition with a requires field, pass a fourth argument to step containing flow, state, kind and verified. Match the current graph ID, current state and required proof label. The engine checks this shape. The host must independently validate provenance, user, scope, expiry and operation ID. A client flag cannot authorize an action. The low-level outcome function returns an expected proof label. Use createExperience to track verified results.

### Decide what to ask next

[The booking example](examples/booking.mjs) uses a separate [dependency graph](flows/booking.json). A user changes the duration. Keep service, time zone and contact, then revisit the slot, hold, quote and approval. Preserve confirmed receipts separately. Use fresh revision IDs when a fact changes.

- [Bind a screen or chat](snippets/transition.mjs) with available actions and the expected outcome.
- [Reject stale async work](snippets/latest.mjs) with one revision check per independent job.
- [Define recipes](recipes/workflows.json) with an ID, title and ordered stage IDs.

## Extend and verify

1. Scaffold a graph with init. Give it a stable unique ID. Keep event names unique per source state. Supply one proof label per terminal in node order. The first outgoing edge is the default demo path.
2. Validate the file. Add the object to the graphs array in flows/graphs.json. Add combinations to recipes/workflows.json.
3. Edit tools/viewer.html.in for viewer changes. Run **npm run build** to refresh the offline viewer and Mermaid catalog, then **npm run check**. Commit the regenerated files with the sources.
4. Check a normal route, a correction and a failed operation in your host app. A reachable graph alone cannot prove usability or business correctness.

[GitHub validation](.github/workflows/validate.yml) is manual or explicitly called by another workflow in this repository. The separate explorer workflow runs a short Chrome check when index.html changes on main. Cloudflare Pages publishes only index.html from main through its GitHub integration. Local checks remain the default for other changes.

The v0.1 design notes and flow data are preserved under docs and flows. The v0.2 engine adds composition, evidence checks, generation and tooling. [MIT](LICENSE).
