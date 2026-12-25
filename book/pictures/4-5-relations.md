## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** if Raíces measures literacy, its scores should relate strongly to things literacy should predict, and weakly to things it shouldn't. Each prediction is a test the scale can fail.
:::

:::: {.qpage}
::: {.qstep}
A **nomological network** is the construct's circle of friends and strangers. You know someone by who they hang out with, and by who they don't. Raíces is close to help-seeking intentions and later counseling, and a stranger to social desirability and GPA, exactly as predicted.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3.5}
nd <- data.frame(x = c(-2.7, 2.7, -2.7, 2.7), y = c(1.55, 1.55, -1.55, -1.55), l = c("help-seeking\nintentions", "saw a counselor\nby spring", "social\ndesirability", "GPA"), r = c(.51, .29, .00, .05))
nd$c <- ifelse(nd$r > .2, green, grey)
ggplot(nd) + geom_segment(aes(x = 0, y = 0, xend = x, yend = y, colour = c), linewidth = .8 + nd$r * 5, linetype = ifelse(nd$r > .2, 1, 2)) + scale_colour_identity() +
  geom_label(aes(x * .45, y * .45, label = paste0("r = ", sub("^0", "", formatC(r, format = "f", digits = 2)))), family = "Comic Relief", size = 4, fill = cream, label.size = 0) +
  geom_label(aes(x, y, label = l), family = "Comic Relief", size = 3.8, fill = "white", label.padding = unit(.5, "lines"), lineheight = .9) +
  annotate("label", x = 0, y = 0, label = "Raíces", family = "Comic Relief", size = 5.4, fill = "#e9f3f9", colour = blue, label.padding = unit(.6, "lines")) + coord_cartesian(xlim = c(-3.6, 3.6), ylim = c(-2.1, 2.1)) + void
```
:::

::: {.qstep}
Why do validity correlations look small? Two thieves steal from them. **Unreliability** adds noise to both measures, and **range restriction** (studying only some students) shrinks the spread. It's like judging a basketball player's height advantage using only players over six feet tall: the advantage almost disappears.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=2.7}
th <- data.frame(s = factor(c("True relation", "With unreliable\nmeasures", "…and only high\nscorers studied"), levels = c("True relation", "With unreliable\nmeasures", "…and only high\nscorers studied")), r = c(.60, .60 * sqrt(.81 * .70), .28))
ggplot(th, aes(s, r)) + geom_col(fill = c(green, orange, red), width = .6) + geom_text(aes(label = sub("^0", "", formatC(r, format = "f", digits = 2))), vjust = -.3, family = "Comic Relief", size = 5) + labs(x = NULL, y = "Correlation") + coord_cartesian(ylim = c(0, .7))
```
:::

::: {.qformula}
$$r_{\text{corrected}} = \frac{r_{xy}}{\sqrt{\rho_{xx}\,\rho_{yy}}}$$

| Symbol | Means | Example above |
|---|---|---|
| $r_{xy}$ | observed correlation | .45 |
| $\rho_{xx}, \rho_{yy}$ | reliabilities of the two measures | .81 and .70 |
| $r_{\text{corrected}}$ | estimated correlation between true scores | .45 ÷ √.567 = .60 |
:::
::::

<details class="check"><summary>A literacy scale correlates .55 with social desirability. Good news or bad news?</summary><div>Bad news for discriminant validity: scores may partly reflect wanting to look good rather than literacy.</div></details>
