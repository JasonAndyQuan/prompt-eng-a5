# One-shot confidence-interval study kit (baseline)

This file is preserved as the single-prompt baseline. It received no specialist handoff or QA revision.

## 60-minute plan

- 0–5: Why sample means vary
- 5–15: Standard error and margin of error
- 15–25: Conditions for a t interval
- 25–37: Worked Example 1
- 37–47: Worked Example 2
- 47–57: Six-question check and review

The population mean μ is fixed. Different random samples give different sample means x̄. We estimate the typical movement with `SE = s/√n`, then build `x̄ ± t*SE`. Check that the sample is random, independent, and not extremely non-normal.

## Worked Example 1

A random sample of 25 students has mean sleep time 7 hours and `s = 2.5 hours`. Use `t* = 2`.

`SE = 2.5/5 = 0.5`; `ME = 2(0.5) = 1`; interval `(6, 8)` hours. We are 95% confident the population mean sleep time is between 6 and 8 hours.

## Worked Example 2

A random sample of 16 customer wait times is right-skewed. It has a mean of 30 minutes and `s = 8 minutes`. Use `t* = 2.1`.

`SE = 8/4 = 2`; `ME = 2.1(2) = 4.2`; interval `(25.8, 34.2)` minutes. We are 95% confident the population mean wait time is between 25.8 and 34.2 minutes.

## Mastery check

1. What varies over samples: μ or x̄?
2. Name three conditions to check.
3. With `s = 12` and `n = 36`, find SE.
4. If `t* = 2`, find ME from Question 3.
5. Build the interval when `x̄ = 50` using Question 4.
6. What does 95% confidence mean?

## Answers

1. x̄ varies; μ is fixed.
2. Random sample, independence, and a roughly normal sampling situation.
3. `12/6 = 2`.
4. `2(2) = 4`.
5. `(46, 54)`.
6. If we repeated the method many times, about 95% of the intervals would contain μ. It does not mean there is a 95% chance that the fixed μ is in this already calculated interval.

## Remember

A confidence interval estimates the population mean, not individual observations. Larger samples usually give smaller standard errors and narrower intervals.
