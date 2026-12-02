registerTopic({
  id: 7,
  slug: "limits",
  title: "Limits & l'Hôpital's Rule",
  short: "Limits",
  notesFile: "MT1002LimitsODEsLectureNotes.pdf",
  intro: String.raw`<p>Chapter 1 of the Limits and Differential Equations notes asks one question: as \(x\) gets close to some value, what value does \(f(x)\) get close to? It starts with the definition and basic algebra of limits, then limits at infinity, one-sided limits and continuity. The main subject is <em>indeterminate forms</em> such as \(\tfrac{0}{0}\), \(\tfrac{\infty}{\infty}\), \(0\times\infty\), \(\infty-\infty\), \(1^\infty\) and \(0^0\). You resolve these by algebraic simplification or by <strong>l'Hôpital's rule</strong>, after rewriting the expression or taking logarithms where needed.</p>
<p>Every past paper has a 4–5 mark limits part next to the first-order ODE question. It is usually two short limits: one \(\tfrac00\) quotient (sometimes needing l'Hôpital twice) and one that needs rewriting first (a \(1^\infty\) power or a \(0\times\infty\) product with a logarithm). Marks are given for <em>checking and stating the indeterminate form</em> before each use of l'Hôpital.</p>`,
  examFocus: [
    String.raw`<strong>A \(\tfrac00\) trigonometric quotient, often needing l'Hôpital twice:</strong> \(\lim_{x\to0}\frac{1-\cos x}{\sin x}\) (Dec 24 Q7(a)(i), 2 marks), \(\lim_{x\to0}\frac{x\sin x}{1-\cos x}\) (May 25 Q6(a)(i), 2 marks), \(\lim_{x\to0}\frac{1-\cos x}{x^2}\) (Dec 25 Q5(a)(ii), 3 marks; this is also Example 1.17 in the notes).`,
    String.raw`<strong>A \(1^\infty\) power, done by taking logs:</strong> \(\lim_{x\to0}(1+x)^{a/x}=e^a\) (Dec 24 Q7(a)(ii), 3 marks). Compare Examples 1.22–1.23 and Tutorial Q6, Q7(a).`,
    String.raw`<strong>A \(0\times\infty\) product with a logarithm:</strong> \(\lim_{x\to0}x^3\ln x^2\) (May 25 Q6(a)(ii)). Write it as \(\frac{\ln(\cdot)}{x^{-n}}\), which has the form \(\tfrac{\infty}{\infty}\). Compare Example 1.20 and Tutorial Q7(b).`,
    String.raw`<strong>A standard \(\tfrac00\) limit:</strong> \(\lim_{x\to0}\frac{\ln(1+x)}{x}=1\) (Dec 25 Q5(a)(i)). Dec 25 says "giving brief justification for any results used", so write "this has the form \(\tfrac00\), so l'Hôpital's rule applies" every time you use the rule.`,
    String.raw`Before every application of l'Hôpital, substitute the limit point and confirm \(\tfrac00\) or \(\tfrac{\infty}{\infty}\). Applying it to a determinate quotient gives a wrong answer (Example 1.27).`
  ],
  sections: [
    {
      id: "1.1",
      title: "Definition of a Limit",
      html: String.raw`<p>The idea of a limit: given a function \(f(x)\), what value does \(f(x)\) approach as \(x\) gets closer and closer to some fixed value \(c\)? We never need \(f(c)\) itself. In many interesting cases \(f(c)\) is undefined.</p>
<div class="defn"><h4>Definition 1.1 (limit)</h4><p>Let \(f(x)\) be defined on an interval \((a,b)\) containing \(c\), and let \(L\) be a real number. We say the <strong>limit of \(f(x)\) as \(x\) tends to \(c\) is \(L\)</strong> if \(f(x)\) can be made as close as we like to \(L\) by taking \(x\) sufficiently close to \(c\). We write
\[\lim_{x\to c} f(x)=L \qquad\text{or}\qquad f(x)\to L \text{ as } x\to c.\]
More precisely: if for every \(\epsilon \gt 0\) (however small) there is a \(\delta \gt 0\) such that
\[|f(x)-L| \lt \epsilon \quad\text{for all } 0 \lt |x-c| \lt \delta,\]
then \(\lim_{x\to c}f(x)=L\). In this definition \(L\) and \(c\) are finite.</p></div>
<p>Note the condition \(0 \lt |x-c|\). Points with \(x=c\) are excluded, so the value of \(f\) at \(c\) (if it has one) does not affect the limit.</p>
<div class="example"><h4>Example</h4><p>If \(f(x)=x^2+2\), what is \(\lim_{x\to2}f(x)\)?</p><div class="working">As \(x\) approaches 2, \(x^2\) approaches 4, so \(f(x)\) approaches \(6\). The value 6 is the limit of \(f\) as \(x\) tends to 2: \(\lim_{x\to2}(x^2+2)=6\).</div></div>`
    },
    {
      id: "1.2",
      title: "Basic Properties",
      html: String.raw`<p>Limits behave well under the usual algebraic operations. These rules let you split a complicated limit into simpler pieces.</p>
<div class="thm"><h4>Limit laws</h4><p>If \(\lim_{x\to c}f(x)=L\) and \(\lim_{x\to c}g(x)=M\) then
\[\begin{aligned}
\lim_{x\to c}\{f(x)+g(x)\}&=L+M, & \lim_{x\to c}\{f(x)-g(x)\}&=L-M,\\
\lim_{x\to c}\{f(x)g(x)\}&=LM, & \lim_{x\to c}\frac{f(x)}{g(x)}&=\frac{L}{M}\quad (M\neq0).
\end{aligned}\]
Also, if \(f\) is continuous and defined at \(x=M\), then
\[\lim_{x\to c} f(g(x)) = f(M) = f\Big(\lim_{x\to c} g(x)\Big).\]</p></div>
<p>The last property (you may move a limit inside a continuous function) is used in every \(1^\infty\) and \(0^0\) problem later. If \(\ln y\to M\) then \(y=e^{\ln y}\to e^{M}\), because \(e^x\) is continuous.</p>
<div class="pitfall"><h4>Common mistake</h4><p>The quotient rule needs \(M\neq 0\). If both \(f\to0\) and \(g\to0\), the laws tell you nothing. This is the indeterminate case covered from Section 1.6 onwards.</p></div>`
    },
    {
      id: "1.3",
      title: "Limits at Infinity",
      html: String.raw`<p>We can also ask what happens as \(x\) grows without bound. If \(f(x)\to L\) as \(x\to\infty\), the line \(y=L\) is a horizontal asymptote.</p>
<div class="example"><h4>Example 1.1</h4><p>Find \(\lim_{x\to\infty}\left\{1+\frac1x\right\}\).</p><div class="working">Since \(\frac1x\to0\) as \(x\to\infty\), the limit is \(1+0=1\).</div></div>
<div class="example"><h4>Example 1.2</h4><p>Find \(\lim_{x\to\infty}\dfrac{2x^2+1}{x^2-1}\).</p><div class="working">Factor out the highest power of \(x\) from the numerator and the denominator:
\[\lim_{x\to\infty}\frac{x^2\left(2+\frac1{x^2}\right)}{x^2\left(1-\frac1{x^2}\right)}=\lim_{x\to\infty}\frac{2+\frac1{x^2}}{1-\frac1{x^2}}=\frac{2}{1}=2,\]
using \(\frac1{x^2}\to0\) as \(x\to\infty\).</div></div>
<div class="example"><h4>Examples 1.3 and 1.4</h4><p>\(\lim_{x\to\infty}e^{-x}\) and \(\lim_{x\to\infty}e^{x}\).</p><div class="working">\(e^{-x}=1/e^x\to0\), so \(\lim_{x\to\infty}e^{-x}=0\).<br>
\(e^x\) grows without bound and does not approach any particular number, so \(\lim_{x\to\infty}e^x\) <strong>does not exist</strong>.</div></div>
<p>Writing "\(e^x\to\infty\) as \(x\to\infty\)" or "\(x^2\to\infty\)" is a convenient shorthand for this behaviour. It is not a limit in the sense of Definition 1.1, because \(\infty\) is not a real number.</p>
<div class="method"><h4>Method: rational functions as \(x\to\infty\)</h4><ol><li>Divide the numerator and denominator by the highest power of \(x\) in the denominator.</li><li>Use \(\frac{1}{x^k}\to0\) for \(k \gt 0\).</li><li>Apply the limit laws.</li></ol></div>`
    },
    {
      id: "1.4",
      title: "Left and Right Hand Limits",
      html: String.raw`<p>The definition implies that a limit, if it exists, is <strong>unique</strong>. Sometimes approaching \(c\) from the two sides gives different values. Then we separate the two one-sided limits.</p>
<div class="example"><h4>Example 1.5</h4><p>What is the limit of \(f(x)=\dfrac{|x|}{x}\) as \(x\to0\)?</p><div class="working">For \(x \gt 0\), \(f(x)=\frac{x}{x}=1\). For \(x \lt 0\), \(f(x)=\frac{-x}{x}=-1\). So
<ul><li>the <strong>right-hand limit</strong> (approaching from above) is \(\displaystyle\lim_{x\to0^+}f(x)=1\);</li>
<li>the <strong>left-hand limit</strong> (approaching from below) is \(\displaystyle\lim_{x\to0^-}f(x)=-1\).</li></ul>
These differ, so \(\lim_{x\to0}\frac{|x|}{x}\) does not exist.</div></div>
<div class="thm"><h4>Important</h4><p>The limit at \(c\) exists only when
\[\lim_{x\to c^+}f(x)=\lim_{x\to c^-}f(x)=L,\]
and then \(\lim_{x\to c}f(x)=L\).</p></div>
<div class="example"><h4>Example 1.6</h4><p>Let \(f(x)=\begin{cases}x, & x \lt 1\\ 2-x, & x\ge1.\end{cases}\) Evaluate \(\lim_{x\to1}f(x)\).</p><div class="working">\(\displaystyle\lim_{x\to1^+}f(x)=\lim_{x\to1^+}(2-x)=1\) and \(\displaystyle\lim_{x\to1^-}f(x)=\lim_{x\to1^-}x=1\). The two one-sided limits agree, so \(\lim_{x\to1}f(x)=1\).</div></div>
<p>One-sided limits also appear when a function is only defined on one side, for example \(\lim_{x\to0^+}x\ln x\) (\(\ln x\) needs \(x \gt 0\)) or \(\lim_{x\to0^+}\frac{\ln\sin x}{\ln\sin 2x}\).</p>`
    },
    {
      id: "1.5",
      title: "Continuity",
      html: String.raw`<div class="defn"><h4>Definition 1.2 (continuity)</h4><p>A function \(f\) is <strong>continuous on the interval \((a,b)\)</strong> if
\[\lim_{x\to c}f(x)=f(c)\quad\text{for all } c\in(a,b).\]</p></div>
<p>Continuity at \(c\) requires three things: \(f(c)\) is defined, the limit exists, and the two are equal. The function in Example 1.6 is continuous at \(x=1\). The function \(\frac{|x|}{x}\) of Example 1.5 is discontinuous at \(x=0\).</p>
<div class="example"><h4>Example 1.7</h4><p>When is \(f(x)=\frac1x\) continuous?</p><div class="working">\(f\) is continuous on \((a,b)\) whenever \(0 \lt a \lt b\) or \(a \lt b \lt 0\). It is not continuous on any interval containing \(0\), i.e. with \(a \lt 0 \lt b\), because \(f(0)\) is undefined.</div></div>
<p><strong>Why it matters:</strong> for a continuous function you find the limit by substitution, \(\lim_{x\to c}f(x)=f(c)\). Polynomials, \(\sin\), \(\cos\), \(e^x\), and \(\ln x\) (for \(x \gt 0\)) are continuous wherever they are defined. So the first step in any limit question is to <em>substitute and see what you get</em>.</p>`
    },
    {
      id: "1.6",
      title: "Trouble Spots",
      html: String.raw`<p>Attention focuses on the "trouble spots" of a function, where something might go wrong. For \(\frac{|x|}{x}\) the trouble spot is \(x=0\). For \(\frac{x}{x-1}\) it is \(x=1\). Some points look like trouble but turn out to be well behaved.</p>
<div class="example"><h4>Example 1.8</h4><p>Find \(\displaystyle\lim_{x\to0}\frac{e^x-1}{x}\).</p><div class="working">Substituting \(x=0\) gives \(\frac{0}{0}\), which tells us nothing. Use the series \(e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots\):
\[\frac{e^x-1}{x}=\frac{x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots}{x}=1+\frac{x}{2}+\frac{x^2}{6}+\cdots\]
for \(x\neq0\), so the limit is \(1\). Near 0 the graph looks like the line \(y=1+\frac{x}{2}\).</div></div>
<p>The quotient has the form \(\frac{f(x)}{g(x)}\) with \(f(0)=g(0)=0\). Both parts tend to zero, and the question is which gets there faster, or whether they approach at comparable rates.</p>
<div class="example"><h4>Example 1.9</h4><p>\(\displaystyle\lim_{x\to\infty}\frac{x}{e^x}\)</p><div class="working">Now numerator and denominator both tend to infinity, giving \(\frac{\infty}{\infty}\). The graph suggests the limit is \(0\) (\(e^x\) grows much faster than \(x\)). This is proved in Example 1.19.</div></div>
<div class="thm"><h4>Important: the indeterminate forms</h4><p>The following forms are <strong>indeterminate</strong>. Their value cannot be read off and needs further analysis:
\[\frac00,\qquad \frac{\infty}{\infty},\qquad 0\times\infty,\qquad 0^0,\qquad \infty^0,\qquad 1^\infty,\qquad \infty-\infty.\]</p></div>
<div class="pitfall"><h4>Common mistake</h4><p>\(1^\infty\) is not automatically 1, and \(0\times\infty\) is not automatically 0. For example \((1+\frac1n)^n\to e\), not 1.</p></div>
<div class="method"><h4>Method: using a series (Tutorial Q1)</h4><ol><li>Replace the function by its power series (e.g. \(e^x=1+x+\frac{x^2}{2!}+\cdots\)).</li><li>Cancel terms in the numerator. Divide through by the power of \(x\) in the denominator.</li><li>Let \(x\to0\). Every remaining positive power of \(x\) vanishes.</li></ol></div>`
    },
    {
      id: "1.7",
      title: "Examples of Indeterminate Form",
      html: String.raw`<p>Many \(\frac00\) limits can be resolved by <strong>algebraic simplification</strong>: factorise, cancel the factor that vanishes, then substitute.</p>
<div class="example"><h4>Example 1.10</h4><p>Find \(\displaystyle\lim_{x\to1}\frac{x^2-1}{x-1}\).</p><div class="working">This has the form \(\frac00\). For \(x\neq1\), \(\frac{x^2-1}{x-1}=\frac{(x-1)(x+1)}{x-1}=x+1\), so the limit is \(1+1=2\).<br>
If we define \(f(x)=\frac{x^2-1}{x-1}\) for \(x\ne1\) and \(f(1)=2\), then \(f\) is continuous.</div></div>
<div class="example"><h4>Example 1.11</h4><p>Find \(\displaystyle\lim_{x\to-1}\frac{x^5+1}{x+1}\).</p><div class="working">This has the form \(\frac00\) at \(x=-1\). Since \(x^5+1=(x+1)(x^4-x^3+x^2-x+1)\),
\[\lim_{x\to-1}\frac{x^5+1}{x+1}=\lim_{x\to-1}(x^4-x^3+x^2-x+1)=1+1+1+1+1=5.\]</div></div>
<div class="example"><h4>Example 1.12</h4><p>Find \(\displaystyle\lim_{x\to0}\frac{\tan x}{\sin x}\).</p><div class="working">This has the form \(\frac00\). For \(x\neq n\pi\), \(\frac{\tan x}{\sin x}=\frac{\sin x}{\cos x\,\sin x}=\frac1{\cos x}\), so the limit is \(\frac1{\cos0}=1\).</div></div>
<div class="example"><h4>Example 1.13 (squeezing)</h4><p>Evaluate \(\displaystyle\lim_{x\to0}x\sin\left(\frac1x\right)\).</p><div class="working">\(\sin(1/x)\) oscillates and has no limit, but it is bounded: \(-1\le\sin(1/x)\le1\). Multiplying by \(|x|\) gives
\[-|x|\le x\sin\left(\tfrac1x\right)\le |x|.\]
Both bounds tend to \(0\), so the expression is squeezed: \(\lim_{x\to0}x\sin(1/x)=0\). (The notes write this for \(x \gt 0\) as \(-x\le x\sin(1/x)\le x\).)</div></div>
<div class="method"><h4>Useful factorisations</h4><ul>
<li>\(x^2-a^2=(x-a)(x+a)\)</li>
<li>\(x^3-a^3=(x-a)(x^2+ax+a^2)\)</li>
<li>\(x^5+1=(x+1)(x^4-x^3+x^2-x+1)\)</li>
<li>If \(p(c)=0\) then \((x-c)\) is a factor of the polynomial \(p(x)\) (factor theorem).</li>
<li>Surds: multiply by the conjugate, or use \(x-25=(\sqrt x-5)(\sqrt x+5)\).</li>
<li>Fractions: put \(\frac1x-\frac15\) over a common denominator, \(\frac{5-x}{5x}\).</li></ul></div>`
    },
    {
      id: "1.8",
      title: "The Derivative of a Function",
      html: String.raw`<p>The derivative is itself defined as a limit, and it is a \(\frac00\) limit.</p>
<div class="thm"><h4>Important</h4><p>\[f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}\qquad\text{or}\qquad f'(c)=\lim_{x\to c}\frac{f(x)-f(c)}{x-c}.\]</p></div>
<p>Geometrically, the tangent to a curve is the limit of a chord as one end of the chord approaches the other. Every derivative is a \(\frac00\) limit that has been evaluated once and for all. This link between \(\frac00\) limits and derivatives is the basis of l'Hôpital's rule.</p>
<div class="example"><h4>Example</h4><p>Use the definition to see that \(\lim_{x\to0}\frac{e^x-1}{x}=1\).</p><div class="working">With \(f(x)=e^x\) and \(c=0\): \(\frac{e^x-1}{x}=\frac{f(x)-f(0)}{x-0}\to f'(0)=e^0=1\). This agrees with Example 1.8.</div></div>`
    },
    {
      id: "1.9",
      title: "l'Hôpital's Rule",
      html: String.raw`<div class="thm"><h4>Definition 1.3 (l'Hôpital's rule, form \(\frac00\))</h4><p>Suppose \(f\) and \(g\) are functions with \(f(c)=0\) and \(g(c)=0\). Then
\[\lim_{x\to c}\frac{f(x)}{g(x)}=\lim_{x\to c}\frac{f'(x)}{g'(x)}.\]</p></div>
<p><strong>Why it works.</strong> Because \(f(c)=g(c)=0\), we may subtract them without changing anything:
\[\lim_{x\to c}\frac{f(x)}{g(x)}=\lim_{x\to c}\frac{f(x)-f(c)}{g(x)-g(c)}=\lim_{x\to c}\left(\frac{f(x)-f(c)}{x-c}\right)\left(\frac{x-c}{g(x)-g(c)}\right)=\frac{\lim_{x\to c}\frac{f(x)-f(c)}{x-c}}{\lim_{x\to c}\frac{g(x)-g(c)}{x-c}}=\frac{f'(c)}{g'(c)},\]
using the definition of the derivative (Section 1.8).</p>
<div class="method"><h4>Method: applying l'Hôpital's rule</h4><ol>
<li><strong>Substitute</strong> \(x=c\) into the numerator and the denominator separately.</li>
<li><strong>Check the form.</strong> Use the rule only if you get \(\frac00\) (or \(\frac{\infty}{\infty}\), Section 1.11). <em>Write this down</em>: "this has the indeterminate form \(\frac00\), so we may apply l'Hôpital's rule".</li>
<li><strong>Differentiate the numerator and the denominator separately.</strong> This is not the quotient rule.</li>
<li>Substitute again. If the result is a number (or \(\frac{\text{number}}{\text{nonzero}}\)), stop. If it is again \(\frac00\), say so and apply the rule again.</li></ol></div>
<div class="pitfall"><h4>Common mistake</h4><p>Do not differentiate \(\frac{f}{g}\) with the quotient rule. l'Hôpital's rule differentiates \(f\) and \(g\) <em>separately</em>: \(\frac{f'}{g'}\).</p></div>`
    },
    {
      id: "1.10",
      title: "Application of l'Hôpital's Rule",
      html: String.raw`<div class="example"><h4>Example 1.14</h4><p>Determine \(\displaystyle\lim_{x\to-1}\frac{x^5+1}{x+1}\) (as Example 1.11).</p><div class="working">At \(x=-1\): \(x^5+1=0\) and \(x+1=0\), so the form is \(\frac00\) and l'Hôpital applies:
\[\lim_{x\to-1}\frac{x^5+1}{x+1}=\lim_{x\to-1}\frac{5x^4}{1}=5(-1)^4=5.\]
This agrees with the factorisation method.</div></div>
<div class="example"><h4>Example 1.15</h4><p>Find \(\displaystyle\lim_{x\to0}\frac{\sin x}{x}\).</p><div class="working">\(\sin0=0\) and the denominator is \(0\): form \(\frac00\). By l'Hôpital,
\[\lim_{x\to0}\frac{\sin x}{x}=\lim_{x\to0}\frac{\cos x}{1}=1.\]</div></div>
<div class="example"><h4>Example 1.16</h4><p>Evaluate \(\displaystyle\lim_{x\to0}\frac{e^{2x}-1}{x}\).</p><div class="working">At \(x=0\): \(e^0-1=0\) over \(0\), form \(\frac00\). So
\[\lim_{x\to0}\frac{e^{2x}-1}{x}=\lim_{x\to0}\frac{2e^{2x}}{1}=2.\]</div></div>
<div class="example"><h4>Example 1.17 (applying the rule twice; asked as Dec 25 Q5(a)(ii))</h4><p>Determine \(\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}\).</p><div class="working">At \(x=0\): \(1-\cos0=0\) and \(0^2=0\), form \(\frac00\). By l'Hôpital,
\[\lim_{x\to0}\frac{1-\cos x}{x^2}=\lim_{x\to0}\frac{\sin x}{2x}.\]
At \(x=0\) this is again \(\frac00\), so apply the rule again:
\[=\lim_{x\to0}\frac{\cos x}{2}=\frac{\cos0}{2}=\frac12.\]</div></div>
<div class="method"><h4>Standard limits worth remembering</h4><p>\(\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1,\quad \lim_{x\to0}\frac{e^x-1}{x}=1,\quad\lim_{x\to0}\frac{\ln(1+x)}{x}=1,\quad\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12.\)<br>In an exam, derive each one with l'Hôpital in a line rather than quoting it.</p></div>`
    },
    {
      id: "1.11",
      title: "Limits of Indeterminate Form \\(\\infty/\\infty\\)",
      html: String.raw`<p>What if the numerator and denominator both tend to infinity? Suppose \(\frac{f(x)}{g(x)}\to L\) as \(x\to c\), with \(f(x)\to\infty\) and \(g(x)\to\infty\). Then \(\frac{1}{g}\) and \(\frac1f\) both tend to 0, and the \(\frac00\) rule gives
\[L=\lim_{x\to c}\frac{f}{g}=\lim_{x\to c}\frac{1/g}{1/f}=\lim_{x\to c}\frac{-g'/g^2}{-f'/f^2}=\lim_{x\to c}\frac{f^2}{g^2}\cdot\lim_{x\to c}\frac{g'}{f'}=L^2\lim_{x\to c}\frac{g'(x)}{f'(x)}.\]
Rearranging gives \(L=\lim_{x\to c}\frac{f'(x)}{g'(x)}\).</p>
<div class="thm"><h4>Important</h4><p>l'Hôpital's rule also applies to the indeterminate form \(\dfrac{\infty}{\infty}\) (including \(\frac{-\infty}{-\infty}\), \(\frac{-\infty}{\infty}\), and limits as \(x\to\infty\)):
\[\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}.\]</p></div>
<div class="example"><h4>Example 1.18</h4><p>Determine \(\displaystyle\lim_{x\to0}\frac{\ln x^4}{\ln x^2}\).</p><div class="working">As \(x\to0\), \(\ln x^4\to-\infty\) and \(\ln x^2\to-\infty\), so the form is \(\frac{\infty}{\infty}\). By l'Hôpital,
\[\lim_{x\to0}\frac{\ln x^4}{\ln x^2}=\lim_{x\to0}\frac{4x^3/x^4}{2x/x^2}=\lim_{x\to0}\frac{4/x}{2/x}=2.\]
Alternatively, \(\ln x^4=2\ln x^2\), so the quotient equals \(2\) for every \(x\ne0,\pm1\).</div></div>
<div class="example"><h4>Example 1.19</h4><p>Determine \(\displaystyle\lim_{x\to\infty}\frac{x}{e^x}\).</p><div class="working">Form \(\frac{\infty}{\infty}\), so
\[\lim_{x\to\infty}\frac{x}{e^x}=\lim_{x\to\infty}\frac{1}{e^x}=\lim_{x\to\infty}e^{-x}=0.\]
Applying the rule repeatedly gives \(\frac{x^n}{e^x}\to0\) for every power \(n\): exponentials beat powers. (Tutorial Q6 uses this with \(n=2\).)</div></div>`
    },
    {
      id: "1.11b",
      title: "Forms \\(0\\times\\infty\\) and \\(\\infty-\\infty\\) (Examples 1.20, 1.21, 1.24)",
      html: String.raw`<p>l'Hôpital's rule only applies to quotients of the form \(\frac00\) or \(\frac{\infty}{\infty}\). Other indeterminate forms must first be <strong>rewritten as such a quotient</strong>.</p>
<div class="method"><h4>Method: \(0\times\infty\)</h4><p>Write the product \(fg\) as a quotient by moving one factor into the denominator as a reciprocal:
\[f g=\frac{g}{1/f}\quad\text{or}\quad fg=\frac{f}{1/g}.\]
Choose the version whose derivatives are simpler. <strong>Keep a logarithm in the numerator</strong>, because \(\frac{d}{dx}\ln x=\frac1x\) is simple while \(\frac{d}{dx}\frac1{\ln x}\) is messy.</p></div>
<div class="example"><h4>Example 1.20</h4><p>Determine \(\displaystyle\lim_{x\to0^+}x\ln x\).</p><div class="working">As \(x\to0^+\), \(x\to0\) and \(\ln x\to-\infty\): form \(0\times\infty\). Rewrite as \(\frac{\ln x}{x^{-1}}\), which has the form \(\frac{-\infty}{\infty}\). l'Hôpital applies:
\[\lim_{x\to0^+}x\ln x=\lim_{x\to0^+}\frac{\ln x}{x^{-1}}=\lim_{x\to0^+}\frac{x^{-1}}{-x^{-2}}=\lim_{x\to0^+}(-x)=0.\]</div></div>
<div class="example"><h4>Example 1.24</h4><p>Determine \(\displaystyle\lim_{x\to\infty}x\sin\left(\frac1x\right)\).</p><div class="working">Form \(\infty\times0\). Rewrite as \(\frac{\sin(1/x)}{x^{-1}}\), which has the form \(\frac00\):
\[\lim_{x\to\infty}\frac{\sin(1/x)}{x^{-1}}=\lim_{x\to\infty}\frac{-\frac1{x^2}\cos\left(\frac1x\right)}{-\frac1{x^2}}=\lim_{x\to\infty}\cos\left(\frac1x\right)=\cos0=1.\]
Compare Example 1.13: as \(x\to0\) the same expression tends to \(0\).</div></div>
<div class="method"><h4>Method: \(\infty-\infty\)</h4><p>Combine into a single fraction (common denominator). The result is usually of the form \(\frac00\). Then apply l'Hôpital, often twice.</p></div>
<div class="example"><h4>Example 1.21</h4><p>Determine \(\displaystyle\lim_{x\to0}\left(\frac1{\sin x}-\frac1x\right)\).</p><div class="working">Form \(\infty-\infty\). Combine:
\[\frac1{\sin x}-\frac1x=\frac{x-\sin x}{x\sin x},\]
which has the form \(\frac00\) at \(x=0\). By l'Hôpital,
\[\lim_{x\to0}\frac{x-\sin x}{x\sin x}=\lim_{x\to0}\frac{1-\cos x}{\sin x+x\cos x},\]
again \(\frac00\), so apply the rule once more:
\[=\lim_{x\to0}\frac{\sin x}{2\cos x-x\sin x}=\frac{0}{2}=0.\]</div></div>`
    },
    {
      id: "1.11c",
      title: "Exponential Forms \\(1^\\infty\\) and \\(0^0\\) (Examples 1.22, 1.23, 1.25)",
      html: String.raw`<p>When the variable appears in an exponent, as in \(y=f(x)^{g(x)}\), <strong>take logarithms</strong>. This turns the power into a product, \(\ln y=g(x)\ln f(x)\), which is a \(0\times\infty\) problem. Find \(\lim\ln y\), then exponentiate, using continuity of \(e^x\) (Section 1.2).</p>
<div class="method"><h4>Method: forms \(1^\infty\), \(0^0\), \(\infty^0\)</h4><ol>
<li>Let \(y=f(x)^{g(x)}\). Then \(\ln y=g(x)\ln f(x)\).</li>
<li>Write \(\ln y\) as a quotient \(\frac{\ln f(x)}{1/g(x)}\). Check that it has the form \(\frac00\) or \(\frac\infty\infty\).</li>
<li>Apply l'Hôpital to get \(\lim\ln y=M\).</li>
<li>Since \(e^x\) is continuous, \(\lim y=\lim e^{\ln y}=e^{\lim \ln y}=e^M\).</li></ol></div>
<div class="pitfall"><h4>Common mistake</h4><p>Remember to exponentiate at the end. The answer to the original question is \(e^M\), not \(M\).</p></div>
<div class="example"><h4>Example 1.22</h4><p>Determine \(\displaystyle\lim_{x\to\infty}\left(1+\frac ax\right)^x\).</p><div class="working">Form \(1^\infty\). Let \(y=\left(1+\frac ax\right)^x\), so
\[\ln y=x\ln\left(1+\frac ax\right)=\frac{\ln\left(1+\frac ax\right)}{x^{-1}},\]
which has the form \(\frac00\) as \(x\to\infty\). By l'Hôpital,
\[\lim_{x\to\infty}\ln y=\lim_{x\to\infty}\frac{-\frac{a}{x^2}\left(1+\frac ax\right)^{-1}}{-x^{-2}}=\lim_{x\to\infty}a\left(1+\frac ax\right)^{-1}=a.\]
Hence \(\displaystyle\lim_{x\to\infty}\left(1+\frac ax\right)^x=e^a\).</div></div>
<div class="example"><h4>Example 1.23</h4><p>Find \(\displaystyle\lim_{x\to0}(1+x)^{1/x}\).</p><div class="working">Form \(1^\infty\). Let \(y=(1+x)^{1/x}\), so \(\ln y=\frac1x\ln(1+x)=\frac{\ln(1+x)}{x}\), which has the form \(\frac00\). By l'Hôpital,
\[\lim_{x\to0}\ln y=\lim_{x\to0}\frac{\frac1{1+x}}{1}=\frac{1}{1+0}=1.\]
Since \(e^x\) is continuous, \(\lim_{x\to0}y=\lim_{x\to0}e^{\ln y}=\exp\left\{\lim_{x\to0}\ln y\right\}=e^1=e\).<br>
Putting \(n=\frac1x\) gives the classical formula \(\left(1+\frac1n\right)^n\to e\) as \(n\to\infty\).</div></div>
<div class="example"><h4>Example 1.25</h4><p>Find \(\displaystyle\lim_{x\to0^+}x^x\).</p><div class="working">Form \(0^0\). Let \(y=x^x\), so \(\ln y=x\ln x\). By Example 1.20, \(\lim_{x\to0^+}x\ln x=0\) (rewrite as \(\frac{\ln x}{x^{-1}}\), form \(\frac\infty\infty\), l'Hôpital gives \(\lim(-x)=0\)). Hence \(\lim_{x\to0^+}x^x=e^{0}=1\).</div></div>`
    },
    {
      id: "1.11d",
      title: "Limits of Sequences and a Caution (Examples 1.26, 1.27)",
      html: String.raw`<p>l'Hôpital's rule is about functions of a real variable, but it can also give limits of <strong>sequences</strong>. If \(x_n=f(n)\) and \(\lim_{x\to\infty}f(x)=L\), then \(x_n\to L\) as \(n\to\infty\). You cannot differentiate with respect to \(n\in\mathbb N\) directly, so work with the function \(f(x)\).</p>
<div class="example"><h4>Example 1.26</h4><p>Find \(\lim_{n\to\infty}x_n\) where \(x_n=(3^n+4^n)^{1/n}\).</p><div class="working">Let \(f(x)=(3^x+4^x)^{1/x}\) (form \(\infty^0\)). Taking logs,
\[\ln f(x)=\frac{\ln(3^x+4^x)}{x},\]
which has the form \(\frac\infty\infty\). Using \(\frac{d}{dx}a^x=a^x\ln a\), l'Hôpital gives
\[\lim_{x\to\infty}\ln f(x)=\lim_{x\to\infty}\frac{3^x\ln3+4^x\ln4}{3^x+4^x}=\lim_{x\to\infty}\frac{\left(\frac34\right)^x\ln3+\ln4}{\left(\frac34\right)^x+1}=\frac{0+\ln4}{0+1}=\ln4,\]
dividing top and bottom by \(4^x\). So \(f(x)\to e^{\ln4}=4\), and \(x_n\to4\).</div></div>
<div class="example"><h4>Example 1.27 (Caution!)</h4><p>What is wrong with
\[\lim_{x\to1}\frac{x^3+x^2+2x-4}{x^2-x}=\lim_{x\to1}\frac{3x^2+2x+2}{2x-1}=\lim_{x\to1}\frac{6x+2}{2}=4\,?\]</p><div class="working">The first step is valid: at \(x=1\) the quotient is \(\frac{1+1+2-4}{1-1}=\frac00\). The second step is <strong>not</strong>: at \(x=1\), \(\frac{3x^2+2x+2}{2x-1}=\frac71\) is not indeterminate, so l'Hôpital may not be used again. The correct answer is
\[\lim_{x\to1}\frac{x^3+x^2+2x-4}{x^2-x}=\lim_{x\to1}\frac{3x^2+2x+2}{2x-1}=\frac{7}{1}=7.\]</div></div>
<div class="thm"><h4>Important</h4><p>l'Hôpital's rule can only be applied to a limit when it is indeterminate (\(\frac00\) or \(\frac\infty\infty\)). Check the form before every application.</p></div>
<div class="method"><h4>Summary: choosing a method</h4><ul>
<li><strong>Substitute first.</strong> If you get a number, that is the limit (continuity).</li>
<li>\(\frac00\) with polynomials or surds: factorise or rationalise (Section 1.7), or use l'Hôpital.</li>
<li>\(\frac00\) or \(\frac\infty\infty\) with trig, exp, or log: l'Hôpital, repeated if still indeterminate.</li>
<li>\(0\times\infty\): rewrite as a quotient, logarithm on top.</li>
<li>\(\infty-\infty\): combine over a common denominator.</li>
<li>\(1^\infty\), \(0^0\), \(\infty^0\): take logs, find \(\lim\ln y\), then exponentiate.</li></ul></div>`
    }
  ],
  formulas: [
    { name: "Definition of a limit (ε–δ)", tex: String.raw`\lim_{x\to c}f(x)=L \iff \forall\epsilon>0\ \exists\delta>0:\ 0<|x-c|<\delta\Rightarrow|f(x)-L|<\epsilon` },
    { name: "Limit exists iff one-sided limits agree", tex: String.raw`\lim_{x\to c}f(x)=L \iff \lim_{x\to c^+}f(x)=\lim_{x\to c^-}f(x)=L` },
    { name: "Continuity at c", tex: String.raw`\lim_{x\to c}f(x)=f(c)` },
    { name: "Limit through a continuous function", tex: String.raw`\lim_{x\to c}f(g(x))=f\Big(\lim_{x\to c}g(x)\Big)\quad (f \text{ continuous})` },
    { name: "Derivative as a limit", tex: String.raw`f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}` },
    { name: "Indeterminate forms", tex: String.raw`\tfrac00,\ \tfrac\infty\infty,\ 0\times\infty,\ 0^0,\ \infty^0,\ 1^\infty,\ \infty-\infty` },
    { name: "l'Hôpital's rule (\\(0/0\\) or \\(\\infty/\\infty\\) only)", tex: String.raw`\lim_{x\to c}\frac{f(x)}{g(x)}=\lim_{x\to c}\frac{f'(x)}{g'(x)}` },
    { name: "Exponential forms via logs", tex: String.raw`y=f^{g}\ \Rightarrow\ \ln y=g\ln f,\qquad \lim y=e^{\lim\ln y}` },
    { name: "Standard limit: \\(\\sin x / x\\)", tex: String.raw`\lim_{x\to0}\frac{\sin x}{x}=1` },
    { name: "Standard limit: \\((1-\\cos x)/x^2\\)", tex: String.raw`\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12` },
    { name: "Standard limit: \\(\\ln(1+x)/x\\)", tex: String.raw`\lim_{x\to0}\frac{\ln(1+x)}{x}=1` },
    { name: "Definition of e", tex: String.raw`\lim_{x\to0}(1+x)^{1/x}=e,\qquad \lim_{x\to\infty}\left(1+\frac ax\right)^x=e^a` },
    { name: "\\(x\\ln x\\) and \\(x^x\\)", tex: String.raw`\lim_{x\to0^+}x\ln x=0,\qquad \lim_{x\to0^+}x^x=1` },
    { name: "Exponentials beat powers", tex: String.raw`\lim_{x\to\infty}\frac{x^n}{e^x}=0` },
    { name: "Difference of cubes", tex: String.raw`x^3-a^3=(x-a)(x^2+ax+a^2)` }
  ],
  flashcards: [
    { front: String.raw`State the \(\epsilon\)–\(\delta\) definition of \(\lim_{x\to c}f(x)=L\).`, back: String.raw`For every \(\epsilon \gt 0\) there is \(\delta \gt 0\) such that \(|f(x)-L| \lt \epsilon\) whenever \(0 \lt |x-c| \lt \delta\).` },
    { front: String.raw`When does \(\lim_{x\to c}f(x)\) exist, in terms of one-sided limits?`, back: String.raw`Exactly when \(\lim_{x\to c^+}f(x)\) and \(\lim_{x\to c^-}f(x)\) both exist and are equal. The common value is the limit.` },
    { front: String.raw`\(\lim_{x\to0}\dfrac{|x|}{x}\)?`, back: String.raw`Does not exist: the right-hand limit is \(1\) and the left-hand limit is \(-1\).` },
    { front: String.raw`Definition of \(f\) continuous on \((a,b)\).`, back: String.raw`\(\lim_{x\to c}f(x)=f(c)\) for every \(c\in(a,b)\).` },
    { front: String.raw`List the seven indeterminate forms.`, back: String.raw`\(\frac00,\ \frac\infty\infty,\ 0\times\infty,\ 0^0,\ \infty^0,\ 1^\infty,\ \infty-\infty\).` },
    { front: String.raw`State l'Hôpital's rule and when it may be used.`, back: String.raw`If \(\frac{f(x)}{g(x)}\) has the form \(\frac00\) (or \(\frac\infty\infty\)) at \(c\), then \(\lim_{x\to c}\frac fg=\lim_{x\to c}\frac{f'}{g'}\). Use it only on these forms, and check the form every time.` },
    { front: String.raw`Why does l'Hôpital work for \(\frac00\)?`, back: String.raw`\(\frac{f(x)}{g(x)}=\frac{(f(x)-f(c))/(x-c)}{(g(x)-g(c))/(x-c)}\to\frac{f'(c)}{g'(c)}\), by the definition of the derivative.` },
    { front: String.raw`In l'Hôpital, do you use the quotient rule on \(f/g\)?`, back: String.raw`No. Differentiate the numerator and the denominator <em>separately</em>: \(f'/g'\).` },
    { front: String.raw`\(\lim_{x\to0}\dfrac{1-\cos x}{x^2}\)`, back: String.raw`\(\frac12\). This is \(\frac00\), giving \(\frac{\sin x}{2x}\), still \(\frac00\), giving \(\frac{\cos x}{2}\to\frac12\).` },
    { front: String.raw`\(\lim_{x\to0}\dfrac{\sin x}{x}\)`, back: String.raw`\(1\) (form \(\frac00\), l'Hôpital gives \(\cos x/1\to1\)).` },
    { front: String.raw`\(\lim_{x\to0}\dfrac{\ln(1+x)}{x}\)`, back: String.raw`\(1\) (form \(\frac00\), l'Hôpital gives \(\frac{1/(1+x)}{1}\to1\)).` },
    { front: String.raw`\(\lim_{x\to0^+}x\ln x\)`, back: String.raw`\(0\). Write as \(\frac{\ln x}{x^{-1}}\) (form \(\frac\infty\infty\)). l'Hôpital gives \(\frac{x^{-1}}{-x^{-2}}=-x\to0\).` },
    { front: String.raw`How do you handle a \(0\times\infty\) limit?`, back: String.raw`Rewrite \(fg\) as \(\frac{f}{1/g}\) or \(\frac{g}{1/f}\) to get \(\frac00\) or \(\frac\infty\infty\). Keep any logarithm in the numerator.` },
    { front: String.raw`How do you handle an \(\infty-\infty\) limit?`, back: String.raw`Combine into one fraction over a common denominator (usually giving \(\frac00\)), then use l'Hôpital.` },
    { front: String.raw`How do you handle \(1^\infty\), \(0^0\), \(\infty^0\)?`, back: String.raw`Let \(y=f^g\), so \(\ln y=g\ln f\). Find \(\lim\ln y=M\) as a quotient with l'Hôpital. Then \(\lim y=e^M\) by continuity of \(e^x\).` },
    { front: String.raw`\(\lim_{x\to0}(1+x)^{1/x}\)`, back: String.raw`\(e\). \(\ln y=\frac{\ln(1+x)}{x}\to1\).` },
    { front: String.raw`\(\lim_{x\to\infty}\left(1+\frac ax\right)^x\)`, back: String.raw`\(e^a\).` },
    { front: String.raw`\(\lim_{x\to0}(1+x)^{a/x}\)`, back: String.raw`\(e^a\). \(\ln y=\frac{a\ln(1+x)}{x}\to a\).` },
    { front: String.raw`\(\lim_{x\to0^+}x^x\)`, back: String.raw`\(1\). \(\ln y=x\ln x\to0\).` },
    { front: String.raw`\(\lim_{x\to\infty}\dfrac{x}{e^x}\)`, back: String.raw`\(0\) (form \(\frac\infty\infty\), l'Hôpital gives \(\frac1{e^x}\to0\)).` },
    { front: String.raw`\(\lim_{x\to0}x\sin(1/x)\) and \(\lim_{x\to\infty}x\sin(1/x)\)`, back: String.raw`\(0\) (squeeze: \(-|x|\le x\sin(1/x)\le|x|\)) and \(1\) (write as \(\frac{\sin(1/x)}{1/x}\), form \(\frac00\)).` },
    { front: String.raw`\(\lim_{n\to\infty}(3^n+4^n)^{1/n}\)`, back: String.raw`\(4\). Take logs, then l'Hôpital and divide by \(4^x\): \(\ln f\to\ln4\).` },
    { front: String.raw`What went wrong in Example 1.27, \(\lim_{x\to1}\frac{x^3+x^2+2x-4}{x^2-x}\)?`, back: String.raw`l'Hôpital was applied a second time to \(\frac{3x^2+2x+2}{2x-1}\), which equals \(\frac71\) at \(x=1\) and is not indeterminate. The answer is \(7\), not \(4\).` },
    { front: String.raw`Rational function as \(x\to\infty\): e.g. \(\lim\frac{2x^2+1}{x^2-1}\)?`, back: String.raw`Divide top and bottom by \(x^2\): \(\frac{2+1/x^2}{1-1/x^2}\to2\).` },
    { front: String.raw`Factorise \(x^3-a^3\).`, back: String.raw`\((x-a)(x^2+ax+a^2)\), so \(\lim_{x\to a}\frac{x^3-a^3}{x-a}=3a^2\).` }
  ],
  questions: [
    {
      id: "lim-t1a", kind: "tutorial", source: "Tutorial Q1(a)", paper: null, qnum: null, part: null, marks: null,
      section: "1.6", difficulty: 1,
      stem: String.raw`The exponential function \(e^x\) is defined as \(e^x=1+x+\dfrac{x^2}{2!}+\dfrac{x^3}{3!}+\cdots\). Use this series to examine the behaviour of the following two functions as \(x\) approaches 0:`,
      prompt: String.raw`(a) \(f_1(x)=\dfrac{e^x-1-x}{x}\)`,
      hints: [String.raw`Substitute the series for \(e^x\). What cancels?`, String.raw`After cancelling, divide every remaining term by \(x\).`],
      solution: String.raw`<p>At \(x=0\) the numerator is \(1-1-0=0\) and the denominator is \(0\), so the form is \(\frac00\). Substitute the series:
\[e^x-1-x=\frac{x^2}{2!}+\frac{x^3}{3!}+\frac{x^4}{4!}+\cdots.\]
For \(x\neq0\),
\[f_1(x)=\frac{\frac{x^2}{2}+\frac{x^3}{6}+\cdots}{x}=\frac x2+\frac{x^2}{6}+\cdots.\]
Every term contains a positive power of \(x\), so as \(x\to0\)
\[\lim_{x\to0}f_1(x)=0.\]
Near \(0\), \(f_1(x)\approx\frac{x}{2}\): it tends to 0 linearly.</p>`,
      answer: String.raw`\(f_1(x)=\frac x2+\frac{x^2}{6}+\cdots\to0\)`
    },
    {
      id: "lim-t1b", kind: "tutorial", source: "Tutorial Q1(b)", paper: null, qnum: null, part: null, marks: null,
      section: "1.6", difficulty: 1,
      stem: String.raw`The exponential function \(e^x\) is defined as \(e^x=1+x+\dfrac{x^2}{2!}+\dfrac{x^3}{3!}+\cdots\). Use this series to examine the behaviour of the following two functions as \(x\) approaches 0:`,
      prompt: String.raw`(b) \(f_2(x)=\dfrac{e^x-1-x}{x^2}\)`,
      hints: [String.raw`Same numerator as part (a). Now divide by \(x^2\).`],
      solution: String.raw`<p>Again the form is \(\frac00\). Using \(e^x-1-x=\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots\), for \(x\neq0\):
\[f_2(x)=\frac{\frac{x^2}{2}+\frac{x^3}{6}+\frac{x^4}{24}+\cdots}{x^2}=\frac12+\frac{x}{6}+\frac{x^2}{24}+\cdots.\]
All terms after the first contain positive powers of \(x\) and vanish as \(x\to0\), so
\[\lim_{x\to0}f_2(x)=\frac12.\]
(Check with l'Hôpital: \(\frac{e^x-1-x}{x^2}\) gives \(\frac{e^x-1}{2x}\), still \(\frac00\), giving \(\frac{e^x}{2}\to\frac12\).)</p>`,
      answer: String.raw`\(f_2(x)=\frac12+\frac x6+\cdots\to\frac12\)`
    },
    {
      id: "lim-t2a", kind: "tutorial", source: "Tutorial Q2 (first part)", paper: null, qnum: null, part: null, marks: null,
      section: "1.7", difficulty: 1,
      stem: "",
      prompt: String.raw`Show that \(x^3-a^3=(x-a)(x^2+ax+a^2)\). Using this result, determine \(\displaystyle\lim_{x\to a}\frac{x^3-a^3}{x-a}\).`,
      hints: [String.raw`Expand the right-hand side.`, String.raw`Cancel the factor \(x-a\) (valid since \(x\neq a\)), then substitute.`],
      solution: String.raw`<p><strong>Identity.</strong> Expanding,
\[(x-a)(x^2+ax+a^2)=x^3+ax^2+a^2x-ax^2-a^2x-a^3=x^3-a^3.\]
<strong>Limit.</strong> At \(x=a\) the quotient is \(\frac00\). For \(x\neq a\) we may cancel:
\[\frac{x^3-a^3}{x-a}=\frac{(x-a)(x^2+ax+a^2)}{x-a}=x^2+ax+a^2.\]
This is a polynomial, hence continuous, so
\[\lim_{x\to a}\frac{x^3-a^3}{x-a}=a^2+a^2+a^2=3a^2.\]
(This is the derivative of \(x^3\) at \(a\), as Section 1.8 predicts.)</p>`,
      answer: String.raw`\(3a^2\)`
    },
    {
      id: "lim-t2b", kind: "tutorial", source: "Tutorial Q2 (second part)", paper: null, qnum: null, part: null, marks: null,
      section: "1.7", difficulty: 1,
      stem: "",
      prompt: String.raw`Furthermore, find the value of \(\displaystyle\lim_{x\to\frac12}\frac{8x^3-1}{2x-1}\).`,
      hints: [String.raw`\(8x^3-1=(2x)^3-1^3\). Use the identity with \(2x\) in place of \(x\) and \(a=1\).`],
      solution: String.raw`<p>At \(x=\frac12\): \(8\cdot\frac18-1=0\) and \(2\cdot\frac12-1=0\), so the form is \(\frac00\). Put \(u=2x\) and \(a=1\) in the identity:
\[8x^3-1=(2x)^3-1^3=(2x-1)\left(4x^2+2x+1\right).\]
For \(x\neq\frac12\),
\[\frac{8x^3-1}{2x-1}=4x^2+2x+1\ \longrightarrow\ 4\cdot\tfrac14+2\cdot\tfrac12+1=3.\]
Alternatively, with \(u=2x\to1\), this is \(\lim_{u\to1}\frac{u^3-1}{u-1}=3(1)^2=3\).</p>`,
      answer: String.raw`\(3\)`
    },
    {
      id: "lim-t3", kind: "tutorial", source: "Tutorial Q3", paper: null, qnum: null, part: null, marks: null,
      section: "1.7", difficulty: 1,
      stem: "",
      prompt: String.raw`Show that \(\dfrac15-\dfrac1x=\dfrac{x-5}{5x}\) and hence evaluate the limit \(\displaystyle\lim_{x\to5}\frac{\frac1x-\frac15}{x-5}\).`,
      hints: [String.raw`Common denominator \(5x\).`, String.raw`\(\frac1x-\frac15=-\left(\frac15-\frac1x\right)\).`],
      solution: String.raw`<p><strong>Identity.</strong> \(\frac15-\frac1x=\frac{x}{5x}-\frac{5}{5x}=\frac{x-5}{5x}\).</p>
<p><strong>Limit.</strong> At \(x=5\) the quotient is \(\frac{1/5-1/5}{0}=\frac00\). Using the identity, \(\frac1x-\frac15=-\frac{x-5}{5x}\), so for \(x\neq5\)
\[\frac{\frac1x-\frac15}{x-5}=\frac{-\frac{x-5}{5x}}{x-5}=-\frac{1}{5x}.\]
Hence
\[\lim_{x\to5}\frac{\frac1x-\frac15}{x-5}=-\frac{1}{25}.\]
(Check: this is the derivative of \(\frac1x\) at \(5\), i.e. \(-\frac1{5^2}\).)</p>`,
      answer: String.raw`\(-\frac{1}{25}\)`
    },
    {
      id: "lim-t4a", kind: "tutorial", source: "Tutorial Q4(a)", paper: null, qnum: null, part: null, marks: null,
      section: "1.7", difficulty: 1,
      stem: String.raw`Using algebraic simplification to help, find the following limits if they exist:`,
      prompt: String.raw`(a) \(\displaystyle\lim_{x\to-1}\frac{(x+1)(x^2+3)}{x+1}\)`,
      hints: [String.raw`Cancel \(x+1\) (allowed since \(x\neq-1\)).`],
      solution: String.raw`<p>At \(x=-1\) this is \(\frac{0\cdot4}{0}=\frac00\). For \(x\neq-1\) the factor \(x+1\) cancels:
\[\frac{(x+1)(x^2+3)}{x+1}=x^2+3,\]
so
\[\lim_{x\to-1}\frac{(x+1)(x^2+3)}{x+1}=(-1)^2+3=4.\]</p>`,
      answer: String.raw`\(4\)`
    },
    {
      id: "lim-t4b", kind: "tutorial", source: "Tutorial Q4(b)", paper: null, qnum: null, part: null, marks: null,
      section: "1.7", difficulty: 1,
      stem: String.raw`Using algebraic simplification to help, find the following limits if they exist:`,
      prompt: String.raw`(b) \(\displaystyle\lim_{x\to3}\frac{2x^3-6x^2+x-3}{x-3}\)`,
      hints: [String.raw`The numerator vanishes at \(x=3\), so \((x-3)\) is a factor. Try grouping: \(2x^2(x-3)+(x-3)\).`],
      solution: String.raw`<p>At \(x=3\): \(54-54+3-3=0\) over \(0\), so the form is \(\frac00\). Factorise by grouping:
\[2x^3-6x^2+x-3=2x^2(x-3)+1\cdot(x-3)=(x-3)(2x^2+1).\]
For \(x\neq3\), \(\frac{2x^3-6x^2+x-3}{x-3}=2x^2+1\), so
\[\lim_{x\to3}\frac{2x^3-6x^2+x-3}{x-3}=2(9)+1=19.\]</p>`,
      answer: String.raw`\(19\)`
    },
    {
      id: "lim-t4c", kind: "tutorial", source: "Tutorial Q4(c)", paper: null, qnum: null, part: null, marks: null,
      section: "1.7", difficulty: 1,
      stem: String.raw`Using algebraic simplification to help, find the following limits if they exist:`,
      prompt: String.raw`(c) \(\displaystyle\lim_{x\to25}\frac{\sqrt x-5}{x-25}\)`,
      hints: [String.raw`Difference of two squares: \(x-25=(\sqrt x)^2-5^2\).`],
      solution: String.raw`<p>At \(x=25\): \(\frac{5-5}{0}=\frac00\). For \(x \gt 0\), \(x-25=(\sqrt x-5)(\sqrt x+5)\), so for \(x\neq25\)
\[\frac{\sqrt x-5}{x-25}=\frac{\sqrt x-5}{(\sqrt x-5)(\sqrt x+5)}=\frac1{\sqrt x+5}.\]
Hence
\[\lim_{x\to25}\frac{\sqrt x-5}{x-25}=\frac{1}{5+5}=\frac1{10}.\]</p>`,
      answer: String.raw`\(\frac{1}{10}\)`
    },
    {
      id: "lim-t5a", kind: "tutorial", source: "Tutorial Q5(a)", paper: null, qnum: null, part: null, marks: null,
      section: "1.10", difficulty: 1,
      stem: String.raw`Using l'Hôpital's rule, evaluate the following limits:`,
      prompt: String.raw`(a) \(\displaystyle\lim_{x\to\frac12}\frac{8x^3-1}{2x-1}\)`,
      hints: [String.raw`Check \(\frac00\) at \(x=\frac12\), then differentiate the top and bottom separately.`],
      solution: String.raw`<p>At \(x=\frac12\): \(8x^3-1=1-1=0\) and \(2x-1=0\). The form is \(\frac00\), so l'Hôpital's rule applies:
\[\lim_{x\to\frac12}\frac{8x^3-1}{2x-1}=\lim_{x\to\frac12}\frac{24x^2}{2}=\lim_{x\to\frac12}12x^2=12\cdot\frac14=3.\]
This agrees with Tutorial Q2.</p>`,
      answer: String.raw`\(3\)`
    },
    {
      id: "lim-t5b", kind: "tutorial", source: "Tutorial Q5(b)", paper: null, qnum: null, part: null, marks: null,
      section: "1.10", difficulty: 1,
      stem: String.raw`Using l'Hôpital's rule, evaluate the following limits:`,
      prompt: String.raw`(b) \(\displaystyle\lim_{x\to0}\frac{\sin(x)}{2x}\)`,
      hints: [String.raw`\(\sin0=0\). Differentiate top and bottom.`],
      solution: String.raw`<p>At \(x=0\): \(\sin0=0\) and \(2\cdot0=0\), so the form is \(\frac00\) and l'Hôpital applies:
\[\lim_{x\to0}\frac{\sin x}{2x}=\lim_{x\to0}\frac{\cos x}{2}=\frac{\cos0}{2}=\frac12.\]</p>`,
      answer: String.raw`\(\frac12\)`
    },
    {
      id: "lim-t5c", kind: "tutorial", source: "Tutorial Q5(c)", paper: null, qnum: null, part: null, marks: null,
      section: "1.10", difficulty: 1,
      stem: String.raw`Using l'Hôpital's rule, evaluate the following limits:`,
      prompt: String.raw`(c) \(\displaystyle\lim_{x\to0}\frac{5x}{\tan(x)}\)`,
      hints: [String.raw`\(\frac{d}{dx}\tan x=\sec^2x\).`],
      solution: String.raw`<p>At \(x=0\): \(5\cdot0=0\) and \(\tan0=0\), so the form is \(\frac00\) and l'Hôpital applies:
\[\lim_{x\to0}\frac{5x}{\tan x}=\lim_{x\to0}\frac{5}{\sec^2x}=\lim_{x\to0}5\cos^2x=5.\]</p>`,
      answer: String.raw`\(5\)`
    },
    {
      id: "lim-t5d", kind: "tutorial", source: "Tutorial Q5(d)", paper: null, qnum: null, part: null, marks: null,
      section: "1.10", difficulty: 2,
      stem: String.raw`Using l'Hôpital's rule, evaluate the following limits:`,
      prompt: String.raw`(d) \(\displaystyle\lim_{x\to5}\frac{\sqrt{x-1}-2}{x^2-25}\)`,
      hints: [String.raw`\(\sqrt{5-1}=2\), so the numerator vanishes at \(x=5\).`, String.raw`\(\frac{d}{dx}\sqrt{x-1}=\frac{1}{2\sqrt{x-1}}\).`],
      solution: String.raw`<p>At \(x=5\): \(\sqrt{4}-2=0\) and \(25-25=0\), so the form is \(\frac00\) and l'Hôpital applies:
\[\lim_{x\to5}\frac{\sqrt{x-1}-2}{x^2-25}=\lim_{x\to5}\frac{\frac{1}{2\sqrt{x-1}}}{2x}=\lim_{x\to5}\frac{1}{4x\sqrt{x-1}}=\frac{1}{4\cdot5\cdot2}=\frac1{40}.\]</p>`,
      answer: String.raw`\(\frac{1}{40}\)`
    },
    {
      id: "lim-t5e", kind: "tutorial", source: "Tutorial Q5(e)", paper: null, qnum: null, part: null, marks: null,
      section: "1.10", difficulty: 1,
      stem: String.raw`Using l'Hôpital's rule, evaluate the following limits:`,
      prompt: String.raw`(e) \(\displaystyle\lim_{x\to\frac\pi2}\frac{1-\sin(x)}{\cos(x)}\)`,
      hints: [String.raw`\(\sin\frac\pi2=1\) and \(\cos\frac\pi2=0\).`],
      solution: String.raw`<p>At \(x=\frac\pi2\): \(1-\sin\frac\pi2=0\) and \(\cos\frac\pi2=0\), so the form is \(\frac00\) and l'Hôpital applies:
\[\lim_{x\to\frac\pi2}\frac{1-\sin x}{\cos x}=\lim_{x\to\frac\pi2}\frac{-\cos x}{-\sin x}=\frac{\cos\frac\pi2}{\sin\frac\pi2}=\frac01=0.\]
Here \(\frac01\) is not indeterminate, so we stop.</p>`,
      answer: String.raw`\(0\)`
    },
    {
      id: "lim-t5f", kind: "tutorial", source: "Tutorial Q5(f)", paper: null, qnum: null, part: null, marks: null,
      section: "1.11", difficulty: 2,
      stem: String.raw`Using l'Hôpital's rule, evaluate the following limits:`,
      prompt: String.raw`(f) \(\displaystyle\lim_{x\to0^+}\frac{\ln(\sin(x))}{\ln(\sin(2x))}\)`,
      hints: [String.raw`As \(x\to0^+\), both \(\sin x\) and \(\sin2x\) tend to \(0^+\), so both logs tend to \(-\infty\): form \(\frac\infty\infty\).`, String.raw`After differentiating you get \(\frac{\cot x}{2\cot2x}\). Use \(\sin2x=2\sin x\cos x\) to simplify.`],
      solution: String.raw`<p>As \(x\to0^+\), \(\sin x\to0^+\) and \(\sin2x\to0^+\), so \(\ln(\sin x)\to-\infty\) and \(\ln(\sin2x)\to-\infty\). The form is \(\frac{\infty}{\infty}\), so l'Hôpital applies. By the chain rule, \(\frac{d}{dx}\ln\sin x=\frac{\cos x}{\sin x}\) and \(\frac{d}{dx}\ln\sin2x=\frac{2\cos2x}{\sin2x}\). So
\[\lim_{x\to0^+}\frac{\ln\sin x}{\ln\sin2x}=\lim_{x\to0^+}\frac{\cos x/\sin x}{2\cos2x/\sin2x}=\lim_{x\to0^+}\frac{\cos x\,\sin2x}{2\sin x\cos2x}.\]
This is again \(\frac00\), but it simplifies. Using \(\sin2x=2\sin x\cos x\),
\[\frac{\cos x\cdot2\sin x\cos x}{2\sin x\cos2x}=\frac{\cos^2x}{\cos2x}\ \longrightarrow\ \frac{1}{1}=1.\]
(Applying l'Hôpital a second time to \(\frac{\cos x\sin2x}{2\sin x\cos2x}\) also works, but the simplification is quicker.)</p>`,
      answer: String.raw`\(1\)`
    },
    {
      id: "lim-t6a", kind: "tutorial", source: "Tutorial Q6 (first part)", paper: null, qnum: null, part: null, marks: null,
      section: "1.11", difficulty: 2,
      stem: "",
      prompt: String.raw`Show that \(\displaystyle\lim_{x\to\infty}\left(x^2e^{-x}\right)=0\).`,
      hints: [String.raw`Write \(x^2e^{-x}=\frac{x^2}{e^x}\), form \(\frac\infty\infty\).`, String.raw`You need l'Hôpital twice.`],
      solution: String.raw`<p>The product \(x^2e^{-x}\) has the form \(\infty\times0\). Rewrite it as a quotient:
\[x^2e^{-x}=\frac{x^2}{e^x},\]
which has the form \(\frac\infty\infty\) as \(x\to\infty\). l'Hôpital applies:
\[\lim_{x\to\infty}\frac{x^2}{e^x}=\lim_{x\to\infty}\frac{2x}{e^x}.\]
This is still \(\frac\infty\infty\), so apply the rule again:
\[=\lim_{x\to\infty}\frac{2}{e^x}=0.\]
Hence \(\lim_{x\to\infty}x^2e^{-x}=0\).</p>`,
      answer: String.raw`\(0\)`
    },
    {
      id: "lim-t6b", kind: "tutorial", source: "Tutorial Q6 (second part)", paper: null, qnum: null, part: null, marks: null,
      section: "1.11c", difficulty: 3,
      stem: String.raw`Given that \(\displaystyle\lim_{x\to\infty}\left(x^2e^{-x}\right)=0\):`,
      prompt: String.raw`Hence evaluate \(\displaystyle\lim_{x\to\infty}\left(1+e^{-x}\right)^x\).`,
      hints: [String.raw`Form \(1^\infty\). Let \(y=(1+e^{-x})^x\) and take logs.`, String.raw`\(\ln y=\frac{\ln(1+e^{-x})}{x^{-1}}\) (form \(\frac00\)). After l'Hôpital, \(x^2e^{-x}\) appears.`],
      solution: String.raw`<p>As \(x\to\infty\), \(1+e^{-x}\to1\) and the exponent \(\to\infty\): form \(1^\infty\). Let \(y=(1+e^{-x})^x\). Then
\[\ln y=x\ln\left(1+e^{-x}\right)=\frac{\ln\left(1+e^{-x}\right)}{x^{-1}}.\]
As \(x\to\infty\), the numerator \(\to\ln1=0\) and the denominator \(\to0\), so the form is \(\frac00\) and l'Hôpital applies. Since \(\frac{d}{dx}\ln(1+e^{-x})=\frac{-e^{-x}}{1+e^{-x}}\) and \(\frac{d}{dx}x^{-1}=-x^{-2}\),
\[\lim_{x\to\infty}\ln y=\lim_{x\to\infty}\frac{-e^{-x}/(1+e^{-x})}{-x^{-2}}=\lim_{x\to\infty}\frac{x^2e^{-x}}{1+e^{-x}}=\frac{0}{1+0}=0,\]
using the first part for \(x^2e^{-x}\to0\). Since \(e^x\) is continuous,
\[\lim_{x\to\infty}\left(1+e^{-x}\right)^x=\exp\Big\{\lim_{x\to\infty}\ln y\Big\}=e^0=1.\]</p>`,
      answer: String.raw`\(1\)`
    },
    {
      id: "lim-t7a", kind: "tutorial", source: "Tutorial Q7(a)", paper: null, qnum: null, part: null, marks: null,
      section: "1.11c", difficulty: 2,
      stem: String.raw`Find the following limits:`,
      prompt: String.raw`(a) \(\displaystyle\lim_{x\to0}(1-ax)^{\frac1x}\)`,
      hints: [String.raw`Form \(1^\infty\). Take logs: \(\ln y=\frac{\ln(1-ax)}{x}\).`, String.raw`Compare Example 1.23.`],
      solution: String.raw`<p>As \(x\to0\), \(1-ax\to1\) and \(\frac1x\to\pm\infty\): form \(1^\infty\). Let \(y=(1-ax)^{1/x}\), so
\[\ln y=\frac1x\ln(1-ax)=\frac{\ln(1-ax)}{x}.\]
At \(x=0\) this is \(\frac{\ln1}{0}=\frac00\), so l'Hôpital applies:
\[\lim_{x\to0}\ln y=\lim_{x\to0}\frac{\frac{-a}{1-ax}}{1}=\frac{-a}{1-0}=-a.\]
Since \(e^x\) is continuous,
\[\lim_{x\to0}(1-ax)^{1/x}=e^{\lim\ln y}=e^{-a}.\]
(With \(a=-1\) this is Example 1.23.)</p>`,
      answer: String.raw`\(e^{-a}\)`
    },
    {
      id: "lim-t7b", kind: "tutorial", source: "Tutorial Q7(b)", paper: null, qnum: null, part: null, marks: null,
      section: "1.11b", difficulty: 2,
      stem: String.raw`Find the following limits:`,
      prompt: String.raw`(b) \(\displaystyle\lim_{x\to0^+}\left(x^2\ln(x)\right)\)`,
      hints: [String.raw`Form \(0\times(-\infty)\). Write as \(\frac{\ln x}{x^{-2}}\).`],
      solution: String.raw`<p>As \(x\to0^+\), \(x^2\to0\) and \(\ln x\to-\infty\): form \(0\times\infty\). Rewrite with the logarithm on top:
\[x^2\ln x=\frac{\ln x}{x^{-2}},\]
which has the form \(\frac{-\infty}{\infty}\), so l'Hôpital applies:
\[\lim_{x\to0^+}\frac{\ln x}{x^{-2}}=\lim_{x\to0^+}\frac{x^{-1}}{-2x^{-3}}=\lim_{x\to0^+}\left(-\frac{x^2}{2}\right)=0.\]</p>`,
      answer: String.raw`\(0\)`
    },
    {
      id: "lim-t7c", kind: "tutorial", source: "Tutorial Q7(c)", paper: null, qnum: null, part: null, marks: null,
      section: "1.11b", difficulty: 3,
      stem: String.raw`Find the following limits:`,
      prompt: String.raw`(c) \(\displaystyle\lim_{x\to0}\left(\frac{1}{e^x-1}-\frac1x\right)\)`,
      hints: [String.raw`Form \(\infty-\infty\). Combine over the common denominator \(x(e^x-1)\).`, String.raw`You will need l'Hôpital twice.`],
      solution: String.raw`<p>As \(x\to0\) both terms blow up (each \(\to+\infty\) from the right and \(-\infty\) from the left): form \(\infty-\infty\). Combine:
\[\frac1{e^x-1}-\frac1x=\frac{x-(e^x-1)}{x(e^x-1)}=\frac{x-e^x+1}{xe^x-x}.\]
At \(x=0\): numerator \(0-1+1=0\), denominator \(0\). The form is \(\frac00\), so l'Hôpital applies:
\[\lim_{x\to0}\frac{x-e^x+1}{xe^x-x}=\lim_{x\to0}\frac{1-e^x}{e^x+xe^x-1}.\]
At \(x=0\): \(\frac{1-1}{1+0-1}=\frac00\) again, so apply the rule again:
\[=\lim_{x\to0}\frac{-e^x}{2e^x+xe^x}=\frac{-1}{2+0}=-\frac12.\]</p>`,
      answer: String.raw`\(-\frac12\)`
    },
    {
      id: "dec24-7ai", kind: "exam", source: "Dec 2024 Q7(a)(i)", paper: "dec24", qnum: 7, part: "a(i)", marks: 2,
      section: "1.10", difficulty: 1,
      stem: String.raw`Evaluate the following limits`,
      prompt: String.raw`(i) \(\displaystyle\lim_{x\to0}\frac{1-\cos(x)}{\sin(x)}\)`,
      hints: [String.raw`Substitute \(x=0\): what form do you get?`, String.raw`One application of l'Hôpital gives \(\frac{\sin x}{\cos x}\).`],
      solution: String.raw`<p>At \(x=0\): \(1-\cos0=0\) and \(\sin0=0\), so the limit has the indeterminate form \(\frac00\) and l'Hôpital's rule applies:
\[\lim_{x\to0}\frac{1-\cos x}{\sin x}=\lim_{x\to0}\frac{\sin x}{\cos x}=\frac{\sin0}{\cos0}=\frac01=0.\]
\(\frac01\) is not indeterminate, so the limit is \(0\).</p>`,
      answer: String.raw`\(0\)`
    },
    {
      id: "dec24-7aii", kind: "exam", source: "Dec 2024 Q7(a)(ii)", paper: "dec24", qnum: 7, part: "a(ii)", marks: 3,
      section: "1.11c", difficulty: 2,
      stem: String.raw`Evaluate the following limits`,
      prompt: String.raw`(ii) \(\displaystyle\lim_{x\to0}(1+x)^{a/x}\), where \(a\) is a constant.`,
      hints: [String.raw`Form \(1^\infty\). Let \(y=(1+x)^{a/x}\) and take natural logs.`, String.raw`\(\ln y=\frac{a\ln(1+x)}{x}\), form \(\frac00\).`],
      solution: String.raw`<p>As \(x\to0\), \(1+x\to1\) and \(\frac ax\to\pm\infty\) (for \(a\neq0\)), so the limit has the indeterminate form \(1^\infty\). Let \(y=(1+x)^{a/x}\). Taking logarithms,
\[\ln y=\frac ax\ln(1+x)=\frac{a\ln(1+x)}{x}.\]
At \(x=0\) the numerator is \(a\ln1=0\) and the denominator is \(0\), so this has the form \(\frac00\) and l'Hôpital's rule applies:
\[\lim_{x\to0}\ln y=\lim_{x\to0}\frac{\frac{a}{1+x}}{1}=\frac{a}{1+0}=a.\]
Since the exponential function is continuous,
\[\lim_{x\to0}(1+x)^{a/x}=\lim_{x\to0}e^{\ln y}=\exp\Big\{\lim_{x\to0}\ln y\Big\}=e^{a}.\]
(If \(a=0\) the expression is identically \(1=e^0\), so the answer holds for all \(a\).)</p>`,
      answer: String.raw`\(e^{a}\)`
    },
    {
      id: "may25-6ai", kind: "exam", source: "May 2025 Q6(a)(i)", paper: "may25", qnum: 6, part: "a(i)", marks: 2,
      section: "1.10", difficulty: 2,
      stem: String.raw`Evaluate the limits`,
      prompt: String.raw`(i) \(\displaystyle\lim_{x\to0}\frac{x\sin x}{1-\cos x}\)`,
      hints: [String.raw`Form \(\frac00\). Use the product rule on the numerator.`, String.raw`After one application it is still \(\frac00\). Apply the rule again.`],
      solution: String.raw`<p>At \(x=0\): \(0\cdot\sin0=0\) and \(1-\cos0=0\). The form is \(\frac00\), so l'Hôpital's rule applies (product rule on the numerator):
\[\lim_{x\to0}\frac{x\sin x}{1-\cos x}=\lim_{x\to0}\frac{\sin x+x\cos x}{\sin x}.\]
At \(x=0\) this is again \(\frac{0+0}{0}=\frac00\), so apply the rule again:
\[=\lim_{x\to0}\frac{\cos x+\cos x-x\sin x}{\cos x}=\lim_{x\to0}\frac{2\cos x-x\sin x}{\cos x}=\frac{2-0}{1}=2.\]</p>`,
      answer: String.raw`\(2\)`
    },
    {
      id: "may25-6aii", kind: "exam", source: "May 2025 Q6(a)(ii)", paper: "may25", qnum: 6, part: "a(ii)", marks: 2,
      section: "1.11b", difficulty: 2,
      stem: String.raw`Evaluate the limits`,
      prompt: String.raw`(ii) \(\displaystyle\lim_{x\to0}x^3\ln x^2\)`,
      hints: [String.raw`Form \(0\times(-\infty)\). Rewrite as \(\frac{\ln x^2}{x^{-3}}\).`, String.raw`\(\frac{d}{dx}\ln x^2=\frac{2x}{x^2}=\frac2x\).`],
      solution: String.raw`<p>As \(x\to0\), \(x^3\to0\) and \(\ln x^2\to-\infty\) (since \(x^2\to0^+\)), so the limit has the indeterminate form \(0\times\infty\). Rewrite it as a quotient with the logarithm on top:
\[x^3\ln x^2=\frac{\ln x^2}{x^{-3}}.\]
As \(x\to0\), the numerator \(\to-\infty\) and \(x^{-3}\to\pm\infty\), so this has the form \(\frac{\infty}{\infty}\) and l'Hôpital's rule applies. With \(\frac{d}{dx}\ln x^2=\frac{2x}{x^2}=\frac2x\) and \(\frac{d}{dx}x^{-3}=-3x^{-4}\):
\[\lim_{x\to0}\frac{\ln x^2}{x^{-3}}=\lim_{x\to0}\frac{2x^{-1}}{-3x^{-4}}=\lim_{x\to0}\left(-\frac{2x^3}{3}\right)=0.\]
(Equivalently, \(x^3\ln x^2=2x^3\ln|x|\), and \(x^3\ln|x|\to0\) as in Example 1.20.)</p>`,
      answer: String.raw`\(0\)`
    },
    {
      id: "dec25-5ai", kind: "exam", source: "Dec 2025 Q5(a)(i)", paper: "dec25", qnum: 5, part: "a(i)", marks: 2,
      section: "1.10", difficulty: 1,
      stem: String.raw`Evaluate the following limits showing all working and giving brief justification for any results used:`,
      prompt: String.raw`(i) \(\displaystyle\lim_{x\to0}\frac{\ln(1+x)}{x}\)`,
      hints: [String.raw`\(\ln1=0\). Check the form, then use l'Hôpital.`],
      solution: String.raw`<p>At \(x=0\): \(\ln(1+0)=\ln1=0\) and the denominator is \(0\). The limit has the indeterminate form \(\frac00\), so l'Hôpital's rule applies:
\[\lim_{x\to0}\frac{\ln(1+x)}{x}=\lim_{x\to0}\frac{\frac{1}{1+x}}{1}=\frac{1}{1+0}=1.\]
The final expression is continuous at \(0\), so we evaluate it by substitution.</p>`,
      answer: String.raw`\(1\)`
    },
    {
      id: "dec25-5aii", kind: "exam", source: "Dec 2025 Q5(a)(ii)", paper: "dec25", qnum: 5, part: "a(ii)", marks: 3,
      section: "1.10", difficulty: 2,
      stem: String.raw`Evaluate the following limits showing all working and giving brief justification for any results used:`,
      prompt: String.raw`(ii) \(\displaystyle\lim_{x\to0}\frac{1-\cos(x)}{x^2}\)`,
      hints: [String.raw`Form \(\frac00\). After one application you get \(\frac{\sin x}{2x}\). Check the form again.`],
      solution: String.raw`<p>At \(x=0\): \(1-\cos0=0\) and \(0^2=0\). The form is \(\frac00\), so by l'Hôpital's rule
\[\lim_{x\to0}\frac{1-\cos x}{x^2}=\lim_{x\to0}\frac{\sin x}{2x}.\]
At \(x=0\) this is again \(\frac00\) (\(\sin0=0\), \(2\cdot0=0\)), so l'Hôpital's rule applies again:
\[=\lim_{x\to0}\frac{\cos x}{2}=\frac{\cos0}{2}=\frac12.\]</p>`,
      answer: String.raw`\(\frac12\)`
    },
    {
      id: "lim-d1", kind: "drill", source: "Drill (exam-style)", paper: null, qnum: null, part: null, marks: null,
      section: "1.11c", difficulty: 3,
      stem: "",
      prompt: String.raw`Evaluate \(\displaystyle\lim_{x\to0}\left(\cos x\right)^{1/x^2}\).`,
      hints: [String.raw`Form \(1^\infty\). \(\ln y=\frac{\ln\cos x}{x^2}\).`, String.raw`After one l'Hôpital you get \(\frac{-\tan x}{2x}\), still \(\frac00\).`],
      solution: String.raw`<p>As \(x\to0\), \(\cos x\to1\) and \(\frac1{x^2}\to\infty\): form \(1^\infty\). Let \(y=(\cos x)^{1/x^2}\), so \(\ln y=\frac{\ln\cos x}{x^2}\). At \(x=0\) this is \(\frac{\ln1}{0}=\frac00\), so l'Hôpital applies:
\[\lim_{x\to0}\frac{\ln\cos x}{x^2}=\lim_{x\to0}\frac{-\sin x/\cos x}{2x}=\lim_{x\to0}\frac{-\tan x}{2x}.\]
This is still \(\frac00\). Apply the rule again:
\[=\lim_{x\to0}\frac{-\sec^2x}{2}=-\frac12.\]
Hence \(\lim_{x\to0}(\cos x)^{1/x^2}=e^{-1/2}=\frac{1}{\sqrt e}\).</p>`,
      answer: String.raw`\(e^{-1/2}\)`
    },
    {
      id: "lim-d2", kind: "drill", source: "Drill (exam-style)", paper: null, qnum: null, part: null, marks: null,
      section: "1.11b", difficulty: 2,
      stem: "",
      prompt: String.raw`Evaluate \(\displaystyle\lim_{x\to\infty}x\left(e^{1/x}-1\right)\).`,
      hints: [String.raw`Form \(\infty\times0\). Write as \(\frac{e^{1/x}-1}{x^{-1}}\).`],
      solution: String.raw`<p>As \(x\to\infty\), \(x\to\infty\) and \(e^{1/x}-1\to0\): form \(\infty\times0\). Rewrite as \(\frac{e^{1/x}-1}{x^{-1}}\), which has the form \(\frac00\), so l'Hôpital applies:
\[\lim_{x\to\infty}\frac{e^{1/x}-1}{x^{-1}}=\lim_{x\to\infty}\frac{-x^{-2}e^{1/x}}{-x^{-2}}=\lim_{x\to\infty}e^{1/x}=e^0=1.\]</p>`,
      answer: String.raw`\(1\)`
    },
    {
      id: "lim-d3", kind: "drill", source: "Drill (exam-style)", paper: null, qnum: null, part: null, marks: null,
      section: "1.11d", difficulty: 2,
      stem: "",
      prompt: String.raw`A student writes \(\displaystyle\lim_{x\to2}\frac{x^2-4}{x^2-3x+2}=\lim_{x\to2}\frac{2x}{2x-3}=\lim_{x\to2}\frac{2}{2}=1\). Find the error and give the correct value.`,
      hints: [String.raw`Check the form before each application of the rule.`],
      solution: String.raw`<p>At \(x=2\): \(4-4=0\) and \(4-6+2=0\), so the first application (form \(\frac00\)) is valid, giving \(\frac{2x}{2x-3}\). At \(x=2\) this is \(\frac{4}{1}\), which is <em>not</em> indeterminate, so the second application is invalid. The correct value is
\[\lim_{x\to2}\frac{2x}{2x-3}=\frac41=4.\]
Check by factorising: \(\frac{(x-2)(x+2)}{(x-2)(x-1)}=\frac{x+2}{x-1}\to\frac41=4\).</p>`,
      answer: String.raw`\(4\) (the second use of l'Hôpital was invalid)`
    }
  ]
});
