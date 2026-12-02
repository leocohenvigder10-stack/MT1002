registerTopic({
  id: 5,
  slug: "proofs",
  title: "Proof & Induction",
  short: "Proofs",
  notesFile: "MT1002ProofSeriesLectureNotes.pdf",
  intro: String.raw`<p>Chapter 1 of the Proof and Series notes introduces the language of mathematical statements (implications, converses, equivalences) and five ways to prove or disprove them: direct proof, proof by contrapositive, proof by contradiction, proving "if and only if" statements, and counterexamples. It then develops proof by mathematical induction (including strong induction) with a run of worked examples, finishing with the geometric series and the binomial theorem.</p>
<p>Every past paper has a proof question of 6 marks: a short contrapositive or prove/disprove part (2–3 marks) and an induction part (3–4 marks). The marks are for <em>layout</em> as much as algebra, so this topic rewards learning the templates exactly.</p>`,
  examFocus: [
    String.raw`A short <strong>proof by contrapositive</strong> worth 2 marks: "if \(m^2-2m-5\) is odd then \(m\) is even" (Dec 24 Q3(a)); "if \(\beta\) is irrational then \(\alpha-\beta\) is irrational" (May 25 Q3(a)). You must write the contrapositive statement down explicitly, then prove it directly.`,
    String.raw`<strong>Prove or disprove</strong> a pair of implications about a quadratic inequality (Dec 25 Q7(a)): one is true (direct proof), its "converse-like" partner is false (give one specific counterexample and show it satisfies the hypothesis but not the conclusion).`,
    String.raw`<strong>Induction</strong> worth 3–4 marks every year: a matrix power \(A^n\) (Dec 24 Q3(b)), a recursively defined sequence \(x_{n+1}=2x_n+n\) (May 25 Q3(b)), a finite sum \(\sum_{i=1}^n i\cdot 2^i\) (Dec 25 Q7(b)). Marks are awarded for: stating \(P(n)\), base case, inductive hypothesis, an inductive step that <em>uses</em> the hypothesis and starts from one side, and a concluding sentence.`,
    String.raw`Dec 25 Q7 explicitly warns "you will lose marks if your answers are not clearly and logically presented" — never work backwards from the conclusion, never "prove" with a single example.`
  ],
  sections: [
    {
      id: "5.1",
      title: "Implications, converses and equivalence",
      html: String.raw`<p>Let \(H\) and \(C\) be mathematical statements, such as "\(x^2=4\)", "\(a\) is a whole number" or "\(y\gt x^2-4\)". The statement "\(H\) implies \(C\)" (or "if \(H\) then \(C\)") is an <strong>implication</strong>. \(H\) is the <strong>hypothesis</strong> and \(C\) the <strong>conclusion</strong>. The implication is true if, whenever \(H\) is true, \(C\) follows; it is false if \(H\) can be true while \(C\) is false.</p>
<p>For example "if \(x=3\) then \(x^2=9\)" is a valid implication; "if \(x=3\) then \(x^2=356\)" is not.</p>
<div class="defn"><h4>Ways of writing an implication</h4><p>\(H\) implies \(C\); \(\;H\Rightarrow C\); \(\;C\) is implied by \(H\); if \(H\) then \(C\); \(\;C\) if \(H\); \(\;C\) holds if \(H\) holds.</p></div>
<div class="defn"><h4>Definition (converse)</h4><p>The <strong>converse</strong> (or reverse direction) of "if \(H\) then \(C\)" is "if \(C\) then \(H\)".</p></div>
<div class="pitfall"><h4>Warning</h4><p>The converse of a true implication may or may not be true. "If \(x=3\) then \(x^2=9\)" is true, but its converse "if \(x^2=9\) then \(x=3\)" is false, since \(x=-3\) also satisfies \(x^2=9\).</p></div>
<div class="defn"><h4>Definition (equivalence)</h4><p>If both "if \(H\) then \(C\)" and its converse "if \(C\) then \(H\)" are true, then \(H\) and \(C\) are <strong>equivalent</strong>. Ways of writing this:</p>
<p>\(H\) implies \(C\) and \(C\) implies \(H\); \(\;H\Leftrightarrow C\); \(\;C\) if and only if \(H\); \(\;H\) is equivalent to \(C\); \(\;C\) iff \(H\); \(\;H\) is a necessary and sufficient condition for \(C\).</p></div>
<p>A result saying "the following are equivalent: \(A, B, C\)" means "\(A\) if and only if \(B\) if and only if \(C\)".</p>`
    },
    {
      id: "5.2",
      title: "Proof and what not to do",
      html: String.raw`<p>A <strong>proof</strong> of "if \(H\) then \(C\)" is a series of logical steps that starts with the hypothesis \(H\) and ends with the conclusion \(C\). Steps may use the hypotheses, definitions, earlier steps, previously proved results, or standard manipulation. You may instead prove any statement <em>logically equivalent</em> to the implication (this is what the contrapositive does).</p>
<div class="defn"><h4>Disproof</h4><p>A <strong>disproof</strong> of "if \(H\) then \(C\)" takes one of two forms:</p>
<ul><li>a <strong>counterexample</strong>: a single, specific object satisfying \(H\) but not \(C\) — this shows the implication is not <em>necessarily</em> true;</li>
<li>a proof of "if \(H\) then not \(C\)" — this shows the implication is <em>never</em> true.</li></ul></div>
<div class="pitfall"><h4>Warning 1: examples do not prove</h4><p>You cannot use a specific example to prove a statement is true. Checking that \(x=2\) satisfies \(x^2-3x+1=-1\lt 0\) and \(x\gt 0\) does not prove "if \(x^2-3x+1\lt 0\) then \(x\gt 0\)".</p></div>
<div class="pitfall"><h4>Warning 2: do not work backwards</h4><p>Do not assume the conclusion \(C\) and work backwards to something true like \(1=1\). That proves nothing. The conclusion should appear only at the very end of the proof.</p></div>
<div class="aside"><h4>Not in the notes, but needed: definitions you will use constantly</h4>
<ul><li>An integer \(n\) is <strong>even</strong> if \(n=2k\) for some integer \(k\); <strong>odd</strong> if \(n=2k+1\) for some integer \(k\). Every integer is exactly one of these.</li>
<li>An integer \(a\) is <strong>divisible by</strong> \(d\) (written \(d\mid a\)) if \(a=dk\) for some integer \(k\).</li>
<li>A real number \(x\) is <strong>rational</strong> if \(x=a/b\) with \(a,b\) integers and \(b\neq 0\) (and we may take \(\gcd(a,b)=1\), i.e. lowest terms). It is <strong>irrational</strong> if it is not rational.</li>
<li>Sums, differences and products of integers are integers; so sums, differences and products of rationals are rational (e.g. \(\frac ab-\frac cd=\frac{ad-bc}{bd}\), with \(bd\neq0\)).</li>
<li>If a prime \(p\) divides a product \(cd\), then \(p\mid c\) or \(p\mid d\).</li></ul></div>`
    },
    {
      id: "5.3",
      title: "Direct proof",
      html: String.raw`<p>In a <strong>direct proof</strong> you start from the hypothesis \(H\) and aim straight for the conclusion \(C\), using definitions and known results.</p>
<div class="example"><h4>Example 1.1</h4><p>Prove: if \(x^2-3x+1\lt 0\) then \(x\gt 0\).</p><div class="working">
<p>Assume \(x^2-3x+1\lt 0\). Rearranging, \(x^2+1\lt 3x\). Since \(x^2\ge 0\), we get \(1\le x^2+1\lt 3x\), so \(1\lt 3x\). Dividing by 3, \(x\gt \tfrac13\). Therefore \(x\gt 0\). \(\square\)</p></div></div>
<div class="example"><h4>Example 1.2</h4><p>Prove: the square of any odd integer is odd.</p><div class="working">
<p>Let \(n\) be odd, so \(n=2k+1\) for some integer \(k\). Then
\[n^2=(2k+1)^2=4k^2+4k+1=2(2k^2+2k)+1.\]
Since \(2k^2+2k\) is an integer, \(n^2\) has the form \(2m+1\) and so is odd. \(\square\)</p></div></div>
<p><strong>Notes.</strong> The steps of a direct proof need not be reversible: in Example 1.1, \(x\gt 0\) does not give \(x\gt \tfrac13\). Indeed the converse is false: \(x=\tfrac14\) gives \(\tfrac1{16}-\tfrac34+1=\tfrac3{16}\gt 0\) (a counterexample to the converse). If every step <em>is</em> reversible, the statement is an equivalence "\(H\) if and only if \(C\)".</p>
<div class="method"><h4>Exam layout: direct proof</h4><ol>
<li>Write "Assume \(H\)." (translate \(H\) into algebra using definitions, e.g. "\(n=2k+1\) for some integer \(k\)").</li>
<li>Manipulate, giving a reason for each step that is not pure algebra ("since \(x^2\ge0\)…").</li>
<li>Reach the exact form of \(C\) (e.g. "\(=2m+1\) where \(m=2k^2+2k\) is an integer").</li>
<li>Finish: "Therefore \(C\). \(\square\)"</li></ol></div>`
    },
    {
      id: "5.4",
      title: "Proof by contrapositive",
      html: String.raw`<div class="defn"><h4>Definition (contrapositive)</h4><p>The <strong>contrapositive</strong> of "if \(H\) then \(C\)" is "if not \(C\) then not \(H\)". The two statements are logically equivalent, so proving the contrapositive proves the original implication.</p></div>
<div class="example"><h4>Example 1.3</h4><p>Prove by contrapositive: if \(x^2-3x+1\lt 0\) then \(x\gt 0\).</p><div class="working">
<p>"Not \(C\)" is \(x\le 0\); "not \(H\)" is \(x^2-3x+1\ge0\). So the contrapositive is: <em>if \(x\le 0\) then \(x^2-3x+1\ge 0\)</em>.</p>
<p>Assume \(x\le0\). Then \(x^2\ge0\) (as \(x\) is real) and \(-3x\ge0\) (as \(x\le 0\)), and \(1\ge0\). Adding, \(x^2-3x+1\ge0\). \(\square\)</p></div></div>
<div class="example"><h4>Example 1.4</h4><p>Prove by contrapositive: the square of any odd integer is odd.</p><div class="working">
<p>Here \(H\) is "\(x\) is odd" and \(C\) is "\(x^2\) is odd". "Not \(C\)" is "\(x^2\) is even"; "not \(H\)" is "\(x\) is even". So the contrapositive is: <em>if \(x^2\) is even then \(x\) is even</em>.</p>
<p>Let \(x^2\) be even. Note \(x^2+x=x(x+1)\); one of \(x,x+1\) is even, so \(x(x+1)\) is even, and hence \(x^2+x\) is even. Then \(x=(x^2+x)-x^2\) is a difference of two even numbers, so \(x\) is even. \(\square\)</p>
<p>Compare with the direct proof in Example 1.2: the direct proof is cleaner. The contrapositive form ("\(x^2\) even \(\Rightarrow x\) even") is still very useful — it is exactly the fact needed to show \(\sqrt2\) is irrational.</p></div></div>
<div class="pitfall"><h4>Common mistakes</h4>
<ul><li><strong>Incomplete negation.</strong> The negation of \(x\gt 0\) is \(x\le 0\), not \(x\lt 0\) (that misses \(x=0\)). The negation of "\(x\) or \(y\) is irrational" is "\(x\) and \(y\) are both rational". The negation of "both \(m,n\) odd" is "at least one of \(m,n\) is even". Be especially careful with "for all" and "there exists".</li>
<li><strong>Forgetting to swap the order.</strong> "If not \(H\) then not \(C\)" is <em>not</em> the contrapositive (it is equivalent to the converse, and may be false). The contrapositive is "if not \(C\) then not \(H\)".</li>
<li><strong>Overusing it.</strong> Often a direct proof is simpler and less error-prone.</li></ul></div>
<div class="method"><h4>Exam layout: proof by contrapositive (2 marks)</h4><ol>
<li>Identify \(H\) and \(C\). Write: "The contrapositive is: if [not \(C\)] then [not \(H\)]." — this sentence usually earns the first mark.</li>
<li>"Assume [not \(C\)]." Translate with definitions (e.g. "\(m\) is odd, so \(m=2k+1\) for some integer \(k\)").</li>
<li>Direct proof down to [not \(H\)] in the exact required form.</li>
<li>"This proves the contrapositive, which is logically equivalent to the original statement. \(\square\)"</li></ol></div>`
    },
    {
      id: "5.5",
      title: "Proof by contradiction",
      html: String.raw`<p>To prove "if \(H\) then \(C\)" by <strong>contradiction</strong>, assume \(H\) <em>and</em> that \(C\) is false, then deduce something absurd. This shows \(C\) cannot be false when \(H\) holds.</p>
<div class="example"><h4>Example 1.5</h4><p>Prove by contradiction: if \(x^2-3x+1\lt 0\) then \(x\gt 0\).</p><div class="working">
<p>Assume \(x^2-3x+1\lt 0\), and suppose for a contradiction that \(x\le0\). Rearranging, \(x^2\lt 3x-1\le 3\cdot0-1=-1\). But \(x^2\ge0\) for every real \(x\) — a contradiction. Therefore \(x\gt 0\). \(\square\)</p></div></div>
<div class="example"><h4>Example 1.6</h4><p>Prove that \(\sqrt2\) is irrational.</p><div class="working">
<p>Suppose for a contradiction that \(\sqrt2\) is rational. Write \(\sqrt2=a/b\) with \(a,b\) integers, \(b\neq0\), \(\gcd(a,b)=1\).</p>
<p>Squaring, \(2=a^2/b^2\), so \(a^2=2b^2\) and \(a^2\) is even. Since the square of an odd number is odd (Example 1.2), \(a\) must be even (contrapositive). As \(\gcd(a,b)=1\), \(b\) is odd.</p>
<p>Write \(a=2k\). Then \(4k^2=2b^2\), so \(b^2=2k^2\) is even, and hence \(b\) is even. So \(b\) is both even and odd — a contradiction. Therefore \(\sqrt2\) is irrational. \(\square\)</p></div></div>
<div class="method"><h4>Exam layout: proof by contradiction</h4><ol>
<li>"Suppose, for a contradiction, that [not \(C\)]." State clearly <em>what</em> you are assuming, negated completely.</li>
<li>Translate with definitions (e.g. "\(\sqrt p=a/b\) in lowest terms").</li>
<li>Reason until you reach a statement that is clearly false or contradicts an assumption.</li>
<li>Point at it: "This contradicts … ." Then "Hence [C]. \(\square\)"</li></ol></div>
<div class="pitfall"><h4>Common mistake</h4><p>Assuming \(C\) is false, and then simply proving \(C\) directly from \(H\) without ever using the assumption. That is a direct proof in disguise; the "suppose for a contradiction" line was unnecessary. Use contradiction only when the assumption genuinely helps (irrationality, "there is no smallest…", etc.).</p></div>`
    },
    {
      id: "5.6",
      title: "Proving if and only if statements",
      html: String.raw`<p>"\(H\) if and only if \(C\)" is two results in one: "if \(H\) then \(C\)" (the <strong>forward</strong> direction, \(\Rightarrow\)) <em>and</em> "if \(C\) then \(H\)" (the <strong>reverse</strong> or converse direction, \(\Leftarrow\)).</p>
<div class="pitfall"><h4>Warning</h4><p>You must prove <strong>both</strong> directions. Proving just one is not enough. The order does not matter, and each direction may use any technique (direct, contrapositive, contradiction).</p></div>
<div class="example"><h4>Example 1.7</h4><p>Let \(m,n\) be integers. Prove \(mn\) is odd if and only if both \(m\) and \(n\) are odd.</p><div class="working">
<p><strong>(\(\Leftarrow\))</strong> Suppose \(m=2k+1\), \(n=2l+1\). Then \(mn=4kl+2k+2l+1=2(2kl+k+l)+1\), which is odd.</p>
<p><strong>(\(\Rightarrow\))</strong> Prove the contrapositive: "if at least one of \(m,n\) is even, then \(mn\) is even". (The negation of "both odd" is "at least one even", <em>not</em> "both even".) If \(m=2k\) then \(mn=2(kn)\) is even; if \(n=2l\) then \(mn=2(ml)\) is even. This covers every case. \(\square\)</p></div></div>
<p><strong>Notes.</strong> If a direct proof of one direction has reversible steps, you can reverse it for the other direction — but be careful: squaring, or taking trigonometric inverses, are not reversible. To prove "the following are equivalent: \(A,B,C\)" it suffices to prove the cycle \(A\Rightarrow B\), \(B\Rightarrow C\), \(C\Rightarrow A\).</p>
<div class="method"><h4>Exam layout: if and only if</h4><ol>
<li>Write two headings: "(\(\Rightarrow\)) Suppose \(H\). …" and "(\(\Leftarrow\)) Suppose \(C\). …".</li>
<li>Prove each direction separately with whatever technique is easiest; if using contrapositive for one direction, write that contrapositive out in words.</li>
<li>When splitting into cases (e.g. \(a=3k+1\) or \(a=3k+2\)), say why the cases are exhaustive.</li>
<li>Conclude: "Both directions hold, so \(H\) if and only if \(C\). \(\square\)"</li></ol></div>`
    },
    {
      id: "5.7",
      title: "Counterexamples",
      html: String.raw`<p>To show "if \(H\) then \(C\)" is <strong>false</strong>, give a counterexample. Counterexamples are only ever used to show a statement is <em>not</em> true.</p>
<div class="pitfall"><h4>Warning</h4><p>Use a <strong>specific</strong> example, not a general case. Every time you must write down: (1) the specific object, (2) a check that it satisfies the hypothesis \(H\), (3) a check that it does not satisfy the conclusion \(C\). One counterexample is enough — do not try to work generally.</p></div>
<div class="example"><h4>Example 1.8</h4><p>Statement: \(x^2-3x+1\gt 0\) for all \(x\gt 0\).</p><div class="working"><p>Let \(x=2\); then \(x\gt 0\). But \(2^2-3(2)+1=-1\lt 0\). So the statement is false.</p></div></div>
<div class="example"><h4>Example 1.9</h4><p>Statement: if \(n\) is a real number then \(n^2-n\ge0\).</p><div class="working"><p>Let \(n=\tfrac12\), a real number. Then \(n^2-n=\tfrac14-\tfrac12=-\tfrac14\lt 0\). So the statement is false.</p></div></div>
<div class="example"><h4>Example 1.10</h4><p>Statement: if \(A,B\) are real \(2\times2\) matrices with \(AB=0\) then \(A=0\) or \(B=0\).</p><div class="working"><p>Let \(A=\begin{pmatrix}1&0\\0&0\end{pmatrix}\), \(B=\begin{pmatrix}0&0\\0&1\end{pmatrix}\). Then
\[AB=\begin{pmatrix}1\cdot0+0\cdot0 & 1\cdot0+0\cdot1\\ 0\cdot0+0\cdot0 & 0\cdot0+0\cdot1\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix},\]
but neither \(A\) nor \(B\) is the zero matrix. So the statement is false.</p></div></div>
<div class="method"><h4>Exam layout: "prove or disprove"</h4><ol>
<li>First decide whether it is true: test a few values, sketch, or solve the inequality to see the true region.</li>
<li>If true: give a proof (direct/contrapositive/contradiction) — never just examples.</li>
<li>If false: "This statement is false. Counterexample: take \(x=\ldots\). Then [hypothesis holds, with computation]. But [conclusion fails, with computation]. Hence the statement is false."</li></ol></div>`
    },
    {
      id: "5.8",
      title: "Proof by induction",
      html: String.raw`<p>The natural numbers are \(\mathbb N=\{1,2,3,\dots\}\). Let \(P(n)\) be a statement about a natural number \(n\). To prove "\(P(n)\) is true for all \(n\ge n_0\)" we use <strong>mathematical induction</strong>, which has three parts.</p>
<div class="defn"><h4>The three steps</h4><ul>
<li><strong>Base step:</strong> prove \(P(n_0)\) is true (usually directly). For "all natural numbers \(n\)" the base case is \(P(1)\).</li>
<li><strong>Inductive hypothesis:</strong> "Assume \(P(k)\) is true for some natural number \(k\ge n_0\)." We use \(k\) (not \(n\)) because this is for <em>some</em> \(k\), while we are trying to prove the result for <em>all</em> \(n\). It <strong>must</strong> be used in the inductive step.</li>
<li><strong>Inductive step:</strong> prove "if \(P(k)\) is true then \(P(k+1)\) is true".</li></ul></div>
<p>Why it works: \(P(n_0)\) is true; so \(P(n_0+1)\) is true by the inductive step; so \(P(n_0+2)\); and so on — like a run of dominoes, where the first falls and each knocks over the next.</p>
<div class="defn"><h4>Strong induction</h4><p>In <strong>strong induction</strong> the inductive hypothesis is: "\(P(m)\) is true for <em>all</em> natural numbers \(m\le k\) (with \(m\ge n_0\)), where \(k\) is some natural number". You then prove \(P(k+1)\). It is logically equivalent to ordinary induction, and is used when \(P(k+1)\) depends on more than just \(P(k)\) — e.g. a recurrence \(x_{n+1}=5x_n-6x_{n-1}\) needing two earlier terms (then you need two base cases), or prime factorisation.</p></div>
<div class="pitfall"><h4>The most common mistake</h4><p>In the inductive step, do <strong>not</strong> assume \(P(k+1)\) is true and work down to \(0=0\) (or similar). To prove "LHS \(=\) RHS", start from <strong>one side</strong> (usually the left), use the inductive hypothesis, and manipulate until you reach the other side. The same applies in the base case: evaluate each side separately and observe they are equal.</p></div>
<p>It helps to write down what \(P(k+1)\) says before starting the step, as a target. The notes put it in a box to separate the target from the working:</p>
<p>\[\boxed{\text{Want: } P(k+1)}\]</p>
<div class="method"><h4>Exam layout: induction (what earns each mark)</h4><ol>
<li><strong>Statement.</strong> "Let \(P(n)\) be the statement: [formula]. We prove \(P(n)\) for all \(n\ge n_0\) by induction on \(n\)."</li>
<li><strong>Base case.</strong> "\(n=n_0\): LHS \(=\ldots\); RHS \(=\ldots\). These are equal, so \(P(n_0)\) is true." Compute both sides separately.</li>
<li><strong>Inductive hypothesis.</strong> "Assume \(P(k)\) is true for some \(k\ge n_0\), i.e. [write the formula with \(k\)]."</li>
<li><strong>Target.</strong> "We want to show \(P(k+1)\): [write the formula with \(k+1\), simplified]."</li>
<li><strong>Inductive step.</strong> Start from the LHS of \(P(k+1)\); split off the part that the hypothesis describes; write "by the inductive hypothesis" at the exact line you use it; simplify to the RHS of \(P(k+1)\).</li>
<li><strong>Conclusion.</strong> "So \(P(k)\Rightarrow P(k+1)\). Since \(P(n_0)\) is true, by the principle of mathematical induction \(P(n)\) is true for all \(n\ge n_0\). \(\square\)"</li></ol>
<p>Splitting off the hypothesis — the standard move for each common type:</p>
<ul><li><strong>Sum:</strong> \(\sum_{i=1}^{k+1}f(i)=\sum_{i=1}^{k}f(i)+f(k+1)\).</li>
<li><strong>Matrix power:</strong> \(A^{k+1}=A^kA\) (then multiply out).</li>
<li><strong>Recurrence:</strong> \(x_{k+1}=\) [recurrence in terms of \(x_k\)], then substitute the formula for \(x_k\).</li>
<li><strong>Divisibility:</strong> write the hypothesis as "\(f(k)=7m\) for some integer \(m\)", then rewrite \(f(k+1)\) as (multiple of \(f(k)\)) \(+\) (obvious multiple of 7).</li>
<li><strong>Derivative:</strong> \(\frac{d^{k+1}}{dx^{k+1}}g=\frac{d}{dx}\left(\frac{d^k}{dx^k}g\right)\).</li>
<li><strong>Product / power:</strong> \((\ldots)^{k+1}=(\ldots)^k(\ldots)\).</li>
<li><strong>Inequality:</strong> start from the \(k+1\) side, use the hypothesis to get a \(\lt \) or \(\le\), then show the remaining expression is at most (or at least) the target.</li></ul></div>`
    },
    {
      id: "5.9",
      title: "Examples of induction",
      html: String.raw`<p>Each proof below is laid out in the structured fashion: statement, base step, inductive hypothesis, inductive step, conclusion.</p>
<div class="example"><h4>Example 1.11</h4><p>Prove \(1+2+\cdots+n=\dfrac{n(n+1)}{2}\) for all natural numbers \(n\).</p><div class="working">
<p>Let \(P(n)\) be this equality.</p>
<p><strong>Base case \(P(1)\):</strong> RHS \(=\frac{1\cdot2}{2}=1=\) LHS. So \(P(1)\) is true.</p>
<p><strong>Inductive hypothesis:</strong> assume \(1+2+\cdots+k=\frac{k(k+1)}2\) for some natural number \(k\).</p>
<p><strong>Inductive step:</strong> want \(1+2+\cdots+k+(k+1)=\frac{(k+1)(k+2)}2\). Starting from the LHS and using the inductive hypothesis,
\[1+\cdots+k+(k+1)=\frac{k(k+1)}2+(k+1)=\frac{k(k+1)+2(k+1)}2=\frac{(k+1)(k+2)}2,\]
which is \(P(k+1)\).</p>
<p><strong>Conclusion:</strong> \(P(1)\) holds and \(P(k)\Rightarrow P(k+1)\), so \(P(n)\) holds for all natural numbers \(n\) by induction. \(\square\)</p></div></div>
<div class="example"><h4>Example 1.12</h4><p>Prove \(1^2+2^2+\cdots+n^2=\dfrac{n(n+1)(2n+1)}6\) for all \(n\in\mathbb N\).</p><div class="working">
<p><strong>Base:</strong> RHS at \(n=1\) is \(\frac{1\cdot2\cdot3}{6}=1=1^2\).</p>
<p><strong>Hypothesis:</strong> \(1^2+\cdots+k^2=\frac{k(k+1)(2k+1)}6\) for some \(k\in\mathbb N\).</p>
<p><strong>Step:</strong> want \(1^2+\cdots+(k+1)^2=\frac{(k+1)(k+2)(2k+3)}6\). By the hypothesis,
\[1^2+\cdots+k^2+(k+1)^2=\frac{k(k+1)(2k+1)+6(k+1)^2}{6}=\frac{(k+1)\left(2k^2+7k+6\right)}{6}=\frac{(k+1)(k+2)(2k+3)}{6}.\]</p>
<p>Hence true for all \(n\) by induction. \(\square\)</p>
<p>Note: you may go from the LHS to the RHS of \(P(k+1)\) in any valid way, but you must say where the inductive hypothesis is used.</p></div></div>
<div class="example"><h4>Example 1.13</h4><p>Prove \(1\cdot1!+2\cdot2!+\cdots+n\cdot n!=(n+1)!-1\). (No range is given, so assume "for all natural numbers \(n\)".)</p><div class="working">
<p><strong>Base:</strong> RHS \(=2!-1=1=1\cdot1!\).</p>
<p><strong>Hypothesis:</strong> \(1\cdot1!+\cdots+k\cdot k!=(k+1)!-1\).</p>
<p><strong>Step:</strong> by the hypothesis,
\[1\cdot1!+\cdots+k\cdot k!+(k+1)(k+1)!=(k+1)!-1+(k+1)(k+1)!=(k+2)(k+1)!-1=(k+2)!-1.\]
This is \(P(k+1)\); true for all \(n\) by induction. \(\square\)</p></div></div>
<div class="example"><h4>Example 1.14</h4><p>Prove a set with \(n\) elements has exactly \(2^n\) subsets (the set of all subsets is the <strong>power set</strong>).</p><div class="working">
<p><strong>Base:</strong> a one-element set \(X\) has subsets \(\emptyset\) and \(X\): \(2=2^1\).</p>
<p><strong>Hypothesis:</strong> every set of \(k\) elements has exactly \(2^k\) subsets.</p>
<p><strong>Step:</strong> let \(X=\{x_1,\dots,x_{k+1}\}\) and \(X'=\{x_1,\dots,x_k\}\). Subsets of \(X\) either do not contain \(x_{k+1}\) (these are exactly the subsets of \(X'\): \(2^k\) of them by the hypothesis) or do contain it (these are \(A\cup\{x_{k+1}\}\) for distinct subsets \(A\) of \(X'\): another \(2^k\)). Total \(2^k+2^k=2^{k+1}\). True for all \(n\) by induction. \(\square\)</p></div></div>
<div class="example"><h4>Example 1.15 (inequality, base case not 1)</h4><p>Prove \(2^n\lt n!\) for all \(n\ge4\).</p><div class="working">
<p><strong>Base \(P(4)\):</strong> \(2^4=16\lt 24=4!\).</p>
<p><strong>Hypothesis:</strong> \(2^k\lt k!\) for some \(k\ge4\).</p>
<p><strong>Step:</strong> want \(2^{k+1}\lt (k+1)!\). Since \(k\ge4\), \(k+1\ge2\), so
\[2^{k+1}=2\cdot2^k\le(k+1)\cdot2^k\lt (k+1)\cdot k!=(k+1)!,\]
using the inductive hypothesis at the strict inequality. So \(P(k+1)\) holds, and \(P(n)\) is true for all \(n\ge4\) by induction. \(\square\)</p></div></div>
<div class="example"><h4>Example 1.16 (strong induction)</h4><p>Prove every natural number \(n\gt 1\) has a prime factorisation.</p><div class="working">
<p><strong>Base \(P(2)\):</strong> 2 is prime, so it is its own prime factorisation.</p>
<p><strong>Strong hypothesis:</strong> assume \(P(m)\) holds for all \(1\lt m\le k\).</p>
<p><strong>Step:</strong> if \(k+1\) is prime we are done. Otherwise \(k+1=m_1m_2\) with \(1\lt m_1,m_2\lt k+1\), i.e. \(m_1,m_2\le k\). By the hypothesis \(m_1=p_1\cdots p_i\) and \(m_2=q_1\cdots q_j\) are products of primes, so \(k+1=p_1\cdots p_iq_1\cdots q_j\) is a prime factorisation. True for all \(n\gt 1\) by strong induction. \(\square\)</p>
<p>(Ordinary induction cannot work here: the factorisation of \(k\) says nothing about that of \(k+1\). This is half of the Fundamental Theorem of Arithmetic.)</p></div></div>
<div class="aside"><h4>Not in the notes, but needed: the exam's favourite induction types</h4>
<p><strong>Matrix powers</strong> (Dec 24). Prove \(\begin{pmatrix}1&1\\0&1\end{pmatrix}^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}\) for \(n\ge1\).</p>
<div class="working"><p>Base: \(n=1\) both sides are \(\begin{pmatrix}1&1\\0&1\end{pmatrix}\). Hypothesis: \(A^k=\begin{pmatrix}1&k\\0&1\end{pmatrix}\). Step: \(A^{k+1}=A^kA=\begin{pmatrix}1&k\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&1+k\\0&1\end{pmatrix}\), which is \(P(k+1)\). Conclude by induction.</p></div>
<p><strong>Recursively defined sequences</strong> (May 25, Tutorial Q11). The inductive step always begins "\(x_{k+1}=\) [recurrence] \(=\) [substitute hypothesis]". If the recurrence uses two previous terms, use strong induction with two base cases.</p>
<p><strong>Divisibility</strong> (Tutorial Q7). Hypothesis "\(f(k)=dm\) for some integer \(m\)"; rewrite \(f(k+1)\) to contain \(f(k)\).</p></div>`
    },
    {
      id: "5.10",
      title: "Two nice theorems: geometric series and the binomial theorem",
      html: String.raw`<div class="thm"><h4>Theorem 1.17 (sum of a geometric series)</h4><p>For any real \(a\neq1\) and all \(n\ge1\),
\[a+a^2+\cdots+a^n=a\cdot\frac{1-a^n}{1-a}.\]</p></div>
<div class="example"><h4>Proof</h4><div class="working">
<p><strong>Base \(n=1\):</strong> RHS \(=a\cdot\frac{1-a}{1-a}=a=\) LHS.</p>
<p><strong>Hypothesis:</strong> \(a+\cdots+a^k=a\cdot\frac{1-a^k}{1-a}\).</p>
<p><strong>Step:</strong> want \(a+\cdots+a^{k+1}=a\cdot\frac{1-a^{k+1}}{1-a}\). By the hypothesis,
\[a+\cdots+a^k+a^{k+1}=\frac{a-a^{k+1}}{1-a}+\frac{a^{k+1}(1-a)}{1-a}=\frac{a-a^{k+1}+a^{k+1}-a^{k+2}}{1-a}=\frac{a-a^{k+2}}{1-a}=a\cdot\frac{1-a^{k+1}}{1-a}.\]
True for all \(n\ge1\) by induction. \(\square\)</p></div></div>
<div class="thm"><h4>Theorem 1.18 (binomial theorem)</h4><p>For all \(n\ge1\),
\[(x+y)^n=\sum_{k=0}^{n}\binom nk x^{n-k}y^k=x^n+\binom n1x^{n-1}y+\binom n2x^{n-2}y^2+\cdots+y^n,\qquad \binom nk=\frac{n!}{k!\,(n-k)!}.\]
The proof uses <strong>Pascal's identity</strong> \(\displaystyle\binom mk+\binom m{k-1}=\binom{m+1}k\), which follows from the definition.</p></div>
<div class="example"><h4>Proof (sketch of the key step)</h4><div class="working">
<p>Since \(k\) is already used inside the sum, induct on \(n\) using the letter \(m\) for the hypothesis — that is perfectly fine.</p>
<p><strong>Base \(n=1\):</strong> \(\binom10x+\binom11y=x+y\).</p>
<p><strong>Hypothesis:</strong> \((x+y)^m=\sum_{k=0}^m\binom mk x^{m-k}y^k\).</p>
<p><strong>Step:</strong> \((x+y)^{m+1}=(x+y)(x+y)^m\). By the hypothesis this is
\[\sum_{k=0}^m\binom mk x^{m+1-k}y^k+\sum_{k=0}^m\binom mk x^{m-k}y^{k+1}.\]
Relabel the second sum (\(k\to k-1\)) to run from \(k=1\) to \(m+1\): \(\sum_{k=1}^{m+1}\binom m{k-1}x^{(m+1)-k}y^k\). Separating the \(k=0\) term of the first sum and the \(k=m+1\) term of the second, and combining the rest with Pascal's identity:
\[\binom m0x^{m+1}+\sum_{k=1}^m\binom{m+1}k x^{(m+1)-k}y^k+\binom mm y^{m+1}=\sum_{k=0}^{m+1}\binom{m+1}kx^{(m+1)-k}y^k,\]
using \(\binom m0=\binom{m+1}0=1=\binom mm=\binom{m+1}{m+1}\). This is \(P(m+1)\). \(\square\)</p></div></div>
<p>Sigma notation makes the inductive step much cleaner; do not be afraid to use it.</p>`
    },
    {
      id: "5.11",
      title: "Final advice and full-marks layouts",
      html: String.raw`<p>The notes end with four pieces of advice:</p>
<ul><li><strong>Keep it simple.</strong> Contradiction and contrapositive are shiny new tools, but a direct proof is often enough. (Unless the question says "using the contrapositive" — then you must.)</li>
<li><strong>A good proof is a mixture of words and symbols.</strong> Symbols give precision; words ("since", "by the inductive hypothesis", "therefore") show your reasoning. Neither alone is good enough.</li>
<li><strong>Always check your work.</strong> Ask "why?" at every step. Only assume definitions, proven results and the hypothesis — never the conclusion. Make sure your last line really is the statement you were asked to prove.</li>
<li><strong>Practice, practice, practice.</strong></li></ul>
<div class="method"><h4>One-page summary: what to write for each proof type</h4>
<p><strong>Direct.</strong> "Assume \(H\)." … reasons … "Therefore \(C\). \(\square\)"</p>
<p><strong>Contrapositive.</strong> "The contrapositive of the statement is: if [not \(C\)] then [not \(H\)]. Assume [not \(C\)]." … "Hence [not \(H\)]. Since the contrapositive is logically equivalent to the original statement, the result follows. \(\square\)"</p>
<p><strong>Contradiction.</strong> "Suppose, for a contradiction, that [not \(C\)]." … "This contradicts [fact]. Hence \(C\). \(\square\)"</p>
<p><strong>If and only if.</strong> "(\(\Rightarrow\)) …" and "(\(\Leftarrow\)) …", each a complete proof. "Both directions hold. \(\square\)"</p>
<p><strong>Counterexample.</strong> "False. Take [specific value]. Then [\(H\) holds: show it]. But [\(C\) fails: show it]."</p>
<p><strong>Induction.</strong> "Let \(P(n)\) be …" / "Base case" / "Inductive hypothesis: assume \(P(k)\) for some \(k\ge n_0\)" / "Want \(P(k+1)\): …" / step starting from one side, flagging "by the inductive hypothesis" / "Hence by mathematical induction \(P(n)\) holds for all \(n\ge n_0\). \(\square\)"</p></div>
<div class="pitfall"><h4>Mark-losers seen on proof questions</h4>
<ul><li>Not writing the contrapositive statement down explicitly before proving it.</li>
<li>Negating wrongly (\(\gt \) becomes \(\le\), "or" becomes "and").</li>
<li>Using a numerical example as a "proof".</li>
<li>In induction: writing \(P(k+1)\), manipulating both sides and reaching \(0=0\); never saying where the hypothesis is used; omitting the conclusion sentence; starting at the wrong base case.</li>
<li>Writing "Let \(n=k\)" instead of "Assume \(P(k)\) is true for some \(k\)".</li></ul></div>`
    }
  ],
  formulas: [
    { name: "Implication / converse / contrapositive", tex: String.raw`H\Rightarrow C;\quad \text{converse: } C\Rightarrow H;\quad \text{contrapositive: } \neg C\Rightarrow \neg H\ (\equiv H\Rightarrow C)` },
    { name: "If and only if", tex: String.raw`H\Leftrightarrow C \iff (H\Rightarrow C)\ \text{and}\ (C\Rightarrow H)` },
    { name: "Even / odd", tex: String.raw`n \text{ even} \iff n=2k,\qquad n\text{ odd}\iff n=2k+1\quad(k\in\mathbb Z)` },
    { name: "Rational", tex: String.raw`x\in\mathbb Q \iff x=\frac ab,\ a,b\in\mathbb Z,\ b\neq 0,\ \gcd(a,b)=1` },
    { name: "Principle of induction", tex: String.raw`P(n_0)\ \text{and}\ \big(P(k)\Rightarrow P(k+1)\ \forall k\ge n_0\big)\ \Longrightarrow\ P(n)\ \forall n\ge n_0` },
    { name: "Sum of first \\(n\\) integers", tex: String.raw`\sum_{i=1}^n i=\frac{n(n+1)}{2}` },
    { name: "Sum of first \\(n\\) squares", tex: String.raw`\sum_{i=1}^n i^2=\frac{n(n+1)(2n+1)}{6}` },
    { name: "Factorial sum", tex: String.raw`\sum_{i=1}^n i\cdot i!=(n+1)!-1` },
    { name: "Geometric series", tex: String.raw`a+a^2+\cdots+a^n=a\cdot\frac{1-a^n}{1-a}\quad(a\neq1)` },
    { name: "Binomial theorem", tex: String.raw`(x+y)^n=\sum_{k=0}^{n}\binom nk x^{n-k}y^k,\qquad \binom nk=\frac{n!}{k!(n-k)!}` },
    { name: "Pascal's identity", tex: String.raw`\binom mk+\binom m{k-1}=\binom{m+1}k` },
    { name: "Dec 24 matrix power", tex: String.raw`\begin{pmatrix}2&1\\0&2\end{pmatrix}^n=\begin{pmatrix}2^n&n2^{n-1}\\0&2^n\end{pmatrix}` },
    { name: "Dec 25 sum", tex: String.raw`\sum_{i=1}^n i\cdot2^i=2^{n+1}(n-1)+2` }
  ],
  flashcards: [
    { front: String.raw`What is the converse of "if \(H\) then \(C\)"?`, back: String.raw`"If \(C\) then \(H\)". It need not be true when the original is.` },
    { front: String.raw`What is the contrapositive of "if \(H\) then \(C\)"? Is it equivalent?`, back: String.raw`"If not \(C\) then not \(H\)". Yes — logically equivalent to the original.` },
    { front: String.raw`Is "if not \(H\) then not \(C\)" equivalent to "if \(H\) then \(C\)"?`, back: String.raw`No. It is equivalent to the <em>converse</em> "if \(C\) then \(H\)".` },
    { front: String.raw`What must you prove for "\(H\) if and only if \(C\)"?`, back: String.raw`Both directions: \(H\Rightarrow C\) and \(C\Rightarrow H\).` },
    { front: String.raw`How do you prove "the following are equivalent: \(A,B,C\)"?`, back: String.raw`Prove the cycle \(A\Rightarrow B\), \(B\Rightarrow C\), \(C\Rightarrow A\).` },
    { front: String.raw`Negate "\(x\gt 0\)".`, back: String.raw`\(x\le 0\) (not \(x\lt 0\) — that misses \(x=0\)).` },
    { front: String.raw`Negate "\(x\) or \(y\) is irrational".`, back: String.raw`"\(x\) and \(y\) are both rational".` },
    { front: String.raw`Negate "both \(m\) and \(n\) are odd".`, back: String.raw`"At least one of \(m,n\) is even" (not "both even").` },
    { front: String.raw`Three things a counterexample must show.`, back: String.raw`A specific object; that it satisfies the hypothesis \(H\); that it fails the conclusion \(C\).` },
    { front: String.raw`Can an example prove a statement true?`, back: String.raw`No. Specific examples can only <em>disprove</em> (as counterexamples).` },
    { front: String.raw`Outline of proof by contradiction.`, back: String.raw`Assume \(H\) and suppose for a contradiction that \(C\) is false; deduce something absurd; state the contradiction; conclude \(C\).` },
    { front: String.raw`Key steps in proving \(\sqrt2\) irrational.`, back: String.raw`Suppose \(\sqrt2=a/b\) in lowest terms; \(a^2=2b^2\Rightarrow a\) even, \(a=2k\Rightarrow b^2=2k^2\Rightarrow b\) even; contradicts lowest terms.` },
    { front: String.raw`The three steps of induction.`, back: String.raw`Base step \(P(n_0)\); inductive hypothesis "assume \(P(k)\) for some \(k\ge n_0\)"; inductive step \(P(k)\Rightarrow P(k+1)\). Then a conclusion sentence.` },
    { front: String.raw`Most common induction mistake?`, back: String.raw`Assuming \(P(k+1)\) and working both sides down to \(0=0\). Start from one side of \(P(k+1)\), use the hypothesis, reach the other side.` },
    { front: String.raw`What is strong induction's hypothesis?`, back: String.raw`"\(P(m)\) is true for all \(m\) with \(n_0\le m\le k\)". Used when \(P(k+1)\) depends on several earlier cases.` },
    { front: String.raw`Recurrence \(x_{n+1}=5x_n-6x_{n-1}\): how many base cases?`, back: String.raw`Two (\(n=1\) and \(n=2\)), with a strong inductive hypothesis covering \(k\) and \(k-1\).` },
    { front: String.raw`Standard first move in an induction step for \(A^{k+1}\)?`, back: String.raw`\(A^{k+1}=A^kA\), substitute the hypothesis for \(A^k\), then multiply out.` },
    { front: String.raw`Standard move for a divisibility induction, e.g. \(7\mid 9^n-2^n\)?`, back: String.raw`Hypothesis \(9^k-2^k=7m\). Then \(9^{k+1}-2^{k+1}=9(9^k-2^k)+7\cdot2^k=7(9m+2^k)\).` },
    { front: String.raw`Why does \(2^n\lt n!\) start at \(n=4\)?`, back: String.raw`It fails for \(n=1,2,3\) (\(2\gt 1\), \(4\gt 2\), \(8\gt 6\)); \(2^4=16\lt 24\). The base case is the first value claimed.` },
    { front: String.raw`Geometric series formula proved in the notes.`, back: String.raw`\(a+a^2+\cdots+a^n=a\frac{1-a^n}{1-a}\), \(a\neq1\).` },
    { front: String.raw`Pascal's identity.`, back: String.raw`\(\binom mk+\binom m{k-1}=\binom{m+1}k\).` },
    { front: String.raw`Definition of rational number (as used in the tutorial).`, back: String.raw`\(x=a/b\) with \(a,b\in\mathbb Z\), \(b\neq0\), \(\gcd(a,b)=1\).` },
    { front: String.raw`Why is \(\alpha-\beta\) rational if \(\alpha,\beta\) are rational?`, back: String.raw`\(\frac ab-\frac cd=\frac{ad-bc}{bd}\), integer over non-zero integer.` },
    { front: String.raw`Bernoulli's inequality (tutorial).`, back: String.raw`\((1+x)^n\gt 1+nx\) for \(x\gt 0\), \(n\ge2\).` },
    { front: String.raw`AM–GM inequality.`, back: String.raw`\((a_1\cdots a_m)^{1/m}\le\frac1m(a_1+\cdots+a_m)\) for positive reals.` }
  ],
  questions: [
    // ---------------- Tutorial Q1 ----------------
    {
      id: "prf-t1a", kind: "tutorial", source: "Tutorial Q1(a)", paper: null, qnum: null, part: null, marks: null,
      section: "5.4", difficulty: 1,
      stem: String.raw`Throughout, you may assume that any rational number can be written as \(a/b\) where \(a,b\) are integers, \(b\) is non-zero, and \(\gcd(a,b)=1\). Using proof by contrapositive, prove the following statements.`,
      prompt: String.raw`If \(x\) is irrational, then \(-x\) is also irrational.`,
      hints: [String.raw`Negate both parts: what is "not (\(-x\) irrational)"?`, String.raw`Contrapositive: if \(-x\) is rational then \(x\) is rational. Write \(-x=a/b\).`],
      solution: String.raw`<p><strong>Contrapositive.</strong> The contrapositive of the statement is: <em>if \(-x\) is rational, then \(x\) is rational.</em></p>
<p>Assume \(-x\) is rational, so \(-x=a/b\) for integers \(a,b\) with \(b\neq0\). Then \(x=\dfrac{-a}{b}\). Since \(-a\) is an integer and \(b\) is a non-zero integer, \(x\) is rational.</p>
<p>This proves the contrapositive, which is logically equivalent to the original statement. Hence if \(x\) is irrational then \(-x\) is irrational. \(\square\)</p>`,
      answer: String.raw`Contrapositive: \(-x=a/b\Rightarrow x=(-a)/b\) rational.`
    },
    {
      id: "prf-t1b", kind: "tutorial", source: "Tutorial Q1(b)", paper: null, qnum: null, part: null, marks: null,
      section: "5.4", difficulty: 1,
      stem: String.raw`Using proof by contrapositive, prove the following statements.`,
      prompt: String.raw`Let \(k\) be a non-zero integer. If \(x\) is irrational, then \(kx\) is irrational.`,
      hints: [String.raw`Contrapositive: if \(kx\) is rational, then \(x\) is rational.`, String.raw`Write \(kx=a/b\) and divide by \(k\); why is \(kb\neq 0\)?`],
      solution: String.raw`<p><strong>Contrapositive.</strong> With \(k\) a fixed non-zero integer, the contrapositive is: <em>if \(kx\) is rational, then \(x\) is rational.</em></p>
<p>Assume \(kx\) is rational: \(kx=a/b\) with \(a,b\in\mathbb Z\), \(b\neq0\). Since \(k\neq0\) we may divide by \(k\):
\[x=\frac{a}{kb}.\]
Here \(a\) is an integer and \(kb\) is an integer which is non-zero because \(k\neq0\) and \(b\neq0\). So \(x\) is rational.</p>
<p>The contrapositive holds, so the original statement holds. \(\square\)</p>`,
      answer: String.raw`\(kx=a/b\Rightarrow x=a/(kb)\), \(kb\neq0\), so \(x\) rational.`
    },
    {
      id: "prf-t1c", kind: "tutorial", source: "Tutorial Q1(c)", paper: null, qnum: null, part: null, marks: null,
      section: "5.4", difficulty: 2,
      stem: String.raw`Using proof by contrapositive, prove the following statements.`,
      prompt: String.raw`If \(x\) and \(y\) are real numbers such that \(xy\) is irrational, then \(x\) or \(y\) is irrational.`,
      hints: [String.raw`The negation of "\(x\) or \(y\) is irrational" is "both \(x\) and \(y\) are rational".`, String.raw`Contrapositive: if \(x,y\) are both rational then \(xy\) is rational.`],
      solution: String.raw`<p><strong>Contrapositive.</strong> The negation of "\(x\) or \(y\) is irrational" is "\(x\) and \(y\) are both rational"; the negation of "\(xy\) is irrational" is "\(xy\) is rational". So the contrapositive is: <em>if \(x\) and \(y\) are both rational, then \(xy\) is rational.</em></p>
<p>Assume \(x=a/b\) and \(y=c/d\) with \(a,b,c,d\in\mathbb Z\), \(b,d\neq0\). Then
\[xy=\frac{ac}{bd},\]
where \(ac\) is an integer and \(bd\) is a non-zero integer. So \(xy\) is rational.</p>
<p>This proves the contrapositive, hence the original statement. \(\square\)</p>`,
      answer: String.raw`Contrapositive: \(x,y\in\mathbb Q\Rightarrow xy=\frac{ac}{bd}\in\mathbb Q\).`
    },
    // ---------------- Tutorial Q2 ----------------
    {
      id: "prf-t2a", kind: "tutorial", source: "Tutorial Q2(a)", paper: null, qnum: null, part: null, marks: null,
      section: "5.5", difficulty: 1,
      stem: String.raw`Using proof by contradiction, prove the following statements:`,
      prompt: String.raw`There is no smallest positive rational number.`,
      hints: [String.raw`Suppose there is a smallest positive rational \(r\).`, String.raw`Consider \(r/2\).`],
      solution: String.raw`<p>Suppose, for a contradiction, that there is a smallest positive rational number \(r\). Write \(r=a/b\) with \(a,b\in\mathbb Z\), \(b\neq0\).</p>
<p>Consider \(s=\dfrac r2=\dfrac{a}{2b}\). Since \(a\) is an integer and \(2b\) is a non-zero integer, \(s\) is rational. Since \(r\gt 0\), \(s=r/2\gt 0\), so \(s\) is a positive rational. But \(s=r/2\lt r\) (as \(r\gt 0\)).</p>
<p>So \(s\) is a positive rational number smaller than \(r\), contradicting the assumption that \(r\) is the smallest. Hence there is no smallest positive rational number. \(\square\)</p>`,
      answer: String.raw`If \(r\) were smallest, \(r/2\) is a smaller positive rational — contradiction.`
    },
    {
      id: "prf-t2b", kind: "tutorial", source: "Tutorial Q2(b)", paper: null, qnum: null, part: null, marks: null,
      section: "5.5", difficulty: 2,
      stem: String.raw`Using proof by contradiction, prove the following statements. Hint: modify the proof for irrationality of \(\sqrt2\) in the lecture notes. In addition, you may use the fact that if \(q\) is a prime number that divides \(cd\) (with \(c,d\in\mathbb Z\)), then either \(q\) divides \(c\) or \(q\) divides \(d\).`,
      prompt: String.raw`If \(p\) is a prime number, then \(\sqrt p\) is irrational.`,
      hints: [String.raw`Suppose \(\sqrt p=a/b\) in lowest terms, so \(pb^2=a^2\).`, String.raw`Use the prime-divisor fact on \(a^2=a\cdot a\) to get \(p\mid a\); then show \(p\mid b\).`],
      solution: String.raw`<p>Let \(p\) be prime. Suppose, for a contradiction, that \(\sqrt p\) is rational. Write \(\sqrt p=a/b\) with \(a,b\in\mathbb Z\), \(b\neq0\), and \(\gcd(a,b)=1\).</p>
<p>Squaring: \(p=a^2/b^2\), so \(a^2=pb^2\). Hence \(p\) divides \(a^2=a\cdot a\). By the given fact (with \(c=d=a\)), \(p\mid a\). Write \(a=pc\) for some integer \(c\).</p>
<p>Then \(p^2c^2=pb^2\), so \(b^2=pc^2\). Hence \(p\mid b^2=b\cdot b\), and by the same fact \(p\mid b\).</p>
<p>So \(p\) divides both \(a\) and \(b\). Since \(p\) is prime, \(p\ge2\), so \(\gcd(a,b)\ge p\gt 1\). This contradicts \(\gcd(a,b)=1\). Therefore \(\sqrt p\) is irrational. \(\square\)</p>`,
      answer: String.raw`\(a^2=pb^2\Rightarrow p\mid a\Rightarrow b^2=pc^2\Rightarrow p\mid b\), contradicting \(\gcd(a,b)=1\).`
    },
    // ---------------- Tutorial Q3 ----------------
    {
      id: "prf-t3a", kind: "tutorial", source: "Tutorial Q3(a)", paper: null, qnum: null, part: null, marks: null,
      section: "5.6", difficulty: 1,
      stem: String.raw`Taking care to prove both directions of the statement, prove the following equivalences:`,
      prompt: String.raw`An integer \(a\) is even if and only if \(a^3\) is even.`,
      hints: [String.raw`(\(\Rightarrow\)) is direct: \(a=2k\).`, String.raw`(\(\Leftarrow\)): prove the contrapositive "if \(a\) is odd then \(a^3\) is odd".`],
      solution: String.raw`<p><strong>(\(\Rightarrow\))</strong> Suppose \(a\) is even, so \(a=2k\) for some integer \(k\). Then \(a^3=8k^3=2(4k^3)\), which is even.</p>
<p><strong>(\(\Leftarrow\))</strong> We prove the contrapositive: <em>if \(a\) is odd then \(a^3\) is odd</em>. Let \(a=2k+1\). Then
\[a^3=(2k+1)^3=8k^3+12k^2+6k+1=2(4k^3+6k^2+3k)+1,\]
which is odd since \(4k^3+6k^2+3k\) is an integer. So if \(a^3\) is even, \(a\) is even.</p>
<p>Both directions hold, so \(a\) is even if and only if \(a^3\) is even. \(\square\)</p>`,
      answer: String.raw`\(a=2k\Rightarrow a^3=2(4k^3)\); \(a=2k+1\Rightarrow a^3=2(4k^3+6k^2+3k)+1\).`
    },
    {
      id: "prf-t3b", kind: "tutorial", source: "Tutorial Q3(b)", paper: null, qnum: null, part: null, marks: null,
      section: "5.6", difficulty: 2,
      stem: String.raw`Taking care to prove both directions of the statement, prove the following equivalences:`,
      prompt: String.raw`An integer \(a\) is not divisible by \(3\) if and only if \(a^2-1\) is divisible by \(3\).`,
      hints: [String.raw`If \(3\nmid a\) then \(a=3k+1\) or \(a=3k+2\). Treat each case.`, String.raw`For (\(\Leftarrow\)) use the contrapositive: if \(a=3k\), what is \(a^2-1\) modulo 3?`],
      solution: String.raw`<p><strong>(\(\Rightarrow\))</strong> Suppose \(3\nmid a\). Every integer leaves remainder 0, 1 or 2 on division by 3, so \(a=3k+1\) or \(a=3k+2\) for some integer \(k\).</p>
<ul><li>If \(a=3k+1\): \(a^2-1=9k^2+6k=3(3k^2+2k)\), divisible by 3.</li>
<li>If \(a=3k+2\): \(a^2-1=9k^2+12k+3=3(3k^2+4k+1)\), divisible by 3.</li></ul>
<p><strong>(\(\Leftarrow\))</strong> Contrapositive: <em>if \(3\mid a\) then \(3\nmid a^2-1\)</em>. Let \(a=3k\). Then \(a^2-1=9k^2-1=3(3k^2-1)+2\), which leaves remainder 2 on division by 3, so is not divisible by 3.</p>
<p>Both directions hold. \(\square\)</p>`,
      answer: String.raw`Cases \(a=3k+1,3k+2\) give \(a^2-1=3(\ldots)\); \(a=3k\) gives \(a^2-1=3(3k^2-1)+2\).`
    },
    {
      id: "prf-t3c", kind: "tutorial", source: "Tutorial Q3(c)", paper: null, qnum: null, part: null, marks: null,
      section: "5.6", difficulty: 2,
      stem: String.raw`Taking care to prove both directions of the statement, prove the following equivalences:`,
      prompt: String.raw`Let \(a,b\) be integers. Then \(a+b\) is odd if and only if precisely one of \(a\) or \(b\) is odd.`,
      hints: [String.raw`(\(\Leftarrow\)) direct: WLOG \(a=2k+1\), \(b=2l\).`, String.raw`(\(\Rightarrow\)) contrapositive: "not precisely one odd" means both even or both odd.`],
      solution: String.raw`<p><strong>(\(\Leftarrow\))</strong> Suppose precisely one of \(a,b\) is odd; by symmetry say \(a=2k+1\) and \(b=2l\). Then \(a+b=2(k+l)+1\), which is odd.</p>
<p><strong>(\(\Rightarrow\))</strong> Contrapositive: <em>if it is not the case that precisely one of \(a,b\) is odd, then \(a+b\) is even</em>. "Not precisely one odd" means either both are even or both are odd.</p>
<ul><li>Both even, \(a=2k\), \(b=2l\): \(a+b=2(k+l)\), even.</li>
<li>Both odd, \(a=2k+1\), \(b=2l+1\): \(a+b=2(k+l+1)\), even.</li></ul>
<p>So in every such case \(a+b\) is even, proving the contrapositive. Both directions hold. \(\square\)</p>`,
      answer: String.raw`Exactly one odd \(\Rightarrow 2(k+l)+1\); both even/both odd \(\Rightarrow\) even sum.`
    },
    // ---------------- Tutorial Q4 ----------------
    {
      id: "prf-t4a", kind: "tutorial", source: "Tutorial Q4(a)", paper: null, qnum: null, part: null, marks: null,
      section: "5.5", difficulty: 2,
      stem: String.raw`For each question, either prove the implication or give a counterexample. You should use specific numbers in your counterexamples.`,
      prompt: String.raw`The sum of any rational number and any irrational number is irrational.`,
      hints: [String.raw`This one is true.`, String.raw`Suppose \(r+s=q\) is rational with \(r\) rational and \(s\) irrational; solve for \(s\).`],
      solution: String.raw`<p><strong>True.</strong> Let \(r\) be rational and \(s\) irrational. Suppose, for a contradiction, that \(r+s\) is rational, say \(r+s=q\).</p>
<p>Write \(r=a/b\), \(q=c/d\) with \(a,b,c,d\in\mathbb Z\), \(b,d\neq0\). Then
\[s=q-r=\frac cd-\frac ab=\frac{bc-ad}{bd},\]
an integer over a non-zero integer, so \(s\) is rational. This contradicts \(s\) being irrational. Hence \(r+s\) is irrational. \(\square\)</p>`,
      answer: String.raw`True (proof by contradiction: \(s=q-r\) would be rational).`
    },
    {
      id: "prf-t4b", kind: "tutorial", source: "Tutorial Q4(b)", paper: null, qnum: null, part: null, marks: null,
      section: "5.7", difficulty: 1,
      stem: String.raw`For each question, either prove the implication or give a counterexample. You should use specific numbers in your counterexamples.`,
      prompt: String.raw`The sum of any two irrational numbers is irrational.`,
      hints: [String.raw`False. Try an irrational number and its negative.`],
      solution: String.raw`<p><strong>False.</strong> Counterexample: take \(x=\sqrt2\) and \(y=-\sqrt2\). Both are irrational (\(\sqrt2\) by Example 1.6 of the notes, and \(-\sqrt2\) by Tutorial Q1(a)). But
\[x+y=\sqrt2+(-\sqrt2)=0=\tfrac01,\]
which is rational. So the statement is false.</p>`,
      answer: String.raw`False: \(\sqrt2+(-\sqrt2)=0\).`
    },
    {
      id: "prf-t4c", kind: "tutorial", source: "Tutorial Q4(c)", paper: null, qnum: null, part: null, marks: null,
      section: "5.7", difficulty: 1,
      stem: String.raw`For each question, either prove the implication or give a counterexample. You should use specific numbers in your counterexamples.`,
      prompt: String.raw`The product of any two irrational numbers is irrational.`,
      hints: [String.raw`False. Multiply \(\sqrt2\) by itself.`],
      solution: String.raw`<p><strong>False.</strong> Counterexample: take \(x=y=\sqrt2\), which is irrational (Example 1.6). Then \(xy=\sqrt2\cdot\sqrt2=2=\tfrac21\), which is rational. So the statement is false.</p>`,
      answer: String.raw`False: \(\sqrt2\cdot\sqrt2=2\).`
    },
    {
      id: "prf-t4d", kind: "tutorial", source: "Tutorial Q4(d)", paper: null, qnum: null, part: null, marks: null,
      section: "5.7", difficulty: 1,
      stem: String.raw`For each question, either prove the implication or give a counterexample. You should use specific numbers in your counterexamples.`,
      prompt: String.raw`If \(x\) is irrational and \(k\) is an integer, then \(kx\) is irrational.`,
      hints: [String.raw`Compare with Q1(b): which integer was excluded there?`],
      solution: String.raw`<p><strong>False.</strong> Counterexample: take \(x=\sqrt2\) (irrational) and \(k=0\) (an integer). Then \(kx=0\cdot\sqrt2=0\), which is rational. So the statement is false.</p>
<p>(Tutorial Q1(b) shows it becomes true once \(k\neq0\) is added to the hypothesis.)</p>`,
      answer: String.raw`False: \(k=0\), \(x=\sqrt2\) gives \(kx=0\).`
    },
    {
      id: "prf-t4e", kind: "tutorial", source: "Tutorial Q4(e)", paper: null, qnum: null, part: null, marks: null,
      section: "5.7", difficulty: 1,
      stem: String.raw`For each question, either prove the implication or give a counterexample. You should use specific numbers in your counterexamples.`,
      prompt: String.raw`If \(a\) and \(b\) are integers with \(a+b\) even, then both \(a\) and \(b\) are even.`,
      hints: [String.raw`False: two odd numbers.`],
      solution: String.raw`<p><strong>False.</strong> Counterexample: take \(a=1\), \(b=1\). These are integers and \(a+b=2\) is even, so the hypothesis holds. But \(a=1\) is not even, so the conclusion fails.</p>`,
      answer: String.raw`False: \(a=b=1\).`
    },
    // ---------------- Tutorial Q5 ----------------
    {
      id: "prf-t5", kind: "tutorial", source: "Tutorial Q5", paper: null, qnum: null, part: null, marks: null,
      section: "5.8", difficulty: 2,
      stem: "",
      prompt: String.raw`Prove that if \(A\) and \(B\) are invertible square matrices of the same size, then \(AB\) is invertible with \((AB)^{-1}=B^{-1}A^{-1}\). Hence show by induction that if \(A_1,A_2,\dots,A_n\) are invertible square matrices of the same size then \(A_1A_2\cdots A_n\) is invertible with
\[(A_1A_2\cdots A_n)^{-1}=A_n^{-1}A_{n-1}^{-1}\cdots A_2^{-1}A_1^{-1}.\]`,
      hints: [String.raw`Show \((AB)(B^{-1}A^{-1})=I\) and \((B^{-1}A^{-1})(AB)=I\) using associativity.`, String.raw`Inductive step: \(A_1\cdots A_{k+1}=(A_1\cdots A_k)A_{k+1}\); apply the first part with \(A=A_1\cdots A_k\), \(B=A_{k+1}\).`],
      solution: String.raw`<p><strong>Two matrices.</strong> Let \(A,B\) be invertible \(m\times m\) matrices. Using associativity of matrix multiplication,
\[(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AIA^{-1}=AA^{-1}=I,\]
\[(B^{-1}A^{-1})(AB)=B^{-1}(A^{-1}A)B=B^{-1}IB=B^{-1}B=I.\]
So \(B^{-1}A^{-1}\) is a two-sided inverse of \(AB\): \(AB\) is invertible with \((AB)^{-1}=B^{-1}A^{-1}\).</p>
<p><strong>Induction.</strong> Let \(P(n)\) be the statement: for any invertible \(m\times m\) matrices \(A_1,\dots,A_n\), the product \(A_1\cdots A_n\) is invertible with \((A_1\cdots A_n)^{-1}=A_n^{-1}\cdots A_1^{-1}\).</p>
<p><strong>Base case \(n=1\):</strong> \(A_1\) is invertible with inverse \(A_1^{-1}\), which is exactly \(P(1)\).</p>
<p><strong>Inductive hypothesis:</strong> assume \(P(k)\) is true for some \(k\ge1\).</p>
<p><strong>Inductive step:</strong> want \(P(k+1)\): \(A_1\cdots A_{k+1}\) is invertible with inverse \(A_{k+1}^{-1}A_k^{-1}\cdots A_1^{-1}\). Write
\[A_1\cdots A_kA_{k+1}=(A_1\cdots A_k)\,A_{k+1}.\]
By the inductive hypothesis, \(C=A_1\cdots A_k\) is invertible with \(C^{-1}=A_k^{-1}\cdots A_1^{-1}\). \(A_{k+1}\) is invertible by assumption. By the two-matrix result applied to \(C\) and \(A_{k+1}\), the product \(CA_{k+1}\) is invertible with
\[(CA_{k+1})^{-1}=A_{k+1}^{-1}C^{-1}=A_{k+1}^{-1}A_k^{-1}\cdots A_1^{-1}.\]
This is \(P(k+1)\).</p>
<p><strong>Conclusion:</strong> \(P(1)\) is true and \(P(k)\Rightarrow P(k+1)\), so \(P(n)\) holds for all \(n\ge1\) by mathematical induction. \(\square\)</p>`,
      answer: String.raw`\((AB)^{-1}=B^{-1}A^{-1}\); induction via \(A_1\cdots A_{k+1}=(A_1\cdots A_k)A_{k+1}\).`
    },
    // ---------------- Tutorial Q6 ----------------
    {
      id: "prf-t6a", kind: "tutorial", source: "Tutorial Q6(a)", paper: null, qnum: null, part: null, marks: null,
      section: "5.9", difficulty: 1,
      stem: String.raw`Use proof by induction to show the following equalities for all natural numbers \(n\in\mathbb N\).`,
      prompt: String.raw`\[\sum_{m=0}^{n-1}3^m=1+3+3^2+\cdots+3^{n-1}=\frac{3^n-1}{2}\]`,
      hints: [String.raw`Base case \(n=1\): the sum has a single term \(3^0\).`, String.raw`Step: \(\sum_{m=0}^{k}3^m=\sum_{m=0}^{k-1}3^m+3^k\).`],
      solution: String.raw`<p>Let \(P(n)\) be the statement \(\sum_{m=0}^{n-1}3^m=\dfrac{3^n-1}{2}\).</p>
<p><strong>Base case \(n=1\):</strong> LHS \(=3^0=1\). RHS \(=\frac{3-1}{2}=1\). Equal, so \(P(1)\) is true.</p>
<p><strong>Inductive hypothesis:</strong> assume \(\sum_{m=0}^{k-1}3^m=\frac{3^k-1}{2}\) for some \(k\in\mathbb N\).</p>
<p><strong>Inductive step:</strong> want \(\sum_{m=0}^{k}3^m=\frac{3^{k+1}-1}{2}\). Starting from the LHS,
\[\sum_{m=0}^{k}3^m=\sum_{m=0}^{k-1}3^m+3^k=\frac{3^k-1}{2}+3^k\quad\text{(by the inductive hypothesis)}\]
\[=\frac{3^k-1+2\cdot3^k}{2}=\frac{3\cdot3^k-1}{2}=\frac{3^{k+1}-1}{2}.\]
This is \(P(k+1)\).</p>
<p><strong>Conclusion:</strong> by mathematical induction \(P(n)\) holds for all \(n\in\mathbb N\). \(\square\)</p>`,
      answer: String.raw`Step: \(\frac{3^k-1}{2}+3^k=\frac{3^{k+1}-1}{2}\).`
    },
    {
      id: "prf-t6b", kind: "tutorial", source: "Tutorial Q6(b)", paper: null, qnum: null, part: null, marks: null,
      section: "5.9", difficulty: 1,
      stem: String.raw`Use proof by induction to show the following equalities for all natural numbers \(n\in\mathbb N\).`,
      prompt: String.raw`\[\sum_{m=1}^{n}\frac{1}{m(m+1)}=\frac{1}{1\cdot2}+\frac{1}{2\cdot3}+\cdots+\frac{1}{n(n+1)}=\frac{n}{n+1}\]`,
      hints: [String.raw`Step: add \(\frac{1}{(k+1)(k+2)}\) to \(\frac{k}{k+1}\) over a common denominator.`, String.raw`The numerator becomes \(k^2+2k+1=(k+1)^2\).`],
      solution: String.raw`<p>Let \(P(n)\) be \(\sum_{m=1}^{n}\frac{1}{m(m+1)}=\frac{n}{n+1}\).</p>
<p><strong>Base case \(n=1\):</strong> LHS \(=\frac{1}{1\cdot2}=\frac12\); RHS \(=\frac{1}{2}\). So \(P(1)\) is true.</p>
<p><strong>Inductive hypothesis:</strong> assume \(\sum_{m=1}^{k}\frac{1}{m(m+1)}=\frac{k}{k+1}\) for some \(k\in\mathbb N\).</p>
<p><strong>Inductive step:</strong> want \(\sum_{m=1}^{k+1}\frac{1}{m(m+1)}=\frac{k+1}{k+2}\). By the inductive hypothesis,
\[\sum_{m=1}^{k+1}\frac{1}{m(m+1)}=\frac{k}{k+1}+\frac{1}{(k+1)(k+2)}=\frac{k(k+2)+1}{(k+1)(k+2)}=\frac{(k+1)^2}{(k+1)(k+2)}=\frac{k+1}{k+2}.\]
This is \(P(k+1)\).</p>
<p><strong>Conclusion:</strong> true for all \(n\in\mathbb N\) by mathematical induction. \(\square\)</p>`,
      answer: String.raw`Step: \(\frac{k}{k+1}+\frac{1}{(k+1)(k+2)}=\frac{k+1}{k+2}\).`
    },
    {
      id: "prf-t6c", kind: "tutorial", source: "Tutorial Q6(c)", paper: null, qnum: null, part: null, marks: null,
      section: "5.9", difficulty: 2,
      stem: String.raw`Use proof by induction to show the following equalities for all natural numbers \(n\in\mathbb N\).`,
      prompt: String.raw`\[\sum_{m=1}^{n}mx^{m-1}=1+2x+3x^2+4x^3+\cdots+nx^{n-1}=\frac{1-(n+1)x^n+nx^{n+1}}{(1-x)^2}\]
for real numbers \(x\neq1\).`,
      hints: [String.raw`Base: \(\frac{1-2x+x^2}{(1-x)^2}=1\).`, String.raw`Step: add \((k+1)x^k=\frac{(k+1)x^k(1-x)^2}{(1-x)^2}\) and expand \((1-x)^2=1-2x+x^2\).`],
      solution: String.raw`<p>Fix a real \(x\neq1\) and let \(P(n)\) be \(\sum_{m=1}^{n}mx^{m-1}=\dfrac{1-(n+1)x^n+nx^{n+1}}{(1-x)^2}\).</p>
<p><strong>Base case \(n=1\):</strong> LHS \(=1\cdot x^0=1\). RHS \(=\dfrac{1-2x+x^2}{(1-x)^2}=\dfrac{(1-x)^2}{(1-x)^2}=1\). So \(P(1)\) is true.</p>
<p><strong>Inductive hypothesis:</strong> assume \(\sum_{m=1}^{k}mx^{m-1}=\dfrac{1-(k+1)x^k+kx^{k+1}}{(1-x)^2}\) for some \(k\in\mathbb N\).</p>
<p><strong>Inductive step:</strong> want \(\sum_{m=1}^{k+1}mx^{m-1}=\dfrac{1-(k+2)x^{k+1}+(k+1)x^{k+2}}{(1-x)^2}\). By the inductive hypothesis,
\[\sum_{m=1}^{k+1}mx^{m-1}=\frac{1-(k+1)x^k+kx^{k+1}}{(1-x)^2}+(k+1)x^k=\frac{1-(k+1)x^k+kx^{k+1}+(k+1)x^k(1-2x+x^2)}{(1-x)^2}.\]
Expanding \((k+1)x^k(1-2x+x^2)=(k+1)x^k-2(k+1)x^{k+1}+(k+1)x^{k+2}\), the numerator is
\[1+\big(k-2(k+1)\big)x^{k+1}+(k+1)x^{k+2}=1-(k+2)x^{k+1}+(k+1)x^{k+2}.\]
So the sum equals \(\dfrac{1-(k+2)x^{k+1}+(k+1)x^{k+2}}{(1-x)^2}\), which is \(P(k+1)\).</p>
<p><strong>Conclusion:</strong> true for all \(n\in\mathbb N\) (and every real \(x\neq1\)) by mathematical induction. \(\square\)</p>`,
      answer: String.raw`Numerator after step: \(1-(k+2)x^{k+1}+(k+1)x^{k+2}\).`
    },
    // ---------------- Tutorial Q7 ----------------
    {
      id: "prf-t7", kind: "tutorial", source: "Tutorial Q7", paper: null, qnum: null, part: null, marks: null,
      section: "5.9", difficulty: 2,
      stem: "",
      prompt: String.raw`Prove by induction that \(9^n-2^n\) is divisible by \(7\) for every integer \(n\ge1\).`,
      hints: [String.raw`Hypothesis: \(9^k-2^k=7m\) for some integer \(m\).`, String.raw`\(9^{k+1}-2^{k+1}=9(9^k-2^k)+9\cdot2^k-2\cdot2^k\).`],
      solution: String.raw`<p>Let \(P(n)\) be the statement "\(7\) divides \(9^n-2^n\)".</p>
<p><strong>Base case \(n=1\):</strong> \(9^1-2^1=7=7\cdot1\), divisible by 7. So \(P(1)\) is true.</p>
<p><strong>Inductive hypothesis:</strong> assume \(P(k)\) for some \(k\ge1\), i.e. \(9^k-2^k=7m\) for some integer \(m\).</p>
<p><strong>Inductive step:</strong> want \(7\mid 9^{k+1}-2^{k+1}\). We have
\[9^{k+1}-2^{k+1}=9\cdot9^k-2\cdot2^k=9(9^k-2^k)+9\cdot2^k-2\cdot2^k=9(9^k-2^k)+7\cdot2^k.\]
By the inductive hypothesis this equals \(9\cdot7m+7\cdot2^k=7(9m+2^k)\). Since \(9m+2^k\) is an integer, \(7\mid 9^{k+1}-2^{k+1}\), which is \(P(k+1)\).</p>
<p><strong>Conclusion:</strong> by mathematical induction, \(9^n-2^n\) is divisible by 7 for all \(n\ge1\). \(\square\)</p>`,
      answer: String.raw`\(9^{k+1}-2^{k+1}=7(9m+2^k)\).`
    },
    // ---------------- Tutorial Q8 ----------------
    {
      id: "prf-t8", kind: "tutorial", source: "Tutorial Q8", paper: null, qnum: null, part: null, marks: null,
      section: "5.9", difficulty: 2,
      stem: "",
      prompt: String.raw`Prove by induction that for every natural number \(n\ge1\)
\[\frac{d^n}{dx^n}\left(xe^{2x}\right)=2^{n-1}(2x+n)e^{2x}.\]`,
      hints: [String.raw`Base: differentiate \(xe^{2x}\) once with the product rule.`, String.raw`Step: \(\frac{d^{k+1}}{dx^{k+1}}=\frac{d}{dx}\frac{d^k}{dx^k}\); differentiate \(2^{k-1}(2x+k)e^{2x}\) by the product rule.`],
      solution: String.raw`<p>Let \(P(n)\) be \(\dfrac{d^n}{dx^n}\left(xe^{2x}\right)=2^{n-1}(2x+n)e^{2x}\).</p>
<p><strong>Base case \(n=1\):</strong> by the product rule, \(\dfrac{d}{dx}(xe^{2x})=e^{2x}+2xe^{2x}=(2x+1)e^{2x}\). RHS \(=2^0(2x+1)e^{2x}=(2x+1)e^{2x}\). So \(P(1)\) is true.</p>
<p><strong>Inductive hypothesis:</strong> assume \(\dfrac{d^k}{dx^k}(xe^{2x})=2^{k-1}(2x+k)e^{2x}\) for some \(k\ge1\).</p>
<p><strong>Inductive step:</strong> want \(\dfrac{d^{k+1}}{dx^{k+1}}(xe^{2x})=2^{k}(2x+k+1)e^{2x}\). Using the inductive hypothesis,
\[\frac{d^{k+1}}{dx^{k+1}}(xe^{2x})=\frac{d}{dx}\left(2^{k-1}(2x+k)e^{2x}\right)=2^{k-1}\left[2e^{2x}+2(2x+k)e^{2x}\right]\]
\[=2^{k-1}\cdot2\,(2x+k+1)e^{2x}=2^{k}(2x+k+1)e^{2x}.\]
This is \(P(k+1)\).</p>
<p><strong>Conclusion:</strong> true for all \(n\ge1\) by mathematical induction. \(\square\)</p>`,
      answer: String.raw`Step: \(\frac{d}{dx}[2^{k-1}(2x+k)e^{2x}]=2^k(2x+k+1)e^{2x}\).`
    },
    // ---------------- Tutorial Q9 ----------------
    {
      id: "prf-t9", kind: "tutorial", source: "Tutorial Q9", paper: null, qnum: null, part: null, marks: null,
      section: "5.9", difficulty: 2,
      stem: "",
      prompt: String.raw`By using mathematical induction, prove de Moivre's theorem, which states that
\[(\cos(\theta)+i\sin(\theta))^n=\cos(n\theta)+i\sin(n\theta)\]
for all \(n\ge0\). Hence or otherwise, prove that \((\cosh(\theta)+\sinh(\theta))^n=\cosh(n\theta)+\sinh(n\theta)\).`,
      hints: [String.raw`Base case is \(n=0\): both sides equal 1.`, String.raw`Step: multiply by \(\cos\theta+i\sin\theta\) and use the addition formulas for \(\cos\) and \(\sin\). For the hyperbolic part, use the same structure with \(\cosh(A+B)\), \(\sinh(A+B)\) (or note \(\cosh\theta+\sinh\theta=e^\theta\)).`],
      solution: String.raw`<p><strong>De Moivre.</strong> Let \(P(n)\) be \((\cos\theta+i\sin\theta)^n=\cos(n\theta)+i\sin(n\theta)\).</p>
<p><strong>Base case \(n=0\):</strong> LHS \(=(\cos\theta+i\sin\theta)^0=1\). RHS \(=\cos0+i\sin0=1\). So \(P(0)\) is true.</p>
<p><strong>Inductive hypothesis:</strong> assume \((\cos\theta+i\sin\theta)^k=\cos(k\theta)+i\sin(k\theta)\) for some \(k\ge0\).</p>
<p><strong>Inductive step:</strong> want \((\cos\theta+i\sin\theta)^{k+1}=\cos((k+1)\theta)+i\sin((k+1)\theta)\). By the inductive hypothesis,
\[(\cos\theta+i\sin\theta)^{k+1}=(\cos k\theta+i\sin k\theta)(\cos\theta+i\sin\theta)\]
\[=(\cos k\theta\cos\theta-\sin k\theta\sin\theta)+i(\sin k\theta\cos\theta+\cos k\theta\sin\theta)\]
using \(i^2=-1\). By the addition formulas \(\cos(A+B)=\cos A\cos B-\sin A\sin B\) and \(\sin(A+B)=\sin A\cos B+\cos A\sin B\), this is \(\cos((k+1)\theta)+i\sin((k+1)\theta)\), i.e. \(P(k+1)\).</p>
<p><strong>Conclusion:</strong> true for all \(n\ge0\) by mathematical induction. \(\square\)</p>
<p><strong>Hyperbolic version.</strong> Let \(Q(n)\) be \((\cosh\theta+\sinh\theta)^n=\cosh(n\theta)+\sinh(n\theta)\). Base \(n=0\): both sides equal \(1\) (since \(\cosh0=1\), \(\sinh0=0\)). Assume \(Q(k)\). Then
\[(\cosh\theta+\sinh\theta)^{k+1}=(\cosh k\theta+\sinh k\theta)(\cosh\theta+\sinh\theta)\]
\[=(\cosh k\theta\cosh\theta+\sinh k\theta\sinh\theta)+(\sinh k\theta\cosh\theta+\cosh k\theta\sinh\theta)=\cosh((k+1)\theta)+\sinh((k+1)\theta),\]
by \(\cosh(A+B)=\cosh A\cosh B+\sinh A\sinh B\) and \(\sinh(A+B)=\sinh A\cosh B+\cosh A\sinh B\). So \(Q(k+1)\) holds, and \(Q(n)\) is true for all \(n\ge0\) by induction. \(\square\)</p>
<p>(Alternatively: \(\cosh\theta+\sinh\theta=\frac{e^\theta+e^{-\theta}}2+\frac{e^\theta-e^{-\theta}}2=e^\theta\), so \((\cosh\theta+\sinh\theta)^n=e^{n\theta}=\cosh(n\theta)+\sinh(n\theta)\).)</p>`,
      answer: String.raw`Inductive step uses the compound-angle formulas; \(\cosh\theta+\sinh\theta=e^\theta\).`
    },
    // ---------------- Tutorial Q10 ----------------
    {
      id: "prf-t10", kind: "tutorial", source: "Tutorial Q10", paper: null, qnum: null, part: null, marks: null,
      section: "5.9", difficulty: 2,
      stem: "",
      prompt: String.raw`For any positive real number \(x\), prove that Bernoulli's inequality:
\[(1+x)^n\gt 1+nx\]
is true for all natural numbers \(n\ge2\).`,
      hints: [String.raw`Base case is \(n=2\), not \(n=1\) (at \(n=1\) it is an equality).`, String.raw`Step: \((1+x)^{k+1}=(1+x)(1+x)^k\gt (1+x)(1+kx)\) — why may you multiply the inequality by \(1+x\)?`],
      solution: String.raw`<p>Fix \(x\gt 0\) and let \(P(n)\) be \((1+x)^n\gt 1+nx\).</p>
<p><strong>Base case \(n=2\):</strong> \((1+x)^2=1+2x+x^2\gt 1+2x\), since \(x^2\gt 0\) for \(x\gt 0\). So \(P(2)\) is true.</p>
<p><strong>Inductive hypothesis:</strong> assume \((1+x)^k\gt 1+kx\) for some \(k\ge2\).</p>
<p><strong>Inductive step:</strong> want \((1+x)^{k+1}\gt 1+(k+1)x\). Since \(1+x\gt 0\), multiplying the inductive hypothesis by \(1+x\) preserves the inequality:
\[(1+x)^{k+1}=(1+x)(1+x)^k\gt (1+x)(1+kx)=1+(k+1)x+kx^2.\]
Since \(k\ge2\) and \(x\gt 0\), \(kx^2\gt 0\), so \(1+(k+1)x+kx^2\gt 1+(k+1)x\). Therefore \((1+x)^{k+1}\gt 1+(k+1)x\), which is \(P(k+1)\).</p>
<p><strong>Conclusion:</strong> by mathematical induction, \((1+x)^n\gt 1+nx\) for all \(n\ge2\). \(\square\)</p>`,
      answer: String.raw`\((1+x)^{k+1}\gt (1+x)(1+kx)=1+(k+1)x+kx^2\gt 1+(k+1)x\).`
    },
    // ---------------- Tutorial Q11 ----------------
    {
      id: "prf-t11", kind: "tutorial", source: "Tutorial Q11", paper: null, qnum: null, part: null, marks: null,
      section: "5.8", difficulty: 2,
      stem: "",
      prompt: String.raw`Define a sequence \((x_n)_{n\in\mathbb N}=x_1,x_2,x_3,\dots\) by
\[x_1=5,\quad x_2=13,\quad x_{n+1}=5x_n-6x_{n-1}\]
for \(n\ge2\). Prove by induction that \(x_n=2^n+3^n\) for all natural numbers \(n\).`,
      hints: [String.raw`\(x_{k+1}\) depends on two earlier terms: use strong induction with base cases \(n=1\) and \(n=2\).`, String.raw`\(5(2^k+3^k)-6(2^{k-1}+3^{k-1})=2^{k-1}(10-6)+3^{k-1}(15-6)\).`],
      solution: String.raw`<p>Let \(P(n)\) be \(x_n=2^n+3^n\). Since the recurrence for \(x_{k+1}\) uses both \(x_k\) and \(x_{k-1}\), we use <strong>strong induction</strong> with two base cases.</p>
<p><strong>Base cases:</strong> \(n=1\): \(2+3=5=x_1\). \(n=2\): \(4+9=13=x_2\). So \(P(1)\) and \(P(2)\) are true.</p>
<p><strong>Inductive hypothesis:</strong> assume \(P(m)\) holds for all \(1\le m\le k\), for some \(k\ge2\). In particular \(x_k=2^k+3^k\) and \(x_{k-1}=2^{k-1}+3^{k-1}\).</p>
<p><strong>Inductive step:</strong> want \(x_{k+1}=2^{k+1}+3^{k+1}\). Since \(k\ge2\) the recurrence applies, and by the inductive hypothesis
\[x_{k+1}=5x_k-6x_{k-1}=5(2^k+3^k)-6(2^{k-1}+3^{k-1})\]
\[=2^{k-1}(5\cdot2-6)+3^{k-1}(5\cdot3-6)=4\cdot2^{k-1}+9\cdot3^{k-1}=2^{k+1}+3^{k+1}.\]
This is \(P(k+1)\).</p>
<p><strong>Conclusion:</strong> \(P(1),P(2)\) hold and the step holds for every \(k\ge2\), so by (strong) induction \(x_n=2^n+3^n\) for all \(n\in\mathbb N\). \(\square\)</p>`,
      answer: String.raw`\(x_{k+1}=5(2^k+3^k)-6(2^{k-1}+3^{k-1})=2^{k+1}+3^{k+1}\).`
    },
    // ---------------- Bonus AM-GM ----------------
    {
      id: "prf-tBa", kind: "tutorial", source: "Tutorial Bonus (a)", paper: null, qnum: null, part: null, marks: null,
      section: "5.8", difficulty: 3,
      stem: String.raw`<p>Bonus task: a step-by-step proof of the arithmetic–geometric mean inequality, which states that for positive real numbers \(a_1,\dots,a_m\):
\[(a_1a_2\cdots a_m)^{1/m}\le\frac1m(a_1+a_2+\cdots+a_m).\]
The induction is on the length of the sequence. First set up the induction on powers of two \(m=2^n\), then use this to prove the statement for all \(m\). Let \(P(n)\) be the statement
\[(a_1a_2a_3\cdots a_{2^n})^{1/2^n}\le\frac{1}{2^n}(a_1+a_2+a_3+\cdots+a_{2^n})\]
for positive real numbers \(a_1,\dots,a_{2^n}\).</p>`,
      prompt: String.raw`Prove \(P(0)\).`,
      hints: [String.raw`\(2^0=1\): the "sequence" has one term.`],
      solution: String.raw`<p>With \(n=0\), \(2^0=1\), so \(P(0)\) concerns a single positive real \(a_1\): it says \(a_1^{1/1}\le\frac11a_1\), i.e. \(a_1\le a_1\), which is true (with equality). So \(P(0)\) holds. \(\square\)</p>`,
      answer: String.raw`\(P(0)\): \(a_1\le a_1\), true.`
    },
    {
      id: "prf-tBb", kind: "tutorial", source: "Tutorial Bonus (b)", paper: null, qnum: null, part: null, marks: null,
      section: "5.8", difficulty: 3,
      stem: String.raw`<p>(AM–GM bonus task, continued. \(P(n)\): \((a_1\cdots a_{2^n})^{1/2^n}\le\frac1{2^n}(a_1+\cdots+a_{2^n})\) for positive reals.)</p>`,
      prompt: String.raw`Show that
\[xy\le\left(\frac{x+y}{2}\right)^2\]
for all positive numbers \(x,y\), and hence prove that \(P(1)\) is true.`,
      hints: [String.raw`Compute \(\left(\frac{x+y}2\right)^2-xy\).`, String.raw`It equals \(\frac{(x-y)^2}{4}\ge0\). For \(P(1)\), take positive square roots.`],
      solution: String.raw`<p>For positive \(x,y\),
\[\left(\frac{x+y}{2}\right)^2-xy=\frac{x^2+2xy+y^2-4xy}{4}=\frac{(x-y)^2}{4}\ge0,\]
since a square is non-negative. Hence \(xy\le\left(\frac{x+y}2\right)^2\).</p>
<p><strong>\(P(1)\).</strong> With \(n=1\), \(2^1=2\), and \(P(1)\) says \((a_1a_2)^{1/2}\le\frac12(a_1+a_2)\). Applying the inequality with \(x=a_1\), \(y=a_2\): \(a_1a_2\le\left(\frac{a_1+a_2}2\right)^2\). Both sides are positive and the square root function is increasing on \([0,\infty)\), so taking positive square roots gives \(\sqrt{a_1a_2}\le\frac{a_1+a_2}{2}\). So \(P(1)\) is true. \(\square\)</p>`,
      answer: String.raw`\(\left(\frac{x+y}2\right)^2-xy=\frac{(x-y)^2}4\ge0\); square-root to get \(P(1)\).`
    },
    {
      id: "prf-tBc", kind: "tutorial", source: "Tutorial Bonus (c)", paper: null, qnum: null, part: null, marks: null,
      section: "5.8", difficulty: 3,
      stem: String.raw`<p>(AM–GM bonus task, continued. \(P(n)\): \((a_1\cdots a_{2^n})^{1/2^n}\le\frac1{2^n}(a_1+\cdots+a_{2^n})\) for positive reals.)</p>`,
      prompt: String.raw`Write down the inductive hypothesis \(P(k)\). Given that
\[(a_1a_2a_3\cdots a_{2^{k+1}})=(a_1a_2\cdots a_{2^k})\,(a_{2^k+1}a_{2^k+2}\cdots a_{2^{k+1}}),\]
use this together with part (b) and the inductive hypothesis to prove that \(P(k+1)\) is true. [Reminder: the inductive hypothesis depends on the <em>length</em> of the sequence \(a_1,a_2,\dots,a_{2^k}\), and <em>not</em> the terms themselves.]`,
      hints: [String.raw`Let \(G_1,G_2\) be the geometric means of the two halves and \(A_1,A_2\) their arithmetic means. Then the overall GM is \(\sqrt{G_1G_2}\).`, String.raw`Apply (b) to \(G_1,G_2\), then \(P(k)\) to each half: \(\sqrt{G_1G_2}\le\frac{G_1+G_2}2\le\frac{A_1+A_2}2\).`],
      solution: String.raw`<p><strong>Inductive hypothesis \(P(k)\):</strong> for <em>any</em> positive reals \(b_1,\dots,b_{2^k}\),
\[(b_1b_2\cdots b_{2^k})^{1/2^k}\le\frac1{2^k}(b_1+\cdots+b_{2^k}).\]</p>
<p><strong>Inductive step.</strong> Let \(a_1,\dots,a_{2^{k+1}}\) be positive reals; we want \((a_1\cdots a_{2^{k+1}})^{1/2^{k+1}}\le\frac{1}{2^{k+1}}(a_1+\cdots+a_{2^{k+1}})\). Define
\[G_1=(a_1\cdots a_{2^k})^{1/2^k},\quad G_2=(a_{2^k+1}\cdots a_{2^{k+1}})^{1/2^k},\]
\[A_1=\frac1{2^k}(a_1+\cdots+a_{2^k}),\quad A_2=\frac1{2^k}(a_{2^k+1}+\cdots+a_{2^{k+1}}).\]
Each half is a list of \(2^k\) positive reals, so by the inductive hypothesis (applied twice) \(G_1\le A_1\) and \(G_2\le A_2\).</p>
<p>Using the given factorisation, and \(\frac{1}{2^{k+1}}=\frac12\cdot\frac1{2^k}\),
\[(a_1\cdots a_{2^{k+1}})^{1/2^{k+1}}=\left[(a_1\cdots a_{2^k})^{1/2^k}(a_{2^k+1}\cdots a_{2^{k+1}})^{1/2^k}\right]^{1/2}=\sqrt{G_1G_2}.\]
By part (b) (that is, \(P(1)\) applied to the positive numbers \(G_1,G_2\)), \(\sqrt{G_1G_2}\le\frac{G_1+G_2}{2}\). Then by the inductive hypothesis,
\[\frac{G_1+G_2}{2}\le\frac{A_1+A_2}{2}=\frac{1}{2^{k+1}}(a_1+\cdots+a_{2^{k+1}}).\]
Combining, \((a_1\cdots a_{2^{k+1}})^{1/2^{k+1}}\le\frac{1}{2^{k+1}}(a_1+\cdots+a_{2^{k+1}})\), which is \(P(k+1)\).</p>
<p><strong>Conclusion:</strong> \(P(0)\) holds and \(P(k)\Rightarrow P(k+1)\), so \(P(n)\) holds for all \(n\ge0\): AM–GM is true for every list whose length is a power of 2. \(\square\)</p>`,
      answer: String.raw`\(\text{GM}=\sqrt{G_1G_2}\le\frac{G_1+G_2}2\le\frac{A_1+A_2}2=\text{AM}\).`
    },
    {
      id: "prf-tBd", kind: "tutorial", source: "Tutorial Bonus (d)", paper: null, qnum: null, part: null, marks: null,
      section: "5.8", difficulty: 3,
      stem: String.raw`<p>(AM–GM bonus task, continued.) You have now shown the statement is true for all powers of two \(2^n\).</p>`,
      prompt: String.raw`Let \(m\) be an integer and take \(n\) to be such that \(m\le2^n\). By setting
\[a_{m+1}=a_{m+2}=\cdots=a_{2^n}=\frac1m(a_1+a_2+a_3+\cdots+a_m),\]
use part (b) and the fact that \(P(n)\) is true to show that the arithmetic–geometric mean inequality is true for all \(m\).`,
      hints: [String.raw`Write \(A=\frac1m(a_1+\cdots+a_m)\). The padded list of \(2^n\) numbers has arithmetic mean exactly \(A\).`, String.raw`Apply \(P(n)\), raise to the power \(2^n\), and divide by \(A^{2^n-m}\).`],
      solution: String.raw`<p>Let \(a_1,\dots,a_m\) be positive reals and \(A=\frac1m(a_1+\cdots+a_m)\gt 0\). Choose \(n\) with \(2^n\ge m\) and set \(a_{m+1}=\cdots=a_{2^n}=A\). This gives \(2^n\) positive reals. If \(m=2^n\) there is nothing to pad and the result is \(P(n)\) directly, so assume \(m\lt 2^n\).</p>
<p>Their arithmetic mean is
\[\frac1{2^n}\big(a_1+\cdots+a_m+(2^n-m)A\big)=\frac{1}{2^n}\big(mA+(2^n-m)A\big)=A.\]
Since \(P(n)\) is true,
\[\left(a_1\cdots a_m\,A^{2^n-m}\right)^{1/2^n}\le A.\]
Both sides are positive, so raising to the power \(2^n\) preserves the inequality: \(a_1\cdots a_m\,A^{2^n-m}\le A^{2^n}\). Dividing by \(A^{2^n-m}\gt 0\):
\[a_1a_2\cdots a_m\le A^m,\]
and taking positive \(m\)-th roots (an increasing function),
\[(a_1a_2\cdots a_m)^{1/m}\le A=\frac1m(a_1+\cdots+a_m).\]
Since \(m\) was arbitrary, AM–GM holds for all \(m\in\mathbb N\). \(\square\)</p>
<p>(Part (b) is used through \(P(n)\), which was built from it; for \(m=2\) it is exactly (b).)</p>`,
      answer: String.raw`Padding with \(A\) keeps AM \(=A\); \(P(n)\) gives \(a_1\cdots a_mA^{2^n-m}\le A^{2^n}\Rightarrow\) GM \(\le A\).`
    },
    // ---------------- Exam: Dec 2024 ----------------
    {
      id: "dec24-3a", kind: "exam", source: "Dec 2024 Q3(a)", paper: "dec24", qnum: 3, part: "a", marks: 2,
      section: "5.4", difficulty: 2,
      stem: "",
      prompt: String.raw`Let \(m\) be an integer. Using the contrapositive, prove that if \(m^2-2m-5\) is odd then \(m\) is even.`,
      hints: [String.raw`Contrapositive: if \(m\) is odd then \(m^2-2m-5\) is even.`, String.raw`Substitute \(m=2k+1\) and simplify to \(4k^2-6\).`],
      solution: String.raw`<p><strong>Contrapositive.</strong> The contrapositive of the statement is: <em>if \(m\) is odd, then \(m^2-2m-5\) is even.</em> (The negation of "\(m\) is even" is "\(m\) is odd", and of "\(m^2-2m-5\) is odd" is "\(m^2-2m-5\) is even".)</p>
<p>Assume \(m\) is odd, so \(m=2k+1\) for some integer \(k\). Then
\[m^2-2m-5=(4k^2+4k+1)-(4k+2)-5=4k^2-6=2(2k^2-3).\]
Since \(2k^2-3\) is an integer, \(m^2-2m-5\) is even.</p>
<p>This proves the contrapositive, which is logically equivalent to the original statement. Hence if \(m^2-2m-5\) is odd then \(m\) is even. \(\square\)</p>`,
      answer: String.raw`\(m=2k+1\Rightarrow m^2-2m-5=2(2k^2-3)\) even.`
    },
    {
      id: "dec24-3b", kind: "exam", source: "Dec 2024 Q3(b)", paper: "dec24", qnum: 3, part: "b", marks: 4,
      section: "5.9", difficulty: 2,
      stem: "",
      prompt: String.raw`Let \(A\) be the matrix
\[A=\begin{pmatrix}2&1\\0&2\end{pmatrix}.\]
Prove by induction that for all natural numbers \(n\ge1\),
\[A^n=\begin{pmatrix}2^n&n2^{n-1}\\0&2^n\end{pmatrix}.\]`,
      hints: [String.raw`Base: \(n=1\) gives \(\begin{pmatrix}2&1\\0&2\end{pmatrix}\) since \(1\cdot2^0=1\).`, String.raw`Step: \(A^{k+1}=A^kA\); the top-right entry is \(2^k+k2^{k-1}\cdot2=(k+1)2^k\).`],
      solution: String.raw`<p>Let \(P(n)\) be the statement \(A^n=\begin{pmatrix}2^n&n2^{n-1}\\0&2^n\end{pmatrix}\). We prove \(P(n)\) for all \(n\ge1\) by induction.</p>
<p><strong>Base case \(n=1\):</strong> LHS \(=A^1=\begin{pmatrix}2&1\\0&2\end{pmatrix}\). RHS \(=\begin{pmatrix}2^1&1\cdot2^0\\0&2^1\end{pmatrix}=\begin{pmatrix}2&1\\0&2\end{pmatrix}\). Equal, so \(P(1)\) is true.</p>
<p><strong>Inductive hypothesis:</strong> assume \(P(k)\) is true for some \(k\ge1\), i.e. \(A^k=\begin{pmatrix}2^k&k2^{k-1}\\0&2^k\end{pmatrix}\).</p>
<p><strong>Inductive step:</strong> want \(A^{k+1}=\begin{pmatrix}2^{k+1}&(k+1)2^{k}\\0&2^{k+1}\end{pmatrix}\). Using the inductive hypothesis,
\[A^{k+1}=A^kA=\begin{pmatrix}2^k&k2^{k-1}\\0&2^k\end{pmatrix}\begin{pmatrix}2&1\\0&2\end{pmatrix}=\begin{pmatrix}2\cdot2^k+0 & 2^k+2\cdot k2^{k-1}\\ 0+0 & 0+2\cdot2^k\end{pmatrix}\]
\[=\begin{pmatrix}2^{k+1}&2^k+k2^k\\0&2^{k+1}\end{pmatrix}=\begin{pmatrix}2^{k+1}&(k+1)2^{k}\\0&2^{k+1}\end{pmatrix}.\]
This is \(P(k+1)\).</p>
<p><strong>Conclusion:</strong> \(P(1)\) is true and \(P(k)\Rightarrow P(k+1)\) for all \(k\ge1\), so by the principle of mathematical induction \(P(n)\) is true for all natural numbers \(n\ge1\). \(\square\)</p>`,
      answer: String.raw`\(A^{k+1}=A^kA=\begin{pmatrix}2^{k+1}&(k+1)2^k\\0&2^{k+1}\end{pmatrix}\).`
    },
    // ---------------- Exam: May 2025 ----------------
    {
      id: "may25-3a", kind: "exam", source: "May 2025 Q3(a)", paper: "may25", qnum: 3, part: "a", marks: 2,
      section: "5.4", difficulty: 2,
      stem: "",
      prompt: String.raw`Let \(\alpha\) be a rational number, and \(\beta\) be a real number. Using the contrapositive, prove that if \(\beta\) is irrational then \(\alpha-\beta\) is irrational.`,
      hints: [String.raw`Contrapositive: if \(\alpha-\beta\) is rational then \(\beta\) is rational.`, String.raw`\(\beta=\alpha-(\alpha-\beta)\), a difference of two rationals.`],
      solution: String.raw`<p><strong>Contrapositive.</strong> With \(\alpha\) rational fixed, the contrapositive of the statement is: <em>if \(\alpha-\beta\) is rational, then \(\beta\) is rational.</em></p>
<p>Assume \(\alpha-\beta\) is rational. Write \(\alpha=\dfrac ab\) and \(\alpha-\beta=\dfrac cd\) with \(a,b,c,d\) integers and \(b,d\neq0\). Then
\[\beta=\alpha-(\alpha-\beta)=\frac ab-\frac cd=\frac{ad-bc}{bd}.\]
Here \(ad-bc\) is an integer and \(bd\) is a non-zero integer (as \(b,d\neq0\)), so \(\beta\) is rational.</p>
<p>This proves the contrapositive, which is logically equivalent to the original statement. Hence if \(\beta\) is irrational then \(\alpha-\beta\) is irrational. \(\square\)</p>`,
      answer: String.raw`\(\beta=\alpha-(\alpha-\beta)=\frac{ad-bc}{bd}\) is rational.`
    },
    {
      id: "may25-3b", kind: "exam", source: "May 2025 Q3(b)", paper: "may25", qnum: 3, part: "b", marks: 4,
      section: "5.9", difficulty: 2,
      stem: "",
      prompt: String.raw`Define a sequence recursively by
\[x_1=0,\qquad x_{n+1}=2x_n+n\ \text{ for all } n\ge2.\]
Prove by induction that for all natural numbers \(n\ge1\),
\[x_n=2^n-n-1.\]`,
      hints: [String.raw`Base case \(n=1\): \(2^1-1-1=0\).`, String.raw`Step: \(x_{k+1}=2x_k+k=2(2^k-k-1)+k\). Simplify to \(2^{k+1}-(k+1)-1\).`],
      solution: String.raw`<div class="pitfall"><h4>Note on the question as printed</h4><p>The paper says the recursion holds "for all \(n\ge2\)". Read literally, \(x_2\) would then never be defined (the recursion only produces \(x_3,x_4,\dots\) from \(x_2\)). For the sequence to be well defined, and for the claimed formula to make sense, the recursion must hold for all \(n\ge1\), giving \(x_2=2x_1+1=1\). We prove the result with \(x_{n+1}=2x_n+n\) for all \(n\ge1\). (It would be sensible to state this interpretation in the exam.)</p></div>
<p>Let \(P(n)\) be the statement \(x_n=2^n-n-1\). We prove \(P(n)\) for all \(n\ge1\) by induction.</p>
<p><strong>Base case \(n=1\):</strong> LHS \(=x_1=0\). RHS \(=2^1-1-1=0\). Equal, so \(P(1)\) is true.</p>
<p><strong>Inductive hypothesis:</strong> assume \(P(k)\) is true for some \(k\ge1\), i.e. \(x_k=2^k-k-1\).</p>
<p><strong>Inductive step:</strong> want \(x_{k+1}=2^{k+1}-(k+1)-1=2^{k+1}-k-2\). By the recursion (valid since \(k\ge1\)) and then the inductive hypothesis,
\[x_{k+1}=2x_k+k=2\left(2^k-k-1\right)+k=2^{k+1}-2k-2+k=2^{k+1}-k-2=2^{k+1}-(k+1)-1.\]
This is \(P(k+1)\).</p>
<p><strong>Conclusion:</strong> \(P(1)\) is true and \(P(k)\Rightarrow P(k+1)\) for all \(k\ge1\), so by mathematical induction \(x_n=2^n-n-1\) for all natural numbers \(n\ge1\). \(\square\)</p>
<p>(Check: \(x_2=1=4-2-1\), \(x_3=2\cdot1+2=4=8-3-1\), \(x_4=2\cdot4+3=11=16-4-1\).)</p>`,
      answer: String.raw`\(x_{k+1}=2(2^k-k-1)+k=2^{k+1}-(k+1)-1\) (recursion taken for \(n\ge1\)).`
    },
    // ---------------- Exam: Dec 2025 ----------------
    {
      id: "dec25-7ai", kind: "exam", source: "Dec 2025 Q7(a)(i)", paper: "dec25", qnum: 7, part: "a(i)", marks: null,
      section: "5.3", difficulty: 2,
      stem: String.raw`<p>Particularly in this question, you will lose marks if your answers are not clearly and logically presented.</p><p>(a) Prove or disprove the following statements. Standard properties of basic algebra may be assumed. [3 marks for (a)(i) and (a)(ii) together]</p>`,
      prompt: String.raw`If \(4x^2-8x+3\lt 0\) then \(x\gt 0\).`,
      hints: [String.raw`This is true — mimic Example 1.1 of the notes.`, String.raw`Rearrange to \(8x\gt 4x^2+3\) and note the right-hand side is positive. (Alternatively factorise: \((2x-1)(2x-3)\lt 0\).)`],
      solution: String.raw`<p><strong>The statement is true.</strong></p>
<p><strong>Direct proof.</strong> Assume \(4x^2-8x+3\lt 0\). Rearranging, \(8x\gt 4x^2+3\). Since \(x^2\ge0\) for all real \(x\), we have \(4x^2+3\ge3\gt 0\). Hence \(8x\gt 0\), and dividing by \(8\gt 0\) gives \(x\gt 0\). \(\square\)</p>
<p>(Alternative: \(4x^2-8x+3=(2x-1)(2x-3)\). A product of two factors is negative exactly when they have opposite signs; since \(2x-1\gt 2x-3\), this means \(2x-3\lt 0\lt 2x-1\), i.e. \(\tfrac12\lt x\lt \tfrac32\). In particular \(x\gt \tfrac12\gt 0\).)</p>`,
      answer: String.raw`True: \(8x\gt 4x^2+3\gt 0\Rightarrow x\gt 0\) (indeed \(\tfrac12\lt x\lt \tfrac32\)).`
    },
    {
      id: "dec25-7aii", kind: "exam", source: "Dec 2025 Q7(a)(ii)", paper: "dec25", qnum: 7, part: "a(ii)", marks: 3,
      section: "5.7", difficulty: 1,
      stem: String.raw`<p>Particularly in this question, you will lose marks if your answers are not clearly and logically presented.</p><p>(a) Prove or disprove the following statements. Standard properties of basic algebra may be assumed. [3 marks for (a)(i) and (a)(ii) together]</p>`,
      prompt: String.raw`If \(x\gt 0\) then \(4x^2-8x+3\gt 0\).`,
      hints: [String.raw`From (i), the quadratic is negative for \(\tfrac12\lt x\lt \tfrac32\). Pick a specific \(x\) there.`],
      solution: String.raw`<p><strong>The statement is false.</strong></p>
<p><strong>Counterexample.</strong> Take \(x=1\). Then \(x\gt 0\), so the hypothesis holds. But
\[4(1)^2-8(1)+3=4-8+3=-1\lt 0,\]
so \(4x^2-8x+3\gt 0\) fails. Hence the statement is false.</p>
<p>(Any \(x\) with \(\tfrac12\le x\le\tfrac32\) works, e.g. \(x=\tfrac12\) gives \(0\), which is not \(\gt 0\).)</p>`,
      answer: String.raw`False: \(x=1\) gives \(4-8+3=-1\lt 0\).`
    },
    {
      id: "dec25-7b", kind: "exam", source: "Dec 2025 Q7(b)", paper: "dec25", qnum: 7, part: "b", marks: 3,
      section: "5.9", difficulty: 2,
      stem: String.raw`<p>Particularly in this question, you will lose marks if your answers are not clearly and logically presented.</p>`,
      prompt: String.raw`Prove by mathematical induction that for all natural numbers \(n\ge1\)
\[1\cdot2+2\cdot2^2+3\cdot2^3+4\cdot2^4+\cdots+n\cdot2^n=\sum_{i=1}^{n}i\cdot2^i=2^{n+1}(n-1)+2.\]`,
      hints: [String.raw`Base: \(1\cdot2=2\) and \(2^2(0)+2=2\).`, String.raw`Step: add \((k+1)2^{k+1}\) to \(2^{k+1}(k-1)+2\) and factor out \(2^{k+1}\).`],
      solution: String.raw`<p>Let \(P(n)\) be the statement \(\displaystyle\sum_{i=1}^{n}i\cdot2^i=2^{n+1}(n-1)+2\). We prove \(P(n)\) for all \(n\ge1\) by induction.</p>
<p><strong>Base case \(n=1\):</strong> LHS \(=1\cdot2^1=2\). RHS \(=2^{2}(1-1)+2=0+2=2\). Equal, so \(P(1)\) is true.</p>
<p><strong>Inductive hypothesis:</strong> assume \(P(k)\) is true for some \(k\ge1\), i.e. \(\displaystyle\sum_{i=1}^{k}i\cdot2^i=2^{k+1}(k-1)+2\).</p>
<p><strong>Inductive step:</strong> want \(\displaystyle\sum_{i=1}^{k+1}i\cdot2^i=2^{k+2}\big((k+1)-1\big)+2=2^{k+2}k+2\). Starting from the left-hand side and using the inductive hypothesis,
\[\sum_{i=1}^{k+1}i\cdot2^i=\sum_{i=1}^{k}i\cdot2^i+(k+1)2^{k+1}=2^{k+1}(k-1)+2+(k+1)2^{k+1}\]
\[=2^{k+1}\big[(k-1)+(k+1)\big]+2=2^{k+1}\cdot2k+2=2^{k+2}k+2=2^{(k+1)+1}\big((k+1)-1\big)+2.\]
This is \(P(k+1)\).</p>
<p><strong>Conclusion:</strong> \(P(1)\) is true and \(P(k)\Rightarrow P(k+1)\) for every \(k\ge1\), so by the principle of mathematical induction \(P(n)\) is true for all natural numbers \(n\ge1\). \(\square\)</p>`,
      answer: String.raw`Step: \(2^{k+1}(k-1)+2+(k+1)2^{k+1}=2^{k+2}k+2\).`
    },
    // ---------------- Drills ----------------
    {
      id: "prf-d1", kind: "drill", source: "Drill", paper: null, qnum: null, part: null, marks: null,
      section: "5.4", difficulty: 2,
      stem: "",
      prompt: String.raw`Let \(n\) be an integer. Using the contrapositive, prove that if \(n^2+4n+1\) is even then \(n\) is odd.`,
      hints: [String.raw`Contrapositive: if \(n\) is even then \(n^2+4n+1\) is odd.`],
      solution: String.raw`<p><strong>Contrapositive:</strong> <em>if \(n\) is even, then \(n^2+4n+1\) is odd.</em></p>
<p>Assume \(n=2k\) for some integer \(k\). Then \(n^2+4n+1=4k^2+8k+1=2(2k^2+4k)+1\), which is odd since \(2k^2+4k\) is an integer.</p>
<p>This proves the contrapositive, which is logically equivalent to the original statement. \(\square\)</p>`,
      answer: String.raw`\(n=2k\Rightarrow n^2+4n+1=2(2k^2+4k)+1\).`
    },
    {
      id: "prf-d2", kind: "drill", source: "Drill", paper: null, qnum: null, part: null, marks: null,
      section: "5.9", difficulty: 2,
      stem: "",
      prompt: String.raw`Let \(B=\begin{pmatrix}1&1\\0&1\end{pmatrix}\). Prove by induction that \(B^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}\) for all natural numbers \(n\ge1\).`,
      hints: [String.raw`\(B^{k+1}=B^kB\).`],
      solution: String.raw`<p>Let \(P(n)\) be \(B^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}\).</p>
<p><strong>Base case \(n=1\):</strong> \(B^1=\begin{pmatrix}1&1\\0&1\end{pmatrix}\), which is the RHS with \(n=1\). So \(P(1)\) is true.</p>
<p><strong>Inductive hypothesis:</strong> assume \(B^k=\begin{pmatrix}1&k\\0&1\end{pmatrix}\) for some \(k\ge1\).</p>
<p><strong>Inductive step:</strong> want \(B^{k+1}=\begin{pmatrix}1&k+1\\0&1\end{pmatrix}\). By the inductive hypothesis,
\[B^{k+1}=B^kB=\begin{pmatrix}1&k\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&1+k\\0&1\end{pmatrix},\]
which is \(P(k+1)\).</p>
<p><strong>Conclusion:</strong> by mathematical induction \(P(n)\) holds for all \(n\ge1\). \(\square\)</p>`,
      answer: String.raw`\(B^{k+1}=\begin{pmatrix}1&k+1\\0&1\end{pmatrix}\).`
    },
    {
      id: "prf-d3", kind: "drill", source: "Drill", paper: null, qnum: null, part: null, marks: null,
      section: "5.9", difficulty: 2,
      stem: "",
      prompt: String.raw`Prove by induction that \(5^n-1\) is divisible by \(4\) for all natural numbers \(n\ge1\).`,
      hints: [String.raw`\(5^{k+1}-1=5(5^k-1)+4\).`],
      solution: String.raw`<p>Let \(P(n)\) be "\(4\mid 5^n-1\)".</p>
<p><strong>Base case \(n=1\):</strong> \(5-1=4=4\cdot1\). True.</p>
<p><strong>Inductive hypothesis:</strong> assume \(5^k-1=4m\) for some integer \(m\), for some \(k\ge1\).</p>
<p><strong>Inductive step:</strong> \(5^{k+1}-1=5\cdot5^k-5+4=5(5^k-1)+4=5\cdot4m+4=4(5m+1)\), by the inductive hypothesis. So \(4\mid5^{k+1}-1\), which is \(P(k+1)\).</p>
<p><strong>Conclusion:</strong> true for all \(n\ge1\) by mathematical induction. \(\square\)</p>`,
      answer: String.raw`\(5^{k+1}-1=4(5m+1)\).`
    }
  ]
});
