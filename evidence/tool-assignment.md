# Tool assignment and environment evidence

| Agent | CLI | Herdr name | Separate pane |
| --- | --- | --- | --- |
| Coordinator | Codex | `coordinator` | yes |
| Curriculum Analyst | Gemini CLI | `curriculum` | yes |
| Lesson Designer | Gemini CLI | `lesson` | yes |
| Assessment Builder | Codex | `assessment` | yes |
| QA Reviewer | Codex | `qa-reviewer` | yes |

Herdr is the terminal runtime and file-system changes are the communication channel. `scripts/start-herdr-team.sh` creates the workspace/panes and launches these named agents. This file records the intended and scripted tool assignment; a demo recording should show the live Herdr panes and agent badges.

Environment preparation performed on 2026-12-01:

- Herdr 0.9.5 installed.
- Codex CLI 0.171.0-alpha.13.2 installed and authenticated.
- Gemini CLI 0.71.1 installed; personal Google-account authentication remains an account-owner step and has a free tier.

The live Herdr layout uses two distinct agent tools and meets the original two-tool criterion.
