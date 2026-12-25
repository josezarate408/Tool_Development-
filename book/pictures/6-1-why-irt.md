## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** classical statistics describe items and people *only relative to this group and this test*. Item response theory puts items and people on one ruler that stays put when the group or the items change.
:::

:::: {.qpage}
::: {.qstep}
In classical test theory, an item's difficulty is "the share who got it right," which is like judging how steep a hill is by asking whoever happened to climb it that day. A group of athletes makes every hill look easy. On the Raíces test, every item looked easier in the more knowledgeable half of students:

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=2.9}
pv <- data.frame(item = rep(c("q03", "q05", "q08", "q10"), 2), g = rep(c("Less knowledgeable half", "More knowledgeable half"), each = 4), p = c(.50, .32, .28, .21, .81, .60, .49, .49))
ggplot(pv, aes(item, p, fill = g)) + geom_col(position = "dodge", width = .65) + scale_fill_manual(values = c(grey, blue), name = NULL) + labs(x = NULL, y = "Share correct") + guides(fill = guide_legend(nrow = 2))
```
:::

::: {.qstep}
IRT puts students and items on the **same ruler** (θ). An item sits at the spot where a student has a 50–50 chance of getting it right, like marking each rung of a climbing wall with the skill level needed to reach it. Then a student at θ = 0.5 is "above" the easy items and "below" the hard ones.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=2.4}
it <- data.frame(b = c(-1.27, -.59, .10, .62, 1.27), l = c("q02", "q03", "q05", "q10", "q11"))
ggplot() + annotate("segment", x = -2.5, xend = 2.5, y = 0, yend = 0, linewidth = 4, colour = "#f2d98d") +
  geom_point(data = it, aes(b, .35), shape = 25, size = 5, fill = orange, colour = orange) + geom_text(data = it, aes(b, .7, label = l), family = "Comic Relief", size = 4) +
  annotate("point", x = .5, y = -.38, size = 7, colour = blue) + lab(.5, -.82, "a student, θ = 0.5", blue, 4) + lab(-2.4, .7, "items:", orange, 4, hjust = 0) +
  scale_x_continuous(breaks = -2:2) + coord_cartesian(xlim = c(-2.6, 2.6), ylim = c(-1, 1)) + void + theme(axis.text.x = element_text(family = "Comic Relief", size = 13))
```
:::

::: {.qstep}
Raw scores and θ aren't the same ruler. Under the Rasch model, going from 6 to 7 right moves θ by 0.43; going from 10 to 11 moves it by 0.86. Points near the top are "worth more," like the last stretch of a mountain climb.

```{r pic3, echo=FALSE, fig.width=5.2, fig.height=2.9}
rt <- data.frame(raw = 1:11, th = c(-3.31, -2.08, -1.33, -.77, -.29, .14, .57, 1.01, 1.49, 2.07, 2.93))
ggplot(rt, aes(raw, th)) + geom_line(colour = purple, linewidth = 1.3) + geom_point(size = 3.5, colour = purple) + scale_x_continuous(breaks = 1:11) + labs(x = "Raw score (of 12)", y = "θ (Rasch)")
```
:::
::::

<details class="check"><summary>An item has p = .90 in an honors class and p = .45 in a general class. What does that tell you about the item's IRT difficulty?</summary><div>Nothing by itself: p depends on the group. IRT estimates the item's difficulty separately from how able the group is, so b should be about the same in both classes if the model fits.</div></details>
