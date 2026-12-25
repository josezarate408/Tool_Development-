## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** a fair test measures the same thing in the same way for every group. Different group averages aren't bias; bias is when people with the *same* level of the construct get different scores because of who they are.
:::

:::: {.qpage}
::: {.qstep}
Picture two runners with exactly the same speed racing on two tracks, one with a hurdle the other doesn't have. Same ability, different times. **DIF** is that hurdle: at the same literacy level, Spanish-dominant students had lower odds of agreeing with help3, because the online portal it asks about is English-only.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3}
th <- seq(-3, 3, .05); d <- data.frame(th = rep(th, 2), g = rep(c("English-dominant", "Spanish-dominant"), each = length(th)))
d$p <- ifelse(d$g == "English-dominant", plogis(1.5 * (d$th + .3)), plogis(1.5 * (d$th - .7)))
ggplot(d, aes(th, p, colour = g)) + geom_line(linewidth = 1.4) + scale_colour_manual(values = c(blue, orange), name = NULL) + geom_vline(xintercept = 0, linetype = 2, colour = grey) +
  lab(0.1, .08, "same literacy level", "#646464", 3.8, hjust = 0) + labs(x = "Literacy (θ)", y = "P(agree)") + annotate("segment", x = 0, xend = 0, y = plogis(1.5 * -.7), yend = plogis(1.5 * .3), colour = red, linewidth = 1.5, arrow = arrow(ends = "both", length = unit(.08, "in")))
```
:::

::: {.qstep}
**Measurement invariance** is a ladder. Each rung adds an equality constraint and unlocks a new kind of comparison. Raíces climbed the first two rungs; at the third (equal intercepts, needed to compare means), help3 slipped. Freeing that one item put the ladder back on solid ground.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=3.1}
lv <- data.frame(y = 1:4, n = c("Configural: same shape", "Metric: same loadings", "Scalar: same intercepts", "Partial scalar (help3 freed)"), ok = c("✓", "✓", "✗", "✓"), c = c(green, green, red, green))
ggplot(lv) + annotate("segment", x = c(.6, 1.4), xend = c(.6, 1.4), y = .4, yend = 4.6, linewidth = 2.2, colour = "#7a5c3e") + geom_segment(aes(x = .6, xend = 1.4, y = y, yend = y), linewidth = 2.2, colour = "#7a5c3e") +
  geom_text(aes(1, y + .25, label = ok, colour = c), size = 7, family = "sans") + scale_colour_identity() + geom_text(aes(1.7, y, label = n), hjust = 0, family = "Comic Relief", size = 4.4) + coord_cartesian(xlim = c(.4, 5.8), ylim = c(.4, 4.6)) + void
```
:::
::::

<details class="check"><summary>Girls score higher than boys on average on a stigma-resistance scale. Is the scale biased?</summary><div>Not necessarily. Group differences can be real. Bias means boys and girls with the same true level get different scores; that's what DIF and invariance tests check.</div></details>
