# ScholarSprint — a one-person AI tutoring company

ScholarSprint demonstrates a five-agent company coordinated in [Herdr](https://herdr.dev/). The boss gives one request to one Coordinator; separate Curriculum, Lesson, Assessment, and QA agents exchange work through task and output files. Every role runs in its own Codex terminal.

- **GitHub repository:** <https://github.com/JasonAndyQuan/prompt-eng-a5>

The sample assignment is intentionally testable:

> Create a 60-minute study kit for a college student preparing for an introductory statistics exam on confidence intervals. It must work without a calculator, include two worked examples and a six-question mastery check, address common misconceptions, and remain readable at roughly Grade 9–10 level.

## What to open first

- `index.html` — interactive project/demo dashboard
- `outputs/team/final/study-kit.md` — reviewed final deliverable
- `docs/comparison.md` — baseline vs. multi-agent evaluation
- `evidence/handoff-log.md` — file-based handoff and revision trail
- `docs/demo-script.md` — timed 1–2 minute presentation script

## Team and tool assignment

| Role | Tool | Responsibility |
| --- | --- | --- |
| Coordinator | Codex | Clarify scope, create tasks, manage handoffs, report to boss |
| Curriculum Analyst | Codex | Build concept map and misconception guidance |
| Lesson Designer | Codex | Turn the concept map into a 60-minute lesson |
| Assessment Builder | Codex | Create and revise the mastery check and answer key |
| QA Reviewer | Codex | Audit accuracy, constraints, readability, and integration |

Each role has a complete instruction file under `roles/` with its job, inputs, outputs, process, and quality bar.

> **Requirement caveat:** This Codex-only variant does not satisfy the original assignment's requirement to use at least two different AI tools. It preserves the multi-agent role, handoff, and review workflow without requiring a second paid provider.

## Run the deliverable

```bash
npm start
```

Open <http://localhost:4173>. No dependencies or build step are required.

## Validate the repository

```bash
npm test
npm run validate
```

The validation script checks role instructions, task ownership/status, required outputs, a recorded review loop, and final content constraints.

## Run the team in Herdr

Prerequisites: Herdr, Codex CLI, `jq`, and an authenticated Codex account.

```bash
herdr integration install codex
./scripts/start-herdr-team.sh
```

The script creates one Herdr workspace and one terminal pane per role, then starts the correct tool in each pane. In Herdr, communicate only with `coordinator` and paste the contents of `prompts/boss-request.md`. The agents use task files and outputs; do not relay content by hand.

To demonstrate the review loop, show:

1. v1 files in `outputs/team/v1/`;
2. `outputs/review/qa-review-round-1.md` identifying blocking issues;
3. revision tasks in `tasks/archive/` and corrected files in `outputs/team/final/`;
4. all tasks marked `done` in `tasks/`.

## Baseline and comparison

`prompts/single-ai-baseline-prompt.md` is the exact one-shot baseline prompt. Its untouched result is in `outputs/baseline/single-ai-result.md`. `docs/comparison.md` applies the same rubric to the baseline and team output and calls out both gains and costs.

## Submission

The repository is complete locally. Before submitting the Google Form:

1. Record the Herdr workspace and browser dashboard using `docs/demo-script.md`.
2. Upload the video to YouTube (unlisted is fine unless the instructor says otherwise).
3. Add the video URL to `docs/submission-checklist.md` and submit it with the repository URL through the form.

The repository does not fabricate a GitHub or video URL; those require the student's own accounts.

### Evidence integrity note

The checked-in tasks, outputs, and QA reports form a complete **reference run** for the workflow. They are not presented as a raw export of a live Herdr session. Herdr and Codex are installed and Codex is authenticated on the current machine. Run the team and record the Herdr panes before presenting the live multi-agent execution in the submission video.
