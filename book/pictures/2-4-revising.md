## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** revising a test means weighing statistics *and* content for every item, deciding keep, revise or drop, and checking that the revised test still covers the blueprint.
:::

:::: {.qpage}
::: {.qstep}
Revising a test is like editing an album. A track with low numbers isn't cut automatically; you ask what it adds to the whole. Every item goes through the same three questions:

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3.6}
ggplot() + box(3, 4.2, 3.2, .7, fill = "#e9f3f9", colour = blue) + lab(3, 4.2, "Are the statistics OK?", ink, 4) +
  sarr(2.2, 3.85, 1.4, 3.05, green) + sarr(3.8, 3.85, 4.6, 3.05, red) + lab(1.5, 3.55, "yes", green, 3.8) + lab(4.5, 3.55, "no", red, 3.8) +
  box(1.2, 2.7, 2, .7, fill = "#e5f6ea", colour = green) + lab(1.2, 2.7, "Keep", green, 4.6) +
  box(4.8, 2.7, 2.6, .7, fill = "#fdf1e3", colour = orange) + lab(4.8, 2.7, "Is the content needed?", ink, 3.8) +
  sarr(4.2, 2.35, 3.6, 1.55, orange) + sarr(5.4, 2.35, 6, 1.55, red) + lab(3.6, 2.05, "yes", orange, 3.8) + lab(6.05, 2.05, "no", red, 3.8) +
  box(3.4, 1.2, 2, .7, fill = "#fdf1e3", colour = orange) + lab(3.4, 1.2, "Revise", orange, 4.6) + box(6.1, 1.2, 1.6, .7, fill = "#fde8e8", colour = red) + lab(6.1, 1.2, "Drop", red, 4.6) +
  coord_cartesian(xlim = c(0, 7), ylim = c(.7, 4.7)) + void
```
:::

::: {.qstep}
After the edit, look at the blueprint again. Cutting a weak item from a small facet is like taking a leg off a table: the rest may still stand, but it wobbles. Raíces's Recognition facet went from 4 items to 3, so a replacement item is planned.
:::
::::

<details class="check"><summary>An item has good statistics but a teacher points out it uses a slang word only some students know. Keep, revise or drop?</summary><div>Revise. Good numbers don't excuse construct-irrelevant content; rewrite the word and re-pilot.</div></details>
