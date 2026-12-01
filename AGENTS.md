# ScholarSprint agent rules

This repository is a shared-file multi-agent workspace. Read your assigned role in `roles/` and only work on task files whose `assigned_to` matches that role.

## Non-negotiable workflow

1. The boss communicates only with the Coordinator.
2. The Coordinator creates or revises one task file per specialist.
3. Specialists read upstream files from `outputs/`; no human copy/paste is used.
4. Specialists save deliverables only to the exact paths named in their task.
5. Before marking a task `done`, replace its `status` field and append a timestamped log entry.
6. The QA Reviewer must review v1, create a written review, and set revision tasks back to `ready`.
7. Revised work goes in `outputs/team/final/`; never overwrite v1 evidence.
8. Do not invent sources or claim a tool ran when it did not.

Run `npm test` and `npm run validate` before declaring the company assignment complete.
