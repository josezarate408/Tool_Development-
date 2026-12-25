## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** for a 5-point item, IRT draws one curve per answer option. As θ rises, the most likely answer climbs from "Strongly disagree" to "Strongly agree," and the thresholds mark where each step happens.
:::

:::: {.qpage}
::: {.qstep}
A rating scale is a staircase. Each **threshold** is a step: the θ where a student is equally likely to land at or above that step as below it. Well-spaced steps make an item useful across a wide range; steps jammed together mean one option is barely used.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3}
b <- c(-1.79, -.67, .49, 1.57); st <- data.frame(x0 = c(-3.2, b), x1 = c(b, 3.2), y = 1:5)
ggplot(st) + geom_rect(aes(xmin = x0, xmax = x1, ymin = 0, ymax = y), fill = "#e9f3f9", colour = blue) + geom_text(aes((x0 + x1) / 2, y + .35, label = c("SD", "D", "N", "A", "SA")), family = "Comic Relief", size = 4.4) +
  geom_vline(xintercept = b, linetype = 2, colour = orange) + annotate("text", x = b + .22, y = 5.9, label = paste0("b", 1:4), colour = orange, family = "Comic Relief", size = 4) +
  labs(x = "θ (knowing where to get help)", y = "Most likely answer") + scale_y_continuous(breaks = NULL) + coord_cartesian(ylim = c(0, 6.1))
```
:::

::: {.qstep}
The same item drawn as **category curves** (help1, real estimates: a = 1.84). Each hump is one answer option; it's the most likely answer over its own stretch of θ, like runners in a relay each owning a leg of the race.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=3}
th <- seq(-4, 4, .02); a <- 1.84; b <- c(-1.79, -.67, .49, 1.57)
Ps <- sapply(b, function(bk) plogis(a * (th - bk))); P <- cbind(1, Ps) - cbind(Ps, 0)
d <- data.frame(th = rep(th, 5), p = as.vector(P), k = factor(rep(c("1 Strongly disagree", "2 Disagree", "3 Neutral", "4 Agree", "5 Strongly agree"), each = length(th))))
ggplot(d, aes(th, p, colour = k)) + geom_line(linewidth = 1.3) + scale_colour_manual(values = c(red, orange, "#b7791f", green, blue), name = NULL) + labs(x = "θ", y = "P(choosing)") +
  guides(colour = guide_legend(nrow = 2)) + theme(legend.text = element_text(size = 11))
```
:::
::::

<details class="check"><summary>A 5-option item in the graded response model has how many thresholds?</summary><div>Four: one fewer than the number of options.</div></details>
