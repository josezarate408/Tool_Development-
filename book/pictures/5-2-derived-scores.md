## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** z, T, standard scores, stanines and percentiles are different rulers laid along the same bell curve. Convert any of them through z.
:::

:::: {.qpage}
::: {.qstep}
Think of temperatures: 20°C and 68°F are the same afternoon on two scales. Derived scores are the same idea. Every ruler below marks the same positions on the bell curve; only the numbers printed on it differ.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=4.4}
z <- seq(-3.2, 3.2, .02); ticks <- -3:3
sc <- data.frame(s = c("z score", "T score", "Standard score", "Percentile"), y = c(-.06, -.13, -.20, -.27))
lbl <- rbind(data.frame(s = "z score", z = ticks, t = as.character(ticks)), data.frame(s = "T score", z = ticks, t = as.character(50 + 10 * ticks)),
             data.frame(s = "Standard score", z = ticks, t = as.character(100 + 15 * ticks)), data.frame(s = "Percentile", z = ticks, t = c("0.1", "2", "16", "50", "84", "98", "99.9")))
lbl$y <- sc$y[match(lbl$s, sc$s)]
ggplot() + geom_area(aes(z, dnorm(z)), fill = "#e9f3f9", colour = blue, linewidth = 1) + geom_segment(aes(x = ticks, xend = ticks, y = 0, yend = dnorm(ticks)), colour = "white", linewidth = 1) +
  annotate("text", x = c(-.5, .5, -1.5, 1.5), y = c(.12, .12, .035, .035), label = c("34%", "34%", "14%", "14%"), family = "Comic Relief", size = 4, colour = blue) +
  geom_text(data = sc, aes(-5.3, y, label = s), hjust = 0, family = "Comic Relief", size = 3.6, fontface = "bold") + geom_text(data = lbl, aes(z, y, label = t), family = "Comic Relief", size = 3.6) +
  coord_cartesian(xlim = c(-5.3, 3.4), ylim = c(-.3, .42)) + void
```
:::

::: {.qformula}
$$z = \frac{X - M}{SD} \qquad T = 50 + 10z \qquad SS = 100 + 15z$$

| Symbol | Means | Raíces (score 38) |
|---|---|---|
| $X$ | raw score | 38 |
| $M$, $SD$ | norm group's mean and SD | 47 and 8.81 |
| $z$ | distance from the mean in SDs | (38 − 47) ÷ 8.81 = −1.02 |
| $T$, $SS$ | the same z on other rulers | T = 40; SS = 85 |
:::

::: {.qstep}
Percentiles are a stretchy ruler. In the middle of the curve, a small step in raw score jumps many percentile points (crowded seats in the middle of a stadium); in the tails, the same step barely moves the percentile. So don't average or subtract percentiles.
:::
::::

<details class="check"><summary>A T score of 65 equals what standard score (mean 100, SD 15)?</summary><div>z = 1.5, so 100 + 15 × 1.5 = 122.5.</div></details>
