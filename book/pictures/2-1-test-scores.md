## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** a total score is a sum of item scores, so everything about the total (its average, its spread, its shape) is built from the items and from how strongly they move together.
:::

:::: {.qpage}
::: {.qstep}
A total score is like a stack of building blocks: each item adds its own block. Two students can reach the same height with different blocks, which is why the total is a summary, not the whole story.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=2.9}
st <- data.frame(s = rep(c("Ana", "Luis"), each = 4), f = factor(rep(c("Recognize", "Get help", "Stigma", "Culture"), 2), levels = c("Culture", "Stigma", "Get help", "Recognize")), v = c(12, 12, 10, 13, 9, 16, 15, 7))
ggplot(st, aes(s, v, fill = f)) + geom_col(width = .5, colour = cream, linewidth = 1.5) + geom_text(aes(label = v), position = position_stack(vjust = .5), family = "Comic Relief", colour = "white", size = 4.6) +
  scale_fill_manual(values = c(purple, green, blue, orange), name = NULL, guide = guide_legend(reverse = TRUE)) + labs(x = NULL, y = "Total score") + lab(1.5, 51, "both total 47", ink, 4.4) + coord_cartesian(ylim = c(0, 53))
```
:::

::: {.qstep}
Why do some totals spread out more than others? Picture a tug-of-war team. If everyone pulls **together** (items correlate), the rope moves a lot. If they pull at random, their efforts cancel. The spread of the total is every item's own spread **plus** all the pulling-together.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=3.3}
g <- expand.grid(i = 1:4, j = 1:4); g$t <- ifelse(g$i == g$j, "variance", "covariance")
ggplot(g, aes(j, -i, fill = t)) + geom_tile(colour = cream, linewidth = 2.5) + scale_fill_manual(values = c(variance = orange, covariance = blue), name = NULL) +
  geom_text(aes(label = ifelse(t == "variance", "var", "cov")), family = "Comic Relief", colour = "white", size = 4.5) + coord_equal() + void + theme(legend.position = "bottom")
```
:::

::: {.qformula}
$$\sigma^2_X = \sum \sigma^2_i + \sum_{i \neq j} \sigma_{ij}$$

| Symbol | Means | In the picture |
|---|---|---|
| $\sigma^2_X$ | variance of the total score | the whole square added up |
| $\sum \sigma^2_i$ | each item's own variance, added | the orange diagonal |
| $\sum_{i\neq j} \sigma_{ij}$ | every covariance between two items | all the blue tiles |
:::
::::

<details class="check"><summary>With 4 items there are 4 orange tiles. How many blue (covariance) tiles?</summary><div>16 − 4 = 12 (each pair appears twice, once above and once below the diagonal).</div></details>
