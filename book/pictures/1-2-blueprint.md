## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** before writing a single item, draw the plan: what the construct includes, how much each part matters, and what kind of thinking each item should demand. That plan is the **blueprint**.
:::

:::: {.qpage}
::: {.qstep}
A builder doesn't start with bricks; she starts with a floor plan that says how many rooms and how big. A **blueprint** is the floor plan for a test: each content area is a room, and its size (its weight) says how many items it gets. The table of specifications below adds a second direction, the kind of thinking each item demands.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3.3}
rm <- data.frame(x0 = c(0, 3, 6, 8), x1 = c(3, 6, 8, 10), n = c("Recognizing", "Getting help", "Stigma", "Culture"), w = c("30%", "30%", "20%", "20%"), k = c(4, 4, 2, 2), c = c("#fdf1e3", "#e9f3f9", "#e5f6ea", "#f1e9fb"))
ggplot(rm) + annotate("polygon", x = c(-.4, 5, 10.4), y = c(4, 6.2, 4), fill = "#f2a65a", colour = ink, linewidth = 1) +
  geom_rect(aes(xmin = x0, xmax = x1, ymin = 0, ymax = 4, fill = c), colour = ink, linewidth = 1) + scale_fill_identity() +
  geom_text(aes((x0 + x1) / 2, 2.9, label = n), family = "Comic Relief", size = 4) + geom_text(aes((x0 + x1) / 2, 2, label = w), family = "Comic Relief", size = 5.5, fontface = "bold") +
  geom_text(aes((x0 + x1) / 2, 1.05, label = paste(k, "items")), family = "Comic Relief", size = 3.8, colour = "#646464") + lab(5, 4.9, "the 12-item knowledge test", ink, 4.3) + coord_cartesian(xlim = c(-.6, 10.6), ylim = c(-.2, 6.4)) + void
```
:::

::: {.qstep}
Weights are a promise about importance. Raíces planned four equal facets, so each should hold about a quarter of the items. If one facet quietly shrinks during revision, the total score starts to mean something different.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=1.5}
w <- data.frame(f = factor(c("Recognize", "Get help", "Stigma", "Culture"), levels = c("Recognize", "Get help", "Stigma", "Culture")), n = c(3, 4, 4, 4))
ggplot(w, aes(x = 1, y = n, fill = f)) + geom_col(width = .8, colour = cream, linewidth = 2, position = position_stack(reverse = TRUE)) + coord_flip() + scale_fill_manual(values = c(orange, blue, green, purple), name = NULL) +
  geom_text(aes(label = paste0(f, "\n", n)), position = position_stack(vjust = .5, reverse = TRUE), family = "Comic Relief", size = 4.2, colour = "white") + void + theme(legend.position = "none")
```
:::

::: {.qstep}
Ms. Ortega's first draft was all memory questions, like a driving test that only asks you to name car parts. A good blueprint makes sure some items ask students to **use** what they learned ("What would you do if…?").
:::
::::

<details class="check"><summary>A 20-item test gives one facet a weight of 30%. How many items should that facet get?</summary><div>0.30 × 20 = 6 items.</div></details>
