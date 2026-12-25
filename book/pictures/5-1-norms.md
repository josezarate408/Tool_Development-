## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** a raw score means nothing until you say *compared with whom* (norm-referenced), *compared with what standard* (criterion-referenced), or *compared with yourself last time* (self-referenced).
:::

:::: {.qpage}
::: {.qstep}
Being 5'10" makes you tall in a 6th-grade class and short on a basketball team. Your height didn't change; the comparison group did. A Raíces score of 47 works the same way: its percentile depends entirely on the **norm group**.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3.3}
x <- seq(20, 75, .2); gr <- data.frame(g = c("A group that knows less (mean 40)", "Our district (mean 47)", "Peer health educators (mean 56)"), m = c(40, 47, 56), y0 = c(2, 1, 0))
dd <- do.call(rbind, lapply(1:3, function(i) data.frame(x, y = gr$y0[i] + dnorm(x, gr$m[i], 8.8) * 18, y0 = gr$y0[i], g = gr$g[i], pr = round(100 * pnorm(47, gr$m[i], 8.8)))))
ggplot(dd) + geom_ribbon(aes(x, ymin = y0, ymax = y, group = g), fill = "#e9f3f9", colour = blue) + geom_ribbon(data = subset(dd, x <= 47), aes(x, ymin = y0, ymax = y, group = g), fill = "#9cc9e3") +
  geom_vline(xintercept = 47, colour = orange, linewidth = 1.3) + geom_text(data = gr, aes(21, y0 + .62, label = g), hjust = 0, family = "Comic Relief", size = 3.6) +
  geom_text(data = unique(dd[c("y0", "pr")]), aes(66, y0 + .3, label = paste0("47 = ", pr, "th percentile")), family = "Comic Relief", size = 3.9, colour = orange) + labs(x = "Raíces total", y = NULL) +
  theme(axis.text.y = element_blank(), panel.grid = element_blank())
```
:::

::: {.qstep}
Norms get stale, like a map printed years ago. On many ability tests, average performance crept up over decades (the **Flynn effect**), so old norms make today's students look better than they are. Check the date on the norms like you'd check the date on a carton of milk.
:::
::::

<details class="check"><summary>A student's score is "Proficient." Is that norm-referenced or criterion-referenced?</summary><div>Criterion-referenced: it compares performance with a defined standard, not with other students.</div></details>
