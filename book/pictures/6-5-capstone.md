## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** gather the evidence from every chapter into one argument, say plainly which uses it supports and which it doesn't, and keep the argument open for new evidence.
:::

:::: {.qpage}
::: {.qstep}
Here's the whole Raíces argument as a chain, colored by how strong each link is. For **program evaluation**, every link holds (with help3 to fix). For **individual referral**, the decision link breaks, so that use isn't supported.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=2.8}
lk <- data.frame(x = 1:5, l = c("Scoring", "Generali-\nzation", "Extra-\npolation", "Group\ncomparison", "Decision"), s = c("strong", "strong", "strong", "fix help3", "evaluation only"), c = c(green, green, green, orange, orange))
ov <- function(cx) { t <- seq(0, 2*pi, length.out = 80); data.frame(x = cx + .62*cos(t), y = .42*sin(t), g = cx) }
oo <- do.call(rbind, lapply(1:5, ov)); oo$c <- lk$c[oo$g]
ggplot() + geom_path(data = oo, aes(x, y, group = g, colour = c), linewidth = 5) + scale_colour_identity() + geom_text(data = lk, aes(x, 0, label = l), family = "Comic Relief", size = 3.5, fontface = "bold", lineheight = .85) +
  geom_text(data = lk, aes(x, -.72, label = s, colour = c), family = "Comic Relief", size = 3.4) + coord_equal(xlim = c(.3, 5.7), ylim = c(-.95, .6)) + void
```
:::

::: {.qstep}
Building a validity argument is like a lawyer's closing statement: every claim points to an exhibit, the weak spots are admitted rather than hidden, and the verdict is about one specific question ("Can we use these scores to evaluate the unit?"), not "Is the test good?"
:::
::::

<details class="check"><summary>A neighboring district wants to use Raíces with middle schoolers. Is the scale "already validated" for them?</summary><div>No. Validity evidence is specific to a population and a use; new evidence is needed for younger students in another district.</div></details>
