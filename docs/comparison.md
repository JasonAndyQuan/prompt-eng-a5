# Single AI vs. multi-agent team

## Controlled setup

Both runs received the same assignment and constraints. The baseline used the one-shot prompt in `prompts/single-ai-baseline-prompt.md` and no follow-up. The team version decomposed the request by role and required an independent review/revision cycle.

## Results rubric

Each category is scored from 0–6 using observable checks, for 24 possible points.

| Category | Single AI | Team | Evidence |
| --- | ---: | ---: | --- |
| Statistical accuracy | 4 | 6 | Baseline proceeds with t on n=16 right-skewed data; team QA blocks and replaces it |
| Constraint compliance | 4 | 6 | Baseline agenda stops at minute 57; final team agenda proves 60 and meets 2-example/6-question counts |
| Instructional design | 4 | 6 | Baseline is a compact outline; team adds prerequisite bridge, RIN mnemonic, misconception sort, and objective blueprint |
| Learner usability | 4 | 6 | Both use friendly arithmetic; team has explicit timing, context checks, and diagnostic answer feedback |
| **Total** | **16/24** | **24/24** | Same rubric, final artifacts |

## What the team did better

The strongest gain was not length; it was error detection. The Curriculum Analyst specified that small samples need a roughly normal shape, but the first Lesson draft violated that rule. QA found the contradiction and routed it back. QA also caught the wrong total duration and an assessment explanation that repeated the exact probability misconception named in the request. The final version fixes all three and preserves the before/after evidence.

Specialization also improved traceability. Each final feature maps to an owner and task: concept sequencing, lesson timing, assessment coverage, and review. When something failed, the Coordinator could assign a narrow correction rather than regenerate the entire response.

## What the team did worse

The team workflow has overhead. It uses five role prompts, six active task files including revisions, multiple outputs, and two review passes. For a low-risk request, the baseline's shorter turnaround and simpler file structure may be enough. Multi-agent work is most valuable when correctness, constraint tracking, or specialist review justifies the coordination cost.

## Prompt-engineering techniques demonstrated

- **Role prompting:** each agent has a bounded job, inputs, outputs, and quality bar.
- **Decomposition:** the Coordinator creates dependency-aware tasks rather than one broad prompt.
- **Structured outputs:** exact file paths, counts, statuses, acceptance criteria, and logs.
- **Context control:** agents read only role-relevant upstream files from the workspace.
- **Negative constraints:** no hand-copying, no silent overwrites, no final pass with blockers.
- **Self-check plus independent critique:** authors verify their work, then QA recomputes it.
- **Revision loop:** findings name owner, severity, evidence, and a testable fix.

## Conclusion

The baseline is readable and mostly correct, but it misses a timing constraint and applies the method in a questionable small-sample case. The team costs more coordination but produces a fully traceable, reviewed result with fewer hidden inconsistencies.
