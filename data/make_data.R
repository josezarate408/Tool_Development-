# make_data.R
# Simulates the two invented data sets used throughout "Learn psychometrics by doing".
# Everything here is made up for teaching: the school district, the students and their answers.
# Run from the repository root:  Rscript data/make_data.R
#
#   data/raices_scale.csv      480 students x 16 Likert items (pilot of the Raíces MHL Scale) + other measures
#   data/raices_test.csv       the same students' answers (A-D) to the 12-item Raíces knowledge test
#   data/raices_test_key.csv   the answer key as it was printed (it contains one error on purpose)
#   data/raices_retest.csv     120 students who took the scale again two weeks later

set.seed(2026)
n <- 480

# ---- student background ----
id        <- sprintf("S%03d", 1:n)
grade     <- sample(9:12, n, replace = TRUE)
language  <- sample(c("English", "Spanish", "Both"), n, replace = TRUE, prob = c(.35, .30, .35))
gender    <- sample(c("Girl", "Boy", "Nonbinary"), n, replace = TRUE, prob = c(.49, .47, .04))
school    <- sample(c("Valle Verde HS", "Sierra Oeste HS"), n, replace = TRUE)

# ---- four correlated latent traits of culturally relevant mental health literacy ----
#   REC  recognizing signs of mental health concerns
#   HELP knowing where and how to get help
#   STIG stigma resistance (items are worded in the stigmatizing direction)
#   CULT connecting mental health to culture and family
Phi <- matrix(c(1, .45, .35, .40,
                .45, 1, .40, .45,
                .35, .40, 1, .30,
                .40, .45, .30, 1), 4, 4)
eta <- MASS::mvrnorm(n, mu = rep(0, 4), Sigma = Phi)
colnames(eta) <- c("REC", "HELP", "STIG", "CULT")

items <- data.frame(
  item   = c("rec1", "rec2", "rec3", "rec4", "help1", "help2", "help3", "help4",
             "stig1", "stig2", "stig3", "stig4", "cult1", "cult2", "cult3", "cult4"),
  factor = rep(c("REC", "HELP", "STIG", "CULT"), each = 4),
  load   = c(.75, .70, .72, .22,  .74, .70, .66, .62,  .72, .68, .70, .64,  .70, .74, .66, .60),
  sign   = c(1, 1, 1, 1,  1, 1, 1, 1,  -1, -1, -1, -1,  1, 1, 1, 1),
  shift  = c(.2, .1, .3, 0,  .1, -.2, 0, .2,  -.3, -.1, -.2, 0,  .1, .2, 0, .3)
)
cuts <- c(-1.25, -0.4, 0.45, 1.3)
likert <- function(z) 1 + findInterval(z, cuts)

X <- sapply(seq_len(nrow(items)), function(j) {
  f <- items$factor[j]; l <- items$load[j]
  z <- items$sign[j] * l * eta[, f] + sqrt(1 - l^2) * rnorm(n) + items$shift[j]
  # help3 ("I could book a counseling appointment through the school's online portal")
  # is harder for students whose home language is Spanish at the same level of HELP: uniform DIF
  if (items$item[j] == "help3") z <- z - .65 * (language == "Spanish")
  likert(z)
})
colnames(X) <- items$item

# ---- other measures used for validity evidence ----
help_intent   <- round(pmin(7, pmax(1, 4 + .9 * (.45 * eta[, "HELP"] + .25 * eta[, "STIG"] + .15 * eta[, "REC"] + .1 * eta[, "CULT"]) + rnorm(n, 0, 1))), 0)
social_desir  <- round(pmin(20, pmax(0, 10 + 3.5 * rnorm(n) + .3 * rnorm(n))), 0)  # unrelated by design
gpa           <- round(pmin(4, pmax(1.2, 2.9 + .55 * rnorm(n) + .05 * eta[, "REC"])), 2)
counselor_ref <- rbinom(n, 1, plogis(-2.2 + .8 * eta[, "HELP"] + .4 * eta[, "STIG"]))  # sought counseling by spring

scale_df <- data.frame(id, school, grade, gender, language, X, help_intent, social_desir, gpa, counselor_ref)

# ---- the 12-item knowledge test (A-D), 3PL-like generating model ----
know <- .6 * eta[, "REC"] + .4 * eta[, "HELP"] + sqrt(1 - .6^2 - .4^2 - 2 * .6 * .4 * .45) * rnorm(n)
know <- as.numeric(scale(know))
tst <- data.frame(
  item    = sprintf("q%02d", 1:12),
  true    = c("B", "D", "A", "C", "B", "A", "D", "C", "A", "B", "C", "D"),
  printed = c("B", "D", "A", "C", "B", "A", "C", "C", "A", "B", "C", "D"),  # q07 printed with the wrong key
  a       = c(1.3, 1.1, 1.5, 0.9, 1.2, 0.25, 1.4, 1.2, 1.0, 1.6, 1.1, 1.3),   # q06 barely discriminates
  b       = c(-2.6, -0.8, -0.3, 0.2, 0.5, 0.0, 0.4, 1.0, -1.0, 0.8, 1.6, -0.1), # q01 very easy, q11 hard
  g       = .2
)
opts <- c("A", "B", "C", "D")
resp <- sapply(seq_len(nrow(tst)), function(j) {
  p <- tst$g[j] + (1 - tst$g[j]) * plogis(1.7 * tst$a[j] * (know - tst$b[j]))
  correct <- runif(n) < p
  wrong <- setdiff(opts, tst$true[j])
  w <- matrix(1, n, 3)
  if (tst$item[j] == "q04") w[, 3] <- 0.03                      # one distractor almost nobody picks
  if (tst$item[j] == "q10") w[, which(wrong == "D")] <- exp(1.5 * know)  # a distractor that attracts strong students
  pick <- apply(w, 1, function(ww) sample(1:3, 1, prob = ww))
  ifelse(correct, tst$true[j], wrong[pick])
})
colnames(resp) <- tst$item
test_df <- data.frame(id, language, resp)

# ---- two-week retest of the scale for 120 students ----
rt <- sample(n, 120)
X2 <- sapply(seq_len(nrow(items)), function(j) {
  f <- items$factor[j]; l <- items$load[j]
  state <- eta[rt, f] * .92 + sqrt(1 - .92^2) * rnorm(120)   # traits drift a little in two weeks
  z <- items$sign[j] * l * state + sqrt(1 - l^2) * rnorm(120) + items$shift[j]
  if (items$item[j] == "help3") z <- z - .65 * (language[rt] == "Spanish")
  likert(z)
})
colnames(X2) <- items$item
retest_df <- data.frame(id = id[rt], X2)

write.csv(scale_df, "data/raices_scale.csv", row.names = FALSE)
write.csv(test_df, "data/raices_test.csv", row.names = FALSE)
write.csv(data.frame(item = tst$item, key = tst$printed), "data/raices_test_key.csv", row.names = FALSE)
write.csv(retest_df, "data/raices_retest.csv", row.names = FALSE)
cat("Wrote 4 files to data/\n")
