registerTopic({
  id: 1,
  slug: "hyperbolics",
  title: "Hyperbolic Functions & Integration",
  short: "Hyperbolics",
  notesFile: "MT1002HyperbolicFunctionsLectureNotes-2.pdf",
  intro: String.raw`<p>The notes open with a quick revision of functions, exponentials, logarithms, substitution and partial fractions, then define the hyperbolic functions \(\cosh, \sinh, \tanh\) (and \(\operatorname{sech}, \operatorname{cosech}, \coth\)) from exponentials, develop their identities (Osborn's rule), solve hyperbolic equations, construct the inverse functions with their logarithm formulas, and differentiate and integrate everything. The final chapter is a toolkit of integration techniques: trigonometric identities, trigonometric and hyperbolic substitution, completing the square, integration by parts and reduction formulae.</p>
<p>Every past paper has one 9–11 mark question on this topic. It always mixes a short identity or derivative proof "from the exponential definitions" with a 5-mark integral (completing the square + hyperbolic substitution, or a reduction formula). These are very learnable marks.</p>`,
  examFocus: [
    String.raw`Derive the derivative of an inverse hyperbolic function by implicit differentiation, choosing the correct sign of the square root: \(\frac{d}{dx}\cosh^{-1}x\) (Dec 24 Q5b), \(\frac{d}{dx}\sinh^{-1}x\) (May 25 Q8b), \(\frac{d}{dx}\operatorname{sech}^{-1}x\) (Dec 25 Q3e).`,
    String.raw`Evaluate \(\int \frac{dx}{\sqrt{ax^2+bx+c}}\) by completing the square and a single \(\sinh\) substitution — 5 marks each time: \(\sqrt{9x^2+3x+1}\) (Dec 24 Q5c), \(\sqrt{4x^2+4x+5}\) (May 25 Q8c).`,
    String.raw`Prove a hyperbolic identity directly from the exponential definitions: \(2\sinh x\cosh x=\sinh 2x\) (May 25 Q8a), \(\tanh^2x = 1-\operatorname{sech}^2x\) (Dec 25 Q3a).`,
    String.raw`Find a logarithm formula for an inverse hyperbolic function by solving a quadratic in \(e^y\): \(\operatorname{sech}^{-1}x\) (Dec 25 Q3d); \(\sinh^{-1}x\) is tutorial Q5.`,
    String.raw`Derive and apply a reduction formula: \(\int\tanh^n x\,dx\), then \(\int\tanh^5x\,dx\) (Dec 25 Q3c, 5 marks). Tutorial Q12 does the same for \(\int\cos^n(2x)\,dx\).`,
    String.raw`Sketch an inverse hyperbolic function and state its domain and range: \(\cosh^{-1}x\) on \([1,\infty)\to[0,\infty)\) (Dec 24 Q5a).`
  ],
  sections: [
    {
      id: "1.1",
      title: "Revision: functions, exponentials and logarithms",
      html: String.raw`<p>A <strong>function</strong> \(f:X\to Y\) sends each element \(x\) of the domain \(X\) to exactly one element \(f(x)\) of the codomain \(Y\). The <strong>range</strong> (image) is the set of outputs actually reached, \(\operatorname{im}(f)=\{f(x):x\in X\}\).</p>
<div class="defn"><h4>Definition (even and odd)</h4><p>\(f\) is <strong>even</strong> if \(f(-x)=f(x)\) for all \(x\) (graph symmetric in the \(y\)-axis), and <strong>odd</strong> if \(f(-x)=-f(x)\) for all \(x\) (graph symmetric under rotation by \(180^\circ\) about the origin). Many functions, e.g. \(e^x\) and \(\ln x\), are neither.</p></div>
<div class="defn"><h4>Definition (one-to-one, onto, bijective)</h4><p>\(f\) is <strong>one-to-one</strong> if \(f(x_1)=f(x_2)\Rightarrow x_1=x_2\) (different inputs give different outputs). \(f\) is <strong>onto</strong> if every \(y\in Y\) equals \(f(x)\) for some \(x\) (range = codomain). \(f\) is <strong>bijective</strong> if it is both; then it has a unique inverse \(f^{-1}:Y\to X\) with \(f^{-1}(f(x))=x\) and \(f(f^{-1}(y))=y\).</p></div>
<p>Whether a function is one-to-one/onto depends on the chosen domain and codomain. For example \(e^x:\mathbb{R}\to\mathbb{R}\) is one-to-one but not onto (it never takes negative values); restricting the codomain to \((0,\infty)\) makes it bijective with inverse \(\ln x\). This "restrict to make it invertible" idea is exactly how \(\cosh^{-1}\) will be defined.</p>
<div class="thm"><h4>Properties of \(e^x\) and \(\ln x\)</h4><ul>
<li>\(e^0=1\), \(e^x \gt 0\) for all \(x\); \(e^xe^y=e^{x+y}\), \((e^x)^y=e^{xy}\).</li>
<li>\(\frac{d}{dx}e^{g(x)}=g'(x)e^{g(x)}\); \(\int e^{ax+b}\,dx=\frac1a e^{ax+b}+C\).</li>
<li>\(\ln 1=0\); \(\ln x\) is only defined for \(x \gt 0\); \(\ln(xy)=\ln x+\ln y\), \(\ln(x^y)=y\ln x\).</li>
<li>\(e^{\ln x}=x\) for \(x \gt 0\) and \(\ln(e^x)=x\) for all \(x\).</li>
<li>\(\frac{d}{dx}\ln g(x)=\frac{g'(x)}{g(x)}\); \(\int\frac{1}{ax+b}\,dx=\frac1a\ln|ax+b|+C\) — note the absolute value.</li>
</ul></div>
<div class="thm"><h4>Properties of \(\cos\) and \(\sin\)</h4><p>\(-1\le\cos x,\sin x\le 1\); both have period \(2\pi\); \(\cos\) is even and \(\sin\) is odd; \(\frac{d}{dx}\sin(ax+b)=a\cos(ax+b)\), \(\frac{d}{dx}\cos(ax+b)=-a\sin(ax+b)\). Euler's formula \(e^{ix}=\cos x+i\sin x\) gives \(\cos x=\frac{e^{ix}+e^{-ix}}{2}\), \(\sin x=\frac{e^{ix}-e^{-ix}}{2i}\) — compare these with the definitions of \(\cosh\) and \(\sinh\) below.</p></div>
<div class="example"><h4>Example (Tutorial Q1 style)</h4><p>Simplify \(e^{3\ln x}\) and \(e^{1-\ln x}\).</p><div class="working">\(e^{3\ln x}=e^{\ln(x^3)}=x^3\). \(e^{1-\ln x}=e^1\cdot e^{-\ln x}=e\cdot e^{\ln(x^{-1})}=\frac{e}{x}\) (for \(x \gt 0\)).</div></div>`
    },
    {
      id: "1.2",
      title: "Revision: integration by substitution",
      html: String.raw`<div class="method"><h4>Method (integration by substitution)</h4><ol>
<li>Choose a non-constant \(u=u(x)\).</li>
<li>Compute \(u'(x)\) and write \(dx=\frac{du}{u'(x)}\). For a definite integral, compute the new limits \(u(a)\), \(u(b)\).</li>
<li>Replace every \(u(x)\) by \(u\), replace \(dx\) and cancel; replace the limits. The integral must now involve only \(u\) — if any \(x\) remains, choose another substitution.</li>
<li>Integrate. Definite integral: stop here. Indefinite: add \(+C\).</li>
<li>Indefinite only: substitute back \(u=u(x)\).</li>
</ol></div>
<div class="example"><h4>Example</h4><p>Find \(\int 2x(x^2+1)^{1001}\,dx\).</p><div class="working">Let \(u=x^2+1\), so \(du=2x\,dx\). Then \(\int u^{1001}\,du=\frac{u^{1002}}{1002}+C=\frac{(x^2+1)^{1002}}{1002}+C\).</div></div>
<div class="example"><h4>Example (definite: change the limits)</h4><p>Evaluate \(\int_0^1\frac{x^2}{x^3+4}\,dx\).</p><div class="working">Let \(u=x^3+4\), \(du=3x^2\,dx\); \(x=0\Rightarrow u=4\), \(x=1\Rightarrow u=5\). The integral is \(\frac13\int_4^5\frac{du}{u}=\frac13[\ln|u|]_4^5=\frac13\ln\frac54\).</div></div>
<div class="example"><h4>Example (linear substitution)</h4><p>Find \(\int x^2\sqrt{x-1}\,dx\).</p><div class="working">Let \(u=x-1\), so \(du=dx\) and \(x=u+1\). Then
\[\int (u+1)^2u^{1/2}\,du=\int u^{5/2}+2u^{3/2}+u^{1/2}\,du=\tfrac27u^{7/2}+\tfrac45u^{5/2}+\tfrac23u^{3/2}+C,\]
so the answer is \(\frac27(x-1)^{7/2}+\frac45(x-1)^{5/2}+\frac23(x-1)^{3/2}+C\).</div></div>
<div class="pitfall"><h4>Common mistake</h4><p>Forgetting \(+C\) on an indefinite integral, or forgetting to change the limits of a definite integral. Both lose marks.</p></div>
<div class="thm"><h4>The "\(f'/f\)" result</h4><p>\[\int\frac{f'(x)}{f(x)}\,dx=\ln|f(x)|+C.\] Always check whether the numerator is (a constant multiple of) the derivative of the denominator.</p></div>`
    },
    {
      id: "1.3",
      title: "Revision: integration by partial fractions",
      html: String.raw`<p>Rational functions whose denominator factorises into linear factors can be split into partial fractions, each of which integrates with the linear substitution \(u=bx+c\):</p>
<div class="thm"><h4>Standard results</h4><p>\[\int\frac{a}{bx+c}\,dx=\frac ab\ln|bx+c|+C,\qquad \int\frac{a}{(bx+c)^n}\,dx=\frac{a(bx+c)^{1-n}}{b(1-n)}+C\ (n\ne1).\]</p></div>
<div class="example"><h4>Example</h4><p>Find \(\int\frac{5x+1}{x^2+x-2}\,dx\).</p><div class="working">\(x^2+x-2=(x+2)(x-1)\). Write \(\frac{5x+1}{(x+2)(x-1)}=\frac{A}{x+2}+\frac{B}{x-1}\), so \(5x+1=A(x-1)+B(x+2)\). Put \(x=1\): \(6=3B\Rightarrow B=2\). Put \(x=-2\): \(-9=-3A\Rightarrow A=3\). Hence
\[\int\frac{5x+1}{x^2+x-2}\,dx=3\ln|x+2|+2\ln|x-1|+C.\]</div></div>
<div class="example"><h4>Example (the one you will need later)</h4><p>Find \(\int\frac{dx}{1-x^2}\).</p><div class="working">\(\frac{1}{1-x^2}=\frac{1}{(1-x)(1+x)}=\frac{1/2}{1-x}+\frac{1/2}{1+x}\). Integrating,
\[\int\frac{dx}{1-x^2}=-\tfrac12\ln|1-x|+\tfrac12\ln|1+x|+C=\tfrac12\ln\left|\frac{1+x}{1-x}\right|+C.\]
For \(|x| \lt 1\) this is exactly \(\tanh^{-1}x+C\) (Section 2.4).</div></div>`
    },
    {
      id: "2.1",
      title: "Hyperbolic functions: definitions and initial properties",
      html: String.raw`<div class="defn"><h4>Definition 2.1 (\(\cosh, \sinh, \tanh\))</h4><p>\[\cosh x=\frac{e^x+e^{-x}}{2},\qquad \sinh x=\frac{e^x-e^{-x}}{2},\qquad \tanh x=\frac{\sinh x}{\cosh x}=\frac{e^x-e^{-x}}{e^x+e^{-x}}.\]</p></div>
<p>All three are defined for every real \(x\). Since \(e^x,e^{-x} \gt 0\), \(\cosh x \gt 0\) always (in fact \(\cosh x\ge1\)).</p>
<div class="thm"><h4>Key properties</h4><ul>
<li>\(\cosh 0=1\), \(\sinh 0=0\), \(\tanh 0=0\).</li>
<li><strong>Parity:</strong> \(\cosh(-x)=\frac{e^{-x}+e^{x}}{2}=\cosh x\) (even); \(\sinh(-x)=\frac{e^{-x}-e^{x}}{2}=-\sinh x\) (odd); hence \(\tanh(-x)=-\tanh x\) (odd).</li>
<li><strong>One-to-one / onto (on \(\mathbb{R}\to\mathbb{R}\)):</strong> \(\sinh\) is both (bijective); \(\tanh\) is one-to-one but not onto (its range is \((-1,1)\)); \(\cosh\) is neither (\(\cosh 1=\cosh(-1)\), and its range is \([1,\infty)\)).</li>
<li><strong>Fundamental identity:</strong> \(\cosh^2x-\sinh^2x=1\).</li>
</ul></div>
<div class="example"><h4>Proof of \(\cosh^2x-\sinh^2x=1\)</h4><div class="working">\(\cosh^2x=\frac{e^{2x}+2+e^{-2x}}{4}\) and \(\sinh^2x=\frac{e^{2x}-2+e^{-2x}}{4}\). Subtracting gives \(\frac{4}{4}=1\). Adding instead gives \(\frac{2e^{2x}+2e^{-2x}}{4}=\frac{e^{2x}+e^{-2x}}{2}=\cosh 2x\), so also \(\cosh^2x+\sinh^2x=\cosh2x\).</div></div>
<h4>Graphs</h4>
<svg viewBox="0 0 340 310" width="100%" style="max-width:420px" role="img" aria-label="Graphs of cosh x, sinh x and tanh x">
<line x1="0" y1="170" x2="340" y2="170" stroke="currentColor" stroke-width="1" opacity="0.6"/>
<line x1="170" y1="0" x2="170" y2="310" stroke="currentColor" stroke-width="1" opacity="0.6"/>
<line x1="0" y1="130" x2="340" y2="130" stroke="currentColor" stroke-dasharray="4 4" opacity="0.4"/>
<line x1="0" y1="210" x2="340" y2="210" stroke="currentColor" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M87.6 10.5 L91.7 25.6 L95.8 39.2 L100.0 51.3 L104.1 62.2 L108.2 72.0 L112.3 80.7 L116.4 88.5 L120.6 95.4 L124.7 101.5 L128.8 106.8 L132.9 111.5 L137.0 115.6 L141.2 119.1 L145.3 122.1 L149.4 124.6 L153.5 126.6 L157.6 128.1 L161.8 129.1 L165.9 129.8 L170.0 130.0 L174.1 129.8 L178.2 129.1 L182.4 128.1 L186.5 126.6 L190.6 124.6 L194.7 122.1 L198.8 119.1 L203.0 115.6 L207.1 111.5 L211.2 106.8 L215.3 101.5 L219.4 95.4 L223.6 88.5 L227.7 80.7 L231.8 72.0 L235.9 62.2 L240.0 51.3 L244.2 39.2 L248.3 25.6 L252.4 10.5" fill="none" stroke="#d9534f" stroke-width="2.5"/>
<path d="M96.0 294.1 L99.7 282.5 L103.4 271.9 L107.1 262.2 L110.8 253.3 L114.5 245.1 L118.2 237.5 L121.9 230.6 L125.6 224.1 L129.3 218.1 L133.0 212.5 L136.7 207.3 L140.4 202.4 L144.1 197.7 L147.8 193.4 L151.5 189.2 L155.2 185.1 L158.9 181.2 L162.6 177.4 L166.3 173.7 L170.0 170.0 L173.7 166.3 L177.4 162.6 L181.1 158.8 L184.8 154.9 L188.5 150.8 L192.2 146.6 L195.9 142.3 L199.6 137.6 L203.3 132.7 L207.0 127.5 L210.7 121.9 L214.4 115.9 L218.1 109.4 L221.8 102.5 L225.5 94.9 L229.2 86.7 L232.9 77.8 L236.6 68.1 L240.3 57.5 L244.0 45.9" fill="none" stroke="#2a7ae2" stroke-width="2.5"/>
<path d="M10.0 210.0 L18.0 210.0 L26.0 209.9 L34.0 209.9 L42.0 209.9 L50.0 209.8 L58.0 209.7 L66.0 209.6 L74.0 209.3 L82.0 209.0 L90.0 208.6 L98.0 207.9 L106.0 206.9 L114.0 205.4 L122.0 203.3 L130.0 200.5 L138.0 196.6 L146.0 191.5 L154.0 185.2 L162.0 177.9 L170.0 170.0 L178.0 162.1 L186.0 154.8 L194.0 148.5 L202.0 143.4 L210.0 139.5 L218.0 136.7 L226.0 134.6 L234.0 133.1 L242.0 132.1 L250.0 131.4 L258.0 131.0 L266.0 130.7 L274.0 130.4 L282.0 130.3 L290.0 130.2 L298.0 130.1 L306.0 130.1 L314.0 130.1 L322.0 130.0 L330.0 130.0" fill="none" stroke="#2e9e5b" stroke-width="2.5"/>
<text x="256" y="22" fill="#d9534f" font-size="14">cosh x</text>
<text x="250" y="60" fill="#2a7ae2" font-size="14">sinh x</text>
<text x="270" y="124" fill="#2e9e5b" font-size="14">tanh x</text>
<text x="174" y="126" fill="currentColor" font-size="12">1</text>
<text x="174" y="224" fill="currentColor" font-size="12">−1</text>
</svg>
<ul>
<li>\(\cosh x\): even, U-shaped, minimum value \(1\) at \(x=0\), no \(x\)-intercepts; behaves like \(\frac12e^{x}\) as \(x\to\infty\) and \(\frac12 e^{-x}\) as \(x\to-\infty\).</li>
<li>\(\sinh x\): odd, increasing, passes through the origin with gradient 1; behaves like \(\frac12e^x\) as \(x\to\infty\) and \(-\frac12e^{-x}\) as \(x\to-\infty\).</li>
<li>\(\tanh x\): odd, increasing, through the origin with gradient 1, horizontal asymptotes \(y=\pm1\) (never reached).</li>
</ul>
<div class="defn"><h4>Definition 2.2 (\(\operatorname{sech}, \operatorname{cosech}, \coth\))</h4><p>\[\operatorname{sech}x=\frac{1}{\cosh x}=\frac{2}{e^x+e^{-x}},\quad \operatorname{cosech}x=\frac{1}{\sinh x}=\frac{2}{e^x-e^{-x}},\quad \coth x=\frac{1}{\tanh x}=\frac{e^x+e^{-x}}{e^x-e^{-x}}.\]</p><p>\(\operatorname{sech}\) is even, bell-shaped with maximum 1 at \(x=0\) and \(0 \lt \operatorname{sech}x\le1\). \(\operatorname{cosech}\) and \(\coth\) are odd and undefined at \(x=0\) (vertical asymptote); \(\coth x\to\pm1\) as \(x\to\pm\infty\).</p></div>`
    },
    {
      id: "2.2",
      title: "Relationship with circular functions; Osborn's rule",
      html: String.raw`<p>The point \((\cos\theta,\sin\theta)\) lies on the circle \(x^2+y^2=1\); the point \((\cosh\theta,\sinh\theta)\) lies on the hyperbola \(x^2-y^2=1\) (right-hand branch) — hence "hyperbolic". Here \(\theta\) is not an angle; it is twice the area swept out between the \(x\)-axis, the line from the origin and the hyperbola.</p>
<div class="thm"><h4>Theorem 2.3 (link via complex numbers)</h4><p>\[\cosh x=\cos(ix),\quad \sinh x=-i\sin(ix),\quad \cos x=\cosh(ix),\quad \sin x=-i\sinh(ix).\]
(Proof from Euler's formula; non-examinable.)</p></div>
<div class="thm"><h4>Theorem 2.4 (Osborn's rule)</h4><p>To turn a trigonometric identity into a hyperbolic one: write everything in terms of \(\sin\) and \(\cos\); change \(\cos\to\cosh\), \(\sin\to\sinh\); and <strong>change the sign of every term containing a product of two sines</strong> (e.g. \(\sin^2x\), \(\sin x\sin y\), \(\tan^2x=\sin^2x/\cos^2x\)).</p></div>
<div class="example"><h4>Example 2.5</h4><p>Convert \(1+\tan^2x=\sec^2x\).</p><div class="working">Write as \(1+\frac{\sin^2x}{\cos^2x}=\frac{1}{\cos^2x}\). The \(\sin^2\) term changes sign: \(1-\frac{\sinh^2x}{\cosh^2x}=\frac{1}{\cosh^2x}\), i.e. \(1-\tanh^2x=\operatorname{sech}^2x\).</div></div>
<table>
<tr><th>Circular</th><th>Hyperbolic</th></tr>
<tr><td>\(\cos^2x+\sin^2x=1\)</td><td>\(\cosh^2x-\sinh^2x=1\)</td></tr>
<tr><td>\(1+\tan^2x=\sec^2x\)</td><td>\(1-\tanh^2x=\operatorname{sech}^2x\)</td></tr>
<tr><td>\(\cot^2x+1=\csc^2x\)</td><td>\(1-\coth^2x=-\operatorname{cosech}^2x\)</td></tr>
<tr><td>\(\sin(x\pm y)=\sin x\cos y\pm\cos x\sin y\)</td><td>\(\sinh(x\pm y)=\sinh x\cosh y\pm\cosh x\sinh y\)</td></tr>
<tr><td>\(\cos(x\pm y)=\cos x\cos y\mp\sin x\sin y\)</td><td>\(\cosh(x\pm y)=\cosh x\cosh y\pm\sinh x\sinh y\)</td></tr>
<tr><td>\(\sin2x=2\sin x\cos x\)</td><td>\(\sinh2x=2\sinh x\cosh x\)</td></tr>
<tr><td>\(\cos2x=\cos^2x-\sin^2x\)</td><td>\(\cosh2x=\cosh^2x+\sinh^2x=1+2\sinh^2x=2\cosh^2x-1\)</td></tr>
</table>
<div class="pitfall"><h4>Exam warning</h4><p>Osborn's rule tells you what the identity <em>is</em>, but when a question says "show that" or "using the definitions in terms of exponentials", you must prove it from \(\cosh x=\frac{e^x+e^{-x}}{2}\), \(\sinh x=\frac{e^x-e^{-x}}{2}\) (May 25 Q8a, Dec 25 Q3a). Also: Osborn's rule does <strong>not</strong> apply to derivatives or integrals.</p></div>
<div class="example"><h4>Example: \(\sinh 2x=2\sinh x\cosh x\) from exponentials</h4><div class="working">\(2\sinh x\cosh x=2\cdot\frac{e^x-e^{-x}}{2}\cdot\frac{e^x+e^{-x}}{2}=\frac{(e^x)^2-(e^{-x})^2}{2}=\frac{e^{2x}-e^{-2x}}{2}=\sinh2x.\)</div></div>`
    },
    {
      id: "2.3",
      title: "Equations involving hyperbolic functions",
      html: String.raw`<p>Two approaches:</p>
<ul>
<li>To find the <em>values</em> of other hyperbolic functions (not \(x\) itself), use identities such as \(\cosh^2x-\sinh^2x=1\).</li>
<li>To find \(x\) exactly, substitute the exponential definitions, multiply through by a power of \(e^x\) to get a quadratic in \(e^x\) (or \(e^{2x}\)), solve, and take logs.</li>
</ul>
<div class="pitfall"><h4>Always check</h4><p>\(e^x \gt 0\) and \(\cosh x\ge1\) for all real \(x\). Discard any solution with \(e^x\le0\) or \(\cosh x \lt 1\).</p></div>
<div class="example"><h4>Example 2.6</h4><p>Find \(\cosh x\) and \(\tanh x\) if \(\sinh x=\frac34\).</p><div class="working">\(\cosh^2x=1+\sinh^2x=1+\frac{9}{16}=\frac{25}{16}\), so \(\cosh x=\pm\frac54\); since \(\cosh x \gt 0\), \(\cosh x=\frac54\). Then \(\tanh x=\frac{3/4}{5/4}=\frac35\).</div></div>
<div class="example"><h4>Example 2.7</h4><p>Solve \(2\cosh x+\sinh x=3\).</p><div class="working">LHS \(=(e^x+e^{-x})+\frac{e^x-e^{-x}}{2}=\frac{3e^x+e^{-x}}{2}\). So \(3e^x+e^{-x}=6\); multiply by \(e^x\): \(3e^{2x}-6e^x+1=0\). Then \(e^x=\frac{6\pm\sqrt{36-12}}{6}=1\pm\frac{\sqrt6}{3}\). Both are positive (\(\sqrt6/3\approx0.816\)), so \(x=\ln\!\left(1+\frac{\sqrt6}{3}\right)\) or \(x=\ln\!\left(1-\frac{\sqrt6}{3}\right)\).</div></div>
<div class="example"><h4>Example 2.8</h4><p>Solve \(2\cosh2x+10\sinh2x=5\).</p><div class="working">LHS \(=(e^{2x}+e^{-2x})+5(e^{2x}-e^{-2x})=6e^{2x}-4e^{-2x}\). Multiply \(6e^{2x}-4e^{-2x}=5\) by \(e^{2x}\): \(6e^{4x}-5e^{2x}-4=0\), so \(e^{2x}=\frac{5\pm11}{12}\), i.e. \(\frac43\) or \(-\frac12\). Reject the negative one: \(x=\frac12\ln\frac43\).</div></div>`
    },
    {
      id: "2.4",
      title: "Inverse hyperbolic functions",
      html: String.raw`<p>Only bijective functions have inverses, so we may need to restrict domain/codomain first.</p>
<div class="defn"><h4>Definitions</h4><ul>
<li>\(\sinh:\mathbb{R}\to\mathbb{R}\) is bijective, so \(\sinh^{-1}:\mathbb{R}\to\mathbb{R}\), with \(y=\sinh^{-1}x\iff x=\sinh y\).</li>
<li>\(\cosh\) restricted to \([0,\infty)\to[1,\infty)\) is bijective, so \(\cosh^{-1}:[1,\infty)\to[0,\infty)\), with \(y=\cosh^{-1}x\iff x=\cosh y\) and \(y\ge0\).</li>
<li>\(\tanh:\mathbb{R}\to(-1,1)\) is bijective, so \(\tanh^{-1}:(-1,1)\to\mathbb{R}\).</li>
</ul></div>
<div class="pitfall"><h4>Notation</h4><p>\(\cosh^{-1}x\) means the inverse function, <strong>not</strong> \(\frac{1}{\cosh x}\) (that is \(\operatorname{sech}x\)).</p></div>
<p>The graph of \(f^{-1}\) is the reflection of the graph of \(f\) in the line \(y=x\):</p>
<svg viewBox="0 0 300 240" width="100%" style="max-width:400px" role="img" aria-label="Graphs of inverse cosh, inverse sinh and inverse tanh">
<line x1="0" y1="120" x2="300" y2="120" stroke="currentColor" opacity="0.6"/>
<line x1="90" y1="0" x2="90" y2="240" stroke="currentColor" opacity="0.6"/>
<line x1="50" y1="0" x2="50" y2="240" stroke="currentColor" stroke-dasharray="4 4" opacity="0.4"/>
<line x1="130" y1="0" x2="130" y2="240" stroke="currentColor" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M2.0 181.2 L10.9 177.3 L19.1 173.5 L26.6 169.6 L33.6 165.8 L40.0 161.9 L46.0 158.0 L51.5 154.2 L56.7 150.3 L61.6 146.5 L66.2 142.6 L70.6 138.7 L74.8 134.9 L78.8 131.0 L82.8 127.2 L86.7 123.3 L90.6 119.4 L94.4 115.6 L98.3 111.7 L102.3 107.9 L106.4 104.0 L110.7 100.1 L115.1 96.3 L119.8 92.4 L124.8 88.6 L130.1 84.7 L135.7 80.8 L141.8 77.0 L148.4 73.1 L155.5 69.3 L163.2 65.4 L171.6 61.5 L180.8 57.7 L190.8 53.8 L201.7 50.0 L213.7 46.1 L226.9 42.2 L241.3 38.4 L257.1 34.5 L274.5 30.7 L293.6 26.8" fill="none" stroke="#2a7ae2" stroke-width="2.5"/>
<path d="M130.0 120.0 L130.1 117.7 L130.3 115.3 L130.6 113.0 L131.1 110.7 L131.7 108.3 L132.5 106.0 L133.4 103.7 L134.4 101.4 L135.6 99.0 L137.0 96.7 L138.5 94.4 L140.2 92.0 L142.0 89.7 L144.1 87.4 L146.3 85.0 L148.7 82.7 L151.3 80.4 L154.1 78.1 L157.1 75.7 L160.4 73.4 L163.8 71.1 L167.6 68.7 L171.6 66.4 L175.9 64.1 L180.5 61.8 L185.3 59.4 L190.5 57.1 L196.1 54.8 L202.0 52.4 L208.3 50.1 L215.0 47.8 L222.1 45.4 L229.7 43.1 L237.7 40.8 L246.2 38.5 L255.3 36.1 L264.9 33.8 L275.1 31.5 L286.0 29.1 L297.5 26.8" fill="none" stroke="#d9534f" stroke-width="2.5"/>
<path d="M50.3 232.0 L50.4 226.4 L50.5 220.8 L50.7 215.2 L50.9 209.6 L51.2 204.0 L51.6 198.4 L52.0 192.8 L52.7 187.2 L53.5 181.6 L54.6 176.0 L56.0 170.4 L57.7 164.8 L59.9 159.2 L62.6 153.6 L65.8 148.0 L69.7 142.4 L74.1 136.8 L79.1 131.2 L84.4 125.6 L90.0 120.0 L95.6 114.4 L100.9 108.8 L105.9 103.2 L110.3 97.6 L114.2 92.0 L117.4 86.4 L120.1 80.8 L122.3 75.2 L124.0 69.6 L125.4 64.0 L126.5 58.4 L127.3 52.8 L128.0 47.2 L128.4 41.6 L128.8 36.0 L129.1 30.4 L129.3 24.8 L129.5 19.2 L129.6 13.6 L129.7 8.0" fill="none" stroke="#2e9e5b" stroke-width="2.5"/>
<circle cx="130" cy="120" r="3" fill="#d9534f"/>
<text x="218" y="22" fill="#2a7ae2" font-size="13">sinh⁻¹x</text>
<text x="228" y="62" fill="#d9534f" font-size="13">cosh⁻¹x</text>
<text x="96" y="30" fill="#2e9e5b" font-size="13">tanh⁻¹x</text>
<text x="132" y="136" fill="currentColor" font-size="12">1</text>
<text x="34" y="136" fill="currentColor" font-size="12">−1</text>
</svg>
<ul>
<li>\(\cosh^{-1}x\) (red): starts at \((1,0)\) with a <em>vertical</em> tangent, increasing, unbounded, grows like \(\ln(2x)\). Domain \([1,\infty)\), range \([0,\infty)\).</li>
<li>\(\sinh^{-1}x\) (blue): odd, increasing, through the origin with gradient 1, domain and range \(\mathbb{R}\).</li>
<li>\(\tanh^{-1}x\) (green): odd, increasing, through the origin with gradient 1, vertical asymptotes \(x=\pm1\); domain \((-1,1)\), range \(\mathbb{R}\).</li>
</ul>
<h4>Logarithm formulas</h4>
<div class="method"><h4>Method: finding \(\cosh^{-1}x\) as a logarithm</h4><ol>
<li>Let \(y=\cosh^{-1}x\), so \(x=\cosh y=\frac{e^y+e^{-y}}{2}\), with \(x\ge1\), \(y\ge0\).</li>
<li>Multiply by \(2e^y\): \(e^{2y}-2xe^y+1=0\), a quadratic in \(e^y\).</li>
<li>\(e^y=\frac{2x\pm\sqrt{4x^2-4}}{2}=x\pm\sqrt{x^2-1}\).</li>
<li>Choose the sign: \(y\ge0\Rightarrow e^y\ge1\). The two roots multiply to 1, so \(x-\sqrt{x^2-1}\le1\le x+\sqrt{x^2-1}\); take the plus sign.</li>
<li>\(y=\ln\!\left(x+\sqrt{x^2-1}\right)\).</li>
</ol></div>
<div class="thm"><h4>Theorem 2.9</h4><p>\[\cosh^{-1}x=\ln\!\left(x+\sqrt{x^2-1}\right)\ (x\ge1),\quad \sinh^{-1}x=\ln\!\left(x+\sqrt{x^2+1}\right)\ (x\in\mathbb{R}),\quad \tanh^{-1}x=\tfrac12\ln\!\left(\frac{1+x}{1-x}\right)\ (|x| \lt 1).\]</p><p>You need not memorise these, but you must be able to derive them (tutorial Q5; Dec 25 Q3d asks for \(\operatorname{sech}^{-1}\) in the same way).</p></div>
<div class="example"><h4>Example: \(\sinh^{-1}x\)</h4><div class="working">\(x=\sinh y=\frac{e^y-e^{-y}}{2}\Rightarrow e^{2y}-2xe^y-1=0\Rightarrow e^y=x\pm\sqrt{x^2+1}\). Since \(\sqrt{x^2+1} \gt |x|\), \(x-\sqrt{x^2+1} \lt 0\), impossible for \(e^y\). So \(e^y=x+\sqrt{x^2+1}\) and \(\sinh^{-1}x=\ln(x+\sqrt{x^2+1})\).</div></div>
<div class="example"><h4>Example: \(\tanh^{-1}x\)</h4><div class="working">\(x=\frac{e^y-e^{-y}}{e^y+e^{-y}}=\frac{e^{2y}-1}{e^{2y}+1}\). So \(x e^{2y}+x=e^{2y}-1\), \(e^{2y}(1-x)=1+x\), \(e^{2y}=\frac{1+x}{1-x}\) (positive for \(|x| \lt 1\)), giving \(y=\frac12\ln\frac{1+x}{1-x}\).</div></div>`
    },
    {
      id: "2.5",
      title: "Differentiation of hyperbolic functions",
      html: String.raw`<p>Tools: product rule \((uv)'=uv'+u'v\); quotient rule \(\left(\frac uv\right)'=\frac{vu'-uv'}{v^2}\); chain rule; implicit differentiation \(\frac{d}{dx}g(y)=g'(y)\frac{dy}{dx}\).</p>
<div class="thm"><h4>Result 2.10</h4><p>\[\frac{d}{dx}\cosh x=\frac{e^x-e^{-x}}{2}=\sinh x,\qquad \frac{d}{dx}\sinh x=\frac{e^x+e^{-x}}{2}=\cosh x.\]
(No minus sign, unlike \(\frac{d}{dx}\cos x=-\sin x\).)</p></div>
<div class="example"><h4>Example 2.11: \(\tanh x\)</h4><div class="working">Quotient rule: \(\frac{d}{dx}\frac{\sinh x}{\cosh x}=\frac{\cosh x\cosh x-\sinh x\sinh x}{\cosh^2x}=\frac{1}{\cosh^2x}=\operatorname{sech}^2x.\)</div></div>
<div class="example"><h4>Example 2.12: \(\operatorname{sech}x\)</h4><div class="working">Chain rule with \(u=\cosh x\), \(y=u^{-1}\): \(\frac{dy}{dx}=-\frac{1}{\cosh^2x}\sinh x=-\operatorname{sech}x\tanh x.\)</div></div>
<table>
<tr><th>\(f(x)\)</th><th>\(f'(x)\)</th></tr>
<tr><td>\(\cosh x\)</td><td>\(\sinh x\)</td></tr>
<tr><td>\(\sinh x\)</td><td>\(\cosh x\)</td></tr>
<tr><td>\(\tanh x\)</td><td>\(\operatorname{sech}^2x\)</td></tr>
<tr><td>\(\operatorname{sech}x\)</td><td>\(-\operatorname{sech}x\tanh x\)</td></tr>
<tr><td>\(\operatorname{cosech}x\)</td><td>\(-\operatorname{cosech}x\coth x\)</td></tr>
<tr><td>\(\coth x\)</td><td>\(-\operatorname{cosech}^2x\)</td></tr>
<tr><td>\(\cosh^{-1}x\)</td><td>\(\frac{1}{\sqrt{x^2-1}}\quad(x \gt 1)\)</td></tr>
<tr><td>\(\sinh^{-1}x\)</td><td>\(\frac{1}{\sqrt{x^2+1}}\quad(x\in\mathbb{R})\)</td></tr>
<tr><td>\(\tanh^{-1}x\)</td><td>\(\frac{1}{1-x^2}\quad(|x| \lt 1)\)</td></tr>
</table>
<h4>Derivatives of inverse functions — two methods</h4>
<div class="method"><h4>Method 2 (implicit differentiation) — the exam method</h4><ol>
<li>Write \(y=\cosh^{-1}x\) as \(x=\cosh y\) (with \(y\ge0\)).</li>
<li>Differentiate both sides with respect to \(x\): \(1=\sinh y\,\frac{dy}{dx}\), so \(\frac{dy}{dx}=\frac{1}{\sinh y}\).</li>
<li>Express \(\sinh y\) in terms of \(x\) using an identity: \(\sinh^2y=\cosh^2y-1=x^2-1\), so \(\sinh y=\pm\sqrt{x^2-1}\).</li>
<li><strong>Justify the sign:</strong> \(y\ge0\Rightarrow\sinh y\ge0\), so \(\sinh y=+\sqrt{x^2-1}\).</li>
<li>\(\frac{d}{dx}\cosh^{-1}x=\frac{1}{\sqrt{x^2-1}}\), valid for \(x \gt 1\) (at \(x=1\) the tangent is vertical).</li>
</ol></div>
<div class="example"><h4>Method 1 (differentiate the log formula)</h4><div class="working">\(y=\ln\!\left(x+(x^2-1)^{1/2}\right)\). With \(f=x+(x^2-1)^{1/2}\), \(f'=1+\frac{x}{\sqrt{x^2-1}}=\frac{\sqrt{x^2-1}+x}{\sqrt{x^2-1}}\). So \(y'=\frac{f'}{f}=\frac{\sqrt{x^2-1}+x}{\sqrt{x^2-1}\,(x+\sqrt{x^2-1})}=\frac{1}{\sqrt{x^2-1}}\).</div></div>
<div class="example"><h4>Example: \(\sinh^{-1}x\) (May 25 Q8b)</h4><div class="working">\(x=\sinh y\Rightarrow1=\cosh y\,y'\Rightarrow y'=\frac{1}{\cosh y}\). \(\cosh^2y=1+\sinh^2y=1+x^2\) and \(\cosh y \gt 0\), so \(\cosh y=\sqrt{1+x^2}\) and \(y'=\frac{1}{\sqrt{1+x^2}}\).</div></div>
<div class="example"><h4>Example: \(\tanh^{-1}x\) (tutorial Q6)</h4><div class="working">\(x=\tanh y\Rightarrow1=\operatorname{sech}^2y\,y'\Rightarrow y'=\frac{1}{\operatorname{sech}^2y}=\frac{1}{1-\tanh^2y}=\frac{1}{1-x^2}\) (no sign issue here).</div></div>`
    },
    {
      id: "2.6",
      title: "Antiderivatives of hyperbolic functions",
      html: String.raw`<p>Reversing the derivative table:</p>
<div class="thm"><h4>Standard antiderivatives</h4><p>\[\int\cosh x\,dx=\sinh x+C,\qquad \int\sinh x\,dx=\cosh x+C,\]
\[\int a\cosh(kx)\,dx=\frac ak\sinh(kx)+C,\qquad \int a\sinh(kx)\,dx=\frac ak\cosh(kx)+C,\]
\[\int\operatorname{sech}^2x\,dx=\tanh x+C,\quad \int\operatorname{cosech}^2x\,dx=-\coth x+C,\]
\[\int\operatorname{sech}x\tanh x\,dx=-\operatorname{sech}x+C,\quad \int\operatorname{cosech}x\coth x\,dx=-\operatorname{cosech}x+C.\]</p></div>
<div class="example"><h4>Example 2.14: \(\int\tanh x\,dx\)</h4><div class="working">\(\int\frac{\sinh x}{\cosh x}\,dx\) is of the form \(\int\frac{f'}{f}\) with \(f=\cosh x\), so it equals \(\ln|\cosh x|+C=\ln(\cosh x)+C\) (the modulus can be dropped because \(\cosh x \gt 0\)).</div></div>
<div class="thm"><h4>Result</h4><p>\[\int\tanh x\,dx=\ln(\cosh x)+C,\qquad \int\coth x\,dx=\ln|\sinh x|+C.\]</p></div>
<div class="aside"><h4>For completeness (non-examinable in the notes)</h4><p>\(\int\operatorname{sech}x\,dx=\tan^{-1}(\sinh x)+C\) (write \(\frac{\cosh x}{1+\sinh^2x}\), substitute \(u=\sinh x\)), and \(\int\operatorname{cosech}x\,dx=\ln|\coth x-\operatorname{cosech}x|+C\).</p></div>`
    },
    {
      id: "3.1",
      title: "Trigonometry and integration (identities and trigonometric substitution)",
      html: String.raw`<table>
<tr><th>\(f(x)\)</th><th>\(f'(x)\)</th><th>\(\int f\,dx\)</th></tr>
<tr><td>\(a\cos kx\)</td><td>\(-ak\sin kx\)</td><td>\(\frac ak\sin kx+C\)</td></tr>
<tr><td>\(a\sin kx\)</td><td>\(ak\cos kx\)</td><td>\(-\frac ak\cos kx+C\)</td></tr>
<tr><td>\(a\tan kx\)</td><td>\(ak\sec^2kx\)</td><td>\(\frac ak\ln|\sec kx|+C\)</td></tr>
<tr><td>\(a\cot kx\)</td><td>\(-ak\csc^2kx\)</td><td>\(\frac ak\ln|\sin kx|+C\)</td></tr>
<tr><td>\(a\sec kx\)</td><td>\(ak\sec kx\tan kx\)</td><td>\(\frac ak\ln|\sec kx+\tan kx|+C\)</td></tr>
<tr><td>\(a\csc kx\)</td><td>\(-ak\csc kx\cot kx\)</td><td>\(\frac ak\ln|\tan(kx/2)|+C\)</td></tr>
</table>
<h4>Using trigonometric identities</h4>
<p>Pythagorean identities: \(\cos^2x+\sin^2x=1\), \(1+\tan^2x=\sec^2x\), \(\cot^2x+1=\csc^2x\). Double angle: \(\sin2x=2\sin x\cos x\), \(\cos2x=\cos^2x-\sin^2x=1-2\sin^2x=2\cos^2x-1\). Triple angle (from \(\cos(2x+x)\)): \(\cos3x=4\cos^3x-3\cos x\).</p>
<div class="method"><h4>Method: powers of trig functions</h4><ul>
<li>\(\tan^2x=\sec^2x-1\), \(\cot^2x=\csc^2x-1\) (then integrate \(\sec^2\), \(\csc^2\) directly).</li>
<li>\(\sin^2x=\frac12-\frac12\cos2x\), \(\cos^2x=\frac12+\frac12\cos2x\).</li>
<li>\(\cos^3x=\frac14\cos3x+\frac34\cos x\), or write \(\cos^3x=\cos x(1-\sin^2x)\) and substitute \(u=\sin x\).</li>
</ul></div>
<div class="example"><h4>Example 3.2</h4><p>\(\int_0^{\pi/4}\tan^2x\,dx\).</p><div class="working">\(=\int_0^{\pi/4}\sec^2x-1\,dx=[\tan x-x]_0^{\pi/4}=1-\frac\pi4\).</div></div>
<div class="example"><h4>Example 3.3</h4><p>\(\int\sin^2x\,dx\).</p><div class="working">\(=\int\frac12-\frac12\cos2x\,dx=\frac x2-\frac14\sin2x+C\).</div></div>
<div class="example"><h4>Example 3.4</h4><p>\(\int2\cos^3x\,dx\).</p><div class="working">\(=\int\frac12\cos3x+\frac32\cos x\,dx=\frac16\sin3x+\frac32\sin x+C\).</div></div>
<h4>Trigonometric substitution</h4>
<p>When an integrand contains \(\sqrt{a^2-x^2}\), \(\sqrt{x^2-a^2}\) or \(a^2+x^2\) (especially in a denominator) and no ordinary substitution \(u=f(x)\) works, substitute \(x=g(u)\) so a Pythagorean identity removes the root.</p>
<table>
<tr><th>Integrand contains</th><th>Substitute</th><th>\(dx\)</th><th>Simplifies to</th></tr>
<tr><td>\(\sqrt{a^2-x^2}\)</td><td>\(x=a\sin u\)</td><td>\(a\cos u\,du\)</td><td>\(a\cos u\)</td></tr>
<tr><td>\(\sqrt{x^2-a^2}\)</td><td>\(x=a\sec u\)</td><td>\(a\sec u\tan u\,du\)</td><td>\(a\tan u\)</td></tr>
<tr><td>\(a^2+x^2\)</td><td>\(x=a\tan u\)</td><td>\(a\sec^2u\,du\)</td><td>\(a^2\sec^2u\)</td></tr>
</table>
<div class="method"><h4>Method (trigonometric substitution)</h4><ol>
<li>Choose \(x=g(u)\).</li>
<li>\(dx=g'(u)\,du\). For a definite integral, new limits are \(g^{-1}(a)\), \(g^{-1}(b)\).</li>
<li>Replace every \(x\), replace \(dx\), replace the limits; only \(u\) should remain.</li>
<li>Integrate (\(+C\) if indefinite).</li>
<li>Indefinite: return to \(x\), either via \(u=g^{-1}(x)\) or by expressing e.g. \(\sin u\) in terms of \(x\) (draw a right-angled triangle).</li>
</ol></div>
<div class="pitfall"><h4>Don't over-use it</h4><p>\(\int x\sqrt{x^2-16}\,dx\) is just \(u=x^2-16\): answer \(\frac13(x^2-16)^{3/2}+C\). Only reach for a trig/hyperbolic substitution when the simple substitution fails.</p></div>
<div class="example"><h4>Example 3.7</h4><p>\(\int_1^{\sqrt2}\frac{dx}{x^2\sqrt{4-x^2}}\).</p><div class="working">\(x=2\sin u\), \(dx=2\cos u\,du\), \(\sqrt{4-x^2}=2\cos u\); \(x=1\Rightarrow u=\frac\pi6\), \(x=\sqrt2\Rightarrow u=\frac\pi4\).
\[\int_{\pi/6}^{\pi/4}\frac{2\cos u}{4\sin^2u\cdot2\cos u}\,du=\frac14\int_{\pi/6}^{\pi/4}\csc^2u\,du=\frac14[-\cot u]_{\pi/6}^{\pi/4}=\frac{\sqrt3-1}{4}.\]</div></div>
<div class="example"><h4>Example 3.8</h4><p>\(\int\frac{4}{(x^2+9)^{3/2}}\,dx\).</p><div class="working">\(x=3\tan u\), \(dx=3\sec^2u\,du\), \(x^2+9=9\sec^2u\). Integral \(=4\int\frac{3\sec^2u}{27\sec^3u}\,du=\frac49\int\cos u\,du=\frac49\sin u+C\). From \(\tan u=\frac x3\): \(\sin u=\frac{x}{\sqrt{x^2+9}}\). Answer \(\frac{4x}{9\sqrt{x^2+9}}+C\).</div></div>
<div class="thm"><h4>Standard results (by these substitutions)</h4><p>\[\int\frac{a}{\sqrt{b^2-x^2}}\,dx=a\sin^{-1}\frac xb+C,\qquad \int\frac{a}{b^2+x^2}\,dx=\frac ab\tan^{-1}\frac xb+C,\qquad \int\frac{a}{x\sqrt{x^2-b^2}}\,dx=\frac ab\sec^{-1}\frac xb+C.\]</p></div>
<div class="example"><h4>Example 3.10</h4><p>\(\int_0^3\sqrt{27-3x^2}\,dx\).</p><div class="working">\(=\sqrt3\int_0^3\sqrt{9-x^2}\,dx\). \(x=3\sin u\), limits \(0\to\frac\pi2\): \(\sqrt3\int_0^{\pi/2}3\cos u\cdot3\cos u\,du=9\sqrt3\int_0^{\pi/2}\frac{1+\cos2u}{2}\,du=\frac{9\sqrt3}{2}\cdot\frac\pi2=\frac{9\sqrt3\,\pi}{4}\).</div></div>`
    },
    {
      id: "3.2",
      title: "Integration involving hyperbolic functions",
      html: String.raw`<p>Three tactics, in rough order of preference:</p>
<ol>
<li><strong>Spot \(f'/f\) or \(f'(x)g(f(x))\):</strong> the derivative of \(\cosh\) is \(\sinh\) and vice versa, so look for one multiplying a function of the other.</li>
<li><strong>Use a hyperbolic identity</strong> (e.g. \(\sinh^2x=\frac12(\cosh2x-1)\), \(\cosh^2x=\frac12(\cosh2x+1)\), \(\cosh^2x-\sinh^2x=1\)).</li>
<li><strong>Use exponentials</strong>: rewrite in terms of \(e^x\), then often substitute \(u=e^x\) (\(du=e^x\,dx\)).</li>
</ol>
<div class="example"><h4>Example 3.11</h4><p>\(\int\frac{5}{2\cosh x+2}\,dx\).</p><div class="working">\(2\cosh x=e^x+e^{-x}\), so the integrand is \(\frac{5}{e^x+e^{-x}+2}=\frac{5e^x}{e^{2x}+2e^x+1}=\frac{5e^x}{(e^x+1)^2}\). With \(u=e^x\): \(\int\frac{5\,du}{(u+1)^2}=-\frac{5}{u+1}+C=-\frac{5}{e^x+1}+C\).</div></div>
<div class="example"><h4>Example 3.12: \(\int\sinh^2x\,dx\) two ways</h4><div class="working"><strong>Identity:</strong> \(\cosh2x=1+2\sinh^2x\Rightarrow\sinh^2x=\frac12(\cosh2x-1)\), so \(\int\sinh^2x\,dx=\frac14\sinh2x-\frac x2+C\).<br>
<strong>Exponentials:</strong> \(\sinh^2x=\frac14(e^{2x}-2+e^{-2x})\), so the integral is \(\frac14\left(\frac{e^{2x}}{2}-2x-\frac{e^{-2x}}{2}\right)+C=\frac14\sinh2x-\frac x2+C\). Same answer.</div></div>
<div class="example"><h4>Example 3.13</h4><p>\(\int\frac{5\sinh x}{4+3\cosh x}\,dx\).</p><div class="working">The derivative of the denominator is \(3\sinh x\). So \(\int\frac{5\sinh x}{4+3\cosh x}\,dx=\frac53\int\frac{3\sinh x}{4+3\cosh x}\,dx=\frac53\ln|4+3\cosh x|+C\).</div></div>`
    },
    {
      id: "3.3",
      title: "Hyperbolic substitution and completing the square",
      html: String.raw`<div class="thm"><h4>Standard integrals (from the inverse derivatives)</h4><p>\[\int\frac{dx}{\sqrt{x^2-1}}=\cosh^{-1}x+C,\qquad \int\frac{dx}{\sqrt{x^2+1}}=\sinh^{-1}x+C,\qquad \int\frac{dx}{1-x^2}=\tanh^{-1}x+C\ (|x| \lt 1).\]
More generally, \(\int\frac{dx}{\sqrt{x^2+a^2}}=\sinh^{-1}\frac xa+C\) and \(\int\frac{dx}{\sqrt{x^2-a^2}}=\cosh^{-1}\frac xa+C\).</p></div>
<table>
<tr><th>Integrand contains</th><th>Hyperbolic substitution</th><th>\(dx\)</th><th>Uses</th></tr>
<tr><td>\(\sqrt{x^2-a^2}\)</td><td>\(x=a\cosh u\)</td><td>\(a\sinh u\,du\)</td><td>\(\cosh^2u-1=\sinh^2u\)</td></tr>
<tr><td>\(\sqrt{x^2+a^2}\)</td><td>\(x=a\sinh u\)</td><td>\(a\cosh u\,du\)</td><td>\(\sinh^2u+1=\cosh^2u\)</td></tr>
<tr><td>\(a^2-x^2\)</td><td>\(x=a\tanh u\)</td><td>\(a\operatorname{sech}^2u\,du\)</td><td>\(1-\tanh^2u=\operatorname{sech}^2u\)</td></tr>
</table>
<p>Answers can often be written either with inverse hyperbolic functions or with logarithms (via Theorem 2.9); both are correct. E.g. \(\int\frac{dx}{1-x^2}=\tanh^{-1}x+C=\frac12\ln\left|\frac{1+x}{1-x}\right|+C\).</p>
<div class="example"><h4>Example 3.14</h4><p>\(\int\frac{dx}{\sqrt{4x^2-1}}\).</p><div class="working"><strong>Method 1</strong> (\(u=2x\), \(dx=\frac{du}{2}\)): \(\frac12\int\frac{du}{\sqrt{u^2-1}}=\frac12\cosh^{-1}(2x)+C\).<br>
<strong>Method 2</strong> (\(x=\frac12\cosh u\), \(dx=\frac12\sinh u\,du\)): \(\sqrt{4x^2-1}=\sqrt{\cosh^2u-1}=\sinh u\), so the integral is \(\int\frac{\frac12\sinh u}{\sinh u}\,du=\frac u2+C=\frac12\cosh^{-1}(2x)+C\), or \(\frac12\ln\!\left(2x+\sqrt{4x^2-1}\right)+C\).</div></div>
<h4>Completing the square</h4>
<div class="thm"><h4>Result (3.22)</h4><p>For \(a \gt 0\): \[ax^2+bx+c=\left(\sqrt a\,x+\frac{b}{2\sqrt a}\right)^2+\left(c-\frac{b^2}{4a}\right).\]
Check by expanding: \(\left(\sqrt a\,x+\frac{b}{2\sqrt a}\right)^2=ax^2+bx+\frac{b^2}{4a}\).</p></div>
<div class="method"><h4>Method: \(\int\frac{dx}{\sqrt{ax^2+bx+c}}\) (the 5-mark exam integral)</h4><ol>
<li>Complete the square: \(ax^2+bx+c=(kx+m)^2\pm n^2\).</li>
<li>Substitute <em>in one go</em>: \(kx+m=n\sinh u\) (for \(+n^2\)) or \(kx+m=n\cosh u\) (for \(-n^2\)).</li>
<li>Differentiate implicitly: \(k\,dx=n\cosh u\,du\) (or \(n\sinh u\,du\)). <strong>Don't forget the factor \(k\).</strong></li>
<li>The root becomes \(n\cosh u\) (or \(n\sinh u\)) and cancels, leaving \(\frac1k\int du=\frac uk+C\).</li>
<li>Back-substitute: \(u=\sinh^{-1}\frac{kx+m}{n}\) (or \(\cosh^{-1}\)).</li>
</ol>
<p>Result: \(\displaystyle\int\frac{dx}{\sqrt{(kx+m)^2+n^2}}=\frac1k\sinh^{-1}\!\left(\frac{kx+m}{n}\right)+C\).</p></div>
<div class="example"><h4>Example 3.15</h4><p>\(\int\frac{dx}{\sqrt{9x^2+6x+10}}\).</p><div class="working">\(9x^2+6x+10=(3x+1)^2+9\). Let \(3x+1=3\sinh u\), so \(3\,dx=3\cosh u\,du\), i.e. \(dx=\cosh u\,du\), and \(\sqrt{9\sinh^2u+9}=3\cosh u\). The integral is \(\int\frac{\cosh u}{3\cosh u}\,du=\frac u3+C=\frac13\sinh^{-1}\!\left(x+\frac13\right)+C\).</div></div>
<div class="example"><h4>Example 3.16 (a root in the numerator)</h4><p>\(\int_{-3}^{1}\sqrt{x^2+6x+13}\,dx\).</p><div class="working">\(x^2+6x+13=(x+3)^2+4\). Let \(x+3=2\sinh u\), \(dx=2\cosh u\,du\). Limits: \(x=-3\Rightarrow u=0\); \(x=1\Rightarrow\sinh u=2\Rightarrow u=\ln(2+\sqrt5)\). Then
\[\int_0^{\ln(2+\sqrt5)}2\cosh u\cdot2\cosh u\,du=\int_0^{\ln(2+\sqrt5)}e^{2u}+2+e^{-2u}\,du=\left[\tfrac12e^{2u}+2u-\tfrac12e^{-2u}\right]_0^{\ln(2+\sqrt5)}.\]
With \(e^{2u}=(2+\sqrt5)^2=9+4\sqrt5\) and \(e^{-2u}=9-4\sqrt5\): \(\frac12(8\sqrt5)+2\ln(2+\sqrt5)=4\sqrt5+2\ln(2+\sqrt5)\approx11.83\).</div></div>
<div class="pitfall"><h4>Common mistakes</h4><ul><li>Completing the square wrongly when \(a\ne1\) — always expand back to check.</li><li>Writing \(dx=\cosh u\,du\) when the substitution was \(kx+m=n\sinh u\) with \(k\ne n\): the correct \(dx\) is \(\frac nk\cosh u\,du\).</li><li>Forgetting to change the limits in a definite integral.</li></ul></div>`
    },
    {
      id: "3.4",
      title: "Integration by parts and reduction formulae",
      html: String.raw`<div class="thm"><h4>Integration by parts (3.39)</h4><p>\[\int uv'\,dx=uv-\int vu'\,dx.\]
For definite integrals, find the whole antiderivative first and substitute the limits at the end.</p></div>
<div class="method"><h4>Choosing \(u\) and \(v'\)</h4><ul>
<li>\(x^n g(x)\) with \(g\) easy to integrate (\(e^{kx}\), \(\sin kx\), \(\cos kx\), \(\sinh kx\), \(\cosh kx\)): take \(u=x^n\).</li>
<li>\(x^n\ln(kx)\): take \(u=\ln(kx)\), \(v'=x^n\).</li>
<li>Something you can differentiate but not integrate (\(\ln x\), \(\sin^{-1}x\), \(\tan^{-1}x\)): take \(u=f(x)\), \(v'=1\).</li>
<li>If \(\int vu'\,dx\) looks harder than the original, stop and swap.</li>
</ul></div>
<div class="example"><h4>Example 3.17</h4><p>\(\int_0^1xe^x\,dx\).</p><div class="working">\(u=x\), \(v'=e^x\): \(u'=1\), \(v=e^x\). \(\int xe^x\,dx=xe^x-\int e^x\,dx=xe^x-e^x\). So \([xe^x-e^x]_0^1=(e-e)-(0-1)=1\).</div></div>
<div class="example"><h4>Example 3.19 and 3.20 (\(v'=1\) trick)</h4><div class="working">\(\int\ln(kx)\,dx=x\ln(kx)-\int x\cdot\frac1x\,dx=x\ln(kx)-x+C\).<br>
\(\int\sin^{-1}x\,dx=x\sin^{-1}x-\int\frac{x}{\sqrt{1-x^2}}\,dx=x\sin^{-1}x+\sqrt{1-x^2}+C\).</div></div>
<h4>Repeated integration by parts</h4>
<p>Use fresh letters (\(a,b'\)) for the second application and be very careful with signs and brackets.</p>
<div class="example"><h4>Example 3.21</h4><p>\(\int x^2e^x\,dx\).</p><div class="working">\(=x^2e^x-\int2xe^x\,dx=x^2e^x-(2xe^x-2e^x)+C=e^x(x^2-2x+2)+C\).</div></div>
<div class="example"><h4>Example 3.22</h4><p>\(\int_0^{\pi/4}4x^2\cos2x\,dx\).</p><div class="working">\(u=x^2\), \(v'=4\cos2x\), \(v=2\sin2x\): \(2x^2\sin2x-\int4x\sin2x\,dx\). Then \(\int4x\sin2x\,dx=-2x\cos2x+\int2\cos2x\,dx=-2x\cos2x+\sin2x\). So the antiderivative is \(2x^2\sin2x+2x\cos2x-\sin2x\), and at the limits: \(\frac{\pi^2}{8}-1\).</div></div>
<div class="example"><h4>Example 3.23 (the integral comes back)</h4><p>\(\int e^x\cos x\,dx\).</p><div class="working">\(I=e^x\sin x-\int e^x\sin x\,dx\) and \(\int e^x\sin x\,dx=-e^x\cos x+\int e^x\cos x\,dx=-e^x\cos x+I\). So \(I=e^x\sin x+e^x\cos x-I\), giving \(I=\frac{e^x}{2}(\sin x+\cos x)+C\).</div></div>
<h4>Reduction formulae</h4>
<p>For integrals involving a general power \(n\), integration by parts (sometimes followed by an identity) expresses \(I_n=\int f^n\,dx\) in terms of \(I_{n-1}\) or \(I_{n-2}\). Here — and only here — it is fine to leave an integral sign on the right.</p>
<div class="example"><h4>Example 3.24</h4><p>Find a reduction formula for \(I_n=\int\cos^nx\,dx\) and use it for \(n=5\).</p><div class="working">Take \(u=\cos^{n-1}x\), \(v'=\cos x\): \(u'=-(n-1)\cos^{n-2}x\sin x\), \(v=\sin x\).
\[I_n=\cos^{n-1}x\sin x+(n-1)\int\cos^{n-2}x\sin^2x\,dx=\cos^{n-1}x\sin x+(n-1)(I_{n-2}-I_n).\]
Collect the \(I_n\) terms: \(nI_n=\cos^{n-1}x\sin x+(n-1)I_{n-2}\), so
\[I_n=\frac1n\cos^{n-1}x\sin x+\frac{n-1}{n}I_{n-2}.\]
Then \(I_5=\frac15\cos^4x\sin x+\frac45I_3\), \(I_3=\frac13\cos^2x\sin x+\frac23\sin x\), so \(I_5=\frac15\cos^4x\sin x+\frac4{15}\cos^2x\sin x+\frac8{15}\sin x+C\).</div></div>
<div class="method"><h4>Reduction formula recipe</h4><ol><li>Split off one factor you can integrate (\(\cos x\), \(\sinh x\), \(e^x\)…) as \(v'\); the rest is \(u\).</li><li>Integrate by parts.</li><li>Use a Pythagorean identity to rewrite the new integrand in powers of the original function.</li><li>Move the \(I_n\) terms to the left and solve for \(I_n\).</li><li>Apply repeatedly down to \(I_0\) or \(I_1\), then add \(+C\).</li></ol>
<p>For \(\tanh^n\) (Dec 25 Q3c), no parts are needed: \(\tanh^n x=\tanh^{n-2}x(1-\operatorname{sech}^2x)\), and \(\int\tanh^{n-2}x\operatorname{sech}^2x\,dx=\frac{\tanh^{n-1}x}{n-1}\) by the substitution \(u=\tanh x\).</p></div>`
    }
  ],
  formulas: [
    { name: "Definition of \\(\\cosh\\)", tex: String.raw`\cosh x=\frac{e^x+e^{-x}}{2}` },
    { name: "Definition of \\(\\sinh\\)", tex: String.raw`\sinh x=\frac{e^x-e^{-x}}{2}` },
    { name: "Definition of \\(\\tanh\\)", tex: String.raw`\tanh x=\frac{\sinh x}{\cosh x}=\frac{e^x-e^{-x}}{e^x+e^{-x}}` },
    { name: "Reciprocal functions", tex: String.raw`\operatorname{sech}x=\frac1{\cosh x},\quad\operatorname{cosech}x=\frac1{\sinh x},\quad\coth x=\frac1{\tanh x}` },
    { name: "Fundamental identity", tex: String.raw`\cosh^2x-\sinh^2x=1` },
    { name: "\\(\\tanh\\) / \\(\\operatorname{sech}\\) identity", tex: String.raw`1-\tanh^2x=\operatorname{sech}^2x` },
    { name: "\\(\\coth\\) / \\(\\operatorname{cosech}\\) identity", tex: String.raw`\coth^2x-1=\operatorname{cosech}^2x` },
    { name: "Double angle (\\(\\sinh\\))", tex: String.raw`\sinh2x=2\sinh x\cosh x` },
    { name: "Double angle (\\(\\cosh\\))", tex: String.raw`\cosh2x=\cosh^2x+\sinh^2x=1+2\sinh^2x=2\cosh^2x-1` },
    { name: "Addition formulas", tex: String.raw`\sinh(x\pm y)=\sinh x\cosh y\pm\cosh x\sinh y,\quad \cosh(x\pm y)=\cosh x\cosh y\pm\sinh x\sinh y` },
    { name: "Inverse \\(\\cosh\\)", tex: String.raw`\cosh^{-1}x=\ln\left(x+\sqrt{x^2-1}\right),\ x\ge1` },
    { name: "Inverse \\(\\sinh\\)", tex: String.raw`\sinh^{-1}x=\ln\left(x+\sqrt{x^2+1}\right)` },
    { name: "Inverse \\(\\tanh\\)", tex: String.raw`\tanh^{-1}x=\frac12\ln\left(\frac{1+x}{1-x}\right),\ |x|<1` },
    { name: "Derivatives of \\(\\cosh, \\sinh, \\tanh\\)", tex: String.raw`(\cosh x)'=\sinh x,\quad(\sinh x)'=\cosh x,\quad(\tanh x)'=\operatorname{sech}^2x` },
    { name: "Derivatives of \\(\\operatorname{sech}, \\operatorname{cosech}, \\coth\\)", tex: String.raw`(\operatorname{sech}x)'=-\operatorname{sech}x\tanh x,\quad(\operatorname{cosech}x)'=-\operatorname{cosech}x\coth x,\quad(\coth x)'=-\operatorname{cosech}^2x` },
    { name: "Derivatives of inverses", tex: String.raw`\frac{d}{dx}\cosh^{-1}x=\frac1{\sqrt{x^2-1}},\quad\frac{d}{dx}\sinh^{-1}x=\frac1{\sqrt{x^2+1}},\quad\frac{d}{dx}\tanh^{-1}x=\frac1{1-x^2}` },
    { name: "Integrals of \\(\\tanh\\) and \\(\\coth\\)", tex: String.raw`\int\tanh x\,dx=\ln(\cosh x)+C,\quad\int\coth x\,dx=\ln|\sinh x|+C` },
    { name: "f'/f rule", tex: String.raw`\int\frac{f'(x)}{f(x)}\,dx=\ln|f(x)|+C` },
    { name: "Inverse-hyperbolic standard integrals", tex: String.raw`\int\frac{dx}{\sqrt{x^2+a^2}}=\sinh^{-1}\frac xa+C,\quad\int\frac{dx}{\sqrt{x^2-a^2}}=\cosh^{-1}\frac xa+C` },
    { name: "Inverse-trig standard integrals", tex: String.raw`\int\frac{a\,dx}{\sqrt{b^2-x^2}}=a\sin^{-1}\frac xb+C,\quad\int\frac{a\,dx}{b^2+x^2}=\frac ab\tan^{-1}\frac xb+C` },
    { name: "Completing the square", tex: String.raw`ax^2+bx+c=\left(\sqrt a\,x+\frac{b}{2\sqrt a}\right)^2+\left(c-\frac{b^2}{4a}\right)` },
    { name: "Squares of \\(\\sin\\) and \\(\\cos\\)", tex: String.raw`\sin^2x=\tfrac12(1-\cos2x),\quad\cos^2x=\tfrac12(1+\cos2x)` },
    { name: "Squares of \\(\\sinh\\) and \\(\\cosh\\)", tex: String.raw`\sinh^2x=\tfrac12(\cosh2x-1),\quad\cosh^2x=\tfrac12(\cosh2x+1)` },
    { name: "Triple angle", tex: String.raw`\cos3x=4\cos^3x-3\cos x` },
    { name: "Integration by parts", tex: String.raw`\int uv'\,dx=uv-\int vu'\,dx` },
    { name: "Reduction formula for \\(\\cos^n\\)", tex: String.raw`\int\cos^nx\,dx=\frac1n\cos^{n-1}x\sin x+\frac{n-1}{n}\int\cos^{n-2}x\,dx` }
  ],
  flashcards: [
    { front: String.raw`Define \(\cosh x\) and \(\sinh x\).`, back: String.raw`\(\cosh x=\frac{e^x+e^{-x}}{2}\), \(\sinh x=\frac{e^x-e^{-x}}{2}\).` },
    { front: String.raw`Parity of \(\cosh\), \(\sinh\), \(\tanh\)?`, back: String.raw`\(\cosh\) is even; \(\sinh\) and \(\tanh\) are odd.` },
    { front: String.raw`Range of \(\cosh x\), \(\sinh x\), \(\tanh x\) on \(\mathbb{R}\)?`, back: String.raw`\([1,\infty)\), \(\mathbb{R}\), \((-1,1)\).` },
    { front: String.raw`The fundamental hyperbolic identity?`, back: String.raw`\(\cosh^2x-\sinh^2x=1\).` },
    { front: String.raw`State Osborn's rule.`, back: String.raw`Replace \(\cos\to\cosh\), \(\sin\to\sinh\), and change the sign of every term containing a product of two sines (including hidden ones like \(\tan^2\)).` },
    { front: String.raw`Hyperbolic version of \(1+\tan^2x=\sec^2x\)?`, back: String.raw`\(1-\tanh^2x=\operatorname{sech}^2x\).` },
    { front: String.raw`\(\cosh 2x\) in three forms?`, back: String.raw`\(\cosh^2x+\sinh^2x=1+2\sinh^2x=2\cosh^2x-1\).` },
    { front: String.raw`When solving a hyperbolic equation via exponentials, which roots do you reject?`, back: String.raw`Any with \(e^x\le0\) (and any value of \(\cosh x \lt 1\)).` },
    { front: String.raw`Domain and range of \(\cosh^{-1}x\)?`, back: String.raw`Domain \([1,\infty)\), range \([0,\infty)\). Graph starts at \((1,0)\) with a vertical tangent.` },
    { front: String.raw`Domain and range of \(\tanh^{-1}x\)?`, back: String.raw`Domain \((-1,1)\), range \(\mathbb{R}\); vertical asymptotes \(x=\pm1\).` },
    { front: String.raw`Log formula for \(\sinh^{-1}x\)?`, back: String.raw`\(\ln\!\left(x+\sqrt{x^2+1}\right)\).` },
    { front: String.raw`Log formula for \(\cosh^{-1}x\)?`, back: String.raw`\(\ln\!\left(x+\sqrt{x^2-1}\right)\), \(x\ge1\).` },
    { front: String.raw`Log formula for \(\tanh^{-1}x\)?`, back: String.raw`\(\frac12\ln\frac{1+x}{1-x}\), \(|x| \lt 1\).` },
    { front: String.raw`How do you derive a log formula for an inverse hyperbolic function?`, back: String.raw`Set \(x=f(y)\), write it with exponentials, multiply by \(e^y\) to get a quadratic in \(e^y\), solve, choose the root using \(e^y \gt 0\) / the range of \(y\), take \(\ln\).` },
    { front: String.raw`\(\frac{d}{dx}\tanh x\) and \(\frac{d}{dx}\operatorname{sech}x\)?`, back: String.raw`\(\operatorname{sech}^2x\) and \(-\operatorname{sech}x\tanh x\).` },
    { front: String.raw`\(\frac{d}{dx}\coth x\) and \(\frac{d}{dx}\operatorname{cosech}x\)?`, back: String.raw`\(-\operatorname{cosech}^2x\) and \(-\operatorname{cosech}x\coth x\).` },
    { front: String.raw`\(\frac{d}{dx}\cosh^{-1}x\), and why the positive root?`, back: String.raw`\(\frac{1}{\sqrt{x^2-1}}\). From \(x=\cosh y\), \(y'=1/\sinh y\); \(y\ge0\) so \(\sinh y=+\sqrt{x^2-1}\).` },
    { front: String.raw`\(\frac{d}{dx}\sinh^{-1}x\) and \(\frac{d}{dx}\tanh^{-1}x\)?`, back: String.raw`\(\frac{1}{\sqrt{x^2+1}}\) and \(\frac1{1-x^2}\).` },
    { front: String.raw`\(\frac{d}{dx}\operatorname{sech}^{-1}x\)?`, back: String.raw`\(-\frac{1}{x\sqrt{1-x^2}}\), \(0 \lt x \lt 1\).` },
    { front: String.raw`\(\int\tanh x\,dx\) and \(\int\coth x\,dx\)?`, back: String.raw`\(\ln(\cosh x)+C\) and \(\ln|\sinh x|+C\).` },
    { front: String.raw`Substitution for \(\sqrt{x^2+a^2}\)? for \(\sqrt{x^2-a^2}\)? for \(\sqrt{a^2-x^2}\)?`, back: String.raw`\(x=a\sinh u\); \(x=a\cosh u\) (or \(a\sec u\)); \(x=a\sin u\).` },
    { front: String.raw`\(\int\frac{dx}{\sqrt{(kx+m)^2+n^2}}\)?`, back: String.raw`\(\frac1k\sinh^{-1}\!\left(\frac{kx+m}{n}\right)+C\) (substitute \(kx+m=n\sinh u\)).` },
    { front: String.raw`Complete the square: \(4x^2+4x+5\).`, back: String.raw`\((2x+1)^2+4\).` },
    { front: String.raw`\(\int\sinh^2x\,dx\)?`, back: String.raw`\(\frac14\sinh2x-\frac x2+C\).` },
    { front: String.raw`Integration by parts formula, and the choice for \(x^n\ln x\)?`, back: String.raw`\(\int uv'=uv-\int vu'\). For \(x^n\ln x\) take \(u=\ln x\), \(v'=x^n\).` },
    { front: String.raw`Reduction formula for \(\int\tanh^nx\,dx\)?`, back: String.raw`\(I_n=-\frac{1}{n-1}\tanh^{n-1}x+I_{n-2}\).` },
    { front: String.raw`Reduction formula for \(\int\cos^nx\,dx\)?`, back: String.raw`\(I_n=\frac1n\cos^{n-1}x\sin x+\frac{n-1}{n}I_{n-2}\).` }
  ],
  questions: [
    // ---------------- Tutorial Q1 ----------------
    {
      id: "hyp-t1a", kind: "tutorial", source: "Tutorial Q1(a)", paper: null, qnum: null, part: null, marks: null,
      section: "1.1", difficulty: 1,
      stem: String.raw`Simplify the following expressions:`,
      prompt: String.raw`\(e^{2\ln x}\)`,
      hints: [String.raw`Use \(k\ln x=\ln(x^k)\).`, String.raw`Then \(e^{\ln(\cdot)}\) cancels.`],
      solution: String.raw`<p>\(2\ln x=\ln(x^2)\), so \(e^{2\ln x}=e^{\ln(x^2)}=x^2\) (for \(x \gt 0\), where \(\ln x\) is defined).</p>`,
      answer: String.raw`\(x^2\)`
    },
    {
      id: "hyp-t1b", kind: "tutorial", source: "Tutorial Q1(b)", paper: null, qnum: null, part: null, marks: null,
      section: "1.1", difficulty: 1,
      stem: String.raw`Simplify the following expressions:`,
      prompt: String.raw`\(e^{-2\ln x}\)`,
      hints: [String.raw`\(-2\ln x=\ln(x^{-2})\).`],
      solution: String.raw`<p>\(e^{-2\ln x}=e^{\ln(x^{-2})}=x^{-2}=\frac1{x^2}\).</p>`,
      answer: String.raw`\(\dfrac{1}{x^2}\)`
    },
    {
      id: "hyp-t1c", kind: "tutorial", source: "Tutorial Q1(c)", paper: null, qnum: null, part: null, marks: null,
      section: "1.1", difficulty: 1,
      stem: String.raw`Simplify the following expressions:`,
      prompt: String.raw`\(e^{2+\ln(x)}\)`,
      hints: [String.raw`\(e^{a+b}=e^ae^b\).`],
      solution: String.raw`<p>\(e^{2+\ln x}=e^2\cdot e^{\ln x}=e^2x\).</p>`,
      answer: String.raw`\(e^2x\)`
    },
    {
      id: "hyp-t1d", kind: "tutorial", source: "Tutorial Q1(d)", paper: null, qnum: null, part: null, marks: null,
      section: "1.1", difficulty: 1,
      stem: String.raw`Simplify the following expressions:`,
      prompt: String.raw`\(\ln(2^{1/2})+\ln(2^{-1/2})\)`,
      hints: [String.raw`\(\ln a+\ln b=\ln(ab)\).`],
      solution: String.raw`<p>\(\ln(2^{1/2})+\ln(2^{-1/2})=\ln(2^{1/2}\cdot2^{-1/2})=\ln(2^0)=\ln1=0\). (Equivalently \(\frac12\ln2-\frac12\ln2=0\).)</p>`,
      answer: String.raw`\(0\)`
    },
    // ---------------- Tutorial Q2 ----------------
    {
      id: "hyp-t2", kind: "tutorial", source: "Tutorial Q2", paper: null, qnum: null, part: null, marks: null,
      section: "2.3", difficulty: 1,
      stem: "",
      prompt: String.raw`Simplify \(\cosh(\ln(x))\) and therefore determine all possible solutions to the equation \(\cosh(\ln(x))=2\).`,
      hints: [String.raw`Use \(\cosh t=\frac{e^t+e^{-t}}{2}\) with \(t=\ln x\); \(e^{-\ln x}=1/x\).`, String.raw`You get a quadratic in \(x\); check both roots are positive.`],
      solution: String.raw`<p>For \(x \gt 0\): \(\cosh(\ln x)=\frac{e^{\ln x}+e^{-\ln x}}{2}=\frac{x+\frac1x}{2}=\frac{x^2+1}{2x}\).</p>
<p>Setting this equal to 2: \(x^2+1=4x\), i.e. \(x^2-4x+1=0\), so \(x=\frac{4\pm\sqrt{16-4}}{2}=2\pm\sqrt3\).</p>
<p>Both \(2+\sqrt3\approx3.732\) and \(2-\sqrt3\approx0.268\) are positive, so both are valid (they are reciprocals, consistent with \(\cosh\) being even: \(\ln(2-\sqrt3)=-\ln(2+\sqrt3)\)).</p>`,
      answer: String.raw`\(\cosh(\ln x)=\frac{x^2+1}{2x}\); \(x=2\pm\sqrt3\)`
    },
    // ---------------- Tutorial Q3 ----------------
    {
      id: "hyp-t3a", kind: "tutorial", source: "Tutorial Q3(a)", paper: null, qnum: null, part: null, marks: null,
      section: "2.3", difficulty: 1,
      stem: String.raw`Find all possible values of:`,
      prompt: String.raw`\(\sinh(x)\) and \(\tanh(x)\) if \(\cosh(x)=5/4\).`,
      hints: [String.raw`\(\sinh^2x=\cosh^2x-1\).`, String.raw`\(\cosh\) is even, so \(x\) could be positive or negative: both signs of \(\sinh\) occur.`],
      solution: String.raw`<p>\(\sinh^2x=\cosh^2x-1=\frac{25}{16}-1=\frac9{16}\), so \(\sinh x=\pm\frac34\). Both are possible, since \(\cosh x=\frac54\) has two solutions \(x=\pm\ln2\) (one positive, one negative).</p>
<p>\(\tanh x=\frac{\sinh x}{\cosh x}=\frac{\pm3/4}{5/4}=\pm\frac35\), with the same sign as \(\sinh x\).</p>`,
      answer: String.raw`\(\sinh x=\pm\frac34\), \(\tanh x=\pm\frac35\) (same sign)`
    },
    {
      id: "hyp-t3b", kind: "tutorial", source: "Tutorial Q3(b)", paper: null, qnum: null, part: null, marks: null,
      section: "2.3", difficulty: 1,
      stem: String.raw`Find all possible values of:`,
      prompt: String.raw`\(\sinh(x)\) and \(\cosh(x)\) if \(\tanh(x)=4/5\).`,
      hints: [String.raw`Use \(1-\tanh^2x=\operatorname{sech}^2x\).`, String.raw`\(\cosh x \gt 0\) always.`],
      solution: String.raw`<p>\(\operatorname{sech}^2x=1-\tanh^2x=1-\frac{16}{25}=\frac9{25}\), so \(\cosh^2x=\frac{25}9\). Since \(\cosh x \gt 0\), \(\cosh x=\frac53\) (only one value).</p>
<p>\(\sinh x=\tanh x\cosh x=\frac45\cdot\frac53=\frac43\). (Check: \(\frac{25}9-\frac{16}9=1\).) Since \(\tanh\) is one-to-one there is only one \(x\) (\(x=\ln3\)), so these are the only values.</p>`,
      answer: String.raw`\(\cosh x=\frac53\), \(\sinh x=\frac43\)`
    },
    // ---------------- Tutorial Q4 ----------------
    {
      id: "hyp-t4a", kind: "tutorial", source: "Tutorial Q4(a)", paper: null, qnum: null, part: null, marks: null,
      section: "2.2", difficulty: 1,
      stem: String.raw`Starting on the right hand sides, show that the following identities are true:`,
      prompt: String.raw`\(\sinh(x+y)=\sinh(x)\cosh(y)+\cosh(x)\sinh(y)\)`,
      hints: [String.raw`Substitute the exponential definitions into the right-hand side and expand both products.`, String.raw`The cross terms \(e^{x-y}\), \(e^{-x+y}\) cancel.`],
      solution: String.raw`<p>RHS \(=\frac{(e^x-e^{-x})(e^y+e^{-y})}{4}+\frac{(e^x+e^{-x})(e^y-e^{-y})}{4}\).</p>
<p>Expanding: first product \(=e^{x+y}+e^{x-y}-e^{-x+y}-e^{-x-y}\); second \(=e^{x+y}-e^{x-y}+e^{-x+y}-e^{-x-y}\).</p>
<p>Sum \(=2e^{x+y}-2e^{-(x+y)}\), so RHS \(=\frac{e^{x+y}-e^{-(x+y)}}{2}=\sinh(x+y)\) = LHS. \(\blacksquare\)</p>`,
      answer: String.raw`Proved from exponential definitions.`
    },
    {
      id: "hyp-t4b", kind: "tutorial", source: "Tutorial Q4(b)", paper: null, qnum: null, part: null, marks: null,
      section: "2.2", difficulty: 1,
      stem: String.raw`Starting on the right hand sides, show that the following identities are true:`,
      prompt: String.raw`\(\cosh(2x)=\cosh^2(x)+\sinh^2(x)\)`,
      hints: [String.raw`Square each definition: \((e^x\pm e^{-x})^2=e^{2x}\pm2+e^{-2x}\).`],
      solution: String.raw`<p>\(\cosh^2x=\frac{e^{2x}+2+e^{-2x}}{4}\) and \(\sinh^2x=\frac{e^{2x}-2+e^{-2x}}{4}\).</p>
<p>RHS \(=\frac{2e^{2x}+2e^{-2x}}{4}=\frac{e^{2x}+e^{-2x}}{2}=\cosh2x\) = LHS. \(\blacksquare\)</p>`,
      answer: String.raw`Proved from exponential definitions.`
    },
    // ---------------- Tutorial Q5 ----------------
    {
      id: "hyp-t5", kind: "tutorial", source: "Tutorial Q5", paper: null, qnum: null, part: null, marks: null,
      section: "2.4", difficulty: 2,
      stem: "",
      prompt: String.raw`You have seen in lecture notes that \(\sinh^{-1}(x)\) is the inverse hyperbolic sine function. Using the definition of \(\sinh(y)\) in terms of exponentials, show that
\[\sinh^{-1}(x)=\ln\left(x+\sqrt{x^2+1}\right)\qquad(1)\]
Differentiate equation (1) to show that
\[\frac{d}{dx}\left(\sinh^{-1}(x)\right)=\frac{1}{\sqrt{x^2+1}}.\]
Hence find \(\displaystyle\int\frac{du}{\sqrt{u^2+1}}\).`,
      hints: [String.raw`Let \(y=\sinh^{-1}x\), so \(2x=e^y-e^{-y}\). Multiply by \(e^y\) to get a quadratic in \(e^y\).`, String.raw`Reject the root \(x-\sqrt{x^2+1}\) because it is negative. For the derivative use \(\frac{d}{dx}\ln f=f'/f\).`],
      solution: String.raw`<p><strong>Log formula.</strong> Let \(y=\sinh^{-1}x\), so \(x=\sinh y=\frac{e^y-e^{-y}}2\). Multiply by \(2e^y\): \(2xe^y=e^{2y}-1\), i.e. \((e^y)^2-2x(e^y)-1=0\). By the quadratic formula,
\[e^y=\frac{2x\pm\sqrt{4x^2+4}}{2}=x\pm\sqrt{x^2+1}.\]
Since \(\sqrt{x^2+1} \gt \sqrt{x^2}=|x|\ge x\), the root \(x-\sqrt{x^2+1}\) is negative, impossible as \(e^y \gt 0\). Hence \(e^y=x+\sqrt{x^2+1}\) and \(\sinh^{-1}x=\ln\!\left(x+\sqrt{x^2+1}\right)\).</p>
<p><strong>Derivative.</strong> Let \(f(x)=x+(x^2+1)^{1/2}\); then \(f'(x)=1+\frac{x}{\sqrt{x^2+1}}=\frac{\sqrt{x^2+1}+x}{\sqrt{x^2+1}}\). So
\[\frac{d}{dx}\sinh^{-1}x=\frac{f'(x)}{f(x)}=\frac{\sqrt{x^2+1}+x}{\sqrt{x^2+1}\,\left(x+\sqrt{x^2+1}\right)}=\frac1{\sqrt{x^2+1}}.\]</p>
<p><strong>Integral.</strong> By the Fundamental Theorem of Calculus,
\[\int\frac{du}{\sqrt{u^2+1}}=\sinh^{-1}u+C=\ln\!\left(u+\sqrt{u^2+1}\right)+C.\]</p>`,
      answer: String.raw`\(\int\frac{du}{\sqrt{u^2+1}}=\sinh^{-1}u+C=\ln\left(u+\sqrt{u^2+1}\right)+C\)`
    },
    // ---------------- Tutorial Q6 ----------------
    {
      id: "hyp-t6", kind: "tutorial", source: "Tutorial Q6", paper: null, qnum: null, part: null, marks: null,
      section: "2.5", difficulty: 1,
      stem: "",
      prompt: String.raw`Show that \[\frac{d}{dx}\left(\tanh^{-1}(x)\right)=\frac1{1-x^2}\] for \(|x| \lt 1\).`,
      hints: [String.raw`Write \(x=\tanh y\) and differentiate implicitly.`, String.raw`\(\operatorname{sech}^2y=1-\tanh^2y\).`],
      solution: String.raw`<p>Let \(y=\tanh^{-1}x\) with \(|x| \lt 1\), so \(x=\tanh y\). Differentiating with respect to \(x\): \(1=\operatorname{sech}^2y\,\frac{dy}{dx}\), so
\[\frac{dy}{dx}=\frac1{\operatorname{sech}^2y}=\frac1{1-\tanh^2y}=\frac1{1-x^2}.\]
(Alternatively differentiate \(\frac12\ln(1+x)-\frac12\ln(1-x)\) to get \(\frac12\left(\frac1{1+x}+\frac1{1-x}\right)=\frac1{1-x^2}\).)</p>`,
      answer: String.raw`\(\frac{1}{1-x^2}\)`
    },
    // ---------------- Tutorial Q7 ----------------
    {
      id: "hyp-t7a", kind: "tutorial", source: "Tutorial Q7(a)", paper: null, qnum: null, part: null, marks: null,
      section: "3.1", difficulty: 1,
      stem: String.raw`Evaluate the following integrals using trigonometric identities.`,
      prompt: String.raw`\(\displaystyle\int-\cot^2(x)\,dx\)`,
      hints: [String.raw`\(\cot^2x=\csc^2x-1\).`, String.raw`\(\int\csc^2x\,dx=-\cot x\).`],
      solution: String.raw`<p>\(-\cot^2x=-(\csc^2x-1)=1-\csc^2x\). Since \(\frac{d}{dx}\cot x=-\csc^2x\),
\[\int1-\csc^2x\,dx=x+\cot x+C.\]</p>`,
      answer: String.raw`\(x+\cot x+C\)`
    },
    {
      id: "hyp-t7b", kind: "tutorial", source: "Tutorial Q7(b)", paper: null, qnum: null, part: null, marks: null,
      section: "3.1", difficulty: 1,
      stem: String.raw`Evaluate the following integrals using trigonometric identities.`,
      prompt: String.raw`\(\displaystyle\int_0^{\pi/4}4\sin^2(x)+9\cos(2x)\,dx\)`,
      hints: [String.raw`\(\sin^2x=\frac12(1-\cos2x)\).`],
      solution: String.raw`<p>\(4\sin^2x=2-2\cos2x\), so the integrand is \(2+7\cos2x\).
\[\int_0^{\pi/4}2+7\cos2x\,dx=\left[2x+\tfrac72\sin2x\right]_0^{\pi/4}=\frac\pi2+\frac72\sin\frac\pi2-0=\frac\pi2+\frac72.\]</p>`,
      answer: String.raw`\(\frac{\pi}{2}+\frac72=\frac{\pi+7}{2}\approx5.071\)`
    },
    {
      id: "hyp-t7c", kind: "tutorial", source: "Tutorial Q7(c)", paper: null, qnum: null, part: null, marks: null,
      section: "3.1", difficulty: 1,
      stem: String.raw`Evaluate the following integrals using trigonometric identities.`,
      prompt: String.raw`\(\displaystyle\int7\sec^2(x)-6\tan^2(x)\,dx\)`,
      hints: [String.raw`\(\tan^2x=\sec^2x-1\).`],
      solution: String.raw`<p>\(7\sec^2x-6(\sec^2x-1)=\sec^2x+6\), so
\[\int\sec^2x+6\,dx=\tan x+6x+C.\]</p>`,
      answer: String.raw`\(\tan x+6x+C\)`
    },
    {
      id: "hyp-t7d", kind: "tutorial", source: "Tutorial Q7(d)", paper: null, qnum: null, part: null, marks: null,
      section: "3.1", difficulty: 2,
      stem: String.raw`Evaluate the following integrals using trigonometric identities.`,
      prompt: String.raw`\(\displaystyle\int_0^{\pi/6}\cos(3x)-\cos^3(3x)\,dx\)`,
      hints: [String.raw`Factor: \(\cos3x(1-\cos^23x)=\cos3x\sin^23x\).`, String.raw`Substitute \(u=\sin3x\), \(du=3\cos3x\,dx\).`],
      solution: String.raw`<p>\(\cos3x-\cos^33x=\cos3x(1-\cos^23x)=\sin^2(3x)\cos(3x)\). Let \(u=\sin3x\), \(du=3\cos3x\,dx\); \(x=0\Rightarrow u=0\), \(x=\frac\pi6\Rightarrow u=\sin\frac\pi2=1\).
\[\int_0^1\frac{u^2}{3}\,du=\left[\frac{u^3}{9}\right]_0^1=\frac19.\]
(Alternatively use \(\cos^3\theta=\frac14\cos3\theta+\frac34\cos\theta\) with \(\theta=3x\): integrand \(=\frac14\cos3x-\frac14\cos9x\), giving \(\left[\frac1{12}\sin3x-\frac1{36}\sin9x\right]_0^{\pi/6}=\frac1{12}+\frac1{36}=\frac19\).)</p>`,
      answer: String.raw`\(\frac19\)`
    },
    // ---------------- Tutorial Q8 ----------------
    {
      id: "hyp-t8", kind: "tutorial", source: "Tutorial Q8", paper: null, qnum: null, part: null, marks: null,
      section: "3.1", difficulty: 1,
      stem: "",
      prompt: String.raw`Using an appropriate trigonometric substitution, prove that \[\int\frac{a}{x^2+b^2}\,dx=\frac ab\tan^{-1}\left(\frac xb\right)+C\]`,
      hints: [String.raw`Let \(x=b\tan u\).`, String.raw`\(b^2\tan^2u+b^2=b^2\sec^2u\).`],
      solution: String.raw`<p>Let \(x=b\tan u\), so \(dx=b\sec^2u\,du\) and \(x^2+b^2=b^2(\tan^2u+1)=b^2\sec^2u\). Then
\[\int\frac{a}{x^2+b^2}\,dx=\int\frac{a\,b\sec^2u}{b^2\sec^2u}\,du=\frac ab\int du=\frac ab\,u+C.\]
Since \(u=\tan^{-1}(x/b)\), the integral is \(\frac ab\tan^{-1}\!\left(\frac xb\right)+C\). \(\blacksquare\)</p>`,
      answer: String.raw`Proved with \(x=b\tan u\).`
    },
    // ---------------- Tutorial Q9 ----------------
    {
      id: "hyp-t9a", kind: "tutorial", source: "Tutorial Q9(a)", paper: null, qnum: null, part: null, marks: null,
      section: "3.1", difficulty: 2,
      stem: String.raw`By using an appropriate trigonometric substitution, evaluate the following integrals.`,
      prompt: String.raw`\(\displaystyle\int_0^2\sqrt{16-4x^2}\,dx\)`,
      hints: [String.raw`Take out a factor: \(\sqrt{16-4x^2}=2\sqrt{4-x^2}\). Then \(x=2\sin u\).`, String.raw`Limits become \(0\) and \(\pi/2\); use \(\cos^2u=\frac12(1+\cos2u)\).`],
      solution: String.raw`<p>\(\sqrt{16-4x^2}=2\sqrt{4-x^2}\). Let \(x=2\sin u\), \(dx=2\cos u\,du\), \(\sqrt{4-x^2}=2\cos u\) (\(\cos u\ge0\) on the range). Limits: \(x=0\Rightarrow u=0\); \(x=2\Rightarrow u=\frac\pi2\).
\[2\int_0^{\pi/2}2\cos u\cdot2\cos u\,du=8\int_0^{\pi/2}\cos^2u\,du=4\int_0^{\pi/2}1+\cos2u\,du=4\left[u+\tfrac12\sin2u\right]_0^{\pi/2}=2\pi.\]
(Check: this is the area of a quarter of the ellipse \(4x^2+y^2=16\), \(\frac14\pi\cdot2\cdot4=2\pi\).)</p>`,
      answer: String.raw`\(2\pi\)`
    },
    {
      id: "hyp-t9b", kind: "tutorial", source: "Tutorial Q9(b)", paper: null, qnum: null, part: null, marks: null,
      section: "3.1", difficulty: 2,
      stem: String.raw`By using an appropriate trigonometric substitution, evaluate the following integrals.`,
      prompt: String.raw`\(\displaystyle\int\frac{\sqrt{x^2-16}}{4x}\,dx\)`,
      hints: [String.raw`Let \(x=4\sec u\), so \(\sqrt{x^2-16}=4\tan u\), \(dx=4\sec u\tan u\,du\).`, String.raw`You reach \(\int\tan^2u\,du=\int\sec^2u-1\,du\).`],
      solution: String.raw`<p>Take \(x \gt 4\) and let \(x=4\sec u\) with \(0 \lt u \lt \frac\pi2\): \(dx=4\sec u\tan u\,du\), \(\sqrt{x^2-16}=\sqrt{16(\sec^2u-1)}=4\tan u\).
\[\int\frac{4\tan u}{16\sec u}\cdot4\sec u\tan u\,du=\int\tan^2u\,du=\int\sec^2u-1\,du=\tan u-u+C.\]
Back in \(x\): \(\tan u=\frac{\sqrt{x^2-16}}{4}\) and \(u=\sec^{-1}\frac x4\). So
\[\int\frac{\sqrt{x^2-16}}{4x}\,dx=\frac{\sqrt{x^2-16}}{4}-\sec^{-1}\!\left(\frac x4\right)+C.\]
(Equivalently \(-\cos^{-1}(4/x)\) in place of \(-\sec^{-1}(x/4)\).)</p>`,
      answer: String.raw`\(\frac{\sqrt{x^2-16}}{4}-\sec^{-1}\left(\frac x4\right)+C\)`
    },
    // ---------------- Tutorial Q10 ----------------
    {
      id: "hyp-t10a", kind: "tutorial", source: "Tutorial Q10(a)", paper: null, qnum: null, part: null, marks: null,
      section: "1.2", difficulty: 1,
      stem: String.raw`You are given that \(y=e^{f(x)}\), so \(\ln(y)=f(x)\). Show, using implicit differentiation, that \[\frac{dy}{dx}=f'(x)e^{f(x)}\] Using this result, determine the following:`,
      prompt: String.raw`\(\displaystyle\int xe^{-x^2}\,dx\)`,
      hints: [String.raw`Differentiate \(\ln y=f(x)\): \(\frac1y\frac{dy}{dx}=f'(x)\).`, String.raw`With \(f(x)=-x^2\), \(\frac{d}{dx}e^{-x^2}=-2xe^{-x^2}\).`],
      solution: String.raw`<p><strong>Result.</strong> Differentiating \(\ln y=f(x)\) implicitly: \(\frac1y\frac{dy}{dx}=f'(x)\), so \(\frac{dy}{dx}=yf'(x)=f'(x)e^{f(x)}\).</p>
<p><strong>Integral.</strong> With \(f(x)=-x^2\): \(\frac{d}{dx}e^{-x^2}=-2xe^{-x^2}\). Therefore \(xe^{-x^2}=-\frac12\frac{d}{dx}e^{-x^2}\) and
\[\int xe^{-x^2}\,dx=-\frac12e^{-x^2}+C.\]</p>`,
      answer: String.raw`\(-\frac12e^{-x^2}+C\)`
    },
    {
      id: "hyp-t10b", kind: "tutorial", source: "Tutorial Q10(b)", paper: null, qnum: null, part: null, marks: null,
      section: "3.4", difficulty: 2,
      stem: String.raw`You are given that \(y=e^{f(x)}\), so \(\ln(y)=f(x)\). Show, using implicit differentiation, that \[\frac{dy}{dx}=f'(x)e^{f(x)}\] Using this result, determine the following:`,
      prompt: String.raw`\(\displaystyle\int x^3e^{-x^2}\,dx\) (using integration by parts).`,
      hints: [String.raw`Split as \(x^2\cdot\left(xe^{-x^2}\right)\): take \(u=x^2\), \(v'=xe^{-x^2}\).`, String.raw`From part (a), \(v=-\frac12e^{-x^2}\).`],
      solution: String.raw`<p>Let \(u=x^2\), \(v'=xe^{-x^2}\). Then \(u'=2x\) and, by (a), \(v=-\frac12e^{-x^2}\).
\[\int x^3e^{-x^2}\,dx=-\frac12x^2e^{-x^2}-\int2x\cdot\left(-\frac12e^{-x^2}\right)dx=-\frac12x^2e^{-x^2}+\int xe^{-x^2}\,dx\]
\[=-\frac12x^2e^{-x^2}-\frac12e^{-x^2}+C=-\frac12(x^2+1)e^{-x^2}+C.\]</p>`,
      answer: String.raw`\(-\frac12(x^2+1)e^{-x^2}+C\)`
    },
    // ---------------- Tutorial Q11 ----------------
    {
      id: "hyp-t11a", kind: "tutorial", source: "Tutorial Q11(a)", paper: null, qnum: null, part: null, marks: null,
      section: "3.4", difficulty: 2,
      stem: String.raw`Find the following integrals using integration by parts.`,
      prompt: String.raw`\(\displaystyle\int_0^13x^2e^{2x}\,dx\)`,
      hints: [String.raw`Take \(u=3x^2\), \(v'=e^{2x}\); you will need parts twice.`],
      solution: String.raw`<p>\(u=3x^2\), \(v'=e^{2x}\): \(u'=6x\), \(v=\frac12e^{2x}\).
\[\int3x^2e^{2x}\,dx=\tfrac32x^2e^{2x}-\int3xe^{2x}\,dx.\]
Again with \(a=3x\), \(b'=e^{2x}\): \(\int3xe^{2x}\,dx=\frac32xe^{2x}-\int\frac32e^{2x}\,dx=\frac32xe^{2x}-\frac34e^{2x}\).</p>
<p>Antiderivative: \(\frac32x^2e^{2x}-\frac32xe^{2x}+\frac34e^{2x}=\frac34e^{2x}(2x^2-2x+1)\).</p>
<p>Evaluate: \(\frac34e^2(2-2+1)-\frac34e^0(1)=\frac34(e^2-1)\).</p>`,
      answer: String.raw`\(\frac34(e^2-1)\approx4.792\)`
    },
    {
      id: "hyp-t11b", kind: "tutorial", source: "Tutorial Q11(b)", paper: null, qnum: null, part: null, marks: null,
      section: "3.4", difficulty: 2,
      stem: String.raw`Find the following integrals using integration by parts.`,
      prompt: String.raw`\(\displaystyle\int_1^ex^4\ln(x)\,dx\)`,
      hints: [String.raw`Take \(u=\ln x\), \(v'=x^4\).`],
      solution: String.raw`<p>\(u=\ln x\), \(v'=x^4\): \(u'=\frac1x\), \(v=\frac{x^5}5\).
\[\int x^4\ln x\,dx=\frac{x^5}{5}\ln x-\int\frac{x^4}{5}\,dx=\frac{x^5}5\ln x-\frac{x^5}{25}.\]
\[\left[\frac{x^5}5\ln x-\frac{x^5}{25}\right]_1^e=\left(\frac{e^5}5-\frac{e^5}{25}\right)-\left(0-\frac1{25}\right)=\frac{4e^5+1}{25}.\]</p>`,
      answer: String.raw`\(\frac{4e^5+1}{25}\approx23.79\)`
    },
    {
      id: "hyp-t11c", kind: "tutorial", source: "Tutorial Q11(c)", paper: null, qnum: null, part: null, marks: null,
      section: "3.4", difficulty: 2,
      stem: String.raw`Find the following integrals using integration by parts.`,
      prompt: String.raw`\(\displaystyle\int e^x\sin(x)\,dx\)`,
      hints: [String.raw`Integrate by parts twice, always differentiating \(e^x\).`, String.raw`The original integral reappears: solve for it.`],
      solution: String.raw`<p>Let \(I=\int e^x\sin x\,dx\). With \(u=e^x\), \(v'=\sin x\) (\(v=-\cos x\)):
\[I=-e^x\cos x+\int e^x\cos x\,dx.\]
With \(a=e^x\), \(b'=\cos x\) (\(b=\sin x\)): \(\int e^x\cos x\,dx=e^x\sin x-\int e^x\sin x\,dx=e^x\sin x-I\).</p>
<p>So \(I=-e^x\cos x+e^x\sin x-I\), giving \(2I=e^x(\sin x-\cos x)\) and
\[I=\frac{e^x}{2}(\sin x-\cos x)+C.\]</p>`,
      answer: String.raw`\(\frac{e^x}{2}(\sin x-\cos x)+C\)`
    },
    // ---------------- Tutorial Q12 ----------------
    {
      id: "hyp-t12", kind: "tutorial", source: "Tutorial Q12", paper: null, qnum: null, part: null, marks: null,
      section: "3.4", difficulty: 3,
      stem: "",
      prompt: String.raw`Find a reduction formula for the following integral: \[\int\cos^n(2x)\,dx\] Use your answer to work out \(\displaystyle\int\cos^4(2x)\,dx\).`,
      hints: [String.raw`Take \(u=\cos^{n-1}(2x)\), \(v'=\cos(2x)\), so \(v=\frac12\sin2x\) and \(u'=-2(n-1)\cos^{n-2}(2x)\sin(2x)\).`, String.raw`Replace \(\sin^2(2x)\) by \(1-\cos^2(2x)\) and collect the \(I_n\) terms.`],
      solution: String.raw`<p>Let \(I_n=\int\cos^n(2x)\,dx\). Take \(u=\cos^{n-1}(2x)\), \(v'=\cos2x\): \(u'=-2(n-1)\cos^{n-2}(2x)\sin2x\), \(v=\frac12\sin2x\).
\[I_n=\tfrac12\cos^{n-1}(2x)\sin2x+(n-1)\int\cos^{n-2}(2x)\sin^2(2x)\,dx.\]
Using \(\sin^2(2x)=1-\cos^2(2x)\): \(I_n=\frac12\cos^{n-1}(2x)\sin2x+(n-1)(I_{n-2}-I_n)\). Hence \(nI_n=\frac12\cos^{n-1}(2x)\sin2x+(n-1)I_{n-2}\):
\[I_n=\frac1{2n}\cos^{n-1}(2x)\sin(2x)+\frac{n-1}{n}I_{n-2}.\]</p>
<p><strong>\(n=4\):</strong> \(I_4=\frac18\cos^3(2x)\sin2x+\frac34I_2\).<br>
\(n=2\): \(I_2=\frac14\cos2x\sin2x+\frac12I_0=\frac14\cos2x\sin2x+\frac x2\).<br>
So
\[\int\cos^4(2x)\,dx=\frac18\cos^3(2x)\sin(2x)+\frac3{16}\cos(2x)\sin(2x)+\frac{3x}{8}+C.\]</p>`,
      answer: String.raw`\(I_n=\frac1{2n}\cos^{n-1}(2x)\sin2x+\frac{n-1}nI_{n-2}\); \(\int\cos^4(2x)\,dx=\frac18\cos^3(2x)\sin2x+\frac3{16}\cos2x\sin2x+\frac{3x}8+C\)`
    },
    // ---------------- Tutorial Q13 ----------------
    {
      id: "hyp-t13a", kind: "tutorial", source: "Tutorial Q13(a)", paper: null, qnum: null, part: null, marks: null,
      section: "2.6", difficulty: 1,
      stem: String.raw`Using integration by substitution, evaluate the following integrals:`,
      prompt: String.raw`\(\displaystyle\int\frac{\cosh(\sqrt x)}{\sqrt x}\,dx\)`,
      hints: [String.raw`\(u=\sqrt x\), \(du=\frac{dx}{2\sqrt x}\).`],
      solution: String.raw`<p>Let \(u=\sqrt x\), so \(du=\frac{1}{2\sqrt x}dx\), i.e. \(\frac{dx}{\sqrt x}=2\,du\).
\[\int2\cosh u\,du=2\sinh u+C=2\sinh(\sqrt x)+C.\]</p>`,
      answer: String.raw`\(2\sinh(\sqrt x)+C\)`
    },
    {
      id: "hyp-t13b", kind: "tutorial", source: "Tutorial Q13(b)", paper: null, qnum: null, part: null, marks: null,
      section: "1.2", difficulty: 1,
      stem: String.raw`Using integration by substitution, evaluate the following integrals:`,
      prompt: String.raw`\(\displaystyle\int2x(x^2+1)^{23}\,dx\)`,
      hints: [String.raw`\(u=x^2+1\).`],
      solution: String.raw`<p>\(u=x^2+1\), \(du=2x\,dx\): \(\int u^{23}\,du=\frac{u^{24}}{24}+C=\frac{(x^2+1)^{24}}{24}+C\).</p>`,
      answer: String.raw`\(\frac{(x^2+1)^{24}}{24}+C\)`
    },
    {
      id: "hyp-t13c", kind: "tutorial", source: "Tutorial Q13(c)", paper: null, qnum: null, part: null, marks: null,
      section: "1.2", difficulty: 2,
      stem: String.raw`Using integration by substitution, evaluate the following integrals:`,
      prompt: String.raw`\(\displaystyle\int_0^1x^2\sqrt{1+x}\,dx\)`,
      hints: [String.raw`\(u=1+x\), so \(x=u-1\); limits \(1\) to \(2\).`, String.raw`Expand \((u-1)^2u^{1/2}\).`],
      solution: String.raw`<p>Let \(u=1+x\), \(du=dx\), \(x=u-1\); limits \(u=1\) to \(u=2\).
\[\int_1^2(u-1)^2u^{1/2}\,du=\int_1^2u^{5/2}-2u^{3/2}+u^{1/2}\,du=\left[\tfrac27u^{7/2}-\tfrac45u^{5/2}+\tfrac23u^{3/2}\right]_1^2.\]
At \(u=2\): \(\frac27\cdot8\sqrt2-\frac45\cdot4\sqrt2+\frac23\cdot2\sqrt2=\sqrt2\left(\frac{16}7-\frac{16}5+\frac43\right)=\frac{44\sqrt2}{105}\).<br>
At \(u=1\): \(\frac27-\frac45+\frac23=\frac{16}{105}\).<br>
Result: \(\frac{44\sqrt2-16}{105}\).</p>`,
      answer: String.raw`\(\frac{44\sqrt2-16}{105}\approx0.4402\)`
    },
    {
      id: "hyp-t13d", kind: "tutorial", source: "Tutorial Q13(d)", paper: null, qnum: null, part: null, marks: null,
      section: "1.2", difficulty: 1,
      stem: String.raw`Using integration by substitution, evaluate the following integrals:`,
      prompt: String.raw`\(\displaystyle\int_0^1\frac{x\,dx}{\sqrt{4x^2+5}}\)`,
      hints: [String.raw`\(u=4x^2+5\), \(du=8x\,dx\). (No hyperbolic substitution needed: the \(x\) on top is the derivative of the inside, up to a constant.)`],
      solution: String.raw`<p>\(u=4x^2+5\), \(du=8x\,dx\); limits \(5\) to \(9\).
\[\int_5^9\frac{du}{8\sqrt u}=\frac18\left[2\sqrt u\right]_5^9=\frac14(3-\sqrt5)=\frac{3-\sqrt5}4.\]</p>`,
      answer: String.raw`\(\frac{3-\sqrt5}{4}\approx0.1910\)`
    },
    {
      id: "hyp-t13e", kind: "tutorial", source: "Tutorial Q13(e)", paper: null, qnum: null, part: null, marks: null,
      section: "3.2", difficulty: 1,
      stem: String.raw`Using integration by substitution, evaluate the following integrals:`,
      prompt: String.raw`\(\displaystyle\int\sinh^6(x)\cosh(x)\,dx\)`,
      hints: [String.raw`\(u=\sinh x\).`],
      solution: String.raw`<p>\(u=\sinh x\), \(du=\cosh x\,dx\): \(\int u^6\,du=\frac{u^7}7+C=\frac{\sinh^7x}{7}+C\).</p>`,
      answer: String.raw`\(\frac{\sinh^7x}{7}+C\)`
    },
    {
      id: "hyp-t13f", kind: "tutorial", source: "Tutorial Q13(f)", paper: null, qnum: null, part: null, marks: null,
      section: "3.2", difficulty: 1,
      stem: String.raw`Using integration by substitution, evaluate the following integrals:`,
      prompt: String.raw`\(\displaystyle\int\operatorname{sech}^2(x)\sqrt{\tanh(x)}\,dx\)`,
      hints: [String.raw`\(u=\tanh x\), \(du=\operatorname{sech}^2x\,dx\).`],
      solution: String.raw`<p>\(u=\tanh x\), \(du=\operatorname{sech}^2x\,dx\): \(\int u^{1/2}\,du=\frac23u^{3/2}+C=\frac23\tanh^{3/2}x+C\) (for \(x\ge0\), where the root is real).</p>`,
      answer: String.raw`\(\frac23\tanh^{3/2}(x)+C\)`
    },
    {
      id: "hyp-t13g", kind: "tutorial", source: "Tutorial Q13(g)", paper: null, qnum: null, part: null, marks: null,
      section: "3.1", difficulty: 1,
      stem: String.raw`Using integration by substitution, evaluate the following integrals:`,
      prompt: String.raw`\(\displaystyle\int\frac{dx}{1+9x^2}\)`,
      hints: [String.raw`\(u=3x\), then \(\int\frac{du}{1+u^2}=\tan^{-1}u\).`],
      solution: String.raw`<p>\(u=3x\), \(du=3\,dx\): \(\frac13\int\frac{du}{1+u^2}=\frac13\tan^{-1}u+C=\frac13\tan^{-1}(3x)+C\).</p>`,
      answer: String.raw`\(\frac13\tan^{-1}(3x)+C\)`
    },
    {
      id: "hyp-t13h", kind: "tutorial", source: "Tutorial Q13(h)", paper: null, qnum: null, part: null, marks: null,
      section: "3.3", difficulty: 2,
      stem: String.raw`Using integration by substitution, evaluate the following integrals:`,
      prompt: String.raw`\(\displaystyle\int\frac{dx}{\sqrt{4x^2-8x+3}}\)`,
      hints: [String.raw`Complete the square: \(4x^2-8x+3=(2x-2)^2-1\).`, String.raw`Substitute \(2x-2=\cosh u\).`],
      solution: String.raw`<p>\(4x^2-8x+3=4(x-1)^2-1=(2x-2)^2-1\). (The root is real for \(x\ge\frac32\) or \(x\le\frac12\); take \(x \gt \frac32\).)</p>
<p>Let \(2x-2=\cosh u\) (\(u \gt 0\)): \(2\,dx=\sinh u\,du\), \(\sqrt{\cosh^2u-1}=\sinh u\).
\[\int\frac{\frac12\sinh u\,du}{\sinh u}=\frac u2+C=\frac12\cosh^{-1}(2x-2)+C.\]
In log form, \(\frac12\ln\left|2x-2+\sqrt{4x^2-8x+3}\right|+C\), which is valid on both intervals \(x \gt \frac32\) and \(x \lt \frac12\).</p>`,
      answer: String.raw`\(\frac12\cosh^{-1}(2x-2)+C=\frac12\ln\left|2x-2+\sqrt{4x^2-8x+3}\right|+C\)`
    },
    {
      id: "hyp-t13i", kind: "tutorial", source: "Tutorial Q13(i)", paper: null, qnum: null, part: null, marks: null,
      section: "3.3", difficulty: 1,
      stem: String.raw`Using integration by substitution, evaluate the following integrals:`,
      prompt: String.raw`\(\displaystyle\int_0^{1/2}\frac{dx}{1-x^2}\)`,
      hints: [String.raw`\(x=\tanh u\), or recognise \(\tanh^{-1}x\), or use partial fractions.`],
      solution: String.raw`<p>Let \(x=\tanh u\), \(dx=\operatorname{sech}^2u\,du\), \(1-x^2=\operatorname{sech}^2u\): the integrand becomes \(1\), so the integral is \([u]=[\tanh^{-1}x]_0^{1/2}\).
\[\tanh^{-1}\tfrac12=\frac12\ln\frac{1+\frac12}{1-\frac12}=\frac12\ln3.\]</p>`,
      answer: String.raw`\(\frac12\ln3\approx0.5493\)`
    },
    // ---------------- Tutorial Q14 ----------------
    {
      id: "hyp-t14", kind: "tutorial", source: "Tutorial Q14", paper: null, qnum: null, part: null, marks: null,
      section: "2.6", difficulty: 1,
      stem: "",
      prompt: String.raw`Show that \[\int\coth(t)\,dt=\ln|\sinh(t)|+C.\]`,
      hints: [String.raw`\(\coth t=\frac{\cosh t}{\sinh t}\) and \(\frac{d}{dt}\sinh t=\cosh t\).`],
      solution: String.raw`<p>\(\coth t=\frac{\cosh t}{\sinh t}\), and the numerator is the derivative of the denominator. Let \(u=\sinh t\), \(du=\cosh t\,dt\):
\[\int\frac{\cosh t}{\sinh t}\,dt=\int\frac{du}{u}=\ln|u|+C=\ln|\sinh t|+C.\]
(The modulus is needed because \(\sinh t \lt 0\) for \(t \lt 0\).) \(\blacksquare\)</p>`,
      answer: String.raw`\(\ln|\sinh t|+C\) (by \(f'/f\))`
    },
    // ---------------- Tutorial Q15 ----------------
    {
      id: "hyp-t15", kind: "tutorial", source: "Tutorial Q15", paper: null, qnum: null, part: null, marks: null,
      section: "2.5", difficulty: 2,
      stem: "",
      prompt: String.raw`Using principles from physics, it can be shown that when a cable is hung between two poles it takes the shape of a curve \(y=f(x)\) that satisfies the following equation:
\[\frac{d^2y}{dx^2}=\frac{\rho g}{T}\sqrt{1+\left(\frac{dy}{dx}\right)^2}\qquad(2)\]
where \(\rho\) is the linear density of the cable, \(g\) is the acceleration due to gravity, and \(T\) is the tension in the cable at its lowest point. Without attempting to solve the differential equation, check that the function
\[y=f(x)=\frac{T}{\rho g}\cosh\left(\frac{\rho gx}{T}\right)\]
is a solution to equation (2).`,
      hints: [String.raw`Let \(k=\rho g/T\), so \(y=\frac1k\cosh(kx)\). Differentiate twice.`, String.raw`Use \(1+\sinh^2=\cosh^2\) and \(\cosh \gt 0\).`],
      solution: String.raw`<p>Write \(k=\frac{\rho g}{T}\), so \(y=\frac1k\cosh(kx)\). Then
\[\frac{dy}{dx}=\frac1k\cdot k\sinh(kx)=\sinh(kx),\qquad \frac{d^2y}{dx^2}=k\cosh(kx).\]
Right-hand side of (2): \(k\sqrt{1+\sinh^2(kx)}=k\sqrt{\cosh^2(kx)}=k\cosh(kx)\), since \(\cosh(kx) \gt 0\).</p>
<p>LHS = RHS, so \(y\) satisfies (2). \(\blacksquare\)</p>`,
      answer: String.raw`Both sides equal \(\frac{\rho g}{T}\cosh\left(\frac{\rho g x}{T}\right)\).`
    },
    // ---------------- Tutorial Q16 ----------------
    {
      id: "hyp-t16a", kind: "tutorial", source: "Tutorial Q16(a)", paper: null, qnum: null, part: null, marks: null,
      section: "3.3", difficulty: 3,
      stem: String.raw`Evaluate the following integrals.`,
      prompt: String.raw`\(\displaystyle\int\sqrt{x^2-6x+5}\,dx\)`,
      hints: [String.raw`\(x^2-6x+5=(x-3)^2-4\). Substitute \(x-3=2\cosh u\).`, String.raw`You get \(4\int\sinh^2u\,du\); use \(\sinh^2u=\frac12(\cosh2u-1)\) and \(\sinh2u=2\sinh u\cosh u\) to return to \(x\).`],
      solution: String.raw`<p>\(x^2-6x+5=(x-3)^2-4\). Take \(x\ge5\) and let \(x-3=2\cosh u\) (\(u\ge0\)): \(dx=2\sinh u\,du\), \(\sqrt{4\cosh^2u-4}=2\sinh u\).
\[\int2\sinh u\cdot2\sinh u\,du=4\int\sinh^2u\,du=2\int\cosh2u-1\,du=\sinh2u-2u+C=2\sinh u\cosh u-2u+C.\]
Now \(\cosh u=\frac{x-3}2\), \(\sinh u=\frac{\sqrt{(x-3)^2-4}}2=\frac{\sqrt{x^2-6x+5}}2\), \(u=\cosh^{-1}\frac{x-3}2\). So
\[\int\sqrt{x^2-6x+5}\,dx=\frac{x-3}{2}\sqrt{x^2-6x+5}-2\cosh^{-1}\!\left(\frac{x-3}{2}\right)+C.\]
(Log form: \(\frac{x-3}2\sqrt{x^2-6x+5}-2\ln\left|x-3+\sqrt{x^2-6x+5}\right|+C'\).)</p>`,
      answer: String.raw`\(\frac{x-3}{2}\sqrt{x^2-6x+5}-2\cosh^{-1}\left(\frac{x-3}{2}\right)+C\)`
    },
    {
      id: "hyp-t16b", kind: "tutorial", source: "Tutorial Q16(b)", paper: null, qnum: null, part: null, marks: null,
      section: "3.3", difficulty: 3,
      stem: String.raw`Evaluate the following integrals.`,
      prompt: String.raw`\(\displaystyle\int\frac{x\,dx}{\sqrt{x^2+10x+41}}\)`,
      hints: [String.raw`\(x^2+10x+41=(x+5)^2+16\). Write \(x=(x+5)-5\) and split.`, String.raw`\(\int\frac{x+5}{\sqrt{(x+5)^2+16}}dx\) is a simple substitution; the other piece is \(\sinh^{-1}\).`],
      solution: String.raw`<p>\(x^2+10x+41=(x+5)^2+16\). Split the numerator \(x=(x+5)-5\):
\[\int\frac{x+5}{\sqrt{x^2+10x+41}}\,dx-5\int\frac{dx}{\sqrt{(x+5)^2+16}}.\]
First: with \(w=x^2+10x+41\), \(dw=2(x+5)\,dx\), giving \(\int\frac{dw}{2\sqrt w}=\sqrt w=\sqrt{x^2+10x+41}\).<br>
Second: with \(x+5=4\sinh u\), \(dx=4\cosh u\,du\), root \(=4\cosh u\): \(\int du=u=\sinh^{-1}\frac{x+5}4\).</p>
\[\int\frac{x\,dx}{\sqrt{x^2+10x+41}}=\sqrt{x^2+10x+41}-5\sinh^{-1}\!\left(\frac{x+5}{4}\right)+C.\]`,
      answer: String.raw`\(\sqrt{x^2+10x+41}-5\sinh^{-1}\left(\frac{x+5}{4}\right)+C\)`
    },
    {
      id: "hyp-t16c", kind: "tutorial", source: "Tutorial Q16(c)", paper: null, qnum: null, part: null, marks: null,
      section: "3.3", difficulty: 2,
      stem: String.raw`Evaluate the following integrals.`,
      prompt: String.raw`\(\displaystyle\int_1^{\sqrt2}\frac{4\,dx}{\sqrt{9x^2-2}}\)`,
      hints: [String.raw`Substitute \(3x=\sqrt2\cosh u\).`, String.raw`Result: \(\frac43\left[\cosh^{-1}\frac{3x}{\sqrt2}\right]_1^{\sqrt2}\); use the log formula.`],
      solution: String.raw`<p>Let \(3x=\sqrt2\cosh u\): \(3\,dx=\sqrt2\sinh u\,du\), \(\sqrt{9x^2-2}=\sqrt{2\cosh^2u-2}=\sqrt2\sinh u\).
\[\int\frac{4\cdot\frac{\sqrt2}{3}\sinh u\,du}{\sqrt2\sinh u}=\frac43\int du=\frac43u=\frac43\cosh^{-1}\!\left(\frac{3x}{\sqrt2}\right).\]
Limits: \(x=\sqrt2\Rightarrow\cosh^{-1}3=\ln(3+\sqrt8)=\ln(3+2\sqrt2)\); \(x=1\Rightarrow\cosh^{-1}\frac{3}{\sqrt2}=\ln\!\left(\frac{3}{\sqrt2}+\sqrt{\frac92-1}\right)=\ln\frac{3+\sqrt7}{\sqrt2}\).
\[\frac43\left[\ln(3+2\sqrt2)-\ln\frac{3+\sqrt7}{\sqrt2}\right]=\frac43\ln\!\left(\frac{3\sqrt2+4}{3+\sqrt7}\right).\]</p>`,
      answer: String.raw`\(\frac43\ln\left(\frac{3\sqrt2+4}{3+\sqrt7}\right)\approx0.5046\)`
    },
    {
      id: "hyp-t16d", kind: "tutorial", source: "Tutorial Q16(d)", paper: null, qnum: null, part: null, marks: null,
      section: "3.2", difficulty: 1,
      stem: String.raw`Evaluate the following integrals.`,
      prompt: String.raw`\(\displaystyle\int\frac{\cosh(x)}{2+3\sinh(x)}\,dx\)`,
      hints: [String.raw`The derivative of the denominator is \(3\cosh x\).`],
      solution: String.raw`<p>\(\int\frac{\cosh x}{2+3\sinh x}\,dx=\frac13\int\frac{3\cosh x}{2+3\sinh x}\,dx=\frac13\ln|2+3\sinh x|+C\).</p>`,
      answer: String.raw`\(\frac13\ln|2+3\sinh x|+C\)`
    },
    {
      id: "hyp-t16e", kind: "tutorial", source: "Tutorial Q16(e)", paper: null, qnum: null, part: null, marks: null,
      section: "3.2", difficulty: 2,
      stem: String.raw`Evaluate the following integrals.`,
      prompt: String.raw`\(\displaystyle\int\sinh^3(x)\,dx\)`,
      hints: [String.raw`\(\sinh^3x=\sinh x(\cosh^2x-1)\); substitute \(u=\cosh x\).`],
      solution: String.raw`<p>\(\sinh^3x=\sinh x\,\sinh^2x=\sinh x(\cosh^2x-1)\). With \(u=\cosh x\), \(du=\sinh x\,dx\):
\[\int u^2-1\,du=\frac{u^3}3-u+C=\frac{\cosh^3x}{3}-\cosh x+C.\]</p>`,
      answer: String.raw`\(\frac{\cosh^3x}{3}-\cosh x+C\)`
    },
    {
      id: "hyp-t16f", kind: "tutorial", source: "Tutorial Q16(f)", paper: null, qnum: null, part: null, marks: null,
      section: "3.4", difficulty: 1,
      stem: String.raw`Evaluate the following integrals.`,
      prompt: String.raw`\(\displaystyle\int x\sinh(x)\,dx\)`,
      hints: [String.raw`Parts with \(u=x\), \(v'=\sinh x\).`],
      solution: String.raw`<p>\(u=x\), \(v'=\sinh x\): \(u'=1\), \(v=\cosh x\).
\[\int x\sinh x\,dx=x\cosh x-\int\cosh x\,dx=x\cosh x-\sinh x+C.\]</p>`,
      answer: String.raw`\(x\cosh x-\sinh x+C\)`
    },
    {
      id: "hyp-t16g", kind: "tutorial", source: "Tutorial Q16(g)", paper: null, qnum: null, part: null, marks: null,
      section: "3.2", difficulty: 1,
      stem: String.raw`Evaluate the following integrals.`,
      prompt: String.raw`\(\displaystyle\int e^x\sinh(x)\,dx\)`,
      hints: [String.raw`Use the exponential definition: \(e^x\sinh x=\frac{e^{2x}-1}{2}\).`],
      solution: String.raw`<p>\(e^x\sinh x=e^x\cdot\frac{e^x-e^{-x}}2=\frac{e^{2x}-1}2\), so
\[\int e^x\sinh x\,dx=\frac{e^{2x}}4-\frac x2+C.\]</p>`,
      answer: String.raw`\(\frac{e^{2x}}{4}-\frac{x}{2}+C\)`
    },
    {
      id: "hyp-t16h", kind: "tutorial", source: "Tutorial Q16(h)", paper: null, qnum: null, part: null, marks: null,
      section: "3.2", difficulty: 2,
      stem: String.raw`Evaluate the following integrals.`,
      prompt: String.raw`\(\displaystyle\int\frac{dx}{1+\cosh(x)}\)`,
      hints: [String.raw`Write in exponentials and multiply top and bottom by \(2e^x\) (as in notes Example 3.11).`, String.raw`Denominator becomes \((e^x+1)^2\); substitute \(u=e^x\).`],
      solution: String.raw`<p>\(1+\cosh x=\frac{e^x+2+e^{-x}}{2}\). Multiplying top and bottom by \(2e^x\):
\[\frac1{1+\cosh x}=\frac{2e^x}{e^{2x}+2e^x+1}=\frac{2e^x}{(e^x+1)^2}.\]
With \(u=e^x\), \(du=e^x\,dx\): \(\int\frac{2\,du}{(u+1)^2}=-\frac{2}{u+1}+C=-\frac{2}{e^x+1}+C\).</p>
<p>(Equivalently \(\tanh\frac x2+C'\), since \(\tanh\frac x2=\frac{e^x-1}{e^x+1}=1-\frac2{e^x+1}\).)</p>`,
      answer: String.raw`\(-\frac{2}{e^x+1}+C\) (\(=\tanh\frac{x}{2}+C'\))`
    },
    {
      id: "hyp-t16i", kind: "tutorial", source: "Tutorial Q16(i)", paper: null, qnum: null, part: null, marks: null,
      section: "3.2", difficulty: 2,
      stem: String.raw`Evaluate the following integrals.`,
      prompt: String.raw`\(\displaystyle\int\frac{dx}{\sinh(x)+2\cosh(x)}\)`,
      hints: [String.raw`\(\sinh x+2\cosh x=\frac{3e^x+e^{-x}}{2}\).`, String.raw`Multiply by \(e^x\): \(\int\frac{2e^x}{3e^{2x}+1}dx\); then \(u=e^x\) gives an inverse tan.`],
      solution: String.raw`<p>\(\sinh x+2\cosh x=\frac{e^x-e^{-x}+2e^x+2e^{-x}}{2}=\frac{3e^x+e^{-x}}2\). So
\[\int\frac{2\,dx}{3e^x+e^{-x}}=\int\frac{2e^x\,dx}{3e^{2x}+1}.\]
With \(u=e^x\): \(\int\frac{2\,du}{3u^2+1}=\int\frac{2\,du}{(\sqrt3u)^2+1}=\frac{2}{\sqrt3}\tan^{-1}(\sqrt3u)+C\).</p>
\[\int\frac{dx}{\sinh x+2\cosh x}=\frac{2}{\sqrt3}\tan^{-1}\!\left(\sqrt3\,e^x\right)+C.\]`,
      answer: String.raw`\(\frac{2}{\sqrt3}\tan^{-1}\left(\sqrt3\,e^x\right)+C\)`
    },
    {
      id: "hyp-t16j", kind: "tutorial", source: "Tutorial Q16(j)", paper: null, qnum: null, part: null, marks: null,
      section: "3.2", difficulty: 2,
      stem: String.raw`Evaluate the following integrals.`,
      prompt: String.raw`\(\displaystyle\int\sinh(2x)\cosh(3x)\,dx\)`,
      hints: [String.raw`Add the addition formulas \(\sinh(A\pm B)=\sinh A\cosh B\pm\cosh A\sinh B\) with \(A=3x\), \(B=2x\) — or just use exponentials.`, String.raw`\(\sinh2x\cosh3x=\frac12(\sinh5x-\sinh x)\).`],
      solution: String.raw`<p>From \(\sinh(A+B)+\sinh(A-B)=2\sinh A\cosh B\) with \(A=2x\), \(B=3x\): \(\sinh2x\cosh3x=\frac12\left(\sinh5x+\sinh(-x)\right)=\frac12(\sinh5x-\sinh x)\).</p>
<p>(Check with exponentials: \(\frac{(e^{2x}-e^{-2x})(e^{3x}+e^{-3x})}{4}=\frac{e^{5x}-e^{-5x}}{4}-\frac{e^{x}-e^{-x}}{4}\).)</p>
\[\int\tfrac12(\sinh5x-\sinh x)\,dx=\frac{\cosh5x}{10}-\frac{\cosh x}{2}+C.\]`,
      answer: String.raw`\(\frac{\cosh 5x}{10}-\frac{\cosh x}{2}+C\)`
    },
    {
      id: "hyp-t16k", kind: "tutorial", source: "Tutorial Q16(k)", paper: null, qnum: null, part: null, marks: null,
      section: "3.4", difficulty: 3,
      stem: String.raw`Evaluate the following integrals.`,
      prompt: String.raw`\(\displaystyle\int\sinh(x)\cos(x)\,dx\)`,
      hints: [String.raw`Integrate by parts twice (like \(\int e^x\cos x\,dx\)); the original integral returns.`, String.raw`Differentiate the hyperbolic factor both times and be consistent.`],
      solution: String.raw`<p>Let \(I=\int\sinh x\cos x\,dx\). Take \(u=\sinh x\), \(v'=\cos x\): \(I=\sinh x\sin x-\int\cosh x\sin x\,dx\).</p>
<p>Then \(a=\cosh x\), \(b'=\sin x\) (\(b=-\cos x\)): \(\int\cosh x\sin x\,dx=-\cosh x\cos x+\int\sinh x\cos x\,dx=-\cosh x\cos x+I\).</p>
<p>So \(I=\sinh x\sin x+\cosh x\cos x-I\), i.e.
\[I=\frac12\left(\sinh x\sin x+\cosh x\cos x\right)+C.\]
Check: \(\frac{d}{dx}\) gives \(\frac12(\cosh x\sin x+\sinh x\cos x+\sinh x\cos x-\cosh x\sin x)=\sinh x\cos x\).</p>`,
      answer: String.raw`\(\frac12\left(\sinh x\sin x+\cosh x\cos x\right)+C\)`
    },
    // ---------------- Tutorial Q17 ----------------
    {
      id: "hyp-t17a", kind: "tutorial", source: "Tutorial Q17(a)", paper: null, qnum: null, part: null, marks: null,
      section: "3.1", difficulty: 1,
      stem: String.raw`Using appropriate trigonometric or hyperbolic substitutions, evaluate the following integrals:`,
      prompt: String.raw`\(\displaystyle\int\frac{dx}{\sqrt{1-x^2}}\)`,
      hints: [String.raw`\(x=\sin u\).`],
      solution: String.raw`<p>Let \(x=\sin u\), \(-\frac\pi2 \lt u \lt \frac\pi2\): \(dx=\cos u\,du\), \(\sqrt{1-\sin^2u}=\cos u\) (positive). So \(\int\frac{\cos u}{\cos u}\,du=u+C=\sin^{-1}x+C\).</p>`,
      answer: String.raw`\(\sin^{-1}x+C\)`
    },
    {
      id: "hyp-t17b", kind: "tutorial", source: "Tutorial Q17(b)", paper: null, qnum: null, part: null, marks: null,
      section: "3.3", difficulty: 1,
      stem: String.raw`Using appropriate trigonometric or hyperbolic substitutions, evaluate the following integrals:`,
      prompt: String.raw`\(\displaystyle\int\frac{dx}{\sqrt{1+x^2}}\)`,
      hints: [String.raw`\(x=\sinh u\).`],
      solution: String.raw`<p>Let \(x=\sinh u\): \(dx=\cosh u\,du\), \(\sqrt{1+\sinh^2u}=\cosh u\). So \(\int du=u+C=\sinh^{-1}x+C=\ln\!\left(x+\sqrt{1+x^2}\right)+C\).</p>`,
      answer: String.raw`\(\sinh^{-1}x+C=\ln\left(x+\sqrt{1+x^2}\right)+C\)`
    },
    // ---------------- Exam: Dec 2024 Q5 ----------------
    {
      id: "dec24-5a", kind: "exam", source: "Dec 2024 Q5(a)", paper: "dec24", qnum: 5, part: "a", marks: 2,
      section: "2.4", difficulty: 1,
      stem: "",
      prompt: String.raw`Sketch the graph of the function \[y=\cosh^{-1}(x)\] and state the domain and range for which this function is defined.`,
      hints: [String.raw`Reflect the right half of \(y=\cosh x\) (\(x\ge0\)) in the line \(y=x\).`, String.raw`Key features: starts at \((1,0)\), vertical tangent there, increasing, unbounded.`],
      solution: String.raw`<p>\(\cosh^{-1}\) is the inverse of \(\cosh\) restricted to \([0,\infty)\), so its graph is the reflection of that half of \(y=\cosh x\) in \(y=x\).</p>
<svg viewBox="0 0 300 160" width="100%" style="max-width:360px" role="img" aria-label="Sketch of y = inverse cosh x">
<line x1="0" y1="140" x2="300" y2="140" stroke="currentColor" opacity="0.6"/>
<line x1="90" y1="0" x2="90" y2="160" stroke="currentColor" opacity="0.6"/>
<path d="M130.0 140.0 L130.1 137.7 L130.3 135.3 L130.6 133.0 L131.1 130.7 L131.7 128.3 L132.5 126.0 L133.4 123.7 L134.4 121.4 L135.6 119.0 L137.0 116.7 L138.5 114.4 L140.2 112.0 L142.0 109.7 L144.1 107.4 L146.3 105.0 L148.7 102.7 L151.3 100.4 L154.1 98.1 L157.1 95.7 L160.4 93.4 L163.8 91.1 L167.6 88.7 L171.6 86.4 L175.9 84.1 L180.5 81.8 L185.3 79.4 L190.5 77.1 L196.1 74.8 L202.0 72.4 L208.3 70.1 L215.0 67.8 L222.1 65.4 L229.7 63.1 L237.7 60.8 L246.2 58.5 L255.3 56.1 L264.9 53.8 L275.1 51.5 L286.0 49.1 L297.5 46.8" fill="none" stroke="#d9534f" stroke-width="2.5"/>
<circle cx="130" cy="140" r="3" fill="#d9534f"/>
<text x="124" y="155" fill="currentColor" font-size="12">1</text>
<text x="290" y="135" fill="currentColor" font-size="12">x</text>
<text x="96" y="12" fill="currentColor" font-size="12">y</text>
<text x="210" y="60" fill="#d9534f" font-size="13">y = cosh⁻¹x</text>
</svg>
<p>Features: the curve starts at \((1,0)\) with a vertical tangent, is increasing and concave down, and grows without bound (like \(\ln 2x\)). There is no curve for \(x \lt 1\).</p>
<p><strong>Domain:</strong> \([1,\infty)\). <strong>Range:</strong> \([0,\infty)\).</p>`,
      answer: String.raw`Domain \([1,\infty)\), range \([0,\infty)\); curve starts at \((1,0)\) vertically and increases.`
    },
    {
      id: "dec24-5b", kind: "exam", source: "Dec 2024 Q5(b)", paper: "dec24", qnum: 5, part: "b", marks: 2,
      section: "2.5", difficulty: 2,
      stem: "",
      prompt: String.raw`Show that \[\frac{d}{dx}\cosh^{-1}(x)=\frac{1}{\sqrt{x^2-1}}.\]`,
      hints: [String.raw`Write \(x=\cosh y\) and differentiate implicitly.`, String.raw`Express \(\sinh y\) in terms of \(x\) and justify the positive root using \(y\ge0\).`],
      solution: String.raw`<p>Let \(y=\cosh^{-1}x\), so \(x=\cosh y\) with \(y\ge0\). Differentiating with respect to \(x\):
\[1=\sinh y\,\frac{dy}{dx}\quad\Rightarrow\quad\frac{dy}{dx}=\frac1{\sinh y}.\]
From \(\cosh^2y-\sinh^2y=1\): \(\sinh^2y=x^2-1\), so \(\sinh y=\pm\sqrt{x^2-1}\). Since \(y\ge0\), \(\sinh y\ge0\), so take the positive root. Hence
\[\frac{d}{dx}\cosh^{-1}x=\frac1{\sqrt{x^2-1}}\qquad(x \gt 1).\]</p>`,
      answer: String.raw`\(\frac{1}{\sqrt{x^2-1}}\), using \(\sinh y\ge0\) for \(y\ge0\).`
    },
    {
      id: "dec24-5c", kind: "exam", source: "Dec 2024 Q5(c)", paper: "dec24", qnum: 5, part: "c", marks: 5,
      section: "3.3", difficulty: 2,
      stem: "",
      prompt: String.raw`By completing the square and using substitution by a hyperbolic function evaluate the integral \[I=\int\frac{dx}{\sqrt{9x^2+3x+1}}.\]`,
      hints: [String.raw`\(9x^2+3x+1=\left(3x+\frac12\right)^2+\frac34\).`, String.raw`Substitute \(3x+\frac12=\frac{\sqrt3}{2}\sinh u\), so \(3\,dx=\frac{\sqrt3}2\cosh u\,du\).`],
      solution: String.raw`<p><strong>Complete the square</strong> (\(a=9\), \(\sqrt a=3\), \(\frac{b}{2\sqrt a}=\frac36=\frac12\)):
\[9x^2+3x+1=\left(3x+\tfrac12\right)^2+1-\tfrac14=\left(3x+\tfrac12\right)^2+\tfrac34.\]</p>
<p><strong>Substitute</strong> \(3x+\frac12=\frac{\sqrt3}{2}\sinh u\). Then \(3\,dx=\frac{\sqrt3}2\cosh u\,du\), i.e. \(dx=\frac{\sqrt3}{6}\cosh u\,du\), and
\[\sqrt{\tfrac34\sinh^2u+\tfrac34}=\tfrac{\sqrt3}2\sqrt{\sinh^2u+1}=\tfrac{\sqrt3}2\cosh u\quad(\cosh u \gt 0).\]</p>
<p><strong>Integrate:</strong>
\[I=\int\frac{\frac{\sqrt3}{6}\cosh u}{\frac{\sqrt3}{2}\cosh u}\,du=\frac13\int du=\frac u3+C.\]</p>
<p><strong>Back-substitute:</strong> \(\sinh u=\frac{2}{\sqrt3}\left(3x+\frac12\right)=\frac{6x+1}{\sqrt3}\), so
\[I=\frac13\sinh^{-1}\!\left(\frac{6x+1}{\sqrt3}\right)+C=\frac13\ln\!\left(\frac{6x+1}{\sqrt3}+\sqrt{\frac{(6x+1)^2}{3}+1}\right)+C.\]
(The log form simplifies to \(\frac13\ln\left(6x+1+2\sqrt{9x^2+3x+1}\right)+C'\).)</p>`,
      answer: String.raw`\(I=\frac13\sinh^{-1}\left(\frac{6x+1}{\sqrt3}\right)+C\)`
    },
    // ---------------- Exam: May 2025 Q8 ----------------
    {
      id: "may25-8a", kind: "exam", source: "May 2025 Q8(a)", paper: "may25", qnum: 8, part: "a", marks: 2,
      section: "2.2", difficulty: 1,
      stem: "",
      prompt: String.raw`Show that \[2\sinh x\cosh x=\sinh2x.\]`,
      hints: [String.raw`Use the exponential definitions and the difference of two squares.`],
      solution: String.raw`<p>\[2\sinh x\cosh x=2\cdot\frac{e^x-e^{-x}}{2}\cdot\frac{e^x+e^{-x}}{2}=\frac{(e^x-e^{-x})(e^x+e^{-x})}{2}=\frac{e^{2x}-e^{-2x}}{2}=\sinh2x.\ \blacksquare\]</p>`,
      answer: String.raw`Proved via exponentials: \(\frac{(e^x-e^{-x})(e^x+e^{-x})}{2}=\frac{e^{2x}-e^{-2x}}{2}\).`
    },
    {
      id: "may25-8b", kind: "exam", source: "May 2025 Q8(b)", paper: "may25", qnum: 8, part: "b", marks: 3,
      section: "2.5", difficulty: 2,
      stem: "",
      prompt: String.raw`Show that \[\frac{d}{dx}\sinh^{-1}x=\frac{1}{\sqrt{1+x^2}}.\]`,
      hints: [String.raw`\(x=\sinh y\), differentiate implicitly.`, String.raw`\(\cosh y=+\sqrt{1+\sinh^2y}\) because \(\cosh y \gt 0\).`],
      solution: String.raw`<p>Let \(y=\sinh^{-1}x\), so \(x=\sinh y\). Differentiating with respect to \(x\):
\[1=\cosh y\,\frac{dy}{dx}\quad\Rightarrow\quad\frac{dy}{dx}=\frac{1}{\cosh y}.\]
Using \(\cosh^2y=1+\sinh^2y=1+x^2\), and \(\cosh y \gt 0\) for all \(y\), we have \(\cosh y=\sqrt{1+x^2}\). Therefore
\[\frac{d}{dx}\sinh^{-1}x=\frac{1}{\sqrt{1+x^2}}.\ \blacksquare\]
(Alternative: differentiate \(\ln\left(x+\sqrt{x^2+1}\right)\) as in tutorial Q5.)</p>`,
      answer: String.raw`\(\frac{1}{\sqrt{1+x^2}}\), using \(\cosh y=\sqrt{1+\sinh^2 y} \gt 0\).`
    },
    {
      id: "may25-8c", kind: "exam", source: "May 2025 Q8(c)", paper: "may25", qnum: 8, part: "c", marks: 5,
      section: "3.3", difficulty: 2,
      stem: "",
      prompt: String.raw`Evaluate the indefinite integral \[I=\int\frac{dx}{\sqrt{4x^2+4x+5}}.\]`,
      hints: [String.raw`\(4x^2+4x+5=(2x+1)^2+4\).`, String.raw`Substitute \(2x+1=2\sinh u\); then \(dx=\cosh u\,du\).`],
      solution: String.raw`<p><strong>Complete the square:</strong> \(4x^2+4x+5=(2x+1)^2+4\).</p>
<p><strong>Substitute</strong> \(2x+1=2\sinh u\): \(2\,dx=2\cosh u\,du\), so \(dx=\cosh u\,du\), and \(\sqrt{4\sinh^2u+4}=2\cosh u\).</p>
<p>\[I=\int\frac{\cosh u}{2\cosh u}\,du=\frac12\int du=\frac u2+C.\]</p>
<p>Since \(\sinh u=\frac{2x+1}{2}=x+\frac12\):
\[I=\frac12\sinh^{-1}\!\left(x+\tfrac12\right)+C=\frac12\ln\!\left(2x+1+\sqrt{4x^2+4x+5}\right)+C'.\]</p>`,
      answer: String.raw`\(I=\frac12\sinh^{-1}\left(x+\frac12\right)+C\)`
    },
    // ---------------- Exam: Dec 2025 Q3 ----------------
    {
      id: "dec25-3a", kind: "exam", source: "Dec 2025 Q3(a)", paper: "dec25", qnum: 3, part: "a", marks: 1,
      section: "2.2", difficulty: 1,
      stem: "",
      prompt: String.raw`Show that \[\tanh^2(x)=1-\operatorname{sech}^2(x).\]`,
      hints: [String.raw`Divide \(\cosh^2x-\sinh^2x=1\) by \(\cosh^2x\).`],
      solution: String.raw`<p>Start from \(\cosh^2x-\sinh^2x=1\) (from the exponential definitions: \(\frac{e^{2x}+2+e^{-2x}}4-\frac{e^{2x}-2+e^{-2x}}4=1\)). Dividing by \(\cosh^2x\ne0\):
\[1-\tanh^2x=\operatorname{sech}^2x\quad\Longrightarrow\quad\tanh^2x=1-\operatorname{sech}^2x.\ \blacksquare\]</p>`,
      answer: String.raw`Divide \(\cosh^2x-\sinh^2x=1\) by \(\cosh^2x\).`
    },
    {
      id: "dec25-3b", kind: "exam", source: "Dec 2025 Q3(b)", paper: "dec25", qnum: 3, part: "b", marks: 1,
      section: "2.5", difficulty: 1,
      stem: "",
      prompt: String.raw`Calculate \[\frac{d}{dx}\big(\tanh(x)\big),\] and express the result in terms of \(\operatorname{sech}(x)\).`,
      hints: [String.raw`Quotient rule on \(\sinh x/\cosh x\).`],
      solution: String.raw`<p>\[\frac{d}{dx}\frac{\sinh x}{\cosh x}=\frac{\cosh x\cdot\cosh x-\sinh x\cdot\sinh x}{\cosh^2x}=\frac{1}{\cosh^2x}=\operatorname{sech}^2x.\]</p>`,
      answer: String.raw`\(\operatorname{sech}^2(x)\)`
    },
    {
      id: "dec25-3c", kind: "exam", source: "Dec 2025 Q3(c)", paper: "dec25", qnum: 3, part: "c", marks: 5,
      section: "3.4", difficulty: 3,
      stem: "",
      prompt: String.raw`Let \(n\ge2\) be an integer. Using your results from parts (a) and (b) show that \[\int\tanh^n(x)\,dx=-\frac{1}{n-1}\tanh^{n-1}(x)+\int\tanh^{n-2}(x)\,dx.\] Use this formula to calculate \[\int\tanh^5(x)\,dx.\]`,
      hints: [String.raw`\(\tanh^nx=\tanh^{n-2}x\,\tanh^2x=\tanh^{n-2}x\,(1-\operatorname{sech}^2x)\).`, String.raw`\(\int\tanh^{n-2}x\operatorname{sech}^2x\,dx\): substitute \(u=\tanh x\) (by part (b)). For \(n=5\) you finish with \(\int\tanh x\,dx=\ln\cosh x\).`],
      solution: String.raw`<p><strong>Reduction formula.</strong> By (a),
\[\int\tanh^nx\,dx=\int\tanh^{n-2}x\,(1-\operatorname{sech}^2x)\,dx=\int\tanh^{n-2}x\,dx-\int\tanh^{n-2}x\operatorname{sech}^2x\,dx.\]
In the second integral let \(u=\tanh x\); by (b) \(du=\operatorname{sech}^2x\,dx\), so
\[\int\tanh^{n-2}x\operatorname{sech}^2x\,dx=\int u^{n-2}\,du=\frac{u^{n-1}}{n-1}=\frac{\tanh^{n-1}x}{n-1}\quad(n\ge2).\]
Hence \(\int\tanh^nx\,dx=-\frac{1}{n-1}\tanh^{n-1}x+\int\tanh^{n-2}x\,dx\). \(\blacksquare\)</p>
<p><strong>\(n=5\):</strong> \(\int\tanh^5x\,dx=-\frac14\tanh^4x+\int\tanh^3x\,dx\).<br>
\(n=3\): \(\int\tanh^3x\,dx=-\frac12\tanh^2x+\int\tanh x\,dx\).<br>
\(\int\tanh x\,dx=\int\frac{\sinh x}{\cosh x}\,dx=\ln(\cosh x)\).</p>
\[\int\tanh^5x\,dx=-\frac14\tanh^4x-\frac12\tanh^2x+\ln(\cosh x)+C.\]`,
      answer: String.raw`\(\int\tanh^5x\,dx=-\frac14\tanh^4x-\frac12\tanh^2x+\ln(\cosh x)+C\)`
    },
    {
      id: "dec25-3d", kind: "exam", source: "Dec 2025 Q3(d)", paper: "dec25", qnum: 3, part: "d", marks: 2,
      section: "2.4", difficulty: 2,
      stem: "",
      prompt: String.raw`Using the definition of hyperbolic functions in terms of exponential functions, find an expression for the inverse hyperbolic secant function, \(\operatorname{sech}^{-1}(x)\), in terms of the natural logarithm.`,
      hints: [String.raw`\(x=\operatorname{sech}y=\frac{2}{e^y+e^{-y}}\), with \(0 \lt x\le1\) and (principal branch) \(y\ge0\).`, String.raw`Quadratic: \(x e^{2y}-2e^y+x=0\). The roots multiply to 1; \(y\ge0\) needs the larger one.`],
      solution: String.raw`<p>\(\operatorname{sech}\) restricted to \([0,\infty)\) maps onto \((0,1]\), so \(\operatorname{sech}^{-1}:(0,1]\to[0,\infty)\). Let \(y=\operatorname{sech}^{-1}x\), so
\[x=\frac{2}{e^y+e^{-y}}\ \Rightarrow\ x(e^y+e^{-y})=2\ \Rightarrow\ x(e^y)^2-2e^y+x=0.\]
Quadratic formula: \(e^y=\frac{2\pm\sqrt{4-4x^2}}{2x}=\frac{1\pm\sqrt{1-x^2}}{x}\).</p>
<p>Both roots are positive and their product is \(1\); since \(y\ge0\) we need \(e^y\ge1\), the larger root. Hence
\[\operatorname{sech}^{-1}x=\ln\!\left(\frac{1+\sqrt{1-x^2}}{x}\right),\qquad0 \lt x\le1.\]</p>`,
      answer: String.raw`\(\operatorname{sech}^{-1}x=\ln\left(\frac{1+\sqrt{1-x^2}}{x}\right)\), \(0 \lt x\le1\)`
    },
    {
      id: "dec25-3e", kind: "exam", source: "Dec 2025 Q3(e)", paper: "dec25", qnum: 3, part: "e", marks: 2,
      section: "2.5", difficulty: 2,
      stem: "",
      prompt: String.raw`Find the derivative of the inverse hyperbolic secant function, \(\operatorname{sech}^{-1}(x)\).`,
      hints: [String.raw`\(x=\operatorname{sech}y\Rightarrow1=-\operatorname{sech}y\tanh y\,\frac{dy}{dx}\).`, String.raw`\(\tanh y=+\sqrt{1-\operatorname{sech}^2y}=\sqrt{1-x^2}\) since \(y\ge0\).`],
      solution: String.raw`<p>Let \(y=\operatorname{sech}^{-1}x\), so \(x=\operatorname{sech}y\) with \(y\ge0\). Differentiating with respect to \(x\):
\[1=-\operatorname{sech}y\tanh y\,\frac{dy}{dx}\quad\Rightarrow\quad\frac{dy}{dx}=-\frac{1}{\operatorname{sech}y\tanh y}.\]
Now \(\operatorname{sech}y=x\) and \(\tanh^2y=1-\operatorname{sech}^2y=1-x^2\) (part (a)); since \(y\ge0\), \(\tanh y\ge0\), so \(\tanh y=\sqrt{1-x^2}\). Therefore
\[\frac{d}{dx}\operatorname{sech}^{-1}x=-\frac{1}{x\sqrt{1-x^2}},\qquad0 \lt x \lt 1.\]
(Check by differentiating (d): \(\frac{d}{dx}\left[\ln(1+\sqrt{1-x^2})-\ln x\right]=\frac{-x/\sqrt{1-x^2}}{1+\sqrt{1-x^2}}-\frac1x\), which simplifies to the same thing.)</p>`,
      answer: String.raw`\(-\frac{1}{x\sqrt{1-x^2}}\)`
    },
    // ---------------- Drills ----------------
    {
      id: "hyp-d1", kind: "drill", source: "Drill (exam style)", paper: null, qnum: null, part: null, marks: null,
      section: "2.3", difficulty: 2,
      stem: "",
      prompt: String.raw`Solve \(4\cosh x+\sinh x=4\), giving exact answers.`,
      hints: [String.raw`LHS \(=\frac{5e^x+3e^{-x}}{2}\).`, String.raw`Quadratic in \(e^x\): \(5e^{2x}-8e^x+3=0\).`],
      solution: String.raw`<p>\(4\cosh x+\sinh x=2(e^x+e^{-x})+\frac{e^x-e^{-x}}2=\frac{5e^x+3e^{-x}}{2}\). So \(5e^x+3e^{-x}=8\); multiply by \(e^x\): \(5e^{2x}-8e^x+3=0\), i.e. \((5e^x-3)(e^x-1)=0\).</p>
<p>\(e^x=1\) or \(e^x=\frac35\), both positive. So \(x=0\) or \(x=\ln\frac35\).</p>`,
      answer: String.raw`\(x=0\) or \(x=\ln\frac35\)`
    },
    {
      id: "hyp-d2", kind: "drill", source: "Drill (exam style)", paper: null, qnum: null, part: null, marks: null,
      section: "2.4", difficulty: 2,
      stem: "",
      prompt: String.raw`Using the exponential definition of \(\tanh\), show that \(\tanh^{-1}x=\frac12\ln\left(\frac{1+x}{1-x}\right)\) for \(|x| \lt 1\).`,
      hints: [String.raw`\(x=\frac{e^{2y}-1}{e^{2y}+1}\) after multiplying top and bottom by \(e^y\).`],
      solution: String.raw`<p>Let \(y=\tanh^{-1}x\), so \(x=\frac{e^y-e^{-y}}{e^y+e^{-y}}=\frac{e^{2y}-1}{e^{2y}+1}\). Then \(xe^{2y}+x=e^{2y}-1\), so \(e^{2y}(1-x)=1+x\) and \(e^{2y}=\frac{1+x}{1-x}\), which is positive for \(|x| \lt 1\). Taking logs: \(2y=\ln\frac{1+x}{1-x}\), so \(\tanh^{-1}x=\frac12\ln\frac{1+x}{1-x}\).</p>`,
      answer: String.raw`\(\tanh^{-1}x=\frac12\ln\frac{1+x}{1-x}\)`
    },
    {
      id: "hyp-d3", kind: "drill", source: "Drill (exam style)", paper: null, qnum: null, part: null, marks: null,
      section: "3.3", difficulty: 2,
      stem: "",
      prompt: String.raw`By completing the square and using a hyperbolic substitution, evaluate \[\int_{-2}^{2}\frac{dx}{\sqrt{x^2+4x+13}}.\]`,
      hints: [String.raw`\(x^2+4x+13=(x+2)^2+9\); let \(x+2=3\sinh u\).`, String.raw`New limits: \(u=0\) and \(u=\sinh^{-1}\frac43\).`],
      solution: String.raw`<p>\(x^2+4x+13=(x+2)^2+9\). Let \(x+2=3\sinh u\): \(dx=3\cosh u\,du\), root \(=3\cosh u\), integrand becomes \(du\). Limits: \(x=-2\Rightarrow u=0\); \(x=2\Rightarrow\sinh u=\frac43\Rightarrow u=\ln\!\left(\frac43+\sqrt{\frac{16}9+1}\right)=\ln\!\left(\frac43+\frac53\right)=\ln3\).</p>
<p>\(\int_0^{\ln3}du=\ln3\).</p>`,
      answer: String.raw`\(\ln 3\approx1.0986\)`
    },
    {
      id: "hyp-d4", kind: "drill", source: "Drill (exam style)", paper: null, qnum: null, part: null, marks: null,
      section: "3.4", difficulty: 3,
      stem: "",
      prompt: String.raw`Show that \(I_n=\int\sinh^nx\,dx\) satisfies \(I_n=\frac1n\sinh^{n-1}x\cosh x-\frac{n-1}{n}I_{n-2}\) for \(n\ge2\), and hence find \(\int\sinh^4x\,dx\).`,
      hints: [String.raw`\(u=\sinh^{n-1}x\), \(v'=\sinh x\) (\(v=\cosh x\)).`, String.raw`Replace \(\cosh^2x\) by \(1+\sinh^2x\) — note the sign differs from the \(\cos^n\) case.`],
      solution: String.raw`<p>With \(u=\sinh^{n-1}x\), \(v'=\sinh x\): \(u'=(n-1)\sinh^{n-2}x\cosh x\), \(v=\cosh x\).
\[I_n=\sinh^{n-1}x\cosh x-(n-1)\int\sinh^{n-2}x\cosh^2x\,dx=\sinh^{n-1}x\cosh x-(n-1)(I_{n-2}+I_n),\]
using \(\cosh^2x=1+\sinh^2x\). So \(nI_n=\sinh^{n-1}x\cosh x-(n-1)I_{n-2}\), giving the formula.</p>
<p>\(I_2=\frac12\sinh x\cosh x-\frac12x\); \(I_4=\frac14\sinh^3x\cosh x-\frac34I_2\). Hence
\[\int\sinh^4x\,dx=\frac14\sinh^3x\cosh x-\frac38\sinh x\cosh x+\frac38x+C.\]</p>`,
      answer: String.raw`\(\frac14\sinh^3x\cosh x-\frac38\sinh x\cosh x+\frac38x+C\)`
    }
  ]
});
