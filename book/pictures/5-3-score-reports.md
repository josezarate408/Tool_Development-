## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** read every score as a band, test whether a difference between two scores is bigger than error, and then ask whether a difference that big is even unusual.
:::

:::: {.qpage}
::: {.qstep}
Weather forecasts say "high of 70°, give or take." Score reports should too. Here's Mateo's profile with 95% bands. Bands that overlap a lot (Recognition, Help, Stigma) aren't clearly different; Culture's band sits apart.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3}
mt <- data.frame(f = factor(c("Recognition", "Help", "Stigma resistance", "Culture & family"), levels = rev(c("Recognition", "Help", "Stigma resistance", "Culture & family"))), t = c(55, 50, 60, 36))
ggplot(mt, aes(t, f)) + annotate("rect", xmin = 40, xmax = 60, ymin = -Inf, ymax = Inf, fill = "#eef5ea") + geom_errorbarh(aes(xmin = t - 10.2, xmax = t + 10.2), height = .25, colour = blue, linewidth = 1.2) +
  geom_point(size = 4.5, colour = orange) + geom_text(aes(label = t), vjust = -1, family = "Comic Relief", size = 4.2) + labs(x = "T score (green band = average range)", y = NULL) + scale_x_continuous(limits = c(20, 75))
```
:::

::: {.qstep}
Two different questions, two gates. Gate 1: is the gap bigger than measurement error (**reliable**)? Gate 2: is a gap that big **rare** in the norm group? Mateo's 24-point gap passes the first gate but not the second: 63% of students have a gap of 15 or more somewhere in their profile.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=2.4}
ggplot() + box(1.2, 1, 2, .9, fill = "#e5f6ea", colour = green) + lab(1.2, 1.12, "Reliable?", ink, 4.2) + lab(1.2, .82, "24 > 14.3  ✓", green, 3.8) +
  sarr(2.3, 1, 3, 1) + box(4.1, 1, 2, .9, fill = "#fdf1e3", colour = orange) + lab(4.1, 1.12, "Rare?", ink, 4.2) + lab(4.1, .82, "63% have one  ✗", orange, 3.8) +
  sarr(5.2, 1, 5.9, 1) + lab(6.7, 1, "a lead to\nexplore, not\na finding", ink, 3.8) + coord_cartesian(xlim = c(0, 7.6), ylim = c(.4, 1.6)) + void
```
:::

::: {.qformula}
$$SE_{\text{diff}} = SD\sqrt{2 - \rho_{xx} - \rho_{yy}}$$

| Symbol | Means | Stigma vs Culture |
|---|---|---|
| $SD$ | SD of the score scale | 10 (T scores) |
| $\rho_{xx}, \rho_{yy}$ | reliabilities of the two scores | .72 and .74 |
| $SE_{\text{diff}}$ | typical error in a difference | 10 × √.54 = 7.3; ×1.96 = 14.3 |
:::
::::

<details class="check"><summary>Two subtests each have reliability .90 (T scores). How big must a difference be to be reliable at 95%?</summary><div>SE<sub>diff</sub> = 10 × √(2 − .9 − .9) = 10 × .447 = 4.47; × 1.96 ≈ 8.8 points.</div></details>
