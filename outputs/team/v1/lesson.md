# 60-minute lesson: Confidence intervals for a mean (v1)

## Learning goals

By the end, you can explain what changes across samples, check whether a t interval is reasonable, calculate `x̄ ± t*(s/√n)`, and interpret the interval in context.

## Agenda

| Minutes | Activity |
| ---: | --- |
| 0–5 | Hook: why two random samples disagree |
| 5–13 | Build the sampling-distribution idea |
| 13–23 | Formula and RIN conditions |
| 23–35 | Worked Example 1 |
| 35–43 | Interpretation sort |
| 43–51 | Worked Example 2 |
| 51–58 | Six-question mastery check |

## 1. From one sample to many possible samples

The population mean μ is one fixed number. A random sample gives us x̄, an estimate. If we repeated the sampling process, x̄ would move. The **standard error**, `s/√n`, estimates the typical size of that movement.

A confidence interval puts a margin around x̄:

`estimate ± margin of error = x̄ ± t*(s/√n)`

We use t* because σ is unknown. The critical value t* is supplied in this lesson.

### Quick retrieval check

What changes from sample to sample: μ or x̄? **x̄ changes; μ stays fixed.**

## 2. Check RIN before calculating

- **Random:** Was a random sample or randomized process used?
- **Independent:** If sampling without replacement, is the population at least 10n?
- **Nearly normal:** With a small sample, are the data roughly symmetric with no strong outliers? Larger samples tolerate more skew.

## Worked Example 1 — average study time

A university randomly samples 25 students from more than 2,500 students. Their mean weekly study time is 70 hours? No—that unit would be unreasonable. A data check corrects the mean to **7.0 hours**, with `s = 2.5 hours`. Use `t* = 2.0`.

1. **Conditions:** random sample; 2,500 is at least 10(25); the sample has no strong skew or outliers.
2. **Standard error:** `SE = 2.5/√25 = 2.5/5 = 0.5 hour`.
3. **Margin of error:** `ME = 2.0(0.5) = 1.0 hour`.
4. **Interval:** `7.0 ± 1.0 = (6.0, 8.0) hours`.
5. **Interpretation:** We are 95% confident that the true mean weekly study time for all students at this university is between 6.0 and 8.0 hours.

“95% confident” describes the method: in many repetitions, about 95% of intervals made this way would capture μ. It does not mean 95% of students study 6–8 hours.

## 3. Interpretation sort

Sort each claim as valid or invalid.

- “About 95% of intervals from repeated random samples would capture μ.” **Valid.**
- “There is a 95% probability that fixed μ is in these computed endpoints.” **Invalid.**
- “95% of individual data values lie in the interval.” **Invalid.**

## Worked Example 2 — clinic waiting time

A clinic records a random sample of 16 waiting times. The data are strongly right-skewed, with several very long waits. The sample mean is 30 minutes and `s = 8 minutes`. The clinic has thousands of visits. Use `t* = 2.1`.

1. **Conditions:** random and independent conditions are met. Continue with the t procedure.
2. **Standard error:** `SE = 8/√16 = 8/4 = 2 minutes`.
3. **Margin of error:** `ME = 2.1(2) = 4.2 minutes`.
4. **Interval:** `30 ± 4.2 = (25.8, 34.2) minutes`.
5. **Interpretation:** We are 95% confident that the clinic's true mean waiting time is between 25.8 and 34.2 minutes.

## Exit reminder

The interval estimates a population **mean**. The method, not this one fixed interval, has a 95% long-run capture rate.
