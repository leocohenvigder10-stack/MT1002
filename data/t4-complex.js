registerTopic({
  id: 4,
  slug: "complex",
  title: "Complex Numbers",
  short: "Complex",
  notesFile: "ComplexLectureNotes-3.pdf",
  intro: String.raw`<p>The notes build the complex numbers \( \mathbb{C} = \{a+bi : a,b\in\mathbb{R}\} \) from the single rule \( i^2=-1 \), then develop arithmetic (including division by the conjugate), the Argand diagram, modulus and principal argument, loci (circles, ellipses, perpendicular bisectors, lines), modulus-argument form, de Moivre's theorem, \(n\)-th roots and finally Euler's formula and polar form \( re^{i\theta} \).</p><p>Complex numbers are always Question 1 of the exam (about 10 marks). Every recent paper asks the same sequence: two quick arithmetic calculations, put a number \(w\) into modulus-argument or polar form, find all \(n\)-th roots of \(w\), and sketch a locus then reason about where it meets something else.</p>`,
  examFocus: [
    String.raw`<b>Arithmetic in the form \(a+bi\)</b> (1 mark each): a product with a power of \(i\), and a quotient done by multiplying top and bottom by the conjugate — Dec 24, May 25, Dec 25 Q1(a).`,
    String.raw`<b>Modulus-argument / polar form of \(w\)</b>, always a number <i>not</i> in the first quadrant (\(2-2\sqrt3 i\), \(-2\sqrt3+2i\), \(-3+\sqrt3 i\)), so the quadrant correction for Arg matters — Q1(b) on all three papers.`,
    String.raw`<b>All \(n\)-th roots of \(w\)</b> in modulus-argument form (\(z^4=w\) Dec 24, \(z^3=w\) May 25, cube roots Dec 25): modulus \(|w|^{1/n}\), arguments \((\operatorname{Arg}w+2\pi k)/n\), \(k=0,\dots,n-1\) — Q1(c).`,
    String.raw`<b>Sketching loci</b>: circle \(|z-w|=r\) (Dec 24, May 25), perpendicular bisector \(|z-a|=|z-b|\) (Dec 24), ellipse \(|z-a|+|z-b|=r\) (Dec 25) — Q1(d).`,
    String.raw`<b>Using the sketch</b>: intersect a circle with a line (Dec 24), maximise \(|z|\) on a circle (May 25), count intersections of an ellipse with a line (Dec 25) — Q1(e) / Q1(d)(ii).`
  ],
  sections: [
    {
      id: "1",
      title: "Introduction and definition of complex numbers",
      html: String.raw`<p>Real polynomials need not have real roots: \(x^2+1=0\) would need \(x^2=-1\), and no real number squares to a negative number. We therefore invent a symbol \(i\), the <b>imaginary unit</b>, with the single defining property \(i^2=-1\) (informally \(i=\sqrt{-1}\)). Then \(\sqrt{-a}=i\sqrt a\) for \(a \gt 0\), so every quadratic has roots. (Historically \(i\) arose from Bombelli's work on cubic equations.)</p>
<div class="defn"><h4>Definition 1.1 (Complex number, real and imaginary parts)</h4><p>A <b>complex number</b> is an expression \(z=a+bi\) with \(a,b\in\mathbb{R}\) and \(i^2=-1\). The set of all complex numbers is \(\mathbb{C}\).</p><ul><li>\(a=\operatorname{Re}(z)\) is the <b>real part</b>; \(b=\operatorname{Im}(z)\) is the <b>imaginary part</b> (a real number — it does <i>not</i> include the \(i\)).</li><li>\(z\) is <b>real</b> if \(\operatorname{Im}(z)=0\) and <b>purely imaginary</b> if \(\operatorname{Re}(z)=0\).</li></ul></div>
<p>Conventions: write \(bi\) for \(0+bi\), \(a\) for \(a+0i\) (so \(\mathbb{R}\subset\mathbb{C}\)), \(a-4i\) for \(a+(-4)i\), and \(a+i\) for \(a+1i\). Engineers often write \(j\) instead of \(i\).</p>
<div class="example"><h4>Example</h4><p>Find the real and imaginary parts of \(z_1=7-6i\), \(z_2=18i\), \(z_3=2\).</p><div class="working">\(\operatorname{Re}(z_1)=7,\ \operatorname{Im}(z_1)=-6\). \(z_2=0+18i\) so \(\operatorname{Re}(z_2)=0\) (purely imaginary), \(\operatorname{Im}(z_2)=18\). \(z_3=2+0i\) so \(\operatorname{Re}(z_3)=2,\ \operatorname{Im}(z_3)=0\) (real).</div></div>
<div class="pitfall"><h4>Common mistake</h4><p>\(\operatorname{Im}(3-4i)=-4\), not \(-4i\). The imaginary part is a real number.</p></div>`
    },
    {
      id: "2.1",
      title: "Addition, subtraction and multiplication",
      html: String.raw`<p>Treat \(a+bi\) exactly like a linear polynomial \(a+bx\), collecting real terms and \(i\)-terms, and replace every \(i^2\) by \(-1\).</p>
<div class="defn"><h4>Definition 2.1 (Complex arithmetic)</h4><p>For \(z=a+bi,\ w=c+di\):</p>\[ z\pm w=(a\pm c)+(b\pm d)i,\qquad zw=(ac-bd)+(ad+bc)i. \]</div>
<p>Do not memorise the product formula — expand the brackets and use \(i^2=-1\).</p>
<div class="thm"><h4>Powers of \(i\)</h4><p>\(i^1=i,\ i^2=-1,\ i^3=-i,\ i^4=1\), and then the pattern repeats with period 4: \(i^n\) depends only on the remainder of \(n\) on division by 4. Also \((-i)^2=-1\).</p></div>
<div class="example"><h4>Example 2.2</h4><p>Let \(z=3-4i,\ w=-2+2i\). Find \(z+w,\ z-w,\ zw\).</p><div class="working">\(z+w=(3-2)+(-4+2)i=1-2i\).<br>\(z-w=(3+2)+(-4-2)i=5-6i\).<br>\(zw=(3)(-2)+(3)(2i)+(-4i)(-2)+(-4i)(2i)=-6+6i+8i-8i^2=-6+14i+8=2+14i\).</div></div>
<div class="example"><h4>Example (exam style)</h4><p>Write \((2+3i)(4-i)+i^4\) in the form \(a+bi\).</p><div class="working">\((2+3i)(4-i)=8-2i+12i-3i^2=8+10i+3=11+10i\). Since \(i^4=1\), the answer is \(12+10i\).</div></div>`
    },
    {
      id: "2.2",
      title: "Complex conjugates and division",
      html: String.raw`<p>Dividing by a real number \(c\neq0\) is easy: \((a+bi)/c=a/c+(b/c)i\). To divide by a complex number we first make the denominator real, using the conjugate.</p>
<div class="defn"><h4>Definition 2.3 (Complex conjugate)</h4><p>The <b>complex conjugate</b> of \(z=a+bi\) is \(\bar z=a-bi\) (negate the imaginary part). E.g. \(\overline{2+3i}=2-3i\), \(\overline{18i}=-18i\), \(\bar 2=2\).</p></div>
<div class="thm"><h4>Lemma 2.5</h4><p>For any \(z=a+bi\), \(z\bar z=a^2+b^2\), a non-negative real number.</p><p><i>Proof.</i> \((a+bi)(a-bi)=a^2-abi+abi-b^2i^2=a^2+b^2\). \(\square\)</p></div>
<div class="method"><h4>Method: dividing \(z/w\)</h4><ol><li>Multiply numerator and denominator by \(\bar w\): \(\dfrac{z}{w}=\dfrac{z\bar w}{w\bar w}\).</li><li>The denominator \(w\bar w=c^2+d^2\) is real and positive (as \(w\ne0\)).</li><li>Expand the numerator and divide its real and imaginary parts by \(c^2+d^2\).</li></ol></div>
<div class="example"><h4>Example 2.6</h4><p>With \(z=3-4i,\ w=-2+2i\), find \(z/w\) and \(w/z\).</p><div class="working">\(\dfrac{3-4i}{-2+2i}=\dfrac{(3-4i)(-2-2i)}{(-2+2i)(-2-2i)}=\dfrac{-6-6i+8i+8i^2}{4+4}=\dfrac{-14+2i}{8}=-\dfrac74+\dfrac14 i.\)<br>\(\dfrac{-2+2i}{3-4i}=\dfrac{(-2+2i)(3+4i)}{9+16}=\dfrac{-6-8i+6i+8i^2}{25}=\dfrac{-14-2i}{25}=-\dfrac{14}{25}-\dfrac{2}{25}i.\)</div></div>
<div class="pitfall"><h4>Common mistake</h4><p>Multiplying only the denominator by \(\bar w\), or multiplying by \(-w\) instead of \(\bar w\). You multiply top <i>and</i> bottom by the conjugate of the <i>bottom</i>.</p></div>`
    },
    {
      id: "2.3",
      title: "More on arithmetic and conjugates",
      html: String.raw`<div class="thm"><h4>Proposition 2.7 (Properties of the conjugate)</h4><p>For \(z=a+bi\):</p><ul><li>\(\operatorname{Re}(\bar z)=\operatorname{Re}(z)\), \(\operatorname{Im}(\bar z)=-\operatorname{Im}(z)\);</li><li>\(z\) real \(\Rightarrow \bar z=z\); \(z\) purely imaginary \(\Rightarrow\bar z=-z\);</li><li>\(z+\bar z=2\operatorname{Re}(z)=2a\) and \(z-\bar z=2i\operatorname{Im}(z)=2bi\);</li><li>\(z\bar z=a^2+b^2\);</li><li>\(\bar{\bar z}=z\).</li></ul></div>
<div class="pitfall"><h4>Note on \(z-\bar z\)</h4><p>The printed notes write \(z-\bar z=2\operatorname{Im}(z)=2b\); this is a typo. Directly, \((a+bi)-(a-bi)=2bi\), so \(z-\bar z=2i\operatorname{Im}(z)\).</p></div>
<div class="thm"><h4>Rules of arithmetic (inherited from \(\mathbb{R}\))</h4><p>For all \(z_1,z_2,z_3\in\mathbb{C}\):</p><ul><li>associativity: \((z_1+z_2)+z_3=z_1+(z_2+z_3)\), \((z_1z_2)z_3=z_1(z_2z_3)\);</li><li>commutativity: \(z_1+z_2=z_2+z_1\), \(z_1z_2=z_2z_1\);</li><li>distributivity: \(z_1(z_2+z_3)=z_1z_2+z_1z_3\).</li></ul><p>These are proved by writing \(z_n=a_n+ib_n\), expanding both sides with Definition 2.1, and using the corresponding rules for real numbers.</p></div>
<div class="aside"><h4>Useful extra conjugate rules (needed for tutorial Q8, Q15)</h4><p>\(\overline{z+w}=\bar z+\bar w\), \(\overline{zw}=\bar z\,\bar w\), and hence \(\overline{z^n}=\bar z^{\,n}\). Proof of the product rule: with \(z=a+bi,\ w=c+di\), \(\overline{zw}=(ac-bd)-(ad+bc)i\) and \(\bar z\bar w=(a-bi)(c-di)=(ac-bd)-(ad+bc)i\). Also \(|z|^2=z\bar z\) (see 3.3).</p></div>`
    },
    {
      id: "2.4",
      title: "Solving polynomial equations",
      html: String.raw`<p>Linear equations in \(z\) are solved exactly as in \(\mathbb{R}\). For a quadratic \(az^2+bz+c=0\) with real coefficients, the quadratic formula still holds:</p>\[ z=\frac{-b\pm\sqrt{b^2-4ac}}{2a}, \]<p>and when the discriminant \(b^2-4ac \lt 0\) we use \(\sqrt{-D}=i\sqrt D\).</p>
<div class="example"><h4>Example 2.10</h4><p>Solve \(z^2+2z+2=0\).</p><div class="working">\(z=\dfrac{-2\pm\sqrt{4-8}}{2}=\dfrac{-2\pm\sqrt{-4}}{2}=\dfrac{-2\pm2i}{2}=-1\pm i.\)</div></div>
<p>Notice the roots \(-1+i\) and \(-1-i\) are conjugates of each other. This is always true for real polynomials (tutorial Q15): non-real roots come in conjugate pairs.</p>`
    },
    {
      id: "3.1",
      title: "The complex plane and Argand diagrams",
      html: String.raw`<p>A complex number \(z=a+bi\) is determined by the pair of reals \((a,b)\), so we plot it as the point \((a,b)\) — or as the vector from the origin to that point — in a plane whose horizontal axis is the <b>real axis</b> (labelled Re) and vertical axis the <b>imaginary axis</b> (labelled Im).</p>
<div class="defn"><h4>Definition 3.2 (Complex plane, Argand diagram)</h4><p>The <b>complex (Argand) plane</b> is the Cartesian plane with the \(x\)-axis representing real parts and the \(y\)-axis imaginary parts. An <b>Argand diagram</b> is a picture of complex numbers drawn as points or vectors in this plane.</p></div>
<div class="method"><h4>Plotting \(z=a+bi\)</h4><ol><li>Draw and label the Re and Im axes.</li><li>Go \(a\) along the real axis and \(b\) up the imaginary axis; mark and label the point (optionally draw the arrow from 0).</li><li>Real numbers lie on the real axis; purely imaginary numbers on the imaginary axis.</li></ol></div>
<p>The conjugate \(\bar z=a-bi\) is the <b>mirror image of \(z\) in the real axis</b>.</p>
<div class="example"><h4>Example 3.1</h4><p>Plot \(u=-2+4i\), \(v=-3i\), \(w=-5\), \(z=3+2i\) and \(\bar z\).</p><div class="working">\(u\) is the point \((-2,4)\) (second quadrant); \(v=(0,-3)\) on the negative imaginary axis; \(w=(-5,0)\) on the negative real axis; \(z=(3,2)\) and \(\bar z=(3,-2)\), its reflection in the real axis.</div></div>`
    },
    {
      id: "3.3",
      title: "Modulus and argument; finding the modulus",
      html: String.raw`<div class="defn"><h4>Definition 3.3 (Modulus, principal argument)</h4><p>View \(z=a+bi\) as a vector in the Argand plane.</p><ul><li>The <b>modulus</b> \(|z|\) is its length, i.e. the distance from 0 to \(z\). It is real and \(\ge0\), with \(|z|=0\) only for \(z=0\).</li><li>The <b>principal argument</b> \(\operatorname{Arg}z\) is the angle from the positive real axis to the vector, measured <b>anticlockwise</b>, in radians. <b>In these notes \(\operatorname{Arg}z\in[0,2\pi)\).</b></li></ul></div>
<div class="pitfall"><h4>Which range for Arg?</h4><p>The notes use \([0,2\pi)\). Many books (and calculators) use \((-\pi,\pi]\), where clockwise angles are negative. The two differ by \(2\pi\) for numbers below the real axis: e.g. \(\operatorname{Arg}(1-i)=7\pi/4\) in the notes' convention, \(-\pi/4\) in the other. Either gives the same complex number; on this site we follow the notes and mention the alternative where it helps. \(\operatorname{Arg}0\) is undefined.</p></div>
<div class="thm"><h4>Modulus formula</h4>\[ |z|=\sqrt{a^2+b^2}=\sqrt{\operatorname{Re}(z)^2+\operatorname{Im}(z)^2}. \]<p>This is Pythagoras on the right-angled triangle with legs \(|a|\) and \(|b|\); it works in every quadrant because \((-a)^2=a^2\). Equivalently \(|z|^2=z\bar z\).</p></div>
<div class="example"><h4>Examples 3.4</h4><p>Find \(|1+i\sqrt3|\), \(|3-3i|\), \(|-2|\).</p><div class="working">\(|1+i\sqrt3|=\sqrt{1+3}=2\). \(|3-3i|=\sqrt{9+9}=\sqrt{18}=3\sqrt2\). \(|-2|=\sqrt{4+0}=2\).</div></div>`
    },
    {
      id: "3.5",
      title: "Finding the principal argument",
      html: String.raw`<p>If \(\theta=\operatorname{Arg}z\) then \(\cos\theta=\dfrac{a}{|z|}\), \(\sin\theta=\dfrac{b}{|z|}\) and \(\tan\theta=\dfrac ba\). But \(\arctan\) only returns angles in \((-\pi/2,\pi/2)\), so \(\theta=\arctan(b/a)\) is only correct in the first (and, in the other convention, fourth) quadrant. Always work with the <b>reference angle</b> in the triangle.</p>
<div class="method"><h4>Recipe for \(\operatorname{Arg}z\) (notes' range \([0,2\pi)\))</h4><ol><li>Draw \(z\) on an Argand diagram.</li><li>If \(z\) is on an axis read Arg off directly: positive real axis \(0\); positive imaginary axis \(\pi/2\); negative real axis \(\pi\); negative imaginary axis \(3\pi/2\).</li><li>Otherwise drop a perpendicular to the real axis to form a right-angled triangle with positive side lengths \(|a|\), \(|b|\).</li><li>Find the acute angle \(\varphi=\arctan\left(|b|/|a|\right)\in(0,\pi/2)\) that the vector makes with the real axis.</li><li>Adjust by quadrant: 1st: \(\varphi\); 2nd: \(\pi-\varphi\); 3rd: \(\pi+\varphi\); 4th: \(2\pi-\varphi\) (equivalently \(-\varphi\) in the \((-\pi,\pi]\) convention).</li></ol></div>
<div class="example"><h4>Example 3.5–3.7</h4><p>Find \(\operatorname{Arg}\) of \(1+i\sqrt3\), \(-1+i\sqrt3\), \(-2-2i\).</p><div class="working">\(1+i\sqrt3\): first quadrant, \(\varphi=\arctan\sqrt3=\pi/3\), so \(\operatorname{Arg}=\pi/3\).<br>\(-1+i\sqrt3\): second quadrant, \(\varphi=\arctan(\sqrt3/1)=\pi/3\), so \(\operatorname{Arg}=\pi-\pi/3=2\pi/3\). (A calculator gives \(\arctan(-\sqrt3)=-\pi/3\), which is wrong: that angle points into the 4th quadrant.)<br>\(-2-2i\): third quadrant, \(\varphi=\arctan(2/2)=\pi/4\), so \(\operatorname{Arg}=\pi+\pi/4=5\pi/4\) (or \(-3\pi/4\)).</div></div>
<div class="aside"><h4>Standard values you must know</h4><p>\(\tan(\pi/6)=1/\sqrt3,\ \tan(\pi/4)=1,\ \tan(\pi/3)=\sqrt3\); \(\cos(\pi/6)=\sqrt3/2,\ \sin(\pi/6)=1/2\); \(\cos(\pi/4)=\sin(\pi/4)=1/\sqrt2\); \(\cos(\pi/3)=1/2,\ \sin(\pi/3)=\sqrt3/2\). Exam numbers are built from these.</p></div>`
    },
    {
      id: "4.1",
      title: "Line lengths and distances",
      html: String.raw`<p>The distance between the points \(z=a+bi\) and \(w=c+di\) is \(\sqrt{(a-c)^2+(b-d)^2}\). Since \(z-w=(a-c)+(b-d)i\), this is exactly a modulus:</p>
<div class="thm"><h4>Distance</h4>\[ \text{distance from } z \text{ to } w = |z-w|. \]</div>
<p>This is the key to reading loci: <b>\(|z-w|\) means "distance from \(z\) to \(w\)"</b>. Rewrite things like \(|z-1-i|\) as \(|z-(1+i)|\) (distance to \(1+i\)) and \(|z+2|\) as \(|z-(-2)|\) (distance to \(-2\)).</p>
<div class="pitfall"><h4>Common mistake</h4><p>\(|z+2i|\) is the distance from \(z\) to \(-2i\), not to \(2i\).</p></div>`
    },
    {
      id: "4.2",
      title: "Circles and ellipses",
      html: String.raw`<div class="defn"><h4>Definition 4.1 (Circle)</h4><p>For fixed \(w\in\mathbb{C}\) and \(r \gt 0\), the solutions of \(|z-w|=r\) form the <b>circle with centre \(w\) and radius \(r\)</b> (all points at distance \(r\) from \(w\)).</p></div>
<div class="defn"><h4>Definition 4.2 (Ellipse)</h4><p>For fixed \(w,v\in\mathbb{C}\) and \(r \gt |w-v|\), the solutions of \(|z-w|+|z-v|=r\) form the <b>ellipse with foci \(w\) and \(v\)</b> whose major axis (longest chord) has length \(r\).</p></div>
<div class="method"><h4>Sketching an ellipse \(|z-w|+|z-v|=r\)</h4><ol><li>Mark the foci \(w,v\). The centre is the midpoint \((w+v)/2\); the major axis lies along the line through the foci.</li><li>Semi-major axis \(A=r/2\); half the focal distance \(c=|w-v|/2\); semi-minor axis \(B=\sqrt{A^2-c^2}\).</li><li>The ends of the major axis are at distance \(A\) from the centre along the focal line; the ends of the minor axis at distance \(B\) along the perpendicular line through the centre.</li><li>Draw a smooth oval through these four points, enclosing both foci.</li></ol></div>
<div class="aside"><h4>Inequalities (tutorial Q7(d))</h4><p>\(|z-w|\le r\) is the closed disc (circle plus inside); \(|z-w|\lt r\) is the open disc (draw the circle dashed); \(|z-w| \gt r\) is the outside. A point \(z_0\) is inside the ellipse \(|z-w|+|z-v|=r\) exactly when \(|z_0-w|+|z_0-v|\lt r\).</p></div>
<div class="example"><h4>Example</h4><p>Describe \(|z-i|+|z+i|=6\).</p><div class="working">Foci \(i\) and \(-i\), centre 0, major axis along the imaginary axis with \(A=3\), \(c=1\), \(B=\sqrt{9-1}=2\sqrt2\). Cartesian equation \(\dfrac{x^2}{8}+\dfrac{y^2}{9}=1\); it passes through \(\pm3i\) and \(\pm2\sqrt2\).</div></div>`
    },
    {
      id: "4.3",
      title: "Lines",
      html: String.raw`<div class="defn"><h4>Definition 4.3 (Perpendicular bisector)</h4><p>The solutions of \(|z-w|=|z-v|\) are the points equidistant from \(w\) and \(v\): the <b>perpendicular bisector</b> of the segment from \(w\) to \(v\) (the line through the midpoint, perpendicular to the segment).</p></div>
<div class="thm"><h4>Horizontal and vertical lines</h4><p>The vertical line through \(w\): \(\operatorname{Re}(z)=\operatorname{Re}(w)\), i.e. \(\operatorname{Re}(z-w)=0\).<br>The horizontal line through \(w\): \(\operatorname{Im}(z-w)=0\).</p></div>
<div class="method"><h4>Getting a Cartesian equation (to check a sketch)</h4><p>Put \(z=x+iy\), square both sides of a modulus equation and simplify. E.g. \(|z-1|=|z-i|\): \((x-1)^2+y^2=x^2+(y-1)^2 \Rightarrow -2x=-2y\Rightarrow y=x\).</p></div>
<div class="defn"><h4>Half-lines: \(\operatorname{Arg}(z-w)=\theta\) (exercise in the notes)</h4><p>\(\operatorname{Arg}(z-w)=\theta\) says the vector from \(w\) to \(z\) points in direction \(\theta\). The solution set is the <b>half-line (ray) starting at \(w\) at angle \(\theta\)</b> to the positive real direction, <b>not including \(w\) itself</b> (\(\operatorname{Arg} 0\) is undefined). Adding \(|z-w|\le r\) cuts it down to a segment of length \(r\).</p></div>
<div class="aside"><h4>Lines through the origin</h4><p>\(\operatorname{Im}(z)=\operatorname{Re}(z)\) is the line \(y=x\); \(\operatorname{Im}(z)=-\operatorname{Re}(z)\) is \(y=-x\) (Dec 2025 Q1(e)).</p></div>`
    },
    {
      id: "5.1",
      title: "Modulus-argument form",
      html: String.raw`<p>With \(r=|z|\) and \(\theta=\operatorname{Arg}z\), trigonometry in the triangle gives \(a=r\cos\theta\), \(b=r\sin\theta\). Hence:</p>
<div class="defn"><h4>Definition 5.1 (Modulus-argument form)</h4>\[ z=r(\cos\theta+i\sin\theta),\qquad r=|z|=\sqrt{a^2+b^2},\ \ \theta=\operatorname{Arg}z. \]<p>Sometimes written \(z=r\operatorname{cis}\theta\). The pair \((r,\theta)\) determines \(z\) uniquely.</p></div>
<div class="method"><h4>Converting \(a+bi\to\) mod-arg form</h4><ol><li>\(r=\sqrt{a^2+b^2}\).</li><li>Find Arg with the quadrant recipe of 3.5.</li><li>Write \(r(\cos\theta+i\sin\theta)\) — keep the brackets and the same angle in both cos and sin.</li></ol></div>
<div class="example"><h4>Examples 5.2</h4><div class="working">\(1+i\sqrt3=2(\cos\tfrac\pi3+i\sin\tfrac\pi3)\); \(-1+i\sqrt3=2(\cos\tfrac{2\pi}3+i\sin\tfrac{2\pi}3)\); \(-2-2i=2\sqrt2(\cos\tfrac{5\pi}4+i\sin\tfrac{5\pi}4)\).</div></div>
<div class="example"><h4>Example (Dec 2024 Q1(b))</h4><p>Write \(w=2-2\sqrt3 i\) in modulus-argument form.</p><div class="working">\(|w|=\sqrt{4+12}=4\). Fourth quadrant; \(\varphi=\arctan(2\sqrt3/2)=\pi/3\); \(\operatorname{Arg}w=2\pi-\pi/3=5\pi/3\). So \(w=4(\cos\tfrac{5\pi}{3}+i\sin\tfrac{5\pi}3)\) [equivalently \(4(\cos(-\tfrac\pi3)+i\sin(-\tfrac\pi3))\)].</div></div>
<div class="pitfall"><h4>Common mistake</h4><p>Writing \(4(\cos\tfrac\pi3-i\sin\tfrac\pi3)\). Although numerically equal, that is not in the form \(r(\cos\theta+i\sin\theta)\); there must be a plus sign, with the sign carried by the angle.</p></div>`
    },
    {
      id: "5.2",
      title: "Multiplying in modulus-argument form",
      html: String.raw`<div class="thm"><h4>Proposition 5.3</h4><p>For non-zero \(z,w\):</p>\[ |zw|=|z||w|,\qquad \operatorname{Arg}(zw)=\operatorname{Arg}z+\operatorname{Arg}w+2\pi k \text{ for some } k\in\mathbb{Z}. \]<p>So: <b>multiply the moduli and add the arguments</b>, then add or subtract \(2\pi\) if needed to get back into \([0,2\pi)\).</p></div>
<p><i>Idea of proof.</i> With \(z=|z|(\cos\theta+i\sin\theta)\), \(w=|w|(\cos\varphi+i\sin\varphi)\):</p>\[ zw=|z||w|\big[(\cos\theta\cos\varphi-\sin\theta\sin\varphi)+i(\sin\theta\cos\varphi+\cos\theta\sin\varphi)\big]=|z||w|\big(\cos(\theta+\varphi)+i\sin(\theta+\varphi)\big) \]<p>by the angle-addition formulae. The modulus statement can also be checked directly: \((ac-bd)^2+(ad+bc)^2=(a^2+b^2)(c^2+d^2)\).</p>
<div class="example"><h4>Example 5.4</h4><p>\(z=1+i\sqrt3=2(\cos\frac\pi3+i\sin\frac\pi3)\), \(w=-1+i\sqrt3=2(\cos\frac{2\pi}3+i\sin\frac{2\pi}3)\). Find \(zw\) and \(w^2\).</p><div class="working">\(|zw|=4\), \(\operatorname{Arg}(zw)=\pi/3+2\pi/3=\pi\): \(zw=4(\cos\pi+i\sin\pi)=-4\). Check: \((1+i\sqrt3)(-1+i\sqrt3)=-1-3=-4\).<br>\(|w^2|=4\), \(\operatorname{Arg}(w^2)=4\pi/3\in[0,2\pi)\): \(w^2=4(\cos\frac{4\pi}3+i\sin\frac{4\pi}3)\).</div></div>`
    },
    {
      id: "5.3",
      title: "Powers of a complex number",
      html: String.raw`<p>Applying Proposition 5.3 repeatedly to \(z\cdot z\cdots z\):</p>
<div class="thm"><h4>Lemma 5.5 / Proposition 5.6</h4><p>For \(z\ne0\) and any integer \(n\) (positive, zero or negative):</p>\[ |z^n|=|z|^n,\qquad \operatorname{Arg}(z^n)=n\operatorname{Arg}z+2\pi k\ \text{ for some } k\in\mathbb{Z}. \]</div>
<p>For negative powers, \(z^{-n}=1/z^n\); from \(z^nz^{-n}=1\) we get \(|z^{-n}|=|z|^{-n}\) and \(\operatorname{Arg}z^{-n}=-n\operatorname{Arg}z+2\pi k\). For \(n=0\), \(z^0=1\).</p>
<div class="example"><h4>Example</h4><p>Find \((1+i)^{-2}\).</p><div class="working">\(|1+i|=\sqrt2\), \(\operatorname{Arg}=\pi/4\). So \(|(1+i)^{-2}|=(\sqrt2)^{-2}=\tfrac12\) and the argument is \(-\pi/2\equiv3\pi/2\). Hence \((1+i)^{-2}=\tfrac12(\cos\tfrac{3\pi}2+i\sin\tfrac{3\pi}2)=-\tfrac12 i\). (Check: \((1+i)^2=2i\), \(1/(2i)=-i/2\).)</div></div>`
    },
    {
      id: "5.4",
      title: "de Moivre's theorem",
      html: String.raw`<div class="thm"><h4>Theorem 5.7 (de Moivre)</h4><p>For every integer \(n\) and real \(\theta\):</p>\[ (\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta. \]<p>Hence if \(z=r(\cos\theta+i\sin\theta)\), then \(z^n=r^n(\cos n\theta+i\sin n\theta)\).</p></div>
<p><i>Proof sketch.</i> If \(\theta\in[0,2\pi)\), \(\cos\theta+i\sin\theta\) is in mod-arg form with modulus 1, so by Proposition 5.6 its \(n\)-th power has modulus 1 and argument \(n\theta+2\pi k\); since cos and sin are \(2\pi\)-periodic the result follows. For other \(\theta\), subtract a multiple of \(2\pi\) first.</p>
<div class="method"><h4>Method: computing \(z^n\)</h4><ol><li>Write \(z=r(\cos\theta+i\sin\theta)\).</li><li>\(z^n=r^n(\cos n\theta+i\sin n\theta)\).</li><li>Reduce \(n\theta\) by multiples of \(2\pi\) and evaluate cos and sin exactly.</li></ol></div>
<div class="example"><h4>Examples 5.8</h4><p>With \(z=1+i\sqrt3=2(\cos\frac\pi3+i\sin\frac\pi3)\), find \(z^9\) and \(z^{212}\).</p><div class="working">\(z^9=2^9(\cos3\pi+i\sin3\pi)=512(-1)=-512\).<br>\(z^{212}=2^{212}(\cos\tfrac{212\pi}3+i\sin\tfrac{212\pi}3)\). Since \(\tfrac{212\pi}{3}=35\cdot2\pi+\tfrac{2\pi}3\), this is \(2^{212}(-\tfrac12+\tfrac{\sqrt3}2 i)=-2^{211}+2^{211}\sqrt3\,i\).</div></div>`
    },
    {
      id: "5.5",
      title: "Multiple angle formulae",
      html: String.raw`<p>Expanding \((\cos\theta+i\sin\theta)^n\) by brackets (or the binomial theorem) and comparing with \(\cos n\theta+i\sin n\theta\) gives formulae for \(\cos n\theta\) and \(\sin n\theta\).</p>
<div class="method"><h4>Method</h4><ol><li>Write \(c=\cos\theta,\ s=\sin\theta\). By de Moivre, \(\cos n\theta+i\sin n\theta=(c+is)^n\).</li><li>Expand \((c+is)^n\) using \(i^2=-1,\ i^3=-i,\ i^4=1\).</li><li>Equate real parts (gives \(\cos n\theta\)) and imaginary parts (gives \(\sin n\theta\)).</li><li>Use \(s^2=1-c^2\) or \(c^2=1-s^2\) to write the answer in the requested form.</li></ol></div>
<div class="example"><h4>Double and triple angles</h4><div class="working">\((c+is)^2=c^2-s^2+2ics\) gives \(\cos2\theta=c^2-s^2\), \(\sin2\theta=2sc\).<br>\((c+is)^3=c^3+3ic^2s-3cs^2-is^3\). Real part: \(c^3-3c(1-c^2)=4c^3-3c\). Imaginary part: \(3(1-s^2)s-s^3=3s-4s^3\). So</div>\[ \cos3\theta=4\cos^3\theta-3\cos\theta,\qquad \sin3\theta=3\sin\theta-4\sin^3\theta. \]</div>
<div class="aside"><h4>Binomial coefficients</h4><p>\((c+is)^n=\sum_{k=0}^{n}\binom nk c^{n-k}(is)^k\). Rows of Pascal's triangle: \(1,4,6,4,1\) for \(n=4\); \(1,5,10,10,5,1\) for \(n=5\).</p></div>`
    },
    {
      id: "6.1",
      title: "Roots of complex numbers",
      html: String.raw`<p>To solve \(z^n=w\), write \(z=r(\cos\theta+i\sin\theta)\) and \(w=\rho(\cos\varphi+i\sin\varphi)\). De Moivre gives \(r^n(\cos n\theta+i\sin n\theta)=\rho(\cos\varphi+i\sin\varphi)\). Comparing moduli, \(r=\rho^{1/n}\); comparing real and imaginary parts, \(\cos n\theta=\cos\varphi\) and \(\sin n\theta=\sin\varphi\), so \(n\theta=\varphi+2\pi k\).</p>
<div class="thm"><h4>Proposition 6.1 (\(n\)-th roots)</h4><p>For \(w\ne0\) and a positive integer \(n\), the equation \(z^n=w\) has exactly \(n\) solutions</p>\[ z_k=|w|^{1/n}\left(\cos\frac{\varphi+2\pi k}{n}+i\sin\frac{\varphi+2\pi k}{n}\right),\qquad k=0,1,\dots,n-1, \]<p>where \(\varphi=\operatorname{Arg}w\). Other values of \(k\) repeat these (they differ by a multiple of \(2\pi\) in the angle).</p></div>
<div class="thm"><h4>Geometry of the roots</h4><p>All \(n\) roots lie on the circle \(|z|=|w|^{1/n}\) and are equally spaced, consecutive ones \(2\pi/n\) apart: they form the vertices of a regular \(n\)-gon.</p></div>
<div class="method"><h4>Exam recipe for "find all solutions of \(z^n=w\)"</h4><ol><li>Put \(w\) in mod-arg form: \(|w|\), \(\varphi=\operatorname{Arg}w\).</li><li>Modulus of every root: \(|w|^{1/n}\) (simplify, e.g. \(4^{1/4}=\sqrt2\)).</li><li>Arguments: \(\dfrac{\varphi}{n}+\dfrac{2\pi k}{n}\) for \(k=0,\dots,n-1\) — start at \(\varphi/n\) and keep adding \(2\pi/n\).</li><li>List all \(n\) roots in the form \(R(\cos\theta_k+i\sin\theta_k)\) (convert to \(a+bi\) only if asked).</li></ol></div>
<div class="example"><h4>Example 6.3</h4><p>Solve \(z^5=i\).</p><div class="working">\(|i|=1\), \(\operatorname{Arg}i=\pi/2\). Roots have modulus 1 and arguments \(\tfrac{\pi/2+2\pi k}{5}=\tfrac{\pi}{10}+\tfrac{2\pi k}{5}\): \(\tfrac{\pi}{10},\tfrac{\pi}{2},\tfrac{9\pi}{10},\tfrac{13\pi}{10},\tfrac{17\pi}{10}\). Numerically \(0.95+0.31i,\ i,\ -0.95+0.31i,\ -0.59-0.81i,\ 0.59-0.81i\).</div></div>
<div class="pitfall"><h4>Common mistakes</h4><p>Giving only one root; using \(k=0,\dots,n\) (which repeats the first root); dividing only \(\varphi\) but forgetting to divide \(2\pi k\) by \(n\); taking the modulus as \(|w|\) instead of \(|w|^{1/n}\).</p></div>`
    },
    {
      id: "7.1",
      title: "Euler's formula",
      html: String.raw`<div class="thm"><h4>Theorem 7.1 (Euler's formula)</h4><p>For real \(r,\theta\):</p>\[ e^{i\theta}=\cos\theta+i\sin\theta,\qquad re^{i\theta}=r(\cos\theta+i\sin\theta). \]</div>
<p><i>Proof idea from the notes.</i> Let \(f(x)=e^{-ix}(\cos x+i\sin x)\). By the product and chain rules,</p>\[ f'(x)=-ie^{-ix}(\cos x+i\sin x)+e^{-ix}(-\sin x+i\cos x)=e^{-ix}\big(-i\cos x+\sin x-\sin x+i\cos x\big)=0, \]<p>so \(f\) is constant, and \(f(0)=1\). Hence \(e^{-ix}(\cos x+i\sin x)=1\), i.e. \(\cos x+i\sin x=e^{ix}\).</p>
<p>Useful values: \(e^{i\pi/2}=i\), \(e^{i\pi}=-1\), \(e^{3i\pi/2}=-i\), \(e^{2\pi i}=1\), and \(|e^{i\theta}|=1\) for every real \(\theta\) — so \(e^{i\theta}\) runs round the unit circle as \(\theta\) goes from 0 to \(2\pi\).</p>`
    },
    {
      id: "7.2",
      title: "Polar form",
      html: String.raw`<div class="defn"><h4>Definition 7.2 (Polar form)</h4><p>The <b>polar form</b> of \(z\) is \(z=re^{i\theta}\) with \(r=|z|\), \(\theta=\operatorname{Arg}z\). It is the modulus-argument form written with Euler's formula.</p></div>
<div class="thm"><h4>Index laws</h4>\[ r_1e^{i\theta_1}\cdot r_2e^{i\theta_2}=r_1r_2e^{i(\theta_1+\theta_2)},\qquad \frac{r_1e^{i\theta_1}}{r_2e^{i\theta_2}}=\frac{r_1}{r_2}e^{i(\theta_1-\theta_2)},\qquad (re^{i\theta})^n=r^ne^{in\theta}. \]</div>
<div class="example"><h4>Examples 7.3</h4><div class="working">\(1+i\sqrt3=2e^{i\pi/3}\); \(-1+i\sqrt3=2e^{2\pi i/3}\); \(-2-2i=2\sqrt2e^{5\pi i/4}\) (\(=2\sqrt2e^{-3\pi i/4}\)).</div></div>
<div class="method"><h4>Converting \(re^{i\theta}\to a+bi\)</h4><p>\(a=r\cos\theta\), \(b=r\sin\theta\). Any real constant in front (even a negative one) just multiplies: \(-2e^{-5\pi i/6}=-2\big(\cos\tfrac{5\pi}6-i\sin\tfrac{5\pi}6\big)=\sqrt3+i\).</p></div>
<div class="example"><h4>Example (Dec 2025 Q1(b))</h4><p>Express \(w=-3+\sqrt3 i\) in polar form.</p><div class="working">\(|w|=\sqrt{9+3}=2\sqrt3\). Second quadrant; \(\varphi=\arctan(\sqrt3/3)=\pi/6\), so \(\operatorname{Arg}w=5\pi/6\). Hence \(w=2\sqrt3\,e^{5\pi i/6}\).</div></div>`
    },
    {
      id: "7.3",
      title: "Exponential forms of \\(\\cos\\) and \\(\\sin\\); angle sums; Euler's identity",
      html: String.raw`<p>Since cos is even and sin is odd, \(e^{-i\theta}=\cos\theta-i\sin\theta\). Adding and subtracting this from \(e^{i\theta}=\cos\theta+i\sin\theta\):</p>
<div class="thm"><h4>Exponential forms</h4>\[ \cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2},\qquad \sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}. \]</div>
<div class="example"><h4>Example</h4><p>Show \(\cos^2\theta=\tfrac12(\cos2\theta+1)\).</p><div class="working">\(\cos^2\theta=\dfrac{(e^{i\theta}+e^{-i\theta})^2}{4}=\dfrac{e^{2i\theta}+2+e^{-2i\theta}}{4}=\dfrac12\left(\dfrac{e^{2i\theta}+e^{-2i\theta}}{2}+1\right)=\dfrac12(\cos2\theta+1).\)</div></div>
<h4>7.3.1 Angle-sum formulae</h4><p>Compute \(e^{i\theta_1}e^{i\theta_2}\) two ways: as \(e^{i(\theta_1+\theta_2)}=\cos(\theta_1+\theta_2)+i\sin(\theta_1+\theta_2)\), and as \((\cos\theta_1+i\sin\theta_1)(\cos\theta_2+i\sin\theta_2)\). Equating real and imaginary parts:</p>\[ \cos(\theta_1+\theta_2)=\cos\theta_1\cos\theta_2-\sin\theta_1\sin\theta_2,\quad \sin(\theta_1+\theta_2)=\sin\theta_1\cos\theta_2+\cos\theta_1\sin\theta_2. \]
<h4>7.3.2 Euler's identity</h4><div class="thm"><h4>Theorem 7.4</h4><p>Putting \(\theta=\pi\): \(e^{i\pi}=-1\), i.e. \(e^{i\pi}+1=0\).</p></div>
<div class="aside"><h4>Compare with hyperbolics</h4><p>These mirror \(\cosh x=\tfrac{e^x+e^{-x}}2\), \(\sinh x=\tfrac{e^x-e^{-x}}2\) from Topic 1; indeed \(\cos\theta=\cosh(i\theta)\).</p></div>`
    }
  ],
  formulas: [
    { name: "Imaginary unit and powers", tex: String.raw`i^2=-1,\quad i^3=-i,\quad i^4=1` },
    { name: "Product", tex: String.raw`(a+bi)(c+di)=(ac-bd)+(ad+bc)i` },
    { name: "Conjugate", tex: String.raw`\overline{a+bi}=a-bi,\qquad z\bar z=a^2+b^2=|z|^2` },
    { name: "Division", tex: String.raw`\frac{z}{w}=\frac{z\bar w}{w\bar w}=\frac{(a+bi)(c-di)}{c^2+d^2}` },
    { name: "Real/imaginary parts via conjugate", tex: String.raw`z+\bar z=2\operatorname{Re}z,\qquad z-\bar z=2i\operatorname{Im}z` },
    { name: "Modulus", tex: String.raw`|a+bi|=\sqrt{a^2+b^2}` },
    { name: "Principal argument (notes' range)", tex: String.raw`\operatorname{Arg}z\in[0,2\pi):\ \varphi,\ \pi-\varphi,\ \pi+\varphi,\ 2\pi-\varphi \text{ in quadrants } 1,2,3,4,\ \ \varphi=\arctan\left|\tfrac ba\right|` },
    { name: "Distance between z and w", tex: String.raw`|z-w|` },
    { name: "Circle", tex: String.raw`|z-w|=r` },
    { name: "Ellipse (foci w, v; major axis r)", tex: String.raw`|z-w|+|z-v|=r` },
    { name: "Perpendicular bisector", tex: String.raw`|z-w|=|z-v|` },
    { name: "Half-line from w", tex: String.raw`\operatorname{Arg}(z-w)=\theta` },
    { name: "Modulus-argument form", tex: String.raw`z=r(\cos\theta+i\sin\theta)` },
    { name: "Product rule for mod/arg", tex: String.raw`|zw|=|z||w|,\quad \operatorname{Arg}(zw)=\operatorname{Arg}z+\operatorname{Arg}w+2\pi k` },
    { name: "de Moivre's theorem", tex: String.raw`(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta` },
    { name: "\\(n\\)th roots of \\(w\\)", tex: String.raw`z_k=|w|^{1/n}\left(\cos\frac{\varphi+2\pi k}{n}+i\sin\frac{\varphi+2\pi k}{n}\right),\ k=0,\dots,n-1` },
    { name: "Euler's formula", tex: String.raw`e^{i\theta}=\cos\theta+i\sin\theta` },
    { name: "Polar form", tex: String.raw`z=re^{i\theta},\quad (re^{i\theta})^n=r^ne^{in\theta}` },
    { name: "Exponential \\(\\cos\\) and \\(\\sin\\)", tex: String.raw`\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2},\quad \sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}` },
    { name: "Euler's identity", tex: String.raw`e^{i\pi}+1=0` },
    { name: "Triple angle formulae", tex: String.raw`\cos3\theta=4\cos^3\theta-3\cos\theta,\quad \sin3\theta=3\sin\theta-4\sin^3\theta` }
  ],
  flashcards: [
    { front: String.raw`What is \(\operatorname{Im}(3-4i)\)?`, back: String.raw`\(-4\) (a real number, no \(i\)).` },
    { front: String.raw`\(i^3\), \(i^4\), \(i^{-1}\)?`, back: String.raw`\(i^3=-i\), \(i^4=1\), \(i^{-1}=-i\).` },
    { front: String.raw`How do you compute \(\dfrac{z}{w}\) in the form \(a+bi\)?`, back: String.raw`Multiply top and bottom by \(\bar w\); the denominator \(w\bar w=|w|^2\) is real.` },
    { front: String.raw`\(z\bar z=\ ?\) for \(z=a+bi\)`, back: String.raw`\(a^2+b^2=|z|^2\).` },
    { front: String.raw`\(z+\bar z\) and \(z-\bar z\)?`, back: String.raw`\(2\operatorname{Re}z\) and \(2i\operatorname{Im}z\).` },
    { front: String.raw`Geometric meaning of \(\bar z\)?`, back: String.raw`Reflection of \(z\) in the real axis.` },
    { front: String.raw`Range of the principal argument in these notes?`, back: String.raw`\([0,2\pi)\), measured anticlockwise from the positive real axis. (Other books: \((-\pi,\pi]\).)` },
    { front: String.raw`Arg in each quadrant, given acute reference angle \(\varphi\)?`, back: String.raw`Q1: \(\varphi\); Q2: \(\pi-\varphi\); Q3: \(\pi+\varphi\); Q4: \(2\pi-\varphi\).` },
    { front: String.raw`\(\operatorname{Arg}(-1)\), \(\operatorname{Arg}(-i)\), \(\operatorname{Arg}(i)\)?`, back: String.raw`\(\pi\), \(3\pi/2\), \(\pi/2\).` },
    { front: String.raw`What does \(|z-w|\) mean geometrically?`, back: String.raw`The distance between the points \(z\) and \(w\).` },
    { front: String.raw`Locus \(|z-w|=r\)?`, back: String.raw`Circle, centre \(w\), radius \(r\).` },
    { front: String.raw`Locus \(|z-w|=|z-v|\)?`, back: String.raw`Perpendicular bisector of the segment joining \(w\) and \(v\).` },
    { front: String.raw`Locus \(|z-w|+|z-v|=r\)?`, back: String.raw`Ellipse with foci \(w,v\), major axis length \(r\) (semi-major \(r/2\), semi-minor \(\sqrt{(r/2)^2-(|w-v|/2)^2}\)).` },
    { front: String.raw`Locus \(\operatorname{Arg}(z-w)=\theta\)?`, back: String.raw`Half-line from \(w\) (excluded) in direction \(\theta\).` },
    { front: String.raw`Modulus-argument form of \(z\)?`, back: String.raw`\(z=r(\cos\theta+i\sin\theta)\), \(r=|z|\), \(\theta=\operatorname{Arg}z\).` },
    { front: String.raw`\(|zw|\) and \(\operatorname{Arg}(zw)\)?`, back: String.raw`\(|z||w|\); \(\operatorname{Arg}z+\operatorname{Arg}w\) (adjusted by \(2\pi k\) into range).` },
    { front: String.raw`State de Moivre's theorem.`, back: String.raw`\((\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta\) for all integers \(n\).` },
    { front: String.raw`Solutions of \(z^n=w\)?`, back: String.raw`\(|w|^{1/n}\big(\cos\frac{\varphi+2\pi k}{n}+i\sin\frac{\varphi+2\pi k}{n}\big)\), \(k=0,\dots,n-1\), \(\varphi=\operatorname{Arg}w\).` },
    { front: String.raw`Where do the \(n\)-th roots of \(w\) lie?`, back: String.raw`Equally spaced (angle \(2\pi/n\) apart) on the circle of radius \(|w|^{1/n}\) about 0 — a regular \(n\)-gon.` },
    { front: String.raw`Euler's formula?`, back: String.raw`\(e^{i\theta}=\cos\theta+i\sin\theta\).` },
    { front: String.raw`\(\cos\theta\) and \(\sin\theta\) in exponentials?`, back: String.raw`\(\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}2\), \(\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}\).` },
    { front: String.raw`Euler's identity?`, back: String.raw`\(e^{i\pi}+1=0\).` },
    { front: String.raw`How do you get \(\cos n\theta\) in terms of \(\cos\theta\)?`, back: String.raw`Expand \((c+is)^n\), take the real part, replace \(s^2\) by \(1-c^2\).` },
    { front: String.raw`Triple angle formulae?`, back: String.raw`\(\cos3\theta=4c^3-3c\), \(\sin3\theta=3s-4s^3\).` },
    { front: String.raw`Why do non-real roots of a real polynomial come in conjugate pairs?`, back: String.raw`\(P(\bar z)=\overline{P(z)}\) when coefficients are real, so \(P(z)=0\Rightarrow P(\bar z)=\bar 0=0\).` },
    { front: String.raw`Maximum of \(|z|\) for \(z\) on the circle \(|z-c|=r\)?`, back: String.raw`\(|c|+r\), attained where the line from 0 through \(c\) meets the far side of the circle.` }
  ],
  questions: [
    {
      id: "cpx-t1a", kind: "tutorial", source: "Tutorial Q1(a)", paper: null, qnum: null, part: null, marks: null, section: "2.1", difficulty: 1,
      stem: String.raw`Evaluate the following, expressing your answer as a complex number in the form \(z=a+bi\). Write down \(\operatorname{Re}(z)\), \(\operatorname{Im}(z)\), and the complex conjugate \(\bar z\).`,
      prompt: String.raw`\(z=(3-2i)-i(4+5i)\)`,
      hints: [String.raw`Expand \(i(4+5i)\) first and use \(i^2=-1\).`, String.raw`\(i(4+5i)=4i-5\).`],
      solution: String.raw`<p>\(i(4+5i)=4i+5i^2=-5+4i\). So \(z=(3-2i)-(-5+4i)=3+5+(-2-4)i=8-6i\).</p><p>\(\operatorname{Re}(z)=8\), \(\operatorname{Im}(z)=-6\), \(\bar z=8+6i\).</p>`,
      answer: String.raw`\(z=8-6i\); \(\operatorname{Re}=8\), \(\operatorname{Im}=-6\), \(\bar z=8+6i\)`
    },
    {
      id: "cpx-t1b", kind: "tutorial", source: "Tutorial Q1(b)", paper: null, qnum: null, part: null, marks: null, section: "2.1", difficulty: 1,
      stem: String.raw`Evaluate the following, expressing your answer as a complex number in the form \(z=a+bi\). Write down \(\operatorname{Re}(z)\), \(\operatorname{Im}(z)\), and the complex conjugate \(\bar z\).`,
      prompt: String.raw`\(z=(1+i)(2+i)(3+i)\)`,
      hints: [String.raw`Multiply two brackets at a time.`, String.raw`\((1+i)(2+i)=1+3i\).`],
      solution: String.raw`<p>\((1+i)(2+i)=2+i+2i+i^2=1+3i\). Then \((1+3i)(3+i)=3+i+9i+3i^2=3-3+10i=10i\).</p><p>So \(z=10i\): \(\operatorname{Re}(z)=0\), \(\operatorname{Im}(z)=10\), \(\bar z=-10i\).</p>`,
      answer: String.raw`\(z=10i\); \(\operatorname{Re}=0\), \(\operatorname{Im}=10\), \(\bar z=-10i\)`
    },
    {
      id: "cpx-t1c", kind: "tutorial", source: "Tutorial Q1(c)", paper: null, qnum: null, part: null, marks: null, section: "2.1", difficulty: 1,
      stem: String.raw`Evaluate the following, expressing your answer as a complex number in the form \(z=a+bi\). Write down \(\operatorname{Re}(z)\), \(\operatorname{Im}(z)\), and the complex conjugate \(\bar z\).`,
      prompt: String.raw`\(z=(1-i)^3\)`,
      hints: [String.raw`Compute \((1-i)^2\) first.`, String.raw`\((1-i)^2=1-2i+i^2=-2i\).`],
      solution: String.raw`<p>\((1-i)^2=1-2i+i^2=-2i\). Then \((1-i)^3=-2i(1-i)=-2i+2i^2=-2-2i\).</p><p>\(\operatorname{Re}(z)=-2\), \(\operatorname{Im}(z)=-2\), \(\bar z=-2+2i\).</p>`,
      answer: String.raw`\(z=-2-2i\); \(\operatorname{Re}=-2\), \(\operatorname{Im}=-2\), \(\bar z=-2+2i\)`
    },
    {
      id: "cpx-t1d", kind: "tutorial", source: "Tutorial Q1(d)", paper: null, qnum: null, part: null, marks: null, section: "2.2", difficulty: 2,
      stem: String.raw`Evaluate the following, expressing your answer as a complex number in the form \(z=a+bi\). Write down \(\operatorname{Re}(z)\), \(\operatorname{Im}(z)\), and the complex conjugate \(\bar z\).`,
      prompt: String.raw`\(z=\dfrac{1+2i}{3-4i}-\dfrac{4-3i}{2-i}\)`,
      hints: [String.raw`Do each fraction separately by multiplying top and bottom by the conjugate of its denominator.`, String.raw`\(\frac{1+2i}{3-4i}=\frac{(1+2i)(3+4i)}{25}\) and \(\frac{4-3i}{2-i}=\frac{(4-3i)(2+i)}{5}\).`],
      solution: String.raw`<p>\(\dfrac{1+2i}{3-4i}=\dfrac{(1+2i)(3+4i)}{(3-4i)(3+4i)}=\dfrac{3+4i+6i+8i^2}{9+16}=\dfrac{-5+10i}{25}=-\dfrac15+\dfrac25 i.\)</p><p>\(\dfrac{4-3i}{2-i}=\dfrac{(4-3i)(2+i)}{(2-i)(2+i)}=\dfrac{8+4i-6i-3i^2}{5}=\dfrac{11-2i}{5}=\dfrac{11}5-\dfrac25 i.\)</p><p>Subtracting: \(z=\left(-\tfrac15-\tfrac{11}5\right)+\left(\tfrac25+\tfrac25\right)i=-\dfrac{12}5+\dfrac45 i.\)</p><p>\(\operatorname{Re}(z)=-\tfrac{12}5\), \(\operatorname{Im}(z)=\tfrac45\), \(\bar z=-\tfrac{12}5-\tfrac45 i\).</p>`,
      answer: String.raw`\(z=-\frac{12}{5}+\frac45 i\); \(\bar z=-\frac{12}5-\frac45 i\)`
    },
    {
      id: "cpx-t1e", kind: "tutorial", source: "Tutorial Q1(e)", paper: null, qnum: null, part: null, marks: null, section: "2.2", difficulty: 1,
      stem: String.raw`Evaluate the following, expressing your answer as a complex number in the form \(z=a+bi\). Write down \(\operatorname{Re}(z)\), \(\operatorname{Im}(z)\), and the complex conjugate \(\bar z\).`,
      prompt: String.raw`\(z=(1+i)^{-2}\)`,
      hints: [String.raw`\((1+i)^{-2}=1/(1+i)^2\).`, String.raw`\((1+i)^2=2i\); then multiply top and bottom of \(1/(2i)\) by \(-2i\) (or by \(i\)).`],
      solution: String.raw`<p>\((1+i)^2=1+2i+i^2=2i\). So \(z=\dfrac{1}{2i}=\dfrac{1\cdot(-2i)}{(2i)(-2i)}=\dfrac{-2i}{4}=-\dfrac12 i.\)</p><p>\(\operatorname{Re}(z)=0\), \(\operatorname{Im}(z)=-\tfrac12\), \(\bar z=\tfrac12 i\).</p>`,
      answer: String.raw`\(z=-\frac12 i\); \(\operatorname{Re}=0\), \(\operatorname{Im}=-\frac12\), \(\bar z=\frac12 i\)`
    },
    {
      id: "cpx-t1f", kind: "tutorial", source: "Tutorial Q1(f)", paper: null, qnum: null, part: null, marks: null, section: "6.1", difficulty: 2,
      stem: String.raw`Evaluate the following, expressing your answer as a complex number in the form \(z=a+bi\). Write down \(\operatorname{Re}(z)\), \(\operatorname{Im}(z)\), and the complex conjugate \(\bar z\).`,
      prompt: String.raw`\(z=\sqrt{i}\)`,
      hints: [String.raw`Solve \(z^2=i\). Either set \(z=a+bi\) and compare parts, or use the roots formula.`, String.raw`\(a^2-b^2=0\) and \(2ab=1\).`],
      solution: String.raw`<p>We need \(z\) with \(z^2=i\). Put \(z=a+bi\): \(z^2=(a^2-b^2)+2abi=0+1i\), so \(a^2=b^2\) and \(2ab=1\). Then \(a,b\) have the same sign and \(a=b\), giving \(2a^2=1\), \(a=\pm\tfrac1{\sqrt2}\).</p><p>(Equivalently, by Proposition 6.1 with \(|i|=1\), \(\operatorname{Arg}i=\pi/2\): roots \(\cos\tfrac\pi4+i\sin\tfrac\pi4\) and \(\cos\tfrac{5\pi}4+i\sin\tfrac{5\pi}4\).)</p><p>So the two square roots are \(\pm\dfrac{1+i}{\sqrt2}\). Taking the principal root (\(k=0\)), \(z=\dfrac1{\sqrt2}+\dfrac1{\sqrt2}i\), with \(\operatorname{Re}(z)=\operatorname{Im}(z)=\tfrac{1}{\sqrt2}=\tfrac{\sqrt2}2\) and \(\bar z=\tfrac1{\sqrt2}-\tfrac1{\sqrt2}i\). (For the other root \(-\tfrac{1+i}{\sqrt2}\), all signs flip.)</p>`,
      answer: String.raw`\(\sqrt i=\pm\frac{1+i}{\sqrt2}\); principal value \(\frac{\sqrt2}2+\frac{\sqrt2}2 i\), conjugate \(\frac{\sqrt2}2-\frac{\sqrt2}2 i\)`
    },
    {
      id: "cpx-t2a", kind: "tutorial", source: "Tutorial Q2(a)", paper: null, qnum: null, part: null, marks: null, section: "2.2", difficulty: 1,
      stem: String.raw`For \(x,y\in\mathbb{R}\), find the real and imaginary parts of the following complex numbers:`,
      prompt: String.raw`\(z=(x-iy)(x+iy)\)`,
      hints: [String.raw`This is \(\bar w w\) for \(w=x+iy\).`],
      solution: String.raw`<p>\((x-iy)(x+iy)=x^2+ixy-ixy-i^2y^2=x^2+y^2\).</p><p>\(\operatorname{Re}(z)=x^2+y^2\), \(\operatorname{Im}(z)=0\). (This is Lemma 2.5: \(w\bar w=|w|^2\).)</p>`,
      answer: String.raw`\(\operatorname{Re}=x^2+y^2\), \(\operatorname{Im}=0\)`
    },
    {
      id: "cpx-t2b", kind: "tutorial", source: "Tutorial Q2(b)", paper: null, qnum: null, part: null, marks: null, section: "2.1", difficulty: 1,
      stem: String.raw`For \(x,y\in\mathbb{R}\), find the real and imaginary parts of the following complex numbers:`,
      prompt: String.raw`\(z=(x+iy)^3\)`,
      hints: [String.raw`Binomial expansion with coefficients 1, 3, 3, 1.`, String.raw`\((iy)^2=-y^2\), \((iy)^3=-iy^3\).`],
      solution: String.raw`<p>\((x+iy)^3=x^3+3x^2(iy)+3x(iy)^2+(iy)^3=x^3+3ix^2y-3xy^2-iy^3.\)</p><p>\(\operatorname{Re}(z)=x^3-3xy^2\), \(\operatorname{Im}(z)=3x^2y-y^3\).</p>`,
      answer: String.raw`\(\operatorname{Re}=x^3-3xy^2\), \(\operatorname{Im}=3x^2y-y^3\)`
    },
    {
      id: "cpx-t2c", kind: "tutorial", source: "Tutorial Q2(c)", paper: null, qnum: null, part: null, marks: null, section: "2.2", difficulty: 1,
      stem: String.raw`For \(x,y\in\mathbb{R}\), find the real and imaginary parts of the following complex numbers (where \(x,y\neq0\) in part (c)):`,
      prompt: String.raw`\(z=\dfrac{1}{x-iy}\)`,
      hints: [String.raw`Multiply top and bottom by \(x+iy\).`],
      solution: String.raw`<p>\(\dfrac{1}{x-iy}=\dfrac{x+iy}{(x-iy)(x+iy)}=\dfrac{x+iy}{x^2+y^2}\), and \(x^2+y^2\ne0\).</p><p>\(\operatorname{Re}(z)=\dfrac{x}{x^2+y^2}\), \(\operatorname{Im}(z)=\dfrac{y}{x^2+y^2}\).</p>`,
      answer: String.raw`\(\operatorname{Re}=\frac{x}{x^2+y^2}\), \(\operatorname{Im}=\frac{y}{x^2+y^2}\)`
    },
    {
      id: "cpx-t3", kind: "tutorial", source: "Tutorial Q3", paper: null, qnum: null, part: null, marks: null, section: "2.1", difficulty: 1,
      stem: "",
      prompt: String.raw`Prove that \(\operatorname{Re}(iz)=-\operatorname{Im}(z)\) for all complex numbers \(z\).`,
      hints: [String.raw`Write \(z=a+bi\) with \(a,b\) real and compute \(iz\).`],
      solution: String.raw`<p>Let \(z=a+bi\) with \(a,b\in\mathbb{R}\), so \(\operatorname{Im}(z)=b\). Then \(iz=ai+bi^2=-b+ai\). Since \(-b\) and \(a\) are real, \(\operatorname{Re}(iz)=-b=-\operatorname{Im}(z)\). As \(z\) was arbitrary, this holds for all \(z\in\mathbb{C}\). \(\square\)</p><p>(Geometrically, multiplying by \(i\) rotates by \(\pi/2\) anticlockwise, sending the point \((a,b)\) to \((-b,a)\).)</p>`,
      answer: String.raw`\(iz=-b+ai\) so \(\operatorname{Re}(iz)=-b=-\operatorname{Im}z\)`
    },
    {
      id: "cpx-t4", kind: "tutorial", source: "Tutorial Q4", paper: null, qnum: null, part: null, marks: null, section: "2.3", difficulty: 2,
      stem: "",
      prompt: String.raw`For all \(z_1,z_2,z_3\in\mathbb{C}\), show that \[ z_1(z_2+z_3)=z_1z_2+z_1z_3\quad\text{and}\quad (z_1+z_2)z_3=z_1z_3+z_2z_3. \] (This is a property known as <i>distributivity</i>. Hint: Write \(z_n=a_n+ib_n\) for \(n=1,2,3\).)`,
      hints: [String.raw`Use the definitions \((a+bi)+(c+di)=(a+c)+(b+d)i\) and \((a+bi)(c+di)=(ac-bd)+(ad+bc)i\) on each side.`, String.raw`Compare real parts and imaginary parts, using distributivity of real numbers. For the second identity, use commutativity of complex multiplication.`],
      solution: String.raw`<p>Let \(z_n=a_n+ib_n\) with \(a_n,b_n\in\mathbb{R}\).</p><p><b>Left side.</b> \(z_2+z_3=(a_2+a_3)+i(b_2+b_3)\). By the multiplication rule,</p>\[ z_1(z_2+z_3)=\big[a_1(a_2+a_3)-b_1(b_2+b_3)\big]+i\big[a_1(b_2+b_3)+b_1(a_2+a_3)\big]. \]<p><b>Right side.</b> \(z_1z_2=(a_1a_2-b_1b_2)+i(a_1b_2+b_1a_2)\), \(z_1z_3=(a_1a_3-b_1b_3)+i(a_1b_3+b_1a_3)\), so</p>\[ z_1z_2+z_1z_3=\big[a_1a_2+a_1a_3-b_1b_2-b_1b_3\big]+i\big[a_1b_2+a_1b_3+b_1a_2+b_1a_3\big]. \]<p>Expanding the brackets on the left using the distributive law for <i>real</i> numbers gives exactly these real and imaginary parts, so \(z_1(z_2+z_3)=z_1z_2+z_1z_3\).</p><p><b>Second identity.</b> Complex multiplication is commutative: \(zw=(ac-bd)+i(ad+bc)\) and \(wz=(ca-db)+i(cb+da)\) are equal since real multiplication commutes. Hence \((z_1+z_2)z_3=z_3(z_1+z_2)=z_3z_1+z_3z_2=z_1z_3+z_2z_3\), using the first identity. \(\square\)</p>`,
      answer: String.raw`Both sides have real part \(a_1a_2+a_1a_3-b_1b_2-b_1b_3\) and imaginary part \(a_1b_2+a_1b_3+b_1a_2+b_1a_3\); the second follows by commutativity.`
    },
    {
      id: "cpx-t5a", kind: "tutorial", source: "Tutorial Q5(a)", paper: null, qnum: null, part: null, marks: null, section: "3.5", difficulty: 1,
      stem: String.raw`For each of the following complex numbers \(z\), draw the point on an Argand diagram. Find \(|z|\) and \(\operatorname{Arg}z\), and write these on your diagram.`,
      prompt: String.raw`\(z=1+i\)`,
      hints: [String.raw`First quadrant: \(\operatorname{Arg}z=\arctan(1/1)\).`],
      solution: String.raw`<p>The point is \((1,1)\), in the first quadrant. \(|z|=\sqrt{1+1}=\sqrt2\). Reference angle \(\varphi=\arctan(1/1)=\pi/4\); first quadrant so \(\operatorname{Arg}z=\pi/4\).</p>`,
      answer: String.raw`\(|z|=\sqrt2\), \(\operatorname{Arg}z=\pi/4\)`
    },
    {
      id: "cpx-t5b", kind: "tutorial", source: "Tutorial Q5(b)", paper: null, qnum: null, part: null, marks: null, section: "3.5", difficulty: 1,
      stem: String.raw`For each of the following complex numbers \(z\), draw the point on an Argand diagram. Find \(|z|\) and \(\operatorname{Arg}z\), and write these on your diagram.`,
      prompt: String.raw`\(z=-4(1+i)^2\)`,
      hints: [String.raw`Simplify first: \((1+i)^2=2i\).`],
      solution: String.raw`<p>\((1+i)^2=2i\), so \(z=-8i\): the point \((0,-8)\) on the negative imaginary axis.</p><p>\(|z|=8\), and a point on the negative imaginary axis has \(\operatorname{Arg}z=3\pi/2\) (equivalently \(-\pi/2\) in the \((-\pi,\pi]\) convention).</p>`,
      answer: String.raw`\(z=-8i\): \(|z|=8\), \(\operatorname{Arg}z=3\pi/2\) \((\equiv-\pi/2)\)`
    },
    {
      id: "cpx-t5c", kind: "tutorial", source: "Tutorial Q5(c)", paper: null, qnum: null, part: null, marks: null, section: "3.5", difficulty: 1,
      stem: String.raw`For each of the following complex numbers \(z\), draw the point on an Argand diagram. Find \(|z|\) and \(\operatorname{Arg}z\), and write these on your diagram.`,
      prompt: String.raw`\(z=(1-i)^3\)`,
      hints: [String.raw`From Q1(c), \((1-i)^3=-2-2i\). Third quadrant.`],
      solution: String.raw`<p>\(z=(1-i)^3=-2-2i\), the point \((-2,-2)\) in the third quadrant. \(|z|=\sqrt{4+4}=2\sqrt2\). Reference angle \(\varphi=\arctan(2/2)=\pi/4\), so \(\operatorname{Arg}z=\pi+\pi/4=5\pi/4\) (equivalently \(-3\pi/4\)).</p>`,
      answer: String.raw`\(|z|=2\sqrt2\), \(\operatorname{Arg}z=5\pi/4\) \((\equiv-3\pi/4)\)`
    },
    {
      id: "cpx-t5d", kind: "tutorial", source: "Tutorial Q5(d)", paper: null, qnum: null, part: null, marks: null, section: "3.5", difficulty: 1,
      stem: String.raw`For each of the following complex numbers \(z\), draw the point on an Argand diagram. Find \(|z|\) and \(\operatorname{Arg}z\), and write these on your diagram.`,
      prompt: String.raw`\(z=\sqrt3-i\)`,
      hints: [String.raw`Fourth quadrant; reference angle \(\arctan(1/\sqrt3)\).`],
      solution: String.raw`<p>The point \((\sqrt3,-1)\) is in the fourth quadrant. \(|z|=\sqrt{3+1}=2\). Reference angle \(\varphi=\arctan(1/\sqrt3)=\pi/6\), so \(\operatorname{Arg}z=2\pi-\pi/6=11\pi/6\) (equivalently \(-\pi/6\)).</p>`,
      answer: String.raw`\(|z|=2\), \(\operatorname{Arg}z=11\pi/6\) \((\equiv-\pi/6)\)`
    },
    {
      id: "cpx-t5e", kind: "tutorial", source: "Tutorial Q5(e)", paper: null, qnum: null, part: null, marks: null, section: "3.5", difficulty: 1,
      stem: String.raw`For each of the following complex numbers \(z\), draw the point on an Argand diagram. Find \(|z|\) and \(\operatorname{Arg}z\), and write these on your diagram.`,
      prompt: String.raw`\(z=-2+i2\sqrt3\)`,
      hints: [String.raw`Second quadrant; reference angle \(\arctan(2\sqrt3/2)\).`],
      solution: String.raw`<p>The point \((-2,2\sqrt3)\) is in the second quadrant. \(|z|=\sqrt{4+12}=4\). Reference angle \(\varphi=\arctan(2\sqrt3/2)=\arctan\sqrt3=\pi/3\), so \(\operatorname{Arg}z=\pi-\pi/3=2\pi/3\).</p>`,
      answer: String.raw`\(|z|=4\), \(\operatorname{Arg}z=2\pi/3\)`
    },
    {
      id: "cpx-t5f", kind: "tutorial", source: "Tutorial Q5(f)", paper: null, qnum: null, part: null, marks: null, section: "5.2", difficulty: 2,
      stem: String.raw`For each of the following complex numbers \(z\), draw the point on an Argand diagram. Find \(|z|\) and \(\operatorname{Arg}z\), and write these on your diagram.`,
      prompt: String.raw`\(z=(1+i)(\sqrt3+i)\)`,
      hints: [String.raw`Either expand, or use \(|zw|=|z||w|\) and \(\operatorname{Arg}(zw)=\operatorname{Arg}z+\operatorname{Arg}w\).`, String.raw`\(\operatorname{Arg}(1+i)=\pi/4\), \(\operatorname{Arg}(\sqrt3+i)=\pi/6\).`],
      solution: String.raw`<p>Expanding: \(z=\sqrt3+i+\sqrt3 i+i^2=(\sqrt3-1)+(\sqrt3+1)i\approx0.732+2.732i\), first quadrant.</p><p>By Proposition 5.3: \(|z|=|1+i|\,|\sqrt3+i|=\sqrt2\cdot2=2\sqrt2\), and \(\operatorname{Arg}z=\tfrac\pi4+\tfrac\pi6=\tfrac{5\pi}{12}\), which is already in \([0,2\pi)\).</p><p>Check: \((\sqrt3-1)^2+(\sqrt3+1)^2=8\), so \(|z|=2\sqrt2\) ✓.</p>`,
      answer: String.raw`\(z=(\sqrt3-1)+(\sqrt3+1)i\), \(|z|=2\sqrt2\), \(\operatorname{Arg}z=5\pi/12\)`
    },
    {
      id: "cpx-t6", kind: "tutorial", source: "Tutorial Q6", paper: null, qnum: null, part: null, marks: null, section: "3.5", difficulty: 1,
      stem: "",
      prompt: String.raw`Let \(z=-4-3i\). Find \(\bar z\), \(|z|\), \(\operatorname{Arg}z\), \(z\bar z\), \(z+\bar z\) and \(z-\bar z\).`,
      hints: [String.raw`\(z\) is in the third quadrant; the reference angle is \(\arctan(3/4)\), not a standard angle.`, String.raw`Use \(z\bar z=|z|^2\), \(z+\bar z=2\operatorname{Re}z\), \(z-\bar z=2i\operatorname{Im}z\).`],
      solution: String.raw`<p>\(\bar z=-4+3i\). \(|z|=\sqrt{16+9}=5\).</p><p>\(z\) is in the third quadrant with reference angle \(\varphi=\arctan(3/4)\approx0.6435\). So \(\operatorname{Arg}z=\pi+\arctan\tfrac34\approx3.785\) rad (equivalently \(-\pi+\arctan\tfrac34\approx-2.498\)).</p><p>\(z\bar z=|z|^2=25\); \(z+\bar z=2\operatorname{Re}z=-8\); \(z-\bar z=2i\operatorname{Im}z=-6i\).</p>`,
      answer: String.raw`\(\bar z=-4+3i\), \(|z|=5\), \(\operatorname{Arg}z=\pi+\arctan\frac34\approx3.785\), \(z\bar z=25\), \(z+\bar z=-8\), \(z-\bar z=-6i\)`
    },
    {
      id: "cpx-t7a", kind: "tutorial", source: "Tutorial Q7(a)", paper: null, qnum: null, part: null, marks: null, section: "4.2", difficulty: 1,
      stem: String.raw`On an Argand diagram, sketch the sets of complex numbers which solve the following:`,
      prompt: String.raw`\(|z-i|=1\)`,
      hints: [String.raw`\(|z-i|\) is the distance from \(z\) to \(i\).`],
      solution: String.raw`<p>The points at distance 1 from \(i\): the <b>circle with centre \(i\) (the point \((0,1)\)) and radius 1</b>. In Cartesian form \(x^2+(y-1)^2=1\). It passes through \(0\), \(2i\), \(\pm1+i\).</p><svg class="argand" viewBox="0 0 188 188" width="188" xmlns="http://www.w3.org/2000/svg" fill="none" role="img" aria-label="Circle centre i radius 1"><line x1="14" y1="134" x2="174" y2="134" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="94" y1="174" x2="94" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><text x="160" y="130" font-size="10" fill="currentColor">Re</text><text x="98" y="24" font-size="10" fill="currentColor">Im</text><line x1="14" y1="132" x2="14" y2="136" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="54" y1="132" x2="54" y2="136" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="134" y1="132" x2="134" y2="136" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="174" y1="132" x2="174" y2="136" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="92" y1="174" x2="96" y2="174" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="92" y1="94" x2="96" y2="94" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="92" y1="54" x2="96" y2="54" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="92" y1="14" x2="96" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><circle cx="94" cy="94" r="40" stroke="currentColor" fill="none" stroke-width="1.6"/><circle cx="94" cy="94" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="99" y="98" font-size="10" fill="currentColor">i</text></svg>`,
      answer: String.raw`Circle centre \(i\), radius 1: \(x^2+(y-1)^2=1\)`
    },
    {
      id: "cpx-t7b", kind: "tutorial", source: "Tutorial Q7(b)", paper: null, qnum: null, part: null, marks: null, section: "4.3", difficulty: 1,
      stem: String.raw`On an Argand diagram, sketch the sets of complex numbers which solve the following:`,
      prompt: String.raw`\(|z-1|=|z-i|\)`,
      hints: [String.raw`Points equidistant from \(1\) and \(i\).`, String.raw`Check with \(z=x+iy\): \((x-1)^2+y^2=x^2+(y-1)^2\).`],
      solution: String.raw`<p>The set of points equidistant from \(1\) and \(i\) is the <b>perpendicular bisector</b> of the segment from \((1,0)\) to \((0,1)\).</p><p>With \(z=x+iy\): \((x-1)^2+y^2=x^2+(y-1)^2\Rightarrow-2x+1=-2y+1\Rightarrow y=x\). So it is the line \(y=x\) (through the origin at \(45^\circ\)), i.e. \(\operatorname{Im}z=\operatorname{Re}z\).</p><svg class="argand" viewBox="0 0 188 188" width="188" xmlns="http://www.w3.org/2000/svg" fill="none" role="img" aria-label="Line y = x"><line x1="14" y1="94" x2="174" y2="94" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="94" y1="174" x2="94" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><text x="160" y="90" font-size="10" fill="currentColor">Re</text><text x="98" y="24" font-size="10" fill="currentColor">Im</text><line x1="14" y1="92" x2="14" y2="96" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="54" y1="92" x2="54" y2="96" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="134" y1="92" x2="134" y2="96" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="174" y1="92" x2="174" y2="96" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="92" y1="174" x2="96" y2="174" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="92" y1="134" x2="96" y2="134" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="92" y1="54" x2="96" y2="54" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="92" y1="14" x2="96" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="14" y1="174" x2="174" y2="14" stroke="currentColor" stroke-width="1.6"/><circle cx="134" cy="94" r="3" stroke="currentColor" fill="none" stroke-width="1.2"/><circle cx="94" cy="54" r="3" stroke="currentColor" fill="none" stroke-width="1.2"/><text x="136" y="106" font-size="10" fill="currentColor">1</text><text x="82" y="58" font-size="10" fill="currentColor">i</text></svg>`,
      answer: String.raw`The line \(y=x\) (perpendicular bisector of \(1\) and \(i\))`
    },
    {
      id: "cpx-t7c", kind: "tutorial", source: "Tutorial Q7(c)", paper: null, qnum: null, part: null, marks: null, section: "4.3", difficulty: 1,
      stem: String.raw`On an Argand diagram, sketch the sets of complex numbers which solve the following:`,
      prompt: String.raw`\(\operatorname{Re}(z+1)=0\)`,
      hints: [String.raw`\(\operatorname{Re}(z+1)=\operatorname{Re}(z)+1\).`],
      solution: String.raw`<p>With \(z=x+iy\), \(\operatorname{Re}(z+1)=x+1=0\), so \(x=-1\). This is the <b>vertical line through \(-1\)</b> (written \(\operatorname{Re}(z-(-1))=0\) in the form of section 4.3).</p><svg class="argand" viewBox="0 0 228 188" width="228" xmlns="http://www.w3.org/2000/svg" fill="none" role="img" aria-label="Vertical line Re z = -1"><line x1="14" y1="94" x2="214" y2="94" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="134" y1="174" x2="134" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><text x="200" y="90" font-size="10" fill="currentColor">Re</text><text x="138" y="24" font-size="10" fill="currentColor">Im</text><line x1="14" y1="92" x2="14" y2="96" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="54" y1="92" x2="54" y2="96" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="94" y1="92" x2="94" y2="96" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="174" y1="92" x2="174" y2="96" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="214" y1="92" x2="214" y2="96" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="132" y1="174" x2="136" y2="174" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="132" y1="134" x2="136" y2="134" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="132" y1="54" x2="136" y2="54" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="132" y1="14" x2="136" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="94" y1="174" x2="94" y2="14" stroke="currentColor" stroke-width="1.6"/><text x="78" y="106" font-size="10" fill="currentColor">−1</text></svg>`,
      answer: String.raw`Vertical line \(\operatorname{Re}z=-1\)`
    },
    {
      id: "cpx-t7d", kind: "tutorial", source: "Tutorial Q7(d)", paper: null, qnum: null, part: null, marks: null, section: "4.2", difficulty: 1,
      stem: String.raw`On an Argand diagram, sketch the sets of complex numbers which solve the following:`,
      prompt: String.raw`\(|z-2|\le1\)`,
      hints: [String.raw`Distance from \(z\) to \(2\) is at most 1.`],
      solution: String.raw`<p>All points within distance 1 of \(2\): the <b>closed disc</b> with centre \(2\) and radius 1 — the circle \((x-2)^2+y^2=1\) (drawn solid, since it is included) together with its interior (shaded).</p><svg class="argand" viewBox="0 0 228 188" width="228" xmlns="http://www.w3.org/2000/svg" fill="none" role="img" aria-label="Closed disc centre 2 radius 1"><line x1="14" y1="94" x2="214" y2="94" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="54" y1="174" x2="54" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><text x="200" y="90" font-size="10" fill="currentColor">Re</text><text x="58" y="24" font-size="10" fill="currentColor">Im</text><line x1="14" y1="92" x2="14" y2="96" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="94" y1="92" x2="94" y2="96" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="134" y1="92" x2="134" y2="96" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="174" y1="92" x2="174" y2="96" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="214" y1="92" x2="214" y2="96" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="52" y1="174" x2="56" y2="174" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="52" y1="134" x2="56" y2="134" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="52" y1="54" x2="56" y2="54" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="52" y1="14" x2="56" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><circle cx="134" cy="94" r="40" stroke="currentColor" fill="currentColor" fill-opacity="0.15" stroke-width="1.6"/><circle cx="134" cy="94" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="131" y="107" font-size="10" fill="currentColor">2</text></svg>`,
      answer: String.raw`Closed disc centre 2, radius 1 (boundary included)`
    },
    {
      id: "cpx-t7e", kind: "tutorial", source: "Tutorial Q7(e)", paper: null, qnum: null, part: null, marks: null, section: "4.2", difficulty: 2,
      stem: String.raw`On an Argand diagram, sketch the sets of complex numbers which solve the following:`,
      prompt: String.raw`\(|z-i|+|z+i|=6\)`,
      hints: [String.raw`Ellipse with foci \(i\) and \(-i\), major axis length 6.`, String.raw`Semi-major axis 3; foci at distance 1 from the centre; semi-minor axis \(\sqrt{9-1}\).`],
      solution: String.raw`<p>The sum of the distances from \(z\) to \(i\) and to \(-i\) is 6, so this is the <b>ellipse with foci \(\pm i\)</b> and major axis of length 6.</p><p>Centre: midpoint of the foci, \(0\). The major axis lies along the imaginary axis (the line through the foci), semi-major axis \(A=3\), so it passes through \(\pm3i\). Half focal distance \(c=1\), so semi-minor axis \(B=\sqrt{9-1}=2\sqrt2\approx2.83\): it passes through \(\pm2\sqrt2\).</p><p>Cartesian equation: \(\dfrac{x^2}{8}+\dfrac{y^2}{9}=1\). (Check \(z=3i\): \(|2i|+|4i|=6\) ✓; \(z=2\sqrt2\): \(2\sqrt{8+1}=6\) ✓.)</p><svg class="argand" viewBox="0 0 236 236" width="236" xmlns="http://www.w3.org/2000/svg" fill="none" role="img" aria-label="Ellipse foci plus and minus i"><line x1="14" y1="118" x2="222" y2="118" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="118" y1="222" x2="118" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><text x="208" y="114" font-size="10" fill="currentColor">Re</text><text x="122" y="24" font-size="10" fill="currentColor">Im</text><line x1="14" y1="116" x2="14" y2="120" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="40" y1="116" x2="40" y2="120" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="66" y1="116" x2="66" y2="120" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="92" y1="116" x2="92" y2="120" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="144" y1="116" x2="144" y2="120" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="170" y1="116" x2="170" y2="120" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="196" y1="116" x2="196" y2="120" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="222" y1="116" x2="222" y2="120" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="116" y1="222" x2="120" y2="222" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="116" y1="196" x2="120" y2="196" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="116" y1="170" x2="120" y2="170" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="116" y1="144" x2="120" y2="144" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="116" y1="92" x2="120" y2="92" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="116" y1="66" x2="120" y2="66" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="116" y1="40" x2="120" y2="40" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="116" y1="14" x2="120" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><ellipse cx="118" cy="118" rx="78" ry="73.5" transform="rotate(-90 118 118)" stroke="currentColor" fill="none" stroke-width="1.6"/><circle cx="118" cy="92" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><circle cx="118" cy="144" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="123" y="96" font-size="10" fill="currentColor">i</text><text x="123" y="148" font-size="10" fill="currentColor">−i</text><text x="122" y="36" font-size="10" fill="currentColor">3i</text><text x="194.5" y="130" font-size="10" fill="currentColor">2√2</text></svg>`,
      answer: String.raw`Ellipse, foci \(\pm i\), through \(\pm3i\) and \(\pm2\sqrt2\): \(\frac{x^2}8+\frac{y^2}9=1\)`
    },
    {
      id: "cpx-t7f", kind: "tutorial", source: "Tutorial Q7(f)", paper: null, qnum: null, part: null, marks: null, section: "4.3", difficulty: 2,
      stem: String.raw`On an Argand diagram, sketch the sets of complex numbers which solve the following:`,
      prompt: String.raw`\(\operatorname{Arg}(z+1)=\pi/4\)`,
      hints: [String.raw`\(z+1=z-(-1)\) is the vector from \(-1\) to \(z\).`, String.raw`It must point at angle \(\pi/4\): a half-line, not a full line.`],
      solution: String.raw`<p>\(\operatorname{Arg}(z-(-1))=\pi/4\) means the vector from \(-1\) to \(z\) makes angle \(\pi/4\) with the positive real direction. So \(z\) lies on the <b>half-line starting at \(-1\) going up and to the right at \(45^\circ\)</b>.</p><p>In Cartesian form: \(y=x+1\) with \(x \gt -1\). The point \(-1\) itself is excluded (\(\operatorname{Arg}0\) is undefined) — draw an open circle there. Points with \(x \lt -1\) on the line \(y=x+1\) have argument \(5\pi/4\), so are not included.</p><svg class="argand" viewBox="0 0 188 188" width="188" xmlns="http://www.w3.org/2000/svg" fill="none" role="img" aria-label="Half-line from -1 at angle pi/4"><line x1="14" y1="134" x2="174" y2="134" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="94" y1="174" x2="94" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><text x="160" y="130" font-size="10" fill="currentColor">Re</text><text x="98" y="24" font-size="10" fill="currentColor">Im</text><line x1="14" y1="132" x2="14" y2="136" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="54" y1="132" x2="54" y2="136" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="134" y1="132" x2="134" y2="136" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="174" y1="132" x2="174" y2="136" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="92" y1="174" x2="96" y2="174" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="92" y1="94" x2="96" y2="94" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="92" y1="54" x2="96" y2="54" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="92" y1="14" x2="96" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="54" y1="134" x2="174" y2="14" stroke="currentColor" stroke-width="1.6"/><circle cx="54" cy="134" r="3" stroke="currentColor" fill="none" stroke-width="1.2"/><text x="46" y="147" font-size="10" fill="currentColor">−1</text><text x="72" y="130.8" font-size="9" fill="currentColor">π/4</text></svg>`,
      answer: String.raw`Half-line \(y=x+1\), \(x \gt -1\) (starting at \(-1\), endpoint excluded)`
    },
    {
      id: "cpx-t8a", kind: "tutorial", source: "Tutorial Q8(a)", paper: null, qnum: null, part: null, marks: null, section: "2.3", difficulty: 2,
      stem: String.raw`For all complex numbers \(u,v,z\), prove the following statements:`,
      prompt: String.raw`\(\operatorname{Im}(u\bar v+\bar uv)=0\)`,
      hints: [String.raw`Show that \(\bar u v\) is the conjugate of \(u\bar v\).`, String.raw`Then use \(w+\bar w=2\operatorname{Re}w\), which is real.`],
      solution: String.raw`<p>Let \(w=u\bar v\). Using \(\overline{ab}=\bar a\bar b\) and \(\bar{\bar v}=v\), \(\bar w=\bar u\,\bar{\bar v}=\bar u v\). So \(u\bar v+\bar u v=w+\bar w=2\operatorname{Re}(w)\), which is real. Hence its imaginary part is 0. \(\square\)</p><p><i>Direct alternative.</i> With \(u=a+bi\), \(v=c+di\): \(u\bar v=(a+bi)(c-di)=(ac+bd)+(bc-ad)i\) and \(\bar uv=(a-bi)(c+di)=(ac+bd)+(ad-bc)i\). The imaginary parts \(bc-ad\) and \(ad-bc\) cancel, so the sum is \(2(ac+bd)\), real.</p>`,
      answer: String.raw`\(u\bar v+\bar uv=2(ac+bd)\in\mathbb{R}\)`
    },
    {
      id: "cpx-t8b", kind: "tutorial", source: "Tutorial Q8(b)", paper: null, qnum: null, part: null, marks: null, section: "5.2", difficulty: 2,
      stem: String.raw`For all complex numbers \(u,v,z\), prove the following statements:`,
      prompt: String.raw`\(|uv|=|u||v|\)`,
      hints: [String.raw`Write \(u=a+bi\), \(v=c+di\) and compute \(|uv|^2\).`, String.raw`\((ac-bd)^2+(ad+bc)^2=(a^2+b^2)(c^2+d^2)\).`],
      solution: String.raw`<p>Let \(u=a+bi\), \(v=c+di\). Then \(uv=(ac-bd)+(ad+bc)i\), so</p>\[ |uv|^2=(ac-bd)^2+(ad+bc)^2=a^2c^2-2abcd+b^2d^2+a^2d^2+2abcd+b^2c^2=a^2c^2+b^2d^2+a^2d^2+b^2c^2. \]<p>Also \(|u|^2|v|^2=(a^2+b^2)(c^2+d^2)=a^2c^2+a^2d^2+b^2c^2+b^2d^2\). These are equal, so \(|uv|^2=(|u||v|)^2\), and since both \(|uv|\) and \(|u||v|\) are \(\ge0\), \(|uv|=|u||v|\). \(\square\)</p><p>(Slicker: \(|uv|^2=uv\,\overline{uv}=u\bar u\,v\bar v=|u|^2|v|^2\).)</p>`,
      answer: String.raw`\(|uv|^2=(a^2+b^2)(c^2+d^2)=|u|^2|v|^2\), take non-negative square roots`
    },
    {
      id: "cpx-t8c", kind: "tutorial", source: "Tutorial Q8(c)", paper: null, qnum: null, part: null, marks: null, section: "3.5", difficulty: 1,
      stem: String.raw`For all complex numbers \(u,v,z\), prove the following statements:`,
      prompt: String.raw`\(\operatorname{Arg}(z\bar z)=0\)`,
      hints: [String.raw`\(z\bar z=a^2+b^2\). Where is a positive real number on the Argand diagram?`, String.raw`Note this needs \(z\ne0\), since \(\operatorname{Arg}0\) is undefined.`],
      solution: String.raw`<p>Let \(z=a+bi\ne0\) (for \(z=0\), \(z\bar z=0\) and \(\operatorname{Arg}0\) is not defined, so the statement implicitly assumes \(z\neq0\)). By Lemma 2.5, \(z\bar z=a^2+b^2\), a real number, and it is strictly positive since \(a,b\) are not both 0. A positive real number lies on the positive real axis, so the angle from the positive real axis is 0: \(\operatorname{Arg}(z\bar z)=0\). \(\square\)</p>`,
      answer: String.raw`\(z\bar z=a^2+b^2 \gt 0\) lies on the positive real axis (for \(z\ne0\))`
    },
    {
      id: "cpx-t9a", kind: "tutorial", source: "Tutorial Q9(a)", paper: null, qnum: null, part: null, marks: null, section: "5.1", difficulty: 1,
      stem: "",
      prompt: String.raw`Write each of the complex numbers in Question 5 in modulus-argument form. [Q5: (a) \(1+i\), (b) \(-4(1+i)^2\), (c) \((1-i)^3\), (d) \(\sqrt3-i\), (e) \(-2+i2\sqrt3\), (f) \((1+i)(\sqrt3+i)\).]`,
      hints: [String.raw`Use \(|z|\) and \(\operatorname{Arg}z\) from Q5 in \(z=r(\cos\theta+i\sin\theta)\).`],
      solution: String.raw`<p>Using the moduli and arguments found in Question 5:</p><ul><li>(a) \(1+i=\sqrt2\left(\cos\tfrac\pi4+i\sin\tfrac\pi4\right)\)</li><li>(b) \(-8i=8\left(\cos\tfrac{3\pi}2+i\sin\tfrac{3\pi}2\right)\)</li><li>(c) \(-2-2i=2\sqrt2\left(\cos\tfrac{5\pi}4+i\sin\tfrac{5\pi}4\right)\)</li><li>(d) \(\sqrt3-i=2\left(\cos\tfrac{11\pi}6+i\sin\tfrac{11\pi}6\right)\)</li><li>(e) \(-2+2\sqrt3i=4\left(\cos\tfrac{2\pi}3+i\sin\tfrac{2\pi}3\right)\)</li><li>(f) \((1+i)(\sqrt3+i)=2\sqrt2\left(\cos\tfrac{5\pi}{12}+i\sin\tfrac{5\pi}{12}\right)\)</li></ul><p>(With the \((-\pi,\pi]\) convention, (b), (c), (d) have arguments \(-\pi/2\), \(-3\pi/4\), \(-\pi/6\).)</p>`,
      answer: String.raw`\(\sqrt2\,\mathrm{cis}\frac\pi4,\ 8\,\mathrm{cis}\frac{3\pi}2,\ 2\sqrt2\,\mathrm{cis}\frac{5\pi}4,\ 2\,\mathrm{cis}\frac{11\pi}6,\ 4\,\mathrm{cis}\frac{2\pi}3,\ 2\sqrt2\,\mathrm{cis}\frac{5\pi}{12}\)`
    },
    {
      id: "cpx-t9b", kind: "tutorial", source: "Tutorial Q9(b)", paper: null, qnum: null, part: null, marks: null, section: "5.2", difficulty: 2,
      stem: "",
      prompt: String.raw`Using part (a), find \((1+i)(\sqrt3-i)\) and \((-2+i2\sqrt3)^3\) in modulus-argument form.`,
      hints: [String.raw`Multiply moduli, add arguments; reduce into \([0,2\pi)\).`, String.raw`For the cube, use de Moivre: cube the modulus, triple the argument.`],
      solution: String.raw`<p><b>First product.</b> \(1+i=\sqrt2(\cos\frac\pi4+i\sin\frac\pi4)\) and \(\sqrt3-i=2(\cos\frac{11\pi}6+i\sin\frac{11\pi}6)\). Modulus \(\sqrt2\cdot2=2\sqrt2\); argument \(\frac\pi4+\frac{11\pi}6=\frac{3\pi+22\pi}{12}=\frac{25\pi}{12}\), and subtracting \(2\pi\) gives \(\frac{\pi}{12}\in[0,2\pi)\). So</p>\[ (1+i)(\sqrt3-i)=2\sqrt2\left(\cos\tfrac{\pi}{12}+i\sin\tfrac{\pi}{12}\right). \]<p>Check: \((1+i)(\sqrt3-i)=(\sqrt3+1)+(\sqrt3-1)i\), modulus \(\sqrt8\) ✓.</p><p><b>Cube.</b> \(-2+2\sqrt3i=4(\cos\frac{2\pi}3+i\sin\frac{2\pi}3)\), so by de Moivre \((-2+2\sqrt3 i)^3=4^3(\cos2\pi+i\sin2\pi)\). Reducing, the principal argument is \(0\):</p>\[ (-2+i2\sqrt3)^3=64(\cos0+i\sin0)=64. \]`,
      answer: String.raw`\(2\sqrt2\left(\cos\frac{\pi}{12}+i\sin\frac{\pi}{12}\right)\) and \(64(\cos0+i\sin0)=64\)`
    },
    {
      id: "cpx-t10", kind: "tutorial", source: "Tutorial Q10", paper: null, qnum: null, part: null, marks: null, section: "5.4", difficulty: 1,
      stem: "",
      prompt: String.raw`Using de Moivre's theorem, evaluate \((1-i)^7\).`,
      hints: [String.raw`\(1-i=\sqrt2\left(\cos\frac{7\pi}4+i\sin\frac{7\pi}4\right)\).`, String.raw`\(7\cdot\frac{7\pi}{4}=\frac{49\pi}4=12\pi+\frac\pi4\).`],
      solution: String.raw`<p>\(|1-i|=\sqrt2\), fourth quadrant with reference angle \(\pi/4\), so \(\operatorname{Arg}(1-i)=7\pi/4\) and \(1-i=\sqrt2\left(\cos\tfrac{7\pi}4+i\sin\tfrac{7\pi}4\right)\).</p><p>By de Moivre, \((1-i)^7=(\sqrt2)^7\left(\cos\tfrac{49\pi}4+i\sin\tfrac{49\pi}4\right)\). Now \((\sqrt2)^7=8\sqrt2\) and \(\tfrac{49\pi}4=6\cdot2\pi+\tfrac\pi4\), so</p>\[ (1-i)^7=8\sqrt2\left(\cos\tfrac\pi4+i\sin\tfrac\pi4\right)=8\sqrt2\left(\tfrac1{\sqrt2}+\tfrac1{\sqrt2}i\right)=8+8i. \]<p>(Using \(\operatorname{Arg}=-\pi/4\) instead: \(7\cdot(-\pi/4)=-7\pi/4\equiv\pi/4\), same answer.)</p>`,
      answer: String.raw`\((1-i)^7=8+8i\)`
    },
    {
      id: "cpx-t11", kind: "tutorial", source: "Tutorial Q11", paper: null, qnum: null, part: null, marks: null, section: "5.5", difficulty: 2,
      stem: "",
      prompt: String.raw`Using de Moivre's theorem, prove that \(\cos(4\theta)=8\cos^4\theta-8\cos^2\theta+1\) for all \(\theta\in\mathbb{R}\). Hence or otherwise, write down an expression for \(\sin(4\theta)\) in terms of \(\cos\theta\) and \(\sin\theta\).`,
      hints: [String.raw`\(\cos4\theta+i\sin4\theta=(c+is)^4\); binomial coefficients 1, 4, 6, 4, 1.`, String.raw`Real part: \(c^4-6c^2s^2+s^4\). Replace \(s^2\) by \(1-c^2\).`],
      solution: String.raw`<p>Write \(c=\cos\theta\), \(s=\sin\theta\). By de Moivre, \(\cos4\theta+i\sin4\theta=(c+is)^4\). By the binomial theorem,</p>\[ (c+is)^4=c^4+4c^3(is)+6c^2(is)^2+4c(is)^3+(is)^4=c^4+4ic^3s-6c^2s^2-4ics^3+s^4. \]<p>Equating real parts: \(\cos4\theta=c^4-6c^2s^2+s^4\). Substituting \(s^2=1-c^2\):</p>\[ \cos4\theta=c^4-6c^2(1-c^2)+(1-c^2)^2=c^4-6c^2+6c^4+1-2c^2+c^4=8c^4-8c^2+1, \]<p>which is \(8\cos^4\theta-8\cos^2\theta+1\) as required. \(\square\)</p><p>Equating imaginary parts:</p>\[ \sin4\theta=4\cos^3\theta\sin\theta-4\cos\theta\sin^3\theta. \]`,
      answer: String.raw`\(\cos4\theta=8\cos^4\theta-8\cos^2\theta+1\); \(\sin4\theta=4\cos^3\theta\sin\theta-4\cos\theta\sin^3\theta\)`
    },
    {
      id: "cpx-t12a", kind: "tutorial", source: "Tutorial Q12(a)", paper: null, qnum: null, part: null, marks: null, section: "6.1", difficulty: 2,
      stem: "",
      prompt: String.raw`Find all values of \((-8)^{1/6}\) and plot these on an Argand diagram.`,
      hints: [String.raw`Solve \(z^6=-8\). \(|-8|=8\), \(\operatorname{Arg}(-8)=\pi\).`, String.raw`Modulus \(8^{1/6}=\sqrt2\); arguments \(\frac{\pi+2\pi k}{6}\), \(k=0,\dots,5\).`],
      solution: String.raw`<p>We solve \(z^6=-8\). Here \(|w|=8\), \(\varphi=\operatorname{Arg}(-8)=\pi\). By Proposition 6.1 the roots have modulus \(8^{1/6}=2^{1/2}=\sqrt2\) and arguments \(\dfrac{\pi+2\pi k}{6}=\dfrac\pi6+\dfrac{k\pi}3\), \(k=0,\dots,5\):</p>\[ \tfrac\pi6,\ \tfrac\pi2,\ \tfrac{5\pi}6,\ \tfrac{7\pi}6,\ \tfrac{3\pi}2,\ \tfrac{11\pi}6. \]<p>In the form \(a+bi\) (using \(\sqrt2\cos\frac\pi6=\frac{\sqrt6}2\), \(\sqrt2\sin\frac\pi6=\frac{\sqrt2}2\)):</p>\[ z_0=\tfrac{\sqrt6}2+\tfrac{\sqrt2}2i,\ z_1=\sqrt2 i,\ z_2=-\tfrac{\sqrt6}2+\tfrac{\sqrt2}2i,\ z_3=-\tfrac{\sqrt6}2-\tfrac{\sqrt2}2i,\ z_4=-\sqrt2i,\ z_5=\tfrac{\sqrt6}2-\tfrac{\sqrt2}2i. \]<p>They form a regular hexagon on the circle \(|z|=\sqrt2\), spaced \(\pi/3\) apart.</p><svg class="argand" viewBox="0 0 248 248" width="248" xmlns="http://www.w3.org/2000/svg" fill="none" role="img" aria-label="Sixth roots of -8"><line x1="14" y1="124" x2="234" y2="124" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="124" y1="234" x2="124" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><text x="220" y="120" font-size="10" fill="currentColor">Re</text><text x="128" y="24" font-size="10" fill="currentColor">Im</text><line x1="24" y1="122" x2="24" y2="126" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="74" y1="122" x2="74" y2="126" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="174" y1="122" x2="174" y2="126" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="224" y1="122" x2="224" y2="126" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="122" y1="224" x2="126" y2="224" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="122" y1="174" x2="126" y2="174" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="122" y1="74" x2="126" y2="74" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="122" y1="24" x2="126" y2="24" stroke="currentColor" stroke-width="1" opacity="0.6"/><circle cx="124" cy="124" r="70.7" stroke="currentColor" fill="none" stroke-width="1" stroke-dasharray="4 3"/><circle cx="185.2" cy="88.6" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="194.5" y="83.8" font-size="9" fill="currentColor">z0</text><circle cx="124" cy="53.3" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="118" y="39.6" font-size="9" fill="currentColor">z1</text><circle cx="62.8" cy="88.6" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="41.5" y="83.8" font-size="9" fill="currentColor">z2</text><circle cx="62.8" cy="159.4" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="41.5" y="172.2" font-size="9" fill="currentColor">z3</text><circle cx="124" cy="194.7" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="118" y="216.4" font-size="9" fill="currentColor">z4</text><circle cx="185.2" cy="159.4" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="194.5" y="172.2" font-size="9" fill="currentColor">z5</text></svg>`,
      answer: String.raw`\(\sqrt2\left(\cos\frac{(2k+1)\pi}6+i\sin\frac{(2k+1)\pi}6\right)\), \(k=0..5\): \(\pm\frac{\sqrt6}2\pm\frac{\sqrt2}2i,\ \pm\sqrt2 i\)`
    },
    {
      id: "cpx-t12b", kind: "tutorial", source: "Tutorial Q12(b)", paper: null, qnum: null, part: null, marks: null, section: "6.1", difficulty: 1,
      stem: "",
      prompt: String.raw`Find all the distinct roots of the equation \(z^4+1=0\) and plot these on an Argand diagram.`,
      hints: [String.raw`\(z^4=-1\); \(|-1|=1\), \(\operatorname{Arg}(-1)=\pi\).`],
      solution: String.raw`<p>\(z^4=-1\): modulus \(1^{1/4}=1\), arguments \(\dfrac{\pi+2\pi k}{4}=\dfrac\pi4+\dfrac{k\pi}2\) for \(k=0,1,2,3\): \(\tfrac\pi4,\tfrac{3\pi}4,\tfrac{5\pi}4,\tfrac{7\pi}4\). So</p>\[ z=\tfrac{1}{\sqrt2}(1+i),\ \tfrac{1}{\sqrt2}(-1+i),\ \tfrac{1}{\sqrt2}(-1-i),\ \tfrac{1}{\sqrt2}(1-i), \]<p>the vertices of a square on the unit circle.</p><svg class="argand" viewBox="0 0 252 252" width="252" xmlns="http://www.w3.org/2000/svg" fill="none" role="img" aria-label="Fourth roots of -1"><line x1="14" y1="126" x2="238" y2="126" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="126" y1="238" x2="126" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><text x="224" y="122" font-size="10" fill="currentColor">Re</text><text x="130" y="24" font-size="10" fill="currentColor">Im</text><line x1="56" y1="124" x2="56" y2="128" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="196" y1="124" x2="196" y2="128" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="124" y1="196" x2="128" y2="196" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="124" y1="56" x2="128" y2="56" stroke="currentColor" stroke-width="1" opacity="0.6"/><circle cx="126" cy="126" r="70" stroke="currentColor" fill="none" stroke-width="1" stroke-dasharray="4 3"/><circle cx="175.5" cy="76.5" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="181.9" y="68.1" font-size="9" fill="currentColor">z0</text><circle cx="76.5" cy="76.5" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="58.099999999999994" y="68.1" font-size="9" fill="currentColor">z1</text><circle cx="76.5" cy="175.5" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="58.099999999999994" y="191.9" font-size="9" fill="currentColor">z2</text><circle cx="175.5" cy="175.5" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="181.9" y="191.9" font-size="9" fill="currentColor">z3</text></svg>`,
      answer: String.raw`\(z=\frac{\pm1\pm i}{\sqrt2}\) (all four sign choices)`
    },
    {
      id: "cpx-t13", kind: "tutorial", source: "Tutorial Q13", paper: null, qnum: null, part: null, marks: null, section: "5.2", difficulty: 2,
      stem: "",
      prompt: String.raw`Evaluate \((1+2i)(1+3i)\). Hence show that \[ \tan^{-1}(2)+\tan^{-1}(3)=3\pi/4 \] and verify your result on a calculator.`,
      hints: [String.raw`\(\operatorname{Arg}(1+2i)=\tan^{-1}2\) and \(\operatorname{Arg}(1+3i)=\tan^{-1}3\) (both first quadrant).`, String.raw`The arguments add (up to \(2\pi k\)); find \(\operatorname{Arg}\) of the product directly.`],
      solution: String.raw`<p>\((1+2i)(1+3i)=1+3i+2i+6i^2=-5+5i\).</p><p>Both factors are in the first quadrant, so \(\operatorname{Arg}(1+2i)=\tan^{-1}2\) and \(\operatorname{Arg}(1+3i)=\tan^{-1}3\), each in \((0,\pi/2)\). The product \(-5+5i\) is in the second quadrant with reference angle \(\tan^{-1}(5/5)=\pi/4\), so \(\operatorname{Arg}(-5+5i)=\pi-\pi/4=3\pi/4\).</p><p>By Proposition 5.3, \(\tan^{-1}2+\tan^{-1}3=3\pi/4+2\pi k\) for some integer \(k\). But the left side lies in \((0,\pi)\), and the only value of \(3\pi/4+2\pi k\) in \((0,\pi)\) is with \(k=0\). Hence \(\tan^{-1}(2)+\tan^{-1}(3)=3\pi/4\). \(\square\)</p><p>Calculator: \(\tan^{-1}2\approx1.10715\), \(\tan^{-1}3\approx1.24905\), sum \(\approx2.35619\), and \(3\pi/4\approx2.35619\) ✓.</p>`,
      answer: String.raw`\((1+2i)(1+3i)=-5+5i\), \(\operatorname{Arg}=3\pi/4\), so \(\tan^{-1}2+\tan^{-1}3=3\pi/4\approx2.3562\)`
    },
    {
      id: "cpx-t14a", kind: "tutorial", source: "Tutorial Q14(a)", paper: null, qnum: null, part: null, marks: null, section: "7.2", difficulty: 1,
      stem: "",
      prompt: String.raw`Write each of the complex numbers in Question 5 in polar form.`,
      hints: [String.raw`Polar form is \(re^{i\theta}\) with the same \(r\) and \(\theta\) as Q9(a).`],
      solution: String.raw`<ul><li>(a) \(1+i=\sqrt2\,e^{i\pi/4}\)</li><li>(b) \(-4(1+i)^2=-8i=8e^{3\pi i/2}\)</li><li>(c) \((1-i)^3=-2-2i=2\sqrt2\,e^{5\pi i/4}\)</li><li>(d) \(\sqrt3-i=2e^{11\pi i/6}\)</li><li>(e) \(-2+2\sqrt3 i=4e^{2\pi i/3}\)</li><li>(f) \((1+i)(\sqrt3+i)=2\sqrt2\,e^{5\pi i/12}\)</li></ul><p>(Equivalently \(8e^{-i\pi/2}\), \(2\sqrt2e^{-3\pi i/4}\), \(2e^{-i\pi/6}\) for (b), (c), (d).)</p>`,
      answer: String.raw`\(\sqrt2e^{i\pi/4},\ 8e^{3\pi i/2},\ 2\sqrt2e^{5\pi i/4},\ 2e^{11\pi i/6},\ 4e^{2\pi i/3},\ 2\sqrt2e^{5\pi i/12}\)`
    },
    {
      id: "cpx-t14b", kind: "tutorial", source: "Tutorial Q14(b)", paper: null, qnum: null, part: null, marks: null, section: "7.2", difficulty: 1,
      stem: "",
      prompt: String.raw`Express the following complex numbers \(z\) in the form \(a+ib\) with \(a,b\in\mathbb{R}\): (i) \(z=e^{i\pi/2}\) (ii) \(z=-2e^{-5i\pi/6}\) (iii) \(z=2ie^{-3i\pi/4}\) (iv) \(z=e^2e^{i\pi}\)`,
      hints: [String.raw`Use \(e^{i\theta}=\cos\theta+i\sin\theta\) then multiply by the constant in front.`, String.raw`\(\cos(-5\pi/6)=-\frac{\sqrt3}2\), \(\sin(-5\pi/6)=-\frac12\); \(\cos(-3\pi/4)=\sin(-3\pi/4)=-\frac1{\sqrt2}\).`],
      solution: String.raw`<p>(i) \(e^{i\pi/2}=\cos\tfrac\pi2+i\sin\tfrac\pi2=i\).</p><p>(ii) \(e^{-5i\pi/6}=\cos(-\tfrac{5\pi}6)+i\sin(-\tfrac{5\pi}6)=-\tfrac{\sqrt3}2-\tfrac12i\). So \(z=-2\left(-\tfrac{\sqrt3}2-\tfrac12 i\right)=\sqrt3+i\).</p><p>(iii) \(e^{-3i\pi/4}=-\tfrac1{\sqrt2}-\tfrac1{\sqrt2}i\). So \(z=2i\left(-\tfrac1{\sqrt2}-\tfrac1{\sqrt2}i\right)=-\sqrt2 i-\sqrt2 i^2=\sqrt2-\sqrt2 i\).</p><p>(iv) \(e^{i\pi}=-1\), so \(z=-e^2\) (\(a=-e^2,\ b=0\)).</p>`,
      answer: String.raw`(i) \(i\); (ii) \(\sqrt3+i\); (iii) \(\sqrt2-\sqrt2 i\); (iv) \(-e^2\)`
    },
    {
      id: "cpx-t15a", kind: "tutorial", source: "Tutorial Q15(a)", paper: null, qnum: null, part: null, marks: null, section: "2.4", difficulty: 2,
      stem: String.raw`Let \(P(z)=a_nz^n+a_{n-1}z^{n-1}+\dots+a_1z+a_0\) be a polynomial with real coefficients \(a_j\in\mathbb{R}\) for \(j=0,\dots,n\).`,
      prompt: String.raw`Show that \(\overline{P(\bar z)}=P(z)\) for all complex numbers \(z\). (Hint: \(\bar{\bar z}=z\).)`,
      hints: [String.raw`Use \(\overline{u+v}=\bar u+\bar v\), \(\overline{uv}=\bar u\bar v\) (so \(\overline{w^k}=\bar w^{\,k}\)) and \(\bar a=a\) for real \(a\).`],
      solution: String.raw`<p>First, conjugation respects sums and products: for \(u=a+bi,\ v=c+di\), \(\overline{u+v}=(a+c)-(b+d)i=\bar u+\bar v\), and \(\overline{uv}=(ac-bd)-(ad+bc)i=(a-bi)(c-di)=\bar u\bar v\). By repeated use, \(\overline{w^k}=\bar w^{\,k}\).</p><p>Now</p>\[ \overline{P(\bar z)}=\overline{\textstyle\sum_{k=0}^n a_k\bar z^{\,k}}=\sum_{k=0}^n\overline{a_k}\,\overline{\bar z^{\,k}}=\sum_{k=0}^n a_k\,(\bar{\bar z})^k=\sum_{k=0}^n a_kz^k=P(z), \]<p>using \(\overline{a_k}=a_k\) (the coefficients are real) and \(\bar{\bar z}=z\). \(\square\)</p>`,
      answer: String.raw`Conjugate term by term: \(\overline{a_k\bar z^k}=a_kz^k\) since \(a_k\) real and \(\bar{\bar z}=z\).`
    },
    {
      id: "cpx-t15b", kind: "tutorial", source: "Tutorial Q15(b)", paper: null, qnum: null, part: null, marks: null, section: "2.4", difficulty: 2,
      stem: String.raw`Let \(P(z)=a_nz^n+a_{n-1}z^{n-1}+\dots+a_1z+a_0\) be a polynomial with real coefficients \(a_j\in\mathbb{R}\) for \(j=0,\dots,n\).`,
      prompt: String.raw`Show that if \(z\in\mathbb{C}\) is a root of \(P\), then \(\bar z\) is also a root of \(P\).`,
      hints: [String.raw`Apply part (a) with \(z\) replaced by \(\bar z\), or conjugate the equation \(P(z)=0\).`],
      solution: String.raw`<p>Suppose \(P(z)=0\). Applying part (a) to the complex number \(\bar z\) gives \(\overline{P(\bar{\bar z})}=P(\bar z)\), i.e. \(P(\bar z)=\overline{P(z)}\). Hence \(P(\bar z)=\overline{0}=0\), so \(\bar z\) is a root of \(P\). \(\square\)</p><p>So non-real roots of real polynomials come in conjugate pairs, e.g. \(-1\pm i\) for \(z^2+2z+2\).</p>`,
      answer: String.raw`\(P(\bar z)=\overline{P(z)}=\bar0=0\)`
    },
    {
      id: "cpx-t16a", kind: "tutorial", source: "Tutorial Q16(a)", paper: null, qnum: null, part: null, marks: null, section: "5.5", difficulty: 2,
      stem: "",
      prompt: String.raw`Use de Moivre's theorem to show that \[ \sin(5\theta)=5\cos^4\theta\sin\theta-10\cos^2\theta\sin^3\theta+\sin^5\theta \] and hence that \[ \sin(5\theta)=5\sin\theta-20\sin^3\theta+16\sin^5\theta. \]`,
      hints: [String.raw`Imaginary part of \((c+is)^5\); binomial coefficients 1, 5, 10, 10, 5, 1.`, String.raw`Replace \(c^4=(1-s^2)^2\) and \(c^2=1-s^2\).`],
      solution: String.raw`<p>With \(c=\cos\theta,\ s=\sin\theta\), de Moivre gives \(\cos5\theta+i\sin5\theta=(c+is)^5\). Expanding,</p>\[ (c+is)^5=c^5+5c^4(is)+10c^3(is)^2+10c^2(is)^3+5c(is)^4+(is)^5. \]<p>Since \(i^2=-1,\ i^3=-i,\ i^4=1,\ i^5=i\), the imaginary terms are \(5c^4s\), \(-10c^2s^3\), \(s^5\). Equating imaginary parts:</p>\[ \sin5\theta=5c^4s-10c^2s^3+s^5. \]<p>Now substitute \(c^2=1-s^2\):</p>\[ \sin5\theta=5(1-s^2)^2s-10(1-s^2)s^3+s^5=5s-10s^3+5s^5-10s^3+10s^5+s^5=5s-20s^3+16s^5. \]<p>(The sheet's "\(10\cos^2\sin^3\theta\)" means \(10\cos^2\theta\sin^3\theta\).) \(\square\)</p>`,
      answer: String.raw`\(\sin5\theta=5\sin\theta-20\sin^3\theta+16\sin^5\theta\)`
    },
    {
      id: "cpx-t16b", kind: "tutorial", source: "Tutorial Q16(b)", paper: null, qnum: null, part: null, marks: null, section: "5.5", difficulty: 2,
      stem: "",
      prompt: String.raw`Using part (a), show that the equation \[ 16w^2-20w+5=0 \] is satisfied by \(w=\sin^2(\pi/5)\) and \(w=\sin^2(2\pi/5)\).`,
      hints: [String.raw`For \(\theta=\pi/5\) or \(2\pi/5\), \(5\theta\) is a multiple of \(\pi\), so \(\sin5\theta=0\).`, String.raw`Divide by \(\sin\theta\ne0\).`],
      solution: String.raw`<p>Let \(\theta=\pi/5\) or \(2\pi/5\). Then \(5\theta=\pi\) or \(2\pi\), so \(\sin5\theta=0\). By part (a),</p>\[ 0=5s-20s^3+16s^5=s\,(16s^4-20s^2+5),\qquad s=\sin\theta. \]<p>Since \(0 \lt \theta \lt \pi\), \(s=\sin\theta\ne0\), so \(16s^4-20s^2+5=0\). Writing \(w=s^2=\sin^2\theta\) gives \(16w^2-20w+5=0\). Thus both \(w=\sin^2(\pi/5)\) and \(w=\sin^2(2\pi/5)\) satisfy the equation. \(\square\)</p>`,
      answer: String.raw`\(\sin5\theta=0\Rightarrow s(16s^4-20s^2+5)=0\), \(s\ne0\)`
    },
    {
      id: "cpx-t16c", kind: "tutorial", source: "Tutorial Q16(c)", paper: null, qnum: null, part: null, marks: null, section: "5.5", difficulty: 3,
      stem: "",
      prompt: String.raw`Using part (b), show that \[ \sin(\pi/5)=\sqrt{\frac58-\frac{\sqrt5}8}\quad\text{and}\quad\sin(2\pi/5)=\sqrt{\frac58+\frac{\sqrt5}8}. \]`,
      hints: [String.raw`Solve the quadratic: \(w=\frac{20\pm\sqrt{80}}{32}=\frac{5\pm\sqrt5}{8}\).`, String.raw`Decide which root is which: \(\sin\) is increasing on \([0,\pi/2]\), and both sines are positive.`],
      solution: String.raw`<p>By the quadratic formula,</p>\[ w=\frac{20\pm\sqrt{400-320}}{32}=\frac{20\pm4\sqrt5}{32}=\frac{5\pm\sqrt5}{8}. \]<p>These two roots are distinct. Also \(\sin^2(\pi/5)\ne\sin^2(2\pi/5)\): since \(0 \lt \pi/5 \lt 2\pi/5 \lt \pi/2\) and \(\sin\) is positive and strictly increasing on \((0,\pi/2)\), \(0 \lt \sin(\pi/5) \lt \sin(2\pi/5)\). So the two values from part (b) are the two different roots, with the smaller one belonging to \(\pi/5\):</p>\[ \sin^2(\pi/5)=\frac{5-\sqrt5}8,\qquad \sin^2(2\pi/5)=\frac{5+\sqrt5}8. \]<p>Taking positive square roots (both sines are positive):</p>\[ \sin(\pi/5)=\sqrt{\tfrac58-\tfrac{\sqrt5}8}\approx0.5878,\qquad \sin(2\pi/5)=\sqrt{\tfrac58+\tfrac{\sqrt5}8}\approx0.9511.\quad\square \]`,
      answer: String.raw`\(w=\frac{5\pm\sqrt5}8\); smaller root is \(\sin^2(\pi/5)\), larger is \(\sin^2(2\pi/5)\)`
    },
    {
      id: "dec24-1ai", kind: "exam", source: "Dec 2024 Q1(a)(i)", paper: "dec24", qnum: 1, part: "a(i)", marks: 1, section: "2.1", difficulty: 1,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\). Write the following complex numbers in the form \(a+bi\) where \(a\) and \(b\) are real numbers. As always, you should show all of your working.`,
      prompt: String.raw`\((2+3i)(4-i)+i^4\)`,
      hints: [String.raw`Expand the product; \(i^4=1\).`],
      solution: String.raw`<p>\((2+3i)(4-i)=8-2i+12i-3i^2=8+10i+3=11+10i\). Since \(i^4=(i^2)^2=1\),</p>\[ (2+3i)(4-i)+i^4=11+10i+1=12+10i. \]`,
      answer: String.raw`\(12+10i\)`
    },
    {
      id: "dec24-1aii", kind: "exam", source: "Dec 2024 Q1(a)(ii)", paper: "dec24", qnum: 1, part: "a(ii)", marks: 1, section: "2.2", difficulty: 1,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\). Write the following complex numbers in the form \(a+bi\) where \(a\) and \(b\) are real numbers. As always, you should show all of your working.`,
      prompt: String.raw`\(\dfrac{2+i}{3-i}\)`,
      hints: [String.raw`Multiply top and bottom by \(3+i\).`],
      solution: String.raw`\[ \frac{2+i}{3-i}=\frac{(2+i)(3+i)}{(3-i)(3+i)}=\frac{6+2i+3i+i^2}{9+1}=\frac{5+5i}{10}=\frac12+\frac12 i. \]`,
      answer: String.raw`\(\frac12+\frac12 i\)`
    },
    {
      id: "dec24-1b", kind: "exam", source: "Dec 2024 Q1(b)", paper: "dec24", qnum: 1, part: "b", marks: 2, section: "5.1", difficulty: 2,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\).`,
      prompt: String.raw`Find the modulus-argument form of the complex number \[ w=2-i2\sqrt3. \]`,
      hints: [String.raw`\(|w|=\sqrt{2^2+(2\sqrt3)^2}\).`, String.raw`\(w\) is in the fourth quadrant; reference angle \(\arctan(2\sqrt3/2)=\pi/3\).`],
      solution: String.raw`<p><b>Modulus:</b> \(|w|=\sqrt{2^2+(-2\sqrt3)^2}=\sqrt{4+12}=4\).</p><p><b>Argument:</b> \(\operatorname{Re}w=2 \gt 0\), \(\operatorname{Im}w=-2\sqrt3 \lt 0\), so \(w\) is in the fourth quadrant. The reference angle is \(\varphi=\arctan\dfrac{2\sqrt3}{2}=\arctan\sqrt3=\dfrac\pi3\), so \(\operatorname{Arg}w=2\pi-\dfrac\pi3=\dfrac{5\pi}3\).</p>\[ w=4\left(\cos\frac{5\pi}3+i\sin\frac{5\pi}3\right). \]<p>(In the \((-\pi,\pi]\) convention: \(w=4\left(\cos(-\tfrac\pi3)+i\sin(-\tfrac\pi3)\right)\). Check: \(4(\tfrac12-\tfrac{\sqrt3}2 i)=2-2\sqrt3 i\) ✓.)</p>`,
      answer: String.raw`\(w=4\left(\cos\frac{5\pi}3+i\sin\frac{5\pi}3\right)\) [\(\equiv 4(\cos(-\frac\pi3)+i\sin(-\frac\pi3))\)]`
    },
    {
      id: "dec24-1c", kind: "exam", source: "Dec 2024 Q1(c)", paper: "dec24", qnum: 1, part: "c", marks: 2, section: "6.1", difficulty: 2,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\). Let \(w=2-i2\sqrt3\) as in part (b).`,
      prompt: String.raw`Hence, or otherwise, find all solutions to the complex equation \[ z^4-w=0, \] where \(w\) is as in part (b), giving the solutions in modulus-argument form.`,
      hints: [String.raw`Solve \(z^4=w\) with \(|w|=4\), \(\operatorname{Arg}w=5\pi/3\).`, String.raw`Modulus \(4^{1/4}=\sqrt2\); arguments \(\frac{5\pi/3+2\pi k}{4}\), \(k=0,1,2,3\).`],
      solution: String.raw`<p>We need \(z^4=w=4\left(\cos\tfrac{5\pi}3+i\sin\tfrac{5\pi}3\right)\). By Proposition 6.1 the four solutions have modulus \(4^{1/4}=\sqrt2\) and arguments</p>\[ \theta_k=\frac{\frac{5\pi}3+2\pi k}{4}=\frac{5\pi}{12}+\frac{k\pi}{2},\qquad k=0,1,2,3, \]<p>i.e. \(\tfrac{5\pi}{12},\ \tfrac{11\pi}{12},\ \tfrac{17\pi}{12},\ \tfrac{23\pi}{12}\). So</p>\[ z_0=\sqrt2\left(\cos\tfrac{5\pi}{12}+i\sin\tfrac{5\pi}{12}\right),\quad z_1=\sqrt2\left(\cos\tfrac{11\pi}{12}+i\sin\tfrac{11\pi}{12}\right), \]\[ z_2=\sqrt2\left(\cos\tfrac{17\pi}{12}+i\sin\tfrac{17\pi}{12}\right),\quad z_3=\sqrt2\left(\cos\tfrac{23\pi}{12}+i\sin\tfrac{23\pi}{12}\right). \]<p>(Starting from \(\operatorname{Arg}w=-\pi/3\) gives \(-\tfrac{\pi}{12},\tfrac{5\pi}{12},\tfrac{11\pi}{12},\tfrac{17\pi}{12}\) — the same four numbers, since \(-\tfrac{\pi}{12}\equiv\tfrac{23\pi}{12}\).) They form a square on the circle \(|z|=\sqrt2\).</p><svg class="argand" viewBox="0 0 248 248" width="248" xmlns="http://www.w3.org/2000/svg" fill="none" role="img" aria-label="Fourth roots of w"><line x1="14" y1="124" x2="234" y2="124" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="124" y1="234" x2="124" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><text x="220" y="120" font-size="10" fill="currentColor">Re</text><text x="128" y="24" font-size="10" fill="currentColor">Im</text><line x1="14" y1="122" x2="14" y2="126" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="69" y1="122" x2="69" y2="126" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="179" y1="122" x2="179" y2="126" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="234" y1="122" x2="234" y2="126" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="122" y1="234" x2="126" y2="234" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="122" y1="179" x2="126" y2="179" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="122" y1="69" x2="126" y2="69" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="122" y1="14" x2="126" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><circle cx="124" cy="124" r="77.8" stroke="currentColor" fill="none" stroke-width="1" stroke-dasharray="4 3"/><circle cx="144.1" cy="48.9" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="143.2" y="34.1" font-size="9" fill="currentColor">z0</text><circle cx="48.9" cy="103.9" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="24.1" y="102.8" font-size="9" fill="currentColor">z1</text><circle cx="103.9" cy="199.1" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="92.8" y="221.9" font-size="9" fill="currentColor">z2</text><circle cx="199.1" cy="144.1" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="211.9" y="153.2" font-size="9" fill="currentColor">z3</text></svg>`,
      answer: String.raw`\(z=\sqrt2\left(\cos\theta+i\sin\theta\right)\), \(\theta=\frac{5\pi}{12},\frac{11\pi}{12},\frac{17\pi}{12},\frac{23\pi}{12}\)`
    },
    {
      id: "dec24-1d", kind: "exam", source: "Dec 2024 Q1(d)", paper: "dec24", qnum: 1, part: "d(i)–(ii)", marks: 3, section: "4.2", difficulty: 2,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\).`,
      prompt: String.raw`Sketch on one Argand diagram the solutions to each of the following two complex equations: (i) \(|z-1-i|=1\); (ii) \(|z-i|=|z-1|\).`,
      hints: [String.raw`(i): \(|z-(1+i)|=1\) — a circle. Identify centre and radius.`, String.raw`(ii): points equidistant from \(i\) and \(1\) — perpendicular bisector. Find its Cartesian equation.`],
      solution: String.raw`<p><b>(i)</b> \(|z-(1+i)|=1\) says the distance from \(z\) to \(1+i\) is 1: the <b>circle with centre \(1+i\) (the point \((1,1)\)) and radius 1</b>, \((x-1)^2+(y-1)^2=1\). It touches both axes, at \(1\) and at \(i\).</p><p><b>(ii)</b> \(|z-i|=|z-1|\): points equidistant from \(i=(0,1)\) and \(1=(1,0)\), i.e. the <b>perpendicular bisector</b> of that segment. With \(z=x+iy\): \(x^2+(y-1)^2=(x-1)^2+y^2\Rightarrow-2y=-2x\Rightarrow y=x\). So it is the line \(\operatorname{Im}z=\operatorname{Re}z\) through 0 at \(45^\circ\).</p><p>Note the line passes through the centre \(1+i\) of the circle, so it cuts the circle along a diameter.</p><svg class="argand" viewBox="0 0 228 228" width="228" xmlns="http://www.w3.org/2000/svg" fill="none" role="img" aria-label="Circle centre 1+i radius 1 and the line Im z = Re z"><line x1="14" y1="164" x2="214" y2="164" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="64" y1="214" x2="64" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><text x="200" y="160" font-size="10" fill="currentColor">Re</text><text x="68" y="24" font-size="10" fill="currentColor">Im</text><line x1="14" y1="162" x2="14" y2="166" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="114" y1="162" x2="114" y2="166" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="164" y1="162" x2="164" y2="166" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="214" y1="162" x2="214" y2="166" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="62" y1="214" x2="66" y2="214" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="62" y1="114" x2="66" y2="114" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="62" y1="64" x2="66" y2="64" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="62" y1="14" x2="66" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><circle cx="114" cy="114" r="50" stroke="currentColor" fill="none" stroke-width="1.6"/><line x1="14" y1="214" x2="214" y2="14" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="114" cy="114" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="119" y="126" font-size="10" fill="currentColor">1+i</text><circle cx="149.4" cy="78.6" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><circle cx="78.6" cy="149.4" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><circle cx="64" cy="114" r="3" stroke="currentColor" fill="none" stroke-width="1.2"/><circle cx="114" cy="164" r="3" stroke="currentColor" fill="none" stroke-width="1.2"/><text x="50" y="118" font-size="10" fill="currentColor">i</text><text x="116" y="176" font-size="10" fill="currentColor">1</text><text x="174" y="19" font-size="10" fill="currentColor">y = x</text></svg><p>Marks go for: circle with correct centre and radius labelled; straight line \(y=x\) through the origin and through \(1+i\); both on one labelled diagram.</p>`,
      answer: String.raw`(i) circle centre \(1+i\), radius 1; (ii) the line \(y=x\)`
    },
    {
      id: "dec24-1e", kind: "exam", source: "Dec 2024 Q1(e)", paper: "dec24", qnum: 1, part: "e", marks: 1, section: "4.3", difficulty: 2,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\).`,
      prompt: String.raw`Hence, or otherwise, find any solution to the simultaneous equations \[ |z-1-i|=1,\qquad |z-i|=|z-1|. \]`,
      hints: [String.raw`From the sketch, the line \(y=x\) passes through the centre of the circle, so the intersections are the ends of a diameter along \(y=x\).`, String.raw`Move distance 1 from \(1+i\) in the direction \((1+i)/\sqrt2\).`],
      solution: String.raw`<p>On the line, \(z=t+ti=t(1+i)\) with \(t\) real. Then \(|z-(1+i)|=|(t-1)(1+i)|=\sqrt2\,|t-1|=1\), so \(t=1\pm\tfrac1{\sqrt2}\). The two solutions are</p>\[ z=\left(1+\tfrac{1}{\sqrt2}\right)(1+i)\quad\text{and}\quad z=\left(1-\tfrac{1}{\sqrt2}\right)(1+i), \]<p>i.e. \(z=\left(1\pm\tfrac{\sqrt2}2\right)+\left(1\pm\tfrac{\sqrt2}2\right)i\approx1.707+1.707i\) or \(0.293+0.293i\). Either one earns the mark.</p>`,
      answer: String.raw`\(z=\left(1+\frac{\sqrt2}2\right)(1+i)\) (or \(\left(1-\frac{\sqrt2}2\right)(1+i)\))`
    },
    {
      id: "may25-1ai", kind: "exam", source: "May 2025 Q1(a)(i)", paper: "may25", qnum: 1, part: "a(i)", marks: 1, section: "2.1", difficulty: 1,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\). Write the following complex numbers in the form \(a+bi\) where \(a\) and \(b\) are real numbers. As always, you should show all of your working.`,
      prompt: String.raw`\((3-i)(2+3i)-i^3\)`,
      hints: [String.raw`\(i^3=-i\), so \(-i^3=+i\).`],
      solution: String.raw`<p>\((3-i)(2+3i)=6+9i-2i-3i^2=6+7i+3=9+7i\). Since \(i^3=-i\), \(-i^3=i\). Therefore</p>\[ (3-i)(2+3i)-i^3=9+7i+i=9+8i. \]`,
      answer: String.raw`\(9+8i\)`
    },
    {
      id: "may25-1aii", kind: "exam", source: "May 2025 Q1(a)(ii)", paper: "may25", qnum: 1, part: "a(ii)", marks: 1, section: "2.2", difficulty: 1,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\). Write the following complex numbers in the form \(a+bi\) where \(a\) and \(b\) are real numbers. As always, you should show all of your working.`,
      prompt: String.raw`\(\dfrac{1+i}{2-i}\)`,
      hints: [String.raw`Multiply top and bottom by \(2+i\).`],
      solution: String.raw`\[ \frac{1+i}{2-i}=\frac{(1+i)(2+i)}{(2-i)(2+i)}=\frac{2+i+2i+i^2}{4+1}=\frac{1+3i}{5}=\frac15+\frac35 i. \]`,
      answer: String.raw`\(\frac15+\frac35 i\)`
    },
    {
      id: "may25-1b", kind: "exam", source: "May 2025 Q1(b)", paper: "may25", qnum: 1, part: "b", marks: 2, section: "5.1", difficulty: 2,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\).`,
      prompt: String.raw`Find the modulus-argument form of the complex number \[ w=-2\sqrt3+2i. \]`,
      hints: [String.raw`\(|w|=\sqrt{12+4}\).`, String.raw`Second quadrant; reference angle \(\arctan\frac{2}{2\sqrt3}=\frac\pi6\).`],
      solution: String.raw`<p><b>Modulus:</b> \(|w|=\sqrt{(-2\sqrt3)^2+2^2}=\sqrt{12+4}=4\).</p><p><b>Argument:</b> real part negative, imaginary part positive, so \(w\) is in the second quadrant. Reference angle \(\varphi=\arctan\dfrac{2}{2\sqrt3}=\arctan\dfrac1{\sqrt3}=\dfrac\pi6\). Hence \(\operatorname{Arg}w=\pi-\dfrac\pi6=\dfrac{5\pi}6\).</p>\[ w=4\left(\cos\frac{5\pi}6+i\sin\frac{5\pi}6\right). \]<p>Check: \(4\left(-\tfrac{\sqrt3}2+\tfrac12 i\right)=-2\sqrt3+2i\) ✓. (A calculator's \(\arctan(2/(-2\sqrt3))=-\pi/6\) is wrong here — it points into the fourth quadrant.)</p>`,
      answer: String.raw`\(w=4\left(\cos\frac{5\pi}6+i\sin\frac{5\pi}6\right)\)`
    },
    {
      id: "may25-1c", kind: "exam", source: "May 2025 Q1(c)", paper: "may25", qnum: 1, part: "c", marks: 2, section: "6.1", difficulty: 2,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\). Let \(w=-2\sqrt3+2i\) as in part (b).`,
      prompt: String.raw`Hence, or otherwise, find all solutions \(z\in\mathbb{C}\) to the complex equation \[ z^3-w=0, \] where \(w\) is as in part (b), giving the solutions in modulus-argument form.`,
      hints: [String.raw`\(z^3=w\), \(|w|=4\), \(\operatorname{Arg}w=5\pi/6\).`, String.raw`Modulus \(4^{1/3}\); arguments \(\frac{5\pi/6+2\pi k}{3}\), \(k=0,1,2\).`],
      solution: String.raw`<p>We need \(z^3=w=4\left(\cos\tfrac{5\pi}6+i\sin\tfrac{5\pi}6\right)\). By Proposition 6.1 the three solutions have modulus \(4^{1/3}=2^{2/3}\) and arguments</p>\[ \theta_k=\frac{\frac{5\pi}{6}+2\pi k}{3}=\frac{5\pi}{18}+\frac{2k\pi}{3}=\frac{5\pi}{18},\ \frac{17\pi}{18},\ \frac{29\pi}{18}\quad(k=0,1,2). \]<p>So</p>\[ z=4^{1/3}\left(\cos\tfrac{5\pi}{18}+i\sin\tfrac{5\pi}{18}\right),\ \ 4^{1/3}\left(\cos\tfrac{17\pi}{18}+i\sin\tfrac{17\pi}{18}\right),\ \ 4^{1/3}\left(\cos\tfrac{29\pi}{18}+i\sin\tfrac{29\pi}{18}\right). \]<p>(The last may also be written with argument \(-\tfrac{7\pi}{18}\).) They are equally spaced, \(2\pi/3\) apart, on the circle \(|z|=4^{1/3}\approx1.587\).</p>`,
      answer: String.raw`\(z=4^{1/3}(\cos\theta+i\sin\theta)\), \(\theta=\frac{5\pi}{18},\frac{17\pi}{18},\frac{29\pi}{18}\)`
    },
    {
      id: "may25-1di", kind: "exam", source: "May 2025 Q1(d)(i)", paper: "may25", qnum: 1, part: "d(i)", marks: 2, section: "4.2", difficulty: 1,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\).`,
      prompt: String.raw`Sketch the solutions \(z\) to the complex equation \[ |z-4i|=2. \]`,
      hints: [String.raw`Distance from \(z\) to \(4i\) equals 2.`],
      solution: String.raw`<p>\(|z-4i|=2\) is the set of points at distance 2 from \(4i\): the <b>circle with centre \(4i\) (the point \((0,4)\)) and radius 2</b>, \(x^2+(y-4)^2=4\). It crosses the imaginary axis at \(2i\) and \(6i\) and passes through \(\pm2+4i\); it lies entirely in the upper half-plane and does not enclose 0.</p><svg class="argand" viewBox="0 0 196 252" width="196" xmlns="http://www.w3.org/2000/svg" fill="none" role="img" aria-label="Circle centre 4i radius 2"><line x1="14" y1="210" x2="182" y2="210" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="98" y1="238" x2="98" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><text x="168" y="206" font-size="10" fill="currentColor">Re</text><text x="102" y="24" font-size="10" fill="currentColor">Im</text><line x1="14" y1="208" x2="14" y2="212" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="42" y1="208" x2="42" y2="212" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="70" y1="208" x2="70" y2="212" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="126" y1="208" x2="126" y2="212" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="154" y1="208" x2="154" y2="212" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="182" y1="208" x2="182" y2="212" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="96" y1="238" x2="100" y2="238" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="96" y1="182" x2="100" y2="182" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="96" y1="154" x2="100" y2="154" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="96" y1="126" x2="100" y2="126" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="96" y1="98" x2="100" y2="98" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="96" y1="70" x2="100" y2="70" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="96" y1="42" x2="100" y2="42" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="96" y1="14" x2="100" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><circle cx="98" cy="98" r="56" stroke="currentColor" fill="none" stroke-width="1.6"/><circle cx="98" cy="98" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="103" y="102" font-size="10" fill="currentColor">4i</text><circle cx="98" cy="42" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="103" y="38" font-size="10" fill="currentColor">6i</text><circle cx="98" cy="154" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="103" y="166" font-size="10" fill="currentColor">2i</text></svg>`,
      answer: String.raw`Circle centre \(4i\), radius 2 (through \(2i,\,6i,\,\pm2+4i\))`
    },
    {
      id: "may25-1dii", kind: "exam", source: "May 2025 Q1(d)(ii)", paper: "may25", qnum: 1, part: "d(ii)", marks: 2, section: "7.2", difficulty: 2,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\). In part (i) you sketched the solutions of \(|z-4i|=2\).`,
      prompt: String.raw`Hence find the maximum value of \[ |4i+2e^{i\varphi}| \] as \(\varphi\) ranges from \(0\) to \(2\pi\). For what value of \(\varphi\) does this maximum value occur? A brief justification is sufficient. Hint: what is the relationship between numbers \(4i+2e^{i\varphi}\) and solutions to \(|z-4i|=2\)?`,
      hints: [String.raw`If \(z=4i+2e^{i\varphi}\) then \(|z-4i|=|2e^{i\varphi}|=2\). As \(\varphi\) varies, \(z\) traces the whole circle from (i).`, String.raw`\(|z|\) is the distance from 0 to \(z\). Which point of the circle is furthest from the origin?`],
      solution: String.raw`<p>Let \(z=4i+2e^{i\varphi}\). Then \(|z-4i|=|2e^{i\varphi}|=2|e^{i\varphi}|=2\), so \(z\) lies on the circle of part (i); as \(\varphi\) runs over \([0,2\pi)\), \(z=4i+2(\cos\varphi+i\sin\varphi)\) runs over the whole circle.</p><p>\(|4i+2e^{i\varphi}|=|z|\) is the distance from the origin to \(z\). The origin lies on the imaginary axis below the circle, so the furthest point of the circle from 0 is the top point \(6i\), at distance \(4+2=6\). (Triangle inequality: \(|4i+2e^{i\varphi}|\le|4i|+|2e^{i\varphi}|=4+2=6\), with equality when \(2e^{i\varphi}\) points in the same direction as \(4i\).)</p><p>This happens when \(2e^{i\varphi}=2i\), i.e. \(e^{i\varphi}=i\), so \(\varphi=\pi/2\).</p>`,
      answer: String.raw`Maximum value 6, at \(\varphi=\pi/2\) (where \(z=6i\))`
    },
    {
      id: "dec25-1ai", kind: "exam", source: "Dec 2025 Q1(a)(i)", paper: "dec25", qnum: 1, part: "a(i)", marks: 1, section: "2.1", difficulty: 1,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\). Write the following complex numbers in the form \(a+bi\) where \(a\) and \(b\) are real numbers.`,
      prompt: String.raw`\(i^2(6-4i)(3+4i)\)`,
      hints: [String.raw`\(i^2=-1\); expand \((6-4i)(3+4i)\) first.`],
      solution: String.raw`<p>\((6-4i)(3+4i)=18+24i-12i-16i^2=18+12i+16=34+12i\). Multiplying by \(i^2=-1\):</p>\[ i^2(6-4i)(3+4i)=-34-12i. \]`,
      answer: String.raw`\(-34-12i\)`
    },
    {
      id: "dec25-1aii", kind: "exam", source: "Dec 2025 Q1(a)(ii)", paper: "dec25", qnum: 1, part: "a(ii)", marks: 1, section: "2.2", difficulty: 1,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\). Write the following complex numbers in the form \(a+bi\) where \(a\) and \(b\) are real numbers.`,
      prompt: String.raw`\(\dfrac{6-4i}{3-4i}\)`,
      hints: [String.raw`Multiply top and bottom by \(3+4i\); the numerator is the product from part (i).`],
      solution: String.raw`\[ \frac{6-4i}{3-4i}=\frac{(6-4i)(3+4i)}{(3-4i)(3+4i)}=\frac{34+12i}{9+16}=\frac{34}{25}+\frac{12}{25}i. \]`,
      answer: String.raw`\(\frac{34}{25}+\frac{12}{25}i\)`
    },
    {
      id: "dec25-1b", kind: "exam", source: "Dec 2025 Q1(b)", paper: "dec25", qnum: 1, part: "b", marks: 2, section: "7.2", difficulty: 2,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\).`,
      prompt: String.raw`Express the complex number \(w=-3+\sqrt3 i\) in polar form \(re^{i\theta}\).`,
      hints: [String.raw`\(r=\sqrt{9+3}=2\sqrt3\).`, String.raw`Second quadrant; reference angle \(\arctan(\sqrt3/3)=\pi/6\).`],
      solution: String.raw`<p>\(r=|w|=\sqrt{(-3)^2+(\sqrt3)^2}=\sqrt{12}=2\sqrt3\).</p><p>\(w\) is in the second quadrant (real part negative, imaginary part positive). Reference angle \(\varphi=\arctan\dfrac{\sqrt3}{3}=\arctan\dfrac1{\sqrt3}=\dfrac\pi6\), so \(\theta=\operatorname{Arg}w=\pi-\dfrac\pi6=\dfrac{5\pi}6\).</p>\[ w=2\sqrt3\,e^{5\pi i/6}. \]<p>Check: \(2\sqrt3\left(-\tfrac{\sqrt3}2+\tfrac12 i\right)=-3+\sqrt3 i\) ✓.</p>`,
      answer: String.raw`\(w=2\sqrt3\,e^{5\pi i/6}\)`
    },
    {
      id: "dec25-1c", kind: "exam", source: "Dec 2025 Q1(c)", paper: "dec25", qnum: 1, part: "c", marks: 2, section: "6.1", difficulty: 2,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\). Let \(w=-3+\sqrt3 i=2\sqrt3e^{5\pi i/6}\) as in part (b).`,
      prompt: String.raw`Find all cube roots in \(\mathbb{C}\) of the complex number \(w\) given in part (b). Express your answers in modulus-argument form.`,
      hints: [String.raw`Solve \(z^3=w\). Modulus \((2\sqrt3)^{1/3}=12^{1/6}\).`, String.raw`Arguments \(\frac{5\pi/6+2\pi k}{3}\), \(k=0,1,2\).`],
      solution: String.raw`<p>The cube roots solve \(z^3=w\), \(|w|=2\sqrt3\), \(\operatorname{Arg}w=5\pi/6\). By Proposition 6.1 they have modulus \((2\sqrt3)^{1/3}=(\sqrt{12})^{1/3}=12^{1/6}\approx1.513\) and arguments</p>\[ \frac{\frac{5\pi}6+2\pi k}{3}=\frac{5\pi}{18}+\frac{2k\pi}3=\frac{5\pi}{18},\ \frac{17\pi}{18},\ \frac{29\pi}{18}\quad(k=0,1,2). \]<p>So the cube roots are</p>\[ 12^{1/6}\left(\cos\tfrac{5\pi}{18}+i\sin\tfrac{5\pi}{18}\right),\quad 12^{1/6}\left(\cos\tfrac{17\pi}{18}+i\sin\tfrac{17\pi}{18}\right),\quad 12^{1/6}\left(\cos\tfrac{29\pi}{18}+i\sin\tfrac{29\pi}{18}\right). \]<p>(\(\tfrac{29\pi}{18}\equiv-\tfrac{7\pi}{18}\); \(12^{1/6}=(2\sqrt3)^{1/3}\).)</p>`,
      answer: String.raw`\(12^{1/6}(\cos\theta+i\sin\theta)\), \(\theta=\frac{5\pi}{18},\frac{17\pi}{18},\frac{29\pi}{18}\)`
    },
    {
      id: "dec25-1d", kind: "exam", source: "Dec 2025 Q1(d)", paper: "dec25", qnum: 1, part: "d", marks: 2, section: "4.2", difficulty: 2,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\).`,
      prompt: String.raw`Sketch the solutions \(z\in\mathbb{C}\) to the complex equation \[ |z-2i|+|z+2|=6. \]`,
      hints: [String.raw`\(|z+2|=|z-(-2)|\). Sum of distances to two fixed points is constant: an ellipse.`, String.raw`Foci \(2i\) and \(-2\); centre \(-1+i\); semi-major axis 3; distance between foci \(2\sqrt2\).`],
      solution: String.raw`<p>\(|z-2i|+|z-(-2)|=6\): the sum of distances from \(z\) to \(2i\) and to \(-2\) is 6. This is the <b>ellipse with foci \(2i\) and \(-2\)</b> and major axis of length 6 (valid since \(6 \gt |2i-(-2)|=2\sqrt2\)).</p><ul><li>Centre: midpoint of the foci, \(\tfrac{2i+(-2)}2=-1+i\).</li><li>Major axis along the line through the foci, \(y=x+2\) (slope 1); semi-major axis \(A=3\). Its ends are \(-1+i\pm\tfrac{3}{\sqrt2}(1+i)\approx1.12+3.12i\) and \(-3.12-1.12i\).</li><li>Half focal distance \(c=\sqrt2\), so semi-minor axis \(B=\sqrt{9-2}=\sqrt7\approx2.65\), along the line \(y=-x\) through the centre. Its ends are \(-1+i\pm\sqrt{\tfrac72}(1-i)\approx0.87-0.87i\) and \(-2.87+2.87i\).</li></ul><p>Sketch: an oval tilted at \(45^\circ\), centred at \(-1+i\), enclosing both foci (and the origin, since \(|0-2i|+|0+2|=4 \lt 6\)).</p><svg class="argand" viewBox="0 0 244 244" width="244" xmlns="http://www.w3.org/2000/svg" fill="none" role="img" aria-label="Ellipse with foci 2i and -2, major axis 6"><line x1="14" y1="158" x2="230" y2="158" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="158" y1="230" x2="158" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><text x="216" y="154" font-size="10" fill="currentColor">Re</text><text x="162" y="24" font-size="10" fill="currentColor">Im</text><line x1="14" y1="156" x2="14" y2="160" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="50" y1="156" x2="50" y2="160" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="86" y1="156" x2="86" y2="160" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="122" y1="156" x2="122" y2="160" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="194" y1="156" x2="194" y2="160" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="230" y1="156" x2="230" y2="160" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="156" y1="230" x2="160" y2="230" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="156" y1="194" x2="160" y2="194" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="156" y1="122" x2="160" y2="122" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="156" y1="86" x2="160" y2="86" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="156" y1="50" x2="160" y2="50" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="156" y1="14" x2="160" y2="14" stroke="currentColor" stroke-width="1" opacity="0.6"/><ellipse cx="122" cy="122" rx="108" ry="95.2" transform="rotate(-45 122 122)" stroke="currentColor" fill="none" stroke-width="1.6"/><circle cx="158" cy="86" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="163" y="84" font-size="10" fill="currentColor">2i</text><circle cx="86" cy="158" r="2.6" stroke="currentColor" fill="currentColor" stroke-width="1.2"/><text x="80" y="171" font-size="10" fill="currentColor">−2</text><circle cx="122" cy="122" r="3" stroke="currentColor" fill="none" stroke-width="1.2"/><line x1="50" y1="50" x2="194" y2="194" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"/><text x="179.6" y="212" font-size="10" fill="currentColor">Im z = −Re z</text></svg>`,
      answer: String.raw`Ellipse, foci \(2i\) and \(-2\), centre \(-1+i\), major axis 6 along \(y=x+2\), minor axis \(2\sqrt7\) along \(y=-x\)`
    },
    {
      id: "dec25-1e", kind: "exam", source: "Dec 2025 Q1(e)", paper: "dec25", qnum: 1, part: "e", marks: 2, section: "4.3", difficulty: 2,
      stem: String.raw`In this question we write \(i\) for \(\sqrt{-1}\).`,
      prompt: String.raw`Using your answer to part (d), or otherwise, determine the number of solutions \(z\in\mathbb{C}\) to the simultaneous equations \[ |z-2i|+|z+2|=6,\qquad \operatorname{Im}(z)=-\operatorname{Re}(z). \] A one-sentence justification is sufficient; you do not have to find the solutions explicitly.`,
      hints: [String.raw`\(\operatorname{Im}z=-\operatorname{Re}z\) is the line \(y=-x\).`, String.raw`Is the origin (which is on this line) inside the ellipse? A line through an interior point of an ellipse meets it exactly twice.`],
      solution: String.raw`<p>\(\operatorname{Im}(z)=-\operatorname{Re}(z)\) is the straight line \(y=-x\) through the origin. The origin is inside the ellipse because \(|0-2i|+|0+2|=2+2=4 \lt 6\). A straight line through a point inside an ellipse crosses the ellipse exactly twice, so there are <b>exactly 2 solutions</b>.</p><p>(In fact \(y=-x\) passes through the centre \(-1+i\) perpendicular to the focal line, so it is the minor axis: the solutions are \(z=-1+i\pm\sqrt{7/2}\,(1-i)\).)</p>`,
      answer: String.raw`2 solutions`
    },
    {
      id: "cpx-d1", kind: "drill", source: "Drill (exam style)", paper: null, qnum: null, part: null, marks: null, section: "6.1", difficulty: 2,
      stem: "",
      prompt: String.raw`Let \(w=-4-4\sqrt3 i\). (a) Write \(w\) in polar form. (b) Find all solutions of \(z^3=w\), giving them in modulus-argument form.`,
      hints: [String.raw`\(|w|=8\); third quadrant with reference angle \(\pi/3\).`, String.raw`Cube roots have modulus 2 and arguments \(\frac{4\pi/3+2\pi k}{3}\).`],
      solution: String.raw`<p>(a) \(|w|=\sqrt{16+48}=8\). Third quadrant; \(\varphi=\arctan\frac{4\sqrt3}{4}=\frac\pi3\), so \(\operatorname{Arg}w=\pi+\frac\pi3=\frac{4\pi}3\). Hence \(w=8e^{4\pi i/3}\).</p><p>(b) Modulus \(8^{1/3}=2\); arguments \(\frac{4\pi/3+2\pi k}{3}=\frac{4\pi}9+\frac{2k\pi}{3}=\frac{4\pi}9,\frac{10\pi}9,\frac{16\pi}9\). So \(z=2\left(\cos\theta+i\sin\theta\right)\) with \(\theta=\frac{4\pi}9,\frac{10\pi}9,\frac{16\pi}9\).</p>`,
      answer: String.raw`\(w=8e^{4\pi i/3}\); \(z=2(\cos\theta+i\sin\theta)\), \(\theta=\frac{4\pi}9,\frac{10\pi}9,\frac{16\pi}9\)`
    },
    {
      id: "cpx-d2", kind: "drill", source: "Drill (exam style)", paper: null, qnum: null, part: null, marks: null, section: "4.2", difficulty: 2,
      stem: "",
      prompt: String.raw`(a) Sketch the solutions of \(|z-3|=1\). (b) Hence find the minimum and maximum values of \(|z|\) for such \(z\), and the minimum value of \(|z-i|\).`,
      hints: [String.raw`Circle centre 3, radius 1.`, String.raw`For a point \(p\) outside the circle, the nearest/furthest distances are \(|p-3|\mp1\).`],
      solution: String.raw`<p>(a) Circle with centre \(3\) (the point \((3,0)\)) and radius 1, through \(2,\ 4,\ 3\pm i\).</p><p>(b) \(|z|\) is the distance from 0. The origin is outside the circle at distance 3 from the centre, so along the real axis the nearest point is \(2\) and the furthest is \(4\): \(\min|z|=2\), \(\max|z|=4\).</p><p>\(|z-i|\) is the distance to \(i\). The centre is at distance \(|3-i|=\sqrt{10}\) from \(i\), so \(\min|z-i|=\sqrt{10}-1\approx2.162\).</p>`,
      answer: String.raw`\(\min|z|=2\), \(\max|z|=4\), \(\min|z-i|=\sqrt{10}-1\)`
    }
  ]
});
