# MT1002 Study Site — topic data file schema

Each topic is one file `data/tN-slug.js` that calls `registerTopic({...})`.
All HTML strings use String.raw`...` template literals. NEVER use a backtick (`) or the sequence `${` inside them.
Math is rendered by KaTeX auto-render: inline `\( ... \)`, display `\[ ... \]`. (Do NOT use $...$.)
Use standard KaTeX-supported LaTeX only (e.g. \sinh, \cosh, \operatorname{sech}, \operatorname{cosech}, \coth,
\sinh^{-1}, \begin{pmatrix}...\end{pmatrix}, \begin{vmatrix}, \begin{aligned}, \mathbf{i}, \sum_{n=1}^{\infty}, \lim_{x\to 0}).
Inside String.raw a single backslash is literal, so write LaTeX normally: String.raw`\( \frac{1}{2} \)`.

```js
registerTopic({
  id: 1,                         // order taught: 1 Hyperbolics, 2 Matrices, 3 Vectors, 4 Complex, 5 Proofs, 6 Seq&Series, 7 Limits, 8 ODEs
  slug: "hyperbolics",
  title: "Hyperbolic Functions & Integration",
  short: "Hyperbolics",
  notesFile: "MT1002HyperbolicFunctionsLectureNotes-2.pdf",
  intro: String.raw`<p>2–4 sentence overview of what the lecture notes cover and why it matters for the exam.</p>`,
  examFocus: [ String.raw`What the past papers repeatedly ask on this topic, concretely (e.g. "Derive d/dx sinh^{-1}x — asked Dec 24 & May 25").` ],
  sections: [                     // FOLLOW THE LECTURE NOTES' OWN ORDER AND HEADINGS. Teach only what is in the notes
    {                             // (plus anything strictly needed to do the tutorial/exam questions — flag that with class="aside").
      id: "1.1",
      title: "Definitions",
      html: String.raw`<p>Teaching text...</p>
        <div class="defn"><h4>Definition</h4><p>...</p></div>
        <div class="thm"><h4>Theorem / Identity / Result</h4><p>...</p></div>
        <div class="example"><h4>Example</h4><p>Problem</p><div class="working">step-by-step solution</div></div>
        <div class="method"><h4>Method / recipe</h4><ol><li>step</li></ol></div>
        <div class="pitfall"><h4>Common mistake</h4><p>...</p></div>
        <div class="aside"><h4>Not in the notes, but needed</h4><p>...</p></div>`
    }
  ],
  formulas: [ { name: "Definition of sinh", tex: String.raw`\sinh x = \frac{e^x - e^{-x}}{2}` } ],   // raw LaTeX, no delimiters
  flashcards: [ { front: String.raw`html (may contain \( \))`, back: String.raw`html` } ],           // 15–30 recall cards
  questions: [
    {
      id: "hyp-t1a",               // tutorial: <slug-prefix>-t<Q><part>; exam: dec24-5a, may25-8c, dec25-3b; drill: <prefix>-d1
      kind: "tutorial",            // "tutorial" | "exam" | "drill" (drill = your own extra exam-style question, use sparingly)
      source: "Tutorial Q1(a)",    // or "Dec 2024 Q5(a)", "May 2025 Q8(c)", "Dec 2025 Q3(b)"
      paper: null,                 // exam only: "dec24" | "may25" | "dec25"
      qnum: null,                  // exam only: question number on the paper, e.g. 5
      part: null,                  // exam only: "a", "b", "c(i)" ... as on the paper
      marks: null,                 // exam only: marks from the paper
      section: "1.1",              // the notes section that teaches this — used for "Review this" links
      difficulty: 1,               // 1 routine, 2 standard exam, 3 hard
      stem: String.raw`shared stem of a multi-part question (e.g. "Let A = ...") or "" `,
      prompt: String.raw`the question exactly as written on the sheet/paper (math in LaTeX)`,
      hints: [ String.raw`first nudge`, String.raw`stronger hint / which method` ],
      solution: String.raw`<p>Full step-by-step worked solution an examiner would give full marks for, with the reasoning stated.</p>`,
      answer: String.raw`short final answer, e.g. \( x = \ln(2+\sqrt3) \)`
    }
  ]
});
```

Rules
- Include EVERY tutorial question and part from the tutorial sheet (split parts into separate questions), and EVERY exam
  part for this topic from all three papers, transcribed faithfully (fix PDF-extraction garbling by reading the PDF).
- Solutions must be CORRECT. Verify every numerical/algebraic answer independently (e.g. with `node -e` numerical checks:
  differentiate numerically, integrate with a Riemann sum, multiply matrices, evaluate series partial sums, check ODE
  solutions by finite differences). Fix anything that fails.
- Teaching sections should be thorough enough that someone who has forgotten the material can relearn it from scratch,
  but stay inside the curriculum of the notes. Use the notes' examples where helpful (re-worked, not copied verbatim at length).
- Plain, precise, textbook tone. No emoji.
