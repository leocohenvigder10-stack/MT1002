registerTopic({
  id: 8,
  slug: "odes",
  title: "Ordinary Differential Equations",
  short: "ODEs",
  notesFile: "MT1002LimitsODEsLectureNotes.pdf",
  intro: String.raw`<p>The second half of the Limits and Differential Equations notes (Chapters 2 and 3) teaches you to solve three kinds of ordinary differential equation: first-order <em>separable</em> equations, first-order <em>linear</em> equations (by an integrating factor), and second-order <em>linear equations with constant coefficients</em> (complementary function plus particular integral, then initial conditions). Every past paper has a short first-order question worth 3–4 marks and a long second-order question worth 9 marks, so this topic is worth roughly an eighth of the paper and is among the most predictable marks available.</p>`,
  examFocus: [
    String.raw`<strong>A 9-mark second-order constant-coefficient ODE on every paper</strong>: Dec 24 Q8 (\(y''+3y'+2y=e^x\), real roots, with ICs), May 25 Q7 (\(y''-10y'+25y=e^{5x}\), repeated root <em>and</em> RHS in the CF, so trial \(ax^2e^{5x}\); general solution only), Dec 25 Q6 (\(y''-2y'+5y=4e^{3x}\), complex roots, with ICs). Each time the right-hand side is an exponential.`,
    String.raw`<strong>A 3–4 mark first-order ODE with a condition</strong>: Dec 24 Q7(b) and May 25 Q6(b) are separable; Dec 25 Q5(b) is linear (\(xy'+y\) is an exact derivative, integrating factor). Always finish by applying the condition and giving \(y\) explicitly if possible.`,
    String.raw`Marks are lost for: forgetting the constant of integration, applying initial conditions to the CF before adding the PI, using a trial function that is already in the CF, and arithmetic slips when differentiating products such as \(e^{x}\cos 2x\).`
  ],
  sections: [
    {
      id: "8.1",
      title: "Differential equations, order and solutions",
      html: String.raw`<p>A <strong>differential equation</strong> is an equation that contains derivatives. For example, if \(y=2x^2+x+6\) then \(\frac{dy}{dx}=4x+1\); the second equation tells us the rate at which \(y\) changes with \(x\) (the gradient at each point): at \(x=0\) the gradient is 1, at \(x=1\) it is 5.</p>
<div class="defn"><h4>Definition 2.1 (ODE)</h4><p>A <strong>differential equation</strong> is an equation which contains derivatives. An <strong>ordinary differential equation (ODE)</strong> contains only functions of a single variable. All equations in this course are ODEs. We write \(y'=\frac{dy}{dx}\), \(y''=\frac{d^2y}{dx^2}\). So \(\frac{dy}{dx}=\frac{y}{x}\iff xy'-y=0\) and \(\frac{dy}{dx}=\frac{x}{y}\iff yy'=x\).</p></div>
<div class="defn"><h4>Definition 2.2 (Order)</h4><p>The <strong>order</strong> of a differential equation is the order of the highest derivative appearing in it.</p>
<ul><li>\(\frac{dy}{dx}=4x+1\) is first order.</li><li>\(\frac{d^2y}{dx^2}-3\frac{dy}{dx}+2y=0\) is second order.</li><li>\(\frac{d^3y}{dx^3}-y\frac{dy}{dx}+y^2=0\) is third order.</li></ul></div>
<p>To <strong>solve</strong> a differential equation we reverse the differentiation, i.e. integrate:</p>
\[\frac{dy}{dx}=4x+1\ \Longrightarrow\ \int dy=\int(4x+1)\,dx\ \Longrightarrow\ y=2x^2+x+C.\]
<div class="defn"><h4>General and particular solutions</h4><p>The solution containing the arbitrary constant(s) is the <strong>general solution</strong>. If extra conditions are imposed (e.g. the curve passes through a given point), the constants are fixed and we obtain a <strong>particular solution</strong>. Above, requiring the curve to pass through \((0,6)\) forces \(6=0+0+C\), so \(C=6\) and \(y=2x^2+x+6\).</p></div>
<div class="thm"><h4>Counting constants</h4><p>The general solution of a first-order ODE contains exactly <strong>one</strong> arbitrary constant; a second-order ODE has <strong>two</strong>; in general an \(n\)th-order ODE has \(n\). You therefore need one condition per constant to get a particular solution.</p></div>`
    },
    {
      id: "8.2",
      title: "Direction fields",
      html: String.raw`<p>A <strong>direction field</strong> lets you see what solutions look like without solving the equation. For \(\frac{dy}{dx}=f(x,y)\), at each point \((x,y)\) draw a short line segment with gradient \(f(x,y)\).</p>
<div class="example"><h4>Example: \(\frac{dy}{dx}=\frac{x}{y}\)</h4><p>Compute the gradient at some points.</p><div class="working"><ul><li>At \((1,1)\) the gradient is 1; at \((1,2)\) it is \(\tfrac12\); at \((1,4)\) it is \(\tfrac14\).</li><li>Whenever \(x=0\) (and \(y\neq0\)) the gradient is 0: horizontal segments on the \(y\)-axis.</li><li>When \(y=0\) the gradient is infinite: vertical segments on the \(x\)-axis. At \((0,0)\) the expression is \(\tfrac00\), so there is no gradient.</li></ul><p>Following the arrows from any starting point traces a curve (a <strong>trajectory</strong>), which is one solution. The picture suggests solutions are hyperbola-like curves lying between the asymptotes \(y=\pm x\). Indeed (Section 8.3) the solutions are \(y^2-x^2=A\).</p></div></div>
<p>Direction fields are for understanding only; the exam questions ask you to solve equations exactly.</p>`
    },
    {
      id: "8.3",
      title: "First-order separable equations",
      html: String.raw`<p>Differentiating \(y^2+2y+2=x^2+2\cosh x\) implicitly gives \(2(y+1)\frac{dy}{dx}=2(x+\sinh x)\), i.e. \(\frac{dy}{dx}=\frac{x+\sinh x}{y+1}\). Reversing the process, we put all the \(y\)'s on one side and all the \(x\)'s on the other and integrate:</p>
\[\int (y+1)\,dy=\int (x+\sinh x)\,dx\ \Longrightarrow\ \tfrac12 y^2+y=\tfrac12x^2+\cosh x+C.\]
<p>Choosing \(C=-1\) recovers the original equation.</p>
<div class="defn"><h4>Definition 2.3 (Separable)</h4><p>A first-order ODE that can be split into \(y\) terms on one side and \(x\) terms on the other is <strong>separable</strong>. It can be written
\[\frac{dy}{dx}=\frac{f(x)}{g(y)}\quad\text{and is solved by}\quad \int g(y)\,dy=\int f(x)\,dx.\]</p></div>
<div class="method"><h4>Method: separable equations</h4><ol>
<li>Rearrange to the form \(g(y)\,\frac{dy}{dx}=f(x)\) (divide/multiply so that every \(y\) is with \(dy\) and every \(x\) is with \(dx\)).</li>
<li>Integrate both sides; write <strong>one</strong> constant of integration, on the \(x\) side.</li>
<li>If a condition is given, substitute it now to find \(C\).</li>
<li>Rearrange to \(y=\dots\) if possible (otherwise leave an implicit relation). Tidy constants, e.g. \(\ln|y|=\ln|x|+C\Rightarrow y=Ax\) with \(A=\pm e^C\).</li></ol></div>
<div class="example"><h4>Example 2.1</h4><p>Solve \(\frac{dy}{dx}=\frac{x}{y}\).</p><div class="working">\(\int y\,dy=\int x\,dx\Rightarrow \tfrac12y^2=\tfrac12x^2+C\Rightarrow y^2-x^2=A\) where \(A=2C\); equivalently \(y=\pm\sqrt{x^2+A}\).</div></div>
<div class="example"><h4>Example 2.2</h4><p>Solve \(\frac{dy}{dx}=\frac{y}{x}\).</p><div class="working">\(\int\frac{dy}{y}=\int\frac{dx}{x}\Rightarrow \ln y=\ln x+C\Rightarrow y=e^{\ln x}e^{C}=Ax\), with \(A=e^C\).</div></div>
<div class="example"><h4>Example 2.3</h4><p>Solve \(y\sqrt{1+x^2}\,\frac{dy}{dx}=x\sqrt{1+y^2}\).</p><div class="working">Separate: \(\int\frac{y}{\sqrt{1+y^2}}\,dy=\int\frac{x}{\sqrt{1+x^2}}\,dx\). With \(u=1+y^2\) (\(du=2y\,dy\)) and \(v=1+x^2\) (\(dv=2x\,dx\)) both integrals are \(\int\frac{1}{2\sqrt u}du=\sqrt u\), so
\[\sqrt{1+y^2}=\sqrt{1+x^2}+C.\]
Unless \(C=0\) this does not simplify further.</div></div>
<div class="example"><h4>Example 2.4</h4><p>Solve \(xyy'=1+y^2\).</p><div class="working">\(\int\frac{y}{1+y^2}dy=\int\frac{dx}{x}\Rightarrow\tfrac12\ln(1+y^2)=\ln x+C\Rightarrow \ln(1+y^2)=\ln(Ax^2)\) with \(A=e^{2C}\). Hence \(1+y^2=Ax^2\), i.e. \(y^2=Ax^2-1\).</div></div>
<div class="example"><h4>Example 2.5 (with a condition)</h4><p>Find the solution of \(y'=(2x+1)e^{-y}\) with \(y(0)=1\).</p><div class="working">\(\int e^{y}dy=\int(2x+1)dx\Rightarrow e^y=x^2+x+C\). At \(x=0,y=1\): \(e=C\). So \(e^y=x^2+x+e\) and \(y=\ln(x^2+x+e)\). Since \(x^2+x+e=(x+\tfrac12)^2+(e-\tfrac14) \gt 0\), the solution is valid for all real \(x\).</div></div>
<div class="pitfall"><h4>Common mistakes</h4><ul><li>Adding a constant to both sides (only one is needed).</li><li>Fixing the constant before integrating, or applying the condition to only one side.</li><li>Dividing by \(y\) silently loses the solution \(y=0\); this is not penalised in MT1002 but be aware.</li><li>Writing \(\ln y=\ln x+C\Rightarrow y=x+e^C\). Exponentiate properly: \(y=e^{C}x\).</li></ul></div>
<div class="aside"><h4>Not in the notes, but needed: integrals that keep appearing</h4><p>\(\int\cosh x\sinh x\,dx=\tfrac12\sinh^2x\) (substitute \(u=\sinh x\)); \(\int\frac{1}{1+y^2}dy=\tan^{-1}y\); \(\int \sec^2x\,dx=\tan x\); \(\int\frac{dy}{y^2}=-\frac1y\); \(\int\frac{x}{1+x^2}dx=\tfrac12\ln(1+x^2)\).</p></div>`
    },
    {
      id: "8.4",
      title: "Linearity",
      html: String.raw`<p>Not every first-order ODE is separable: \(\frac{dy}{dx}+y\cot x=1\) cannot be separated. It is, however, <em>linear</em>, and linear equations have their own method.</p>
<div class="defn"><h4>Definition 2.4 (Linear)</h4><p>Write the ODE as \(L(y)=f(x)\) where \(L\) is a differential operator. The operator (and the ODE) is <strong>linear</strong> if, for constants \(A,B\),
\[L(Ay_1+By_2)=AL(y_1)+BL(y_2).\]</p></div>
<p>Every <strong>first-order linear</strong> ODE has the form
\[a(x)\frac{dy}{dx}+b(x)y=f(x),\qquad a(x)\neq0,\]
and every <strong>second-order linear</strong> ODE has the form
\[a(x)\frac{d^2y}{dx^2}+b(x)\frac{dy}{dx}+c(x)y=f(x).\]
The key point: \(y\) and its derivatives appear only to the first power, never multiplied together, never inside functions like \(e^y\) or \(y^2\).</p>
<div class="example"><h4>Checking linearity of \(L(y)=a(x)y'+b(x)y\)</h4><div class="working">\[L(Ay_1+By_2)=a(x)(Ay_1'+By_2')+b(x)(Ay_1+By_2)=A\big(a y_1'+b y_1\big)+B\big(a y_2'+b y_2\big)=AL(y_1)+BL(y_2).\]</div></div>
<div class="thm"><h4>Superposition</h4><p>If \(y_1\) and \(y_2\) solve a linear homogeneous equation \(L(y)=0\), then so does \(Ay_1+By_2\) for any constants \(A,B\). This is what lets us build general solutions of second-order equations from two separate pieces (Section 8.7).</p></div>`
    },
    {
      id: "8.5",
      title: "First-order linear equations: the integrating factor",
      html: String.raw`<p>The idea: multiply the equation by a function that turns the left-hand side into the derivative of a product, then integrate. For instance \(\frac{d}{dx}(y\sin x)=\sin x\,y'+y\cos x\), so multiplying \(y'+y\cot x=1\) by \(\sin x\) gives
\[\frac{d}{dx}(y\sin x)=\sin x\ \Rightarrow\ y\sin x=-\cos x+C\ \Rightarrow\ y=-\cot x+C\operatorname{cosec}x.\]</p>
<div class="thm"><h4>Integrating factor</h4><p>Divide by \(a(x)\) to get the <strong>standard form</strong>
\[\frac{dy}{dx}+p(x)y=q(x),\qquad p=\frac{b}{a},\ q=\frac{f}{a}.\]
The <strong>integrating factor</strong> is \(I(x)=\exp\left\{\int p(x)\,dx\right\}\). Because \(I'=pI\),
\[\frac{d}{dx}\big(yI\big)=I\left(\frac{dy}{dx}+py\right)=Iq,\]
and so
\[y=\frac{1}{I(x)}\int I(x)q(x)\,dx+\frac{C}{I(x)}.\]</p></div>
<div class="method"><h4>Method: integrating factor (three steps)</h4><ol>
<li><strong>Standard form.</strong> Divide by the coefficient of \(y'\) so that \(y'\) has coefficient 1. Read off \(p(x)\) and \(q(x)\), <em>including signs</em>.</li>
<li><strong>Integrating factor.</strong> \(I=e^{\int p\,dx}\) (no constant needed; simplify \(e^{\ln g}=g\)).</li>
<li><strong>Multiply and integrate.</strong> The LHS becomes \(\frac{d}{dx}(Iy)\). Integrate: \(Iy=\int Iq\,dx+C\). Divide by \(I\) (divide the \(C\) too!). Then apply any condition.</li></ol>
<p>Check: differentiating \(Iy\) should give back \(I\times\)(the LHS of the standard form).</p></div>
<div class="example"><h4>Example 2.6</h4><p>Solve \(y'+y=e^{-x}\).</p><div class="working">\(I=e^{\int1dx}=e^x\). Then \(\frac{d}{dx}(e^xy)=e^xe^{-x}=1\), so \(e^xy=x+C\) and \(y=xe^{-x}+Ce^{-x}\).</div></div>
<div class="example"><h4>Example 2.7</h4><p>Solve \((1+x^2)y'+xy=x\sqrt{1+x^2}\) with \(y(0)=\tfrac12\).</p><div class="working">Standard form: \(y'+\frac{x}{1+x^2}y=\frac{x}{\sqrt{1+x^2}}\). \(I=\exp\left\{\tfrac12\ln(1+x^2)\right\}=\sqrt{1+x^2}\). Then \(\frac{d}{dx}\left(\sqrt{1+x^2}\,y\right)=x\), so \(\sqrt{1+x^2}\,y=\tfrac12x^2+C\). At \(x=0\): \(C=\tfrac12\). Hence \(y=\dfrac{x^2+1}{2\sqrt{1+x^2}}=\tfrac12\sqrt{1+x^2}\).</div></div>
<div class="example"><h4>Example 2.8</h4><p>Solve \(xy'-2y=x^2\), \(y(1)=1\).</p><div class="working">Standard form \(y'-\frac2xy=x\), so \(p=-\frac2x\), \(I=e^{-2\ln x}=\frac1{x^2}\). Then \(\frac{d}{dx}\left(\frac{y}{x^2}\right)=\frac1x\Rightarrow \frac{y}{x^2}=\ln x+C\). At \(x=1\): \(C=1\). So \(y=x^2(\ln x+1)\).</div></div>
<div class="example"><h4>Example 2.9</h4><p>Solve \((1+x^2)y'-(1+x^2)y=e^x\), \(y(0)=3\).</p><div class="working">\(y'-y=\frac{e^x}{1+x^2}\), \(I=e^{-x}\). \(\frac{d}{dx}(ye^{-x})=\frac{1}{1+x^2}\Rightarrow ye^{-x}=\tan^{-1}x+C\). \(y(0)=3\Rightarrow C=3\), so \(y=e^x(\tan^{-1}x+3)\).</div></div>
<div class="example"><h4>Example 2.10</h4><p>Find the general solution of \(y'+4y=x\).</p><div class="working">\(I=e^{4x}\); \(\frac{d}{dx}(e^{4x}y)=xe^{4x}\). By parts, \(\int xe^{4x}dx=\frac{xe^{4x}}4-\frac{e^{4x}}{16}+C\). So \(y=\frac x4-\frac1{16}+Ce^{-4x}\).</div></div>
<div class="pitfall"><h4>Common mistakes</h4><ul><li>Not dividing through first: in \(xy'+y=\dots\) the coefficient of \(y'\) is \(x\), so \(p=\frac1x\), not 1.</li><li>Sign of \(p\): for \(y'-\frac2xy\), \(p=-\frac2x\) and \(I=x^{-2}\).</li><li>Forgetting to divide the constant: \(Iy=F(x)+C\Rightarrow y=\frac{F(x)}{I}+\frac{C}{I}\), not \(\frac{F}{I}+C\).</li><li>Spotting an exact derivative saves time: \(xy'+y=\frac{d}{dx}(xy)\) (Dec 2025 Q5(b), Tutorial 7(e)).</li></ul></div>`
    },
    {
      id: "8.6",
      title: "Applications of first-order equations",
      html: String.raw`<p>These are included in the notes for interest; they show how first-order ODEs model real systems. They are not examined as applications, but they are good practice.</p>
<ul>
<li><strong>Foxes and rabbits:</strong> \(\frac{dr}{dt}=ar-bf(t)\). Linear in \(r\); integrating factor \(e^{-at}\) gives \(r=e^{at}\left(C-\int e^{-at}bf(t)\,dt\right)\).</li>
<li><strong>Newton cooling (fridge):</strong> \(\frac{dT}{dt}=-k(T-T_f)\). With \(T_f\) constant this is both separable and linear: \(T=T_f+Ce^{-kt}\).</li>
<li><strong>Falling object with air resistance:</strong> \(m\frac{dv}{dt}=mg-kv^2\). Not linear but separable; the solution tends to the <strong>terminal velocity</strong> \(v=\sqrt{mg/k}\), where \(\frac{dv}{dt}=0\) (e.g. \(m=1,g=10,k=2.5\) gives \(v\to2\)). Explicitly \(v=\sqrt{\tfrac{mg}{k}}\tanh\left(\sqrt{\tfrac{kg}{m}}\,t+C\right)\) for an object starting below terminal velocity.</li>
</ul>`
    },
    {
      id: "8.7",
      title: "Second-order linear ODEs: CF + PI",
      html: String.raw`<p>We consider only second-order linear ODEs with <strong>constant coefficients</strong>:
\[a\frac{d^2y}{dx^2}+b\frac{dy}{dx}+cy=f(x),\qquad a,b,c\ \text{constants},\ a\neq0.\]</p>
<p>Motivation from first order: \(y'+2y=3\) has solution \(y=\tfrac32+Ce^{-2x}\). The term \(Ce^{-2x}\) solves \(y'+2y=0\) and carries the constant; the term \(\tfrac32\) is one particular solution of the full equation. Second-order equations split the same way.</p>
<div class="defn"><h4>Definition 3.1 (Homogeneous)</h4><p>The equation is <strong>homogeneous</strong> if \(f(x)=0\), and <strong>inhomogeneous</strong> if \(f(x)\neq0\).</p></div>
<div class="defn"><h4>Definition 3.2 (CF and PI)</h4><ol>
<li>The <strong>complementary function</strong> \(y_{CF}\) is the general solution of the homogeneous equation \(ay''+by'+cy=0\). It contains two independent solutions: \(y_{CF}=Ay_1(x)+By_2(x)\).</li>
<li>The <strong>particular integral</strong> \(y_{PI}\) is <em>any one</em> solution of the full equation \(ay''+by'+cy=f(x)\). It contains no arbitrary constants.</li></ol>
<p>By linearity, the <strong>general solution</strong> is
\[y_{GS}=y_{CF}+y_{PI}.\]</p></div>
<div class="thm"><h4>Two constants</h4><p>The general solution of a second-order ODE always contains exactly two arbitrary constants, and both live in the CF.</p></div>`
    },
    {
      id: "8.8",
      title: "The homogeneous equation: three root cases",
      html: String.raw`<p>To solve \(ay''+by'+cy=0\), try \(y=e^{mx}\). Then \(y'=me^{mx}\), \(y''=m^2e^{mx}\) and
\[e^{mx}(am^2+bm+c)=0.\]
Since \(e^{mx} \gt 0\), we need the <strong>characteristic (auxiliary) equation</strong>
\[am^2+bm+c=0.\]
Read it straight off the ODE: \(y''\to m^2\), \(y'\to m\), \(y\to1\).</p>
<div class="thm"><h4>Case 1: real distinct roots (\(b^2 \gt 4ac\))</h4><p>Roots \(m_1\neq m_2\): \(\quad y_{CF}=Ae^{m_1x}+Be^{m_2x}.\)</p></div>
<div class="example"><h4>Examples 3.2–3.5</h4><div class="working"><ul>
<li>\(y''-9y'+20y=0\): \(m^2-9m+20=(m-4)(m-5)=0\), so \(y=Ae^{4x}+Be^{5x}\).</li>
<li>\(y''+4y'+3y=0\): \((m+1)(m+3)=0\), so \(y=Ae^{-3x}+Be^{-x}\).</li>
<li>\(y''+2y'=0\): \(m(m+2)=0\), so \(m=0,-2\) and \(y=A+Be^{-2x}\) (since \(e^{0x}=1\)).</li>
<li>\(y''-25y=0\): \(m=\pm5\), \(y=Ae^{5x}+Be^{-5x}\). Note \(\sinh5x\) and \(\cosh5x\) are also solutions, but they are combinations of \(e^{\pm5x}\), so \(y=A\cosh5x+B\sinh5x\) is an equivalent general solution. You need exactly two <em>independent</em> solutions.</li></ul></div></div>
<div class="thm"><h4>Case 2: complex roots (\(b^2 \lt 4ac\))</h4><p>Roots \(m=\alpha\pm\beta i\): \(\quad y_{CF}=e^{\alpha x}\left(A\cos\beta x+B\sin\beta x\right).\)</p></div>
<p><em>Why:</em> for \(y''+2y'+2y=0\), \(m=-1\pm i\) and formally \(y=Ae^{(-1+i)x}+Be^{(-1-i)x}=e^{-x}(Ae^{ix}+Be^{-ix})\). Using \(e^{i\theta}=\cos\theta+i\sin\theta\), this is \(e^{-x}\big((A+B)\cos x+i(A-B)\sin x\big)\). Because \(A,B\) are complex conjugates, \(C=A+B\) and \(D=i(A-B)\) are real, giving \(y=e^{-x}(C\cos x+D\sin x)\).</p>
<div class="example"><h4>Examples 3.7–3.9</h4><div class="working"><ul>
<li>\(y''+y'+2y=0\): \(m=-\tfrac12\pm\tfrac{\sqrt7}{2}i\), \(y=e^{-x/2}\left(A\cos\tfrac{\sqrt7x}{2}+B\sin\tfrac{\sqrt7x}{2}\right)\).</li>
<li>\(y''+2y'+3y=0\): \(m=-1\pm\sqrt2 i\), \(y=e^{-x}(A\cos\sqrt2x+B\sin\sqrt2x)\).</li>
<li>\(y''+y=0\): \(m=\pm i\) (\(\alpha=0\)), \(y=A\cos x+B\sin x\). Purely imaginary roots give no exponential.</li></ul></div></div>
<div class="thm"><h4>Case 3: repeated root (\(b^2=4ac\))</h4><p>Root \(m=-\frac{b}{2a}\) (twice): \(\quad y_{CF}=(A+Bx)e^{mx}.\)</p></div>
<p><em>Why:</em> try \(y=u(x)e^{mx}\). Substituting gives \((am^2+bm+c)ue^{mx}+(2am+b)u'e^{mx}+au''e^{mx}=0\). Both brackets vanish for a repeated root (the root of the quadratic and of its derivative \(2am+b\)), leaving \(u''=0\), so \(u=A+Bx\). The new independent solution is \(xe^{mx}\).</p>
<div class="example"><h4>Examples 3.10–3.11</h4><div class="working"><ul><li>\(y''-2y'+y=0\): \((m-1)^2=0\), \(y=(A+Bx)e^x\).</li><li>\(y''+10y'+25y=0\): \((m+5)^2=0\), \(y=(A+Bx)e^{-5x}\).</li></ul></div></div>
<div class="method"><h4>Summary (Section 3.3)</h4><table>
<tr><th>Roots of \(am^2+bm+c=0\)</th><th>Complementary function</th><th>Example</th></tr>
<tr><td>Real distinct \(m_1,m_2\) (\(b^2 \gt 4ac\))</td><td>\(Ae^{m_1x}+Be^{m_2x}\)</td><td>\(y''-y'-6y=0\): \(Ae^{-2x}+Be^{3x}\)</td></tr>
<tr><td>Complex \(\alpha\pm\beta i\) (\(b^2 \lt 4ac\))</td><td>\(e^{\alpha x}(A\cos\beta x+B\sin\beta x)\)</td><td>\(y''+2y'+4y=0\): \(e^{-x}(A\cos\sqrt3x+B\sin\sqrt3x)\)</td></tr>
<tr><td>Repeated \(m\) (\(b^2=4ac\))</td><td>\((A+Bx)e^{mx}\)</td><td>\(y''+4y'+4y=0\): \((A+Bx)e^{-2x}\)</td></tr></table></div>
<div class="pitfall"><h4>Common mistakes</h4><ul><li>Complex case: writing \(e^{\beta x}\) or using \(\beta i\) inside the cosine. Only the real part \(\alpha\) goes in the exponential; \(\beta\) (a positive real number) goes inside \(\cos\) and \(\sin\).</li><li>Repeated case: writing \(Ae^{mx}+Be^{mx}\), which is really only one constant.</li><li>Quadratic formula slips: for \(m^2-2m+5=0\), \(m=\frac{2\pm\sqrt{4-20}}{2}=1\pm2i\).</li></ul></div>`
    },
    {
      id: "8.9",
      title: "The inhomogeneous equation: particular integrals",
      html: String.raw`<p>For \(ay''+by'+cy=f(x)\): (1) find the CF (ignore \(f\)); (2) find <em>any</em> solution of the full equation, the PI; (3) add: \(y_{GS}=y_{CF}+y_{PI}\). The PI is found by guessing a <strong>trial function</strong> of the same shape as \(f(x)\) with unknown coefficients, substituting, and equating coefficients.</p>
<div class="method"><h4>Trial functions for the PI</h4><table>
<tr><th>\(f(x)\)</th><th>Try \(y_{PI}=\)</th></tr>
<tr><td>constant</td><td>\(a\)</td></tr>
<tr><td>\(x\) (or any linear polynomial)</td><td>\(ax+b\)</td></tr>
<tr><td>\(x^2\) (or any quadratic)</td><td>\(ax^2+bx+c\)</td></tr>
<tr><td>\(\cos\alpha x\) or \(\sin\alpha x\)</td><td>\(a\cos\alpha x+b\sin\alpha x\) (<em>both</em> terms)</td></tr>
<tr><td>\(e^{\alpha x}\)</td><td>\(ae^{\alpha x}\)</td></tr></table>
<p><strong>If the trial function already appears in the CF</strong>, it gives zero when substituted, so it cannot work. Then:</p><ul>
<li>if \(e^{\alpha x}\) is <em>one</em> of the CF exponentials (\(\alpha\) is a simple root), try \(y_{PI}=axe^{\alpha x}\); the GS looks like \((A+ax)e^{\alpha x}+Be^{\beta x}\);</li>
<li>if \(\alpha\) is a <em>repeated</em> root (CF \((A+Bx)e^{\alpha x}\)), try \(y_{PI}=ax^2e^{\alpha x}\); the GS is \((A+Bx+ax^2)e^{\alpha x}\).</li></ul>
<p>Rule of thumb: multiply by \(x\) until no term of the trial function is in the CF.</p></div>
<div class="example"><h4>Example 3.15: polynomial RHS</h4><p>\(y''+5y'-6y=x\).</p><div class="working">CF: \(m^2+5m-6=(m+6)(m-1)=0\), \(y_{CF}=Ae^{-6x}+Be^x\). PI: try \(ax+b\): \(0+5a-6(ax+b)=x\). Equating: \(x^1: -6a=1\Rightarrow a=-\tfrac16\); \(x^0: 5a-6b=0\Rightarrow b=-\tfrac{5}{36}\). GS: \(y=Ae^{-6x}+Be^x-\frac x6-\frac5{36}\).</div></div>
<div class="example"><h4>Example 3.16: exponential RHS</h4><p>\(y''-y=e^{2x}\).</p><div class="working">CF: \(m=\pm1\), \(Ae^x+Be^{-x}\). PI: \(ae^{2x}\): \(4a-a=1\Rightarrow a=\tfrac13\). GS: \(y=Ae^x+Be^{-x}+\tfrac13e^{2x}\).</div></div>
<div class="example"><h4>Example 3.17: RHS in the CF</h4><p>\(y''-y=e^{x}\).</p><div class="working">CF \(Ae^x+Be^{-x}\) contains \(e^x\), so \(ae^x\) gives \(ae^x-ae^x=0\neq e^x\). Try \(y=axe^x\): \(y'=a(x+1)e^x\), \(y''=a(x+2)e^x\). Then \(y''-y=2ae^x=e^x\Rightarrow a=\tfrac12\). GS: \(y=Ae^x+Be^{-x}+\tfrac12xe^x\).</div></div>
<div class="method"><h4>Useful derivatives for \(x\)-multiplied trials</h4><p>For \(y=axe^{kx}\): \(y'=a(1+kx)e^{kx}\), \(y''=a(2k+k^2x)e^{kx}\).<br>For \(y=ax^2e^{kx}\): \(y'=a(2x+kx^2)e^{kx}\), \(y''=a(2+4kx+k^2x^2)e^{kx}\).<br>A fast check: substituting \(y=ue^{kx}\) into \(y''+by'+cy\) gives \(e^{kx}\big[u''+(2k+b)u'+(k^2+bk+c)u\big]\). If \(k\) is a repeated root both brackets vanish and only \(u''\) survives, so \(u=ax^2\) gives \(2a\).</p></div>
<div class="aside"><h4>Not in the notes, but needed</h4><ul>
<li><strong>Sums:</strong> if \(f\) is a sum (e.g. \(\sinh x=\tfrac12(e^x-e^{-x})\)), use the sum of the trial functions (Tutorial 10(d)).</li>
<li><strong>Polynomial when \(c=0\):</strong> for \(y''+2y'=x\), the constant is in the CF (root \(m=0\)), so try \(x(ax+b)\).</li>
<li><strong>Trig in the CF:</strong> for \(y''+4y=\cos2x\) the CF is \(A\cos2x+B\sin2x\), so try \(x(a\cos2x+b\sin2x)\). Same rule: multiply by \(x\).</li>
<li><strong>Higher order:</strong> Tutorial Q12 is fourth order; the same CF/PI ideas work, with four roots and four constants.</li></ul></div>
<div class="pitfall"><h4>Common mistakes</h4><ul><li>For \(f=\sin\alpha x\) trying only \(a\sin\alpha x\); a \(y'\) term produces cosines, so you need both.</li><li>Not checking the CF before choosing the trial function. Always write the CF first.</li><li>Product rule errors when differentiating \(axe^{kx}\) or \(ax^2e^{kx}\).</li></ul></div>`
    },
    {
      id: "8.10",
      title: "Initial conditions and the 9-mark exam question",
      html: String.raw`<p>A second-order equation has two constants, so two conditions are needed, usually \(y(0)\) and \(y'(0)\). <strong>Only once the general solution (CF + PI) has been found</strong> may the conditions be applied.</p>
<div class="method"><h4>Full recipe for \(ay''+by'+cy=f(x)\), \(y(0)=y_0\), \(y'(0)=y_1\)</h4><ol>
<li><strong>Auxiliary equation.</strong> Write \(am^2+bm+c=0\) and solve (factorise or use the formula).</li>
<li><strong>CF by root type.</strong> Real distinct: \(Ae^{m_1x}+Be^{m_2x}\). Complex \(\alpha\pm\beta i\): \(e^{\alpha x}(A\cos\beta x+B\sin\beta x)\). Repeated \(m\): \((A+Bx)e^{mx}\).</li>
<li><strong>Trial PI.</strong> Choose from the table (constant \(\to a\); polynomial \(\to\) full polynomial of same degree; \(\cos/\sin\alpha x\to a\cos\alpha x+b\sin\alpha x\); \(e^{\alpha x}\to ae^{\alpha x}\)). <strong>Compare with the CF</strong>: if the trial is in the CF, multiply by \(x\) (by \(x^2\) if \(\alpha\) is a repeated root).</li>
<li><strong>Substitute.</strong> Compute \(y_{PI}',y_{PI}''\), substitute, equate coefficients, solve for \(a,b,\dots\).</li>
<li><strong>General solution.</strong> \(y=y_{CF}+y_{PI}\), stated clearly.</li>
<li><strong>Differentiate the GS</strong> (all of it, PI included).</li>
<li><strong>Apply ICs</strong>: \(y(0)=y_0\) and \(y'(0)=y_1\) give two linear equations for \(A,B\). Solve and write the final particular solution.</li>
<li><strong>Check</strong> (30 seconds): does your answer give \(y(0)=y_0\)? Is the PI right when substituted?</li></ol></div>
<div class="thm"><h4>Where the 9 marks go (indicative)</h4><p>No official mark scheme accompanies the papers, so this is the typical split for questions of this type. With initial conditions (Dec 24 Q8, Dec 25 Q6):</p>
<table><tr><th>Step</th><th>Marks</th></tr>
<tr><td>Auxiliary equation and its roots</td><td>1–2</td></tr>
<tr><td>Correct form of CF for that root type</td><td>1</td></tr>
<tr><td>Correct trial function for the PI (with the \(x\) factor if needed)</td><td>1</td></tr>
<tr><td>Substitution, coefficient(s) of the PI</td><td>2</td></tr>
<tr><td>General solution \(y=y_{CF}+y_{PI}\)</td><td>1</td></tr>
<tr><td>Applying both ICs (including correct \(y'\)) and solving for \(A,B\)</td><td>2</td></tr>
<tr><td>Final particular solution stated</td><td>(included above / 1)</td></tr></table>
<p>For a general-solution-only question (May 25 Q7) the marks shift to the CF and especially to recognising and handling the resonant trial function \(ax^2e^{5x}\) (roughly 2 for roots/CF, 2–3 for the trial function and why, 2–3 for the differentiation and coefficient, 1 for the GS). Method marks are awarded for each correct step even if an earlier slip carries through, so <em>always</em> show the auxiliary equation, the trial function and the substitution explicitly.</p></div>
<div class="example"><h4>Example 3.18 (real roots, polynomial RHS)</h4><p>Solve \(y''+5y'+4y=4x+1\), \(y(0)=3\), \(y'(0)=3\).</p><div class="working">CF: \((m+1)(m+4)=0\), \(Ae^{-x}+Be^{-4x}\). PI: \(ax+b\): \(5a+4ax+4b=4x+1\Rightarrow a=1,\ b=-1\). GS: \(y=Ae^{-x}+Be^{-4x}+x-1\).<br>\(y(0)=3\): \(A+B-1=3\Rightarrow A+B=4\). \(y'=-Ae^{-x}-4Be^{-4x}+1\), so \(y'(0)=3\): \(-A-4B=2\). Solving: \(A=6,\ B=-2\).<br>\(y=6e^{-x}-2e^{-4x}+x-1\).</div></div>
<div class="example"><h4>Example 3.19 (trig RHS)</h4><p>Solve \(y''+6y'+5y=13\cos x\), \(y(0)=-1\), \(y'(0)=0\).</p><div class="working">CF: \(Ae^{-5x}+Be^{-x}\). PI: \(a\sin x+b\cos x\) gives \((4a-6b)\sin x+(6a+4b)\cos x=13\cos x\), so \(a=\tfrac32,\ b=1\). GS: \(y=Ae^{-5x}+Be^{-x}+\tfrac32\sin x+\cos x\). \(y(0)=-1\Rightarrow A+B=-2\); \(y'(0)=0\Rightarrow -5A-B+\tfrac32=0\). So \(A=\tfrac78,\ B=-\tfrac{23}8\).<br>\(y=\tfrac78e^{-5x}-\tfrac{23}8e^{-x}+\tfrac32\sin x+\cos x\). For large \(x\) the exponentials die away and \(y\approx\tfrac{\sqrt{13}}2\cos(x-\alpha)\) with \(\tan\alpha=\tfrac32\) (forced damped oscillation).</div></div>
<div class="example"><h4>Example 3.20 (complex roots)</h4><p>Solve \(y''+2y'+3y=\sin x\), \(y(0)=\tfrac14\), \(y'(0)=-\tfrac14\).</p><div class="working">CF: \(m=-1\pm\sqrt2i\), \(e^{-x}(A\sin\sqrt2x+B\cos\sqrt2x)\). PI: \(a\sin x+b\cos x\Rightarrow (2a-2b)\sin x+(2a+2b)\cos x=\sin x\Rightarrow a=\tfrac14,\ b=-\tfrac14\).<br>\(y(0)=\tfrac14\): \(B-\tfrac14=\tfrac14\Rightarrow B=\tfrac12\). Differentiating with the product rule, \(y'(0)=-B+\sqrt2A+\tfrac14=-\tfrac14\Rightarrow A=0\).<br>\(y=\tfrac12e^{-x}\cos\sqrt2x+\tfrac14\sin x-\tfrac14\cos x\).</div></div>
<div class="example"><h4>Example 3.21 (with a parameter)</h4><p>Solve \(2y''+\lambda y'-\lambda^2y=-x^2\), \(y(0)=\frac6{\lambda^4}\), \(y'(0)=0\).</p><div class="working">\(2m^2+\lambda m-\lambda^2=0\Rightarrow m=-\lambda,\ \tfrac\lambda2\). PI \(ax^2+bx+c\): \(a=\frac1{\lambda^2},\ b=\frac2{\lambda^3},\ c=\frac6{\lambda^4}\). ICs give \(B=-A\) and \(-\tfrac{3\lambda}{2}A+\frac{2}{\lambda^3}=0\), so \(A=\frac4{3\lambda^4}\).<br>\(y=\frac4{3\lambda^4}\left(e^{-\lambda x}-e^{\lambda x/2}\right)+\frac{\lambda^2x^2+2\lambda x+6}{\lambda^4}\).</div></div>
<div class="pitfall"><h4>Common mistakes</h4><ul><li>Applying ICs to the CF alone, then adding the PI afterwards. The PI contributes to \(y(0)\) and \(y'(0)\).</li><li>Differentiating \(e^{\alpha x}\cos\beta x\) without the product rule: \(\frac{d}{dx}e^{\alpha x}\cos\beta x=e^{\alpha x}(\alpha\cos\beta x-\beta\sin\beta x)\). At \(x=0\) this is \(\alpha\).</li><li>Forgetting the \(y'\) of the PI (e.g. \(\frac{d}{dx}\tfrac12e^{3x}=\tfrac32e^{3x}\)).</li></ul></div>`
    }
  ],
  formulas: [
    { name: "Separable equation", tex: String.raw`\frac{dy}{dx}=\frac{f(x)}{g(y)}\ \Rightarrow\ \int g(y)\,dy=\int f(x)\,dx` },
    { name: "Standard form (first-order linear)", tex: String.raw`\frac{dy}{dx}+p(x)\,y=q(x)` },
    { name: "Integrating factor", tex: String.raw`I(x)=\exp\left\{\int p(x)\,dx\right\},\qquad \frac{d}{dx}(Iy)=Iq` },
    { name: "Solution of first-order linear ODE", tex: String.raw`y=\frac{1}{I(x)}\int I(x)q(x)\,dx+\frac{C}{I(x)}` },
    { name: "Characteristic (auxiliary) equation", tex: String.raw`ay''+by'+cy=0,\ y=e^{mx}\ \Rightarrow\ am^2+bm+c=0` },
    { name: "CF: real distinct roots", tex: String.raw`y_{CF}=Ae^{m_1x}+Be^{m_2x}` },
    { name: "CF: complex roots \\(m=\\alpha\\pm\\beta i\\)", tex: String.raw`y_{CF}=e^{\alpha x}\left(A\cos\beta x+B\sin\beta x\right)` },
    { name: "CF: repeated root m", tex: String.raw`y_{CF}=(A+Bx)e^{mx}` },
    { name: "General solution", tex: String.raw`y_{GS}=y_{CF}+y_{PI}` },
    { name: "Trial PI: polynomial", tex: String.raw`f=x^n\ \Rightarrow\ y_{PI}=a_nx^n+\dots+a_1x+a_0` },
    { name: "Trial PI: trig", tex: String.raw`f=\cos\alpha x\ \text{or}\ \sin\alpha x\ \Rightarrow\ y_{PI}=a\cos\alpha x+b\sin\alpha x` },
    { name: "Trial PI: exponential", tex: String.raw`f=e^{\alpha x}\Rightarrow ae^{\alpha x};\ \ \alpha\text{ simple root}\Rightarrow axe^{\alpha x};\ \ \alpha\text{ repeated root}\Rightarrow ax^2e^{\alpha x}` },
    { name: "Substituting \\(y=ue^{kx}\\)", tex: String.raw`(D^2+bD+c)(ue^{kx})=e^{kx}\left[u''+(2k+b)u'+(k^2+bk+c)u\right]` }
  ],
  flashcards: [
    { front: String.raw`What is the <strong>order</strong> of an ODE?`, back: String.raw`The order of the highest derivative in it. A general solution of an \(n\)th-order ODE has \(n\) arbitrary constants.` },
    { front: String.raw`General vs particular solution?`, back: String.raw`General: contains the arbitrary constant(s). Particular: constants fixed by given conditions, e.g. \(y(0)=1\).` },
    { front: String.raw`When is a first-order ODE <strong>separable</strong>, and how do you solve it?`, back: String.raw`When it can be written \(\frac{dy}{dx}=\frac{f(x)}{g(y)}\). Solve \(\int g(y)\,dy=\int f(x)\,dx\), with one constant.` },
    { front: String.raw`Solve \(\frac{dy}{dx}=\frac{y}{x}\).`, back: String.raw`\(\ln|y|=\ln|x|+C\Rightarrow y=Ax\).` },
    { front: String.raw`General form of a first-order <strong>linear</strong> ODE?`, back: String.raw`\(a(x)y'+b(x)y=f(x)\); standard form \(y'+p(x)y=q(x)\) with \(p=b/a\), \(q=f/a\).` },
    { front: String.raw`Integrating factor for \(y'+p(x)y=q(x)\)?`, back: String.raw`\(I=e^{\int p\,dx}\). Then \(\frac{d}{dx}(Iy)=Iq\), so \(Iy=\int Iq\,dx+C\).` },
    { front: String.raw`Integrating factor for \(xy'-2y=x^2\)?`, back: String.raw`Standard form \(y'-\frac2xy=x\): \(I=e^{-2\ln x}=x^{-2}\).` },
    { front: String.raw`What is \(\frac{d}{dx}(xy)\)? Why does it matter?`, back: String.raw`\(xy'+y\). An equation \(xy'+y=g(x)\) integrates immediately: \(xy=\int g\,dx+C\).` },
    { front: String.raw`Definition of a <strong>linear</strong> operator \(L\)?`, back: String.raw`\(L(Ay_1+By_2)=AL(y_1)+BL(y_2)\) for constants \(A,B\).` },
    { front: String.raw`Homogeneous vs inhomogeneous (for \(ay''+by'+cy=f(x)\))?`, back: String.raw`Homogeneous if \(f(x)=0\); inhomogeneous otherwise.` },
    { front: String.raw`What are the complementary function and particular integral?`, back: String.raw`CF: general solution of \(ay''+by'+cy=0\) (two constants). PI: any one solution of the full equation (no constants). \(y_{GS}=y_{CF}+y_{PI}\).` },
    { front: String.raw`Characteristic equation of \(ay''+by'+cy=0\)?`, back: String.raw`Substitute \(y=e^{mx}\): \(am^2+bm+c=0\).` },
    { front: String.raw`CF when roots are real and distinct \(m_1,m_2\)?`, back: String.raw`\(Ae^{m_1x}+Be^{m_2x}\).` },
    { front: String.raw`CF when roots are \(\alpha\pm\beta i\)?`, back: String.raw`\(e^{\alpha x}(A\cos\beta x+B\sin\beta x)\).` },
    { front: String.raw`CF when there is a repeated root \(m\)?`, back: String.raw`\((A+Bx)e^{mx}\).` },
    { front: String.raw`CF of \(y''+4y=0\)?`, back: String.raw`\(m=\pm2i\): \(A\cos2x+B\sin2x\).` },
    { front: String.raw`CF of \(y''-2y'+5y=0\)?`, back: String.raw`\(m=1\pm2i\): \(e^{x}(A\cos2x+B\sin2x)\).` },
    { front: String.raw`Trial PI for \(f(x)=x^2\)?`, back: String.raw`\(ax^2+bx+c\) (the full quadratic).` },
    { front: String.raw`Trial PI for \(f(x)=\sin5x\)?`, back: String.raw`\(a\cos5x+b\sin5x\) (both terms), unless \(\pm5i\) are CF roots.` },
    { front: String.raw`Trial PI for \(f=e^{\alpha x}\) when \(e^{\alpha x}\) is in the CF (simple root)?`, back: String.raw`\(axe^{\alpha x}\).` },
    { front: String.raw`Trial PI for \(f=e^{\alpha x}\) when \(\alpha\) is a <strong>repeated</strong> root?`, back: String.raw`\(ax^2e^{\alpha x}\). E.g. \(y''-10y'+25y=e^{5x}\): \(y_{PI}=\tfrac12x^2e^{5x}\).` },
    { front: String.raw`When do you apply the initial conditions?`, back: String.raw`Only after forming the full general solution \(y_{CF}+y_{PI}\); differentiate the whole GS for \(y'(0)\).` },
    { front: String.raw`\(\frac{d}{dx}\left[e^{\alpha x}(A\cos\beta x+B\sin\beta x)\right]\) at \(x=0\)?`, back: String.raw`\(\alpha A+\beta B\).` },
    { front: String.raw`\(\frac{d}{dx}\left[(A+Bx)e^{mx}\right]\) at \(x=0\)?`, back: String.raw`\(mA+B\).` },
    { front: String.raw`\(\int\cosh x\sinh x\,dx\)?`, back: String.raw`\(\tfrac12\sinh^2x+C\) (equivalently \(\tfrac14\cosh2x+C'\)).` },
    { front: String.raw`Why is \(y=A\cosh5x+B\sinh5x\) a valid general solution of \(y''=25y\)?`, back: String.raw`\(\cosh5x\), \(\sinh5x\) are independent combinations of \(e^{5x}\), \(e^{-5x}\); any two independent solutions will do.` }
  ],
  questions: [
    /* ---------- Tutorial Q1 ---------- */
    {
      id: "ode-t1a", kind: "tutorial", source: "Tutorial Q1(a)", paper: null, qnum: null, part: null, marks: null,
      section: "8.3", difficulty: 1,
      stem: String.raw`Find the general solution of the following separable differential equations:`,
      prompt: String.raw`\(\displaystyle \frac{dy}{dx}=-xy^2\)`,
      hints: [String.raw`Divide by \(y^2\) and integrate both sides.`, String.raw`\(\int y^{-2}\,dy=-y^{-1}\).`],
      solution: String.raw`<p>Separate: \(\displaystyle\int\frac{dy}{y^2}=-\int x\,dx\Rightarrow -\frac1y=-\frac{x^2}{2}+C\).</p><p>So \(\frac1y=\frac{x^2}{2}-C=\frac{x^2+A}{2}\) with \(A=-2C\), giving</p>\[y=\frac{2}{x^2+A}.\]<p>(The constant solution \(y=0\) was lost when dividing by \(y^2\).)</p>`,
      answer: String.raw`\(y=\dfrac{2}{x^2+A}\)`
    },
    {
      id: "ode-t1b", kind: "tutorial", source: "Tutorial Q1(b)", paper: null, qnum: null, part: null, marks: null,
      section: "8.3", difficulty: 1,
      stem: String.raw`Find the general solution of the following separable differential equations:`,
      prompt: String.raw`\(\displaystyle \frac{dy}{dx}=\frac{x}{(1+y)^3}\)`,
      hints: [String.raw`Multiply through by \((1+y)^3\).`],
      solution: String.raw`<p>\(\displaystyle\int(1+y)^3\,dy=\int x\,dx\Rightarrow\frac{(1+y)^4}{4}=\frac{x^2}{2}+C.\)</p><p>Hence \((1+y)^4=2x^2+A\) (\(A=4C\)), i.e. \(y=-1\pm(2x^2+A)^{1/4}\).</p>`,
      answer: String.raw`\((1+y)^4=2x^2+A\)`
    },
    {
      id: "ode-t1c", kind: "tutorial", source: "Tutorial Q1(c)", paper: null, qnum: null, part: null, marks: null,
      section: "8.3", difficulty: 1,
      stem: String.raw`Find the general solution of the following separable differential equations:`,
      prompt: String.raw`\(\displaystyle \frac{dy}{dx}=-\frac{x+1}{y+1}\)`,
      hints: [String.raw`\(\int(y+1)\,dy=-\int(x+1)\,dx\).`],
      solution: String.raw`<p>\(\displaystyle\int(y+1)\,dy=-\int(x+1)\,dx\Rightarrow\frac{(y+1)^2}{2}=-\frac{(x+1)^2}{2}+C.\)</p><p>So \((x+1)^2+(y+1)^2=A\) with \(A=2C \gt 0\): circles centred at \((-1,-1)\).</p>`,
      answer: String.raw`\((x+1)^2+(y+1)^2=A\)`
    },
    /* ---------- Tutorial Q2 ---------- */
    {
      id: "ode-t2a", kind: "tutorial", source: "Tutorial Q2(a)", paper: null, qnum: null, part: null, marks: null,
      section: "8.3", difficulty: 2,
      stem: String.raw`Solve the following separable differential equations:`,
      prompt: String.raw`\(\displaystyle \left(y+yx^2\right)\frac{dy}{dx}+x+xy^2=0\)`,
      hints: [String.raw`Factorise: \(y(1+x^2)\frac{dy}{dx}=-x(1+y^2)\).`, String.raw`Both integrals are of the form \(\int\frac{t}{1+t^2}dt=\tfrac12\ln(1+t^2)\).`],
      solution: String.raw`<p>Factorise: \(y(1+x^2)\,y'=-x(1+y^2)\). Separate:</p>\[\int\frac{y}{1+y^2}\,dy=-\int\frac{x}{1+x^2}\,dx\Rightarrow \tfrac12\ln(1+y^2)=-\tfrac12\ln(1+x^2)+C.\]<p>Multiply by 2 and combine logs: \(\ln\big[(1+x^2)(1+y^2)\big]=2C\), so</p>\[(1+x^2)(1+y^2)=A,\qquad A=e^{2C}.\]<p>Equivalently \(y^2=\frac{A}{1+x^2}-1\).</p>`,
      answer: String.raw`\((1+x^2)(1+y^2)=A\)`
    },
    {
      id: "ode-t2b", kind: "tutorial", source: "Tutorial Q2(b)", paper: null, qnum: null, part: null, marks: null,
      section: "8.3", difficulty: 2,
      stem: String.raw`Solve the following separable differential equations:`,
      prompt: String.raw`\(\displaystyle x^2\frac{dy}{dx}-yx^2=y\)`,
      hints: [String.raw`\(x^2y'=y(1+x^2)\), so \(\frac{y'}{y}=1+\frac1{x^2}\).`],
      solution: String.raw`<p>Rearrange: \(x^2y'=y(x^2+1)\), so</p>\[\int\frac{dy}{y}=\int\left(1+\frac{1}{x^2}\right)dx\Rightarrow\ln|y|=x-\frac1x+C.\]<p>Hence \(y=Ae^{x-1/x}\) with \(A=\pm e^{C}\).</p>`,
      answer: String.raw`\(y=Ae^{x-1/x}\)`
    },
    {
      id: "ode-t2c", kind: "tutorial", source: "Tutorial Q2(c)", paper: null, qnum: null, part: null, marks: null,
      section: "8.3", difficulty: 2,
      stem: String.raw`Solve the following separable differential equations:`,
      prompt: String.raw`\(\displaystyle x^2\sin(2y)\frac{dy}{dx}-1=0\)`,
      hints: [String.raw`\(\sin 2y\,dy=\frac{dx}{x^2}\).`, String.raw`\(\int\sin2y\,dy=-\tfrac12\cos2y\).`],
      solution: String.raw`<p>\(\displaystyle\int\sin2y\,dy=\int\frac{dx}{x^2}\Rightarrow-\tfrac12\cos2y=-\frac1x+C.\)</p><p>Multiply by \(-2\): \(\cos2y=\frac2x+A\) (\(A=-2C\)), so</p>\[y=\tfrac12\cos^{-1}\!\left(\frac2x+A\right).\]`,
      answer: String.raw`\(\cos2y=\dfrac2x+A\)`
    },
    /* ---------- Tutorial Q3 ---------- */
    {
      id: "ode-t3a", kind: "tutorial", source: "Tutorial Q3(a)", paper: null, qnum: null, part: null, marks: null,
      section: "8.3", difficulty: 2,
      stem: String.raw`Solve the following differential equations to find the particular solution for the condition given:`,
      prompt: String.raw`\(\sec y-e^xy'=0\) such that \(y(0)=0\).`,
      hints: [String.raw`\(e^x\frac{dy}{dx}=\sec y\Rightarrow\cos y\,dy=e^{-x}dx\).`],
      solution: String.raw`<p>Rearrange: \(e^x\frac{dy}{dx}=\frac1{\cos y}\Rightarrow\int\cos y\,dy=\int e^{-x}dx\), so \(\sin y=-e^{-x}+C\).</p><p>At \(x=0,\ y=0\): \(0=-1+C\Rightarrow C=1\). Hence</p>\[\sin y=1-e^{-x},\qquad y=\sin^{-1}\left(1-e^{-x}\right).\]`,
      answer: String.raw`\(y=\sin^{-1}(1-e^{-x})\)`
    },
    {
      id: "ode-t3b", kind: "tutorial", source: "Tutorial Q3(b)", paper: null, qnum: null, part: null, marks: null,
      section: "8.3", difficulty: 1,
      stem: String.raw`Solve the following differential equations to find the particular solution for the condition given:`,
      prompt: String.raw`\(y'+y\sin x=0\) such that \(y=2\) when \(x=\frac{\pi}{2}\).`,
      hints: [String.raw`\(\frac{dy}{y}=-\sin x\,dx\).`],
      solution: String.raw`<p>\(\displaystyle\int\frac{dy}{y}=-\int\sin x\,dx\Rightarrow\ln y=\cos x+C\) (with \(y \gt 0\) near the given point).</p><p>At \(x=\frac\pi2\): \(\ln2=0+C\). So \(\ln y=\cos x+\ln2\) and</p>\[y=2e^{\cos x}.\]`,
      answer: String.raw`\(y=2e^{\cos x}\)`
    },
    /* ---------- Tutorial Q4 ---------- */
    {
      id: "ode-t4", kind: "tutorial", source: "Tutorial Q4", paper: null, qnum: null, part: null, marks: null,
      section: "8.3", difficulty: 2,
      stem: "",
      prompt: String.raw`Show that \[\frac{d}{dx}\left(\frac{x}{\sqrt{1+x^2}}\right)=\frac{1}{(1+x^2)^{3/2}}.\] Hence solve \[y\left(1+x^2\right)^{3/2}y'=1\] subject to \(y=2\) when \(x=0\). Also determine \(\displaystyle\lim_{x\to\infty}\left\{y^2\right\}\).`,
      hints: [String.raw`Quotient rule; put the numerator over \(\sqrt{1+x^2}\).`, String.raw`Separate: \(\int y\,dy=\int\frac{dx}{(1+x^2)^{3/2}}\) and use the first part.`],
      solution: String.raw`<p><strong>Derivative.</strong> By the quotient rule,</p>\[\frac{d}{dx}\frac{x}{\sqrt{1+x^2}}=\frac{\sqrt{1+x^2}-x\cdot\frac{x}{\sqrt{1+x^2}}}{1+x^2}=\frac{(1+x^2)-x^2}{(1+x^2)^{3/2}}=\frac{1}{(1+x^2)^{3/2}}.\]<p><strong>ODE.</strong> Separate: \(\displaystyle\int y\,dy=\int\frac{dx}{(1+x^2)^{3/2}}\Rightarrow\frac{y^2}{2}=\frac{x}{\sqrt{1+x^2}}+C\).</p><p>At \(x=0,y=2\): \(2=0+C\Rightarrow C=2\). So</p>\[y^2=4+\frac{2x}{\sqrt{1+x^2}},\qquad y=\sqrt{4+\frac{2x}{\sqrt{1+x^2}}}\]<p>(positive root since \(y(0)=2 \gt 0\)).</p><p><strong>Limit.</strong> \(\frac{x}{\sqrt{1+x^2}}=\frac{1}{\sqrt{1/x^2+1}}\to1\) as \(x\to\infty\), so \(y^2\to4+2=6\).</p>`,
      answer: String.raw`\(y^2=4+\dfrac{2x}{\sqrt{1+x^2}}\); \(\lim_{x\to\infty}y^2=6\)`
    },
    /* ---------- Tutorial Q5 ---------- */
    {
      id: "ode-t5a", kind: "tutorial", source: "Tutorial Q5(a)", paper: null, qnum: null, part: null, marks: null,
      section: "8.5", difficulty: 1,
      stem: String.raw`Find the integrating factor for each of the following differential equations and hence solve for \(y(x)\):`,
      prompt: String.raw`\(\displaystyle \frac{dy}{dx}-3y=2\)`,
      hints: [String.raw`\(p=-3\), so \(I=e^{-3x}\).`],
      solution: String.raw`<p>\(p(x)=-3\), so \(I=e^{\int-3\,dx}=e^{-3x}\). Multiplying:</p>\[\frac{d}{dx}\left(e^{-3x}y\right)=2e^{-3x}\Rightarrow e^{-3x}y=-\tfrac23e^{-3x}+C.\]<p>So \(y=-\tfrac23+Ce^{3x}\).</p>`,
      answer: String.raw`\(I=e^{-3x}\); \(y=Ce^{3x}-\tfrac23\)`
    },
    {
      id: "ode-t5b", kind: "tutorial", source: "Tutorial Q5(b)", paper: null, qnum: null, part: null, marks: null,
      section: "8.5", difficulty: 2,
      stem: String.raw`Find the integrating factor for each of the following differential equations and hence solve for \(y(x)\):`,
      prompt: String.raw`\(\displaystyle x\frac{dy}{dx}+(1+x)y=5\)`,
      hints: [String.raw`Divide by \(x\): \(p=\frac1x+1\).`, String.raw`\(I=e^{\ln x+x}=xe^x\).`],
      solution: String.raw`<p>Standard form: \(y'+\left(\frac1x+1\right)y=\frac5x\). Then \(I=\exp\int\left(\frac1x+1\right)dx=e^{\ln x+x}=xe^x\).</p><p>Multiply: \(\frac{d}{dx}\left(xe^xy\right)=xe^x\cdot\frac5x=5e^x\), so \(xe^xy=5e^x+C\) and</p>\[y=\frac5x+\frac{C e^{-x}}{x}.\]`,
      answer: String.raw`\(I=xe^x\); \(y=\dfrac{5+Ce^{-x}}{x}\)`
    },
    {
      id: "ode-t5c", kind: "tutorial", source: "Tutorial Q5(c)", paper: null, qnum: null, part: null, marks: null,
      section: "8.5", difficulty: 1,
      stem: String.raw`Find the integrating factor for each of the following differential equations and hence solve for \(y(x)\):`,
      prompt: String.raw`\(x^3y'+x^2y=1\)`,
      hints: [String.raw`Divide by \(x^3\): \(y'+\frac1xy=\frac1{x^3}\); \(I=x\).`],
      solution: String.raw`<p>Standard form \(y'+\frac1xy=\frac{1}{x^3}\); \(I=e^{\ln x}=x\). Then \(\frac{d}{dx}(xy)=\frac1{x^2}\), so \(xy=-\frac1x+C\) and</p>\[y=-\frac1{x^2}+\frac Cx.\]`,
      answer: String.raw`\(I=x\); \(y=\dfrac Cx-\dfrac1{x^2}\)`
    },
    /* ---------- Tutorial Q6 ---------- */
    {
      id: "ode-t6", kind: "tutorial", source: "Tutorial Q6", paper: null, qnum: null, part: null, marks: null,
      section: "8.5", difficulty: 2,
      stem: "",
      prompt: String.raw`Solve \[\frac{dy}{dx}+2xy-e^{-x^2}=x\] subject to the condition that \(y=1\) when \(x=0\).`,
      hints: [String.raw`Standard form \(y'+2xy=x+e^{-x^2}\); \(I=e^{x^2}\).`, String.raw`\(e^{x^2}(x+e^{-x^2})=xe^{x^2}+1\).`],
      solution: String.raw`<p>Standard form: \(y'+2xy=x+e^{-x^2}\), so \(I=e^{\int2x\,dx}=e^{x^2}\).</p>\[\frac{d}{dx}\left(e^{x^2}y\right)=xe^{x^2}+1\Rightarrow e^{x^2}y=\tfrac12e^{x^2}+x+C.\]<p>At \(x=0,y=1\): \(1=\tfrac12+C\Rightarrow C=\tfrac12\). Hence</p>\[y=\tfrac12+\left(x+\tfrac12\right)e^{-x^2}.\]`,
      answer: String.raw`\(y=\tfrac12+\left(x+\tfrac12\right)e^{-x^2}\)`
    },
    /* ---------- Tutorial Q7 ---------- */
    {
      id: "ode-t7a", kind: "tutorial", source: "Tutorial Q7(a)", paper: null, qnum: null, part: null, marks: null,
      section: "8.5", difficulty: 3,
      stem: String.raw`For each of the following first-order differential equations, find the particular solution that satisfies the condition given.`,
      prompt: String.raw`\(\displaystyle y'-\frac yx=\frac{\tan(1/x)}{x}\) where \(y\left(\frac1{2\pi}\right)=1\).`,
      hints: [String.raw`\(I=e^{-\ln x}=\frac1x\).`, String.raw`For \(\int\frac{\tan(1/x)}{x^2}dx\) substitute \(u=1/x\), \(du=-dx/x^2\).`],
      solution: String.raw`<p>\(p=-\frac1x\Rightarrow I=e^{-\ln x}=\frac1x\). Multiply:</p>\[\frac{d}{dx}\left(\frac yx\right)=\frac{\tan(1/x)}{x^2}.\]<p>With \(u=\frac1x\), \(du=-\frac{dx}{x^2}\): \(\int\frac{\tan(1/x)}{x^2}dx=-\int\tan u\,du=\ln|\cos u|+C\). So</p>\[\frac yx=\ln\left|\cos\tfrac1x\right|+C.\]<p>At \(x=\frac1{2\pi}\): \(\frac{1}{1/(2\pi)}=2\pi=\ln|\cos2\pi|+C=0+C\), so \(C=2\pi\). Hence</p>\[y=x\ln\left|\cos\tfrac1x\right|+2\pi x.\]`,
      answer: String.raw`\(y=x\left(\ln\left|\cos\tfrac1x\right|+2\pi\right)\)`
    },
    {
      id: "ode-t7b", kind: "tutorial", source: "Tutorial Q7(b)", paper: null, qnum: null, part: null, marks: null,
      section: "8.5", difficulty: 2,
      stem: String.raw`For each of the following first-order differential equations, find the particular solution that satisfies the condition given.`,
      prompt: String.raw`\(\displaystyle \frac{y'}{x^3}+4y=1\) where \(y(1)=\frac12\).`,
      hints: [String.raw`Multiply by \(x^3\): \(y'+4x^3y=x^3\); \(I=e^{x^4}\).`],
      solution: String.raw`<p>Multiply by \(x^3\): \(y'+4x^3y=x^3\). \(I=e^{\int4x^3dx}=e^{x^4}\).</p>\[\frac{d}{dx}\left(e^{x^4}y\right)=x^3e^{x^4}\Rightarrow e^{x^4}y=\tfrac14e^{x^4}+C\Rightarrow y=\tfrac14+Ce^{-x^4}.\]<p>\(y(1)=\tfrac12\): \(\tfrac12=\tfrac14+Ce^{-1}\Rightarrow C=\tfrac e4\). So</p>\[y=\tfrac14\left(1+e^{1-x^4}\right).\]<p>(The equation is also separable: \(\frac{y'}{1-4y}=x^3\).)</p>`,
      answer: String.raw`\(y=\tfrac14\left(1+e^{1-x^4}\right)\)`
    },
    {
      id: "ode-t7c", kind: "tutorial", source: "Tutorial Q7(c)", paper: null, qnum: null, part: null, marks: null,
      section: "8.3", difficulty: 2,
      stem: String.raw`For each of the following first-order differential equations, find the particular solution that satisfies the condition given.`,
      prompt: String.raw`\(y'+y^2=\left(\sec^2x+1\right)y^2\) where \(y(0)=-1\).`,
      hints: [String.raw`Simplify first: \(y'=y^2\sec^2x\). It is separable.`],
      solution: String.raw`<p>Subtract \(y^2\): \(y'=y^2\sec^2x\). Separate:</p>\[\int\frac{dy}{y^2}=\int\sec^2x\,dx\Rightarrow-\frac1y=\tan x+C.\]<p>\(y(0)=-1\): \(1=0+C\Rightarrow C=1\). So \(-\frac1y=1+\tan x\), i.e.</p>\[y=-\frac{1}{1+\tan x}.\]`,
      answer: String.raw`\(y=-\dfrac{1}{1+\tan x}\)`
    },
    {
      id: "ode-t7d", kind: "tutorial", source: "Tutorial Q7(d)", paper: null, qnum: null, part: null, marks: null,
      section: "8.3", difficulty: 2,
      stem: String.raw`For each of the following first-order differential equations, find the particular solution that satisfies the condition given.`,
      prompt: String.raw`\(y'-xy^2=x\) where \(y(\sqrt\pi)=0\).`,
      hints: [String.raw`\(y'=x(1+y^2)\): separable, giving \(\tan^{-1}y\).`],
      solution: String.raw`<p>\(y'=x(1+y^2)\Rightarrow\displaystyle\int\frac{dy}{1+y^2}=\int x\,dx\Rightarrow\tan^{-1}y=\frac{x^2}2+C.\)</p><p>\(y(\sqrt\pi)=0\): \(0=\frac\pi2+C\Rightarrow C=-\frac\pi2\). So</p>\[y=\tan\left(\frac{x^2}{2}-\frac\pi2\right)=-\cot\left(\frac{x^2}{2}\right).\]`,
      answer: String.raw`\(y=\tan\left(\tfrac{x^2-\pi}{2}\right)=-\cot\tfrac{x^2}2\)`
    },
    {
      id: "ode-t7e", kind: "tutorial", source: "Tutorial Q7(e)", paper: null, qnum: null, part: null, marks: null,
      section: "8.5", difficulty: 2,
      stem: String.raw`For each of the following first-order differential equations, find the particular solution that satisfies the condition given.`,
      prompt: String.raw`\(\displaystyle xy'+y=\frac{1}{\sqrt{1+x^2}}\) where \(y(0)=1\).`,
      hints: [String.raw`The LHS is \(\frac{d}{dx}(xy)\).`, String.raw`\(\int\frac{dx}{\sqrt{1+x^2}}=\sinh^{-1}x\).`],
      solution: String.raw`<p>The LHS is exact: \(\frac{d}{dx}(xy)=\frac1{\sqrt{1+x^2}}\) (equivalently, \(I=x\) for the standard form). So</p>\[xy=\sinh^{-1}x+C.\]<p>At \(x=0\): \(0\cdot y(0)=0+C\Rightarrow C=0\). Hence</p>\[y=\frac{\sinh^{-1}x}{x}=\frac{\ln\left(x+\sqrt{1+x^2}\right)}{x}.\]<p>This is undefined at \(x=0\) itself, but \(\lim_{x\to0}\frac{\sinh^{-1}x}{x}=1\) (l'Hôpital), consistent with \(y(0)=1\). Every other choice of \(C\) blows up at \(x=0\).</p>`,
      answer: String.raw`\(y=\dfrac{\sinh^{-1}x}{x}\)`
    },
    /* ---------- Tutorial Q8 ---------- */
    {
      id: "ode-t8a", kind: "tutorial", source: "Tutorial Q8(a)", paper: null, qnum: null, part: null, marks: null,
      section: "8.8", difficulty: 1,
      stem: String.raw`For each of the following differential equations find the general solution:`,
      prompt: String.raw`\(\displaystyle \frac{d^2y}{dx^2}-\frac{dy}{dx}-2y=0\)`,
      hints: [String.raw`\(m^2-m-2=(m-2)(m+1)\).`],
      solution: String.raw`<p>Characteristic equation \(m^2-m-2=0\Rightarrow(m-2)(m+1)=0\Rightarrow m=2,-1\) (real distinct). So</p>\[y=Ae^{2x}+Be^{-x}.\]`,
      answer: String.raw`\(y=Ae^{2x}+Be^{-x}\)`
    },
    {
      id: "ode-t8b", kind: "tutorial", source: "Tutorial Q8(b)", paper: null, qnum: null, part: null, marks: null,
      section: "8.8", difficulty: 1,
      stem: String.raw`For each of the following differential equations find the general solution:`,
      prompt: String.raw`\(\displaystyle \frac{d^2y}{dx^2}-\frac{dy}{dx}-6y=0\)`,
      hints: [String.raw`\(m^2-m-6=(m-3)(m+2)\).`],
      solution: String.raw`<p>\(m^2-m-6=(m-3)(m+2)=0\Rightarrow m=3,-2\). So</p>\[y=Ae^{3x}+Be^{-2x}.\]`,
      answer: String.raw`\(y=Ae^{3x}+Be^{-2x}\)`
    },
    {
      id: "ode-t8c", kind: "tutorial", source: "Tutorial Q8(c)", paper: null, qnum: null, part: null, marks: null,
      section: "8.8", difficulty: 1,
      stem: String.raw`For each of the following differential equations find the general solution:`,
      prompt: String.raw`\(y''+4y=0\)`,
      hints: [String.raw`\(m^2=-4\Rightarrow m=\pm2i\), so \(\alpha=0,\beta=2\).`],
      solution: String.raw`<p>\(m^2+4=0\Rightarrow m=\pm2i\) (\(\alpha=0,\ \beta=2\)). So</p>\[y=A\cos2x+B\sin2x.\]`,
      answer: String.raw`\(y=A\cos2x+B\sin2x\)`
    },
    {
      id: "ode-t8d", kind: "tutorial", source: "Tutorial Q8(d)", paper: null, qnum: null, part: null, marks: null,
      section: "8.8", difficulty: 1,
      stem: String.raw`For each of the following differential equations find the general solution:`,
      prompt: String.raw`\(\displaystyle \frac{d^2y}{dx^2}+6\frac{dy}{dx}+10y=0\)`,
      hints: [String.raw`\(m=\frac{-6\pm\sqrt{36-40}}{2}\).`],
      solution: String.raw`<p>\(m^2+6m+10=0\Rightarrow m=\frac{-6\pm\sqrt{-4}}{2}=-3\pm i\) (\(\alpha=-3,\ \beta=1\)). So</p>\[y=e^{-3x}(A\cos x+B\sin x).\]`,
      answer: String.raw`\(y=e^{-3x}(A\cos x+B\sin x)\)`
    },
    /* ---------- Tutorial Q9 ---------- */
    {
      id: "ode-t9a", kind: "tutorial", source: "Tutorial Q9(a)", paper: null, qnum: null, part: null, marks: null,
      section: "8.9", difficulty: 2,
      stem: String.raw`For each of the following find the complementary function, a particular integral and hence the general solution for each differential equation:`,
      prompt: String.raw`\(\displaystyle \frac{d^2y}{dx^2}+6\frac{dy}{dx}+9y=e^{2x}\)`,
      hints: [String.raw`Repeated root \(m=-3\); \(e^{2x}\) is not in the CF.`, String.raw`Try \(ae^{2x}\): \((4+12+9)a=1\).`],
      solution: String.raw`<p><strong>CF:</strong> \(m^2+6m+9=(m+3)^2=0\), \(m=-3\) repeated: \(y_{CF}=(A+Bx)e^{-3x}\).</p><p><strong>PI:</strong> \(e^{2x}\) not in CF; try \(y=ae^{2x}\): \(4a+12a+9a=25a=1\Rightarrow a=\frac1{25}\).</p><p><strong>GS:</strong> \(y=(A+Bx)e^{-3x}+\frac1{25}e^{2x}\).</p>`,
      answer: String.raw`\(y=(A+Bx)e^{-3x}+\tfrac1{25}e^{2x}\)`
    },
    {
      id: "ode-t9b", kind: "tutorial", source: "Tutorial Q9(b)", paper: null, qnum: null, part: null, marks: null,
      section: "8.9", difficulty: 2,
      stem: String.raw`For each of the following find the complementary function, a particular integral and hence the general solution for each differential equation:`,
      prompt: String.raw`\(y''+y'+y=x\)`,
      hints: [String.raw`\(m=-\tfrac12\pm\tfrac{\sqrt3}2i\).`, String.raw`Try \(ax+b\).`],
      solution: String.raw`<p><strong>CF:</strong> \(m^2+m+1=0\Rightarrow m=\frac{-1\pm\sqrt{-3}}2=-\frac12\pm\frac{\sqrt3}2i\): \(y_{CF}=e^{-x/2}\left(A\cos\frac{\sqrt3x}2+B\sin\frac{\sqrt3x}2\right)\).</p><p><strong>PI:</strong> \(y=ax+b\): \(0+a+ax+b=x\Rightarrow a=1,\ a+b=0\Rightarrow b=-1\). \(y_{PI}=x-1\).</p><p><strong>GS:</strong> \(y=e^{-x/2}\left(A\cos\frac{\sqrt3x}2+B\sin\frac{\sqrt3x}2\right)+x-1\).</p>`,
      answer: String.raw`\(y=e^{-x/2}\left(A\cos\tfrac{\sqrt3}2x+B\sin\tfrac{\sqrt3}2x\right)+x-1\)`
    },
    {
      id: "ode-t9c", kind: "tutorial", source: "Tutorial Q9(c)", paper: null, qnum: null, part: null, marks: null,
      section: "8.9", difficulty: 2,
      stem: String.raw`For each of the following find the complementary function, a particular integral and hence the general solution for each differential equation:`,
      prompt: String.raw`\(\displaystyle \frac{d^2y}{dx^2}+y=\sin5x\)`,
      hints: [String.raw`CF uses \(\cos x,\sin x\), so \(\sin5x\) is not in it.`, String.raw`Try \(a\cos5x+b\sin5x\); then \(y''=-25y\).`],
      solution: String.raw`<p><strong>CF:</strong> \(m=\pm i\): \(y_{CF}=A\cos x+B\sin x\).</p><p><strong>PI:</strong> \(y=a\cos5x+b\sin5x\), \(y''=-25y\), so \(y''+y=-24(a\cos5x+b\sin5x)=\sin5x\Rightarrow a=0,\ b=-\frac1{24}\).</p><p><strong>GS:</strong> \(y=A\cos x+B\sin x-\frac1{24}\sin5x\).</p>`,
      answer: String.raw`\(y=A\cos x+B\sin x-\tfrac1{24}\sin5x\)`
    },
    {
      id: "ode-t9d", kind: "tutorial", source: "Tutorial Q9(d)", paper: null, qnum: null, part: null, marks: null,
      section: "8.9", difficulty: 2,
      stem: String.raw`For each of the following find the complementary function, a particular integral and hence the general solution for each differential equation:`,
      prompt: String.raw`\(\displaystyle \frac{d^2y}{dx^2}+3\frac{dy}{dx}+2y=e^{-x}\)`,
      hints: [String.raw`\(e^{-x}\) is in the CF, so try \(axe^{-x}\).`, String.raw`\(y'=a(1-x)e^{-x}\), \(y''=a(x-2)e^{-x}\).`],
      solution: String.raw`<p><strong>CF:</strong> \((m+1)(m+2)=0\): \(y_{CF}=Ae^{-x}+Be^{-2x}\).</p><p><strong>PI:</strong> \(e^{-x}\) is in the CF, so try \(y=axe^{-x}\): \(y'=a(1-x)e^{-x}\), \(y''=a(x-2)e^{-x}\). Then</p>\[y''+3y'+2y=ae^{-x}\big[(x-2)+3(1-x)+2x\big]=ae^{-x}=e^{-x}\Rightarrow a=1.\]<p><strong>GS:</strong> \(y=Ae^{-x}+Be^{-2x}+xe^{-x}\).</p>`,
      answer: String.raw`\(y=(A+x)e^{-x}+Be^{-2x}\)`
    },
    {
      id: "ode-t9e", kind: "tutorial", source: "Tutorial Q9(e)", paper: null, qnum: null, part: null, marks: null,
      section: "8.9", difficulty: 2,
      stem: String.raw`For each of the following find the complementary function, a particular integral and hence the general solution for each differential equation:`,
      prompt: String.raw`\(\displaystyle \frac{d^2y}{dx^2}+2\frac{dy}{dx}+y=x^2\)`,
      hints: [String.raw`Try \(ax^2+bx+c\) (all three terms).`],
      solution: String.raw`<p><strong>CF:</strong> \((m+1)^2=0\): \(y_{CF}=(A+Bx)e^{-x}\).</p><p><strong>PI:</strong> \(y=ax^2+bx+c\), \(y'=2ax+b\), \(y''=2a\):</p>\[2a+2(2ax+b)+ax^2+bx+c=ax^2+(4a+b)x+(2a+2b+c)=x^2.\]<p>So \(a=1\); \(4a+b=0\Rightarrow b=-4\); \(2a+2b+c=0\Rightarrow c=6\). \(y_{PI}=x^2-4x+6\).</p><p><strong>GS:</strong> \(y=(A+Bx)e^{-x}+x^2-4x+6\).</p>`,
      answer: String.raw`\(y=(A+Bx)e^{-x}+x^2-4x+6\)`
    },
    {
      id: "ode-t9f", kind: "tutorial", source: "Tutorial Q9(f)", paper: null, qnum: null, part: null, marks: null,
      section: "8.9", difficulty: 1,
      stem: String.raw`For each of the following find the complementary function, a particular integral and hence the general solution for each differential equation:`,
      prompt: String.raw`\(\displaystyle \frac{d^2y}{dx^2}+4\frac{dy}{dx}+3y=30e^{2x}\)`,
      hints: [String.raw`Try \(ae^{2x}\): \((4+8+3)a=30\).`],
      solution: String.raw`<p><strong>CF:</strong> \((m+1)(m+3)=0\): \(y_{CF}=Ae^{-x}+Be^{-3x}\).</p><p><strong>PI:</strong> \(y=ae^{2x}\): \(4a+8a+3a=15a=30\Rightarrow a=2\).</p><p><strong>GS:</strong> \(y=Ae^{-x}+Be^{-3x}+2e^{2x}\).</p>`,
      answer: String.raw`\(y=Ae^{-x}+Be^{-3x}+2e^{2x}\)`
    },
    {
      id: "ode-t9g", kind: "tutorial", source: "Tutorial Q9(g)", paper: null, qnum: null, part: null, marks: null,
      section: "8.9", difficulty: 2,
      stem: String.raw`For each of the following find the complementary function, a particular integral and hence the general solution for each differential equation:`,
      prompt: String.raw`\(y''+2y'+5y=\sin x\)`,
      hints: [String.raw`\(m=-1\pm2i\).`, String.raw`Try \(a\cos x+b\sin x\) and equate \(\cos\) and \(\sin\) coefficients.`],
      solution: String.raw`<p><strong>CF:</strong> \(m^2+2m+5=0\Rightarrow m=-1\pm2i\): \(y_{CF}=e^{-x}(A\cos2x+B\sin2x)\).</p><p><strong>PI:</strong> \(y=a\cos x+b\sin x\), \(y'=-a\sin x+b\cos x\), \(y''=-y\):</p>\[y''+2y'+5y=(4a+2b)\cos x+(4b-2a)\sin x=\sin x.\]<p>\(4a+2b=0\Rightarrow b=-2a\); \(4b-2a=-10a=1\Rightarrow a=-\frac1{10},\ b=\frac15\). \(y_{PI}=\frac15\sin x-\frac1{10}\cos x\).</p><p><strong>GS:</strong> \(y=e^{-x}(A\cos2x+B\sin2x)+\frac1{10}(2\sin x-\cos x)\).</p>`,
      answer: String.raw`\(y=e^{-x}(A\cos2x+B\sin2x)+\tfrac1{10}(2\sin x-\cos x)\)`
    },
    {
      id: "ode-t9h", kind: "tutorial", source: "Tutorial Q9(h)", paper: null, qnum: null, part: null, marks: null,
      section: "8.9", difficulty: 2,
      stem: String.raw`For each of the following find the complementary function, a particular integral and hence the general solution for each differential equation:`,
      prompt: String.raw`\(\displaystyle 2\frac{d^2y}{dx^2}+4\frac{dy}{dx}+2y=e^{-x}\)`,
      hints: [String.raw`\(2(m+1)^2=0\): \(m=-1\) is a repeated root, and the RHS is \(e^{-x}\).`, String.raw`Try \(ax^2e^{-x}\).`],
      solution: String.raw`<p><strong>CF:</strong> \(2m^2+4m+2=2(m+1)^2=0\), \(m=-1\) repeated: \(y_{CF}=(A+Bx)e^{-x}\).</p><p><strong>PI:</strong> both \(e^{-x}\) and \(xe^{-x}\) are in the CF, so try \(y=ax^2e^{-x}\): \(y'=a(2x-x^2)e^{-x}\), \(y''=a(2-4x+x^2)e^{-x}\). Then</p>\[2y''+4y'+2y=ae^{-x}\big[2(2-4x+x^2)+4(2x-x^2)+2x^2\big]=4ae^{-x}=e^{-x}\Rightarrow a=\tfrac14.\]<p><strong>GS:</strong> \(y=\left(A+Bx+\tfrac14x^2\right)e^{-x}\).</p>`,
      answer: String.raw`\(y=\left(A+Bx+\tfrac14x^2\right)e^{-x}\)`
    },
    /* ---------- Tutorial Q10 ---------- */
    {
      id: "ode-t10a", kind: "tutorial", source: "Tutorial Q10(a)", paper: null, qnum: null, part: null, marks: null,
      section: "8.10", difficulty: 2,
      stem: String.raw`Solve the following differential equations subject to the given conditions:`,
      prompt: String.raw`\(y''+6y'+8y=3e^{-x}\) such that \(y(0)=1\) and \(y'(0)=0\).`,
      hints: [String.raw`CF \(Ae^{-2x}+Be^{-4x}\); PI \(ae^{-x}\).`],
      solution: String.raw`<p><strong>CF:</strong> \((m+2)(m+4)=0\): \(Ae^{-2x}+Be^{-4x}\).</p><p><strong>PI:</strong> \(ae^{-x}\): \(a-6a+8a=3a=3\Rightarrow a=1\).</p><p><strong>GS:</strong> \(y=Ae^{-2x}+Be^{-4x}+e^{-x}\), \(y'=-2Ae^{-2x}-4Be^{-4x}-e^{-x}\).</p><p><strong>ICs:</strong> \(y(0)=A+B+1=1\Rightarrow B=-A\). \(y'(0)=-2A-4B-1=0\Rightarrow -2A+4A=1\Rightarrow A=\tfrac12,\ B=-\tfrac12\).</p>\[y=\tfrac12e^{-2x}-\tfrac12e^{-4x}+e^{-x}.\]`,
      answer: String.raw`\(y=e^{-x}+\tfrac12e^{-2x}-\tfrac12e^{-4x}\)`
    },
    {
      id: "ode-t10b", kind: "tutorial", source: "Tutorial Q10(b)", paper: null, qnum: null, part: null, marks: null,
      section: "8.10", difficulty: 2,
      stem: String.raw`Solve the following differential equations subject to the given conditions:`,
      prompt: String.raw`\(\displaystyle \frac{d^2y}{dx^2}-2\frac{dy}{dx}+2y=2x^2-2\) such that \(y=1\) and \(\frac{dy}{dx}=2\) when \(x=0\).`,
      hints: [String.raw`\(m=1\pm i\).`, String.raw`Try \(ax^2+bx+c\).`],
      solution: String.raw`<p><strong>CF:</strong> \(m^2-2m+2=0\Rightarrow m=1\pm i\): \(e^x(A\cos x+B\sin x)\).</p><p><strong>PI:</strong> \(y=ax^2+bx+c\): \(2a-2(2ax+b)+2(ax^2+bx+c)=2ax^2+(2b-4a)x+(2a-2b+2c)=2x^2-2\). So \(a=1\), \(b=2\), \(2-4+2c=-2\Rightarrow c=0\). \(y_{PI}=x^2+2x\).</p><p><strong>GS:</strong> \(y=e^x(A\cos x+B\sin x)+x^2+2x\). Then \(y'=e^x\big((A+B)\cos x+(B-A)\sin x\big)+2x+2\).</p><p><strong>ICs:</strong> \(y(0)=A=1\). \(y'(0)=A+B+2=2\Rightarrow B=-1\).</p>\[y=e^x(\cos x-\sin x)+x^2+2x.\]`,
      answer: String.raw`\(y=e^x(\cos x-\sin x)+x^2+2x\)`
    },
    {
      id: "ode-t10c", kind: "tutorial", source: "Tutorial Q10(c)", paper: null, qnum: null, part: null, marks: null,
      section: "8.10", difficulty: 2,
      stem: String.raw`Solve the following differential equations subject to the given conditions:`,
      prompt: String.raw`\(y''+6y'+5y=26\sin x\) such that \(y(0)=3\) and \(y'(0)=0\).`,
      hints: [String.raw`Same CF as Example 3.19: \(Ae^{-x}+Be^{-5x}\).`, String.raw`Try \(a\cos x+b\sin x\).`],
      solution: String.raw`<p><strong>CF:</strong> \((m+1)(m+5)=0\): \(Ae^{-x}+Be^{-5x}\).</p><p><strong>PI:</strong> \(y=a\cos x+b\sin x\): \(y''+6y'+5y=(4a+6b)\cos x+(4b-6a)\sin x=26\sin x\). So \(a=-\tfrac32b\) and \(4b+9b=26\Rightarrow b=2,\ a=-3\). \(y_{PI}=2\sin x-3\cos x\).</p><p><strong>GS:</strong> \(y=Ae^{-x}+Be^{-5x}+2\sin x-3\cos x\); \(y'=-Ae^{-x}-5Be^{-5x}+2\cos x+3\sin x\).</p><p><strong>ICs:</strong> \(A+B-3=3\Rightarrow A+B=6\). \(-A-5B+2=0\Rightarrow A+5B=2\). So \(B=-1,\ A=7\).</p>\[y=7e^{-x}-e^{-5x}+2\sin x-3\cos x.\]`,
      answer: String.raw`\(y=7e^{-x}-e^{-5x}+2\sin x-3\cos x\)`
    },
    {
      id: "ode-t10d", kind: "tutorial", source: "Tutorial Q10(d)", paper: null, qnum: null, part: null, marks: null,
      section: "8.10", difficulty: 3,
      stem: String.raw`Solve the following differential equations subject to the given conditions:`,
      prompt: String.raw`\(y''+3y'+8y=-15\sinh x\) such that \(y=\frac18\) and \(y'=\frac{13}{8}\) when \(x=0\).`,
      hints: [String.raw`Write \(-15\sinh x=-\tfrac{15}2e^x+\tfrac{15}2e^{-x}\) and try \(ae^x+be^{-x}\).`, String.raw`\(m=-\tfrac32\pm\tfrac{\sqrt{23}}2i\).`],
      solution: String.raw`<p><strong>CF:</strong> \(m^2+3m+8=0\Rightarrow m=\frac{-3\pm\sqrt{9-32}}{2}=-\frac32\pm\frac{\sqrt{23}}{2}i\):</p>\[y_{CF}=e^{-3x/2}\left(A\cos\tfrac{\sqrt{23}}2x+B\sin\tfrac{\sqrt{23}}2x\right).\]<p><strong>PI:</strong> \(-15\sinh x=-\frac{15}2e^x+\frac{15}2e^{-x}\). Try \(ae^x+be^{-x}\): \(e^x\): \((1+3+8)a=12a=-\frac{15}2\Rightarrow a=-\frac58\); \(e^{-x}\): \((1-3+8)b=6b=\frac{15}2\Rightarrow b=\frac54\). \(y_{PI}=-\frac58e^x+\frac54e^{-x}\).</p><p><strong>ICs:</strong> \(y(0)=A-\frac58+\frac54=A+\frac58=\frac18\Rightarrow A=-\frac12\).<br>\(y'(0)=-\frac32A+\frac{\sqrt{23}}2B-\frac58-\frac54=\frac34+\frac{\sqrt{23}}2B-\frac{15}8=\frac{13}8\Rightarrow\frac{\sqrt{23}}2B=\frac{11}4\Rightarrow B=\frac{11}{2\sqrt{23}}\).</p>\[y=e^{-3x/2}\left(-\tfrac12\cos\tfrac{\sqrt{23}}2x+\tfrac{11}{2\sqrt{23}}\sin\tfrac{\sqrt{23}}2x\right)-\tfrac58e^x+\tfrac54e^{-x}.\]`,
      answer: String.raw`\(y=e^{-3x/2}\left(-\tfrac12\cos\tfrac{\sqrt{23}x}2+\tfrac{11}{2\sqrt{23}}\sin\tfrac{\sqrt{23}x}2\right)-\tfrac58e^x+\tfrac54e^{-x}\)`
    },
    {
      id: "ode-t10e", kind: "tutorial", source: "Tutorial Q10(e)", paper: null, qnum: null, part: null, marks: null,
      section: "8.10", difficulty: 2,
      stem: String.raw`Solve the following differential equations subject to the given conditions:`,
      prompt: String.raw`\(y''-8y'+16y=8x\) such that \(y(0)=3\) and \(y'(0)=0\).`,
      hints: [String.raw`Repeated root \(m=4\).`, String.raw`PI \(ax+b\); then \(y'(0)=4A+B+a\).`],
      solution: String.raw`<p><strong>CF:</strong> \((m-4)^2=0\): \((A+Bx)e^{4x}\).</p><p><strong>PI:</strong> \(ax+b\): \(-8a+16ax+16b=8x\Rightarrow a=\frac12,\ 16b=8a=4\Rightarrow b=\frac14\).</p><p><strong>GS:</strong> \(y=(A+Bx)e^{4x}+\frac x2+\frac14\); \(y'=(4A+B+4Bx)e^{4x}+\frac12\).</p><p><strong>ICs:</strong> \(A+\frac14=3\Rightarrow A=\frac{11}4\). \(4A+B+\frac12=0\Rightarrow B=-11-\frac12=-\frac{23}2\).</p>\[y=\left(\tfrac{11}4-\tfrac{23}2x\right)e^{4x}+\tfrac x2+\tfrac14.\]`,
      answer: String.raw`\(y=\left(\tfrac{11}4-\tfrac{23}2x\right)e^{4x}+\tfrac12x+\tfrac14\)`
    },
    {
      id: "ode-t10f", kind: "tutorial", source: "Tutorial Q10(f)", paper: null, qnum: null, part: null, marks: null,
      section: "8.10", difficulty: 3,
      stem: String.raw`Solve the following differential equations subject to the given conditions:`,
      prompt: String.raw`\(y''-2\lambda y'+\lambda^2y=4\lambda^2x^2\) such that \(y(0)=0\) and \(y'(0)=\frac{16}{\lambda}\).`,
      hints: [String.raw`\((m-\lambda)^2=0\).`, String.raw`PI \(ax^2+bx+c\): compare \(x^2\), \(x\), constant in turn.`],
      solution: String.raw`<p><strong>CF:</strong> \((m-\lambda)^2=0\): \((A+Bx)e^{\lambda x}\).</p><p><strong>PI:</strong> \(y=ax^2+bx+c\): \(2a-2\lambda(2ax+b)+\lambda^2(ax^2+bx+c)=4\lambda^2x^2\).<br>\(x^2\): \(\lambda^2a=4\lambda^2\Rightarrow a=4\). \(x\): \(-4\lambda a+\lambda^2b=0\Rightarrow b=\frac{16}\lambda\). const: \(2a-2\lambda b+\lambda^2c=0\Rightarrow 8-32+\lambda^2c=0\Rightarrow c=\frac{24}{\lambda^2}\).</p><p><strong>GS:</strong> \(y=(A+Bx)e^{\lambda x}+4x^2+\frac{16}{\lambda}x+\frac{24}{\lambda^2}\).</p><p><strong>ICs:</strong> \(y(0)=A+\frac{24}{\lambda^2}=0\Rightarrow A=-\frac{24}{\lambda^2}\). \(y'(0)=\lambda A+B+\frac{16}\lambda=\frac{16}\lambda\Rightarrow B=-\lambda A=\frac{24}{\lambda}\).</p>\[y=\frac{24}{\lambda^2}(\lambda x-1)e^{\lambda x}+4x^2+\frac{16}{\lambda}x+\frac{24}{\lambda^2}.\]`,
      answer: String.raw`\(y=\dfrac{24}{\lambda^2}(\lambda x-1)e^{\lambda x}+4x^2+\dfrac{16x}{\lambda}+\dfrac{24}{\lambda^2}\)`
    },
    /* ---------- Tutorial Q11, Q12 ---------- */
    {
      id: "ode-t11", kind: "tutorial", source: "Tutorial Q11", paper: null, qnum: null, part: null, marks: null,
      section: "8.10", difficulty: 3,
      stem: "",
      prompt: String.raw`Show that the solution to the problem \[y''+(\alpha+1)y'+\alpha y=0\] where \(\alpha\neq1\), \(y(0)=1\) and \(y'(0)=0\) is \[y(x)=\frac{e^{-\alpha x}-\alpha e^{-x}}{1-\alpha}.\] Using l'Hôpital's rule, determine the form of \(y(x)\) as \(\alpha\to1\).`,
      hints: [String.raw`\(m^2+(\alpha+1)m+\alpha=(m+1)(m+\alpha)\).`, String.raw`For the limit, treat the expression as a function of \(\alpha\) (with \(x\) fixed) and differentiate top and bottom with respect to \(\alpha\).`],
      solution: String.raw`<p><strong>Solution.</strong> \(m^2+(\alpha+1)m+\alpha=(m+1)(m+\alpha)=0\Rightarrow m=-1,-\alpha\), distinct as \(\alpha\neq1\). So \(y=Ae^{-x}+Be^{-\alpha x}\), \(y'=-Ae^{-x}-\alpha Be^{-\alpha x}\).</p><p>\(y(0)=A+B=1\); \(y'(0)=-A-\alpha B=0\Rightarrow A=-\alpha B\). Then \(B(1-\alpha)=1\Rightarrow B=\frac1{1-\alpha}\), \(A=\frac{-\alpha}{1-\alpha}\). Hence</p>\[y=\frac{e^{-\alpha x}-\alpha e^{-x}}{1-\alpha}.\]<p><strong>Limit.</strong> As \(\alpha\to1\) numerator \(\to e^{-x}-e^{-x}=0\) and denominator \(\to0\): a \(\frac00\) form. Differentiating with respect to \(\alpha\):</p>\[\lim_{\alpha\to1}y=\lim_{\alpha\to1}\frac{-xe^{-\alpha x}-e^{-x}}{-1}=xe^{-x}+e^{-x}=(1+x)e^{-x}.\]<p>This is exactly the repeated-root solution \((A+Bx)e^{-x}\) of \(y''+2y'+y=0\) with \(y(0)=1,\ y'(0)=0\), which explains where the \(xe^{mx}\) term comes from.</p>`,
      answer: String.raw`As \(\alpha\to1\): \(y=(1+x)e^{-x}\)`
    },
    {
      id: "ode-t12", kind: "tutorial", source: "Tutorial Q12", paper: null, qnum: null, part: null, marks: null,
      section: "8.9", difficulty: 3,
      stem: "",
      prompt: String.raw`By considering a function of the form \[y=(ax+b)e^{-x}\] find a particular integral to \[\frac{d^4y}{dx^4}-3\frac{d^2y}{dx^2}-4y=-6xe^{-x}.\] Hence, find the general solution to this differential equation.`,
      hints: [String.raw`Each derivative of \((ax+b)e^{-x}\) flips the sign and subtracts \(a\) from the bracket: \(y^{(n)}=(-1)^n(ax+b-na)e^{-x}\).`, String.raw`Auxiliary equation \(m^4-3m^2-4=(m^2-4)(m^2+1)\).`],
      solution: String.raw`<p><strong>PI.</strong> For \(y=(ax+b)e^{-x}\): \(y'=-(ax+b-a)e^{-x}\), \(y''=(ax+b-2a)e^{-x}\), and similarly \(y''''=(ax+b-4a)e^{-x}\). Substituting:</p>\[e^{-x}\big[(ax+b-4a)-3(ax+b-2a)-4(ax+b)\big]=e^{-x}\big[-6ax+(2a-6b)\big]=-6xe^{-x}.\]<p>So \(a=1\) and \(2a-6b=0\Rightarrow b=\frac13\): \(y_{PI}=\left(x+\frac13\right)e^{-x}\).</p><p><strong>CF.</strong> Try \(y=e^{mx}\): \(m^4-3m^2-4=(m^2-4)(m^2+1)=0\Rightarrow m=\pm2,\ \pm i\). So \(y_{CF}=Ae^{2x}+Be^{-2x}+C\cos x+D\sin x\) (four constants for a fourth-order equation). Note \(e^{-x}\) is not in the CF, so the trial needed no extra \(x\).</p><p><strong>GS.</strong></p>\[y=Ae^{2x}+Be^{-2x}+C\cos x+D\sin x+\left(x+\tfrac13\right)e^{-x}.\]`,
      answer: String.raw`\(y=Ae^{2x}+Be^{-2x}+C\cos x+D\sin x+\left(x+\tfrac13\right)e^{-x}\)`
    },
    /* ---------- Exam questions ---------- */
    {
      id: "dec24-7b", kind: "exam", source: "Dec 2024 Q7(b)", paper: "dec24", qnum: 7, part: "b", marks: 3,
      section: "8.3", difficulty: 2,
      stem: "",
      prompt: String.raw`Solve the differential equation \[\frac{dy}{dx}=y^2(1+3x^2)\] for \(y(x)\) subject to \(y(1)=-\frac12\).`,
      hints: [String.raw`Separable: \(\int y^{-2}dy=\int(1+3x^2)dx\).`, String.raw`The constant turns out to be 0.`],
      solution: String.raw`<p>Separate: \(\displaystyle\int\frac{dy}{y^2}=\int(1+3x^2)\,dx\Rightarrow-\frac1y=x+x^3+C.\) [1]</p><p>At \(x=1,\ y=-\frac12\): \(2=1+1+C\Rightarrow C=0\). [1]</p><p>So \(-\frac1y=x+x^3\), i.e.</p>\[y=-\frac{1}{x+x^3}=-\frac{1}{x(1+x^2)}.\ [1]\]`,
      answer: String.raw`\(y=-\dfrac{1}{x+x^3}\)`
    },
    {
      id: "dec24-8", kind: "exam", source: "Dec 2024 Q8", paper: "dec24", qnum: 8, part: "", marks: 9,
      section: "8.10", difficulty: 2,
      stem: "",
      prompt: String.raw`Solve the differential equation \[\frac{d^2y}{dx^2}+3\frac{dy}{dx}+2y=e^x\] subject to \(y(0)=\frac16\) and \(y'(0)=\frac76\).`,
      hints: [String.raw`\(m^2+3m+2=(m+1)(m+2)\); \(e^x\) is not in the CF.`, String.raw`PI \(ae^x\) gives \(6a=1\). Then apply the ICs to the full GS.`],
      solution: String.raw`<p><strong>CF.</strong> Try \(y=e^{mx}\): \(m^2+3m+2=(m+1)(m+2)=0\Rightarrow m=-1,-2\). So \(y_{CF}=Ae^{-x}+Be^{-2x}\).</p><p><strong>PI.</strong> \(e^x\) is not in the CF, so try \(y=ae^x\) (\(y'=y''=ae^x\)): \(a+3a+2a=6a=1\Rightarrow a=\frac16\).</p><p><strong>GS.</strong> \(y=Ae^{-x}+Be^{-2x}+\frac16e^x\), so \(y'=-Ae^{-x}-2Be^{-2x}+\frac16e^x\).</p><p><strong>ICs.</strong> \(y(0)=A+B+\frac16=\frac16\Rightarrow A+B=0\).<br>\(y'(0)=-A-2B+\frac16=\frac76\Rightarrow -A-2B=1\). With \(A=-B\): \(B-2B=1\Rightarrow B=-1,\ A=1\).</p>\[y=e^{-x}-e^{-2x}+\tfrac16e^x.\]<p><em>Mark guide (indicative):</em> auxiliary equation and roots 2, CF 1, PI trial and \(a=\frac16\) 2, GS 1, ICs giving \(A,B\) 2, final answer 1.</p>`,
      answer: String.raw`\(y=e^{-x}-e^{-2x}+\tfrac16e^{x}\)`
    },
    {
      id: "may25-6b", kind: "exam", source: "May 2025 Q6(b)", paper: "may25", qnum: 6, part: "b", marks: 4,
      section: "8.3", difficulty: 2,
      stem: "",
      prompt: String.raw`Solve the differential equation \[2+y^2\frac{dy}{dx}=\cosh x\sinh x,\] subject to \(y(0)=1\).<br><small>(As printed on the paper. The intended equation is \((2+y^2)\frac{dy}{dx}=\cosh x\sinh x\); the brackets are missing.)</small>`,
      hints: [String.raw`Separable: \(\int(2+y^2)\,dy=\int\cosh x\sinh x\,dx\).`, String.raw`\(\int\cosh x\sinh x\,dx=\tfrac12\sinh^2x\) (substitute \(u=\sinh x\)).`],
      solution: String.raw`<p>Reading the equation as \((2+y^2)\frac{dy}{dx}=\cosh x\sinh x\), separate: [1]</p>\[\int(2+y^2)\,dy=\int\cosh x\sinh x\,dx\Rightarrow 2y+\frac{y^3}{3}=\frac12\sinh^2x+C.\ [2]\]<p>At \(x=0,\ y=1\): \(2+\frac13=0+C\Rightarrow C=\frac73\). [1] So</p>\[2y+\frac{y^3}3=\frac12\sinh^2x+\frac73\quad\Longleftrightarrow\quad y^3+6y=\tfrac32\sinh^2x+7.\]<p>This implicit form is the expected answer (a cubic in \(y\) is not rearranged). Equivalently, using \(\sinh^2x=\frac{\cosh2x-1}{2}\): \(y^3+6y=\frac34\cosh2x+\frac{25}4\).</p><p><em>If taken literally</em> (\(2+y^2y'=\cosh x\sinh x\)), it is still separable: \(y^2y'=\cosh x\sinh x-2\Rightarrow\frac{y^3}{3}=\frac12\sinh^2x-2x+\frac13\), i.e. \(y^3=\frac32\sinh^2x-6x+1\). Writing your interpretation clearly is the safe approach.</p>`,
      answer: String.raw`\(2y+\tfrac13y^3=\tfrac12\sinh^2x+\tfrac73\), i.e. \(y^3+6y=\tfrac32\sinh^2x+7\)`
    },
    {
      id: "may25-7", kind: "exam", source: "May 2025 Q7", paper: "may25", qnum: 7, part: "", marks: 9,
      section: "8.9", difficulty: 3,
      stem: "",
      prompt: String.raw`Find the general solution to the equation \[\frac{d^2y}{dx^2}-10\frac{dy}{dx}+25y=e^{5x}.\]`,
      hints: [String.raw`\(m^2-10m+25=(m-5)^2\): repeated root 5. Both \(e^{5x}\) and \(xe^{5x}\) are in the CF.`, String.raw`Try \(y=ax^2e^{5x}\).`],
      solution: String.raw`<p><strong>CF.</strong> Try \(y=e^{mx}\): \(m^2-10m+25=(m-5)^2=0\Rightarrow m=5\) (repeated). So \(y_{CF}=(A+Bx)e^{5x}\).</p><p><strong>Choice of trial.</strong> The RHS \(e^{5x}\) is in the CF, and so is \(xe^{5x}\); \(ae^{5x}\) and \(axe^{5x}\) would both give 0. Because 5 is a repeated root we try \(y=ax^2e^{5x}\).</p><p><strong>Substitute.</strong></p>\[y'=a(2x+5x^2)e^{5x},\qquad y''=a(2+20x+25x^2)e^{5x}.\]\[y''-10y'+25y=ae^{5x}\big[(2+20x+25x^2)-10(2x+5x^2)+25x^2\big]=2ae^{5x}.\]<p>So \(2a=1\Rightarrow a=\frac12\), and \(y_{PI}=\frac12x^2e^{5x}\).</p><p><strong>GS.</strong></p>\[y=\left(A+Bx+\tfrac12x^2\right)e^{5x}.\]<p><em>Mark guide (indicative):</em> auxiliary equation and repeated root 2, CF 1–2, correct trial \(ax^2e^{5x}\) with reason 2, derivatives and substitution 2, \(a=\frac12\) and GS 1–2.</p>`,
      answer: String.raw`\(y=\left(A+Bx+\tfrac12x^2\right)e^{5x}\)`
    },
    {
      id: "dec25-5b", kind: "exam", source: "Dec 2025 Q5(b)", paper: "dec25", qnum: 5, part: "b", marks: 3,
      section: "8.5", difficulty: 2,
      stem: "",
      prompt: String.raw`Solve the differential equation \[x\frac{dy}{dx}+y=x\operatorname{sech}^2(x^2),\] subject to \(y(1)=\tanh(1)\).`,
      hints: [String.raw`The LHS is \(\frac{d}{dx}(xy)\) (integrating factor \(x\) for the standard form).`, String.raw`\(\int x\operatorname{sech}^2(x^2)\,dx=\tfrac12\tanh(x^2)\).`],
      solution: String.raw`<p>Standard form \(y'+\frac1xy=\operatorname{sech}^2(x^2)\) has \(I=e^{\ln x}=x\); multiplying back gives the original equation, whose LHS is exact:</p>\[\frac{d}{dx}(xy)=x\operatorname{sech}^2(x^2).\ [1]\]<p>Substituting \(u=x^2\) (\(du=2x\,dx\)): \(xy=\frac12\tanh(x^2)+C\). [1]</p><p>At \(x=1\): \(\tanh1=\frac12\tanh1+C\Rightarrow C=\frac12\tanh1\). Hence [1]</p>\[y=\frac{\tanh(x^2)+\tanh1}{2x}.\]`,
      answer: String.raw`\(y=\dfrac{\tanh(x^2)+\tanh 1}{2x}\)`
    },
    {
      id: "dec25-6", kind: "exam", source: "Dec 2025 Q6", paper: "dec25", qnum: 6, part: "", marks: 9,
      section: "8.10", difficulty: 2,
      stem: "",
      prompt: String.raw`Solve the differential equation \[\frac{d^2y}{dx^2}-2\frac{dy}{dx}+5y=4e^{3x},\] subject to \(y(0)=-1/2\) and \(y'(0)=9/2\).`,
      hints: [String.raw`\(m=1\pm2i\); \(e^{3x}\) is not in the CF.`, String.raw`PI \(ae^{3x}\): \((9-6+5)a=4\). For \(y'(0)\), the CF contributes \(\alpha A+\beta B=A+2B\).`],
      solution: String.raw`<p><strong>CF.</strong> \(m^2-2m+5=0\Rightarrow m=\frac{2\pm\sqrt{4-20}}{2}=1\pm2i\). So \(y_{CF}=e^x(A\cos2x+B\sin2x)\).</p><p><strong>PI.</strong> Try \(y=ae^{3x}\): \(9a-6a+5a=8a=4\Rightarrow a=\frac12\).</p><p><strong>GS.</strong> \(y=e^x(A\cos2x+B\sin2x)+\frac12e^{3x}\).<br>\(y'=e^x\big[(A+2B)\cos2x+(B-2A)\sin2x\big]+\frac32e^{3x}\).</p><p><strong>ICs.</strong> \(y(0)=A+\frac12=-\frac12\Rightarrow A=-1\).<br>\(y'(0)=A+2B+\frac32=\frac92\Rightarrow -1+2B=3\Rightarrow B=2\).</p>\[y=e^x(2\sin2x-\cos2x)+\tfrac12e^{3x}.\]<p><em>Mark guide (indicative):</em> auxiliary equation and complex roots 2, CF 1, PI 2, GS 1, derivative and ICs 2, final answer 1.</p>`,
      answer: String.raw`\(y=e^{x}(2\sin2x-\cos2x)+\tfrac12e^{3x}\)`
    },
    /* ---------- Drill questions ---------- */
    {
      id: "ode-d1", kind: "drill", source: "Drill", paper: null, qnum: null, part: null, marks: 9,
      section: "8.10", difficulty: 2,
      stem: "",
      prompt: String.raw`Solve \[\frac{d^2y}{dx^2}+2\frac{dy}{dx}-3y=8e^{x}\] subject to \(y(0)=1\) and \(y'(0)=0\).`,
      hints: [String.raw`\(m=1,-3\): \(e^x\) is in the CF, so try \(axe^x\).`, String.raw`Using the \(ue^{kx}\) shortcut with \(k=1\): \(u''+4u'=8\) with \(u=ax\) gives \(4a=8\).`],
      solution: String.raw`<p><strong>CF:</strong> \(m^2+2m-3=(m-1)(m+3)=0\): \(Ae^x+Be^{-3x}\).</p><p><strong>PI:</strong> \(e^x\) is in the CF (simple root), so try \(y=axe^x\): \(y'=a(1+x)e^x\), \(y''=a(2+x)e^x\). Then \(ae^x\big[(2+x)+2(1+x)-3x\big]=4ae^x=8e^x\Rightarrow a=2\).</p><p><strong>GS:</strong> \(y=Ae^x+Be^{-3x}+2xe^x\); \(y'=Ae^x-3Be^{-3x}+2(1+x)e^x\).</p><p><strong>ICs:</strong> \(A+B=1\); \(A-3B+2=0\). Subtracting: \(4B=3\Rightarrow B=\frac34,\ A=\frac14\).</p>\[y=\tfrac14e^x+\tfrac34e^{-3x}+2xe^x.\]`,
      answer: String.raw`\(y=\left(\tfrac14+2x\right)e^x+\tfrac34e^{-3x}\)`
    },
    {
      id: "ode-d2", kind: "drill", source: "Drill", paper: null, qnum: null, part: null, marks: 9,
      section: "8.10", difficulty: 2,
      stem: "",
      prompt: String.raw`Solve \[\frac{d^2y}{dx^2}+4y=8x^2\] subject to \(y(0)=0\) and \(y'(0)=2\).`,
      hints: [String.raw`CF \(A\cos2x+B\sin2x\); PI \(ax^2+bx+c\).`],
      solution: String.raw`<p><strong>CF:</strong> \(m=\pm2i\): \(A\cos2x+B\sin2x\).</p><p><strong>PI:</strong> \(y=ax^2+bx+c\): \(2a+4ax^2+4bx+4c=8x^2\Rightarrow a=2,\ b=0,\ 2a+4c=0\Rightarrow c=-1\). \(y_{PI}=2x^2-1\).</p><p><strong>GS:</strong> \(y=A\cos2x+B\sin2x+2x^2-1\); \(y'=-2A\sin2x+2B\cos2x+4x\).</p><p><strong>ICs:</strong> \(A-1=0\Rightarrow A=1\); \(2B=2\Rightarrow B=1\).</p>\[y=\cos2x+\sin2x+2x^2-1.\]`,
      answer: String.raw`\(y=\cos2x+\sin2x+2x^2-1\)`
    },
    {
      id: "ode-d3", kind: "drill", source: "Drill", paper: null, qnum: null, part: null, marks: null,
      section: "8.9", difficulty: 3,
      stem: "",
      prompt: String.raw`Find the general solution of \[\frac{d^2y}{dx^2}+4y=4\cos2x.\]`,
      hints: [String.raw`\(\cos2x\) is in the CF, so multiply the usual trial by \(x\): \(x(a\cos2x+b\sin2x)\).`],
      solution: String.raw`<p><strong>CF:</strong> \(m=\pm2i\): \(A\cos2x+B\sin2x\). The RHS \(\cos2x\) is in the CF, so \(a\cos2x+b\sin2x\) would give 0.</p><p><strong>PI:</strong> try \(y=x(a\cos2x+b\sin2x)\). Writing \(y=xv\) with \(v=a\cos2x+b\sin2x\) (so \(v''=-4v\)): \(y''=2v'+xv''=2v'-4xv\), hence \(y''+4y=2v'=2(-2a\sin2x+2b\cos2x)=4\cos2x\). So \(a=0,\ b=1\): \(y_{PI}=x\sin2x\).</p><p><strong>GS:</strong> \(y=A\cos2x+B\sin2x+x\sin2x\).</p><p>(This "multiply by \(x\)" for trig is the same rule as for exponentials; the notes only state it for exponentials.)</p>`,
      answer: String.raw`\(y=A\cos2x+B\sin2x+x\sin2x\)`
    }
  ]
});
