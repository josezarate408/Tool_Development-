## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** validity isn't a sticker a test earns once. It's an argument that a particular *use* of the scores is justified, built link by link from evidence, and only as strong as its weakest link.
:::

:::: {.qpage}
::: {.qstep}
Reliable isn't the same as valid. Picture four dartboards. Tight clusters are **reliable**; clusters on the bullseye are **valid** for what you're aiming at. A scale that always hits the same wrong spot is consistent, and consistently wrong.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=3.3}
set.seed(11); circ <- function(cx, cy, r) { t <- seq(0, 2*pi, length.out = 90); data.frame(x = cx + r*cos(t), y = cy + r*sin(t), g = paste(cx, cy, r)) }
pos <- data.frame(cx = c(0, 5, 0, 5), cy = c(5, 5, 0, 0), sd = c(.3, .3, .75, .75), ox = c(0, 1.1, 0, 1), oy = c(0, .9, 0, -.8),
                  l = c("reliable + valid", "reliable, not valid", "not reliable", "neither"), c = c(green, orange, orange, red))
cc <- do.call(rbind, lapply(1:4, function(i) do.call(rbind, lapply(c(2, 1.3, .6), function(r) circ(pos$cx[i], pos$cy[i], r)))))
dt <- do.call(rbind, lapply(1:4, function(i) data.frame(x = pos$cx[i] + pos$ox[i] + rnorm(8, 0, pos$sd[i]), y = pos$cy[i] + pos$oy[i] + rnorm(8, 0, pos$sd[i]))))
ggplot() + geom_polygon(data = cc, aes(x, y, group = factor(g, levels = unique(g)), fill = sub(".* ", "", g)), colour = ink, linewidth = .5, show.legend = FALSE) +
  scale_fill_manual(values = c("2" = "#fdf1e3", "1.3" = "#f2d98d", "0.6" = "#f2a65a")) + geom_point(data = dt, aes(x, y), size = 2.4, colour = blue) +
  geom_text(data = pos, aes(cx, cy - 2.45, label = l, colour = c), family = "Comic Relief", size = 4) + scale_colour_identity() + coord_equal(xlim = c(-2.3, 7.3), ylim = c(-2.8, 7.2)) + void
```
:::

::: {.qstep}
Kane's validity argument is a **chain**. Students' answers become scores (scoring), scores stand for performance on all similar items and days (generalization), that performance reflects real-world literacy (extrapolation), and the decision built on it is sound (decision). Pull on any link and the whole claim is tested.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=2.4}
ch <- data.frame(x = 1:4, l = c("Scoring", "Generali-\nzation", "Extra-\npolation", "Decision"), c = c(blue, green, orange, purple))
ov <- function(cx) { t <- seq(0, 2*pi, length.out = 80); data.frame(x = cx + .62*cos(t), y = .42*sin(t), g = cx) }
oo <- do.call(rbind, lapply(1:4, ov))
ggplot() + geom_path(data = oo, aes(x, y, group = g), linewidth = 5, colour = "#b8bfc8") + geom_text(data = ch, aes(x, 0, label = l, colour = c), family = "Comic Relief", size = 3.8, fontface = "bold", lineheight = .85) + scale_colour_identity() +
  lab(1, -.75, "answers → score", "#646464", 3.3) + lab(4, -.75, "score → use", "#646464", 3.3) + coord_equal(xlim = c(.3, 4.7), ylim = c(-.95, .6)) + void
```
:::
::::

<details class="check"><summary>A bathroom scale always reads exactly 5 pounds too heavy. Reliable? Valid?</summary><div>Reliable (consistent), but not valid as a measure of your actual weight: it's consistently off.</div></details>
