# Continuous Experience Design · 0.3

A customer asks for the price of a studio session. Their hold expires while they compare options. The price is still valid under this example's terms. Show it. If they return to booking, ask the scheduler to recheck availability before asking them to approve anything.

The same rule applies to creative work. A director can analyze footage once and suggest several edits. Changing the brief keeps the source analysis. A new candidate needs its own preview and decision. Approval alone tells us nothing about whether the resulting file opens.

## Build the smallest useful path

| Question | Structure | Example |
|---|---|---|
| What is the person trying to do now? | Goal key | Check a quote |
| What does that require? | Dependency graph | Service, duration, timezone, slot |
| What work survives a change? | Scope, revision and parent revisions | A new duration preserves contact |
| Who can resolve a gap? | Task owner | Scheduler checks a hold |
| What can the interface show now? | Session snapshot | Waiting for a reservation ID |
| What establishes delivery? | Verified reference for this operation | Scheduler returns the matching reservation |
| What could change later? | Expiry and rechecks | A downloaded link can stop working |

[Run the edit review example](../examples/review.mjs) with `node examples/review.mjs`. Adapt [its dependency graph](../flows/review.json) or the [booking graph](../flows/booking.json).

### Change the goal without clearing the draft

```js
import { planGoal } from './src/index.mjs';
import { read } from './tools/catalog.mjs';

const spec = JSON.parse(read('flows/booking.json'));
const scope = 'sample-session';
const facts = {
  service: {scope, revision:'s1', value:'recording', verified:true},
  duration: {scope, revision:'d1', value:90, verified:true, basedOn:{service:'s1'}}
};
for (const goal of ['quote', 'receipt']) {
  const {tasks, reuse, deferred} = planGoal(spec, facts, {scope, goal});
  console.log(goal, tasks, reuse, deferred);
}
```

Only the goal and its prerequisites participate. Deferred facts stay with the caller. Each task is ready for its owner. Its reason explains why a value failed reuse. The first task follows the spec's dependency order. A service check can run while a person handles a separate choice. Keep permissions and consent explicit. If a service can recover a missing fact, avoid asking a person to retype it.

Give each change a fresh revision. Store timestamps in milliseconds since the Unix epoch. Derive verification from trusted application data. In this example a quote depends on a slot. Add a hold dependency if your prices require a live hold. Keep historical receipts in a separate record so correcting a draft never rewrites a transaction.

### One operation, multiple surfaces

Use a fresh operation ID for each new attempt or changed input revision. Keep the same session when switching surfaces. Load [the stylesheet](../styles/ced.css) and mount the controls beside the persistent canvas, media or form. The following browser adapter expects an application-owned status lookup that independently verifies the result.

```js
import { createExperience, panel, message } from './src/index.mjs';

export function connect(root, graph, context, lookup, report) {
  const session = createExperience(graph, context);
  let layout = 'guided', busy = false, disposed = false;
  const paint = panel(root, handle);
  function draw(focus = false) {
    if (!disposed) paint(session.view(), {layout, focus});
  }
  async function handle(action) {
    if (disposed || busy) return;
    busy = true;
    try {
      if (action.request) {
        const evidence = await lookup(action.request);
        if (!disposed && evidence) session.confirm(evidence);
      } else {
        session.send(action);
      }
      draw(true);
    } catch (error) {
      if (!disposed) report(error);
    } finally {
      busy = false;
    }
  }
  draw();
  return {
    switchTo(value) { layout = value; draw(); },
    refresh: () => draw(),
    chat: () => message(session.view()),
    handle,
    dispose() { disposed = true; root.replaceChildren(); }
  };
}
```

Pass context with nonempty string fields `scope`, `revision` and `operation`. Route chat choices from the current replies through the same handler. For a pending terminal, use the returned request for a status check. Bind incoming messages to the authenticated conversation server-side.

- **Guided** centers the current choice and collapses supporting detail.
- **Workspace** keeps a compact control area beside the task. In RhythmCut, keep the preview and playback clock mounted when changing the selected take.
- **Review** opens the preserved context alongside the decision. Supply the actual diff, price or terms in the host before enabling approval.

The panel replaces its own children only. Use `focus:true` after a deliberate step, `direction:'back'` for a return and `frequent:true` for rapid changes. Motion cancels on interruption, respects reduced motion and never controls progress. The text adapter returns structured replies without requiring a browser.

### Trust and recovery

The graph describes navigation. The planner describes prerequisites. **Your application must enforce both business rules and permissions before executing any operation.** Sending an event advances the model only. The explorer simulates every check.

A request binds flow, state, kind, scope, operation, revision and turn. A handoff also binds the event. A matching response includes those fields, verified set to true, a nonempty ref and optionally expiresAt. Never simply echo browser input as evidence. Verify the underlying record, ownership and outcome independently. Use a fresh view on resume, on expiry and before acting. Expired result evidence returns to pending. Recheck live dependencies separately because earlier handoffs do not automatically roll back.

On a timeout, look up the original operation. Keep an unknown result pending. After a confirmed failure, offer a correction or an exit. Closing the panel does not cancel a server request. Keep outstanding operation IDs in the host for reconciliation. Use graph 12 for an explicit recovery path. Dispose the old adapter before replacing a session. Store state outside the panel when navigation or reloads must preserve work.
