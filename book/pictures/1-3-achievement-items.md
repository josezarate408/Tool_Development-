## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** a good multiple-choice item has a clear question, one defensibly best answer, and wrong answers that are tempting *only* to students who haven't learned the material.
:::

:::: {.qpage}
::: {.qstep}
The anatomy of an item. The **stem** asks the question; the **key** is the right answer; the **distractors** are wrong answers built from real misunderstandings, like decoys in a pond that look like ducks only to someone who isn't sure what a duck looks like.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3.4}
ggplot() + box(3, 3.1, 5.6, .9, fill = "#e9f3f9", colour = blue) + lab(3, 3.1, "A friend has stopped eating lunch and seems down for weeks.\nWhat is the most helpful first step?", ink, 3.7) +
  box(1.6, 1.85, 2.6, .55, fill = "white") + lab(1.6, 1.85, "A. Wait: it will pass", ink, 3.6) + box(4.4, 1.85, 2.6, .55, fill = "#e5f6ea", colour = green, lw = 1.6) + lab(4.4, 1.85, "B. Tell a trusted adult", ink, 3.6) +
  box(1.6, 1.05, 2.6, .55) + lab(1.6, 1.05, "C. Post about it online", ink, 3.6) + box(4.4, 1.05, 2.6, .55) + lab(4.4, 1.05, "D. Keep it a secret", ink, 3.6) +
  lab(6.25, 3.1, "stem", blue, 4.4, hjust = 0) + lab(5.85, 1.85, "key", green, 4.4, hjust = 0) + lab(3, .35, "A, C, D = distractors", orange, 4.4) + coord_cartesian(xlim = c(0, 7.1), ylim = c(.1, 3.7)) + void
```
:::

::: {.qstep}
Guessing is free points. On 12 four-option items, a student who knows nothing still expects 3 right, and sometimes gets 5 or 6. That's why chance scores are part of interpreting any multiple-choice test.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=2.9}
d <- data.frame(k = 0:12, p = dbinom(0:12, 12, .25))
ggplot(d, aes(k, p)) + geom_col(fill = ifelse(d$k == 3, orange, blue), width = .75) + scale_x_continuous(breaks = 0:12) + labs(x = "Right answers from pure guessing (of 12)", y = "Chance") +
  lab(3, .29, "expected: 3", orange, 4.3)
```
:::

::: {.qstep}
A working distractor is picked mostly by the **lower** scorers. A distractor nobody picks is dead weight; one the **top** scorers pick probably points to a flaw (or a wrong key).

```{r pic3, echo=FALSE, fig.width=5.2, fig.height=2.9}
dd <- data.frame(opt = rep(c("A", "B (key)", "C", "D"), 2), grp = rep(c("Top third", "Bottom third"), each = 4), p = c(.05, .85, .00, .10, .30, .35, .02, .33))
ggplot(dd, aes(opt, p, fill = grp)) + geom_col(position = "dodge", width = .7) + scale_fill_manual(values = c(grey, blue), name = NULL) + labs(x = NULL, y = "Share choosing") + lab(3, .2, "C is dead weight", red, 3.9)
```
:::
::::

<details class="check"><summary>On 20 true/false items, what score would pure guessing give on average?</summary><div>20 × 0.5 = 10.</div></details>
