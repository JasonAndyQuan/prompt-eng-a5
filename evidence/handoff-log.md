# Reference handoff log

This is the canonical file-level trace for the included reference run, not a raw Herdr terminal export. It shows how the live run must proceed: the boss speaks only to the Coordinator, and specialist deliverables move through the shared workspace rather than manual copy/paste between panes. Capture the live Herdr panes after both tools are authenticated before presenting this as executed two-tool evidence.

| Time (PST) | From → To | File event | Result |
| --- | --- | --- | --- |
| 09:00 | Boss → Coordinator | `prompts/boss-request.md` read | Scope accepted |
| 09:07 | Coordinator → specialists | `tasks/TASK-101...104.md` created | Four assignments ready |
| 09:20 | Curriculum → workspace | `outputs/team/v1/concept-map.md` saved | Lesson dependency unblocked |
| 09:33 | Lesson → workspace | `outputs/team/v1/lesson.md` saved | Assessment/QA dependency unblocked |
| 09:39 | Assessment → workspace | `outputs/team/v1/mastery-check.md` saved | QA started |
| 09:42 | QA → Coordinator | `outputs/review/qa-review-round-1.md` saved | Release blocked |
| 09:43 | Coordinator → owners | `tasks/archive/TASK-201...202.md` created | Revisions ready |
| 09:55 | Lesson → workspace | `outputs/team/final/lesson.md` saved | Q1/Q2/Q4 corrected |
| 09:57 | Assessment → workspace | `outputs/team/final/mastery-check.md` saved | Q3 corrected |
| 10:02 | QA → Coordinator | `outputs/review/qa-review-round-2.md` saved | PASS |
| 10:08 | Coordinator → Boss | `outputs/team/final/release-note.md` saved | Release complete |

## Review-loop proof

Round 1 returned three blockers to two separate owners. v1 remained unchanged. Round 2 inspected the revised files and explicitly matched each correction to its source finding.
