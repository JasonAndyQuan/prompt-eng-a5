# QA review — round 1

**Verdict: FAIL — revision required**

## Constraint traceability

| Requirement | Evidence checked | Result |
| --- | --- | --- |
| 60-minute kit | v1 lesson agenda | FAIL: totals 58 minutes |
| Sampling distributions, conditions, ME, mean CI | concept map + lesson | PASS |
| No calculator; critical values supplied | both examples + assessment | PASS |
| Exactly two worked examples | lesson count = 2 | PASS |
| Exactly six questions with explanations | assessment count = 6/6 | PASS |
| Correct 95% misconception | lesson + assessment | FAIL in assessment answer 5 |
| Grade 9–10 plain language | all v1 files | PASS with minor long sentences |

## Findings

### Q1 — BLOCKER — Lesson Designer

**Evidence:** The agenda ranges 0–58, and segment durations total 58 minutes.

**Required fix:** Add two minutes of purposeful instruction or practice. Recalculate the agenda to exactly 60; do not merely relabel 58 as 60.

### Q2 — BLOCKER — Lesson Designer

**Evidence:** Worked Example 2 has `n = 16` with strong right skew and several extreme values, yet the solution says to continue with a t interval. For a small sample, this violates the lesson's own nearly-normal condition.

**Required fix:** Replace the scenario with a roughly symmetric/no-outlier sample, or make the worked conclusion “do not use this procedure.” Preserve exactly two worked examples and align the reasoning with RIN.

### Q3 — BLOCKER — Assessment Builder

**Evidence:** Answer 5 says there is a 95% probability the fixed μ lies between the observed endpoints. This is the exact misconception the boss requires the kit to correct and conflicts with the concept map and lesson.

**Required fix:** Explain that about 95% of intervals produced by this method over repeated random sampling capture μ. State that μ and the computed endpoints are fixed after collection.

### Q4 — MINOR — Lesson Designer

**Evidence:** Worked Example 1 opens with an intentional unit/data correction (“70 hours? No…”). This is memorable but briefly distracts from the confidence-interval procedure.

**Suggested fix:** Keep the realistic 7.0-hour value and remove the false start in the final version.

## Independent arithmetic check

- Example 1: `2.5/5 = 0.5`; `2(0.5) = 1`; interval `(6, 8)` — correct.
- Example 2 arithmetic: `8/4 = 2`; `2.1(2) = 4.2`; interval `(25.8, 34.2)` — arithmetic correct, method invalid for stated shape and n.
- Assessment items 3, 4, and 6 — arithmetic correct.

## Routing

Coordinator should create separate revision tasks for Lesson Designer (Q1, Q2, Q4) and Assessment Builder (Q3), then return the revised files for round 2.
