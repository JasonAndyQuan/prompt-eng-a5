# Six-question mastery check (final)

## Coverage blueprint

| Item | Objective | Type |
| --- | --- | --- |
| 1 | Sampling variability | conceptual |
| 2 | Conditions | conceptual |
| 3 | Standard error and margin | computational |
| 4 | Construct an interval | computational |
| 5 | Interpret confidence | conceptual |
| 6 | Effect of sample size | conceptual/computational |

## Questions

1. In repeated random samples from the same population, which changes: μ, x̄, or both?
2. A random sample has `n = 12` and a strongly skewed distribution with two extreme outliers. Is a one-sample t interval reasonable? Explain.
3. For `n = 36`, `s = 12`, and `t* = 2`, find the standard error and margin of error.
4. A random sample gives `x̄ = 50`, `s = 12`, and `n = 36`. Use `t* = 2` to construct the interval.
5. A researcher reports a 95% confidence interval of (46, 54). What does 95% confidence mean?
6. If n grows from 25 to 100 while s and the confidence level stay about the same, how does the standard error change?

## Answers and explanations

1. **x̄ changes; μ is fixed.** The sample mean depends on which observations happen to enter the sample.
2. **No.** With only 12 observations, strong skew and extreme outliers make the t method unreliable. Collect more data or use a suitable alternative.
3. `SE = 12/√36 = 12/6 = 2`; `ME = 2(2) = 4`.
4. From Question 3, `ME = 4`, so the interval is `50 ± 4 = (46, 54)`.
5. **In repeated random sampling, about 95% of intervals built with this method would capture μ.** After this sample is collected, μ is fixed and the endpoints 46 and 54 are fixed. This interval either contains μ or it does not; we do not assign it a 95% post-data probability.
6. `√25 = 5` and `√100 = 10`, so the denominator doubles. The standard error is cut in half, making the interval narrower.
