## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** when people do the scoring, raters are a source of error too. Kappa corrects agreement for luck; generalizability theory splits error into its sources (raters, tasks, occasions) so you can see which one to fix.
:::

:::: {.qpage}
::: {.qstep}
Two weather forecasters who say "sunny" every day in the desert will agree almost always, with no skill at all. **Kappa** subtracts the agreement you'd get by luck. The counselors agreed on 92% of plans, but 82% was expected by chance.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=2.3}
kb <- data.frame(part = factor(c("expected by chance", "beyond chance", "disagree"), levels = c("disagree", "beyond chance", "expected by chance")), v = c(82, 10, 8))
ggplot(kb, aes(1, v, fill = part)) + geom_col(width = .55, colour = cream, linewidth = 1.5) + coord_flip() + scale_fill_manual(values = c(grey, green, "#cfe6f3"), name = NULL, guide = guide_legend(reverse = TRUE)) +
  geom_text(aes(label = paste0(v, "%")), position = position_stack(vjust = .5), family = "Comic Relief", size = 4.6) + void + theme(legend.position = "bottom")
```
:::

::: {.qformula}
$$\kappa = \frac{p_o - p_e}{1 - p_e}$$

| Symbol | Means | Counselors |
|---|---|---|
| $p_o$ | observed agreement | .92 |
| $p_e$ | agreement expected by chance | .82 |
| $\kappa$ | share of the possible beyond-chance agreement achieved | .10 ÷ .18 = .56 |
:::

::: {.qstep}
**Generalizability theory** is like a pie of all the reasons scores differ. The bigger the "students" slice, the better: that's real differences. Every other slice is a different kind of error, and the biggest one tells you where to spend effort (more raters? more tasks?).

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=3}
pv <- data.frame(s = factor(c("Students (real)", "Tasks", "Raters", "Student × task", "Leftover"), levels = c("Students (real)", "Tasks", "Raters", "Student × task", "Leftover")), v = c(45, 8, 5, 27, 15))
ggplot(pv, aes(x = 2, y = v, fill = s)) + geom_col(colour = cream, linewidth = 1.5) + coord_polar(theta = "y") + xlim(.6, 2.5) + scale_fill_manual(values = c(green, orange, purple, red, grey), name = NULL) +
  geom_text(aes(label = paste0(v, "%")), position = position_stack(vjust = .5), family = "Comic Relief", size = 4.2, colour = "white") + void + theme(legend.position = "right")
```

The pie is illustrative: here the student × task slice dominates, so adding **tasks** would help more than adding raters.
:::
::::

<details class="check"><summary>Observed agreement .70, chance agreement .50. What is kappa?</summary><div>(.70 − .50) ÷ (1 − .50) = .40.</div></details>
