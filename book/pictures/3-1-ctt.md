## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** every observed score is a true score plus some error. Reliability is the share of the differences between people that comes from true scores rather than error.
:::

:::: {.qpage}
::: {.qstep}
Picture an archer shooting at a target. The bullseye is the student's **true score**; each arrow is one testing. Arrows scatter around the bullseye because of **random error**: a bad night's sleep, a lucky guess, a confusing word. A steadier archer (a more reliable test) clusters the arrows tighter.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3.2}
set.seed(7); rings <- data.frame(r = c(3, 2, 1))
tg <- function(cx, sd, n) data.frame(x = cx + rnorm(n, 0, sd), y = rnorm(n, 0, sd))
a1 <- tg(0, .45, 10); a2 <- tg(7, 1.2, 10)
circ <- function(cx, r) { t <- seq(0, 2*pi, length.out = 100); data.frame(x = cx + r*cos(t), y = r*sin(t), g = paste(cx, r)) }
cc <- do.call(rbind, lapply(c(0, 7), function(cx) do.call(rbind, lapply(3:1, function(r) circ(cx, r)))))
ggplot() + geom_polygon(data = cc, aes(x, y, group = factor(g, levels = unique(g)), fill = sub(".* ", "", g)), colour = ink, linewidth = .6, show.legend = FALSE) +
  scale_fill_manual(values = c("1" = "#f2a65a", "2" = "#f2d98d", "3" = "#fdf1e3")) +
  geom_point(data = a1, aes(x, y), size = 3.2, colour = blue) + geom_point(data = a2, aes(x, y), size = 3.2, colour = blue) +
  lab(0, -3.7, "reliable test", green, 4.6) + lab(7, -3.7, "unreliable test", red, 4.6) + coord_equal(xlim = c(-3.4, 10.4), ylim = c(-4.1, 3.2)) + void
```
:::

::: {.qformula}
$$X = T + E \qquad \rho_{XX'} = \frac{\sigma^2_T}{\sigma^2_X}$$

| Symbol | Means | Raíces |
|---|---|---|
| $X$ | observed score: what you actually record | a student's total, e.g., 47 |
| $T$ | true score: the average over endless imaginary retestings | unknown |
| $E$ | random error: $X - T$, averages to zero | unknown |
| $\rho_{XX'}$ | reliability: true-score variance ÷ observed variance | about .81 |
:::

::: {.qstep}
**Regression to the mean**: a student who scores very high once probably had some good luck in the mix, so their next score tends to drift back toward average. It's why the rookie of the year often has a quieter second season.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=2.8}
rt <- data.frame(x1 = c(30, 38, 56, 64), x2 = c(33.4, 39.7, 54.3, 60.6))
ggplot(rt) + geom_vline(xintercept = 47, linetype = 2, colour = grey) + annotate("segment", x = rt$x1, xend = rt$x2, y = c(4, 3, 2, 1), yend = c(4, 3, 2, 1), colour = orange, linewidth = 1.2, arrow = arrow(length = unit(.1, "in"), type = "closed")) +
  geom_point(aes(x1, c(4, 3, 2, 1)), size = 4, colour = blue) + lab(47, 4.75, "mean 47", "#646464", 4) + scale_x_continuous(limits = c(26, 68)) + labs(x = "First score (dot) → expected retest (arrow)", y = NULL) +
  theme(axis.text.y = element_blank(), panel.grid.major.y = element_blank()) + coord_cartesian(ylim = c(.5, 5))
```
:::
::::

<details class="check"><summary>A test's reliability is .75. What share of the variance in observed scores is error?</summary><div>1 − .75 = .25, or 25%.</div></details>
