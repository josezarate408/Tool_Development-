# Learn Psychometrics by Doing

An interactive textbook in 30 chapters that takes you from first principles to advanced understanding of psychological and educational measurement. It is a sibling of the *Learn Statistics* and *Qualitative Knowledge* sites and works the same way.

| Part | Chapters | Topics |
|---|---|---|
| 1. Foundations and test construction | 1.1–1.5 | What measurement is, construct definition and blueprints, writing achievement and Likert-type items, expert review, cognitive interviews, piloting |
| 2. Item and test statistics | 2.1–2.4 | Test scores as data, item difficulty and discrimination, distractor analysis, item analysis for Likert scales, revising a test |
| 3. Reliability | 3.1–3.5 | Classical test theory, test–retest, alternate forms, split-half, α, KR-20, ω, SEM and score bands, difference scores, inter-rater reliability, generalizability theory |
| 4. Validity | 4.1–4.6 | The argument-based approach, content and response processes, EFA, CFA, relations to other variables, fairness, measurement invariance and DIF |
| 5. Interpreting standardized test results | 5.1–5.5 | Norms, derived scores, score reports, cut scores and screening, ethics and consequences |
| 6. Modern measurement theory | 6.1–6.5 | Why IRT, Rasch/2PL/3PL, polytomous IRT, information, CAT, linking, IRT DIF, and a capstone validity argument |

Each chapter is laid out like the companion *Learning Statistics with R* book (a Jupyter Book–style interface): plain-English explanations, numbered sections, figures made with R, live R code with its real output, a **worked example in every section** (a problem with step-by-step solution), a summary, a quiz ("Test yourself") and "Code it yourself" challenges that run R in the browser. Every chapter points to the matching chapter of Lynette Bikos's free textbook, [*ReCentering Psych Stats: Psychometrics*](https://lhbikos.github.io/ReC_Psychometrics/).

## Files

- Home page: `index.html`; chapters: `chapters/`; figures: `figures/`; search index: `search.json`
- Chapter sources: `book/src/*.Rmd` (text, R code, worked examples) and `book/src/*.extra.yml` (quiz and code challenges)
- Build: `python3 book/build.py` (all chapters) or `python3 book/build.py 3.3` (one chapter). Needs R with knitr, ggplot2, psych, GPArotation, lavaan, MASS, eRm, lme4 and patchwork, plus pandoc and Node (KaTeX in `book/node_modules`).
- Older interactive lessons (with simulations) remain in `lessons/` for reference.
- Case study: `case-study.html`; notebook: `notebook.html` (exports Markdown; backup/restore JSON)
- Practice data: `data/` (simulated with `data/make_data.R`; run `Rscript data/make_data.R` from the repository root to regenerate)

Progress is stored in the browser under keys starting with `pb-`, separate from the other sites.

All chapter text, the Raíces project and its data are original and invented for teaching. R output was produced with R 4.3 and the packages psych, GPArotation, lavaan, MASS, eRm and lme4; `mirt` code is shown for reference. 2PL and graded-response parameters are obtained from lavaan's categorical factor analysis, which is equivalent to normal-ogive IRT.

## Publish with GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)`. The site will be at `https://josezarate408.github.io/Tool_Development-/`.
