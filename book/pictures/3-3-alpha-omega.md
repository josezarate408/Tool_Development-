## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** alpha estimates reliability from how strongly items correlate and how many there are. Omega does the same job with fewer assumptions, using each item's actual loading.
:::

:::: {.qpage}
::: {.qstep}
Alpha grows two ways: items that agree more, or more items. Like a group photo: either everyone looks at the camera (higher correlations), or you take more photos and keep the best average (more items).

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3.1}
g <- expand.grid(k = c(5, 10, 15, 20), r = c(.1, .2, .3, .4)); g$a <- g$k * g$r / (1 + (g$k - 1) * g$r)
ggplot(g, aes(factor(k), factor(r), fill = a)) + geom_tile(colour = cream, linewidth = 2) + geom_text(aes(label = sub("^0", "", formatC(a, format = "f", digits = 2))), family = "Comic Relief", size = 4.8) +
  scale_fill_gradient(low = "#fdf1e3", high = "#5fb0d6", guide = "none") + labs(x = "Number of items", y = "Average inter-item r")
```
:::

::: {.qstep}
Alpha assumes every item is an equally good measure (equal loadings). Real items are more like players on a team: some contribute more than others. **Omega** lets each item carry its own weight, so it's the better estimate when loadings differ.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=2.7}
ld <- data.frame(it = factor(paste("item", 1:5), levels = paste("item", 1:5)), eq = .6, cg = c(.8, .7, .6, .45, .35))
ggplot(ld) + geom_col(aes(it, cg), fill = blue, width = .6) + geom_hline(yintercept = .6, linetype = 2, colour = orange, linewidth = 1) +
  lab(4.6, .65, "what alpha assumes", orange, 3.9) + labs(x = NULL, y = "Loading") + coord_cartesian(ylim = c(0, .9))
```
:::

::: {.qstep}
A high alpha does **not** prove one dimension. Two different clusters of items can still produce a big alpha if there are enough of them, like a choir split into two songs that's loud enough to sound unified from far away. That's what factor analysis (Chapter 4.3) checks.
:::
::::

<details class="check"><summary>Using the grid, what alpha do 10 items with average r = .30 give?</summary><div>.81.</div></details>
