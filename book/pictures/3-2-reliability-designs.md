## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** "reliability" always means *consistency across something*: across days (test–retest), across forms (alternate forms), or across items (split-half, internal consistency). Each design counts a different thing as error.
:::

:::: {.qpage}
::: {.qstep}
Four ways to check whether a bathroom scale is trustworthy: weigh yourself on two days, on two different scales, on each half of the scale's platform, or on every corner. Tests have the same four designs:

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3.1}
d4 <- data.frame(x = c(1, 2, 1, 2), y = c(2, 2, 1, 1), n = c("Test–retest", "Alternate forms", "Split-half", "Internal consistency"),
                 e = c("same test, two days\nerror = change over time", "form A vs form B\nerror = which items", "odd vs even items\nerror = item halves", "every item vs every item\nerror = item differences"), c = c(blue, green, orange, purple))
ggplot(d4) + geom_tile(aes(x, y, fill = c), width = .94, height = .88, alpha = .15, colour = NA) + geom_tile(aes(x, y, colour = c), width = .94, height = .88, fill = NA, linewidth = 1.3) + scale_fill_identity() + scale_colour_identity() +
  geom_text(aes(x, y + .2, label = n), family = "Comic Relief", fontface = "bold", size = 4.6) + geom_text(aes(x, y - .14, label = e), family = "Comic Relief", size = 3.5, colour = "#646464", lineheight = .9) + void
```
:::

::: {.qstep}
Longer tests are more reliable, the way averaging more judges gives a fairer score. The **Spearman–Brown** formula predicts how much. Raíces's two halves correlate .73; stepped up to the full length, that's about .84.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=2.9}
k <- seq(.5, 4, .05); sb <- data.frame(k, r = k * .73 / (1 + (k - 1) * .73))
ggplot(sb, aes(k, r)) + geom_line(colour = purple, linewidth = 1.3) + geom_point(data = data.frame(k = c(1, 2), r = c(.73, 2 * .73 / 1.73)), size = 4, colour = c(blue, orange)) +
  lab(1.25, .705, "one half: .73", blue, 3.9, hjust = 0) + lab(2.15, .82, "full test: .84", orange, 3.9, hjust = 0) + labs(x = "Times as long as one half", y = "Predicted reliability") + coord_cartesian(ylim = c(.55, 1))
```
:::

::: {.qformula}
$$\rho^* = \frac{k\,\rho}{1 + (k - 1)\rho}$$

| Symbol | Means | Raíces |
|---|---|---|
| $\rho$ | reliability of the shorter test | .73 (one half) |
| $k$ | how many times longer the new test is | 2 |
| $\rho^*$ | predicted reliability of the longer test | 2 × .73 ÷ 1.73 = .84 |
:::
::::

<details class="check"><summary>A 10-item quiz has reliability .60. What does Spearman–Brown predict for 20 items?</summary><div>2 × .60 ÷ (1 + .60) = 1.20 ÷ 1.60 = .75.</div></details>
