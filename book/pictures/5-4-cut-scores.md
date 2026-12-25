## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** a cut score turns a scale into a yes/no decision, which creates two kinds of mistakes. How many flagged students truly have the condition depends heavily on how common the condition is.
:::

:::: {.qpage}
::: {.qstep}
A smoke detector set too sensitive goes off when you make toast (false positives); set too lenient, it sleeps through a real fire (false negatives). Moving a cut score is turning that sensitivity knob: you can trade one mistake for the other, but not remove both.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3}
x <- seq(20, 90, .2); cut <- 60
d <- rbind(data.frame(x, y = dnorm(x, 45, 9) * .92, g = "no symptoms"), data.frame(x, y = dnorm(x, 66, 9) * .08 * 3, g = "symptoms"))
ggplot() + geom_area(data = subset(d, g == "no symptoms" & x >= cut), aes(x, y), fill = "#f7c8a0") + geom_area(data = subset(d, g == "symptoms" & x < cut), aes(x, y), fill = "#f5a3a3") +
  geom_line(data = d, aes(x, y, colour = g), linewidth = 1.3) + scale_colour_manual(values = c(blue, red), name = NULL) + geom_vline(xintercept = cut, linewidth = 1.2) +
  lab(cut, .044, "cut", ink, 4.2, hjust = -.3) + lab(76, .03, "false positives", orange, 3.8) + arr(72, .027, 62.5, .006, orange) + lab(27, .016, "missed", red, 3.8) + arr(30, .014, 57.5, .004, red, curvature = -.3) + labs(x = "Screener score", y = NULL) + theme(axis.text.y = element_blank(), panel.grid = element_blank())
```
:::

::: {.qstep}
Here are 1,000 9th graders, each a square. 80 have significant symptoms (8%). A screener with sensitivity .85 and specificity .85 flags 68 of them, but it also flags 138 who don't. Of the 206 flagged, only about one in three truly has symptoms.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=3.8}
g <- expand.grid(x = 1:40, y = 1:25); g$k <- c(rep("flagged, has symptoms (68)", 68), rep("missed (12)", 12), rep("flagged, no symptoms (138)", 138), rep("cleared (782)", 782))
g$k <- factor(g$k, levels = c("flagged, has symptoms (68)", "missed (12)", "flagged, no symptoms (138)", "cleared (782)"))
ggplot(g, aes(x, -y, fill = k)) + geom_tile(colour = cream, linewidth = .6) + scale_fill_manual(values = c(red, "#f5a3a3", orange, "#d9dee4"), name = NULL) + coord_equal() + void +
  theme(legend.position = "bottom", legend.text = element_text(size = 10)) + guides(fill = guide_legend(nrow = 2))
```
:::

::: {.qformula}
$$PPV = \frac{TP}{TP + FP}$$

| Symbol | Means | 1,000 students |
|---|---|---|
| $TP$ | flagged and truly has symptoms | 68 |
| $FP$ | flagged but doesn't | 138 |
| $PPV$ | share of flags that are right | 68 ÷ 206 = .33 |
:::
::::

<details class="check"><summary>Base rate 50%, sensitivity and specificity .85. Per 1,000 students, what is PPV?</summary><div>TP = 425, FP = 75, so PPV = 425 ÷ 500 = .85. The same test looks far better when the condition is common.</div></details>
