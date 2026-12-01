# Tool assignment and environment evidence

| Agent | CLI | Herdr name | Separate pane |
| --- | --- | --- | --- |
| Coordinator | Codex | `coordinator` | yes |
| Curriculum Analyst | Claude Code | `curriculum` | yes |
| Lesson Designer | Claude Code | `lesson` | yes |
| Assessment Builder | Codex | `assessment` | yes |
| QA Reviewer | Codex | `qa-reviewer` | yes |

Herdr is the terminal runtime and file-system changes are the communication channel. `scripts/start-herdr-team.sh` creates the workspace/panes and launches these named agents. This file records the intended and scripted tool assignment; a demo recording should show the live Herdr panes and agent badges.

Environment preparation performed on 2026-12-01:

- Herdr 0.9.5 installed.
- Codex CLI 0.171.0-alpha.13.2 installed and authenticated.
- Claude Code 2.1.333 installed; Anthropic authentication remains an account-owner step.

No claim is made that an unauthenticated Claude session produced the included artifacts. The artifacts are a complete reference run and the workspace is ready to reproduce after `claude` authentication.
