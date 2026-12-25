## The chapter in pictures {.unnumbered}

::: {.qnote}
**The whole chapter in one breath:** validity belongs to a *use* of scores. Using a test well means the right test for the purpose, fair conditions for everyone, informed consent, plain-language results, and watching what happens after the scores are used.
:::

:::: {.qpage}
::: {.qstep}
An **accommodation** removes a barrier that has nothing to do with what's measured, like a ramp into a building: everyone still reaches the same room. A **modification** changes what's measured, like moving the finish line closer for one runner.

```{r pic1, echo=FALSE, fig.width=5.2, fig.height=2.8}
ggplot() + annotate("rect", xmin = .2, xmax = 3.2, ymin = 0, ymax = .15, fill = grey) + annotate("polygon", x = c(.4, 1.6, 1.6), y = c(.15, .15, .8), fill = "#9cc9e3", colour = blue) + annotate("rect", xmin = 1.6, xmax = 3.1, ymin = .15, ymax = .8, fill = "#e9f3f9", colour = blue) +
  lab(2.35, .5, "same\nroom", blue, 3.8) + lab(1.65, -.35, "Accommodation: a ramp\n(read-aloud on a knowledge test)", green, 3.6) +
  annotate("segment", x = 4, xend = 7, y = .3, yend = .3, linewidth = 2, colour = ink) + annotate("segment", x = c(6.8, 5.5), xend = c(6.8, 5.5), y = .1, yend = .9, colour = c(green, red), linewidth = 1.6, linetype = c(1, 2)) +
  lab(6.8, 1.05, "finish", green, 3.6) + lab(5.5, 1.05, "moved", red, 3.6) + lab(5.5, -.35, "Modification: a closer finish line\n(fewer, easier items)", red, 3.6) + coord_cartesian(xlim = c(0, 7.4), ylim = c(-.7, 1.2)) + void
```
:::

::: {.qstep}
Responsible use is a loop, not a line. Like a doctor checking whether a medicine is working after prescribing it, a school checks what happened after scores were used, and changes course if some students were harmed.

```{r pic2, echo=FALSE, fig.width=5.2, fig.height=3}
st <- data.frame(a = seq(90, -180, by = -90), l = c("Choose a test\nfor this use", "Give it fairly\n(consent, access)", "Report in\nplain language", "Watch the\nconsequences"), c = c(blue, green, orange, purple))
st$x <- cos(st$a * pi / 180) * 1.6; st$y <- sin(st$a * pi / 180) * 1.1
ggplot(st) + annotate("path", x = 1.6 * cos(seq(0, 2*pi, length.out = 100)), y = 1.1 * sin(seq(0, 2*pi, length.out = 100)), colour = grey, linewidth = 1.2, linetype = 2) +
  geom_label(aes(x, y, label = l, colour = c), family = "Comic Relief", size = 3.6, fill = "white", label.padding = unit(.45, "lines"), lineheight = .9) + scale_colour_identity() + coord_equal(xlim = c(-2.6, 2.6), ylim = c(-1.55, 1.55)) + void
```
:::
::::

<details class="check"><summary>Extended time on a test of processing speed: accommodation or modification?</summary><div>Modification: speed is the construct, so extra time changes what the score means.</div></details>
