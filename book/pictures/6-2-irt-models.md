## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** an item characteristic curve shows how the chance of a correct answer rises with θ. Its location is the difficulty (b), its steepness the discrimination (a), and its floor the guessing level (c).
:::

:::: {.qpage}
::: {.qstep}
The anatomy of an item curve. Think of a light dimmer: **b** is where the light is half on, **a** is how fast it brightens as you turn the knob, and **c** is a night-light that never goes fully dark (lucky guessing on multiple choice).

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3.2}
th <- seq(-4, 4, .02); a <- 1.5; b <- .5; cc <- .2; p <- cc + (1 - cc) * plogis(a * (th - b)); pb <- cc + (1 - cc) / 2
ggplot() + geom_hline(yintercept = cc, linetype = 2, colour = green) + geom_line(aes(th, p), colour = blue, linewidth = 1.5) +
  annotate("segment", x = b, xend = b, y = 0, yend = pb, linetype = 2, colour = orange) + annotate("point", x = b, y = pb, size = 4, colour = orange) +
  annotate("segment", x = b - .7, xend = b + .7, y = pb - .7 * a * .8 / 4, yend = pb + .7 * a * .8 / 4, colour = purple, linewidth = 1.4) +
  lab(b + .15, .05, "b: where it's halfway up", orange, 3.8, hjust = 0) + lab(-1.1, pb + .22, "a: steepness", purple, 3.9) + lab(-3, cc + .06, "c: the guessing floor", green, 3.8, hjust = 0) +
  labs(x = "θ (knowledge)", y = "P(correct)") + coord_cartesian(ylim = c(0, 1))
```
:::

::: {.qformula}
$$P(\theta) = c + \frac{1 - c}{1 + e^{-a(\theta - b)}}$$

| Symbol | Means | In the picture |
|---|---|---|
| $\theta$ | the student's level on the trait | horizontal axis |
| $b$ | difficulty: location of the curve | 0.5 |
| $a$ | discrimination: steepness at b | 1.5 |
| $c$ | pseudo-guessing: the floor | .20 |
:::

::: {.qstep}
Each item is most useful near its own b, like a flashlight that lights up one stretch of path brightly. The **information** curve shows where. Steeper items (bigger a) shine brighter; guessing dims them.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=2.8}
th <- seq(-4, 4, .02); inf <- function(a, b) a^2 * plogis(a * (th - b)) * (1 - plogis(a * (th - b)))
d <- data.frame(th = rep(th, 3), i = c(inf(1.84, -.59), inf(1.53, .10), inf(.33, -1.46)), it = rep(c("q03 (a = 1.84)", "q05 (a = 1.53)", "q06 (a = 0.33)"), each = length(th)))
ggplot(d, aes(th, i, colour = it)) + geom_line(linewidth = 1.3) + scale_colour_manual(values = c(blue, orange, grey), name = NULL) + labs(x = "θ", y = "Info") + guides(colour = guide_legend(nrow = 2))
```
:::
::::

<details class="check"><summary>A 3PL item has c = .25 and b = 1. What's P(correct) for a student at θ = 1?</summary><div>.25 + (1 − .25) ÷ 2 = .625.</div></details>
