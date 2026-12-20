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

Each chapter reads like a book chapter: learning goals, an opening case, numbered sections marked *Foundations*, *Core* and *Going further*, simulations embedded where each idea is taught, real R output from the practice data, an exercise on the running **Raíces** project, a summary, key terms, a practice simulation, review questions, questions to think with, a write-to-learn prompt, and further reading. Every chapter points to the matching chapter of Lynette Bikos's free textbook, [*ReCentering Psych Stats: Psychometrics*](https://lhbikos.github.io/ReC_Psychometrics/).

Simulations include an observed = true + error explorer, live item analysis for a multiple-choice test and a Likert scale, an α explorer, score bands around cut scores, a score converter on the normal curve, κ vs percent agreement, a G-study/D-study planner, content validity ratios, scree plots with parallel analysis, rival CFA models, attenuation and range restriction, a DIF explorer, a screening simulator (sensitivity, specificity, predictive values), IRT item characteristic and information curves, graded response model category curves, and a short-form builder from an item bank.

## Files

- Home page: `index.html`
- Chapters: `lessons/` (each loads `assets/lesson.js`, `assets/lesson.css`, `assets/shell.js`)
- Case study: `case-study.html`; notebook: `notebook.html` (exports Markdown; backup/restore JSON)
- Practice data: `data/` (simulated with `data/make_data.R`; run `Rscript data/make_data.R` from the repository root to regenerate)

Progress is stored in the browser under keys starting with `pm-`, separate from the other two sites.

All chapter text, the Raíces project and its data are original and invented for teaching. R output was produced with R 4.3 and the packages psych, GPArotation, lavaan, MASS and eRm; `mirt` code is shown for reference.

## Publish with GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)`. The site will be at `https://josezarate408.github.io/Tool_Development-/`.
