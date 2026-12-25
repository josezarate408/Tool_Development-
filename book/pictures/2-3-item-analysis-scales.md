## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** for a Likert scale, check that every item gets a spread of answers, moves together with the rest of its scale (**corrected item–total correlation**), and doesn't drag reliability down (**alpha if deleted**).
:::

:::: {.qpage}
::: {.qstep}
Think of a choir. Each singer (item) should be singing the same song as everyone else. The **corrected item–total correlation** asks: how well does this singer match the rest of the choir *without* counting their own voice? rec4 was singing a different tune.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3.1}
rd <- data.frame(it = c("rec1", "rec2", "rec3", "rec4", "help1", "help2", "help3", "help4"), r = c(.44, .41, .43, .12, .50, .47, .42, .40))
rd$it <- factor(rd$it, levels = rd$it)
ggplot(rd, aes(it, r)) + geom_hline(yintercept = .30, linetype = 2, colour = orange) + geom_col(fill = ifelse(rd$it == "rec4", red, blue), width = .6) +
  labs(x = NULL, y = "Corrected item–total r") + annotate("label", x = 6.5, y = .30, label = ".30 rule of thumb", colour = orange, family = "Comic Relief", size = 3.7, fill = cream, label.size = 0) + lab(4, .19, "rec4", red, 4.2)
```
:::

::: {.qstep}
"Alpha if item deleted" is a what-if. Remove one singer and listen again: if the choir sounds **more** in tune without them, that item was hurting consistency.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=2.4}
ad <- data.frame(x = c(1, 2), a = c(.80, .81), l = c("all 16 items", "without rec4"))
ggplot(ad, aes(x, a)) + geom_segment(aes(xend = x, y = .77, yend = a), linewidth = 9, colour = c(grey, green)) + geom_text(aes(label = paste0("α = ", sub("^0", "", formatC(a, format = "f", digits = 2)))), vjust = -.5, family = "Comic Relief", size = 5) +
  scale_x_continuous(breaks = 1:2, labels = ad$l, limits = c(.5, 2.5)) + labs(x = NULL, y = NULL) + coord_cartesian(ylim = c(.77, .825)) + theme(axis.text.y = element_blank(), panel.grid = element_blank())
```
:::

::: {.qstep}
Statistics flag; people decide. rec4 was weak **and** students in interviews read "burned out" as ordinary tiredness. Two kinds of evidence pointing the same way made removing it an easy call.
:::
::::

<details class="check"><summary>An item has corrected item–total r = .05 but measures a part of the construct no other item covers. Delete it automatically?</summary><div>No. Check content first: maybe the facet needs more items, or the item needs rewriting. Deleting it could leave a hole in the construct.</div></details>
