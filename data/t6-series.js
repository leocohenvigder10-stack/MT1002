registerTopic({
  id: 6,
  slug: "series",
  title: "Sequences & Series",
  short: "Seq & Series",
  notesFile: "MT1002ProofSeriesLectureNotes.pdf",
  intro: String.raw`<p>Chapter 2 of the Proof &amp; Series notes. It starts with <strong>sequences</strong> (infinite lists of numbers) and how to find their limits by dividing through by the dominant term. It then moves to <strong>series</strong> (infinite sums), defined through the sequence of partial sums, and builds a toolkit of tests (nth term, alternating series, comparison, absolute convergence, ratio) for deciding whether a series converges. It ends with <strong>power series</strong>: radius and interval of convergence, and Taylor/Maclaurin series.</p>
<p>In every past paper this topic is one full question of about 10 marks, and it always has the same three parts. You find two sequence limits, you decide whether two series converge, and you find where a power series converges. Examiners give marks for <em>showing that the conditions of each test hold</em>, so a correct verdict on its own does not get full marks.</p>`,
  examFocus: [
    String.raw`Two sequence limits worth [3]: rational functions of \(n\) (divide by the dominant power), exponentials (divide by the biggest \(c^n\)), \(\sqrt{n^2+n}-n\) (rationalise) and \(2^n/n!\). Asked in May 25 Q4(a) and Dec 25 Q8(a).`,
    String.raw`"Determine whether the following series converge or diverge", two parts worth [2]–[3]. These needed the comparison test with a p-series or geometric series (Dec 24, May 25), the alternating series test (May 25), the nth term test (Dec 25) and absolute convergence (Dec 24 with \((-2)^n\), Dec 25 with \(\sin n\)).`,
    String.raw`"Determine for which real numbers \(x\) the power series converges", worth [4]–[6]. Use the ratio test to get the radius, then check both endpoints separately. Asked in Dec 24 Q4(a) (Taylor series of \(e^x\) about 2: all \(x\)), May 25 Q4(c) (\((-4,4)\)) and Dec 25 Q8(c) (\([-3,3)\)).`,
    String.raw`Dec 24 Q4(a) also asked you to <em>derive</em> a Taylor series from \(f^{(n)}(c)/n!\). Expect "show that the Taylor series of ... about \(x=c\) is ...".`,
    String.raw`Every paper says "demonstrate that the required conditions are satisfied". So say "terms are positive" before using comparison. For the alternating series test, say "positive, decreasing, tends to 0". For a power series, test each endpoint by name.`
  ],
  sections: [
    {
      id: "6.1",
      title: "Sequences",
      html: String.raw`<p>In this chapter \(n\) always denotes a natural number \(1,2,3,\dots\).</p>
<div class="defn"><h4>Definition 2.1 (sequence)</h4><p>A <strong>sequence</strong> \((a_n)_{n\in\mathbb{N}}\) is an infinite list of real numbers
\[ a_1, a_2, a_3, a_4, \dots \]
It may also be written \((a_n)_{n=1}^{\infty}\) or just \((a_n)\). The number \(a_n\) is the <strong>\(n\)th term</strong>.</p></div>
<div class="pitfall"><h4>Notation</h4><p>Brackets matter. \((a_n)\) is the whole sequence, while \(a_n\) is one term. When you list a sequence, end it with three dots to show that it is infinite.</p></div>
<p>There are two ways to define a sequence.</p>
<ul>
<li><strong>A formula for the \(n\)th term.</strong> For example \(\left(\frac{2n^2}{4n-1}\right) = \frac23, \frac87, \frac{18}{11}, \dots\), or \((2^{-n}) = \frac12,\frac14,\frac18,\dots\), or \((\cos n\pi) = -1,1,-1,1,\dots\), or the constant sequence \((9) = 9,9,9,\dots\)</li>
<li><strong>Recursively (inductively).</strong> Give the first few terms, then define \(a_n\) using earlier terms. For example, \(a_1=1,\ a_n=\tfrac12\left(a_{n-1}+\tfrac{2}{a_{n-1}}\right)\) gives \(1, 1.5, 1.4166\ldots\to\sqrt2\). The Fibonacci sequence is \(a_1=a_2=1,\ a_n=a_{n-1}+a_{n-2}\). The factorials are \(a_1=1,\ a_n=na_{n-1}\). You need as many starting terms as the recursion has earlier terms in it, so Fibonacci needs two.</li>
</ul>`
    },
    {
      id: "6.2",
      title: "Convergence of sequences and important limits",
      html: String.raw`<div class="defn"><h4>Definition 2.3 (convergence, limit)</h4><p>\((a_n)\) <strong>converges</strong> to \(a\) if \(a_n\) gets closer and closer to \(a\) as \(n\) gets larger. We write
\[ a_n\to a \text{ as } n\to\infty \quad\text{or}\quad \lim_{n\to\infty}a_n = a. \]
A sequence that does not converge <strong>diverges</strong>.</p></div>
<p>The formal definition is not examinable: for every \(\epsilon \gt 0\) there is an \(N\) such that \(|a_n-a| \lt \epsilon\) for all \(n \gt N\).</p>
<div class="pitfall"><h4>Notation errors that lose marks</h4><ul>
<li>Do not write \(\lim_{n\to\infty}a_n\to a\). Write either "\(\lim = a\)" or "\(a_n\to a\)", not a mixture of the two.</li>
<li>Do not write \(\lim_{n\to\infty} a_n=\infty\), because \(\infty\) is not a number. Write "\(a_n\to\infty\) as \(n\to\infty\)", or say that the sequence diverges.</li>
<li>Never substitute \(n=\infty\) and then do arithmetic with it.</li>
</ul></div>
<p>The following limits are the building blocks for everything else in this chapter.</p>
<div class="thm"><h4>Important results 2.4–2.7</h4>
<ul>
<li>(2.4) \(\displaystyle \lim_{n\to\infty}\frac1n = 0\).</li>
<li>(2.5) For any real \(k \gt 0\), \(\displaystyle \lim_{n\to\infty}\frac1{n^k}=0\).</li>
<li>(2.6) Geometric sequences: \((c^n)\to 0\) if \(|c| \lt 1\); \((c^n)\to1\) if \(c=1\); \((c^n)\) diverges if \(|c| \gt 1\) or \(c=-1\).</li>
<li>(2.7) A constant sequence \((C,C,C,\dots)\) converges to \(C\).</li>
</ul></div>
<p>A divergent sequence need not tend to \(\pm\infty\). For example \((-1)^n\) jumps between \(-1\) and \(1\) for ever, so it has no limit.</p>`
    },
    {
      id: "6.3",
      title: "Properties of limits and evaluating limits",
      html: String.raw`<div class="thm"><h4>Theorem 2.8 (algebra of limits)</h4><p>Suppose \(a_n\to a\) and \(b_n\to b\), and let \(\lambda\in\mathbb{R}\). Then:</p>
<ul><li>\(a_n\pm b_n\to a\pm b\)</li><li>\(a_nb_n\to ab\)</li><li>\(a_n/b_n\to a/b\), provided \(b_n\neq0\) for all \(n\) and \(b\neq0\)</li><li>\(\lambda a_n\to\lambda a\)</li></ul></div>
<p>To find a limit, rewrite \(a_n\) until it is built from the important limits, then apply Theorem 2.8. You can only add 0 or multiply by 1, because \(a_n\) is an expression, not an equation.</p>
<div class="method"><h4>Method: dominant terms</h4><ol>
<li>Find the <strong>dominant contribution</strong>: the term that grows fastest. This is usually the highest power \(n^k\) or the largest base \(c^n\).</li>
<li>Divide the numerator <em>and</em> the denominator by the dominant term <strong>of the denominator</strong>. This avoids ending up dividing by something that tends to 0.</li>
<li>Every leftover term is now a constant, \(\lambda/n^k\) or \(\lambda r^n\) with \(|r| \lt 1\). Send each of these to 0 using 2.5 or 2.6, and finish with Theorem 2.8.</li>
</ol></div>
<div class="example"><h4>Example 2.9 (balanced)</h4><p>Find \(\lim \dfrac{n^2+4}{2n^2-3n+5}\).</p><div class="working">Divide top and bottom by \(n^2\):
\[ \frac{1+\frac4{n^2}}{2-\frac3n+\frac5{n^2}} \to \frac{1+0}{2-0+0}=\frac12. \]</div></div>
<div class="example"><h4>Example 2.10 (bottom-heavy)</h4><p>Find \(\lim \dfrac{n^2+4}{2n^3-3n+5}\).</p><div class="working">Divide by \(n^3\):
\[ \frac{\frac1n+\frac4{n^3}}{2-\frac3{n^2}+\frac5{n^3}}\to\frac{0}{2}=0. \]</div></div>
<div class="example"><h4>Example 2.11 (top-heavy)</h4><p>Does \(\dfrac{n^3+4}{2n^2-3n+5}\) converge?</p><div class="working">Divide by \(n^2\), the dominant term of the denominator:
\[ \frac{n+\frac4{n^2}}{2-\frac3n+\frac5{n^2}}. \]
The denominator tends to 2 but the numerator grows without bound, so the sequence diverges. If you had divided by \(n^3\) instead, the denominator would tend to 0. That is why you divide by the denominator's dominant term.</div></div>
<div class="example"><h4>Example 2.12 (exponentials)</h4><p>Find \(\lim\dfrac{4^n+3^n}{4^n-2^n}\).</p><div class="working">Divide by \(4^n\):
\[ \frac{1+(3/4)^n}{1-(2/4)^n}\to\frac{1+0}{1-0}=1, \]
using 2.6 because \(|3/4| \lt 1\) and \(|1/2| \lt 1\).</div></div>
<div class="example"><h4>Example 2.13 (oscillating)</h4><p>Does \(\dfrac{(-1)^{n+1}(-3n+1)}{5n+7}\) converge?</p><div class="working">Divide by \(n\):
\[ \frac{(-1)^{n+1}(-3+\frac1n)}{5+\frac7n}. \]
The denominator tends to 5, while the numerator flips between values near \(-3\) and \(+3\). The terms therefore approach \(-\tfrac35\) and \(+\tfrac35\) alternately, so there is no single limit and the sequence diverges.</div></div>
<p>As a rule of thumb, a bottom-heavy sequence tends to 0, a balanced one tends to the ratio of the leading coefficients, and a top-heavy one diverges. A factor of \((-1)^n\) can break this pattern, as Example 2.13 shows.</p>
<div class="aside"><h4>Not in the notes, but needed for the exam and tutorial</h4>
<ul>
<li><strong>Difference of square roots.</strong> Multiply by the conjugate over itself, which is multiplying by 1:
\[ \sqrt{n^2+n}-n=\frac{(\sqrt{n^2+n}-n)(\sqrt{n^2+n}+n)}{\sqrt{n^2+n}+n}=\frac{n}{\sqrt{n^2+n}+n}. \]
Then divide by \(n\). This came up in May 25 Q4(a)(ii) and Tutorial Q1(i).</li>
<li><strong>Bounded over growing.</strong> If \(|a_n|\le b_n\) and \(b_n\to0\), then \(a_n\to0\). For example \(\left|\frac{3(-1)^{n+1}}{n^2+4n+5}\right|\le\frac{3}{n^2}\to0\).</li>
<li><strong>Factorials beat powers.</strong> \(c^n/n!\to0\) for any fixed \(c\), as in Dec 25 Q8(a)(ii). One quick proof: \(\sum c^n/n!\) converges by the ratio test, so its terms tend to 0 by Theorem 2.21.</li>
</ul></div>`
    },
    {
      id: "6.4",
      title: "Series and partial sums",
      html: String.raw`<div class="defn"><h4>Definition 2.14 (series)</h4><p>A <strong>series</strong> is an expression \(\displaystyle\sum_{n=1}^{\infty}a_n=a_1+a_2+a_3+\dots\) with each \(a_n\) real. A sequence is a list of numbers, while a series is their sum.</p></div>
<p>You cannot actually add infinitely many numbers. Instead, you add the first \(N\) terms and see what happens as \(N\) grows.</p>
<div class="defn"><h4>Definition 2.16 (partial sums, convergence of a series)</h4><p>The \(N\)th <strong>partial sum</strong> is \(S_N=a_1+a_2+\dots+a_N=\sum_{n=1}^{N}a_n\). If the sequence \((S_N)\) converges to \(S\), we say the series <strong>converges with sum \(S\)</strong> and write \(\sum_{n=1}^\infty a_n=S\). If \((S_N)\) diverges, the series <strong>diverges</strong>.</p></div>
<div class="example"><h4>Example 2.17</h4><div class="working">
(a) For \(\sum 2^{-n}\): \(S_1=\frac12,\ S_2=\frac34,\ S_3=\frac78,\dots\), so \(S_N=1-(\tfrac12)^N\to1\). The series converges with sum 1.<br>
(b) For \(\sum c\) with \(c\neq0\): \(S_N=Nc\), which has no limit, so the series diverges.<br>
(c) Grandi's series \(\sum(-1)^{n+1}=1-1+1-\dots\): \(S_N=1,0,1,0,\dots\), which diverges.<br>
(d) For \(\sum n\): \(S_N=1,3,6,10,\dots\), which diverges. Results such as \(1+2+3+\dots=-\tfrac1{12}\) use a different summation method and are not part of this course.</div></div>`
    },
    {
      id: "6.5",
      title: "Partial fraction (telescoping) method",
      html: String.raw`<p>If \(a_n\) splits into partial fractions, most of the terms in \(S_N\) cancel. This leaves a short closed formula for \(S_N\), and you then take its limit.</p>
<div class="example"><h4>Example 2.18</h4><p>Find \(\displaystyle\sum_{n=1}^\infty\frac1{n(n+1)}\).</p><div class="working">
Write \(\frac1{n(n+1)}=\frac An+\frac B{n+1}\). Then \(1=A(n+1)+Bn\), so \(A=1\) and \(B=-1\).
\[ S_N=\left(1-\tfrac12\right)+\left(\tfrac12-\tfrac13\right)+\dots+\left(\tfrac1N-\tfrac1{N+1}\right)=1-\frac1{N+1}. \]
So \(S_N\to1\), and the series converges with sum 1.</div></div>
<div class="method"><h4>Method</h4><ol><li>Split \(a_n\) into partial fractions.</li><li>Write out \(S_N\) as a finite sum. List the first few brackets and the last one.</li><li>Cancel the matching terms and write \(S_N\) in closed form.</li><li>Take \(N\to\infty\). If the limit exists, it is the sum.</li></ol></div>
<div class="pitfall"><h4>Common mistake</h4><p>Working with the infinite sum directly ("everything cancels") is not valid. Always work with the finite \(S_N\) and then take a limit.</p></div>`
    },
    {
      id: "6.6",
      title: "Geometric and harmonic (p-) series",
      html: String.raw`<p>These two families are the benchmark series. Almost every test works by comparing with one of them.</p>
<h4>Geometric series</h4>
<p>For \(\sum_{n=1}^\infty ar^{n-1}\) with \(a\neq0\):</p>
<ul><li>If \(r=1\), the series is \(\sum a\), which diverges.</li><li>If \(r=-1\), the partial sums are \(a,0,a,0,\dots\), so it diverges.</li>
<li>If \(r\neq1\), then \(S_N-rS_N=a-ar^N\), so \(S_N=\dfrac{a(1-r^N)}{1-r}\). If \(|r| \lt 1\), then \(r^N\to0\) and \(S_N\to\frac a{1-r}\). If \(|r| \gt 1\), \(S_N\) diverges.</li></ul>
<div class="thm"><h4>Important result 2.19 (geometric series)</h4>
\[ \sum_{n=1}^\infty ar^{n-1}=a+ar+ar^2+\dots=\begin{cases}\dfrac a{1-r} & |r| \lt 1,\\ \text{divergent} & |r|\ge1.\end{cases} \]
<p>Here \(a\) is the <em>first term</em>, so check which value of \(n\) the sum starts from.</p></div>
<h4>Harmonic series and p-series</h4>
<p>Oresme's proof that \(\sum\frac1n\) diverges groups the terms in blocks:
\[ 1+\tfrac12+\left(\tfrac13+\tfrac14\right)+\left(\tfrac15+\dots+\tfrac18\right)+\dots  \gt  1+\tfrac12+\tfrac12+\tfrac12+\dots \]
The right-hand side diverges, so the harmonic series diverges too, even though \(\frac1n\to0\).</p>
<div class="thm"><h4>Important result 2.20 (p-series)</h4>
\[ \sum_{n=1}^\infty\frac1{n^p}\ \text{ is }\ \begin{cases}\text{convergent} & p \gt 1,\\ \text{divergent} & p\le1.\end{cases} \]
<p>Examples: \(\sum\frac1{n^2}\) converges (its sum is \(\pi^2/6\)), \(\sum\frac1{\sqrt n}\) diverges because \(p=\frac12\), and \(\sum\frac1{n^{3/2}}\) converges.</p></div>
<div class="pitfall"><h4>Warning</h4><p>If the sequence \((a_n)\) converges (even to 0), that does <strong>not</strong> mean the series \(\sum a_n\) converges. The harmonic series is the standard counterexample.</p></div>`
    },
    {
      id: "6.7",
      title: "The nth term test (for divergence)",
      html: String.raw`<div class="thm"><h4>Theorem 2.21 (nth term test)</h4><p>If \(\sum a_n\) converges, then \(a_n\to0\). Equivalently, by the contrapositive, <strong>if \(a_n\not\to0\), then \(\sum a_n\) diverges.</strong></p></div>
<p>Why it works: \(a_N=S_N-S_{N-1}\to S-S=0\).</p>
<div class="pitfall"><h4>One-way only</h4><p>If \(a_n\to0\), the test tells you <strong>nothing</strong>. For example \(\frac1n\to0\), but \(\sum\frac1n\) diverges. Never write "\(a_n\to0\), so the series converges".</p></div>
<div class="example"><h4>Example 2.22</h4><div class="working">
(a) \(\frac{n^2+4}{2n^2-3n+5}\to\frac12\neq0\), so \(\sum\frac{n^2+4}{2n^2-3n+5}\) diverges.<br>
(b) \(4(1+(-1)^n)=0,8,0,8,\dots\) does not converge, so in particular it does not tend to 0, and the series diverges.<br>
(c) \(\frac{n^2+4}{2n^3-3n+5}\to0\), so the test is inconclusive and you need another test.</div></div>
<div class="method"><h4>Use it first</h4><p>Always check whether \(a_n\to0\) first. If it does not, you are finished in one line.</p></div>`
    },
    {
      id: "6.8",
      title: "Alternating series test",
      html: String.raw`<div class="defn"><h4>Definition 2.23</h4><p>\((a_n)\) is <strong>decreasing</strong> if \(a_n\ge a_{n+1}\) for all \(n\), and <strong>increasing</strong> if \(a_n\le a_{n+1}\) for all \(n\).</p></div>
<div class="thm"><h4>Theorem 2.24 (alternating series test, AST)</h4><p>Let \((a_n)\) be a <strong>decreasing</strong> sequence with \(a_n\to0\). Then
\[ \sum_{n=1}^\infty(-1)^{n+1}a_n=a_1-a_2+a_3-a_4+\dots \]
converges. Here \(a_n\ge0\), which follows automatically from decreasing to 0.</p></div>
<div class="method"><h4>Conditions to state in an exam</h4><ol><li>Write the series as \(\sum(-1)^{n+1}a_n\) (or \(\sum(-1)^n a_n\)) and name \(a_n\).</li><li>\(a_n \gt 0\) for all \(n\).</li><li>\(a_n\) is decreasing. Give a reason, for example "the denominator increases with \(n\)".</li><li>\(a_n\to0\).</li><li>Conclude: "the series converges by the alternating series test".</li></ol>
<p>A series \(\sum(-1)^na_n\) is just \(-\sum(-1)^{n+1}a_n\), so it converges under the same conditions.</p></div>
<div class="example"><h4>Example 2.25</h4><div class="working">
The alternating harmonic series \(\sum\frac{(-1)^{n+1}}n\): \(\frac1n \gt 0\), it is decreasing because \(a \lt b\Rightarrow\frac1b \lt \frac1a\), and \(\frac1n\to0\). So it converges by the AST.<br>
For \(\sum(-1)^{n+1}\frac{-3n+1}{5n+7}\): here \(\frac{-3n+1}{5n+7}\to-\frac35\neq0\), so the AST does not apply. The terms do not tend to 0 (Example 2.13), so the series diverges by the nth term test.</div></div>`
    },
    {
      id: "6.9",
      title: "Comparison test",
      html: String.raw`<div class="thm"><h4>Theorem 2.26 (comparison test)</h4><p>Suppose \(0\le a_n\le b_n\) for all \(n\).</p>
<ul><li>If \(\sum b_n\) converges, then \(\sum a_n\) converges. (Smaller than convergent means convergent.)</li>
<li>If \(\sum a_n\) diverges, then \(\sum b_n\) diverges. (Bigger than divergent means divergent.)</li></ul>
<p>The test still holds if the inequality only holds for \(n \gt m\) (finitely many terms do not matter), or if \(0\le a_n\le cb_n\) for some constant \(c \gt 0\).</p></div>
<div class="pitfall"><h4>Warnings</h4><ul><li>Both sequences must be <strong>non-negative</strong>, so state it. You cannot use the comparison test on an alternating series directly. Use absolute convergence instead.</li>
<li>Bound in the right direction. To show convergence, bound <strong>above</strong> by a convergent series. To show divergence, bound <strong>below</strong> by a divergent series. A bound such as "\(\le\) a divergent series" proves nothing.</li></ul></div>
<div class="method"><h4>Building the inequality</h4><ul><li>Making a denominator <em>smaller</em> or a numerator <em>bigger</em> gives an upper bound. For example \(\frac1{n^4+n^2+1}\le\frac1{n^4}\).</li>
<li>For a lower bound, make the denominator <em>bigger</em>. A common trick is to replace lower-order terms by the top term: \(n^3+1\le n^3+n^3=2n^3\).</li>
<li>For a bounded factor, use \(|\sin n|\le1\), \(|\cos n|\le1\) or \(2+\cos n\le3\).</li></ul></div>
<div class="example"><h4>Example 2.27</h4><div class="working">
(a) \(\sum\frac1{5^nn}\): the terms are positive and \(5^nn\ge5^n\), so \(0\le\frac1{5^nn}\le\left(\frac15\right)^n\). The geometric series with \(r=\frac15\) converges, so the series converges.<br>
(b) \(\sum\frac{2+\sqrt[3]n}{\sqrt n}\): the terms are positive and \(2+\sqrt[3]n\ge1\), so the terms are \(\ge\frac1{\sqrt n}\ge0\). Since \(\sum\frac1{\sqrt n}\) diverges (\(p=\frac12\)), the series diverges.<br>
(c) \(\sum\frac{2^n+3^n}{3^n+4^n}\): \(0\le\frac{2^n+3^n}{3^n+4^n}\le\frac{3^n+3^n}{4^n}=2\left(\frac34\right)^n\). This has the form \(cb_n\) with \(c=2\) and \(\sum(\frac34)^n\) convergent, so the series converges.</div></div>`
    },
    {
      id: "6.10",
      title: "Absolute and conditional convergence",
      html: String.raw`<div class="defn"><h4>Definition 2.28 (absolute convergence)</h4><p>\(\sum a_n\) is <strong>absolutely convergent</strong> if \(\sum|a_n|\) converges. <strong>Every absolutely convergent series is convergent.</strong></p></div>
<p>The converse is false. A series that converges but is not absolutely convergent is called <strong>conditionally convergent</strong>. The standard example is \(\sum\frac{(-1)^{n+1}}n\), which converges by the AST, while \(\sum\frac1n\) diverges.</p>
<p>This is the main tool for series whose terms change sign irregularly (\(\sin n\), \(\cos n\)) or for alternating series that clearly converge. Because \(|a_n|\ge0\), you can use the comparison test on \(\sum|a_n|\).</p>
<div class="example"><h4>Example 2.29</h4><div class="working">
(a) \(\sum\frac{(-1)^n}{n^7}\): \(|a_n|=\frac1{n^7}\) and \(p=7 \gt 1\), so the series is absolutely convergent.<br>
(b) \(\sum\frac{\sin n}{3^n}\): \(0\le\frac{|\sin n|}{3^n}\le\frac1{3^n}\), and the geometric series converges. So \(\sum\frac{|\sin n|}{3^n}\) converges, the series is absolutely convergent, and hence it converges.<br>
(c) The alternating harmonic series converges, but \(\sum|a_n|=\sum\frac1n\) diverges, so it is conditionally convergent.<br>
(d) A divergent series cannot be absolutely convergent.</div></div>
<div class="method"><h4>Classifying a series as absolutely convergent, conditionally convergent or divergent</h4><ol><li>nth term test: if \(a_n\not\to0\), the series diverges.</li><li>Test \(\sum|a_n|\) (comparison, p-series or ratio). If it converges, the series is <strong>absolutely convergent</strong>.</li><li>If \(\sum|a_n|\) diverges, test \(\sum a_n\) itself, usually with the AST. If it converges, the series is <strong>conditionally convergent</strong>.</li></ol></div>`
    },
    {
      id: "6.11",
      title: "Ratio test",
      html: String.raw`<div class="thm"><h4>Theorem 2.30 (ratio test)</h4><p>Let \(a_n\neq0\) for all \(n\), and suppose \(\displaystyle\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|=L\).</p>
<ul><li>If \(L \lt 1\), then \(\sum a_n\) is absolutely convergent, and hence convergent.</li><li>If \(L \gt 1\), then \(\sum a_n\) diverges.</li><li>If \(L=1\) or the limit does not exist, the test gives <strong>no conclusion</strong> and you must use another test.</li></ul></div>
<p>The case \(L=1\) really is inconclusive. Each of \(\sum1\) (divergent), \(\sum\frac1{n^2}\) (absolutely convergent) and \(\sum\frac{(-1)^n}n\) (conditionally convergent) has \(L=1\).</p>
<p>The ratio test works best when the terms contain powers \(c^n\), polynomials \(n^k\) and factorials \(n!\), because these cancel well. Do not use it for \(\sin n\), and do not use it for pure p-series, where \(L=1\).</p>
<div class="pitfall"><h4>Common mistakes</h4><ul><li>When you form \(a_{n+1}\), replace <em>every</em> \(n\) with \(n+1\).</li><li>Simplify using \(\frac{n!}{(n+1)!}=\frac1{n+1}\) and \(\frac{c^{n+1}}{c^n}=c\).</li><li>If the ratio tends to \(\infty\), the terms eventually increase, so \(a_n\not\to0\) and the series diverges. In the exam, say this explicitly.</li></ul></div>
<div class="example"><h4>Example 2.31</h4><div class="working">
(a) \(\sum\frac{5^n}{n!}\): the terms are positive and \(\frac{a_{n+1}}{a_n}=\frac{5^{n+1}n!}{5^n(n+1)!}=\frac5{n+1}\to0 \lt 1\), so the series converges.<br>
(b) \(\sum\frac{5^n}{n^3}\): \(\frac{a_{n+1}}{a_n}=\frac{5n^3}{(n+1)^3}=\frac{5}{(1+\frac1n)^3}\to5 \gt 1\), so the series diverges.</div></div>`
    },
    {
      id: "6.12",
      title: "Choosing a test",
      html: String.raw`<p>The notes give the tests one at a time. In the exam, you have to choose which one to use. This box puts the notes' advice in one place.</p>
<div class="method"><h4>Method: which test to use when</h4><ol>
<li><strong>Always start with the nth term test.</strong> Find \(\lim a_n\). If it is not 0, or does not exist, the series diverges and you are done. Examples: \(\frac{n}{\sqrt{n^2+1}}\to1\), \(3^{1/n}\to1\), \(\frac{4^n}{3^n+4^n}\to1\).</li>
<li><strong>Is it geometric</strong> (\(ar^{n-1}\)) <strong>or a p-series</strong> (\(1/n^p\))? Quote 2.19 or 2.20 directly.</li>
<li><strong>Does \(a_n\) split into partial fractions</strong> and does the question ask for the sum? Use the telescoping \(S_N\) method.</li>
<li><strong>Positive terms that are a ratio of powers of \(n\)</strong> (including roots)? Use the <strong>comparison test</strong> against \(1/n^p\), where \(p\) = (top degree) minus (bottom degree) with the sign flipped. If \(p \gt 1\), bound above. If \(p\le1\), bound below.</li>
<li><strong>Factorials \(n!\), or \(c^n\) mixed with powers of \(n\)</strong>? Use the <strong>ratio test</strong>.</li>
<li><strong>Alternating sign \((-1)^n\)</strong>? First try absolute convergence: test \(\sum|a_n|\). If \(\sum|a_n|\) converges, the series is absolutely convergent. If not, use the <strong>AST</strong> (positive, decreasing, tends to 0), which gives conditional convergence.</li>
<li><strong>\(\sin n\), \(\cos n\), or \((-2)^n\)-type signs that are not a clean alternation</strong>? Use <strong>absolute convergence</strong> with \(|\sin n|\le1\), and compare \(\sum|a_n|\).</li>
<li><strong>Power series \(\sum b_n(x-c)^n\)</strong>? Use the <strong>ratio test</strong> to get \(R\), then test the two endpoints \(x=c\pm R\) separately with the tests above.</li>
</ol></div>
<div class="pitfall"><h4>"Demonstrate the required conditions are satisfied"</h4><p>Examiners want one short line of justification for each hypothesis:</p>
<ul><li><strong>Comparison:</strong> "the terms are positive for all \(n\ge1\)", the inequality with a reason, and the name of the benchmark series and why it converges or diverges.</li>
<li><strong>AST:</strong> "\(b_n \gt 0\), \(b_n\) is decreasing because ..., and \(b_n\to0\)".</li>
<li><strong>Ratio:</strong> show the simplified \(|a_{n+1}/a_n|\), its limit \(L\), and the comparison of \(L\) with 1.</li>
<li><strong>Interval of convergence:</strong> substitute each endpoint, write out the resulting numerical series, and test it separately.</li></ul></div>`
    },
    {
      id: "6.13",
      title: "Power series and radius of convergence",
      html: String.raw`<div class="defn"><h4>Definition 2.32 (power series)</h4><p>A <strong>power series in \(x\) about \(c\)</strong> is a series
\[ \sum_{n=0}^\infty b_n(x-c)^n=b_0+b_1(x-c)+b_2(x-c)^2+\dots \]</p></div>
<p>Power series usually start at \(n=0\). All the powers are non-negative whole numbers, and the series is always infinite, so write the three dots. A polynomial such as \(1+2x+3x^2\) is not a power series, but \(1+2x+3x^2+\dots\) is.</p>
<p>Examples from the notes: \(\sum x^n\), \(\sum\frac{x^n}{n!}\), \(\sum n!\,x^n\) (all about 0), and \(\sum_{n\ge1}\frac{(-1)^{n+1}(x-1)^n}{n}\) (about 1).</p>
<div class="thm"><h4>Theorem 2.34 (radius of convergence)</h4><p>For \(\sum b_n(x-c)^n\), exactly one of the following holds:</p>
<ol type="a"><li>it converges absolutely for all \(x\in\mathbb{R}\) (\(R=\infty\));</li><li>it converges only at \(x=c\) (\(R=0\));</li><li>there is an \(R \gt 0\), the <strong>radius of convergence</strong>, such that the series converges for \(|x-c| \lt R\) and diverges for \(|x-c| \gt R\).</li></ol></div>
<p>The theorem says nothing about \(|x-c|=R\). The endpoints must be checked separately.</p>`
    },
    {
      id: "6.14",
      title: "Finding the interval of convergence",
      html: String.raw`<div class="method"><h4>Method: interval of convergence of \(\sum b_n(x-c)^n\)</h4><ol>
<li>Let \(a_n=b_n(x-c)^n\). Compute \(L=\lim\left|\frac{a_{n+1}}{a_n}\right|\). The powers cancel and leave \(L\) as a constant times \(|x-c|\) (or 0, or \(\infty\)).</li>
<li>The ratio test gives convergence when \(L \lt 1\). Solve this for an open interval \((c-R,c+R)\).
<ul><li>If \(L=0\) for every \(x\), the series converges for all \(x\in\mathbb{R}\).</li><li>If \(L=\infty\) for every \(x\ne c\), the series converges only at \(x=c\).</li></ul></li>
<li>For \(L \gt 1\) the series diverges. Say so.</li>
<li><strong>Endpoints:</strong> substitute \(x=c+R\) and \(x=c-R\) to get two ordinary numerical series. Test each one (nth term, p-series, AST, comparison). The ratio test is useless at the endpoints because \(L=1\) there.</li>
<li>State the answer as one of \((c-R,c+R)\), \([c-R,c+R)\), \((c-R,c+R]\) or \([c-R,c+R]\).</li></ol></div>
<div class="example"><h4>Example 2.35: \(\sum_{n\ge0}x^n\)</h4><div class="working">\(\left|\frac{x^{n+1}}{x^n}\right|=|x|\to|x|\), so the series converges for \(|x| \lt 1\).<br>At \(x=1\): \(\sum1\) diverges. At \(x=-1\): \(1-1+1-\dots\) diverges. The interval is \((-1,1)\).</div></div>
<div class="example"><h4>Example 2.36: \(\sum\frac{x^n}{n!}\)</h4><div class="working">\(\frac{|x|^{n+1}n!}{|x|^n(n+1)!}=\frac{|x|}{n+1}\to0 \lt 1\) for every \(x\). The series converges absolutely for all \(x\in\mathbb{R}\).</div></div>
<div class="example"><h4>Example 2.37: \(\sum n!\,x^n\)</h4><div class="working">The ratio is \(|x|(n+1)\to\infty\) unless \(x=0\). The series converges only at \(x=0\).</div></div>
<div class="example"><h4>Example 2.38: \(\sum_{n\ge1}\frac{(-1)^{n+1}(x-1)^n}{n}\)</h4><div class="working">The ratio is \(\frac{n}{n+1}|x-1|\to|x-1|\), so the series converges for \(|x-1| \lt 1\), that is, \(0 \lt x \lt 2\).<br>
At \(x=0\): \(\sum\frac{(-1)^{n+1}(-1)^n}{n}=-\sum\frac1n\), which diverges (harmonic).<br>
At \(x=2\): \(\sum\frac{(-1)^{n+1}}{n}\), which converges by the AST.<br>
The interval is \((0,2]\).</div></div>`
    },
    {
      id: "6.15",
      title: "Taylor and Maclaurin series",
      html: String.raw`<div class="defn"><h4>Definition 2.39 (Taylor series)</h4><p>If \(f\) has a power series about \(c\) with non-zero radius of convergence, then its coefficients are \(b_n=\frac{f^{(n)}(c)}{n!}\):
\[ f(x)=\sum_{n=0}^\infty\frac{f^{(n)}(c)}{n!}(x-c)^n=f(c)+f'(c)(x-c)+\frac{f''(c)}{2!}(x-c)^2+\frac{f'''(c)}{3!}(x-c)^3+\dots \]
This is the <strong>Taylor series of \(f\) about \(x=c\)</strong>. When \(c=0\) it is called the <strong>Maclaurin series</strong>.</p></div>
<div class="method"><h4>Method</h4><ol><li>Differentiate several times and spot the pattern for \(f^{(n)}(x)\).</li><li>Evaluate at \(x=c\) to get \(f^{(n)}(c)\).</li><li>Write \(\sum\frac{f^{(n)}(c)}{n!}(x-c)^n\), with the three dots if you write it out term by term.</li><li>Find the interval of convergence (6.14). The series only represents \(f\) inside that interval. If the question asks only for "the first \(k\) terms", you do not need the interval.</li></ol></div>
<div class="example"><h4>Example 2.40: \(e^x\) about 0</h4><div class="working">\(f^{(n)}(x)=e^x\), so \(f^{(n)}(0)=1\) and
\[ e^x=\sum_{n=0}^\infty\frac{x^n}{n!}=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\dots \]
This is valid for all \(x\in\mathbb{R}\) by Example 2.36.</div></div>
<div class="example"><h4>Example 2.41: \(\sin x\) about 0</h4><div class="working">The derivatives cycle \(\sin,\cos,-\sin,-\cos\), so at 0 they are \(0,1,0,-1,\dots\). Hence
\[ \sin x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{(2n+1)!}=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\dots \]
The ratio is \(\frac{|x|^2}{(2n+3)(2n+2)}\to0\), so the series is valid for all \(x\). Similarly \(\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\dots=\sum\frac{(-1)^nx^{2n}}{(2n)!}\) for all \(x\).</div></div>
<div class="example"><h4>Example 2.42: \(\ln x\) about 1</h4><div class="working">\(f^{(n)}(x)=(-1)^{n-1}(n-1)!\,x^{-n}\) for \(n\ge1\), so \(f^{(n)}(1)=(-1)^{n-1}(n-1)!\), and \(f(1)=0\). Hence
\[ \ln x=\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n}(x-1)^n, \]
valid on \((0,2]\) by Example 2.38. There is no Maclaurin series for \(\ln x\), because \(\ln0\) is undefined.</div></div>
<div class="example"><h4>Changing the centre: \(e^x\) about 2 (Dec 24)</h4><div class="working">Every derivative is \(e^x\), so \(f^{(n)}(2)=e^2\) and \(e^x=\sum\frac{e^2}{n!}(x-2)^n\). Shifting the centre changes the coefficients, not the method.</div></div>`
    },
    {
      id: "6.16",
      title: "The binomial series",
      html: String.raw`<div class="thm"><h4>Example 2.43: \((1+x)^p\) about 0, \(p\in\mathbb{R}\)</h4>
\[ (1+x)^p=1+\sum_{n=1}^\infty\frac{p(p-1)(p-2)\cdots(p-n+1)}{n!}x^n=1+px+\frac{p(p-1)}{2!}x^2+\frac{p(p-1)(p-2)}{3!}x^3+\dots \]
<p>If \(p\) is a non-negative integer, the series stops after finitely many terms. This is the binomial theorem, and it holds for all \(x\). Otherwise the ratio is \(\frac{|p-n|\,|x|}{n+1}\to|x|\), so the series converges for \(|x| \lt 1\). The endpoint behaviour depends on \(p\) and is not examinable.</p></div>
<div class="method"><h4>Using it</h4><p>Get a "1" inside the bracket first, then replace \(x\) by whatever multiplies it.</p></div>
<div class="example"><h4>Example 2.44</h4><div class="working">
(a) \(\sqrt{4+x}=2\left(1+\frac x4\right)^{1/2}=2\left(1+\frac12\cdot\frac x4+\frac{\frac12(-\frac12)}{2!}\cdot\frac{x^2}{16}+\dots\right)=2+\frac x4-\frac{x^2}{64}+\dots\)<br>
(b) \(\frac1{1-x}=(1+(-x))^{-1}=1+x+x^2+x^3+\dots\) on \((-1,1)\), which is the geometric series.<br>
(c) \(\frac1{1+x}=1-x+x^2-x^3+\dots\) on \((-1,1)\).</div></div>
<p>The centre matters. Expanded about \(x=1\) instead of 0, \(\frac1{1+x}\) has interval of convergence \((-1,3)\), which is wider. The truncated series are only good approximations inside the interval of convergence.</p>`
    }
  ],
  formulas: [
    { name: "Important limits", tex: String.raw`\frac{1}{n^k}\to 0\ (k>0),\qquad c^n\to 0\ (|c|<1),\qquad c^n \text{ diverges } (|c|>1 \text{ or } c=-1)` },
    { name: "Partial sum", tex: String.raw`S_N=\sum_{n=1}^{N}a_n,\qquad \sum_{n=1}^\infty a_n=S \iff S_N\to S` },
    { name: "Geometric series", tex: String.raw`\sum_{n=1}^\infty ar^{n-1}=\frac{a}{1-r}\ (|r|<1),\quad\text{divergent if }|r|\ge 1` },
    { name: "Geometric partial sum", tex: String.raw`S_N=\frac{a(1-r^N)}{1-r}\quad (r\neq 1)` },
    { name: "p-series", tex: String.raw`\sum_{n=1}^\infty \frac{1}{n^p}\ \text{converges iff } p>1` },
    { name: "nth term test", tex: String.raw`a_n\not\to 0\ \Rightarrow\ \sum a_n \text{ diverges}` },
    { name: "Alternating series test", tex: String.raw`a_n\ \text{decreasing},\ a_n\to 0\ \Rightarrow\ \sum (-1)^{n+1}a_n \text{ converges}` },
    { name: "Comparison test", tex: String.raw`0\le a_n\le b_n:\ \sum b_n \text{ conv.}\Rightarrow \sum a_n \text{ conv.};\ \sum a_n \text{ div.}\Rightarrow\sum b_n \text{ div.}` },
    { name: "Ratio test", tex: String.raw`L=\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|:\ L<1 \text{ abs. conv.},\ L>1 \text{ div.},\ L=1 \text{ inconclusive}` },
    { name: "Taylor series", tex: String.raw`f(x)=\sum_{n=0}^\infty \frac{f^{(n)}(c)}{n!}(x-c)^n` },
    { name: "Exponential", tex: String.raw`e^x=\sum_{n=0}^\infty\frac{x^n}{n!}=1+x+\frac{x^2}{2!}+\dots\quad(x\in\mathbb{R})` },
    { name: "Sine and cosine", tex: String.raw`\sin x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{(2n+1)!},\qquad \cos x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n)!}` },
    { name: "Logarithm about 1", tex: String.raw`\ln x=\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n}(x-1)^n\quad (0<x\le 2)` },
    { name: "Binomial series", tex: String.raw`(1+x)^p=1+px+\frac{p(p-1)}{2!}x^2+\frac{p(p-1)(p-2)}{3!}x^3+\dots\quad(|x|<1)` }
  ],
  flashcards: [
    { front: String.raw`When does \((c^n)\) converge, and to what?`, back: String.raw`\(c^n\to0\) if \(|c| \lt 1\); \(c^n\to1\) if \(c=1\); it diverges if \(|c| \gt 1\) or \(c=-1\).` },
    { front: String.raw`How do you find \(\lim\frac{\text{polynomial}}{\text{polynomial}}\) or a limit of a ratio of exponentials?`, back: String.raw`Divide the top and bottom by the dominant term <em>of the denominator</em>, then use \(1/n^k\to0\), \(r^n\to0\) for \(|r| \lt 1\), and the algebra of limits.` },
    { front: String.raw`\(\lim(\sqrt{n^2+n}-n)\)?`, back: String.raw`Multiply by the conjugate: \(\frac{n}{\sqrt{n^2+n}+n}=\frac1{\sqrt{1+1/n}+1}\to\frac12\).` },
    { front: String.raw`Definition: a series \(\sum a_n\) converges with sum \(S\) if ...`, back: String.raw`... the sequence of partial sums \(S_N=a_1+\dots+a_N\) converges to \(S\).` },
    { front: String.raw`Sum of a geometric series \(\sum_{n=1}^\infty ar^{n-1}\)?`, back: String.raw`\(\frac a{1-r}\) when \(|r| \lt 1\). It diverges when \(|r|\ge1\). Here \(a\) is the first term.` },
    { front: String.raw`For which \(p\) does \(\sum\frac1{n^p}\) converge?`, back: String.raw`For \(p \gt 1\) only. The harmonic series (\(p=1\)) and \(\sum\frac1{\sqrt n}\) diverge.` },
    { front: String.raw`State the nth term test.`, back: String.raw`If \(\sum a_n\) converges, then \(a_n\to0\). Equivalently, if \(a_n\not\to0\), the series diverges. If \(a_n\to0\), the test says nothing.` },
    { front: String.raw`Does \(a_n\to0\) imply \(\sum a_n\) converges?`, back: String.raw`No. \(\frac1n\to0\), but \(\sum\frac1n\) diverges.` },
    { front: String.raw`State the alternating series test and its conditions.`, back: String.raw`If \(a_n \gt 0\), \((a_n)\) is decreasing, and \(a_n\to0\), then \(\sum(-1)^{n+1}a_n\) converges.` },
    { front: String.raw`State the comparison test.`, back: String.raw`If \(0\le a_n\le b_n\): \(\sum b_n\) convergent \(\Rightarrow\) \(\sum a_n\) convergent; \(\sum a_n\) divergent \(\Rightarrow\) \(\sum b_n\) divergent. It also works if the inequality holds only eventually, or with \(a_n\le cb_n\).` },
    { front: String.raw`To prove divergence by comparison, which way must you bound?`, back: String.raw`From <strong>below</strong>, by a divergent series of non-negative terms: \(a_n\ge b_n\ge0\) with \(\sum b_n\) divergent.` },
    { front: String.raw`Define absolute and conditional convergence.`, back: String.raw`Absolutely convergent: \(\sum|a_n|\) converges, and this implies \(\sum a_n\) converges. Conditionally convergent: \(\sum a_n\) converges but \(\sum|a_n|\) diverges.` },
    { front: String.raw`Example of a conditionally convergent series?`, back: String.raw`\(\sum\frac{(-1)^{n+1}}{n}\). It converges by the AST, but \(\sum\frac1n\) diverges.` },
    { front: String.raw`State the ratio test.`, back: String.raw`With \(L=\lim|a_{n+1}/a_n|\): if \(L \lt 1\) the series is absolutely convergent; if \(L \gt 1\) it diverges; if \(L=1\) or the limit does not exist, there is no conclusion.` },
    { front: String.raw`When is the ratio test useless?`, back: String.raw`When \(L=1\). This happens for p-series, rational functions of \(n\), and at the endpoints of an interval of convergence.` },
    { front: String.raw`How do you handle \(\sum\frac{\sin n}{n^2}\)?`, back: String.raw`Use absolute convergence: \(0\le\frac{|\sin n|}{n^2}\le\frac1{n^2}\), and \(\sum\frac1{n^2}\) converges. So the series is absolutely convergent, and hence convergent.` },
    { front: String.raw`Three possibilities for where a power series \(\sum b_n(x-c)^n\) converges?`, back: String.raw`(a) All \(x\in\mathbb{R}\); (b) only \(x=c\); (c) \(|x-c| \lt R\), with divergence for \(|x-c| \gt R\) and the endpoints to be checked.` },
    { front: String.raw`Steps to find an interval of convergence?`, back: String.raw`Use the ratio test to get \(L\) in terms of \(|x-c|\). Solve \(L \lt 1\) to get \((c-R,c+R)\). Substitute each endpoint and test the resulting numerical series separately. State the interval with the correct brackets.` },
    { front: String.raw`Taylor series of \(f\) about \(c\)?`, back: String.raw`\(\sum_{n=0}^\infty\frac{f^{(n)}(c)}{n!}(x-c)^n\). When \(c=0\) it is the Maclaurin series.` },
    { front: String.raw`Maclaurin series of \(e^x\), \(\sin x\), \(\cos x\)?`, back: String.raw`\(e^x=\sum\frac{x^n}{n!}\), \(\sin x=\sum\frac{(-1)^nx^{2n+1}}{(2n+1)!}\), \(\cos x=\sum\frac{(-1)^nx^{2n}}{(2n)!}\). All are valid for every real \(x\).` },
    { front: String.raw`Taylor series of \(\ln x\) about 1 and its interval?`, back: String.raw`\(\sum_{n\ge1}\frac{(-1)^{n-1}}{n}(x-1)^n\), valid for \(0 \lt x\le2\).` },
    { front: String.raw`Binomial series \((1+x)^p\)?`, back: String.raw`\(1+px+\frac{p(p-1)}{2!}x^2+\frac{p(p-1)(p-2)}{3!}x^3+\dots\), valid for \(|x| \lt 1\). It terminates if \(p\) is a non-negative integer.` },
    { front: String.raw`\(\frac{n!}{(n+1)!}=\)?  \(\frac{(2n+1)!}{(2n+3)!}=\)?`, back: String.raw`\(\frac1{n+1}\) and \(\frac1{(2n+3)(2n+2)}\).` },
    { front: String.raw`Telescoping: \(\sum\frac1{n(n+1)}\)?`, back: String.raw`\(\frac1n-\frac1{n+1}\), so \(S_N=1-\frac1{N+1}\to1\).` },
    { front: String.raw`First thing to check for any series?`, back: String.raw`Whether \(a_n\to0\). If it does not, the series diverges by the nth term test.` }
  ],
  questions: [
    // ---------------- Tutorial Q1 ----------------
    {
      id: "ser-t1a", kind: "tutorial", source: "Tutorial Q1(a)", paper: null, qnum: null, part: null, marks: null,
      section: "6.3", difficulty: 1,
      stem: String.raw`You are given the \(n\)th term of nine sequences below. If it exists, find the limit of each of these sequences as \(n\to\infty\).`,
      prompt: String.raw`\(\dfrac{7-4n^2}{3+2n^2}\)`,
      hints: [String.raw`The dominant term top and bottom is \(n^2\).`, String.raw`Divide the numerator and the denominator by \(n^2\).`],
      solution: String.raw`<p>Divide the numerator and the denominator by \(n^2\):
\[ \frac{7-4n^2}{3+2n^2}=\frac{\frac7{n^2}-4}{\frac3{n^2}+2}. \]
Since \(\frac1{n^2}\to0\) (2.5), the algebra of limits gives \(\to\frac{0-4}{0+2}=-2\).</p>`,
      answer: String.raw`\(-2\)`
    },
    {
      id: "ser-t1b", kind: "tutorial", source: "Tutorial Q1(b)", paper: null, qnum: null, part: null, marks: null,
      section: "6.3", difficulty: 1,
      stem: String.raw`You are given the \(n\)th term of nine sequences below. If it exists, find the limit of each of these sequences as \(n\to\infty\).`,
      prompt: String.raw`\(\dfrac{4}{8-7n}\)`,
      hints: [String.raw`This is bottom-heavy.`, String.raw`Divide top and bottom by \(n\).`],
      solution: String.raw`<p>Divide by \(n\): \(\dfrac{4/n}{8/n-7}\to\dfrac{0}{0-7}=0\).</p>`,
      answer: String.raw`\(0\)`
    },
    {
      id: "ser-t1c", kind: "tutorial", source: "Tutorial Q1(c)", paper: null, qnum: null, part: null, marks: null,
      section: "6.3", difficulty: 1,
      stem: String.raw`You are given the \(n\)th term of nine sequences below. If it exists, find the limit of each of these sequences as \(n\to\infty\).`,
      prompt: String.raw`\(\dfrac{3^n+4^n}{4^n+5^n}\)`,
      hints: [String.raw`The dominant term of the denominator is \(5^n\).`, String.raw`Divide everything by \(5^n\) and use \(r^n\to0\) for \(|r| \lt 1\).`],
      solution: String.raw`<p>Divide the numerator and the denominator by \(5^n\):
\[ \frac{3^n+4^n}{4^n+5^n}=\frac{(3/5)^n+(4/5)^n}{(4/5)^n+1}. \]
Since \(|3/5| \lt 1\) and \(|4/5| \lt 1\), both \((3/5)^n\) and \((4/5)^n\) tend to 0 (2.6). So the limit is \(\frac{0+0}{0+1}=0\).</p>`,
      answer: String.raw`\(0\)`
    },
    {
      id: "ser-t1d", kind: "tutorial", source: "Tutorial Q1(d)", paper: null, qnum: null, part: null, marks: null,
      section: "6.2", difficulty: 1,
      stem: String.raw`You are given the \(n\)th term of nine sequences below. If it exists, find the limit of each of these sequences as \(n\to\infty\).`,
      prompt: String.raw`\(1002\)`,
      hints: [String.raw`This is a constant sequence.`],
      solution: String.raw`<p>The sequence is \(1002,1002,1002,\dots\). By 2.7, a constant sequence converges to its constant value, so the limit is 1002.</p>`,
      answer: String.raw`\(1002\)`
    },
    {
      id: "ser-t1e", kind: "tutorial", source: "Tutorial Q1(e)", paper: null, qnum: null, part: null, marks: null,
      section: "6.3", difficulty: 1,
      stem: String.raw`You are given the \(n\)th term of nine sequences below. If it exists, find the limit of each of these sequences as \(n\to\infty\).`,
      prompt: String.raw`\(\dfrac{3(-1)^{n+1}}{n^2+4n+5}\)`,
      hints: [String.raw`The numerator only takes the values \(\pm3\).`, String.raw`Bound the absolute value by something that tends to 0.`],
      solution: String.raw`<p>The numerator is always \(3\) or \(-3\), while the denominator grows without bound. More precisely,
\[ \left|\frac{3(-1)^{n+1}}{n^2+4n+5}\right|=\frac{3}{n^2+4n+5}\le\frac3{n^2}\to0. \]
The distance from 0 tends to 0, so the sequence converges to 0. Unlike Example 2.13, the sign changes do not matter here, because both values \(\pm\) something small approach the same number.</p>`,
      answer: String.raw`\(0\)`
    },
    {
      id: "ser-t1f", kind: "tutorial", source: "Tutorial Q1(f)", paper: null, qnum: null, part: null, marks: null,
      section: "6.2", difficulty: 1,
      stem: String.raw`You are given the \(n\)th term of nine sequences below. If it exists, find the limit of each of these sequences as \(n\to\infty\).`,
      prompt: String.raw`\(2+(-2)^n\)`,
      hints: [String.raw`Use 2.6 with \(c=-2\).`],
      solution: String.raw`<p>By 2.6, \((c^n)\) diverges when \(|c| \gt 1\), and here \(|-2|=2 \gt 1\). If \(2+(-2)^n\) converged to some \(a\), then \((-2)^n=(2+(-2)^n)-2\) would converge to \(a-2\) by Theorem 2.8, which is a contradiction. In fact the terms are \(0,6,-6,18,-30,\dots\), which swing in sign with growing size. The sequence diverges and has no limit.</p>`,
      answer: String.raw`Diverges (no limit)`
    },
    {
      id: "ser-t1g", kind: "tutorial", source: "Tutorial Q1(g)", paper: null, qnum: null, part: null, marks: null,
      section: "6.3", difficulty: 1,
      stem: String.raw`You are given the \(n\)th term of nine sequences below. If it exists, find the limit of each of these sequences as \(n\to\infty\).`,
      prompt: String.raw`\(\dfrac{8^n+1}{7^n}\)`,
      hints: [String.raw`Split the fraction into \((8/7)^n+(1/7)^n\).`],
      solution: String.raw`<p>\(\dfrac{8^n+1}{7^n}=\left(\tfrac87\right)^n+\left(\tfrac17\right)^n\). The second term tends to 0, but \(\frac87 \gt 1\), so \((8/7)^n\to\infty\) by 2.6. This sequence is top-heavy and diverges (\(\to\infty\)).</p>`,
      answer: String.raw`Diverges (\(\to\infty\))`
    },
    {
      id: "ser-t1h", kind: "tutorial", source: "Tutorial Q1(h)", paper: null, qnum: null, part: null, marks: null,
      section: "6.3", difficulty: 2,
      stem: String.raw`You are given the \(n\)th term of nine sequences below. If it exists, find the limit of each of these sequences as \(n\to\infty\).`,
      prompt: String.raw`\(\dfrac{n^2}{2n-1}-\dfrac{n^2}{2n+1}\)`,
      hints: [String.raw`Each term on its own diverges, so combine them into a single fraction first.`, String.raw`The common denominator is \(4n^2-1\).`],
      solution: String.raw`<p>Each fraction tends to \(\infty\), and "\(\infty-\infty\)" means nothing, so combine them first:
\[ \frac{n^2(2n+1)-n^2(2n-1)}{(2n-1)(2n+1)}=\frac{2n^2}{4n^2-1}. \]
Divide by \(n^2\): \(\dfrac{2}{4-\frac1{n^2}}\to\dfrac24=\dfrac12\).</p>`,
      answer: String.raw`\(\tfrac12\)`
    },
    {
      id: "ser-t1i", kind: "tutorial", source: "Tutorial Q1(i)", paper: null, qnum: null, part: null, marks: null,
      section: "6.3", difficulty: 2,
      stem: String.raw`You are given the \(n\)th term of nine sequences below. If it exists, find the limit of each of these sequences as \(n\to\infty\).`,
      prompt: String.raw`\(\sqrt{n+1}-\sqrt{n}\)`,
      hints: [String.raw`Multiply by \(\frac{\sqrt{n+1}+\sqrt n}{\sqrt{n+1}+\sqrt n}\).`],
      solution: String.raw`<p>Multiply by the conjugate over itself, which is multiplying by 1:
\[ \sqrt{n+1}-\sqrt n=\frac{(n+1)-n}{\sqrt{n+1}+\sqrt n}=\frac{1}{\sqrt{n+1}+\sqrt n}. \]
The denominator is at least \(\sqrt n\), so \(0 \lt \frac1{\sqrt{n+1}+\sqrt n}\le\frac1{\sqrt n}=\frac1{n^{1/2}}\to0\). The limit is 0.</p>`,
      answer: String.raw`\(0\)`
    },
    // ---------------- Tutorial Q2 ----------------
    {
      id: "ser-t2", kind: "tutorial", source: "Tutorial Q2", paper: null, qnum: null, part: null, marks: null,
      section: "6.5", difficulty: 2,
      stem: "",
      prompt: String.raw`Using the method of partial fractions, find the value of \[ \sum_{n=1}^\infty\frac{1}{4n^2-1}. \]`,
      hints: [String.raw`\(4n^2-1=(2n-1)(2n+1)\).`, String.raw`Write out \(S_N\) and watch adjacent terms cancel.`],
      solution: String.raw`<p>Factorise: \(4n^2-1=(2n-1)(2n+1)\). Write \(\frac1{(2n-1)(2n+1)}=\frac A{2n-1}+\frac B{2n+1}\), so \(1=A(2n+1)+B(2n-1)\).</p>
<ul><li>Setting \(n=\frac12\) gives \(1=2A\), so \(A=\frac12\).</li><li>Setting \(n=-\frac12\) gives \(1=-2B\), so \(B=-\frac12\).</li></ul>
<p>So \(a_n=\frac12\left(\frac1{2n-1}-\frac1{2n+1}\right)\), and the partial sum is
\[ S_N=\frac12\left[\left(1-\tfrac13\right)+\left(\tfrac13-\tfrac15\right)+\dots+\left(\tfrac1{2N-1}-\tfrac1{2N+1}\right)\right]=\frac12\left(1-\frac1{2N+1}\right). \]
As \(N\to\infty\), \(\frac1{2N+1}\to0\), so \(S_N\to\frac12\). The series converges with sum \(\frac12\).</p>`,
      answer: String.raw`\(\tfrac12\)`
    },
    // ---------------- Tutorial Q3 ----------------
    {
      id: "ser-t3a", kind: "tutorial", source: "Tutorial Q3(a)", paper: null, qnum: null, part: null, marks: null,
      section: "6.6", difficulty: 1,
      stem: String.raw`Determine whether the following geometric series converge. If they do, find the sum.`,
      prompt: String.raw`\(3+\dfrac34+\dfrac3{4^2}+\dfrac3{4^3}+\dots\)`,
      hints: [String.raw`Identify the first term \(a\) and the ratio \(r\).`],
      solution: String.raw`<p>This is geometric with first term \(a=3\) and ratio \(r=\frac14\). Since \(|r| \lt 1\), it converges by 2.19, with sum
\[ \frac{a}{1-r}=\frac{3}{3/4}=4. \]</p>`,
      answer: String.raw`Converges, sum \(4\)`
    },
    {
      id: "ser-t3b", kind: "tutorial", source: "Tutorial Q3(b)", paper: null, qnum: null, part: null, marks: null,
      section: "6.6", difficulty: 1,
      stem: String.raw`Determine whether the following geometric series converge. If they do, find the sum.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty 2^{-n}3^{n-1}\)`,
      hints: [String.raw`Write it in the form \(ar^{n-1}\).`],
      solution: String.raw`<p>\(2^{-n}3^{n-1}=\frac12\cdot\frac{3^{n-1}}{2^{n-1}}=\frac12\left(\frac32\right)^{n-1}\). This is geometric with \(a=\frac12\) and \(r=\frac32\). Since \(|r|=\frac32\ge1\), the series diverges by 2.19. Alternatively, the terms do not tend to 0, so it diverges by the nth term test.</p>`,
      answer: String.raw`Diverges (\(r=\tfrac32\))`
    },
    {
      id: "ser-t3c", kind: "tutorial", source: "Tutorial Q3(c)", paper: null, qnum: null, part: null, marks: null,
      section: "6.6", difficulty: 1,
      stem: String.raw`Determine whether the following geometric series converge. If they do, find the sum.`,
      prompt: String.raw`\(4-\dfrac43+\dfrac4{3^2}-\dfrac4{3^3}+\dots\)`,
      hints: [String.raw`The ratio is negative.`],
      solution: String.raw`<p>This is geometric with \(a=4\) and \(r=-\frac13\). Since \(|r|=\frac13 \lt 1\), it converges, with sum
\[ \frac{4}{1-(-\frac13)}=\frac{4}{4/3}=3. \]</p>`,
      answer: String.raw`Converges, sum \(3\)`
    },
    // ---------------- Tutorial Q4 ----------------
    {
      id: "ser-t4a", kind: "tutorial", source: "Tutorial Q4(a)", paper: null, qnum: null, part: null, marks: null,
      section: "6.7", difficulty: 1,
      stem: String.raw`Use the \(n\)th term test to investigate the following infinite series. You should state your conclusions with your working.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{3n}{5n-1}\)`,
      hints: [String.raw`Find \(\lim a_n\).`],
      solution: String.raw`<p>\(a_n=\dfrac{3n}{5n-1}=\dfrac{3}{5-\frac1n}\to\dfrac35\). Since \(a_n\not\to0\), the series diverges by the nth term test.</p>`,
      answer: String.raw`Diverges (\(a_n\to\tfrac35\neq0\))`
    },
    {
      id: "ser-t4b", kind: "tutorial", source: "Tutorial Q4(b)", paper: null, qnum: null, part: null, marks: null,
      section: "6.7", difficulty: 1,
      stem: String.raw`Use the \(n\)th term test to investigate the following infinite series. You should state your conclusions with your working.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\ln\left(\frac{3n}{5n-1}\right)\)`,
      hints: [String.raw`Use part (a) and the continuity of \(\ln\).`],
      solution: String.raw`<p>From (a), \(\frac{3n}{5n-1}\to\frac35\). Since \(\ln\) is continuous at \(\frac35\), \(a_n=\ln\frac{3n}{5n-1}\to\ln\frac35\). This is not 0, because \(\frac35\neq1\); in fact \(\ln\frac35\approx-0.51\). So \(a_n\not\to0\), and the series diverges by the nth term test.</p>`,
      answer: String.raw`Diverges (\(a_n\to\ln\tfrac35\neq0\))`
    },
    {
      id: "ser-t4c", kind: "tutorial", source: "Tutorial Q4(c)", paper: null, qnum: null, part: null, marks: null,
      section: "6.7", difficulty: 1,
      stem: String.raw`Use the \(n\)th term test to investigate the following infinite series. You should state your conclusions with your working.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{3n}{5n^2-1}\)`,
      hints: [String.raw`This is bottom-heavy, so what does that mean for the test?`],
      solution: String.raw`<p>\(a_n=\dfrac{3n}{5n^2-1}=\dfrac{3/n}{5-1/n^2}\to0\). Since \(a_n\to0\), <strong>the nth term test is inconclusive</strong>: it tells us nothing about this series.</p>
<p>For completeness, a different test settles it. For \(n\ge1\) the terms are positive, and \(5n^2-1\le5n^2\), so \(\frac{3n}{5n^2-1}\ge\frac{3n}{5n^2}=\frac35\cdot\frac1n\ge0\). Since \(\sum\frac1n\) diverges, the series diverges by comparison.</p>`,
      answer: String.raw`nth term test inconclusive (\(a_n\to0\)); the series actually diverges by comparison with \(\sum\frac1n\)`
    },
    // ---------------- Tutorial Q5 ----------------
    {
      id: "ser-t5a", kind: "tutorial", source: "Tutorial Q5(a)", paper: null, qnum: null, part: null, marks: null,
      section: "6.9", difficulty: 1,
      stem: String.raw`Use the comparison test to determine which of the following infinite series converge and which diverge.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{1}{n^4+n^2+1}\)`,
      hints: [String.raw`Make the denominator smaller.`],
      solution: String.raw`<p>For all \(n\ge1\), \(n^4+n^2+1\ge n^4 \gt 0\), so
\[ 0\le\frac1{n^4+n^2+1}\le\frac1{n^4}. \]
\(\sum\frac1{n^4}\) is a p-series with \(p=4 \gt 1\), so it converges. By the comparison test, the series converges.</p>`,
      answer: String.raw`Converges`
    },
    {
      id: "ser-t5b", kind: "tutorial", source: "Tutorial Q5(b)", paper: null, qnum: null, part: null, marks: null,
      section: "6.9", difficulty: 1,
      stem: String.raw`Use the comparison test to determine which of the following infinite series converge and which diverge.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{2+\cos n}{n^2}\)`,
      hints: [String.raw`\(-1\le\cos n\le1\).`],
      solution: String.raw`<p>Since \(-1\le\cos n\le1\), we have \(1\le2+\cos n\le3\). So the terms are positive and
\[ 0\le\frac{2+\cos n}{n^2}\le\frac3{n^2}. \]
\(\sum\frac1{n^2}\) converges (\(p=2 \gt 1\)), so \(\sum\frac3{n^2}\) converges, using the constant \(c=3\) form of the test. The series converges by comparison.</p>`,
      answer: String.raw`Converges`
    },
    {
      id: "ser-t5c", kind: "tutorial", source: "Tutorial Q5(c)", paper: null, qnum: null, part: null, marks: null,
      section: "6.9", difficulty: 1,
      stem: String.raw`Use the comparison test to determine which of the following infinite series converge and which diverge.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{1}{n3^n}\)`,
      hints: [String.raw`\(n3^n\ge3^n\).`],
      solution: String.raw`<p>For \(n\ge1\), \(n3^n\ge3^n \gt 0\), so \(0\le\frac1{n3^n}\le\left(\frac13\right)^n\). The geometric series \(\sum(\frac13)^n\) has \(|r|=\frac13 \lt 1\), so it converges. By comparison, the series converges.</p>`,
      answer: String.raw`Converges`
    },
    {
      id: "ser-t5d", kind: "tutorial", source: "Tutorial Q5(d)", paper: null, qnum: null, part: null, marks: null,
      section: "6.9", difficulty: 2,
      stem: String.raw`Use the comparison test to determine which of the following infinite series converge and which diverge.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{n^2}{n^3+1}\)`,
      hints: [String.raw`This behaves like \(\frac1n\), so expect divergence and bound below.`, String.raw`\(n^3+1\le n^3+n^3=2n^3\) for \(n\ge1\).`],
      solution: String.raw`<p>The terms are positive. For \(n\ge1\), \(1\le n^3\), so \(n^3+1\le2n^3\). Hence
\[ \frac{n^2}{n^3+1}\ge\frac{n^2}{2n^3}=\frac12\cdot\frac1n\ge0. \]
\(\sum\frac1n\) diverges (harmonic, \(p=1\)), so \(\sum\frac1{2n}\) diverges too. The series is bounded below by a divergent series, so it diverges by the comparison test.</p>`,
      answer: String.raw`Diverges`
    },
    // ---------------- Tutorial Q6 ----------------
    {
      id: "ser-t6a", kind: "tutorial", source: "Tutorial Q6(a)", paper: null, qnum: null, part: null, marks: null,
      section: "6.11", difficulty: 1,
      stem: String.raw`Use the ratio test to determine which of the following infinite series converge and which diverge.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{3n+1}{2^n}\)`,
      hints: [String.raw`\(a_{n+1}=\frac{3(n+1)+1}{2^{n+1}}=\frac{3n+4}{2^{n+1}}\).`],
      solution: String.raw`<p>The terms are positive, and
\[ \frac{a_{n+1}}{a_n}=\frac{3n+4}{2^{n+1}}\cdot\frac{2^n}{3n+1}=\frac12\cdot\frac{3n+4}{3n+1}=\frac12\cdot\frac{3+4/n}{3+1/n}\to\frac12. \]
\(L=\frac12 \lt 1\), so the series converges by the ratio test.</p>`,
      answer: String.raw`Converges (\(L=\tfrac12\))`
    },
    {
      id: "ser-t6b", kind: "tutorial", source: "Tutorial Q6(b)", paper: null, qnum: null, part: null, marks: null,
      section: "6.11", difficulty: 1,
      stem: String.raw`Use the ratio test to determine which of the following infinite series converge and which diverge.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{3^n}{n^2+4}\)`,
      hints: [String.raw`\(\frac{3^{n+1}}{3^n}=3\).`],
      solution: String.raw`<p>The terms are positive, and
\[ \frac{a_{n+1}}{a_n}=\frac{3^{n+1}}{(n+1)^2+4}\cdot\frac{n^2+4}{3^n}=3\cdot\frac{n^2+4}{n^2+2n+5}=3\cdot\frac{1+4/n^2}{1+2/n+5/n^2}\to3. \]
\(L=3 \gt 1\), so the series diverges by the ratio test.</p>`,
      answer: String.raw`Diverges (\(L=3\))`
    },
    {
      id: "ser-t6c", kind: "tutorial", source: "Tutorial Q6(c)", paper: null, qnum: null, part: null, marks: null,
      section: "6.11", difficulty: 1,
      stem: String.raw`Use the ratio test to determine which of the following infinite series converge and which diverge.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{1002^n}{n!}\)`,
      hints: [String.raw`\(\frac{n!}{(n+1)!}=\frac1{n+1}\).`],
      solution: String.raw`<p>The terms are positive, and
\[ \frac{a_{n+1}}{a_n}=\frac{1002^{n+1}}{(n+1)!}\cdot\frac{n!}{1002^n}=\frac{1002}{n+1}\to0. \]
\(L=0 \lt 1\), so the series converges by the ratio test, even though the first thousand or so terms grow.</p>`,
      answer: String.raw`Converges (\(L=0\))`
    },
    {
      id: "ser-t6d", kind: "tutorial", source: "Tutorial Q6(d)", paper: null, qnum: null, part: null, marks: null,
      section: "6.11", difficulty: 2,
      stem: String.raw`Use the ratio test to determine which of the following infinite series converge and which diverge.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{n!}{e^n}\)`,
      hints: [String.raw`The ratio is \(\frac{n+1}{e}\).`],
      solution: String.raw`<p>The terms are positive, and
\[ \frac{a_{n+1}}{a_n}=\frac{(n+1)!}{e^{n+1}}\cdot\frac{e^n}{n!}=\frac{n+1}{e}\to\infty. \]
The ratio is eventually greater than 1 (once \(n+1 \gt e\), that is, for \(n\ge2\)), so the terms increase from then on and cannot tend to 0. The series diverges, by the reasoning in the ratio test's \(L \gt 1\) case. Equivalently, it diverges by the nth term test.</p>`,
      answer: String.raw`Diverges (ratio \(\to\infty\))`
    },
    // ---------------- Tutorial Q7 ----------------
    {
      id: "ser-t7a", kind: "tutorial", source: "Tutorial Q7(a)", paper: null, qnum: null, part: null, marks: null,
      section: "6.10", difficulty: 1,
      stem: String.raw`Using any tests you see fit, determine whether the following series are absolutely convergent, conditionally convergent or divergent.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n^2+7}\)`,
      hints: [String.raw`Look at \(\sum|a_n|\).`],
      solution: String.raw`<p>\(|a_n|=\dfrac1{n^2+7}\), and \(0\le\dfrac1{n^2+7}\le\dfrac1{n^2}\). Since \(\sum\frac1{n^2}\) converges (\(p=2 \gt 1\)), \(\sum|a_n|\) converges by comparison. The series is <strong>absolutely convergent</strong>, and hence convergent.</p>`,
      answer: String.raw`Absolutely convergent`
    },
    {
      id: "ser-t7b", kind: "tutorial", source: "Tutorial Q7(b)", paper: null, qnum: null, part: null, marks: null,
      section: "6.10", difficulty: 2,
      stem: String.raw`Using any tests you see fit, determine whether the following series are absolutely convergent, conditionally convergent or divergent.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n^{2/3}}\)`,
      hints: [String.raw`\(\sum|a_n|\) is a p-series with \(p=\frac23\).`, String.raw`Then try the alternating series test.`],
      solution: String.raw`<p><strong>Absolute convergence:</strong> \(\sum|a_n|=\sum\frac1{n^{2/3}}\) is a p-series with \(p=\frac23\le1\), so it diverges. The series is not absolutely convergent.</p>
<p><strong>Convergence:</strong> \((-1)^{n-1}=(-1)^{n+1}\), so the series is \(\sum(-1)^{n+1}b_n\) with \(b_n=\frac1{n^{2/3}}\). Check the AST conditions:</p>
<ul><li>\(b_n \gt 0\) for all \(n\);</li><li>\(b_n\) is decreasing, because \(n^{2/3}\) increases with \(n\);</li><li>\(b_n\to0\) by 2.5 with \(k=\frac23 \gt 0\).</li></ul>
<p>So the series converges by the alternating series test. It converges but not absolutely, so it is <strong>conditionally convergent</strong>.</p>`,
      answer: String.raw`Conditionally convergent`
    },
    {
      id: "ser-t7c", kind: "tutorial", source: "Tutorial Q7(c)", paper: null, qnum: null, part: null, marks: null,
      section: "6.10", difficulty: 1,
      stem: String.raw`Using any tests you see fit, determine whether the following series are absolutely convergent, conditionally convergent or divergent.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty(-1)^{n-1}\frac{5}{n^3+1}\)`,
      hints: [String.raw`Compare \(|a_n|\) with \(\frac5{n^3}\).`],
      solution: String.raw`<p>\(|a_n|=\dfrac5{n^3+1}\), and \(0\le\dfrac5{n^3+1}\le\dfrac5{n^3}\). Since \(\sum\frac1{n^3}\) converges (\(p=3\)), \(\sum|a_n|\) converges by comparison. The series is <strong>absolutely convergent</strong>.</p>`,
      answer: String.raw`Absolutely convergent`
    },
    // ---------------- Tutorial Q8 ----------------
    {
      id: "ser-t8a", kind: "tutorial", source: "Tutorial Q8(a)", paper: null, qnum: null, part: null, marks: null,
      section: "6.12", difficulty: 2,
      stem: String.raw`Determine whether the following infinite series converge or diverge. You may use any appropriate test.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{\sqrt n}{n^2+1}\)`,
      hints: [String.raw`The terms behave like \(n^{1/2}/n^2=n^{-3/2}\).`],
      solution: String.raw`<p>The terms are positive. Since \(n^2+1\ge n^2\),
\[ 0\le\frac{\sqrt n}{n^2+1}\le\frac{n^{1/2}}{n^2}=\frac1{n^{3/2}}. \]
\(\sum\frac1{n^{3/2}}\) converges (\(p=\frac32 \gt 1\)), so the series converges by comparison.</p>`,
      answer: String.raw`Converges`
    },
    {
      id: "ser-t8b", kind: "tutorial", source: "Tutorial Q8(b)", paper: null, qnum: null, part: null, marks: null,
      section: "6.12", difficulty: 2,
      stem: String.raw`Determine whether the following infinite series converge or diverge. You may use any appropriate test.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{2}{n^3+e^n}\)`,
      hints: [String.raw`Drop either term in the denominator to get an upper bound.`],
      solution: String.raw`<p>The terms are positive. Since \(n^3+e^n\ge e^n \gt 0\),
\[ 0\le\frac2{n^3+e^n}\le\frac2{e^n}=2\left(\frac1e\right)^n. \]
The geometric series \(\sum(1/e)^n\) has \(|r|=\frac1e \lt 1\), so it converges. By comparison (with constant \(c=2\)), the series converges. Using \(\le\frac2{n^3}\) with \(p=3\) works equally well.</p>`,
      answer: String.raw`Converges`
    },
    {
      id: "ser-t8c", kind: "tutorial", source: "Tutorial Q8(c)", paper: null, qnum: null, part: null, marks: null,
      section: "6.7", difficulty: 1,
      stem: String.raw`Determine whether the following infinite series converge or diverge. You may use any appropriate test.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty3^{1/n}\)`,
      hints: [String.raw`What does \(3^{1/n}\) tend to?`],
      solution: String.raw`<p>For every \(n\), \(\frac1n \gt 0\), so \(3^{1/n} \gt 3^0=1\). The terms are all greater than 1, so they cannot tend to 0. In fact \(3^{1/n}\to3^0=1\). The series diverges by the nth term test.</p>`,
      answer: String.raw`Diverges (\(a_n\to1\))`
    },
    // ---------------- Tutorial Q9 ----------------
    {
      id: "ser-t9a", kind: "tutorial", source: "Tutorial Q9(a)", paper: null, qnum: null, part: null, marks: null,
      section: "6.14", difficulty: 2,
      stem: String.raw`Find the intervals of convergence for the following power series about \(x=0\).`,
      prompt: String.raw`\(\displaystyle\sum_{n=0}^\infty\frac{x^n}{n^2+4}\)`,
      hints: [String.raw`The ratio test gives \(L=|x|\).`, String.raw`At \(x=\pm1\), compare \(\frac1{n^2+4}\) with \(\frac1{n^2}\).`],
      solution: String.raw`<p><strong>Ratio test.</strong> With \(a_n=\frac{x^n}{n^2+4}\),
\[ \left|\frac{a_{n+1}}{a_n}\right|=|x|\cdot\frac{n^2+4}{(n+1)^2+4}=|x|\cdot\frac{1+4/n^2}{1+2/n+5/n^2}\to|x|. \]
The series converges for \(|x| \lt 1\) and diverges for \(|x| \gt 1\), so \(R=1\).</p>
<p><strong>\(x=1\):</strong> \(\sum_{n\ge0}\frac1{n^2+4}\). The terms are positive, and for \(n\ge1\), \(\frac1{n^2+4}\le\frac1{n^2}\), where \(\sum\frac1{n^2}\) converges. The single extra term at \(n=0\) does not affect convergence, so the series converges.</p>
<p><strong>\(x=-1\):</strong> \(\sum\frac{(-1)^n}{n^2+4}\). Its absolute values form the \(x=1\) series, which converges. So it is absolutely convergent, and hence convergent.</p>
<p>The interval of convergence is \([-1,1]\).</p>`,
      answer: String.raw`\([-1,1]\)`
    },
    {
      id: "ser-t9b", kind: "tutorial", source: "Tutorial Q9(b)", paper: null, qnum: null, part: null, marks: null,
      section: "6.14", difficulty: 2,
      stem: String.raw`Find the intervals of convergence for the following power series about \(x=0\).`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{x^n}{4^n\sqrt n}\)`,
      hints: [String.raw`\(L=\frac{|x|}{4}\), so \(R=4\).`, String.raw`At \(x=4\) you get a p-series, and at \(x=-4\) an alternating series.`],
      solution: String.raw`<p><strong>Ratio test.</strong>
\[ \left|\frac{a_{n+1}}{a_n}\right|=\frac{|x|^{n+1}}{4^{n+1}\sqrt{n+1}}\cdot\frac{4^n\sqrt n}{|x|^n}=\frac{|x|}4\sqrt{\frac{n}{n+1}}=\frac{|x|}{4}\cdot\frac{1}{\sqrt{1+1/n}}\to\frac{|x|}4. \]
The series converges for \(|x| \lt 4\) and diverges for \(|x| \gt 4\).</p>
<p><strong>\(x=4\):</strong> \(\sum\frac{4^n}{4^n\sqrt n}=\sum\frac1{n^{1/2}}\), a p-series with \(p=\frac12\le1\). It diverges.</p>
<p><strong>\(x=-4\):</strong> \(\sum\frac{(-1)^n}{\sqrt n}=-\sum\frac{(-1)^{n+1}}{\sqrt n}\). Here \(b_n=\frac1{\sqrt n}\) is positive, decreasing (because \(\sqrt n\) increases) and tends to 0. So the series converges by the AST.</p>
<p>The interval of convergence is \([-4,4)\).</p>`,
      answer: String.raw`\([-4,4)\)`
    },
    {
      id: "ser-t9c", kind: "tutorial", source: "Tutorial Q9(c)", paper: null, qnum: null, part: null, marks: null,
      section: "6.14", difficulty: 1,
      stem: String.raw`Find the intervals of convergence for the following power series about \(x=0\).`,
      prompt: String.raw`\(\displaystyle\sum_{n=0}^\infty\frac{(10x)^n}{n!}\)`,
      hints: [String.raw`This is like Example 2.36.`],
      solution: String.raw`<p>\[ \left|\frac{a_{n+1}}{a_n}\right|=\frac{|10x|^{n+1}n!}{|10x|^n(n+1)!}=\frac{10|x|}{n+1}\to0 \lt 1 \]
for every real \(x\). The series converges absolutely for all \(x\), so the interval is \((-\infty,\infty)=\mathbb{R}\). Its sum is in fact \(e^{10x}\).</p>`,
      answer: String.raw`All \(x\in\mathbb{R}\)`
    },
    // ---------------- Tutorial Q10 ----------------
    {
      id: "ser-t10a", kind: "tutorial", source: "Tutorial Q10(a)", paper: null, qnum: null, part: null, marks: null,
      section: "6.15", difficulty: 2,
      stem: "",
      prompt: String.raw`Find the first five terms of the Taylor series of \(\sin(2x)\) about the point \(x=\pi/8\).`,
      hints: [String.raw`Each derivative brings out a factor of 2. At \(\pi/8\), \(2x=\pi/4\).`, String.raw`\(\sin\frac\pi4=\cos\frac\pi4=\frac{\sqrt2}2\).`],
      solution: String.raw`<p>Let \(f(x)=\sin2x\). At \(x=\frac\pi8\) we have \(2x=\frac\pi4\), so \(\sin\) and \(\cos\) both equal \(\frac{\sqrt2}2\).</p>
\[ \begin{aligned} f&=\sin2x &&\Rightarrow f(\tfrac\pi8)=\tfrac{\sqrt2}2\\ f'&=2\cos2x &&\Rightarrow f'(\tfrac\pi8)=\sqrt2\\ f''&=-4\sin2x &&\Rightarrow f''(\tfrac\pi8)=-2\sqrt2\\ f'''&=-8\cos2x &&\Rightarrow f'''(\tfrac\pi8)=-4\sqrt2\\ f^{(4)}&=16\sin2x &&\Rightarrow f^{(4)}(\tfrac\pi8)=8\sqrt2 \end{aligned} \]
<p>Using \(\frac{f^{(n)}(c)}{n!}(x-c)^n\):
\[ \sin2x=\frac{\sqrt2}2+\sqrt2\left(x-\tfrac\pi8\right)-\sqrt2\left(x-\tfrac\pi8\right)^2-\frac{2\sqrt2}3\left(x-\tfrac\pi8\right)^3+\frac{\sqrt2}3\left(x-\tfrac\pi8\right)^4+\dots \]
(The coefficients come from \(\frac{-2\sqrt2}{2}\), \(\frac{-4\sqrt2}{6}\) and \(\frac{8\sqrt2}{24}\).)</p>`,
      answer: String.raw`\(\frac{\sqrt2}2+\sqrt2(x-\frac\pi8)-\sqrt2(x-\frac\pi8)^2-\frac{2\sqrt2}3(x-\frac\pi8)^3+\frac{\sqrt2}3(x-\frac\pi8)^4+\dots\)`
    },
    {
      id: "ser-t10b", kind: "tutorial", source: "Tutorial Q10(b)", paper: null, qnum: null, part: null, marks: null,
      section: "6.15", difficulty: 2,
      stem: "",
      prompt: String.raw`Find the first three terms of the Taylor series of \(\tan(x)\) about the point \(x=\pi/4\).`,
      hints: [String.raw`\(\frac{d}{dx}\tan x=\sec^2x\) and \(\frac{d}{dx}\sec^2x=2\sec^2x\tan x\).`, String.raw`\(\tan\frac\pi4=1\) and \(\sec^2\frac\pi4=2\).`],
      solution: String.raw`<p>\(f=\tan x\), \(f'=\sec^2x\), \(f''=2\sec x\cdot\sec x\tan x=2\sec^2x\tan x\).</p>
<p>At \(x=\frac\pi4\): \(\tan\frac\pi4=1\) and \(\sec^2\frac\pi4=\frac1{\cos^2(\pi/4)}=2\). So \(f=1\), \(f'=2\) and \(f''=2\cdot2\cdot1=4\).</p>
\[ \tan x=1+2\left(x-\tfrac\pi4\right)+\frac42\left(x-\tfrac\pi4\right)^2+\dots=1+2\left(x-\tfrac\pi4\right)+2\left(x-\tfrac\pi4\right)^2+\dots \]`,
      answer: String.raw`\(1+2(x-\frac\pi4)+2(x-\frac\pi4)^2+\dots\)`
    },
    // ---------------- Tutorial Q11 ----------------
    {
      id: "ser-t11a", kind: "tutorial", source: "Tutorial Q11(a)", paper: null, qnum: null, part: null, marks: null,
      section: "6.15", difficulty: 1,
      stem: String.raw`You are given three functions \(f(x)\) together with points \(x=c\) below. Find the Taylor series of \(f(x)\) about \(c\), giving the interval of convergence in each case.`,
      prompt: String.raw`\(f(x)=e^{3x}\) about \(x=0\)`,
      hints: [String.raw`\(f^{(n)}(x)=3^ne^{3x}\).`],
      solution: String.raw`<p>\(f^{(n)}(x)=3^ne^{3x}\), so \(f^{(n)}(0)=3^n\) and
\[ e^{3x}=\sum_{n=0}^\infty\frac{3^n}{n!}x^n=1+3x+\frac{9x^2}{2!}+\frac{27x^3}{3!}+\dots \]
<strong>Interval:</strong> \(\left|\frac{a_{n+1}}{a_n}\right|=\frac{3^{n+1}|x|^{n+1}n!}{(n+1)!\,3^n|x|^n}=\frac{3|x|}{n+1}\to0 \lt 1\) for all \(x\). The series converges for all \(x\in\mathbb{R}\).</p>`,
      answer: String.raw`\(\sum_{n=0}^\infty\frac{3^nx^n}{n!}\), valid for all \(x\in\mathbb{R}\)`
    },
    {
      id: "ser-t11b", kind: "tutorial", source: "Tutorial Q11(b)", paper: null, qnum: null, part: null, marks: null,
      section: "6.15", difficulty: 2,
      stem: String.raw`You are given three functions \(f(x)\) together with points \(x=c\) below. Find the Taylor series of \(f(x)\) about \(c\), giving the interval of convergence in each case.`,
      prompt: String.raw`\(f(x)=\dfrac{1}{1-2x}\) about \(x=0\)`,
      hints: [String.raw`\(f^{(n)}(x)=n!\,2^n(1-2x)^{-(n+1)}\).`, String.raw`Check \(x=\pm\frac12\) separately.`],
      solution: String.raw`<p>\(f=(1-2x)^{-1}\), \(f'=2(1-2x)^{-2}\), \(f''=2\cdot2\cdot2(1-2x)^{-3}\), and in general \(f^{(n)}(x)=n!\,2^n(1-2x)^{-(n+1)}\). So \(f^{(n)}(0)=n!\,2^n\) and
\[ \frac1{1-2x}=\sum_{n=0}^\infty2^nx^n=1+2x+4x^2+8x^3+\dots \]
This is the geometric series with ratio \(2x\).</p>
<p><strong>Ratio test:</strong> \(\left|\frac{2^{n+1}x^{n+1}}{2^nx^n}\right|=2|x|\), so the series converges for \(|x| \lt \frac12\) and diverges for \(|x| \gt \frac12\).</p>
<p><strong>\(x=\frac12\):</strong> \(\sum1^n=1+1+\dots\), which diverges (the terms do not tend to 0).<br><strong>\(x=-\frac12\):</strong> \(\sum(-1)^n=1-1+1-\dots\), which diverges (the terms do not tend to 0).</p>
<p>The interval of convergence is \(\left(-\frac12,\frac12\right)\).</p>`,
      answer: String.raw`\(\sum_{n=0}^\infty 2^nx^n\) on \((-\tfrac12,\tfrac12)\)`
    },
    {
      id: "ser-t11c", kind: "tutorial", source: "Tutorial Q11(c)", paper: null, qnum: null, part: null, marks: null,
      section: "6.15", difficulty: 2,
      stem: String.raw`You are given three functions \(f(x)\) together with points \(x=c\) below. Find the Taylor series of \(f(x)\) about \(c\), giving the interval of convergence in each case.`,
      prompt: String.raw`\(f(x)=\dfrac1x\) about \(x=2\)`,
      hints: [String.raw`\(f^{(n)}(x)=(-1)^nn!\,x^{-(n+1)}\).`, String.raw`The ratio test gives \(\frac{|x-2|}{2}\).`],
      solution: String.raw`<p>\(f=x^{-1}\), \(f'=-x^{-2}\), \(f''=2x^{-3}\), \(f'''=-6x^{-4}\), and in general \(f^{(n)}(x)=(-1)^nn!\,x^{-(n+1)}\). So \(f^{(n)}(2)=\frac{(-1)^nn!}{2^{n+1}}\) and
\[ \frac1x=\sum_{n=0}^\infty\frac{(-1)^n}{2^{n+1}}(x-2)^n=\frac12-\frac{x-2}{4}+\frac{(x-2)^2}{8}-\dots \]</p>
<p><strong>Ratio test:</strong> \(\left|\frac{a_{n+1}}{a_n}\right|=\frac{|x-2|^{n+1}2^{n+1}}{2^{n+2}|x-2|^n}=\frac{|x-2|}2\). The series converges if \(|x-2| \lt 2\), that is, \(0 \lt x \lt 4\), and diverges if \(|x-2| \gt 2\).</p>
<p><strong>\(x=4\):</strong> \(\sum\frac{(-1)^n2^n}{2^{n+1}}=\sum\frac{(-1)^n}2\). The terms do not tend to 0, so it diverges.<br>
<strong>\(x=0\):</strong> \(\sum\frac{(-1)^n(-2)^n}{2^{n+1}}=\sum\frac12\). The terms do not tend to 0, so it diverges.</p>
<p>The interval of convergence is \((0,4)\).</p>`,
      answer: String.raw`\(\sum_{n=0}^\infty\frac{(-1)^n(x-2)^n}{2^{n+1}}\) on \((0,4)\)`
    },
    // ---------------- Exam: Dec 2024 Q4 ----------------
    {
      id: "dec24-4a", kind: "exam", source: "Dec 2024 Q4(a)", paper: "dec24", qnum: 4, part: "a", marks: 6,
      section: "6.15", difficulty: 2,
      stem: "",
      prompt: String.raw`Show that the Taylor series for \(e^x\) about \(x=2\) is \[ \sum_{n=0}^\infty\frac{e^2}{n!}(x-2)^n. \] Identify for which real numbers \(x\) this Taylor series converges.`,
      hints: [String.raw`Every derivative of \(e^x\) is \(e^x\). Evaluate at 2.`, String.raw`Ratio test: \(\frac{|x-2|}{n+1}\to0\).`],
      solution: String.raw`<p><strong>Coefficients.</strong> For \(f(x)=e^x\), \(f^{(n)}(x)=e^x\) for every \(n\ge0\), so \(f^{(n)}(2)=e^2\). The Taylor series about \(c=2\) is
\[ \sum_{n=0}^\infty\frac{f^{(n)}(2)}{n!}(x-2)^n=\sum_{n=0}^\infty\frac{e^2}{n!}(x-2)^n=e^2+e^2(x-2)+\frac{e^2}{2!}(x-2)^2+\dots \]
as required.</p>
<p><strong>Convergence.</strong> Let \(a_n=\frac{e^2}{n!}(x-2)^n\). For \(x\neq2\), \(a_n\neq0\), and
\[ \left|\frac{a_{n+1}}{a_n}\right|=\frac{e^2|x-2|^{n+1}}{(n+1)!}\cdot\frac{n!}{e^2|x-2|^n}=\frac{|x-2|}{n+1}. \]
For fixed \(x\), \(|x-2|\) is a constant and \(\frac1{n+1}\to0\), so \(L=|x-2|\cdot0=0 \lt 1\). By the ratio test the series converges absolutely. At \(x=2\) every term after the first is 0, so it converges trivially to \(e^2\).</p>
<p>The Taylor series converges for <strong>all real \(x\)</strong>: the radius of convergence is infinite and there are no endpoints to check.</p>`,
      answer: String.raw`Converges for all \(x\in\mathbb{R}\)`
    },
    {
      id: "dec24-4bi", kind: "exam", source: "Dec 2024 Q4(b)(i)", paper: "dec24", qnum: 4, part: "b(i)", marks: 2,
      section: "6.10", difficulty: 2,
      stem: String.raw`Using appropriate tests, show whether the following series converge or diverge.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{(-2)^n}{3^n+n^2}\)`,
      hints: [String.raw`The signs alternate, so look at \(|a_n|\).`, String.raw`\(3^n+n^2\ge3^n\).`],
      solution: String.raw`<p>Consider absolute convergence. \(|a_n|=\dfrac{2^n}{3^n+n^2}\ge0\), and since \(3^n+n^2\ge3^n \gt 0\),
\[ 0\le\frac{2^n}{3^n+n^2}\le\frac{2^n}{3^n}=\left(\frac23\right)^n. \]
\(\sum(\frac23)^n\) is geometric with \(|r|=\frac23 \lt 1\), so it converges. By the comparison test, \(\sum|a_n|\) converges. The series is absolutely convergent, and hence <strong>convergent</strong>.</p>`,
      answer: String.raw`Converges (absolutely)`
    },
    {
      id: "dec24-4bii", kind: "exam", source: "Dec 2024 Q4(b)(ii)", paper: "dec24", qnum: 4, part: "b(ii)", marks: 2,
      section: "6.9", difficulty: 2,
      stem: String.raw`Using appropriate tests, show whether the following series converge or diverge.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{2}{5n-\sqrt n}\)`,
      hints: [String.raw`This behaves like \(\frac1n\), so bound below.`, String.raw`\(5n-\sqrt n\le5n\).`],
      solution: String.raw`<p><strong>Positivity.</strong> For \(n\ge1\), \(5n-\sqrt n=\sqrt n(5\sqrt n-1)\ge\sqrt n\cdot4 \gt 0\), so the terms are positive.</p>
<p><strong>Bound.</strong> Since \(\sqrt n \gt 0\), \(0 \lt 5n-\sqrt n\le5n\). Hence
\[ \frac{2}{5n-\sqrt n}\ge\frac{2}{5n}=\frac25\cdot\frac1n\ge0. \]
\(\sum\frac1n\) is the harmonic series (\(p=1\)), which diverges, so \(\sum\frac2{5n}\) diverges. By the comparison test, \(\sum\frac2{5n-\sqrt n}\) <strong>diverges</strong>.</p>`,
      answer: String.raw`Diverges`
    },
    // ---------------- Exam: May 2025 Q4 ----------------
    {
      id: "may25-4ai", kind: "exam", source: "May 2025 Q4(a)(i)", paper: "may25", qnum: 4, part: "a(i)", marks: null,
      section: "6.3", difficulty: 1,
      stem: String.raw`Find the limits as \(n\to\infty\) of the sequences:`,
      prompt: String.raw`\(\displaystyle\left(\frac{4n^2+1}{2n^2+n-2}\right)_n\)`,
      hints: [String.raw`Divide by \(n^2\).`],
      solution: String.raw`<p>Divide the numerator and the denominator by \(n^2\):
\[ \frac{4n^2+1}{2n^2+n-2}=\frac{4+\frac1{n^2}}{2+\frac1n-\frac2{n^2}}\to\frac{4+0}{2+0-0}=2, \]
using \(\frac1{n^k}\to0\) and the algebra of limits.</p>`,
      answer: String.raw`\(2\)`
    },
    {
      id: "may25-4aii", kind: "exam", source: "May 2025 Q4(a)(ii)", paper: "may25", qnum: 4, part: "a(ii)", marks: 3,
      section: "6.3", difficulty: 2,
      stem: String.raw`Find the limits as \(n\to\infty\) of the sequences:`,
      prompt: String.raw`\(\displaystyle\left(\sqrt{n^2+n}-n\right)_n\)`,
      hints: [String.raw`Multiply by the conjugate \(\frac{\sqrt{n^2+n}+n}{\sqrt{n^2+n}+n}\).`, String.raw`Then divide by \(n\), using \(\sqrt{n^2+n}/n=\sqrt{1+1/n}\).`],
      solution: String.raw`<p>Multiply by 1 in the form of the conjugate over itself:
\[ \sqrt{n^2+n}-n=\frac{(n^2+n)-n^2}{\sqrt{n^2+n}+n}=\frac{n}{\sqrt{n^2+n}+n}. \]
Divide the numerator and the denominator by \(n\), noting that \(\frac{\sqrt{n^2+n}}{n}=\sqrt{1+\frac1n}\) for \(n \gt 0\):
\[ \frac{1}{\sqrt{1+\frac1n}+1}\to\frac1{\sqrt1+1}=\frac12. \]</p>`,
      answer: String.raw`\(\tfrac12\)`
    },
    {
      id: "may25-4bi", kind: "exam", source: "May 2025 Q4(b)(i)", paper: "may25", qnum: 4, part: "b(i)", marks: null,
      section: "6.9", difficulty: 2,
      stem: String.raw`Determine whether the following series converge or diverge, demonstrating that the required conditions are satisfied in any convergence test you apply.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{1}{\sqrt{4n-1}}\)`,
      hints: [String.raw`The terms behave like \(\frac1{2\sqrt n}\), so bound below.`, String.raw`\(4n-1\le4n\).`],
      solution: String.raw`<p><strong>Positivity.</strong> For \(n\ge1\), \(4n-1\ge3 \gt 0\), so the terms are defined and positive.</p>
<p><strong>Bound.</strong> \(0 \lt 4n-1\le4n\), so \(\sqrt{4n-1}\le2\sqrt n\) and
\[ \frac1{\sqrt{4n-1}}\ge\frac1{2\sqrt n}=\frac12\cdot\frac1{n^{1/2}}\ge0. \]
\(\sum\frac1{n^{1/2}}\) is a p-series with \(p=\frac12\le1\), so it diverges. Hence \(\sum\frac1{2\sqrt n}\) diverges, and by the comparison test \(\sum\frac1{\sqrt{4n-1}}\) <strong>diverges</strong>.</p>`,
      answer: String.raw`Diverges`
    },
    {
      id: "may25-4bii", kind: "exam", source: "May 2025 Q4(b)(ii)", paper: "may25", qnum: 4, part: "b(ii)", marks: 3,
      section: "6.8", difficulty: 2,
      stem: String.raw`Determine whether the following series converge or diverge, demonstrating that the required conditions are satisfied in any convergence test you apply.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{(-1)^n}{\sqrt{4n-1}}\)`,
      hints: [String.raw`Absolute convergence fails by part (i), so use the AST.`, String.raw`Check that \(b_n=\frac1{\sqrt{4n-1}}\) is positive, decreasing and tends to 0.`],
      solution: String.raw`<p>Write the series as \(\sum(-1)^nb_n=-\sum(-1)^{n+1}b_n\) with \(b_n=\dfrac1{\sqrt{4n-1}}\). Check the conditions of the alternating series test:</p>
<ul><li><strong>Positive:</strong> \(4n-1\ge3 \gt 0\), so \(b_n \gt 0\) for all \(n\ge1\).</li>
<li><strong>Decreasing:</strong> \(4n-1\) increases with \(n\), so \(\sqrt{4n-1}\) increases and \(b_n\ge b_{n+1}\).</li>
<li><strong>Tends to 0:</strong> since \(4n-1\ge3n\) for \(n\ge1\), \(0 \lt b_n\le\frac1{\sqrt3}\cdot\frac1{n^{1/2}}\to0\).</li></ul>
<p>So \(\sum(-1)^{n+1}b_n\) converges by the AST, and therefore so does its negative \(\sum\frac{(-1)^n}{\sqrt{4n-1}}\). The series <strong>converges</strong>. It is only conditionally convergent, because by (i) \(\sum|a_n|\) diverges.</p>`,
      answer: String.raw`Converges (conditionally)`
    },
    {
      id: "may25-4c", kind: "exam", source: "May 2025 Q4(c)", paper: "may25", qnum: 4, part: "c", marks: 4,
      section: "6.14", difficulty: 3,
      stem: "",
      prompt: String.raw`Determine for which real numbers \(x\) the power series \[ \sum_{n=0}^\infty\frac{x^n}{3^n+4^n} \] converges and for which \(x\) it diverges. You may use any standard test for convergence of series, but you must demonstrate that the required conditions are satisfied.`,
      hints: [String.raw`In the ratio, divide top and bottom by \(4^n\).`, String.raw`\(R=4\). At \(x=\pm4\), what do the terms tend to?`],
      solution: String.raw`<p><strong>Ratio test.</strong> Let \(a_n=\frac{x^n}{3^n+4^n}\), with \(x\ne0\) so that \(a_n\ne0\). Then
\[ \left|\frac{a_{n+1}}{a_n}\right|=|x|\cdot\frac{3^n+4^n}{3^{n+1}+4^{n+1}}=|x|\cdot\frac{(3/4)^n+1}{3(3/4)^n+4}\to|x|\cdot\frac{0+1}{0+4}=\frac{|x|}4, \]
dividing top and bottom by \(4^n\) and using \((3/4)^n\to0\). So the series converges (absolutely) when \(\frac{|x|}4 \lt 1\), that is, \(-4 \lt x \lt 4\), and diverges when \(|x| \gt 4\). At \(x=0\) it trivially converges.</p>
<p><strong>\(x=4\):</strong> the terms are \(\frac{4^n}{3^n+4^n}=\frac1{(3/4)^n+1}\to1\neq0\). The series diverges by the nth term test.</p>
<p><strong>\(x=-4\):</strong> the terms are \((-1)^n\frac{1}{(3/4)^n+1}\). Their absolute values tend to 1, so the terms do not tend to 0 (they approach \(+1\) and \(-1\) alternately). The series diverges by the nth term test.</p>
<p><strong>Conclusion:</strong> the series converges for \(-4 \lt x \lt 4\) and diverges for \(x\le-4\) or \(x\ge4\).</p>`,
      answer: String.raw`Converges for \(-4 \lt x \lt 4\); diverges for \(|x|\ge4\)`
    },
    // ---------------- Exam: Dec 2025 Q8 ----------------
    {
      id: "dec25-8ai", kind: "exam", source: "Dec 2025 Q8(a)(i)", paper: "dec25", qnum: 8, part: "a(i)", marks: null,
      section: "6.3", difficulty: 1,
      stem: String.raw`Find the limit as \(n\to\infty\) of each of the following sequences:`,
      prompt: String.raw`\(\displaystyle\left(\frac{5^n}{4\times5^n+5\times4^n}\right)\)`,
      hints: [String.raw`Divide by \(5^n\).`],
      solution: String.raw`<p>The dominant term of the denominator is \(5^n\). Dividing through by \(5^n\) gives
\[ \frac{1}{4+5\left(\frac45\right)^n}\to\frac{1}{4+5\cdot0}=\frac14, \]
since \(|4/5| \lt 1\) gives \((4/5)^n\to0\) (2.6).</p>`,
      answer: String.raw`\(\tfrac14\)`
    },
    {
      id: "dec25-8aii", kind: "exam", source: "Dec 2025 Q8(a)(ii)", paper: "dec25", qnum: 8, part: "a(ii)", marks: 3,
      section: "6.3", difficulty: 2,
      stem: String.raw`Find the limit as \(n\to\infty\) of each of the following sequences:`,
      prompt: String.raw`\(\displaystyle\left(\frac{2^n}{n!}\right)\)`,
      hints: [String.raw`Write \(\frac{2^n}{n!}=\frac21\cdot\frac22\cdot\frac23\cdots\frac2n\).`, String.raw`Bound it by \(\frac4n\).`],
      solution: String.raw`<p>Write the term as a product of \(n\) factors:
\[ \frac{2^n}{n!}=\frac21\cdot\frac22\cdot\frac23\cdots\frac2{n-1}\cdot\frac2n. \]
For \(n\ge3\), the first two factors multiply to 2, the middle factors \(\frac23,\dots,\frac2{n-1}\) are each at most 1, and the last factor is \(\frac2n\). Hence
\[ 0 \lt \frac{2^n}{n!}\le2\cdot\frac2n=\frac4n\to0. \]
So \(\frac{2^n}{n!}\to0\).</p>
<p><em>Alternative:</em> by the ratio test, \(\frac{2^{n+1}/(n+1)!}{2^n/n!}=\frac2{n+1}\to0 \lt 1\), so \(\sum\frac{2^n}{n!}\) converges. Its terms must therefore tend to 0 (Theorem 2.21).</p>`,
      answer: String.raw`\(0\)`
    },
    {
      id: "dec25-8bi", kind: "exam", source: "Dec 2025 Q8(b)(i)", paper: "dec25", qnum: 8, part: "b(i)", marks: null,
      section: "6.7", difficulty: 1,
      stem: String.raw`For the rest of this question you may use any standard test for convergence of series provided that you check that the required conditions are satisfied. Determine whether the following series converge or diverge.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{n}{\sqrt{n^2+1}}\)`,
      hints: [String.raw`Try the nth term test first.`],
      solution: String.raw`<p>Divide the numerator and the denominator by \(n\), using \(\frac{\sqrt{n^2+1}}{n}=\sqrt{1+\frac1{n^2}}\) for \(n \gt 0\):
\[ a_n=\frac{n}{\sqrt{n^2+1}}=\frac{1}{\sqrt{1+\frac1{n^2}}}\to\frac1{\sqrt1}=1. \]
Since \(a_n\to1\neq0\), the series <strong>diverges</strong> by the nth term test.</p>`,
      answer: String.raw`Diverges (\(a_n\to1\))`
    },
    {
      id: "dec25-8bii", kind: "exam", source: "Dec 2025 Q8(b)(ii)", paper: "dec25", qnum: 8, part: "b(ii)", marks: 3,
      section: "6.10", difficulty: 2,
      stem: String.raw`For the rest of this question you may use any standard test for convergence of series provided that you check that the required conditions are satisfied. Determine whether the following series converge or diverge.`,
      prompt: String.raw`\(\displaystyle\sum_{n=1}^\infty\frac{\sin(n)}{n^2}\)`,
      hints: [String.raw`\(\sin n\) changes sign irregularly, so you cannot use the comparison test or the AST directly.`, String.raw`Look at \(\sum\frac{|\sin n|}{n^2}\).`],
      solution: String.raw`<p>The terms change sign irregularly, so test for absolute convergence. Since \(|\sin n|\le1\),
\[ 0\le\left|\frac{\sin n}{n^2}\right|=\frac{|\sin n|}{n^2}\le\frac1{n^2}. \]
\(\sum\frac1{n^2}\) converges (p-series, \(p=2 \gt 1\)). By the comparison test, whose terms here are non-negative, \(\sum\left|\frac{\sin n}{n^2}\right|\) converges. So the series is absolutely convergent, and therefore it <strong>converges</strong>.</p>`,
      answer: String.raw`Converges (absolutely)`
    },
    {
      id: "dec25-8c", kind: "exam", source: "Dec 2025 Q8(c)", paper: "dec25", qnum: 8, part: "c", marks: 4,
      section: "6.14", difficulty: 2,
      stem: String.raw`For the rest of this question you may use any standard test for convergence of series provided that you check that the required conditions are satisfied.`,
      prompt: String.raw`Determine for which real numbers \(x\) the power series \[ \sum_{n=0}^\infty\frac{x^n}{3^n(n+1)} \] converges and for which \(x\) it diverges.`,
      hints: [String.raw`The ratio test gives \(\frac{|x|}{3}\cdot\frac{n+1}{n+2}\).`, String.raw`At \(x=3\) you get the harmonic series, and at \(x=-3\) the alternating harmonic series.`],
      solution: String.raw`<p><strong>Ratio test.</strong> Let \(a_n=\frac{x^n}{3^n(n+1)}\), with \(x\ne0\). Then
\[ \left|\frac{a_{n+1}}{a_n}\right|=\frac{|x|^{n+1}}{3^{n+1}(n+2)}\cdot\frac{3^n(n+1)}{|x|^n}=\frac{|x|}{3}\cdot\frac{n+1}{n+2}=\frac{|x|}3\cdot\frac{1+\frac1n}{1+\frac2n}\to\frac{|x|}3. \]
The series converges (absolutely) when \(|x| \lt 3\) and diverges when \(|x| \gt 3\). So \(R=3\).</p>
<p><strong>\(x=3\):</strong> \(\sum_{n=0}^\infty\frac{3^n}{3^n(n+1)}=\sum_{n=0}^\infty\frac1{n+1}=1+\frac12+\frac13+\dots\), which is the harmonic series \(\sum_{m=1}^\infty\frac1m\) (\(p=1\)). It <strong>diverges</strong>.</p>
<p><strong>\(x=-3\):</strong> \(\sum_{n=0}^\infty\frac{(-1)^n}{n+1}=1-\frac12+\frac13-\dots\). With \(b_n=\frac1{n+1}\):</p>
<ul><li>\(b_n \gt 0\);</li><li>\(b_n\) is decreasing, since \(n+1\) increases;</li><li>\(b_n\to0\).</li></ul>
<p>So this series <strong>converges</strong> by the alternating series test.</p>
<p><strong>Conclusion:</strong> the series converges for \(-3\le x \lt 3\) and diverges for \(x \lt -3\) or \(x\ge3\).</p>`,
      answer: String.raw`Converges for \(x\in[-3,3)\); diverges otherwise`
    },
    // ---------------- Drills ----------------
    {
      id: "ser-d1", kind: "drill", source: "Drill (exam-style)", paper: null, qnum: null, part: null, marks: null,
      section: "6.14", difficulty: 2,
      stem: "",
      prompt: String.raw`Find the interval of convergence of the power series \(\displaystyle\sum_{n=1}^\infty\frac{(x-2)^n}{n\,5^n}\), checking the endpoints carefully.`,
      hints: [String.raw`The centre is 2 and the ratio test gives \(\frac{|x-2|}5\).`, String.raw`The endpoints are \(x=-3\) and \(x=7\).`],
      solution: String.raw`<p><strong>Ratio test:</strong>
\[ \left|\frac{a_{n+1}}{a_n}\right|=\frac{|x-2|^{n+1}}{(n+1)5^{n+1}}\cdot\frac{n5^n}{|x-2|^n}=\frac{|x-2|}5\cdot\frac{n}{n+1}\to\frac{|x-2|}5. \]
The series converges for \(|x-2| \lt 5\), that is, \(-3 \lt x \lt 7\), and diverges for \(|x-2| \gt 5\).</p>
<p><strong>\(x=7\):</strong> \(\sum\frac{5^n}{n5^n}=\sum\frac1n\), which diverges (harmonic).</p>
<p><strong>\(x=-3\):</strong> \(\sum\frac{(-5)^n}{n5^n}=\sum\frac{(-1)^n}{n}=-\sum\frac{(-1)^{n+1}}n\). Here \(\frac1n\) is positive, decreasing and tends to 0, so the series converges by the AST.</p>
<p>The interval of convergence is \([-3,7)\).</p>`,
      answer: String.raw`\([-3,7)\)`
    },
    {
      id: "ser-d2", kind: "drill", source: "Drill (notes-style)", paper: null, qnum: null, part: null, marks: null,
      section: "6.16", difficulty: 1,
      stem: "",
      prompt: String.raw`Use the binomial series to find the first three terms of the Taylor series of \(f(x)=\dfrac{1}{\sqrt{1-x}}\) about \(x=0\), and state for which \(x\) the expansion is valid.`,
      hints: [String.raw`Use \(p=-\frac12\) with \(-x\) in place of \(x\).`],
      solution: String.raw`<p>\(\frac1{\sqrt{1-x}}=(1+(-x))^{-1/2}\). With \(p=-\frac12\) and \(-x\) in place of \(x\):
\[ 1+\left(-\tfrac12\right)(-x)+\frac{(-\frac12)(-\frac32)}{2!}(-x)^2+\dots=1+\frac x2+\frac38x^2+\dots \]
The binomial series converges for \(|-x| \lt 1\), that is, \(|x| \lt 1\). The endpoints are not examinable here.</p>`,
      answer: String.raw`\(1+\frac x2+\frac38x^2+\dots\), valid for \(|x| \lt 1\)`
    }
  ]
});
