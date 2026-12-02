# Tool assignment and environment evidence

| Agent | CLI | Herdr name | Separate pane |
| --- | --- | --- | --- |
| Coordinator | Codex | `coordinator` | yes |
| Curriculum Analyst | Codex | `curriculum` | yes |
| Lesson Designer | Codex | `lesson` | yes |
| Assessment Builder | Codex | `assessment` | yes |
| QA Reviewer | Codex | `qa-reviewer` | yes |

Herdr is the terminal runtime and file-system changes are the communication channel. `scripts/start-herdr-team.sh` creates the workspace/panes and launches these named agents. This file records the intended and scripted tool assignment; a demo recording should show the live Herdr panes and agent badges.

Environment preparation performed on 2026-12-01:

- Herdr 0.9.5 installed.
- Codex CLI 0.171.0-alpha.13.2 installed and authenticated.
- All five roles use the authenticated Codex CLI; no second provider account is required.

This simplified configuration intentionally uses one AI tool. It does not meet the original two-tool assignment criterion.
