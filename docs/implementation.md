**Implementation guide · v0.1**
Use the task graph to describe what can happen. Use a separate dependency graph to determine what still needs to happen. The interface can change independently.

## 1 · The reusable records
- **Fact** — key, value, subject and purpose scope, source, revision, verification status, expiry and exact parent revisions. Keep unnecessary personal data out of analytics.
- **State** — stable ID, question or capability, facts required, allowed events, work to preserve, completion evidence. Several states may share one screen.
- **Transition** — source state, event, condition, effect, next state, failure route and return target. Resolve ambiguous events before rendering a control.
- **Operation** — stable request ID, actor, resource ID, base revision, intended effect, pending status and receipt. A timeout may mean the action succeeded.
- **Presentation** — channel, persistent context, current tool, focus target, alternative input, reduced-motion behavior. No business rule should rely on a component being visible.

## 2 · A complete example from Intervised
**Task graph.** Compose 01 → 07 → 09 → 12. Insert 08 when a dependency changes and 06 on return.
```mermaid
flowchart TD
  A[Known service] --> B[Choose duration]
  B --> C[Pick available time]
  C --> D[Review price and hold]
  D -->|Change duration| B
  D -->|Confirm| E[Submit once]
  E -->|Receipt| F[Confirmed]
  E -->|Unknown| G[Check original request]
  G -->|Succeeded| F
  G -->|Failed| D
  G -->|Pending| G
```
**Dependency graph.** An arrow means the child fact relies on the parent. The drawing describes dependencies, not a screen sequence.
```mermaid
flowchart LR
  S[Service] --> D[Duration]
  S --> T[Slot]
  D --> T
  Z[Time zone] --> T
  T --> H[Hold]
  T --> Q[Quote]
  D --> Q
  S --> Q
  Q --> A[Approval]
  H --> A
  C[Contact] --> A
  A --> R[Receipt]
```
**Worked change.** A client switches from two hours to three. Keep the service, time zone and contact. Recheck whether the same start still fits. Refresh the hold and price. Show the changed terms for approval. Keep an existing confirmed reservation intact until a separate change succeeds.
**Efficient route.** A returning authorized person with valid service, duration, contact and zone can start at available times. A current hold and quote can take them straight to review. Never replay an old approval for a new transaction.
**Three presentations.** A website expands a calendar under a summary. A chat asks for one missing choice and presents the same total. A staff console preloads verified details and shows the outstanding actions. All three validate against the same server record.

## 3 · How to choose the next action
1. Select a goal and the smallest set of facts needed to prove it. Ignore unrelated branches.
2. Check scope, authority, freshness and upstream revisions. A cached answer is a suggestion until verified.
3. Invalidate descendants of changed facts. Reuse unaffected branches. Keep confirmed history immutable.
4. Among actions whose prerequisites are ready, choose the one that eliminates the most unnecessary work with the least burden. Run independent read-only checks together when useful.
5. Surface an explicit decision before consequential actions. Validate again on the server. Use one operation ID across uncertain retries and reconcile pending outcomes.
6. Stop when there is proof. On failure, resume at the smallest unresolved branch.

## 4 · Four reusable combinations
- **RhythmCut** · 04 + 15 + 21 + 14. Select a cut, validate the replacement, switch at the current song position and allow undo. Preserve surrounding cuts and source files. Test rapid A → B → C with B finishing last.
- **AI Director** · 19 + 20 + 23. Analyze the requested revision, propose a diff, review and accept. An intervening manual edit invalidates affected suggestions. Preserve the accepted cut.
- **Artist store** · 02 + 22 + 03 + 12. Keep playback while comparing variants. Return to the original collection position. A pending payment resumes at status lookup.
- **Admin review** · 02 + 17 + 18. Keep the filtered list, freeze the reviewed record IDs and check versions before saving. A conflict opens the affected item. Reconfirm any changed batch.

## 5 · Reusable brief for a person or agent
> Read the current implementation. Name A, B and the proof of B. Choose existing graph IDs. List facts, prerequisites, invalidation rules, authority, events and recovery edges before proposing a screen. Show the first visit and shortest valid return. Then design two different presentations of the same logic. Walk a clean run, a change of mind, a late response and a failed commit. Report what was verified and where assumptions remain.

## 6 · Scope of the companion kit
The JSON library contains labeled directed graphs with preservation rules and evidence. The JavaScript navigator checks available events. The dependency planner computes reusable facts and ready questions from a trusted snapshot. It simulates no external action. Guards in the graph catalog are design guidance that a production adapter must implement. The example scope is intentionally simple. A production adapter must verify identity, authorization, expiry and operation receipts independently.
