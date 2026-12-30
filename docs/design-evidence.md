# Design principles in practice

Choose the question that could change the design. Read the evidence beside it. The exercises below are proposed ways to test a local decision. The cited authors did not run these exercises on CED.

| Decision | Start with | Evidence to collect |
| --- | --- | --- |
| What should someone notice or understand? | [Composition](#composition) | First interpretation, missed qualifications |
| How should a person move or correct a choice? | [Interaction](#interaction) | Wrong actions, time, recovery |
| Does the display communicate the right change? | [Representation](#representation) | Comparison and tracking errors |
| Should the system adapt or recommend? | [Adaptation](#adaptation) | Wrong suggestions accepted, relearning cost |
| Which idea deserves further work? | [Experimentation](#experimentation) | Competing designs tested on the same brief |

**How to read the evidence.** Studio exercises teach observation. A standard specifies a requirement within its scope. Experiments support claims about the tasks and people studied. Models predict under assumptions. A thesis can expose a mechanism worth reproducing. Funding establishes that a question was supported for investigation. Keep each claim within that boundary.

## Composition

### 01 · Establish a reading order
**Studio exercise.** [MIT 6.831](https://ocw.mit.edu/courses/6-831-user-interface-design-and-implementation-spring-2011/pages/in-class-activities/graphic-design/) teaches the squint test and visual variables. Reduce a composition until fine detail disappears. Locate the strongest masses. Restore detail and ask a viewer what the piece promises and what they would read next.

For a ticket page, check whether the date and price survive alongside the headline. For an album cover, ambiguity can serve the brief. Evaluate the intended experience before assigning a hierarchy.

### 02 · Make grouping express the relationship
**Studio exercise.** Use the same MIT activity to inspect proximity, alignment and similarity. Remove dividers. Ask someone to pair each label, value and exception. A discount beside the wrong service changes the apparent offer. Repeat with long translations and a narrow viewport. In speech, keep each condition beside the statement it qualifies.

### 03 · Treat typography as information
**Studio exercise.** Assign a role to each change in weight, scale or position. Set a proof in one typeface, then remove one distinction at a time. Ask readers to find a section, compare two amounts and locate an exception. Restore distinctions that resolve actual confusion. Check reading order at high zoom and with the document outline alone.

### 04 · Judge a mark in its surroundings
**Studio demonstration.** [Josef Albers’s color exercises](https://www.albersfoundation.org/alberses/teaching/interaction-of-color) isolate how surroundings change perceived color. Place the identical mark over a quiet field and a busy image. Compare perceived prominence. For operational states, add a label or shape and check programmatic meaning. A successful color illusion and a legible status indicator have different aims.

### 05 · Prototype at the scale of reception
**Studio practice.** [RISD Foundation Studies](https://www.risd.edu/academics/experimental-and-foundation-studies/foundation-year-program) combines drawing, design, spatial dynamics and critique. Translate the same idea into a thumbnail, a handheld object and a room-scale projection. Record what distance, movement, material or viewing angle changes. Recompose around what must survive. Scaling the file alone may hide an essential cue.

### 06 · Separate observation from interpretation in critique
**CED exercise adapted from studio critique.** Before the maker explains the work, have viewers describe what they noticed, what they inferred and what prompted the inference. Then reveal the brief. Keep disagreements that expose multiple valid readings. Repair a divergence when it causes a consequential misunderstanding. A viewer’s description is evidence of reception, not a vote on artistic intent.

## Interaction

### 07 · Design for the approach to a target
**Predictive model.** [MacKenzie’s review of Fitts’ law](https://www.yorku.ca/mack/hci1992.html) relates aimed movement time to distance and effective target width. For a repeated editing action, plot the pointer’s actual starting locations. Compare moving the control closer with enlarging its hit area. Measure misses and movement time by input device. Time spent finding the control is a separate measurement. Never use speed alone to justify placing a destructive command beside a frequent action.

### 08 · Test a form as a complete task
**Controlled experiment.** [Seckler and colleagues](https://edoc.unibas.ch/server/api/core/bitstreams/a4d3ea7f-518a-4ca4-b13a-f799f6781740/content) tested a package of 20 changes with 65 participants. The combined result supports evaluating the entire form. It cannot assign the whole effect to one label or field.

Compare the original form with a revision using the same realistic data, including one invalid entry. Record successful submissions, repeat attempts and time spent repairing errors. Isolate individual changes in a follow-up comparison if the reason for improvement matters.

### 09 · Preserve information across the same process
**Standard.** [WCAG 2.2, 3.3.7](https://www.w3.org/TR/WCAG22/#redundant-entry) calls for previously entered or supplied information to be populated or selectable when required again in the same process, with exceptions for essential re-entry, security and invalidated information. Try a correction halfway through. Confirm which values remain current and which must be supplied again. A remembered answer does not establish authorization.

### 10 · Preserve location during interruption
**Standard and extension.** [WCAG 2.2, 2.4.11](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum) addresses keyboard focus entirely hidden by author-created content. Tab through the actual screen with sticky controls and overlays. Then close a dialog after deleting its original trigger. CED additionally asks whether focus lands on a meaningful surviving object and the person can resume. Check both separately.

## Representation

### 11 · Match the encoding to the judgment
**Perception experiments.** [Heer and Bostock](https://idl.uw.edu/papers/crowdsourcing-graphical-perception) replicated studies of spatial encoding and luminance contrast. When the task is comparing magnitudes, test aligned positions against area or intensity. Ask people to estimate the ratio of two values. Compare absolute error against the known ratio. Include exact labels if the next action depends on an exact amount. A display optimized for a pattern can be poor for lookup.

### 12 · Use motion to preserve object identity
**Controlled experiments.** [Heer and Robertson](https://idl.uw.edu/papers/animated-transitions) found perceptual benefits for certain animated statistical transitions. To test transfer to editing, move a selected clip during a reorder. Compare an instant update, a transition and a static persistent marker. Score correct identification and time until editing resumes. Keep the marker available with reduced motion. Chart evidence alone cannot establish the best timeline transition.

## Adaptation

### 13 · Account for the cost of moving familiar controls
**Thesis and model.** [Optimization Approaches to Adaptive Menus](https://aaltodoc.aalto.fi/server/api/core/bitstreams/9fda9f35-eb65-4131-898e-1183f8c2d90b/content) explores modeled menu performance and constraints. Compare fixed order, frequency sorting and a stable menu with a separate shortcut. Test first use, repeated use and a return after the frequency distribution changes. Count selections at the old location. A shorter predicted movement can coexist with longer search.

### 14 · Support calibrated reliance on recommendations
**Controlled experiment.** [Fostering Appropriate Reliance on Large Language Models](https://www.microsoft.com/en-us/research/publication/fostering-appropriate-reliance-on-large-language-models-the-role-of-explanations-sources-and-inconsistencies/) studied objective questions in a preregistered experiment with 308 participants. Providing sources reduced reliance on incorrect responses in that setting.

For a suggested edit, expose the source frames and let the editor compare with the original. Test known defects such as a missing frame separately from matters of taste. Count accepted bad suggestions and rejected good suggestions, each against its own total. High acceptance alone can hide worse judgment.

## Experimentation

### 15 · Compare different structures before polishing one
**Controlled experiment.** [Dow and colleagues](https://hci.stanford.edu/publications/2010/parallel-prototyping/ParallelPrototyping2010-final.pdf) studied novice designers making web advertisements. Parallel prototypes performed better on click-through and expert ratings in that setting.

Give two alternatives the same brief, content and time budget. For a booking service, compare choosing a time first with choosing a service first. Test both with a fixed-date customer and a flexible customer. If the preferred path reverses, preserve the distinction between goals. A click is a weak measure when the intended result is a completed reservation.

### 16 · Test what the shortcut moved elsewhere
**CED research hypothesis.** A shorter visible flow can shift costs across people or time. Compare the entire operation through the next handoff. Count corrections, follow-up contacts, unresolved requests and repeated work alongside completion time. Report by participant. If faster checkout creates more manual disputes, revisit the handoff before claiming an improvement.

## From funded research to local experiments

| Research program | Transferable method | Open test for CED |
| --- | --- | --- |
| [COMPUTED · EU results report](https://www.cordis.europa.eu/article/id/422057-using-behavioural-models-to-upgrade-user-interface-design) | Generate arrangements under explicit constraints and score them with behavioral models | Compare model rankings with observed selection errors. Inspect layouts where rankings reverse. |
| [Artificial User · EU grant 101141916](https://cordis.europa.eu/project/id/101141916) | Investigate simulated interaction under cognitive and task constraints | Predict where a person will abandon or backtrack. Evaluate against held-out human sessions and record which groups the model misses. |
| [Hasso Plattner Design Thinking Research Program · funded study](https://hci.stanford.edu/publications/2010/parallel-prototyping/ParallelPrototyping2010-final.pdf) | Compare parallel and serial exploration under a common brief | Repeat with experienced collaborators and an independently judged completed task. Check whether the original advantage transfers. |

## Run one comparison

1. **Specify the decision.** Write the current behavior, proposed alternative, target population, predicted mechanism and what result would reverse the decision.
2. **Fix the comparison.** Keep task difficulty and content comparable. Counterbalance order for repeat participants. If learning carries over, use separate groups or matched tasks.
3. **Choose the outcome in advance.** Define success, denominator, time window and unacceptable harms. Count abandoned attempts. Keep verification of system behavior separate from comprehension.
4. **Inspect disagreement.** Record participant count, raw outcomes, uncertainty, device and experience. Look for reversals by condition. Label small formative observations as exploratory.
5. **Feed the result back.** Attach the source, observed result, limitation and next correction to the [design decision](../DESIGN.md). Avoid collecting personal content when event counts or synthetic inputs suffice.

**Example protocol.** Give people a valid quote and an expired hold. Compare a restart with a retained quote plus an explicit availability check. Ask what is guaranteed before they proceed. Record correct interpretations per attempt and repeated entries. Treat a false belief that a session is reserved as a reason to revise. Repeat under a policy where the quote also expires. The correct recovery should change with the policy.
