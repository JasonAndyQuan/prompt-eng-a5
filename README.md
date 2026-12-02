# ScholarSprint — a one-person AI tutoring company

ScholarSprint demonstrates a five-agent company coordinated in [Herdr](https://herdr.dev/). The boss gives one request to one Coordinator; separate Curriculum, Lesson, Assessment, and QA agents exchange work through task and output files. Codex and Gemini CLI are assigned across the team.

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
| Curriculum Analyst | Gemini CLI | Build concept map and misconception guidance |
| Lesson Designer | Gemini CLI | Turn the concept map into a 60-minute lesson |
| Assessment Builder | Codex | Create and revise the mastery check and answer key |
| QA Reviewer | Codex | Audit accuracy, constraints, readability, and integration |

Each role has a complete instruction file under `roles/` with its job, inputs, outputs, process, and quality bar.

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

Prerequisites: Herdr, Codex CLI, Gemini CLI, `jq`, an authenticated Codex account, and a Google account. Gemini CLI supports free personal Google-account authentication.

Install and authenticate Gemini once before starting the team:

```bash
npm install -g @google/gemini-cli
gemini
```

When Gemini asks for an authentication method, choose **Sign in with Google**, finish the browser sign-in, then exit back to the shell.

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

The checked-in tasks, outputs, and QA reports form a complete **reference run** for the workflow. They are not presented as a raw export of a live Herdr session. Herdr, Codex, and Gemini CLI are installed on the current machine; Gemini's Google sign-in remains an account-owner step. Run the team and record the Herdr panes before presenting the live two-tool execution in the submission video.
