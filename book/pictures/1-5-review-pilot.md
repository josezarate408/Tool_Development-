## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** before trusting any statistics, let three groups test-drive the items: experts (is it relevant?), students (do they understand it the way you meant?), and a pilot sample (how do the items behave?).
:::

:::: {.qpage}
::: {.qstep}
Expert review is like a panel of chefs tasting each dish. **Lawshe's CVR** turns their votes into a number from −1 (nobody thinks it's essential) to +1 (everybody does). Zero means the panel split in half.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=2.5}
cv <- data.frame(ne = 0:8); cv$cvr <- (cv$ne - 4) / 4
ggplot(cv, aes(ne, cvr)) + geom_hline(yintercept = 0, colour = grey) + geom_line(colour = purple, linewidth = 1.2) + geom_point(size = 4, colour = purple) +
  scale_x_continuous(breaks = 0:8) + labs(x = "Experts (of 8) rating the item \"essential\"", y = "CVR") + lab(2, .6, "half the panel = 0", "#646464", 3.9)
```
:::

::: {.qformula}
$$\text{CVR} = \frac{n_e - N/2}{N/2}$$

| Symbol | Means | Example |
|---|---|---|
| $n_e$ | experts who rated the item essential | 7 |
| $N$ | experts on the panel | 8 |
| CVR | content validity ratio | (7 − 4) ÷ 4 = .75 |
:::

::: {.qstep}
A **cognitive interview** follows a student's thinking through four steps. A problem at any step changes what the answer means, the way one wrong turn changes where a trip ends.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=2.2}
st <- data.frame(x = 1:4, l = c("Understand\nwords", "Recall\nfacts", "Judge", "Choose\noption"), c = c(blue, green, orange, purple))
ggplot(st) + geom_point(aes(x, 0, colour = c), size = 30) + scale_colour_identity() + geom_text(aes(x, 0, label = l), family = "Comic Relief", size = 3.3, colour = "white", lineheight = .9) +
  annotate("segment", x = 1:3 + .3, xend = 2:4 - .3, y = 0, yend = 0, arrow = arrow(length = unit(.1, "in"), type = "closed"), colour = ink) + coord_cartesian(xlim = c(.5, 4.5), ylim = c(-.6, .6)) + void
```
:::

::: {.qstep}
The pilot is a funnel: many draft items go in, fewer come out. Raíces started with 24 drafts, kept 16 after review and interviews, and kept 15 after the pilot statistics.

```{r pic3, echo=FALSE, fig.width=5.2, fig.height=2.5}
fn <- data.frame(s = factor(c("Drafts", "After review", "After pilot"), levels = c("Drafts", "After review", "After pilot")), n = c(24, 16, 15))
ggplot(fn, aes(s, n)) + geom_col(fill = c(grey, blue, green), width = .6) + geom_text(aes(label = n), vjust = -.3, family = "Comic Relief", size = 5.5) + labs(x = NULL, y = "Items") + coord_cartesian(ylim = c(0, 28))
```
:::
::::

<details class="check"><summary>5 of 10 experts call an item essential. What is its CVR?</summary><div>(5 − 5) ÷ 5 = 0: the panel is split.</div></details>
