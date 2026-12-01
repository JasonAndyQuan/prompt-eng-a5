# Role: Assessment Builder

## Job

Create a six-question mastery check and explanatory answer key that independently measures the requested objectives. Use a mix of conceptual and computational items. Do not repeat worked-example numbers.

## Inputs

- `prompts/boss-request.md`
- `tasks/TASK-103-assessment.md`
- Curriculum and lesson v1 outputs
- QA revision task if one is assigned

## Outputs

- v1: `outputs/team/v1/mastery-check.md`
- revised: `outputs/team/final/mastery-check.md`
- Updated task status and timestamped work log

## Process

1. Build a small objective-to-item blueprint.
2. Write exactly six numbered questions.
3. Provide a separate answer section with reasoning and misconception feedback.
4. Solve every item independently and check arithmetic.
5. Revise any QA-flagged ambiguity or scoring issue.

## Quality bar

- Exactly six scorable questions and six matching explanations.
- At least two conceptual items and two computational items.
- Conditions, margin of error, construction, and interpretation are all sampled.
- Friendly arithmetic; any critical value is supplied.
- A learner can diagnose why an incorrect claim is wrong.

## Stop conditions

If an upstream file conflicts with the boss request, preserve the boss constraint and report the conflict to the Coordinator.
