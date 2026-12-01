# 60-minute lesson: Confidence intervals for a mean (final)

## Learning goals

By the end, you can explain what changes across samples, check whether a t interval is reasonable, calculate `x̄ ± t*(s/√n)`, and interpret the interval in context.

## Agenda — exactly 60 minutes

| Minutes | Duration | Activity |
| ---: | ---: | --- |
| 0–5 | 5 | Hook: why two random samples disagree |
| 5–13 | 8 | Build the sampling-distribution idea |
| 13–23 | 10 | Formula and RIN conditions |
| 23–35 | 12 | Worked Example 1 |
| 35–45 | 10 | Interpretation sort and explain-a-partner check |
| 45–53 | 8 | Worked Example 2 |
| 53–60 | 7 | Six-question mastery check |

Total: `5 + 8 + 10 + 12 + 10 + 8 + 7 = 60 minutes`.

## 1. From one sample to many possible samples

The population mean μ is one fixed number. A random sample gives us x̄, an estimate. If we repeated the sampling process, x̄ would move. The **standard error**, `s/√n`, estimates the typical size of that movement.

A confidence interval puts a margin around x̄:

`estimate ± margin of error = x̄ ± t*(s/√n)`

We use t* because the population standard deviation σ is unknown. The critical value t* is supplied here.

### Quick retrieval check

What changes from sample to sample: μ or x̄? **x̄ changes; μ stays fixed.**

## 2. Check RIN before calculating

- **Random:** Was a random sample or randomized process used?
- **Independent:** If sampling without replacement, is the population at least 10n?
- **Nearly normal:** With a small sample, are the data roughly symmetric with no strong outliers? Larger samples tolerate more skew.

## Worked Example 1 — average study time

A university randomly samples 25 students from more than 2,500 students. Their mean weekly study time is `x̄ = 7.0 hours`, with `s = 2.5 hours`. A dotplot is roughly symmetric with no outliers. Use `t* = 2.0`.

1. **Conditions:** Random is stated. The population is more than 10(25) = 250. The sample shape is acceptable.
2. **Standard error:** `SE = 2.5/√25 = 2.5/5 = 0.5 hour`.
3. **Margin of error:** `ME = 2.0(0.5) = 1.0 hour`.
4. **Interval:** `7.0 ± 1.0 = (6.0, 8.0) hours`.
5. **Interpretation:** We are 95% confident that the true mean weekly study time for all students at this university is between 6.0 and 8.0 hours.

“95% confident” describes the method: across many random samples, about 95% of intervals made this way would capture μ. It does not mean 95% of individual students study 6–8 hours.

## 3. Interpretation sort

Sort each claim, then explain your choice to a partner.

- “About 95% of intervals from repeated random samples would capture μ.” **Valid.**
- “There is a 95% probability that the fixed μ is in these computed endpoints.” **Invalid.** After collection, μ and the endpoints are fixed; this interval either captured μ or did not.
- “95% of individual data values lie in the interval.” **Invalid.** The interval estimates a mean, not individual spread.

## Worked Example 2 — package preparation time

A coordinator randomly samples 16 package-preparation times from more than 1,000 orders. A dotplot is roughly symmetric with no outliers. The sample mean is `x̄ = 30 minutes` and `s = 8 minutes`. Use `t* = 2.1`.

1. **Conditions:** Random is stated; 1,000 is at least 10(16) = 160; the small sample is roughly symmetric with no outliers.
2. **Standard error:** `SE = 8/√16 = 8/4 = 2 minutes`.
3. **Margin of error:** `ME = 2.1(2) = 4.2 minutes`.
4. **Interval:** `30 ± 4.2 = (25.8, 34.2) minutes`.
5. **Interpretation:** We are 95% confident that the true mean package-preparation time for all orders is between 25.8 and 34.2 minutes.

## Exit reminder

The interval estimates a population **mean**. The method, not this one fixed interval, has a 95% long-run capture rate.
