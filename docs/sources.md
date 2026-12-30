**Research snapshot · 71 SKILL.md files across 20 repositories, three Remotion reference files and two XState examples.** Links pin the inspected revision. This is a curated survey. Mirrors, unrelated roles and most packaging duplicates are excluded. No external skill was installed. Review licensing, data access and runtime requirements before importing third-party code.

[Design research guide](design-evidence.md) · Studio exercises, controlled studies, accessibility standards, a thesis and funded research programs.
## How the evidence changes the design
- **UX research** informs graphs 01–12. Trace the whole task and the service behind it before optimizing clicks. Treat interview reports and production telemetry as different evidence.
- **UI systems** inform graphs 04, 13 and 17. Preserve layout landmarks. Give the changing control area a predictable home. Design empty, populated, loading, failed and restored states.
- **Motion** informs graphs 04, 14 and 21. A rare introduction can be expressive. Repeated actions should immediately follow input. A gesture must be interruptible and have a non-gesture alternative.
- **Video** informs graphs 19–24. Take an explicit time sample. Preserve the source and inspect the actual output. When two scenes overlap, distinguish simultaneous animation from shortened sequence duration.
- **Implementation** informs the runner. Route events by current state. Distinguish failure, cancellation and uncertain results. Each linked example has a narrower scope than the full CED proposal.
## When sources pull in different directions
1. **Cinematic motion versus speed.** Prioritize intent. Motion that communicates location or a change of ownership earns its time. A frequent action never waits for a decorative flourish.
2. **Minimal layout versus discoverability.** Keep cost, risk, current selection and the next action visible. Move optional detail behind a named control.
3. **Automatic progression versus agency.** Advance reversible steps when evidence is current. A change to terms or authority pauses automation.
4. **Brand versus consistency.** Share event meanings and recovery behavior across products. Adapt imagery, rhythm and layout to the audience.
## Repository index
### 1 · anthropics/skills
Brand-specific art direction and browser task inspection. Keep the product’s identity separate from its flow.
[frontend-design](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/frontend-design/SKILL.md) · [webapp-testing](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/webapp-testing/SKILL.md)

### 2 · pbakaus/impeccable
Simplify before polishing, then test edge cases such as long labels, failures and missing content.
[impeccable](https://github.com/pbakaus/impeccable/blob/98b3a9d307d5e2477bac5fba66b557c8728bf3ad/.agent/skills/impeccable/SKILL.md)

### 3 · nextlevelbuilder/ui-ux-pro-max-skill
Map foundations to semantic roles and then components. Check interaction affordances before decoration.
[ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/c5bf3c9af7498dd38ffc0cf74b3c244208d42ea6/.claude/skills/ui-ux-pro-max/SKILL.md) · [design-system](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/c5bf3c9af7498dd38ffc0cf74b3c244208d42ea6/.claude/skills/design-system/SKILL.md)

### 4 · vercel-labs/agent-skills
Use movement for changes in hierarchy and keep a reduced-motion path. The guideline files are entry points to further rules.
[react-view-transitions](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-view-transitions/SKILL.md) · [web-design-guidelines](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines/SKILL.md) · [writing-guidelines](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/writing-guidelines/SKILL.md)

### 5 · addyosmani/web-quality-skills
Exercise keyboard paths and focus. Pair field signals with local diagnosis. Keep performance claims limited to the measurements taken.
[accessibility](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/accessibility/SKILL.md) · [core-web-vitals](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/core-web-vitals/SKILL.md) · [performance](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/performance/SKILL.md)

### 6 · emilkowalski/skills
Stage one dominant entrance, follow direct manipulation, allow interruption and reserve final layout geometry.
[choreograph](https://github.com/emilkowalski/skills/blob/3ee2f065beba5b627beba0217d79d17b9c2a8423/skills/choreograph/SKILL.md) · [gestures](https://github.com/emilkowalski/skills/blob/3ee2f065beba5b627beba0217d79d17b9c2a8423/skills/gestures/SKILL.md) · [fix-layout-shift](https://github.com/emilkowalski/skills/blob/3ee2f065beba5b627beba0217d79d17b9c2a8423/skills/fix-layout-shift/SKILL.md) · [improve-animations](https://github.com/emilkowalski/skills/blob/3ee2f065beba5b627beba0217d79d17b9c2a8423/skills/improve-animations/SKILL.md) · [break-ui](https://github.com/emilkowalski/skills/blob/3ee2f065beba5b627beba0217d79d17b9c2a8423/skills/break-ui/SKILL.md) · [ui-research](https://github.com/emilkowalski/skills/blob/3ee2f065beba5b627beba0217d79d17b9c2a8423/skills/ui-research/SKILL.md)

### 7 · LottieFiles/motion-design-skill
Use a consistent personality for timing and easing across related controls.
[motion-design](https://github.com/LottieFiles/motion-design-skill/blob/d77a9fc8cb371cab1ba5420df5bfd232cd14c9bb/skills/motion-design/SKILL.md)

### 8 · iart-ai/motion-design-skills
Plan emphasis against the beat, preserve focal points and account for aspect-ratio changes.
[animation-principles](https://github.com/iart-ai/motion-design-skills/blob/1af52293e16d104cf95e2f56f8b13b73a1e5d476/skills/animation-principles/SKILL.md) · [beat-sync-editing](https://github.com/iart-ai/motion-design-skills/blob/1af52293e16d104cf95e2f56f8b13b73a1e5d476/skills/beat-sync-editing/SKILL.md) · [shot-composition](https://github.com/iart-ai/motion-design-skills/blob/1af52293e16d104cf95e2f56f8b13b73a1e5d476/skills/shot-composition/SKILL.md) · [motion-art-direction](https://github.com/iart-ai/motion-design-skills/blob/1af52293e16d104cf95e2f56f8b13b73a1e5d476/skills/motion-art-direction/SKILL.md)

### 9 · remotion-dev/skills
Separate composition timing, media metadata, interactive options and caption sequencing. Budget for overlap explicitly.
[remotion-best-practices](https://github.com/remotion-dev/skills/blob/f5a5c35113cc558a1cadb5c2c1201adbdba368e3/skills/remotion-best-practices/SKILL.md) · [remotion-captions](https://github.com/remotion-dev/skills/blob/f5a5c35113cc558a1cadb5c2c1201adbdba368e3/skills/remotion-captions/SKILL.md) · [remotion-interactivity](https://github.com/remotion-dev/skills/blob/f5a5c35113cc558a1cadb5c2c1201adbdba368e3/skills/remotion-interactivity/SKILL.md) · [remotion-multimedia](https://github.com/remotion-dev/skills/blob/f5a5c35113cc558a1cadb5c2c1201adbdba368e3/skills/remotion-multimedia/SKILL.md) · [transitions.md](https://github.com/remotion-dev/skills/blob/f5a5c35113cc558a1cadb5c2c1201adbdba368e3/skills/remotion-markup/transitions.md) · [sequencing.md](https://github.com/remotion-dev/skills/blob/f5a5c35113cc558a1cadb5c2c1201adbdba368e3/skills/remotion-markup/sequencing.md) · [display-captions.md](https://github.com/remotion-dev/skills/blob/f5a5c35113cc558a1cadb5c2c1201adbdba368e3/skills/remotion-captions/display-captions.md)

### 10 · heygen-com/hyperframes
Treat video as a seekable sequence. Protect the background at scene boundaries and connect the direction of adjacent shots.
[hyperframes](https://github.com/heygen-com/hyperframes/blob/69798e7b27f7c0d4cff656cd6caa19eb66eb3ce1/skills/hyperframes/SKILL.md) · [seam-craft](https://github.com/heygen-com/hyperframes/blob/69798e7b27f7c0d4cff656cd6caa19eb66eb3ce1/.agents/skills/seam-craft/SKILL.md) · [motion-doctrine](https://github.com/heygen-com/hyperframes/blob/69798e7b27f7c0d4cff656cd6caa19eb66eb3ce1/.agents/skills/motion-doctrine/SKILL.md) · [media-use](https://github.com/heygen-com/hyperframes/blob/69798e7b27f7c0d4cff656cd6caa19eb66eb3ce1/skills/media-use/SKILL.md)

### 11 · gitethanwoo/video-editing
Inspect footage, break down timing, then review a cheap draft and the actual transition frames.
[analyze-video-editing](https://github.com/gitethanwoo/video-editing/blob/8b633c2d698410e523f95335aa6433766264cc7f/skills/analyze-video-editing/SKILL.md) · [video-editing](https://github.com/gitethanwoo/video-editing/blob/8b633c2d698410e523f95335aa6433766264cc7f/skills/video-editing/SKILL.md) · [make-product-video](https://github.com/gitethanwoo/video-editing/blob/8b633c2d698410e523f95335aa6433766264cc7f/skills/make-product-video/SKILL.md)

### 12 · agenticluke/claude-skill-video-editing-plus
Preserve source material. Separate inspection, candidate editing and delivery.
[video-editing-plus](https://github.com/agenticluke/claude-skill-video-editing-plus/blob/51d66619b38ee8bde53f222a50afb29e4a4d1014/skill/SKILL.md)

### 13 · kylezantos/design-motion-principles
Weight motion by how often the task repeats. Let repeated interactions stay quiet.
[design-motion-principles](https://github.com/kylezantos/design-motion-principles/blob/4a9ca879f24a361f4dca4174fe2da0f67b5ddee3/skills/design-motion-principles/SKILL.md)

### 14 · anthropics/knowledge-work-plugins
Collect evidence, distinguish observation from interpretation, review accessibility and write handoff states and recovery copy.
[accessibility-review](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/design/skills/accessibility-review/SKILL.md) · [design-critique](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/design/skills/design-critique/SKILL.md) · [design-handoff](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/design/skills/design-handoff/SKILL.md) · [design-system](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/design/skills/design-system/SKILL.md) · [research-synthesis](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/design/skills/research-synthesis/SKILL.md) · [user-research](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/design/skills/user-research/SKILL.md) · [ux-copy](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/design/skills/ux-copy/SKILL.md)

### 15 · google-labs-code/stitch-skills
Extract reusable design decisions from existing work before generating a new surface.
[extract-design-md](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/plugins/stitch-design/skills/extract-design-md/SKILL.md) · [manage-design-system](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/plugins/stitch-design/skills/manage-design-system/SKILL.md)

### 16 · openai/skills
Check implementation against design references and exercise interactions as a complete user path.
[figma-implement-design](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/figma-implement-design/SKILL.md) · [playwright-interactive](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/playwright-interactive/SKILL.md)

### 17 · deanpeters/Product-Manager-Skills
Map the whole journey and where a person experiences friction across stages.
[customer-journey-map](https://github.com/deanpeters/Product-Manager-Skills/blob/222e27f4101d38146583874a92720593679dd809/plugins/pm-discover/skills/customer-journey-map/SKILL.md)

### 18 · Owl-Listener/designer-skills
Distinguish the information hierarchy, visible flow, backstage work, failure prevention and recovery.
[information-architecture](https://github.com/Owl-Listener/designer-skills/blob/42241ae6e1f74a536a731923b4ea3ec24a3a6a43/ux-strategy/skills/information-architecture/SKILL.md) · [error-handling-ux](https://github.com/Owl-Listener/designer-skills/blob/42241ae6e1f74a536a731923b4ea3ec24a3a6a43/interaction-design/skills/error-handling-ux/SKILL.md) · [form-design](https://github.com/Owl-Listener/designer-skills/blob/42241ae6e1f74a536a731923b4ea3ec24a3a6a43/interaction-design/skills/form-design/SKILL.md) · [navigation-patterns](https://github.com/Owl-Listener/designer-skills/blob/42241ae6e1f74a536a731923b4ea3ec24a3a6a43/interaction-design/skills/navigation-patterns/SKILL.md) · [service-blueprint](https://github.com/Owl-Listener/designer-skills/blob/42241ae6e1f74a536a731923b4ea3ec24a3a6a43/ux-strategy/skills/service-blueprint/SKILL.md) · [user-flow-diagram](https://github.com/Owl-Listener/designer-skills/blob/42241ae6e1f74a536a731923b4ea3ec24a3a6a43/prototyping-testing/skills/user-flow-diagram/SKILL.md) · [journey-map](https://github.com/Owl-Listener/designer-skills/blob/42241ae6e1f74a536a731923b4ea3ec24a3a6a43/design-research/skills/journey-map/SKILL.md)

### 19 · rastian/interaction-design-skills
Specify feedback, affordance, state changes and consequences for each interaction.
[interaction-design](https://github.com/rastian/interaction-design-skills/blob/a3f092f9bd183eef8c25ec5ea7f0bb97505b94d3/SKILL.md)

### 20 · jpoindexter/ux-flow-skills
Choose a flow by task. Adapt permission, checkout, error, account, search and collaboration paths to the actual product.
[flow-ai-chat](https://github.com/jpoindexter/ux-flow-skills/blob/52f676fb5eb5f90864cb24e8843d432fa6434eb9/skills/flow-ai-chat/SKILL.md) · [flow-app-shell](https://github.com/jpoindexter/ux-flow-skills/blob/52f676fb5eb5f90864cb24e8843d432fa6434eb9/skills/flow-app-shell/SKILL.md) · [flow-auth](https://github.com/jpoindexter/ux-flow-skills/blob/52f676fb5eb5f90864cb24e8843d432fa6434eb9/skills/flow-auth/SKILL.md) · [flow-checkout](https://github.com/jpoindexter/ux-flow-skills/blob/52f676fb5eb5f90864cb24e8843d432fa6434eb9/skills/flow-checkout/SKILL.md) · [flow-empty-states](https://github.com/jpoindexter/ux-flow-skills/blob/52f676fb5eb5f90864cb24e8843d432fa6434eb9/skills/flow-empty-states/SKILL.md) · [flow-errors](https://github.com/jpoindexter/ux-flow-skills/blob/52f676fb5eb5f90864cb24e8843d432fa6434eb9/skills/flow-errors/SKILL.md) · [flow-forms](https://github.com/jpoindexter/ux-flow-skills/blob/52f676fb5eb5f90864cb24e8843d432fa6434eb9/skills/flow-forms/SKILL.md) · [flow-navigation](https://github.com/jpoindexter/ux-flow-skills/blob/52f676fb5eb5f90864cb24e8843d432fa6434eb9/skills/flow-navigation/SKILL.md) · [flow-onboarding](https://github.com/jpoindexter/ux-flow-skills/blob/52f676fb5eb5f90864cb24e8843d432fa6434eb9/skills/flow-onboarding/SKILL.md) · [flow-paywall](https://github.com/jpoindexter/ux-flow-skills/blob/52f676fb5eb5f90864cb24e8843d432fa6434eb9/skills/flow-paywall/SKILL.md) · [flow-permissions](https://github.com/jpoindexter/ux-flow-skills/blob/52f676fb5eb5f90864cb24e8843d432fa6434eb9/skills/flow-permissions/SKILL.md) · [flow-search](https://github.com/jpoindexter/ux-flow-skills/blob/52f676fb5eb5f90864cb24e8843d432fa6434eb9/skills/flow-search/SKILL.md) · [flow-settings](https://github.com/jpoindexter/ux-flow-skills/blob/52f676fb5eb5f90864cb24e8843d432fa6434eb9/skills/flow-settings/SKILL.md) · [flow-sharing](https://github.com/jpoindexter/ux-flow-skills/blob/52f676fb5eb5f90864cb24e8843d432fa6434eb9/skills/flow-sharing/SKILL.md) · [flow-tables](https://github.com/jpoindexter/ux-flow-skills/blob/52f676fb5eb5f90864cb24e8843d432fa6434eb9/skills/flow-tables/SKILL.md) · [userflow](https://github.com/jpoindexter/ux-flow-skills/blob/52f676fb5eb5f90864cb24e8843d432fa6434eb9/skills/userflow/SKILL.md)

### 21 · statelyai/xstate
Inspect explicit states, invoked work and failure routes. Use a state machine when asynchronous events and branching exceed a simple reducer.
[fetchMachine.ts](https://github.com/statelyai/xstate/blob/54e82ec4a5ce8a593482af3706b6e954e6e9320a/examples/fetch/src/fetchMachine.ts) · [machine.ts](https://github.com/statelyai/xstate/blob/54e82ec4a5ce8a593482af3706b6e954e6e9320a/examples/express-workflow/machine.ts)
