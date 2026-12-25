## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** for each test question, ask three things: how many got it right (**difficulty**), whether the stronger students got it right more often (**discrimination**), and who picked each wrong answer (**distractor analysis**).
:::

:::: {.qpage}
::: {.qstep}
**Difficulty** (*p*) is just the share who got it right, like the share of drivers who make it through a tricky intersection without a mistake. Higher *p* means an **easier** item (the name is backwards, so say "proportion correct" in your head).

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=2.4}
jar <- data.frame(x = 1:3, p = c(.95, .55, .20), l = c("easy\np = .95", "middle\np = .55", "hard\np = .20"))
ggplot(jar) + geom_rect(aes(xmin = x - .3, xmax = x + .3, ymin = 0, ymax = p), fill = blue) + geom_rect(aes(xmin = x - .3, xmax = x + .3, ymin = 0, ymax = 1), fill = NA, colour = ink, linewidth = 1.2) +
  geom_text(aes(x, -.28, label = l), family = "Comic Relief", size = 4, lineheight = .9) + coord_cartesian(ylim = c(-.5, 1.05)) + void
```
:::

::: {.qstep}
**Discrimination** asks whether an item can tell stronger from weaker students, like a good referee who calls fouls on the right team. Compare the top and bottom groups: the bigger the gap, the better the item sorts students.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=2.8}
dd <- data.frame(item = rep(c("Good item", "Weak item", "Miskeyed?"), each = 2), g = rep(c("Bottom group", "Top group"), 3), p = c(.35, .85, .50, .56, .40, .10))
dd$item <- factor(dd$item, levels = c("Good item", "Weak item", "Miskeyed?"))
ggplot(dd, aes(item, p, fill = g)) + geom_col(position = "dodge", width = .65) + scale_fill_manual(values = c(grey, blue), name = NULL) + labs(x = NULL, y = "Share correct") +
  annotate("text", x = 1:3, y = c(.95, .7, .55), label = c("D = .50", "D = .06", "D = −.30"), family = "Comic Relief", size = 4.3, colour = c(green, orange, red))
```
:::

::: {.qformula}
$$D = p_{\text{upper}} - p_{\text{lower}}$$

| Symbol | Means | Good item |
|---|---|---|
| $p_{\text{upper}}$ | proportion correct in the top-scoring group | .85 |
| $p_{\text{lower}}$ | proportion correct in the bottom-scoring group | .35 |
| $D$ | discrimination index | .85 − .35 = .50 |
:::

::: {.qstep}
A **negative** D is a smoke alarm. On q07, 76% of the top group chose D while only 10% chose the printed key C. When the strongest students agree on a "wrong" answer, check the key before blaming the students.
:::
::::

<details class="check"><summary>Upper group p = .60, lower group p = .58. What's D, and is the item doing its job?</summary><div>D = .02: almost no discrimination. Both groups do about the same, so the item doesn't help sort students.</div></details>
