## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** once items sit on one θ ruler, you can build tests that are precise exactly where decisions happen, give each student their own best items (adaptive testing), and link new forms to old ones.
:::

:::: {.qpage}
::: {.qstep}
A short test is like a small spotlight: aim it at the stage where the action is. For a mastery decision at θ ≈ 0.1, a form built from items near the cut is far more precise there than a form spread evenly from easy to hard.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=2.9}
th <- seq(-3, 3, .02); I <- function(A, B) rowSums(sapply(seq_along(A), function(j) A[j]^2 * plogis(A[j] * (th - B[j])) * (1 - plogis(A[j] * (th - B[j])))))
tg <- I(c(1.9, 1.7, 1.6, 1.53, 1.84, 1.35, 1.49, 1.2), c(.2, .6, -.2, .1, -.59, -.04, -.55, .4)); br <- I(c(1.36, 1.22, .97, 1.1, 1.23, .83, .9, 2.1), c(-3.33, -1.27, -.31, -1.7, .62, 1.27, -2.4, 2))
d <- data.frame(th = rep(th, 2), i = c(tg, br), f = rep(c("Targeted 8-item form", "Spread-out 8-item form"), each = length(th)))
ggplot(d, aes(th, i, colour = f)) + geom_vline(xintercept = .1, linetype = 2, colour = orange) + geom_line(linewidth = 1.4) + scale_colour_manual(values = c(grey, blue), name = NULL) +
  lab(.15, 4.9, "mastery cut", orange, 3.8, hjust = 0) + labs(x = "θ", y = "Information") + guides(colour = guide_legend(nrow = 2))
```
:::

::: {.qstep}
**Adaptive testing** plays "20 questions." Each answer updates the guess about θ, and the next item is the one most informative at the new guess. The estimate zeroes in, and the uncertainty band narrows, after only a few items.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=2.9}
ca <- data.frame(k = 1:8, th = c(0, .8, .35, .6, .48, .56, .52, .54), se = c(1, .7, .55, .45, .39, .35, .32, .3), r = c("right", "wrong", "right", "wrong", "right", "wrong", "right", ""))
ggplot(ca, aes(k, th)) + geom_hline(yintercept = .55, linetype = 2, colour = green) + geom_errorbar(aes(ymin = th - se, ymax = th + se), width = .2, colour = grey) + geom_line(colour = blue) + geom_point(size = 3.6, colour = blue) +
  lab(7.9, .55 + .15, "true θ", green, 3.8) + scale_x_continuous(breaks = 1:8) + labs(x = "Item number", y = "Current θ estimate")
```
:::

::: {.qstep}
**Linking** two forms is like converting two thermometers. Anchor items that appear on both forms are the shared reference points (freezing and boiling water), and they let you translate one scale into the other.

```{r pic3, echo=FALSE, fig.width=5.2, fig.height=2.4}
ggplot() + annotate("segment", x = 0, xend = 10, y = c(1, 0), yend = c(1, 0), linewidth = 3, colour = c(blue, orange)) + lab(-.3, 1, "Form A", blue, 4, hjust = 1) + lab(-.3, 0, "Form B", orange, 4, hjust = 1) +
  annotate("segment", x = c(3, 7), xend = c(3.8, 7.8), y = 1, yend = 0, linewidth = 1.2, linetype = 2, colour = ink, arrow = arrow(length = unit(.08, "in"))) + annotate("point", x = c(3, 7, 3.8, 7.8), y = c(1, 1, 0, 0), size = 4.5, colour = green) +
  lab(5.4, .5, "anchor items", green, 4) + coord_cartesian(xlim = c(-1.6, 10.4), ylim = c(-.4, 1.4)) + void
```
:::

::: {.qformula}
$$SE(\theta) = \frac{1}{\sqrt{I(\theta)}}$$

| Symbol | Means | At the cut |
|---|---|---|
| $I(\theta)$ | test information at θ (sum of item information) | 4.5 (targeted form) |
| $SE(\theta)$ | standard error of the θ estimate there | 1 ÷ √4.5 = 0.47 |
:::
::::

<details class="check"><summary>Test information at θ = 1 is 16. What is the standard error there?</summary><div>1 ÷ √16 = 0.25.</div></details>
