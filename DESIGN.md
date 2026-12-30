# Continuous Experience Design

**Skip work for the person only after establishing why it is safe to skip.** Keep the reasoning available to the next designer, engineer or reviewer. Show the person the part that affects their decision.

This guide applies to a conversation, a physical control, a document, an editor or a service. The explorer’s appearance belongs to that example. Choose a visual language locally.

## Choose the evidence for the move

Use the [16 design principles and field tests](docs/design-evidence.md) to select a relevant comparison. For a hierarchy change, test what people notice first. For a shortcut, check what work moved to someone else. For an adaptive interface, measure how returning users recover after the change.

Record which part comes from a studio exercise, standard, experiment or model. Name the local assumption that could break the transfer. A grant identifies a research direction. Report measured outcomes only after the comparison runs.

## Start with the work

Observe one real attempt where possible. Record the goal in the participant’s terms, the setting, the tools already in use, who else contributes and what happens after the apparent finish. Include a correction or interruption. Where observation is unavailable, label the scenario as a hypothesis and say how to check it.

Identify the failure precisely. “The form is long” describes appearance. “Returning customers must re-enter an unchanged delivery address because the handoff drops its identifier” gives an engineer a mechanism to inspect. Check the handoff before removing the field.

Recover the existing procedure, components and [flow library](docs/graphs.md). Identify which assumptions still hold. A familiar pattern earns reuse through its fit to the present problem.

## Model information before arranging it

Draw two views. A task flow shows the actions and possible outcomes. A dependency map shows which facts make each action valid. Adjacency in the flow alone never proves dependence.

| Information | What to establish | What it changes |
| --- | --- | --- |
| Goal and outcome | Who needs what result and how they can recognize it | Where the experience can end |
| Object and scope | Which person, item, purpose and revision the fact belongs to | Whether reuse is legitimate |
| Source and validity | Who supplied it, what verifies it and when it expires | Whether to reuse, check, ask or leave unknown |
| Dependencies | Which inputs actually affect each decision | What to recalculate after a change |
| Authority and consequence | Who may act, who carries the cost and whether reversal is possible | Where control, review or consent belongs |
| Result and recovery | What confirms execution and how to resolve an ambiguous result | When to signal completion, reconcile or retry |

For each proposed shortcut, remove the step on paper. What information, protection or human choice disappears? Where is that function now performed? Check the cost for the next participant too. An easier customer path can create manual reconciliation for staff.

## Choose a structure for a reason

| Observed condition | Candidate move and reason | When to change course |
| --- | --- | --- |
| People repeatedly switch views to compare alternatives | Align equivalent attributes so differences can be inspected together | When units or meanings differ, explain them before inviting comparison |
| A later decision depends on an earlier answer | Ask for the deciding fact first and expose only relevant branches | Surface later costs early if they could change the initial choice |
| A person edits while monitoring a live result | Preserve the running object and update the affected controls so edits can be judged in context | If the preview is stale, identify the displayed revision and offer a refresh |
| A request may have succeeded despite a lost response | Keep the operation reference and check its status before offering another submission | A confirmed failure allows a retry under the service’s rules |
| A shared plan changes | Separate delivered results, retained work, contributor costs and open opportunities | Drop any claim that lacks support, including claims of independent ability |

Select hierarchy, grouping, wording, typography, contrast, motion and spacing to serve those relationships. For instance, place the changed total beside the decision it affects. In voice, read the total immediately before asking for agreement. Test whether the person can identify the consequence without relying on a single visual cue.

## Record the decision before implementation

A short entry in the change description is usually enough. For costly decisions compare alternatives against the same criteria and retain the evidence.

- **Observed problem and source** — What happened? Which parts are reported, reproduced, measured or assumed?
- **Constraint and alternatives** — What must remain true? Compare the current path with at least one plausible change.
- **Choice and mechanism** — Given the constraint, why should this move improve the outcome? Who absorbs additional work?
- **Prediction and check** — Which observable result should improve? What harm would invalidate the choice?
- **Review** — Record the actual result, remaining uncertainty and when to revise or revert.

## Worked decision · expired reservation

**Evidence.** In the [booking model](flows/booking.json), a quote can outlive a temporary hold. The [executable checks](tests/experience.mjs) cover expiry and a duration change. This establishes behavior in the example. A live service must establish its own pricing policy.

**Alternatives.** Restarting loses usable work. Reusing everything risks implying availability. Checking only the expired hold preserves the quote and routes availability to the scheduler when booking resumes.

**Decision.** For a price inquiry, show the valid quote. For a reservation, explain that availability needs another check. If duration changes, recalculate the quote. If the vendor guarantees price only during a hold, add that dependency and change both paths.

**Verification.** Run `npm run check`. Exercise the original goal, a correction, an interruption and a return. Confirm that unrelated facts survive and stale evidence cannot complete the task.

**Validation in use.** Compare with the existing path. Count repeated questions and staff interventions. Ask participants what is priced and what is reserved. Revise if they mistake a quote for a booking, even when the flow is faster. No field result is claimed here.

## Engineering references

[GOV.UK contextual research](https://www.gov.uk/service-manual/user-research/contextual-research-and-observation) informs observation in the actual setting. [NASA decision analysis](https://www.nasa.gov/reference/6-8-decision-analysis/) informs comparison of alternatives, uncertainty and documented rationale. See the [implementation guide](docs/implementation.md) for CED records and transitions.
