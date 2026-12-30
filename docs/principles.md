**Working design standard · v0.1 · 29 December 2026**

[Design research guide](design-evidence.md) · Studio exercises, controlled studies, accessibility standards, a thesis and funded research programs.
Born in RhythmCut. Intended for Intervised, SoundCraft, artist sites, internal tools and other products. A proposed design method, open to correction from real use.

> **Design the information journey first.** What is already known? What decision is still needed? What must survive a change? What proves the person arrived?

## Start here
1. Write the outcome in terms the person can verify. For a studio booking, B is a confirmed session with a reference, date, time and terms.
2. Pick a graph from the library below. Chain graphs by passing the evidence from one into the next.
3. Mark the facts you already have, who supplied them and how long they stay valid. Ask only for missing or invalid facts.
4. Choose the presentation last. A page, a voice prompt, a timeline tool or an API can expose the same transition.
5. Walk the clean route, a change of mind and an interruption. Ship only what the evidence supports.

## The unit of design is a change in what someone can do
A person looking at 30 open time slots has information. Once they can select one, see the cost, change it without losing their details and verify the reservation, they have a usable capability.

**A → B** is the main route. **B → A′** is the return route. A′ keeps everything still valid. Changing the duration may invalidate the time and price. It should leave the name and contact method alone.

## Five views of the same experience
- **Information architecture** defines objects, names and relationships. A service has a duration. A slot belongs to a schedule. A reservation references both.
- **Task flow** describes the person’s intention, choices and alternate routes.
- **Statechart** describes allowed events, conditions and outcomes, including cancellation and parallel activity.
- **Dependency graph** describes what can be reused or must be recomputed after a change. Keep derived facts acyclic. Interaction flows can loop.
- **Service blueprint** connects the visible action to the responsible person or system, its side effects and the evidence returned.

Keep these views separate enough to change one without rewriting the rest. A redesign can replace a calendar with a conversation while keeping the same validity checks.

## The RhythmCut principles
**Progressive disclosure.** Main workspace → selected object → one focused tool. Replace the controls in the same area. Compress context while keeping the result visible. Back returns one level with the same selection and position.
**Early disclosure of consequences.** Show price, risk, permissions, eligibility and deadlines before they matter. Hide optional complexity only.
**Spatial continuity.** Keep the primary object and important controls stable. Reserve space for imminent content, then reclaim it when the task is over. Upload becomes the uploaded item. Generate becomes a result with revision controls.
**Interaction frequency.** High-frequency controls should work immediately. A rare arrival can carry more brand expression. Keep the repeated route short.
**State preservation.** Separate accepted work, drafts and suggestions. Scope every edit. Recompute only what depends on it. Keep undo local where possible.
**Non-interference.** A background result needs the correct object ID and revision. Let the current task continue. Give late work no authority to overwrite a newer choice.
**Correction and recovery.** Preserve valid input through failure. Explain what happened, what survived and what the person can do next.
**Completion.** Retire setup prompts. Show evidence of success and a useful next action. Pending work stays visibly pending.

## What can be skipped?
- **Reuse** a still-valid fact within the same authorized purpose. Carry a selected service into booking.
- **Recompute** a derived fact when its inputs change. Recalculate the quote after changing duration.
- **Recheck** a volatile fact at its point of use. Verify stock or slot availability again at commit.
- **Ask** when information is missing, contradictory, expired or outside its original permission.
- **Require a fresh decision** for a changed price, destructive operation, payment or publication. Prior interest gives no permission to act.

## Design review
- [ ] Can a person identify the outcome and the next decision?
- [ ] Does the current control let them see its effect?
- [ ] Does each completed step relinquish its space?
- [ ] Can they change one choice without rebuilding everything?
- [ ] Can they complete the same task with keyboard, reduced motion, enlarged text and a narrow viewport?
- [ ] Does a late response leave newer work intact?
- [ ] Can they distinguish a draft, an attempt and a verified result?

