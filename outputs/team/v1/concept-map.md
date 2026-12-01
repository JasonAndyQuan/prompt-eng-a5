# Confidence Intervals for a Mean — concept map (v1)

## Learner destination

Given a sample mean, sample standard deviation, sample size, and supplied critical value, the learner can check conditions, construct a one-sample t interval, and interpret it without treating the fixed population mean as random.

## Prerequisite bridge

The learner already knows a mean and standard deviation. Connect that knowledge to sampling distributions:

1. A **population** has one fixed mean, μ, which we usually do not know.
2. Different random samples produce different sample means, x̄.
3. The sampling distribution describes how those x̄ values vary over repeated samples.
4. The standard error estimates the typical sample-to-sample movement of x̄.

## Teaching sequence

`sample variability → standard error → margin of error → interval → interpretation`

- Standard error: `SE = s / √n`
- Margin of error: `ME = t* × SE`
- Confidence interval: `x̄ ± ME`

Use a one-sample **t interval** because the population standard deviation σ is unknown and is estimated by s. If σ were known, a z interval could be used. Supply rounded t* values so arithmetic can be completed without a calculator.

## Conditions checklist: RIN

- **R — Random:** data come from a random sample or randomized process.
- **I — Independent:** when sampling without replacement, the population is at least 10 times the sample size.
- **N — Nearly normal:** the population is roughly normal for a small sample; for a large sample, mild skew is less concerning. Strong skew or outliers are a warning, especially when n is small.

## Misconceptions to correct

| Tempting claim | Correction |
| --- | --- |
| “There is a 95% chance μ is in this interval.” | After the data are collected, μ and the interval endpoints are fixed. The 95% describes the long-run success rate of the method. |
| “95% of individual observations fall inside the interval.” | The interval estimates the population mean, not the spread of individual values. |
| “A larger sample makes the interval wider.” | A larger n reduces `s/√n`, so the interval usually becomes narrower. |
| “95% confidence means the sample is 95% correct.” | Confidence describes the procedure, not the truth of every claim from the sample. |

## Friendly arithmetic conventions

- Use square sample sizes such as 16, 25, or 36.
- Supply a rounded critical value such as `t* = 2.0` or `2.1`.
- Keep s divisible by √n.
- Always attach units and a population context to the final interpretation.

## Alignment targets

The lesson must contain exactly two worked examples and total 60 minutes. The mastery check must contain exactly six questions spanning conditions, margin of error, construction, and interpretation.
