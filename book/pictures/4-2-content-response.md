## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** check that the items cover the whole construct (content), and that students answer them for the reasons you intended (response processes).
:::

:::: {.qpage}
::: {.qstep}
Content evidence is like checking a map against the territory. Expert ratings tell you each road on the map is real (relevance); the blueprint tells you whether whole neighborhoods are missing (representativeness).

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=2.8}
cv <- data.frame(f = factor(rep(c("Recognize", "Get help", "Stigma", "Culture"), 2), levels = c("Recognize", "Get help", "Stigma", "Culture")), w = rep(c("Planned", "Retained"), each = 4), n = c(4, 4, 4, 4, 3, 4, 4, 4))
ggplot(cv, aes(f, n, fill = w)) + geom_col(position = "dodge", width = .65) + scale_fill_manual(values = c(grey, blue), name = NULL) + labs(x = NULL, y = "Items") + lab(1, 4.5, "thinned", red, 4) + coord_cartesian(ylim = c(0, 4.8))
```
:::

::: {.qstep}
Two students can circle the same answer for different reasons, like two people arriving at the same café, one for the coffee and one for the Wi-Fi. A **think-aloud** reveals the reason, and the reason is what the score is supposed to mean.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=2.9}
bub <- function(cx, cy, w, h) annotate("rect", xmin = cx - w/2, xmax = cx + w/2, ymin = cy - h/2, ymax = cy + h/2, fill = "white", colour = ink, linewidth = 1)
ggplot() + bub(1.6, 2.2, 2.9, 1.1) + bub(5.4, 2.2, 2.9, 1.1) + lab(1.6, 2.2, "\"Agree: I'd tell the\ncounselor or the nurse.\"", ink, 3.6) + lab(5.4, 2.2, "\"Agree: Coach Ruiz is\nalways nice to me.\"", ink, 3.6) +
  annotate("point", x = c(1.6, 5.4), y = .75, size = 13, colour = c(green, orange)) + lab(1.6, .75, "4", "white", 5) + lab(5.4, .75, "4", "white", 5) +
  lab(1.6, .05, "construct-relevant", green, 3.9) + lab(5.4, .05, "construct-irrelevant", orange, 3.9) + coord_cartesian(xlim = c(0, 7), ylim = c(-.2, 2.9)) + void
```
:::
::::

<details class="check"><summary>Every expert rates every item as relevant. Has content validity been shown?</summary><div>Only partly. Relevance is shown, but not whether the items cover all parts of the construct in the intended proportions, or how students read them.</div></details>
