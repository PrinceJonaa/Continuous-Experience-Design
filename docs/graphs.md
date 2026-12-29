# Flow catalog

## 01 · Intent routing
Intervised service, catalog or app
```mermaid
flowchart TD
  node_n0["Unclear goal"]
  node_n1["Choose an outcome"]
  node_n2["Compare paths"]
  node_n3["Enter the right flow"]
  node_n0 -->|Choose an outcome| node_n1
  node_n1 -->|Compare paths| node_n2
  node_n2 -->|Enter the right flow| node_n3
  node_n1 -->|Change goal| node_n0
```

**Keep** stated need

**Evidence** route selected

Let the person choose the outcome. Do not infer a purchase from browsing.

## 02 · Search and return
Beat library
```mermaid
flowchart TD
  node_n0["Catalog"]
  node_n1["Narrow results"]
  node_n2["Inspect item"]
  node_n3["Select item"]
  node_n0 -->|Narrow results| node_n1
  node_n1 -->|Inspect item| node_n2
  node_n2 -->|Select item| node_n3
  node_n2 -->|Back to results| node_n1
```

**Keep** query, filters, scroll

**Evidence** item ID

Restore the query and scroll anchor when returning from detail.

## 03 · Compare alternatives
Studio packages
```mermaid
flowchart TD
  node_n0["Candidates"]
  node_n1["Shortlist"]
  node_n2["Compare tradeoffs"]
  node_n3["Choose one"]
  node_n0 -->|Shortlist| node_n1
  node_n1 -->|Compare tradeoffs| node_n2
  node_n2 -->|Choose one| node_n3
  node_n2 -->|Edit shortlist| node_n1
```

**Keep** criteria, surviving IDs

**Evidence** chosen ID and terms

Refresh comparable prices and availability together before choosing.

## 04 · Progressive disclosure
RhythmCut inspector
```mermaid
flowchart TD
  node_n0["Workspace"]
  node_n1["Select object"]
  node_n2["Adjust one property"]
  node_n3["Return to selection"]
  node_n0 -->|Select object| node_n1
  node_n1 -->|Adjust one property| node_n2
  node_n2 -->|Return to selection| node_n3
  node_n2 -->|Cancel draft| node_n1
  node_n1 -->|Deselect| node_n0
```

**Keep** object ID, viewport

**Evidence** accepted property

A draft owns only the edited property. Live changes need Undo.

## 05 · First useful result
SoundCraft session
```mermaid
flowchart TD
  node_n0["Empty state"]
  node_n1["Choose example or import"]
  node_n2["Try one change"]
  node_n3["Keep first result"]
  node_n0 -->|Choose example or import| node_n1
  node_n1 -->|Try one change| node_n2
  node_n2 -->|Keep first result| node_n3
  node_n2 -->|Try another input| node_n1
```

**Keep** goal, preferences

**Evidence** usable first artifact

Keep sample content separate until explicitly adopted.

## 06 · Resume or start
Return to project
```mermaid
flowchart TD
  node_n0["Entry"]
  node_n1["Find draft"]
  node_n2["Verify freshness"]
  node_n3["Resume valid work"]
  node_n4["Start fresh"]
  node_n0 -->|Find draft| node_n1
  node_n1 -->|Verify freshness| node_n2
  node_n2 -->|Resume valid work| node_n3
  node_n1 -->|No valid draft| node_n4
  node_n4 -->|Begin| node_n3
  node_n2 -->|Stale draft| node_n4
```

**Keep** owner, goal

**Evidence** open context

Check project ownership and draft revision. Starting fresh must preserve the old draft.

## 07 · Guided intake
Studio brief
```mermaid
flowchart TD
  node_n0["Goal"]
  node_n1["Collect missing facts"]
  node_n2["Review answers"]
  node_n3["Submit request"]
  node_n0 -->|Collect missing facts| node_n1
  node_n1 -->|Review answers| node_n2
  node_n2 -->|Submit request| node_n3
  node_n2 -->|Correct an answer| node_n1
```

**Keep** valid fields

**Evidence** request receipt

Show the scope before collecting personal data. Confirm submission once.

## 08 · Dependency change
Duration changes price and slots
```mermaid
flowchart TD
  node_n0["Saved options"]
  node_n1["Change one input"]
  node_n2["Recheck dependents"]
  node_n3["Return to review"]
  node_n4["Replace invalid choice"]
  node_n0 -->|Change one input| node_n1
  node_n1 -->|Recheck dependents| node_n2
  node_n2 -->|Return to review| node_n3
  node_n2 -->|Dependent invalid| node_n4
  node_n4 -->|Revalidate| node_n2
```

**Keep** unaffected facts

**Evidence** current validated summary

Recompute downstream facts only. Invalidate prior approval if terms change.

## 09 · Availability and hold
Intervised booking
```mermaid
flowchart TD
  node_n0["Service and duration"]
  node_n1["Choose free slot"]
  node_n2["Review timed hold"]
  node_n3["Confirm reservation"]
  node_n0 -->|Choose free slot| node_n1
  node_n1 -->|Review timed hold| node_n2
  node_n2 -->|Confirm reservation| node_n3
  node_n2 -->|Hold expires| node_n1
  node_n2 -->|Change service| node_n0
```

**Keep** service, details, timezone

**Evidence** reservation ID

Server checks the hold owner, time zone, expiry and price before confirmation.

## 10 · Contextual permission
Camera capture
```mermaid
flowchart TD
  node_n0["Requested action"]
  node_n1["Explain need"]
  node_n2["Request access"]
  node_n3["Continue task"]
  node_n4["Choose an upload"]
  node_n0 -->|Explain need| node_n1
  node_n1 -->|Request access| node_n2
  node_n2 -->|Continue task| node_n3
  node_n2 -->|Denied| node_n4
  node_n4 -->|Use file| node_n3
  node_n1 -->|Skip camera| node_n4
```

**Keep** draft, intent

**Evidence** usable input

Ask at the point of use. Keep the alternate route usable after denial.

## 11 · Account gate
Member downloads
```mermaid
flowchart TD
  node_n0["Protected intent"]
  node_n1["Identify account"]
  node_n2["Verify access"]
  node_n3["Resume original intent"]
  node_n0 -->|Identify account| node_n1
  node_n1 -->|Verify access| node_n2
  node_n2 -->|Resume original intent| node_n3
  node_n2 -->|Expired challenge| node_n1
```

**Keep** safe return location

**Evidence** authorized continuation

Check the return destination and permission on the server before proceeding.

## 12 · Commit with uncertain outcome
Checkout or publication
```mermaid
flowchart TD
  node_n0["Reviewed order"]
  node_n1["Explicit confirmation"]
  node_n2["Await receipt"]
  node_n3["Show verified result"]
  node_n4["Look up status"]
  node_n0 -->|Explicit confirmation| node_n1
  node_n1 -->|Await receipt| node_n2
  node_n2 -->|Show verified result| node_n3
  node_n2 -->|Connection lost| node_n4
  node_n4 -->|Confirmed| node_n3
  node_n4 -->|Verified unsuccessful| node_n1
  node_n4 -->|Still unknown| node_n4
```

**Keep** request ID, order snapshot

**Evidence** verified receipt

A timeout is unknown. Look up the same operation before allowing another attempt.

## 13 · Draft and apply
Grade a video
```mermaid
flowchart TD
  node_n0["Saved version"]
  node_n1["Edit draft"]
  node_n2["Preview difference"]
  node_n3["Apply once"]
  node_n0 -->|Edit draft| node_n1
  node_n1 -->|Preview difference| node_n2
  node_n2 -->|Apply once| node_n3
  node_n2 -->|Discard| node_n0
```

**Keep** saved version

**Evidence** new version ID

Apply against the base revision. A changed base routes to graph 18.

## 14 · Live edit and undo
Trim a clip
```mermaid
flowchart TD
  node_n0["Current state"]
  node_n1["Make live change"]
  node_n2["Inspect result"]
  node_n3["Keep change"]
  node_n0 -->|Make live change| node_n1
  node_n1 -->|Inspect result| node_n2
  node_n2 -->|Keep change| node_n3
  node_n2 -->|Undo| node_n0
```

**Keep** previous snapshot

**Evidence** accepted revision

Group a continuous drag into one undo entry. Preserve unrelated edits.

## 15 · Atomic replacement
Replace all takes
```mermaid
flowchart TD
  node_n0["Existing references"]
  node_n1["Choose replacement"]
  node_n2["Validate all uses"]
  node_n3["Swap together"]
  node_n0 -->|Choose replacement| node_n1
  node_n1 -->|Validate all uses| node_n2
  node_n2 -->|Swap together| node_n3
  node_n2 -->|Coverage fails| node_n1
```

**Keep** original references, locks

**Evidence** new reference set

Require full coverage and honor locks. Reject the batch if any reference fails.

## 16 · Remove or delete
Footage management
```mermaid
flowchart TD
  node_n0["Selected object"]
  node_n1["Check dependencies"]
  node_n2["Review consequences"]
  node_n3["Confirm deletion"]
  node_n4["Detach from edit"]
  node_n5["Detached, original kept"]
  node_n0 -->|Check dependencies| node_n1
  node_n1 -->|Review consequences| node_n2
  node_n2 -->|Confirm deletion| node_n3
  node_n2 -->|Keep original instead| node_n4
  node_n4 -->|Confirm removal| node_n5
  node_n2 -->|Cancel| node_n0
```

**Keep** dependents, original until commit

**Evidence** deletion receipt or detach receipt

Show affected objects before removal or deletion. Require confirmation for permanent loss.

## 17 · Bulk operation
Admin status update
```mermaid
flowchart TD
  node_n0["Filtered records"]
  node_n1["Select explicit IDs"]
  node_n2["Review scope"]
  node_n3["Commit batch"]
  node_n4["Review smaller batch"]
  node_n0 -->|Select explicit IDs| node_n1
  node_n1 -->|Review scope| node_n2
  node_n2 -->|Commit batch| node_n3
  node_n2 -->|Some blocked| node_n4
  node_n4 -->|Reconfirm scope| node_n2
```

**Keep** filters, eligible IDs

**Evidence** per-item receipt

Bind approval to the reviewed IDs. Never silently expand the selection.

## 18 · Conflict recovery
Concurrent edits
```mermaid
flowchart TD
  node_n0["Local draft"]
  node_n1["Attempt save"]
  node_n2["Check base version"]
  node_n3["Saved version"]
  node_n4["Compare or fork"]
  node_n0 -->|Attempt save| node_n1
  node_n1 -->|Check base version| node_n2
  node_n2 -->|Saved version| node_n3
  node_n2 -->|Version conflict| node_n4
  node_n4 -->|Save new copy| node_n3
```

**Keep** local draft, remote version

**Evidence** saved revision

Keep both versions until the person resolves the conflict.

## 19 · Background processing
Thumbnail analysis
```mermaid
flowchart TD
  node_n0["Source revision"]
  node_n1["Start job"]
  node_n2["Validate result owner"]
  node_n3["Attach derived result"]
  node_n4["Discard stale output"]
  node_n0 -->|Start job| node_n1
  node_n1 -->|Validate result owner| node_n2
  node_n2 -->|Attach derived result| node_n3
  node_n2 -->|Stale result| node_n4
  node_n4 -->|Check current work| node_n0
```

**Keep** current source, active task

**Evidence** matching revision

Attach only to the requested ID and revision. Bound automatic retries.

## 20 · AI proposal
Director proposals
```mermaid
flowchart TD
  node_n0["Accepted work"]
  node_n1["Generate candidate"]
  node_n2["Compare changes"]
  node_n3["Accept selected changes"]
  node_n0 -->|Generate candidate| node_n1
  node_n1 -->|Compare changes| node_n2
  node_n2 -->|Accept selected changes| node_n3
  node_n2 -->|Reject| node_n0
  node_n2 -->|Revise proposal| node_n1
```

**Keep** original work, edits since request

**Evidence** accepted diff

Make the change inspectable. Rejecting a proposal leaves accepted work intact.

## 21 · Continuous handoff
Multicam playback
```mermaid
flowchart TD
  node_n0["Playing A"]
  node_n1["Prepare B offscreen"]
  node_n2["Check time and readiness"]
  node_n3["Reveal B on same clock"]
  node_n4["Resolve current target"]
  node_n0 -->|Prepare B offscreen| node_n1
  node_n1 -->|Check time and readiness| node_n2
  node_n2 -->|Reveal B on same clock| node_n3
  node_n2 -->|Late or obsolete| node_n4
  node_n4 -->|Prepare latest| node_n1
```

**Keep** clock, last valid frame

**Evidence** matching frame at current time

Recheck the clock when the frame arrives. Drop obsolete results.

## 22 · Persistent background task
Artist store
```mermaid
flowchart TD
  node_n0["Playing track"]
  node_n1["Browse another surface"]
  node_n2["Inspect item"]
  node_n3["Return to same position"]
  node_n0 -->|Browse another surface| node_n1
  node_n1 -->|Inspect item| node_n2
  node_n2 -->|Return to same position| node_n3
  node_n2 -->|Close detail| node_n1
```

**Keep** track, clock, queue, scroll

**Evidence** restored context

Keep the task under user control. Respect Pause, Stop and reduced motion.

## 23 · Approval and revision
Client review
```mermaid
flowchart TD
  node_n0["Submitted version"]
  node_n1["Check reviewer authority"]
  node_n2["Review evidence"]
  node_n3["Approve specific version"]
  node_n4["Revise draft"]
  node_n0 -->|Check reviewer authority| node_n1
  node_n1 -->|Review evidence| node_n2
  node_n2 -->|Approve specific version| node_n3
  node_n2 -->|Request changes| node_n4
  node_n4 -->|Resubmit| node_n0
```

**Keep** feedback, prior version

**Evidence** versioned decision

A revised version needs another decision by an authorized reviewer.

## 24 · Delivery and verification
Music video export
```mermaid
flowchart TD
  node_n0["Approved source"]
  node_n1["Render or package"]
  node_n2["Check actual output"]
  node_n3["Release verified artifact"]
  node_n4["Repair failed stage"]
  node_n0 -->|Render or package| node_n1
  node_n1 -->|Check actual output| node_n2
  node_n2 -->|Release verified artifact| node_n3
  node_n2 -->|Failed check| node_n4
  node_n4 -->|Rebuild| node_n1
```

**Keep** originals, last good output

**Evidence** accessible final artifact

Check the delivered file and access rights before calling it ready.

## booking · Intervised booking
01 → 07 → 09
```mermaid
flowchart TD
  node_s1_n0["Unclear goal"]
  node_s1_n1["Choose an outcome"]
  node_s1_n2["Compare paths"]
  node_s1_n3["Enter the right flow"]
  node_s2_n0["Goal"]
  node_s2_n1["Collect missing facts"]
  node_s2_n2["Review answers"]
  node_s2_n3["Submit request"]
  node_s3_n0["Service and duration"]
  node_s3_n1["Choose free slot"]
  node_s3_n2["Review timed hold"]
  node_s3_n3["Confirm reservation"]
  node_s1_n0 -->|Choose an outcome| node_s1_n1
  node_s1_n1 -->|Compare paths| node_s1_n2
  node_s1_n2 -->|Enter the right flow| node_s1_n3
  node_s1_n1 -->|Change goal| node_s1_n0
  node_s1_n3 -->|Continue to Guided intake| node_s2_n0
  node_s2_n0 -->|Collect missing facts| node_s2_n1
  node_s2_n1 -->|Review answers| node_s2_n2
  node_s2_n2 -->|Submit request| node_s2_n3
  node_s2_n2 -->|Correct an answer| node_s2_n1
  node_s2_n3 -->|Continue to Availability and hold| node_s3_n0
  node_s3_n0 -->|Choose free slot| node_s3_n1
  node_s3_n1 -->|Review timed hold| node_s3_n2
  node_s3_n2 -->|Confirm reservation| node_s3_n3
  node_s3_n2 -->|Hold expires| node_s3_n1
  node_s3_n2 -->|Change service| node_s3_n0
```

**Keep** stated need, valid fields, service, details, timezone

**Evidence** reservation ID

Let the person choose the outcome. Do not infer a purchase from browsing. Show the scope before collecting personal data. Confirm submission once. Server checks the hold owner, time zone, expiry and price before confirmation.

## take · RhythmCut take replacement
04 → 15 → 21 → 14
```mermaid
flowchart TD
  node_s1_n0["Workspace"]
  node_s1_n1["Select object"]
  node_s1_n2["Adjust one property"]
  node_s1_n3["Return to selection"]
  node_s2_n0["Existing references"]
  node_s2_n1["Choose replacement"]
  node_s2_n2["Validate all uses"]
  node_s2_n3["Swap together"]
  node_s3_n0["Playing A"]
  node_s3_n1["Prepare B offscreen"]
  node_s3_n2["Check time and readiness"]
  node_s3_n3["Reveal B on same clock"]
  node_s3_n4["Resolve current target"]
  node_s4_n0["Current state"]
  node_s4_n1["Make live change"]
  node_s4_n2["Inspect result"]
  node_s4_n3["Keep change"]
  node_s1_n0 -->|Select object| node_s1_n1
  node_s1_n1 -->|Adjust one property| node_s1_n2
  node_s1_n2 -->|Return to selection| node_s1_n3
  node_s1_n2 -->|Cancel draft| node_s1_n1
  node_s1_n1 -->|Deselect| node_s1_n0
  node_s1_n3 -->|Continue to Atomic replacement| node_s2_n0
  node_s2_n0 -->|Choose replacement| node_s2_n1
  node_s2_n1 -->|Validate all uses| node_s2_n2
  node_s2_n2 -->|Swap together| node_s2_n3
  node_s2_n2 -->|Coverage fails| node_s2_n1
  node_s2_n3 -->|Continue to Continuous handoff| node_s3_n0
  node_s3_n0 -->|Prepare B offscreen| node_s3_n1
  node_s3_n1 -->|Check time and readiness| node_s3_n2
  node_s3_n2 -->|Reveal B on same clock| node_s3_n3
  node_s3_n2 -->|Late or obsolete| node_s3_n4
  node_s3_n4 -->|Prepare latest| node_s3_n1
  node_s3_n3 -->|Continue to Live edit and undo| node_s4_n0
  node_s4_n0 -->|Make live change| node_s4_n1
  node_s4_n1 -->|Inspect result| node_s4_n2
  node_s4_n2 -->|Keep change| node_s4_n3
  node_s4_n2 -->|Undo| node_s4_n0
```

**Keep** object ID, viewport, original references, locks, clock, last valid frame, previous snapshot

**Evidence** accepted revision

A draft owns only the edited property. Live changes need Undo. Require full coverage and honor locks. Reject the batch if any reference fails. Recheck the clock when the frame arrives. Drop obsolete results. Group a continuous drag into one undo entry. Preserve unrelated edits.

## director · AI Director review
19 → 20 → 23
```mermaid
flowchart TD
  node_s1_n0["Source revision"]
  node_s1_n1["Start job"]
  node_s1_n2["Validate result owner"]
  node_s1_n3["Attach derived result"]
  node_s1_n4["Discard stale output"]
  node_s2_n0["Accepted work"]
  node_s2_n1["Generate candidate"]
  node_s2_n2["Compare changes"]
  node_s2_n3["Accept selected changes"]
  node_s3_n0["Submitted version"]
  node_s3_n1["Check reviewer authority"]
  node_s3_n2["Review evidence"]
  node_s3_n3["Approve specific version"]
  node_s3_n4["Revise draft"]
  node_s1_n0 -->|Start job| node_s1_n1
  node_s1_n1 -->|Validate result owner| node_s1_n2
  node_s1_n2 -->|Attach derived result| node_s1_n3
  node_s1_n2 -->|Stale result| node_s1_n4
  node_s1_n4 -->|Check current work| node_s1_n0
  node_s1_n3 -->|Continue to AI proposal| node_s2_n0
  node_s2_n0 -->|Generate candidate| node_s2_n1
  node_s2_n1 -->|Compare changes| node_s2_n2
  node_s2_n2 -->|Accept selected changes| node_s2_n3
  node_s2_n2 -->|Reject| node_s2_n0
  node_s2_n2 -->|Revise proposal| node_s2_n1
  node_s2_n3 -->|Continue to Approval and revision| node_s3_n0
  node_s3_n0 -->|Check reviewer authority| node_s3_n1
  node_s3_n1 -->|Review evidence| node_s3_n2
  node_s3_n2 -->|Approve specific version| node_s3_n3
  node_s3_n2 -->|Request changes| node_s3_n4
  node_s3_n4 -->|Resubmit| node_s3_n0
```

**Keep** current source, active task, original work, edits since request, feedback, prior version

**Evidence** versioned decision

Attach only to the requested ID and revision. Bound automatic retries. Make the change inspectable. Rejecting a proposal leaves accepted work intact. A revised version needs another decision by an authorized reviewer.

## store · Artist store
02 → 22 → 03 → 12
```mermaid
flowchart TD
  node_s1_n0["Catalog"]
  node_s1_n1["Narrow results"]
  node_s1_n2["Inspect item"]
  node_s1_n3["Select item"]
  node_s2_n0["Playing track"]
  node_s2_n1["Browse another surface"]
  node_s2_n2["Inspect item"]
  node_s2_n3["Return to same position"]
  node_s3_n0["Candidates"]
  node_s3_n1["Shortlist"]
  node_s3_n2["Compare tradeoffs"]
  node_s3_n3["Choose one"]
  node_s4_n0["Reviewed order"]
  node_s4_n1["Explicit confirmation"]
  node_s4_n2["Await receipt"]
  node_s4_n3["Show verified result"]
  node_s4_n4["Look up status"]
  node_s1_n0 -->|Narrow results| node_s1_n1
  node_s1_n1 -->|Inspect item| node_s1_n2
  node_s1_n2 -->|Select item| node_s1_n3
  node_s1_n2 -->|Back to results| node_s1_n1
  node_s1_n3 -->|Continue to Persistent background task| node_s2_n0
  node_s2_n0 -->|Browse another surface| node_s2_n1
  node_s2_n1 -->|Inspect item| node_s2_n2
  node_s2_n2 -->|Return to same position| node_s2_n3
  node_s2_n2 -->|Close detail| node_s2_n1
  node_s2_n3 -->|Continue to Compare alternatives| node_s3_n0
  node_s3_n0 -->|Shortlist| node_s3_n1
  node_s3_n1 -->|Compare tradeoffs| node_s3_n2
  node_s3_n2 -->|Choose one| node_s3_n3
  node_s3_n2 -->|Edit shortlist| node_s3_n1
  node_s3_n3 -->|Continue to Commit with uncertain outcome| node_s4_n0
  node_s4_n0 -->|Explicit confirmation| node_s4_n1
  node_s4_n1 -->|Await receipt| node_s4_n2
  node_s4_n2 -->|Show verified result| node_s4_n3
  node_s4_n2 -->|Connection lost| node_s4_n4
  node_s4_n4 -->|Confirmed| node_s4_n3
  node_s4_n4 -->|Verified unsuccessful| node_s4_n1
  node_s4_n4 -->|Still unknown| node_s4_n4
```

**Keep** query, filters, scroll, track, clock, queue, criteria, surviving IDs, request ID, order snapshot

**Evidence** verified receipt

Restore the query and scroll anchor when returning from detail. Keep the task under user control. Respect Pause, Stop and reduced motion. Refresh comparable prices and availability together before choosing. A timeout is unknown. Look up the same operation before allowing another attempt.

## admin · Admin batch review
02 → 17
```mermaid
flowchart TD
  node_s1_n0["Catalog"]
  node_s1_n1["Narrow results"]
  node_s1_n2["Inspect item"]
  node_s1_n3["Select item"]
  node_s2_n0["Filtered records"]
  node_s2_n1["Select explicit IDs"]
  node_s2_n2["Review scope"]
  node_s2_n3["Commit batch"]
  node_s2_n4["Review smaller batch"]
  node_s1_n0 -->|Narrow results| node_s1_n1
  node_s1_n1 -->|Inspect item| node_s1_n2
  node_s1_n2 -->|Select item| node_s1_n3
  node_s1_n2 -->|Back to results| node_s1_n1
  node_s1_n3 -->|Continue to Bulk operation| node_s2_n0
  node_s2_n0 -->|Select explicit IDs| node_s2_n1
  node_s2_n1 -->|Review scope| node_s2_n2
  node_s2_n2 -->|Commit batch| node_s2_n3
  node_s2_n2 -->|Some blocked| node_s2_n4
  node_s2_n4 -->|Reconfirm scope| node_s2_n2
```

**Keep** query, filters, scroll, eligible IDs

**Evidence** per-item receipt

Restore the query and scroll anchor when returning from detail. Bind approval to the reviewed IDs. Never silently expand the selection.

## delivery · Creative approval and delivery
13 → 23 → 24
```mermaid
flowchart TD
  node_s1_n0["Saved version"]
  node_s1_n1["Edit draft"]
  node_s1_n2["Preview difference"]
  node_s1_n3["Apply once"]
  node_s2_n0["Submitted version"]
  node_s2_n1["Check reviewer authority"]
  node_s2_n2["Review evidence"]
  node_s2_n3["Approve specific version"]
  node_s2_n4["Revise draft"]
  node_s3_n0["Approved source"]
  node_s3_n1["Render or package"]
  node_s3_n2["Check actual output"]
  node_s3_n3["Release verified artifact"]
  node_s3_n4["Repair failed stage"]
  node_s1_n0 -->|Edit draft| node_s1_n1
  node_s1_n1 -->|Preview difference| node_s1_n2
  node_s1_n2 -->|Apply once| node_s1_n3
  node_s1_n2 -->|Discard| node_s1_n0
  node_s1_n3 -->|Continue to Approval and revision| node_s2_n0
  node_s2_n0 -->|Check reviewer authority| node_s2_n1
  node_s2_n1 -->|Review evidence| node_s2_n2
  node_s2_n2 -->|Approve specific version| node_s2_n3
  node_s2_n2 -->|Request changes| node_s2_n4
  node_s2_n4 -->|Resubmit| node_s2_n0
  node_s2_n3 -->|Continue to Delivery and verification| node_s3_n0
  node_s3_n0 -->|Render or package| node_s3_n1
  node_s3_n1 -->|Check actual output| node_s3_n2
  node_s3_n2 -->|Release verified artifact| node_s3_n3
  node_s3_n2 -->|Failed check| node_s3_n4
  node_s3_n4 -->|Rebuild| node_s3_n1
```

**Keep** saved version, feedback, prior version, originals, last good output

**Evidence** accessible final artifact

Apply against the base revision. A changed base routes to graph 18. A revised version needs another decision by an authorized reviewer. Check the delivered file and access rights before calling it ready.
