# Shared look for every figure: the illustrated style of the Learn_Statistics book
library(ggplot2)
if (requireNamespace("ragg", quietly = TRUE)) knitr::opts_chunk$set(dev = "ragg_png")
cream <- "#fffdf3"; ink <- "#323232"
theme_set(theme_minimal(base_size = 17, base_family = "Comic Relief") +
  theme(panel.grid.minor = element_blank(), plot.background = element_rect(fill = cream, colour = NA),
        legend.position = "bottom"))
update_geom_defaults("text", list(family = "Comic Relief"))
update_geom_defaults("label", list(family = "Comic Relief"))
blue <- "#2f86b8"; orange <- "#e07b00"; green <- "#1f9d55"; grey <- "#9aa5b1"; purple <- "#8a4fd3"; red <- "#d64545"
lab <- function(x, y, label, colour = ink, size = 4.6, ...) annotate("text", x = x, y = y, label = label, colour = colour, family = "Comic Relief", size = size, ...)
arr <- function(x, y, xend, yend, colour = ink, curvature = 0.3, linetype = 2) annotate("curve", x = x, y = y, xend = xend, yend = yend, curvature = curvature, linetype = linetype, colour = colour, arrow = arrow(length = unit(.08, "in")))
sarr <- function(x, y, xend, yend, colour = ink, linewidth = .9) annotate("segment", x = x, y = y, xend = xend, yend = yend, colour = colour, linewidth = linewidth, arrow = arrow(length = unit(.09, "in"), type = "closed"))
box <- function(x, y, w, h, fill = "white", colour = ink, lw = 1) annotate("rect", xmin = x - w/2, xmax = x + w/2, ymin = y - h/2, ymax = y + h/2, fill = fill, colour = colour, linewidth = lw)
blob <- function(x, y, r, fill, colour = ink, n = 80) { t <- seq(0, 2*pi, length.out = n); annotate("polygon", x = x + r*cos(t), y = y + r*sin(t)*0.9, fill = fill, colour = colour, linewidth = 1) }
void <- theme_void(base_family = "Comic Relief") + theme(plot.background = element_rect(fill = cream, colour = NA))
