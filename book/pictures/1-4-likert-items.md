## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** a Likert-type item is a short statement plus an agreement ruler. Each statement should say one thing, in plain words, that everyone in the population reads the same way.
:::

:::: {.qpage}
::: {.qstep}
The response scale is a **ruler** for opinions. Each label is a tick mark, and students have to agree on roughly where the ticks are. Vague labels ("sometimes," "often") are like a ruler with smudged marks.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=2.2}
pts <- data.frame(x = 1:5, l = c("Strongly\ndisagree", "Disagree", "Neutral", "Agree", "Strongly\nagree"))
ggplot(pts) + annotate("segment", x = .7, xend = 5.3, y = 0, yend = 0, linewidth = 6, colour = "#f2d98d") + geom_point(aes(x, 0), size = 11, colour = ink, fill = "white", shape = 21, stroke = 1.6) +
  geom_text(aes(x, 0, label = x), family = "Comic Relief", size = 5) + geom_text(aes(x, -.75, label = l), family = "Comic Relief", size = 3.7, lineheight = .9) + coord_cartesian(ylim = c(-1.2, .5)) + void
```
:::

::: {.qstep}
A **double-barreled** item asks two questions at once, like a waiter asking "Soup or salad and coffee?" You can't tell which part someone answered. Split it.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=2.6}
ggplot() + box(1.5, 1.6, 2.7, 1.2, fill = "#fde8e8", colour = red) + lab(1.5, 1.6, "\"I would talk to my\nparents and a counselor\nif I felt down.\"", ink, 3.6) +
  sarr(2.95, 1.6, 3.55, 1.6) + box(5, 2.2, 2.5, .8, fill = "#e5f6ea", colour = green) + lab(5, 2.2, "\"I would talk to my\nparents if I felt down.\"", ink, 3.5) +
  box(5, 1, 2.5, .8, fill = "#e5f6ea", colour = green) + lab(5, 1, "\"I would talk to a\ncounselor if I felt down.\"", ink, 3.5) + coord_cartesian(xlim = c(0, 6.4), ylim = c(.4, 2.8)) + void
```
:::

::: {.qstep}
**Reverse-keyed** items (like "People who see a therapist are weak") catch students who agree with everything. But they must be scored backward: on a 1–5 scale, the scored value is 6 minus the answer. Forgetting this is like reading a thermometer upside down.
:::

::: {.qformula}
$$\text{reversed score} = (\text{max} + \text{min}) - x$$

| Symbol | Means | Raíces |
|---|---|---|
| max, min | highest and lowest response options | 5 and 1 |
| $x$ | the answer the student chose | 2 ("Disagree") |
| reversed score | the value used in the total | 6 − 2 = 4 |
:::
::::

<details class="check"><summary>On a 1–7 scale, a student answers 2 on a reverse-keyed item. What's the scored value?</summary><div>(7 + 1) − 2 = 6.</div></details>
