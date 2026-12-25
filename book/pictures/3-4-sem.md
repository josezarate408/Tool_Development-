## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** reliability describes a group; the **standard error of measurement** tells you how much one person's score might wobble, so every individual score should come with a band.
:::

:::: {.qpage}
::: {.qstep}
Step on a bathroom scale five times and you'll see a few different numbers. The SEM is the typical size of that wobble. A score is really a **band**: "somewhere around here," not one exact point.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=2.6}
x <- seq(60, 88, .1)
ggplot(data.frame(x, y = dnorm(x, 74, 4.74)), aes(x, y)) + geom_area(data = function(d) subset(d, x >= 74 - 9.3 & x <= 74 + 9.3), fill = "#cfe6f3") + geom_line(colour = blue, linewidth = 1.2) +
  geom_vline(xintercept = 70, linetype = 2, colour = orange, linewidth = 1) + geom_vline(xintercept = 74, colour = ink) +
  lab(70, .092, "cutoff 70", orange, 3.9, hjust = 1.1) + lab(74, .092, "score 74", ink, 3.9, hjust = -.1) + lab(74, .02, "95% band: 64.7 to 83.3", blue, 4) + labs(x = NULL, y = NULL) +
  theme(axis.text.y = element_blank(), panel.grid = element_blank())
```
:::

::: {.qformula}
$$\text{SEM} = \sigma_X\sqrt{1 - \rho_{XX'}} \qquad \text{95\% band} = X \pm 1.96 \times \text{SEM}$$

| Symbol | Means | Example |
|---|---|---|
| $\sigma_X$ | standard deviation of the test | 15 |
| $\rho_{XX'}$ | reliability | .90 |
| SEM | typical size of measurement error | 15 × √.10 = 4.74 |
| band | the range likely to hold the true score | 74 ± 9.3 |
:::

::: {.qstep}
**Change scores** are wobbly squared. Each test has its own error, and subtracting two wobbly numbers adds their wobbles together, like measuring a child's growth with two stretchy tape measures. A change must be big to be believable.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=2.6}
r12 <- seq(0, .8, .01); dr <- data.frame(r12, rd = (.85 - r12) / (1 - r12))
ggplot(dr, aes(r12, rd)) + geom_line(colour = red, linewidth = 1.3) + geom_hline(yintercept = .85, linetype = 2, colour = green) + lab(.05, .89, "each test: .85", green, 3.9, hjust = 0) +
  labs(x = "Correlation between pre and post", y = "Reliability of the change") + coord_cartesian(ylim = c(0, 1))
```
:::
::::

<details class="check"><summary>SD 10, reliability .91. What is the SEM?</summary><div>10 × √(1 − .91) = 10 × .30 = 3.</div></details>
