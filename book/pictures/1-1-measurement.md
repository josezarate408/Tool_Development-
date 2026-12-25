## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** you can't see mental health literacy, so you ask questions you *can* see answered, turn the answers into numbers, and then spend the rest of the book checking whether those numbers deserve to be trusted.
:::

:::: {.qpage}
::: {.qstep}
A **construct** is something real that you can't observe directly. Think of the wind: you never see it, but you see the leaves move, the flag stretch, the kite climb. Items are the leaves. Each one shows a little of the construct, and none shows all of it.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3.1}
it <- data.frame(x = c(1, 2.35, 3.65, 5), y = 0.2, l = c("spot a\nconcern", "know where\nto get help", "resist\nstigma", "family &\nculture"))
ggplot() + blob(3, 2.2, 1.05, "#e9f3f9", colour = blue) + lab(3, 2.32, "mental health", blue, 5.2) + lab(3, 1.98, "literacy", blue, 5.2) + lab(3, 3.35, "(hidden: the construct)", "#646464", 4) +
  annotate("segment", x = 3, y = 1.25, xend = it$x, yend = 0.62, colour = ink, linewidth = .8, arrow = arrow(length = unit(.09, "in"), type = "closed")) +
  geom_label(data = it, aes(x, y, label = l), family = "Comic Relief", size = 4, fill = "white", label.r = unit(.35, "lines"), label.padding = unit(.4, "lines")) +
  lab(3, -0.6, "items you can see answered", orange, 4.4) + coord_cartesian(xlim = c(0.3, 5.7), ylim = c(-0.8, 3.5)) + void
```
:::

::: {.qstep}
Numbers carry different amounts of meaning. Climb the **ladder of measurement**: each rung keeps everything below it and adds one new thing you're allowed to do.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=3.4}
lv <- data.frame(y = 1:4, n = c("Nominal", "Ordinal", "Interval", "Ratio"), e = c("labels: home language", "order: Likert option 1 < 2 < 3", "equal steps: T scores, IQ-type scores", "true zero: number of counseling visits"),
                 c = c(grey, green, blue, purple))
ggplot(lv) + annotate("segment", x = c(0.6, 1.4), xend = c(0.6, 1.4), y = 0.4, yend = 4.6, linewidth = 2.2, colour = "#7a5c3e") +
  geom_segment(aes(x = 0.6, xend = 1.4, y = y, yend = y), linewidth = 2.2, colour = "#7a5c3e") + geom_point(aes(1, y, colour = c), size = 9) + scale_colour_identity() +
  geom_text(aes(1.65, y + .12, label = n), hjust = 0, family = "Comic Relief", size = 5.2, fontface = "bold") + geom_text(aes(1.65, y - .2, label = e), hjust = 0, family = "Comic Relief", size = 3.8, colour = "#646464") +
  coord_cartesian(xlim = c(0.4, 5.6), ylim = c(0.4, 4.6)) + void
```
:::

::: {.qstep}
Every score is part signal, part noise. Like a bathroom scale that reads a little differently each morning, a test gives an **observed score** that wobbles around the score you'd get with perfect measurement. Chapter 3 is about how big the wobble is.

```{r pic3, echo=FALSE, fig.width=5.2, fig.height=2.6}
set.seed(3); obs <- round(47 + rnorm(12, 0, 3.8))
ggplot() + annotate("segment", x = 34, xend = 60, y = 0, yend = 0, colour = ink, linewidth = 1) + annotate("segment", x = 47, xend = 47, y = -.3, yend = 1.9, colour = orange, linewidth = 1.4, linetype = 2) +
  geom_point(aes(obs, 0.35 + ave(obs, obs, FUN = seq_along) * .32), size = 5.5, colour = blue) + lab(47, 2.15, "the score without error (47)", orange, 4.2) + lab(47, -.75, "12 imaginary testings of the same student", "#646464", 4) +
  coord_cartesian(ylim = c(-1, 2.4)) + void
```
:::
::::

<details class="check"><summary>Is "home language" (English, Spanish, both) a measurement with equal steps?</summary><div>No. It's nominal: the categories are labels with no order or distance, so you can count them but not average them.</div></details>
