## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** exploratory factor analysis looks at how items correlate and asks how many hidden factors could explain those correlations, and which items belong to which factor.
:::

:::: {.qpage}
::: {.qstep}
Imagine pouring a box of mixed buttons on a table and noticing they fall into a few natural piles by color. EFA does that with items: items that correlate strongly end up in the same pile (factor). The Raíces items fell into four clean piles, matching the blueprint.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3.4}
set.seed(5); cen <- data.frame(f = c("Recognize", "Get help", "Stigma", "Culture"), x = c(1.2, 4.2, 1.2, 4.2), y = c(3.6, 3.6, 1.2, 1.2), c = c(orange, blue, green, purple), n = c(3, 4, 4, 4))
pts <- do.call(rbind, lapply(1:4, function(i) data.frame(x = cen$x[i] + rnorm(cen$n[i], 0, .3), y = cen$y[i] + rnorm(cen$n[i], 0, .25), c = cen$c[i])))
ggplot() + geom_point(data = pts, aes(x, y, colour = c), size = 8) + scale_colour_identity() + geom_text(data = cen, aes(x, y - .85, label = f), family = "Comic Relief", size = 4.4) + coord_cartesian(xlim = c(0, 5.4), ylim = c(0, 4.6)) + void
```
:::

::: {.qstep}
How many piles are real? **Parallel analysis** compares each factor's strength (eigenvalue) with what pure random data of the same size would give. Keep factors that beat randomness, like keeping only the signals louder than the static.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=3}
ev <- data.frame(k = rep(1:6, 2), v = c(3.33, .94, .76, .54, -.02, -.10, .38, .26, .20, .16, .12, .08), s = rep(c("Raíces data", "random data"), each = 6))
ggplot(ev, aes(k, v, colour = s, linetype = s)) + geom_line(linewidth = 1.2) + geom_point(size = 3.5) + scale_colour_manual(values = c(blue, grey), name = NULL) + scale_linetype_manual(values = c(1, 2), name = NULL) +
  scale_x_continuous(breaks = 1:6) + labs(x = "Factor", y = "Eigenvalue") + lab(4.3, 1.1, "4 factors beat random", green, 4)
```
:::

::: {.qstep}
**Rotation** is like turning a map so north points up: the landscape doesn't change, but now the streets line up with the edges and are easier to read. Oblique rotation lets the axes lean toward each other, because the facets really are related.
:::
::::

<details class="check"><summary>Data eigenvalues 2.1, 0.9, 0.4; random 0.5, 0.35, 0.3. How many factors does parallel analysis keep?</summary><div>Three: each data eigenvalue is larger than its random counterpart (2.1 > .5, .9 > .35, .4 > .3). Then check that the third is interpretable.</div></details>
