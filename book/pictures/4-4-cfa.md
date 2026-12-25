## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** in confirmatory factor analysis you draw the structure *before* looking at the data, then test how well the data fit your drawing and compare it with rival drawings.
:::

:::: {.qpage}
::: {.qstep}
EFA is like exploring a city without a map; CFA is drawing the map first and then walking it to see whether the streets are where you said. In a **path diagram**, circles are hidden factors, squares are items you can see, and arrows show which factor drives which items.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=3.4}
fac <- data.frame(x = c(1.5, 4.5, 7.5, 10.5), y = 3.2, n = c("REC", "HELP", "STIG", "CULT"), c = c(orange, blue, green, purple))
its <- data.frame(x = c(.7, 1.5, 2.3, 3.3, 4.1, 4.9, 5.7, 6.3, 7.1, 7.9, 8.7, 9.3, 10.1, 10.9, 11.7), y = .8, f = rep(1:4, c(3, 4, 4, 4)))
ggplot() + annotate("curve", x = fac$x[c(1, 2, 3, 1, 2, 1)], xend = fac$x[c(2, 3, 4, 3, 4, 4)], y = 3.85, yend = 3.85, curvature = -.35, colour = grey, linetype = 2, arrow = arrow(ends = "both", length = unit(.07, "in"))) +
  geom_segment(data = its, aes(x = fac$x[f], y = 2.65, xend = x, yend = 1.15), colour = ink, arrow = arrow(length = unit(.07, "in"), type = "closed")) +
  geom_point(data = fac, aes(x, y, fill = c), shape = 21, size = 19, colour = ink, stroke = 1.1) + scale_fill_identity() + geom_text(data = fac, aes(x, y, label = n), family = "Comic Relief", colour = "white", size = 3.8, fontface = "bold") +
  geom_tile(data = its, aes(x, y), width = .6, height = .6, fill = "white", colour = ink, linewidth = .9) + lab(6, .05, "15 items (squares)", "#646464", 3.8) + lab(6, 4.75, "factors may correlate (dashed)", "#646464", 3.6) +
  coord_cartesian(xlim = c(.2, 12.2), ylim = c(-.1, 4.9)) + void
```
:::

::: {.qstep}
Fit indices are like a report card for each rival map. **CFI** near 1 is good (≥ .95 is a common guide); **RMSEA** near 0 is good (≤ .06). The one-factor map fails; the four-factor maps pass.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=2.7}
fi <- data.frame(m = factor(c("One factor", "Four factors", "Second-order", "Bifactor"), levels = c("One factor", "Four factors", "Second-order", "Bifactor")), cfi = c(.62, 1.00, 1.00, 1.00))
ggplot(fi, aes(m, cfi)) + geom_hline(yintercept = .95, linetype = 2, colour = orange) + geom_col(fill = ifelse(fi$cfi < .95, red, green), width = .6) +
  geom_text(aes(label = formatC(cfi, format = "f", digits = 2)), vjust = -.3, family = "Comic Relief", size = 4.6) + labs(x = NULL, y = "CFI") + coord_cartesian(ylim = c(0, 1.12)) + lab(1, 1.02, ".95 guide", orange, 3.7)
```
:::
::::

<details class="check"><summary>A model has CFI = .97, RMSEA = .04, SRMR = .03. Does that prove the model is correct?</summary><div>No. It fits well, but other models might fit just as well. Theory and comparisons with rival models decide among well-fitting models.</div></details>
