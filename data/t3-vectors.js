registerTopic({
  id: 3,
  slug: "vectors",
  title: "Vectors, Lines & Planes",
  short: "Vectors",
  notesFile: "MT1002VectorsLectureNotes-2.pdf",
  intro: String.raw`<p>This topic revises vectors in three dimensions (components, magnitude, unit vectors), then introduces the two ways of multiplying vectors &mdash; the scalar (dot) product and the vector (cross) product &mdash; and the triple products built from them. The second half uses vectors to do geometry: equations of lines and planes, intersections of lines and planes, angles between them, and minimum distances from points to planes.</p>
<p>Every past paper has one vectors question worth 8&ndash;9 marks. The questions are very predictable: quick computations (unit vector, dot product, cross product, angle), then a line/plane question (equation of a plane, intersection of a line and a plane, or a minimum distance). If you can do the tutorial sheet fluently you can do the exam question.</p>`,
  examFocus: [
    String.raw`Quick-fire computations worth 1&ndash;2 marks each: unit vector \( \hat{\mathbf{a}} \), scalar product \( \mathbf{a}\cdot\mathbf{b} \), vector product \( \mathbf{a}\times\mathbf{b} \) (Dec 24 Q6(a)), and the angle between two vectors via \( \cos\theta = \frac{\mathbf{a}\cdot\mathbf{b}}{|\mathbf{a}||\mathbf{b}|} \) (May 25 Q5(a)).`,
    String.raw`Minimum distance from a point to a plane, or between two parallel planes &mdash; the biggest-mark part of the topic (Dec 24 Q6(b)(ii) [5 marks], May 25 Q5(c) [4 marks]). Use the notes' method: line through the point along the normal, intersect with the plane, measure the length.`,
    String.raw`Equation of a plane: from a normal and a point, or from two direction vectors using the cross product to get the normal (May 25 Q5(b)). Recognising parallel planes from proportional normals (Dec 24 Q6(b)(i)).`,
    String.raw`Line through two points in vector and Cartesian form, its intersection with a plane, reading off a normal from a plane's equation, and distances between points (Dec 25 Q4, all parts).`
  ],
  sections: [
    {
      id: "3.1",
      title: "What is a vector?",
      html: String.raw`<p>A <strong>vector</strong> is a quantity with both <em>magnitude</em> (size or length) and <em>direction</em>. A quantity with size only is a <strong>scalar</strong>. In MT1002 vectors live in (at most) three dimensions.</p>
<div class="defn"><h4>Notation</h4>
<ul>
<li>Printed vectors are in bold: \( \mathbf{u}, \mathbf{v}, \mathbf{w} \). When handwriting, <strong>underline</strong> vectors (or put an arrow over them).</li>
<li>The magnitude (length) of \( \mathbf{v} \) is written \( |\mathbf{v}| \); it is a scalar. Note \( |\mathbf{v}| = |-\mathbf{v}| \).</li>
<li>The vector from a point \( P \) to a point \( Q \) is written \( \overrightarrow{PQ} \).</li>
</ul></div>
<p>A vector does not depend on where it is drawn: two vectors are <strong>equal</strong> if and only if they have the same magnitude and the same direction.</p>
<div class="pitfall"><h4>Common mistake (costs marks)</h4><p>Failing to distinguish vectors from scalars in written work. The notes warn explicitly that you will lose marks for this. Underline every vector, every time, and never write a vector equal to a number (e.g. never write \( \mathbf{a}\times\mathbf{a} = 0 \) with a scalar zero &mdash; it is the zero vector \( \mathbf{0} \)).</p></div>`
    },
    {
      id: "3.2",
      title: "Operations on vectors",
      html: String.raw`<h3>Addition and subtraction</h3>
<p>To form \( \mathbf{u}+\mathbf{v} \), place the tail of \( \mathbf{v} \) at the head of \( \mathbf{u} \); then \( \mathbf{u}+\mathbf{v} \) is the vector from the tail of \( \mathbf{u} \) to the head of \( \mathbf{v} \) (the triangle rule). Subtraction is addition of the negative: \( \mathbf{u}-\mathbf{v} = \mathbf{u} + (-\mathbf{v}) \).</p>
<div class="defn"><h4>Zero vector and negatives</h4>
<p>The <strong>zero vector</strong> \( \mathbf{0} \) is the unique vector with \( |\mathbf{0}| = 0 \); if \( |\mathbf{v}| = 0 \) then \( \mathbf{v} = \mathbf{0} \).</p>
<p>\( -\mathbf{v} \) has the same magnitude as \( \mathbf{v} \) but the opposite direction, and \( \mathbf{v} + (-\mathbf{v}) = \mathbf{0} \). In particular \( \overrightarrow{QP} = -\overrightarrow{PQ} \).</p></div>
<h3>Scalar multiplication</h3>
<p>For \( \lambda \in \mathbb{R} \), \( \lambda\mathbf{v} \) has length \( |\lambda\mathbf{v}| = |\lambda|\,|\mathbf{v}| \).</p>
<ul>
<li>\( \lambda  \gt  0 \): same direction as \( \mathbf{v} \) (longer if \( \lambda \gt 1 \), shorter if \( 0 \lt \lambda \lt 1 \)).</li>
<li>\( \lambda  \lt  0 \): opposite direction, length \( |\lambda||\mathbf{v}| \).</li>
<li>\( \lambda = 0 \): \( 0\mathbf{v} = \mathbf{0} \).</li>
</ul>
<div class="thm"><h4>Properties</h4><p>For all scalars \( \lambda,\mu \) and vectors \( \mathbf{u},\mathbf{v},\mathbf{w} \):</p>
<ul>
<li>\( \mathbf{u}+\mathbf{v} = \mathbf{v}+\mathbf{u} \) (commutativity); \( (\mathbf{u}+\mathbf{v})+\mathbf{w} = \mathbf{u}+(\mathbf{v}+\mathbf{w}) \) (associativity)</li>
<li>\( \mathbf{u}+\mathbf{0} = \mathbf{u} \) (additive identity); \( \mathbf{u}+(-\mathbf{u}) = \mathbf{0} \) (additive inverse)</li>
<li>\( \lambda(\mu\mathbf{v}) = (\lambda\mu)\mathbf{v} \); \( (\lambda+\mu)\mathbf{v} = \lambda\mathbf{v}+\mu\mathbf{v} \); \( \lambda(\mathbf{u}+\mathbf{v}) = \lambda\mathbf{u}+\lambda\mathbf{v} \); \( 1\mathbf{v} = \mathbf{v} \)</li>
</ul></div>`
    },
    {
      id: "3.3",
      title: "Vectors and their components",
      html: String.raw`<p>The unit vectors \( \mathbf{i},\mathbf{j},\mathbf{k} \) have length 1 and point along the \( x \)-, \( y \)- and \( z \)-axes respectively. Any vector in 3D space can be built from them.</p>
<div class="defn"><h4>Position vector</h4><p>The point \( (x,y,z) \) has <strong>position vector</strong> (vector from the origin \( O \) to the point)
\[ \mathbf{r} = x\mathbf{i} + y\mathbf{j} + z\mathbf{k}. \]
The numbers \( x,y,z \) are the <strong>components</strong> of \( \mathbf{r} \).</p></div>
<div class="thm"><h4>Key facts</h4>
<ol>
<li><strong>Magnitude:</strong> \( |\mathbf{r}| = \sqrt{x^2+y^2+z^2} \) (a scalar).</li>
<li><strong>Addition / scalar multiplication</strong> are componentwise: \( \mathbf{r}_1+\mathbf{r}_2 = (x_1+x_2)\mathbf{i} + (y_1+y_2)\mathbf{j} + (z_1+z_2)\mathbf{k} \), \( \lambda\mathbf{r} = \lambda x\mathbf{i}+\lambda y\mathbf{j}+\lambda z\mathbf{k} \). Two vectors are equal if and only if all their components are equal.</li>
<li><strong>Vector between two points:</strong> if \( P_1, P_2 \) have position vectors \( \mathbf{r}_1, \mathbf{r}_2 \) then
\[ \overrightarrow{P_1P_2} = \mathbf{r}_2 - \mathbf{r}_1 = (x_2-x_1)\mathbf{i} + (y_2-y_1)\mathbf{j} + (z_2-z_1)\mathbf{k}, \]
and the distance between the points is \( |\overrightarrow{P_1P_2}| = \sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2} \).</li>
<li><strong>Unit vector</strong> in the direction of \( \mathbf{u} \ne \mathbf{0} \): \( \hat{\mathbf{u}} = \dfrac{\mathbf{u}}{|\mathbf{u}|} \). It has length \( |\mathbf{u}|/|\mathbf{u}| = 1 \).</li>
</ol></div>
<div class="example"><h4>Example (notes Example 1.1)</h4><p>Let \( P_1 = (1,2,3) \), \( P_2 = (1,-1,0) \). Find \( \mathbf{r}_1, \mathbf{r}_2 \), their magnitudes, the distance from \( P_2 \) to \( P_1 \), and the unit vector in the direction of \( \overrightarrow{P_2P_1} \).</p>
<div class="working">
<p>\( \mathbf{r}_1 = \mathbf{i}+2\mathbf{j}+3\mathbf{k} \), \( \mathbf{r}_2 = \mathbf{i}-\mathbf{j} \). \( |\mathbf{r}_1| = \sqrt{1+4+9} = \sqrt{14} \), \( |\mathbf{r}_2| = \sqrt{1+1} = \sqrt2 \).</p>
<p>\( \overrightarrow{P_2P_1} = \mathbf{r}_1 - \mathbf{r}_2 = 0\mathbf{i} + 3\mathbf{j} + 3\mathbf{k} \), so the distance is \( \sqrt{0+9+9} = 3\sqrt2 \).</p>
<p>Unit vector: \( \dfrac{3\mathbf{j}+3\mathbf{k}}{3\sqrt2} = \dfrac{1}{\sqrt2}\mathbf{j} + \dfrac{1}{\sqrt2}\mathbf{k} \).</p>
</div></div>
<div class="pitfall"><h4>Common mistake</h4><p>\( |\mathbf{r}_1 - \mathbf{r}_2| \) is <em>not</em> \( |\mathbf{r}_1| - |\mathbf{r}_2| \). Subtract the vectors first, then take the magnitude.</p></div>`
    },
    {
      id: "3.4",
      title: "Scalar product (dot product)",
      html: String.raw`<div class="defn"><h4>Definition</h4><p>For vectors \( \mathbf{a}, \mathbf{b} \) with smallest angle \( \theta \in [0,\pi] \) between them,
\[ \mathbf{a}\cdot\mathbf{b} = |\mathbf{a}||\mathbf{b}|\cos\theta. \]
In components, with \( \mathbf{a} = a_1\mathbf{i}+a_2\mathbf{j}+a_3\mathbf{k} \), \( \mathbf{b} = b_1\mathbf{i}+b_2\mathbf{j}+b_3\mathbf{k} \),
\[ \mathbf{a}\cdot\mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3. \]
The scalar product of two vectors is a <strong>scalar</strong>.</p></div>
<div class="thm"><h4>Useful facts</h4>
<ol>
<li>\( \mathbf{a}\cdot\mathbf{a} = |\mathbf{a}|^2 \), so \( |\mathbf{a}| = \sqrt{\mathbf{a}\cdot\mathbf{a}} \).</li>
<li>\( \mathbf{a}\cdot\mathbf{b} = \mathbf{b}\cdot\mathbf{a} \).</li>
<li>Angle between vectors: \( \cos\theta = \dfrac{\mathbf{a}\cdot\mathbf{b}}{|\mathbf{a}||\mathbf{b}|} \).</li>
<li>If \( \mathbf{a} \perp \mathbf{b} \) then \( \mathbf{a}\cdot\mathbf{b} = |\mathbf{a}||\mathbf{b}|\cos(\pi/2) = 0 \). (For non-zero vectors, \( \mathbf{a}\cdot\mathbf{b} = 0 \) exactly when they are perpendicular.)</li>
<li>\( \mathbf{i}\cdot\mathbf{i} = \mathbf{j}\cdot\mathbf{j} = \mathbf{k}\cdot\mathbf{k} = 1 \) and \( \mathbf{i}\cdot\mathbf{j} = \mathbf{j}\cdot\mathbf{k} = \mathbf{i}\cdot\mathbf{k} = 0 \).</li>
</ol></div>
<div class="example"><h4>Example (notes Example 2.2)</h4><p>Find the angle between \( \mathbf{a} = \mathbf{i}-2\mathbf{j}+3\mathbf{k} \) and \( \mathbf{b} = 2\mathbf{i}+\mathbf{j}+\mathbf{k} \).</p>
<div class="working">
<p>\( \mathbf{a}\cdot\mathbf{b} = 2 - 2 + 3 = 3 \). \( |\mathbf{a}| = \sqrt{14} \), \( |\mathbf{b}| = \sqrt6 \).</p>
<p>\( \cos\theta = \dfrac{3}{\sqrt{14}\sqrt6} = \dfrac{3}{\sqrt{84}} \), so \( \theta = \cos^{-1}\!\left(\dfrac{3}{\sqrt{84}}\right) \approx 1.24 \) rad.</p>
</div></div>
<div class="method"><h4>Method: angle between two vectors</h4><ol>
<li>Compute \( \mathbf{a}\cdot\mathbf{b} \) componentwise.</li>
<li>Compute \( |\mathbf{a}| \) and \( |\mathbf{b}| \).</li>
<li>\( \theta = \cos^{-1}\big(\mathbf{a}\cdot\mathbf{b}/(|\mathbf{a}||\mathbf{b}|)\big) \). A negative dot product means an obtuse angle &mdash; that is fine; do not drop the sign.</li>
</ol></div>`
    },
    {
      id: "3.5",
      title: "Vector product (cross product)",
      html: String.raw`<div class="defn"><h4>Definition</h4><p>For \( \mathbf{a} = a_1\mathbf{i}+a_2\mathbf{j}+a_3\mathbf{k} \) and \( \mathbf{b} = b_1\mathbf{i}+b_2\mathbf{j}+b_3\mathbf{k} \),
\[ \mathbf{a}\times\mathbf{b} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix}
= \begin{vmatrix} a_2 & a_3 \\ b_2 & b_3\end{vmatrix}\mathbf{i} - \begin{vmatrix} a_1 & a_3 \\ b_1 & b_3\end{vmatrix}\mathbf{j} + \begin{vmatrix} a_1 & a_2 \\ b_1 & b_2\end{vmatrix}\mathbf{k} \]
\[ = (a_2b_3 - a_3b_2)\mathbf{i} - (a_1b_3 - a_3b_1)\mathbf{j} + (a_1b_2 - a_2b_1)\mathbf{k}. \]
The vector product is a <strong>vector</strong>, and it is perpendicular to both \( \mathbf{a} \) and \( \mathbf{b} \): \( \mathbf{a}\cdot(\mathbf{a}\times\mathbf{b}) = \mathbf{b}\cdot(\mathbf{a}\times\mathbf{b}) = 0 \).</p></div>
<div class="example"><h4>Example (notes Example 2.4)</h4><p>\( \mathbf{a} = \mathbf{i}-2\mathbf{j}+3\mathbf{k} \), \( \mathbf{b} = 2\mathbf{i}+\mathbf{j}+\mathbf{k} \). Find \( \mathbf{a}\times\mathbf{b} \).</p>
<div class="working">
\[ \mathbf{a}\times\mathbf{b} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ 1 & -2 & 3 \\ 2 & 1 & 1 \end{vmatrix} = (-2-3)\mathbf{i} - (1-6)\mathbf{j} + (1+4)\mathbf{k} = -5\mathbf{i}+5\mathbf{j}+5\mathbf{k}. \]
<p>Check: \( \mathbf{a}\cdot(-5,5,5) = -5-10+15 = 0 \) and \( \mathbf{b}\cdot(-5,5,5) = -10+5+5 = 0 \).</p>
</div></div>
<div class="thm"><h4>Properties</h4>
<ol>
<li><strong>Anti-commutative:</strong> \( \mathbf{b}\times\mathbf{a} = -(\mathbf{a}\times\mathbf{b}) \) (swapping two rows of a determinant changes its sign). It points the opposite way.</li>
<li><strong>Geometric form:</strong> \( \mathbf{a}\times\mathbf{b} = |\mathbf{a}||\mathbf{b}|\sin\theta\,\hat{\mathbf{n}} \), where \( \hat{\mathbf{n}} \) is the unit normal to \( \mathbf{a} \) and \( \mathbf{b} \) given by the right-hand rule. Hence \( |\mathbf{a}\times\mathbf{b}| = |\mathbf{a}||\mathbf{b}|\sin\theta \).</li>
<li><strong>Parallel vectors:</strong> if \( \mathbf{a} \parallel \mathbf{b} \) then \( \theta = 0 \) or \( \pi \), so \( \mathbf{a}\times\mathbf{b} = \mathbf{0} \). In particular \( \mathbf{a}\times\mathbf{a} = \mathbf{0} \).</li>
<li><strong>Unit vectors:</strong> \( \mathbf{i}\times\mathbf{i} = \mathbf{j}\times\mathbf{j} = \mathbf{k}\times\mathbf{k} = \mathbf{0} \);
\( \mathbf{i}\times\mathbf{j} = \mathbf{k} \), \( \mathbf{j}\times\mathbf{k} = \mathbf{i} \), \( \mathbf{k}\times\mathbf{i} = \mathbf{j} \); and \( \mathbf{j}\times\mathbf{i} = -\mathbf{k} \), \( \mathbf{k}\times\mathbf{j} = -\mathbf{i} \), \( \mathbf{i}\times\mathbf{k} = -\mathbf{j} \).</li>
</ol></div>
<p>Contrast: \( \mathbf{a}\cdot\mathbf{b} = 0 \) detects <em>perpendicular</em> vectors; \( \mathbf{a}\times\mathbf{b} = \mathbf{0} \) detects <em>parallel</em> vectors.</p>
<div class="thm"><h4>Areas</h4><p>The triangle with sides \( \mathbf{a} \) and \( \mathbf{b} \) has area \( \tfrac12|\mathbf{a}||\mathbf{b}|\sin\theta \) (half base times perpendicular height), i.e.
\[ \text{Area of triangle} = \tfrac12|\mathbf{a}\times\mathbf{b}|, \qquad \text{Area of parallelogram} = |\mathbf{a}\times\mathbf{b}|. \]</p></div>
<div class="pitfall"><h4>Common mistakes</h4><ul><li>Forgetting the minus sign on the \( \mathbf{j} \) component.</li><li>Mixing up the order: \( \mathbf{a}\times\mathbf{b} \) and \( \mathbf{b}\times\mathbf{a} \) differ by a sign.</li><li>Always check your answer by dotting it with \( \mathbf{a} \) and \( \mathbf{b} \): both must give 0.</li></ul></div>`
    },
    {
      id: "3.6",
      title: "Triple products",
      html: String.raw`<p>To combine three vectors, the cross product must come first (you cannot dot or cross a scalar with a vector). This gives two triple products.</p>
<h3>Triple scalar product</h3>
<div class="defn"><h4>Definition</h4><p>\( (\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} \). It is a <strong>scalar</strong>.</p></div>
<div class="thm"><h4>Determinant form (Tutorial Q5)</h4>
\[ (\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} = \begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix}. \]</div>
<div class="thm"><h4>Volume of a parallelepiped</h4><p>The parallelepiped with edges \( \mathbf{a}, \mathbf{b}, \mathbf{c} \) has base area \( |\mathbf{a}\times\mathbf{b}| \) and perpendicular height \( \big||\mathbf{c}|\cos\varphi\big| \), where \( \varphi \) is the angle between \( \mathbf{c} \) and the normal \( \mathbf{a}\times\mathbf{b} \). Hence
\[ V = |(\mathbf{a}\times\mathbf{b})\cdot\mathbf{c}|. \]
Without the modulus, \( (\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} \) is the <em>signed</em> volume.</p></div>
<div class="thm"><h4>Coplanarity test</h4><p>\( \mathbf{a}, \mathbf{b}, \mathbf{c} \) are coplanar (lie in the same plane) if and only if \( (\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} = 0 \) (the parallelepiped is flat, so has zero volume).</p></div>
<div class="example"><h4>Example (notes Example 2.6)</h4><p>Show that \( \mathbf{a} = \mathbf{i}+4\mathbf{j}-7\mathbf{k} \), \( \mathbf{b} = 2\mathbf{i}-\mathbf{j}+4\mathbf{k} \), \( \mathbf{c} = -9\mathbf{j}+18\mathbf{k} \) are coplanar.</p>
<div class="working"><p>\( \mathbf{a}\times\mathbf{b} = (16-7)\mathbf{i} - (4+14)\mathbf{j} + (-1-8)\mathbf{k} = 9\mathbf{i}-18\mathbf{j}-9\mathbf{k} \).</p>
<p>\( (\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} = 0 + 162 - 162 = 0 \), so the vectors are coplanar.</p></div></div>
<h3>Triple vector product</h3>
<div class="defn"><h4>Definition</h4><p>\( \mathbf{a}\times(\mathbf{b}\times\mathbf{c}) \). It is a <strong>vector</strong>. The brackets matter: in general \( \mathbf{a}\times(\mathbf{b}\times\mathbf{c}) \ne (\mathbf{a}\times\mathbf{b})\times\mathbf{c} \).</p></div>
<div class="thm"><h4>Vector identity</h4>
\[ \mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = (\mathbf{a}\cdot\mathbf{c})\,\mathbf{b} - (\mathbf{a}\cdot\mathbf{b})\,\mathbf{c}. \]
<p>(Proved by writing everything in components.) For brackets on the left, use anti-commutativity first:
\( (\mathbf{a}\times\mathbf{b})\times\mathbf{c} = -\mathbf{c}\times(\mathbf{a}\times\mathbf{b}) = (\mathbf{a}\cdot\mathbf{c})\,\mathbf{b} - (\mathbf{b}\cdot\mathbf{c})\,\mathbf{a} \).</p></div>
<div class="example"><h4>Example (notes Example 2.8)</h4><p>\( \mathbf{a} = \mathbf{i}+\mathbf{j}+2\mathbf{k} \), \( \mathbf{b} = 2\mathbf{i}-\mathbf{j}+\mathbf{k} \), \( \mathbf{c} = \mathbf{i}-\mathbf{j}+3\mathbf{k} \). Find \( \mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}) \), \( \mathbf{a}\times(\mathbf{b}\times\mathbf{c}) \), \( (\mathbf{a}\times\mathbf{b})\times\mathbf{c} \).</p>
<div class="working">
<p>\( \mathbf{b}\times\mathbf{c} = (-3+1)\mathbf{i} - (6-1)\mathbf{j} + (-2+1)\mathbf{k} = -2\mathbf{i}-5\mathbf{j}-\mathbf{k} \).</p>
<p>\( \mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}) = -2-5-2 = -9 \).</p>
<p>\( \mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\1&1&2\\-2&-5&-1\end{vmatrix} = 9\mathbf{i}-3\mathbf{j}-3\mathbf{k} \).</p>
<p>\( (\mathbf{a}\times\mathbf{b})\times\mathbf{c} = (\mathbf{a}\cdot\mathbf{c})\mathbf{b} - (\mathbf{b}\cdot\mathbf{c})\mathbf{a} = 6\mathbf{b} - 6\mathbf{a} = -6(\mathbf{a}-\mathbf{b}) = 6\mathbf{i}-12\mathbf{j}-6\mathbf{k} \), since \( \mathbf{a}\cdot\mathbf{c} = 1-1+6 = 6 \), \( \mathbf{b}\cdot\mathbf{c} = 2+1+3 = 6 \), \( \mathbf{a}-\mathbf{b} = -\mathbf{i}+2\mathbf{j}+\mathbf{k} \). This differs from \( \mathbf{a}\times(\mathbf{b}\times\mathbf{c}) \).</p>
</div></div>
<h3>Linear independence (non-examinable)</h3>
<div class="thm"><h4>Theorem 2.9</h4><p>If \( \mathbf{a}, \mathbf{b}, \mathbf{c} \) are non-zero, non-parallel and non-coplanar, and \( \lambda\mathbf{a}+\mu\mathbf{b}+\gamma\mathbf{c} = \mathbf{0} \), then \( \lambda = \mu = \gamma = 0 \).</p>
<p><em>Proof idea.</em> Dot the equation with \( \mathbf{n} = \mathbf{a}\times\mathbf{b} \), which is perpendicular to \( \mathbf{a} \) and \( \mathbf{b} \): this leaves \( \gamma(\mathbf{c}\cdot\mathbf{n}) = 0 \). Since \( \mathbf{c}\ne\mathbf{0} \), \( \mathbf{n}\ne\mathbf{0} \) (not parallel) and \( \mathbf{c} \) is not perpendicular to \( \mathbf{n} \) (not coplanar), \( \gamma = 0 \). Similarly with \( \mathbf{b}\times\mathbf{c} \) and \( \mathbf{a}\times\mathbf{c} \).</p>
<p>The same idea in 2D: if \( \mathbf{a}, \mathbf{b} \) are non-zero and non-parallel and \( \lambda\mathbf{a}+\mu\mathbf{b} = \mathbf{0} \), then \( \lambda = \mu = 0 \). This is what lets you "compare coefficients" in Section 3.7.</p></div>`
    },
    {
      id: "3.7",
      title: "Problems in two dimensions (revision)",
      html: String.raw`<p>Vectors are <em>directed displacements</em>: \( \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC} \). To find a vector between two points, walk there along vectors you already know.</p>
<div class="example"><h4>Example (notes Example 3.1)</h4><p>In triangle \( ABC \), \( D \) is the point of trisection of \( AC \) nearer \( A \). With \( \overrightarrow{AB} = \mathbf{a} \), \( \overrightarrow{BC} = \mathbf{b} \), find \( \overrightarrow{AD}, \overrightarrow{BD}, \overrightarrow{CD} \).</p>
<div class="working">
<p>\( \overrightarrow{AC} = \mathbf{a}+\mathbf{b} \), so \( \overrightarrow{AD} = \tfrac13(\mathbf{a}+\mathbf{b}) \).</p>
<p>\( \overrightarrow{BD} = \overrightarrow{BA} + \overrightarrow{AD} = -\mathbf{a} + \tfrac13(\mathbf{a}+\mathbf{b}) = -\tfrac23\mathbf{a} + \tfrac13\mathbf{b} \).</p>
<p>\( \overrightarrow{CD} = \tfrac23\overrightarrow{CA} = -\tfrac23(\mathbf{a}+\mathbf{b}) \).</p>
</div></div>
<div class="example"><h4>Example (notes Example 3.2)</h4><p>In triangle \( ABC \), \( M \) trisects \( AB \) nearer \( B \) and \( N \) trisects \( BC \) nearer \( B \). Lines \( AN \) and \( MC \) meet at \( P \). With \( \overrightarrow{AB} = \mathbf{a} \), \( \overrightarrow{BC} = \mathbf{b} \), find how \( P \) divides \( AN \) and \( MC \).</p>
<div class="working">
<p>Write \( \overrightarrow{AP} = \lambda\overrightarrow{AN} \) and \( \overrightarrow{PC} = \mu\overrightarrow{MC} \). Now \( \overrightarrow{AN} = \mathbf{a}+\tfrac13\mathbf{b} \) and \( \overrightarrow{MC} = \tfrac13\mathbf{a}+\mathbf{b} \).</p>
<p>\( \overrightarrow{AC} = \overrightarrow{AP}+\overrightarrow{PC} \) gives \( \mathbf{a}+\mathbf{b} = \lambda(\mathbf{a}+\tfrac13\mathbf{b}) + \mu(\tfrac13\mathbf{a}+\mathbf{b}) \), i.e.
\( (\lambda+\tfrac13\mu-1)\mathbf{a} + (\tfrac13\lambda+\mu-1)\mathbf{b} = \mathbf{0} \).</p>
<p>Since \( \mathbf{a}, \mathbf{b} \) are non-zero and not parallel (linear independence), both coefficients are zero: \( \lambda+\tfrac13\mu = 1 \), \( \tfrac13\lambda+\mu = 1 \). Solving, \( \lambda = \mu = \tfrac34 \).</p>
<p>So \( AP = \tfrac34 AN \) (\( P \) divides \( AN \) in ratio \( 3:1 \)) and \( PC = \tfrac34 MC \) (\( P \) divides \( MC \) in ratio \( 1:3 \) from \( M \)).</p>
</div></div>
<div class="method"><h4>Method: ratio problems</h4><ol>
<li>Choose two non-parallel base vectors (e.g. two sides of the triangle).</li>
<li>Introduce an unknown scalar for each line the point lies on.</li>
<li>Express one vector in two ways and collect the coefficients of each base vector.</li>
<li>Set each coefficient to zero (linear independence) and solve.</li>
</ol></div>`
    },
    {
      id: "3.8",
      title: "The vector equation of a line",
      html: String.raw`<p>Let \( A, B \) have position vectors \( \mathbf{a}, \mathbf{b} \), and let \( P \) (position vector \( \mathbf{r} \)) be any point on the line \( L \) through \( A \) and \( B \). Then \( \overrightarrow{AP} \) is parallel to \( \overrightarrow{AB} = \mathbf{b}-\mathbf{a} \), so \( \overrightarrow{AP} = t(\mathbf{b}-\mathbf{a}) \) for some \( t\in\mathbb{R} \), and \( \mathbf{r} = \overrightarrow{OA} + \overrightarrow{AP} \).</p>
<div class="thm"><h4>Line through two points</h4>
\[ \mathbf{r} = \mathbf{a} + t(\mathbf{b}-\mathbf{a}), \qquad t\in\mathbb{R}. \]
<p>\( t = 0 \) gives \( A \), \( t = 1 \) gives \( B \).</p></div>
<div class="thm"><h4>General vector equation of a line</h4><p>The line through the point with position vector \( \mathbf{a} \), parallel to the non-zero direction vector \( \mathbf{u} \), is
\[ \mathbf{r} = \mathbf{a} + t\mathbf{u}, \qquad t\in\mathbb{R}. \]</p></div>
<div class="example"><h4>Example (notes Example 3.5)</h4><p>Find the vector equation of the line through \( A = (1,-2,3) \) and \( B = (1,-1,2) \), and the points on it at distance \( 2\sqrt2 \) from \( A \).</p>
<div class="working">
<p>\( \mathbf{b}-\mathbf{a} = \mathbf{j}-\mathbf{k} \), so \( \mathbf{r} = \mathbf{i}-2\mathbf{j}+3\mathbf{k} + t(\mathbf{j}-\mathbf{k}) = \mathbf{i} + (t-2)\mathbf{j} + (3-t)\mathbf{k} \).</p>
<p>The distance from \( A \) is \( |t(\mathbf{b}-\mathbf{a})| = |t|\sqrt2 \). Setting \( |t|\sqrt2 = 2\sqrt2 \) gives \( t = \pm2 \): the points \( (1,0,1) \) and \( (1,-4,5) \).</p>
</div></div>
<div class="example"><h4>Example (notes Example 3.6)</h4><p>Line through \( A = (4,5,-6) \) parallel to the segment from \( C = (1,-1,3) \) to \( D = (2,-1,2) \).</p>
<div class="working"><p>\( \mathbf{u} = \mathbf{d}-\mathbf{c} = \mathbf{i}-\mathbf{k} \), so \( \mathbf{r} = 4\mathbf{i}+5\mathbf{j}-6\mathbf{k} + t(\mathbf{i}-\mathbf{k}) = (4+t)\mathbf{i} + 5\mathbf{j} + (-6-t)\mathbf{k} \).</p></div></div>`
    },
    {
      id: "3.9",
      title: "The Cartesian equation of a line",
      html: String.raw`<p>Write \( \mathbf{r} = x\mathbf{i}+y\mathbf{j}+z\mathbf{k} \), \( \mathbf{a} = x_0\mathbf{i}+y_0\mathbf{j}+z_0\mathbf{k} \), \( \mathbf{u} = u_1\mathbf{i}+u_2\mathbf{j}+u_3\mathbf{k} \) in \( \mathbf{r} = \mathbf{a}+t\mathbf{u} \) and equate components.</p>
<div class="thm"><h4>Cartesian equations of a line</h4>
\[ x = x_0 + tu_1, \qquad y = y_0 + tu_2, \qquad z = z_0 + tu_3, \qquad t\in\mathbb{R}. \]
<p>These are <em>a</em> Cartesian equation of the line: it is not unique, since any non-zero multiple \( \lambda\mathbf{u} \) of the direction and any point of the line as the base point describe the same line.</p></div>
<div class="aside"><h4>Not in the notes, but useful</h4><p>If all \( u_i \ne 0 \) you can eliminate \( t \) to get the symmetric form
\[ \frac{x-x_0}{u_1} = \frac{y-y_0}{u_2} = \frac{z-z_0}{u_3}\;(=t). \]
If some \( u_i = 0 \), that coordinate is simply constant (e.g. \( z = z_0 \)). Either form is accepted as "the Cartesian equations".</p></div>
<div class="example"><h4>Example (notes Example 3.7)</h4><p>Line through \( A = (1,2,3) \) and \( B = (-1,1,3) \); give the points with \( t = -1, 0, 1 \).</p>
<div class="working"><p>\( \mathbf{u} = \mathbf{b}-\mathbf{a} = -2\mathbf{i}-\mathbf{j} \), so \( \mathbf{r} = (1-2t)\mathbf{i} + (2-t)\mathbf{j} + 3\mathbf{k} \), i.e. \( x = 1-2t,\ y = 2-t,\ z = 3 \).</p>
<p>\( t = -1 \): \( (3,3,3) \); \( t = 0 \): \( (1,2,3) = A \); \( t = 1 \): \( (-1,1,3) = B \).</p></div></div>`
    },
    {
      id: "3.10",
      title: "Equation of a plane",
      html: String.raw`<p>A plane is determined either by a point on it and a <strong>normal vector</strong> \( \mathbf{n} \) (perpendicular to every vector lying in the plane), or by three points not on a common line.</p>
<h3>Point and normal</h3>
<p>If \( A \) (position vector \( \mathbf{a} \)) and \( X \) (position vector \( \mathbf{r} \)) are both in the plane, then \( \overrightarrow{AX} = \mathbf{r}-\mathbf{a} \) lies in the plane, so it is perpendicular to \( \mathbf{n} \).</p>
<div class="thm"><h4>Vector equation of a plane</h4>\[ (\mathbf{r}-\mathbf{a})\cdot\mathbf{n} = 0. \]</div>
<div class="thm"><h4>Cartesian equation of a plane</h4><p>With \( \mathbf{n} = n_1\mathbf{i}+n_2\mathbf{j}+n_3\mathbf{k} \) and \( \mathbf{a} = x_0\mathbf{i}+y_0\mathbf{j}+z_0\mathbf{k} \):
\[ n_1x + n_2y + n_3z = d, \qquad d = n_1x_0+n_2y_0+n_3z_0 = \mathbf{n}\cdot\mathbf{a}. \]
Conversely, the plane \( ax+by+cz = d \) has normal \( \mathbf{n} = a\mathbf{i}+b\mathbf{j}+c\mathbf{k} \) &mdash; read it off from the coefficients.</p></div>
<div class="example"><h4>Example (notes Example 3.10)</h4><p>Plane through \( (5,-2,4) \) with normal \( \mathbf{n} = \mathbf{i}+2\mathbf{j}+3\mathbf{k} \).</p>
<div class="working"><p>\( (x-5) + 2(y+2) + 3(z-4) = 0 \Rightarrow x + 2y + 3z = 13 \). (Check: \( 5 - 4 + 12 = 13 \).)</p></div></div>
<div class="defn"><h4>Special planes</h4><p>The \( xy \)-plane is \( z = 0 \); the \( xz \)-plane is \( y = 0 \); the \( yz \)-plane is \( x = 0 \).</p></div>
<h3>Three points</h3>
<p>For non-collinear points \( A, B, C \), the vectors \( \overrightarrow{AB} \) and \( \overrightarrow{AC} \) lie in the plane, so their cross product is a normal:
\[ \mathbf{n} = \overrightarrow{AB}\times\overrightarrow{AC}. \]
Then use the point–normal form with \( A \).</p>
<div class="example"><h4>Example (notes Example 3.11)</h4><p>Plane through \( O \), \( A = (1,1,1) \) and \( B = (1,-1,2) \).</p>
<div class="working"><p>\( \mathbf{n} = \overrightarrow{OA}\times\overrightarrow{OB} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\1&1&1\\1&-1&2\end{vmatrix} = 3\mathbf{i}-\mathbf{j}-2\mathbf{k} \). With the point \( O \): \( 3x - y - 2z = 0 \).</p></div></div>
<div class="method"><h4>Method: plane parallel to two given vectors</h4><p>If a plane is parallel to (contains the directions of) \( \mathbf{a} \) and \( \mathbf{b} \), its normal is \( \mathbf{a}\times\mathbf{b} \). Then substitute a known point to find \( d \). (This is exactly May 25 Q5(b).)</p></div>
<div class="pitfall"><h4>Common mistake</h4><p>Always check your final plane equation by substituting every given point &mdash; each must satisfy it.</p></div>`
    },
    {
      id: "3.11",
      title: "Intersections of objects",
      html: String.raw`<h3>Two lines</h3>
<p>In 3D, two non-parallel lines need not meet (they can be <em>skew</em>). E.g. the \( x \)-axis \( (t,0,0) \) and the line \( (0,s,1) \) never meet: matching \( x \) and \( y \) forces \( s = t = 0 \), but then \( z \) would have to be both 0 and 1.</p>
<div class="method"><h4>Method: do two lines meet?</h4><ol>
<li>Use <strong>different parameters</strong> (\( t \) and \( s \)) for the two lines.</li>
<li>Equate the \( x \), \( y \), \( z \) coordinates: three equations in two unknowns.</li>
<li>Solve two of them for \( t, s \).</li>
<li>Substitute into the third. If it holds, the lines meet; substitute \( t \) into the first line to get the point. If it fails (e.g. \( 1 = -1 \)), they do not intersect.</li>
</ol></div>
<div class="example"><h4>Example (notes Example 3.12)</h4><p>\( L_1: x = 1+2t,\ y = -t,\ z = -3+t \) and \( L_2: x = 4+s,\ y = -3+s,\ z = -3+2s \).</p>
<div class="working"><p>\( 1+2t = 4+s \) and \( -t = -3+s \). Doubling the second and adding: \( 1 = -2+3s \), so \( s = 1 \), \( t = 2 \). Third equation: \( -3+2 = -1 \) and \( -3+2 = -1 \): consistent. Point: \( (5,-2,-1) \).</p></div></div>
<h3>Two planes</h3>
<div class="thm"><h4>Parallel planes</h4><p>Planes \( a_1x+b_1y+c_1z = d_1 \) and \( a_2x+b_2y+c_2z = d_2 \) are <strong>parallel</strong> if and only if their normals are parallel: \( \mathbf{n}_1 = \lambda\mathbf{n}_2 \) for some \( \lambda \ne 0 \) (equivalently \( \mathbf{n}_1\times\mathbf{n}_2 = \mathbf{0} \)). Parallel planes are identical if \( d_1 = \lambda d_2 \) as well, and otherwise never meet.</p>
<p>Non-parallel planes always meet in a line (you will not be asked for its equation). The <strong>angle between two planes</strong> is the angle between their normals:
\[ \cos\theta = \frac{\mathbf{n}_1\cdot\mathbf{n}_2}{|\mathbf{n}_1||\mathbf{n}_2|}. \]</p></div>
<div class="example"><h4>Example (notes Example 3.13)</h4><p>\( P_1: 4x+2y+3z = 9 \), \( P_2: 3x-3y-2z = -17 \).</p>
<div class="working"><p>\( \mathbf{n}_1 = (4,2,3) \), \( \mathbf{n}_2 = (3,-3,-2) \); \( \mathbf{n}_1\times\mathbf{n}_2 = 5\mathbf{i}+17\mathbf{j}-18\mathbf{k} \ne \mathbf{0} \), so not parallel. \( \mathbf{n}_1\cdot\mathbf{n}_2 = 12 - 6 - 6 = 0 \), so the planes are perpendicular (angle \( \pi/2 \)).</p></div></div>
<h3>A line and a plane</h3>
<div class="method"><h4>Method: line meets plane</h4><ol>
<li>Write the line in Cartesian (parametric) form \( x = x_0+tu_1 \), etc.</li>
<li>Substitute into the plane \( ax+by+cz = d \): one linear equation in \( t \).</li>
<li>If \( t \) survives, solve for it and substitute back: a unique point of intersection.</li>
<li>If \( t \) cancels, the line is parallel to the plane: either the equation is true (the line lies in the plane) or false (no intersection).</li>
</ol></div>
<div class="example"><h4>Example (notes Example 3.14)</h4><p>Line through \( (4,5,-6) \) parallel to \( \mathbf{i}-\mathbf{k} \); where does it meet the \( xy \)-plane?</p>
<div class="working"><p>\( x = 4+t,\ y = 5,\ z = -6-t \). The \( xy \)-plane is \( z = 0 \): \( t = -6 \), giving \( (-2,5,0) \).</p></div></div>
<div class="example"><h4>Example (notes Example 3.15)</h4><p>Where does the line through \( A = (0,1,0) \) normal to \( x+6y-z = 44 \) meet the plane?</p>
<div class="working"><p>Direction \( = \mathbf{n} = \mathbf{i}+6\mathbf{j}-\mathbf{k} \): \( x = t,\ y = 1+6t,\ z = -t \). Substituting: \( t + 6+36t + t = 44 \Rightarrow 38t = 38 \Rightarrow t = 1 \). Point \( (1,7,-1) \).</p></div></div>
<div class="example"><h4>Example (notes Example 3.16): line and sphere</h4><p>The sphere centred at \( O \) of radius \( R \) is \( x^2+y^2+z^2 = R^2 \). Find where the line through \( (0,1,1) \) with direction \( 2\mathbf{i}-2\mathbf{j}-\mathbf{k} \) meets \( x^2+y^2+z^2 = 2 \).</p>
<div class="working"><p>\( x = 2t,\ y = 1-2t,\ z = 1-t \). Then \( 4t^2 + (1-2t)^2 + (1-t)^2 = 2 \Rightarrow 9t^2 - 6t = 0 \Rightarrow t = 0 \) or \( t = \tfrac23 \). Points \( (0,1,1) \) and \( (\tfrac43,-\tfrac13,\tfrac13) \).</p></div></div>`
    },
    {
      id: "3.12",
      title: "Applications: minimum distance and angle between a line and a plane",
      html: String.raw`<h3>Minimum distance from a point to a plane</h3>
<p>The shortest distance from a point \( X \) to a plane \( P \) is measured along the normal: it is \( |\overrightarrow{XY}| \), where \( Y \) is where the line through \( X \) in the direction of the normal \( \mathbf{n} \) meets the plane.</p>
<div class="method"><h4>Method (the notes' method &mdash; show this working in the exam)</h4><ol>
<li>Read off the normal \( \mathbf{n} \) from the plane's equation.</li>
<li>Write the line through \( X \) along \( \mathbf{n} \): \( \mathbf{r} = \mathbf{x} + t\mathbf{n} \), in Cartesian form.</li>
<li>Substitute into the plane to find \( t \), hence the foot \( Y \).</li>
<li>Distance \( = |\overrightarrow{XY}| = |t\mathbf{n}| = |t|\,|\mathbf{n}| \).</li>
</ol></div>
<div class="example"><h4>Example (notes Example 3.17)</h4><p>Minimum distance from \( X = (1,1,0) \) to \( x+3y-z = 13 \).</p>
<div class="working">
<p>\( \mathbf{n} = \mathbf{i}+3\mathbf{j}-\mathbf{k} \). Line: \( x = 1+t,\ y = 1+3t,\ z = -t \).</p>
<p>Substitute: \( (1+t) + 3(1+3t) + t = 13 \Rightarrow 11t + 4 = 13 \Rightarrow t = \tfrac{9}{11} \). So \( Y = (\tfrac{20}{11}, \tfrac{38}{11}, -\tfrac{9}{11}) \).</p>
<p>\( \overrightarrow{XY} = \tfrac{9}{11}(\mathbf{i}+3\mathbf{j}-\mathbf{k}) \), so the distance is \( \tfrac{9}{11}\sqrt{1+9+1} = \tfrac{9}{\sqrt{11}} \).</p>
</div></div>
<h3>Minimum distance between two parallel planes</h3>
<p>Pick any convenient point on the first plane (set two coordinates to zero), then find its distance to the second plane as above. The answer does not depend on which point you pick.</p>
<div class="example"><h4>Example (notes Example 3.18)</h4><p>Distance between \( P_1: 10x+2y-2z = 5 \) and \( P_2: 5x+y-z = 1 \).</p>
<div class="working">
<p>Point on \( P_1 \): \( y = z = 0 \Rightarrow x = \tfrac12 \), so \( X = (\tfrac12,0,0) \). Normal of \( P_2 \): \( \mathbf{n} = 5\mathbf{i}+\mathbf{j}-\mathbf{k} \).</p>
<p>Line: \( x = \tfrac12+5t,\ y = t,\ z = -t \). Into \( P_2 \): \( \tfrac52 + 25t + t + t = 1 \Rightarrow 27t = -\tfrac32 \Rightarrow t = -\tfrac1{18} \).</p>
<p>Distance \( = |t||\mathbf{n}| = \tfrac{1}{18}\sqrt{27} = \tfrac{3\sqrt3}{18} = \tfrac{\sqrt3}{6} \).</p>
</div></div>
<div class="aside"><h4>Not in the notes, but a useful check</h4><p>The method above always produces the formula
\[ \text{distance from } (x_1,y_1,z_1) \text{ to } ax+by+cz = d \;=\; \frac{|ax_1+by_1+cz_1-d|}{\sqrt{a^2+b^2+c^2}}. \]
Use it to check your answer quickly. For parallel planes written with the <em>same</em> normal, \( ax+by+cz = d_1 \) and \( ax+by+cz = d_2 \), the distance is \( \dfrac{|d_1-d_2|}{\sqrt{a^2+b^2+c^2}} \). In the exam, show the normal-line working, as the notes do.</p></div>
<h3>Angle between a line and a plane</h3>
<p>If line \( L \) (direction \( \mathbf{u} \)) meets plane \( P \) (normal \( \mathbf{n} \)) at a single point, first find the angle \( \alpha \) between \( \mathbf{u} \) and \( \mathbf{n} \) using \( \cos\alpha = \dfrac{\mathbf{n}\cdot\mathbf{u}}{|\mathbf{n}||\mathbf{u}|} \). Since \( \mathbf{n} \) is at right angles to the plane, the angle \( \theta \) between the line and the plane is:</p>
<ul>
<li>if \( \mathbf{n}\cdot\mathbf{u}  \gt  0 \) (\( \alpha \) acute): \( \theta = \tfrac{\pi}{2} - \alpha \);</li>
<li>if \( \mathbf{n}\cdot\mathbf{u}  \lt  0 \) (\( \alpha \) obtuse): \( \theta = \alpha - \tfrac{\pi}{2} \).</li>
</ul>
<div class="example"><h4>Example (notes Example 3.19)</h4><p>Angle between the plane \( 5x-3y+4z = -5 \) and the line \( \mathbf{r} = \tfrac{49}{10}(1+t)\mathbf{i} + (2+t)\mathbf{j} + (t-1)\mathbf{k} \).</p>
<div class="working">
<p>\( \mathbf{n} = 5\mathbf{i}-3\mathbf{j}+4\mathbf{k} \); the direction is the coefficient of \( t \): \( \mathbf{u} = \tfrac{49}{10}\mathbf{i}+\mathbf{j}+\mathbf{k} \).</p>
<p>\( \mathbf{n}\cdot\mathbf{u} = \tfrac{49}{2} - 3 + 4 = \tfrac{51}{2} \); \( |\mathbf{n}| = \sqrt{50} = 5\sqrt2 \); \( |\mathbf{u}| = \sqrt{\tfrac{2401+100+100}{100}} = \tfrac{51}{10} \).</p>
<p>\( \cos\alpha = \dfrac{51/2}{(51/10)(5\sqrt2)} = \dfrac{1}{\sqrt2} \), so \( \alpha = \tfrac{\pi}{4} \) (acute), and \( \theta = \tfrac{\pi}{2}-\tfrac{\pi}{4} = \tfrac{\pi}{4} \).</p>
</div></div>`
    }
  ],
  formulas: [
    { name: "Magnitude", tex: String.raw`|x\mathbf{i}+y\mathbf{j}+z\mathbf{k}| = \sqrt{x^2+y^2+z^2}` },
    { name: "Unit vector", tex: String.raw`\hat{\mathbf{u}} = \frac{\mathbf{u}}{|\mathbf{u}|}` },
    { name: "Vector between points", tex: String.raw`\overrightarrow{P_1P_2} = \mathbf{r}_2 - \mathbf{r}_1` },
    { name: "Scalar product", tex: String.raw`\mathbf{a}\cdot\mathbf{b} = |\mathbf{a}||\mathbf{b}|\cos\theta = a_1b_1+a_2b_2+a_3b_3` },
    { name: "Angle between vectors", tex: String.raw`\cos\theta = \frac{\mathbf{a}\cdot\mathbf{b}}{|\mathbf{a}||\mathbf{b}|}` },
    { name: "Vector product", tex: String.raw`\mathbf{a}\times\mathbf{b} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix} = (a_2b_3-a_3b_2)\mathbf{i}-(a_1b_3-a_3b_1)\mathbf{j}+(a_1b_2-a_2b_1)\mathbf{k}` },
    { name: "Magnitude of cross product", tex: String.raw`|\mathbf{a}\times\mathbf{b}| = |\mathbf{a}||\mathbf{b}|\sin\theta` },
    { name: "Anti-commutativity", tex: String.raw`\mathbf{b}\times\mathbf{a} = -(\mathbf{a}\times\mathbf{b})` },
    { name: "Unit vector cross products", tex: String.raw`\mathbf{i}\times\mathbf{j}=\mathbf{k},\quad \mathbf{j}\times\mathbf{k}=\mathbf{i},\quad \mathbf{k}\times\mathbf{i}=\mathbf{j}` },
    { name: "Triangle / parallelogram area", tex: String.raw`A_{\triangle} = \tfrac12|\mathbf{a}\times\mathbf{b}|,\qquad A_{\text{par}} = |\mathbf{a}\times\mathbf{b}|` },
    { name: "Triple scalar product", tex: String.raw`(\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} = \begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}` },
    { name: "Parallelepiped volume", tex: String.raw`V = |(\mathbf{a}\times\mathbf{b})\cdot\mathbf{c}|` },
    { name: "Triple vector product", tex: String.raw`\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = (\mathbf{a}\cdot\mathbf{c})\mathbf{b} - (\mathbf{a}\cdot\mathbf{b})\mathbf{c}` },
    { name: "Line (vector form)", tex: String.raw`\mathbf{r} = \mathbf{a} + t\mathbf{u} \quad\text{or}\quad \mathbf{r} = \mathbf{a} + t(\mathbf{b}-\mathbf{a})` },
    { name: "Line (Cartesian form)", tex: String.raw`x = x_0+tu_1,\quad y = y_0+tu_2,\quad z = z_0+tu_3` },
    { name: "Plane (vector form)", tex: String.raw`(\mathbf{r}-\mathbf{a})\cdot\mathbf{n} = 0` },
    { name: "Plane (Cartesian form)", tex: String.raw`n_1x+n_2y+n_3z = d,\quad d = \mathbf{n}\cdot\mathbf{a}` },
    { name: "Normal from three points", tex: String.raw`\mathbf{n} = \overrightarrow{AB}\times\overrightarrow{AC}` },
    { name: "Angle between planes", tex: String.raw`\cos\theta = \frac{\mathbf{n}_1\cdot\mathbf{n}_2}{|\mathbf{n}_1||\mathbf{n}_2|}` },
    { name: "Angle between line and plane", tex: String.raw`\cos\alpha = \frac{\mathbf{n}\cdot\mathbf{u}}{|\mathbf{n}||\mathbf{u}|},\quad \theta = \left|\tfrac{\pi}{2}-\alpha\right|` },
    { name: "Point–plane distance (check)", tex: String.raw`D = \frac{|ax_1+by_1+cz_1-d|}{\sqrt{a^2+b^2+c^2}}` }
  ],
  flashcards: [
    { front: String.raw`Magnitude of \( x\mathbf{i}+y\mathbf{j}+z\mathbf{k} \)?`, back: String.raw`\( \sqrt{x^2+y^2+z^2} \)` },
    { front: String.raw`Unit vector in the direction of \( \mathbf{u} \)?`, back: String.raw`\( \hat{\mathbf{u}} = \mathbf{u}/|\mathbf{u}| \)` },
    { front: String.raw`Vector from \( P_1 \) to \( P_2 \) in terms of position vectors?`, back: String.raw`\( \mathbf{r}_2 - \mathbf{r}_1 \) ("end minus start")` },
    { front: String.raw`Two definitions of \( \mathbf{a}\cdot\mathbf{b} \)?`, back: String.raw`\( |\mathbf{a}||\mathbf{b}|\cos\theta \) and \( a_1b_1+a_2b_2+a_3b_3 \). It is a scalar.` },
    { front: String.raw`How do you find the angle between two vectors?`, back: String.raw`\( \cos\theta = \dfrac{\mathbf{a}\cdot\mathbf{b}}{|\mathbf{a}||\mathbf{b}|} \)` },
    { front: String.raw`Test for perpendicular (non-zero) vectors?`, back: String.raw`\( \mathbf{a}\cdot\mathbf{b} = 0 \)` },
    { front: String.raw`Test for parallel vectors?`, back: String.raw`\( \mathbf{a}\times\mathbf{b} = \mathbf{0} \), equivalently \( \mathbf{a} = \lambda\mathbf{b} \)` },
    { front: String.raw`Determinant formula for \( \mathbf{a}\times\mathbf{b} \)?`, back: String.raw`\( \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix} = (a_2b_3-a_3b_2)\mathbf{i}-(a_1b_3-a_3b_1)\mathbf{j}+(a_1b_2-a_2b_1)\mathbf{k} \)` },
    { front: String.raw`What is special about the direction of \( \mathbf{a}\times\mathbf{b} \)?`, back: String.raw`It is perpendicular to both \( \mathbf{a} \) and \( \mathbf{b} \) (right-hand rule).` },
    { front: String.raw`\( \mathbf{b}\times\mathbf{a} = \;? \)`, back: String.raw`\( -(\mathbf{a}\times\mathbf{b}) \)` },
    { front: String.raw`\( |\mathbf{a}\times\mathbf{b}| = \;? \)`, back: String.raw`\( |\mathbf{a}||\mathbf{b}|\sin\theta \) = area of the parallelogram with sides \( \mathbf{a},\mathbf{b} \)` },
    { front: String.raw`Area of a triangle with sides \( \mathbf{a}, \mathbf{b} \)?`, back: String.raw`\( \tfrac12|\mathbf{a}\times\mathbf{b}| \)` },
    { front: String.raw`\( \mathbf{i}\times\mathbf{j},\ \mathbf{j}\times\mathbf{k},\ \mathbf{k}\times\mathbf{i} \)?`, back: String.raw`\( \mathbf{k},\ \mathbf{i},\ \mathbf{j} \) (reverse order gives minus signs)` },
    { front: String.raw`Volume of parallelepiped with edges \( \mathbf{a},\mathbf{b},\mathbf{c} \)?`, back: String.raw`\( |(\mathbf{a}\times\mathbf{b})\cdot\mathbf{c}| \) = modulus of the \(3\times 3\) determinant with rows \( \mathbf{a},\mathbf{b},\mathbf{c} \)` },
    { front: String.raw`Coplanarity test for \( \mathbf{a},\mathbf{b},\mathbf{c} \)?`, back: String.raw`\( (\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} = 0 \)` },
    { front: String.raw`Expand \( \mathbf{a}\times(\mathbf{b}\times\mathbf{c}) \)`, back: String.raw`\( (\mathbf{a}\cdot\mathbf{c})\mathbf{b} - (\mathbf{a}\cdot\mathbf{b})\mathbf{c} \)` },
    { front: String.raw`Vector equation of the line through \( A \) and \( B \)?`, back: String.raw`\( \mathbf{r} = \mathbf{a} + t(\mathbf{b}-\mathbf{a}),\ t\in\mathbb{R} \)` },
    { front: String.raw`Cartesian equations of the line \( \mathbf{r} = \mathbf{a}+t\mathbf{u} \)?`, back: String.raw`\( x = x_0+tu_1,\ y = y_0+tu_2,\ z = z_0+tu_3 \)` },
    { front: String.raw`Vector equation of a plane through \( \mathbf{a} \) with normal \( \mathbf{n} \)?`, back: String.raw`\( (\mathbf{r}-\mathbf{a})\cdot\mathbf{n} = 0 \), i.e. \( n_1x+n_2y+n_3z = \mathbf{n}\cdot\mathbf{a} \)` },
    { front: String.raw`A normal to the plane \( ax+by+cz = d \)?`, back: String.raw`\( a\mathbf{i}+b\mathbf{j}+c\mathbf{k} \)` },
    { front: String.raw`Normal to the plane through \( A, B, C \)?`, back: String.raw`\( \overrightarrow{AB}\times\overrightarrow{AC} \)` },
    { front: String.raw`When are two planes parallel?`, back: String.raw`When their normals are parallel: \( \mathbf{n}_1 = \lambda\mathbf{n}_2 \). Same plane if also \( d_1 = \lambda d_2 \).` },
    { front: String.raw`Angle between two planes?`, back: String.raw`The angle between their normals: \( \cos\theta = \dfrac{\mathbf{n}_1\cdot\mathbf{n}_2}{|\mathbf{n}_1||\mathbf{n}_2|} \)` },
    { front: String.raw`How do you test whether two lines in 3D meet?`, back: String.raw`Use different parameters \( t,s \); equate \( x,y \) and solve for \( t,s \); check the \( z \) equation. Consistent = meet; inconsistent = no intersection.` },
    { front: String.raw`How do you intersect a line with a plane?`, back: String.raw`Substitute the line's \( x(t),y(t),z(t) \) into the plane, solve for \( t \), substitute back.` },
    { front: String.raw`Notes' method for distance from point \( X \) to a plane?`, back: String.raw`Line through \( X \) along \( \mathbf{n} \); find \( t \) where it meets the plane; distance \( = |t||\mathbf{n}| \).` },
    { front: String.raw`Quick check formula: distance from \( (x_1,y_1,z_1) \) to \( ax+by+cz = d \)?`, back: String.raw`\( \dfrac{|ax_1+by_1+cz_1-d|}{\sqrt{a^2+b^2+c^2}} \)` },
    { front: String.raw`Angle \( \theta \) between a line (direction \( \mathbf{u} \)) and a plane (normal \( \mathbf{n} \))?`, back: String.raw`Find \( \alpha \) from \( \cos\alpha = \frac{\mathbf{n}\cdot\mathbf{u}}{|\mathbf{n}||\mathbf{u}|} \). If \( \alpha \) acute, \( \theta = \frac{\pi}{2}-\alpha \); if obtuse, \( \theta = \alpha-\frac{\pi}{2} \).` }
  ],
  questions: [
    // ---------------- Tutorial ----------------
    {
      id: "vec-t1a", kind: "tutorial", source: "Tutorial Q1(a)", paper: null, qnum: null, part: null, marks: null,
      section: "3.3", difficulty: 1,
      stem: "",
      prompt: String.raw`Write down the position vectors \( \mathbf{r}_1 \) and \( \mathbf{r}_2 \) of the points \( P = (3,4,0) \) and \( Q = (3,0,-4) \) in terms of the unit vectors \( \mathbf{i}, \mathbf{j}, \mathbf{k} \).`,
      hints: [String.raw`The point \( (x,y,z) \) has position vector \( x\mathbf{i}+y\mathbf{j}+z\mathbf{k} \).`],
      solution: String.raw`<p>\( \mathbf{r}_1 = \overrightarrow{OP} = 3\mathbf{i}+4\mathbf{j} \) and \( \mathbf{r}_2 = \overrightarrow{OQ} = 3\mathbf{i}-4\mathbf{k} \).</p>`,
      answer: String.raw`\( \mathbf{r}_1 = 3\mathbf{i}+4\mathbf{j},\ \mathbf{r}_2 = 3\mathbf{i}-4\mathbf{k} \)`
    },
    {
      id: "vec-t1b", kind: "tutorial", source: "Tutorial Q1(b)", paper: null, qnum: null, part: null, marks: null,
      section: "3.3", difficulty: 1,
      stem: String.raw`\( P = (3,4,0) \), \( Q = (3,0,-4) \) with position vectors \( \mathbf{r}_1 = 3\mathbf{i}+4\mathbf{j} \), \( \mathbf{r}_2 = 3\mathbf{i}-4\mathbf{k} \).`,
      prompt: String.raw`Work out \( \mathbf{r}_1+\mathbf{r}_2 \), \( \mathbf{r}_1-\mathbf{r}_2 \), \( |\mathbf{r}_1| \), \( |\mathbf{r}_2| \), and \( |\mathbf{r}_1-\mathbf{r}_2| \).`,
      hints: [String.raw`Add/subtract componentwise.`, String.raw`For \( |\mathbf{r}_1-\mathbf{r}_2| \), subtract first and then take the magnitude.`],
      solution: String.raw`<p>\( \mathbf{r}_1+\mathbf{r}_2 = 6\mathbf{i}+4\mathbf{j}-4\mathbf{k} \).</p>
<p>\( \mathbf{r}_1-\mathbf{r}_2 = 0\mathbf{i}+4\mathbf{j}+4\mathbf{k} = 4\mathbf{j}+4\mathbf{k} \).</p>
<p>\( |\mathbf{r}_1| = \sqrt{9+16} = 5 \), \( |\mathbf{r}_2| = \sqrt{9+16} = 5 \).</p>
<p>\( |\mathbf{r}_1-\mathbf{r}_2| = \sqrt{16+16} = \sqrt{32} = 4\sqrt2 \).</p>`,
      answer: String.raw`\( 6\mathbf{i}+4\mathbf{j}-4\mathbf{k};\ 4\mathbf{j}+4\mathbf{k};\ 5;\ 5;\ 4\sqrt2 \)`
    },
    {
      id: "vec-t1c", kind: "tutorial", source: "Tutorial Q1(c)", paper: null, qnum: null, part: null, marks: null,
      section: "3.3", difficulty: 1,
      stem: String.raw`\( \mathbf{r}_1 = 3\mathbf{i}+4\mathbf{j} \), \( \mathbf{r}_2 = 3\mathbf{i}-4\mathbf{k} \).`,
      prompt: String.raw`Find the unit vectors in the direction of \( \mathbf{r}_1 \), \( \mathbf{r}_2 \), and \( \mathbf{r}_1-\mathbf{r}_2 \).`,
      hints: [String.raw`\( \hat{\mathbf{u}} = \mathbf{u}/|\mathbf{u}| \); you found the magnitudes in part (b).`],
      solution: String.raw`<p>\( \hat{\mathbf{r}}_1 = \dfrac{3\mathbf{i}+4\mathbf{j}}{5} = \tfrac35\mathbf{i}+\tfrac45\mathbf{j} \).</p>
<p>\( \hat{\mathbf{r}}_2 = \dfrac{3\mathbf{i}-4\mathbf{k}}{5} = \tfrac35\mathbf{i}-\tfrac45\mathbf{k} \).</p>
<p>Unit vector along \( \mathbf{r}_1-\mathbf{r}_2 \): \( \dfrac{4\mathbf{j}+4\mathbf{k}}{4\sqrt2} = \tfrac{1}{\sqrt2}\mathbf{j}+\tfrac{1}{\sqrt2}\mathbf{k} \).</p>`,
      answer: String.raw`\( \tfrac15(3\mathbf{i}+4\mathbf{j}),\ \tfrac15(3\mathbf{i}-4\mathbf{k}),\ \tfrac1{\sqrt2}(\mathbf{j}+\mathbf{k}) \)`
    },
    {
      id: "vec-t2a", kind: "tutorial", source: "Tutorial Q2(a)", paper: null, qnum: null, part: null, marks: null,
      section: "3.4", difficulty: 1,
      stem: "",
      prompt: String.raw`Find \( \mathbf{a}\cdot\mathbf{b} \) when (i) \( \mathbf{a} = \mathbf{i}-3\mathbf{j}+7\mathbf{k} \) and \( \mathbf{b} = 8\mathbf{i}-2\mathbf{j}-2\mathbf{k} \); (ii) \( \mathbf{a} = -3\mathbf{i}-\mathbf{j}+2\mathbf{k} \) and \( \mathbf{b} = 4\mathbf{i}+2\mathbf{j}-5\mathbf{k} \).`,
      hints: [String.raw`\( \mathbf{a}\cdot\mathbf{b} = a_1b_1+a_2b_2+a_3b_3 \).`],
      solution: String.raw`<p>(i) \( (1)(8) + (-3)(-2) + (7)(-2) = 8 + 6 - 14 = 0 \). (So these vectors are perpendicular.)</p>
<p>(ii) \( (-3)(4) + (-1)(2) + (2)(-5) = -12 - 2 - 10 = -24 \).</p>`,
      answer: String.raw`(i) \( 0 \); (ii) \( -24 \)`
    },
    {
      id: "vec-t2b", kind: "tutorial", source: "Tutorial Q2(b)", paper: null, qnum: null, part: null, marks: null,
      section: "3.4", difficulty: 1,
      stem: String.raw`\( \mathbf{a} = -3\mathbf{i}-\mathbf{j}+2\mathbf{k} \), \( \mathbf{b} = 4\mathbf{i}+2\mathbf{j}-5\mathbf{k} \), \( \mathbf{a}\cdot\mathbf{b} = -24 \).`,
      prompt: String.raw`What is the angle between the two vectors in part (a)(ii)?`,
      hints: [String.raw`\( \cos\theta = \mathbf{a}\cdot\mathbf{b}/(|\mathbf{a}||\mathbf{b}|) \).`, String.raw`The dot product is negative, so the angle is obtuse.`],
      solution: String.raw`<p>\( |\mathbf{a}| = \sqrt{9+1+4} = \sqrt{14} \), \( |\mathbf{b}| = \sqrt{16+4+25} = \sqrt{45} = 3\sqrt5 \).</p>
<p>\( \cos\theta = \dfrac{-24}{\sqrt{14}\cdot3\sqrt5} = \dfrac{-8}{\sqrt{70}} \approx -0.956 \).</p>
<p>\( \theta = \cos^{-1}\!\left(-\dfrac{8}{\sqrt{70}}\right) \approx 2.844 \) rad \( \approx 163.0^\circ \).</p>`,
      answer: String.raw`\( \theta = \cos^{-1}(-8/\sqrt{70}) \approx 2.84 \) rad \( \approx 163^\circ \)`
    },
    {
      id: "vec-t2c", kind: "tutorial", source: "Tutorial Q2(c)", paper: null, qnum: null, part: null, marks: null,
      section: "3.4", difficulty: 1,
      stem: "",
      prompt: String.raw`Show that \( \mathbf{a} = 2\mathbf{i}+3\mathbf{k} \) and \( \mathbf{b} = 6\mathbf{i}+2\mathbf{j}-4\mathbf{k} \) are perpendicular.`,
      hints: [String.raw`Non-zero vectors are perpendicular exactly when their dot product is zero.`],
      solution: String.raw`<p>\( \mathbf{a}\cdot\mathbf{b} = (2)(6) + (0)(2) + (3)(-4) = 12 + 0 - 12 = 0 \). Both vectors are non-zero, so \( \cos\theta = 0 \), \( \theta = \pi/2 \): they are perpendicular.</p>`,
      answer: String.raw`\( \mathbf{a}\cdot\mathbf{b} = 0 \), so perpendicular.`
    },
    {
      id: "vec-t2d", kind: "tutorial", source: "Tutorial Q2(d)", paper: null, qnum: null, part: null, marks: null,
      section: "3.4", difficulty: 1,
      stem: "",
      prompt: String.raw`If \( \mathbf{a} = 3\mathbf{i}+4\mathbf{j}-\mathbf{k} \) is perpendicular to \( \mathbf{b} = 2\mathbf{i}-\mathbf{j}+\alpha\mathbf{k} \), what is the value of \( \alpha \)?`,
      hints: [String.raw`Set \( \mathbf{a}\cdot\mathbf{b} = 0 \) and solve.`],
      solution: String.raw`<p>\( \mathbf{a}\cdot\mathbf{b} = 6 - 4 - \alpha = 2 - \alpha \). Perpendicular means \( \mathbf{a}\cdot\mathbf{b} = 0 \), so \( \alpha = 2 \).</p>`,
      answer: String.raw`\( \alpha = 2 \)`
    },
    {
      id: "vec-t3a", kind: "tutorial", source: "Tutorial Q3(a)", paper: null, qnum: null, part: null, marks: null,
      section: "3.5", difficulty: 1,
      stem: "",
      prompt: String.raw`Find \( \mathbf{a}\times\mathbf{b} \) where \( \mathbf{a} = \mathbf{i}+2\mathbf{j}-3\mathbf{k} \) and \( \mathbf{b} = -4\mathbf{i}+\mathbf{j}+2\mathbf{k} \).`,
      hints: [String.raw`Expand \( \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix} \) along the top row; remember the minus on \( \mathbf{j} \).`],
      solution: String.raw`\[ \mathbf{a}\times\mathbf{b} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\1&2&-3\\-4&1&2\end{vmatrix} = (4+3)\mathbf{i} - (2-12)\mathbf{j} + (1+8)\mathbf{k} = 7\mathbf{i}+10\mathbf{j}+9\mathbf{k}. \]
<p>Check: \( \mathbf{a}\cdot(7,10,9) = 7+20-27 = 0 \), \( \mathbf{b}\cdot(7,10,9) = -28+10+18 = 0 \).</p>`,
      answer: String.raw`\( 7\mathbf{i}+10\mathbf{j}+9\mathbf{k} \)`
    },
    {
      id: "vec-t3b", kind: "tutorial", source: "Tutorial Q3(b)", paper: null, qnum: null, part: null, marks: null,
      section: "3.5", difficulty: 1,
      stem: "",
      prompt: String.raw`Find \( \mathbf{a}\times\mathbf{b} \) where \( \mathbf{a} = 3\mathbf{i}+2\mathbf{j}-\mathbf{k} \) and \( \mathbf{b} = -\mathbf{i}-3\mathbf{j}+\mathbf{k} \).`,
      hints: [String.raw`Determinant with rows \( \mathbf{i},\mathbf{j},\mathbf{k} \); \( (3,2,-1) \); \( (-1,-3,1) \).`],
      solution: String.raw`\[ \mathbf{a}\times\mathbf{b} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\3&2&-1\\-1&-3&1\end{vmatrix} = (2-3)\mathbf{i} - (3-1)\mathbf{j} + (-9+2)\mathbf{k} = -\mathbf{i}-2\mathbf{j}-7\mathbf{k}. \]
<p>Check: \( \mathbf{a}\cdot(-1,-2,-7) = -3-4+7 = 0 \), \( \mathbf{b}\cdot(-1,-2,-7) = 1+6-7 = 0 \).</p>`,
      answer: String.raw`\( -\mathbf{i}-2\mathbf{j}-7\mathbf{k} \)`
    },
    {
      id: "vec-t3c", kind: "tutorial", source: "Tutorial Q3(c)", paper: null, qnum: null, part: null, marks: null,
      section: "3.5", difficulty: 1,
      stem: "",
      prompt: String.raw`Find \( \mathbf{a}\times\mathbf{b} \) where \( \mathbf{a} = \mathbf{j}-2\mathbf{k} \) and \( \mathbf{b} = 3\mathbf{i}-4\mathbf{k} \).`,
      hints: [String.raw`Write the missing components as zeros: \( \mathbf{a} = (0,1,-2) \), \( \mathbf{b} = (3,0,-4) \).`],
      solution: String.raw`\[ \mathbf{a}\times\mathbf{b} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\0&1&-2\\3&0&-4\end{vmatrix} = (-4-0)\mathbf{i} - (0+6)\mathbf{j} + (0-3)\mathbf{k} = -4\mathbf{i}-6\mathbf{j}-3\mathbf{k}. \]
<p>Check: \( \mathbf{a}\cdot(-4,-6,-3) = -6+6 = 0 \), \( \mathbf{b}\cdot(-4,-6,-3) = -12+12 = 0 \).</p>`,
      answer: String.raw`\( -4\mathbf{i}-6\mathbf{j}-3\mathbf{k} \)`
    },
    {
      id: "vec-t4", kind: "tutorial", source: "Tutorial Q4", paper: null, qnum: null, part: null, marks: null,
      section: "3.5", difficulty: 2,
      stem: "",
      prompt: String.raw`Find all vectors perpendicular to \( \mathbf{a} = \mathbf{i}+3\mathbf{j}-\mathbf{k} \) and \( \mathbf{b} = 2\mathbf{i}+\mathbf{k} \).`,
      hints: [String.raw`\( \mathbf{a}\times\mathbf{b} \) is perpendicular to both.`, String.raw`Any non-zero scalar multiple is also perpendicular to both &mdash; and these are all of them.`],
      solution: String.raw`\[ \mathbf{a}\times\mathbf{b} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\1&3&-1\\2&0&1\end{vmatrix} = (3-0)\mathbf{i} - (1+2)\mathbf{j} + (0-6)\mathbf{k} = 3\mathbf{i}-3\mathbf{j}-6\mathbf{k} = 3(\mathbf{i}-\mathbf{j}-2\mathbf{k}). \]
<p>Since \( \mathbf{a} \) and \( \mathbf{b} \) are not parallel, the vectors perpendicular to both are exactly those parallel to \( \mathbf{a}\times\mathbf{b} \). So all such vectors are
\[ \lambda(\mathbf{i}-\mathbf{j}-2\mathbf{k}), \quad \lambda\in\mathbb{R} \]
(with \( \lambda \ne 0 \) if the zero vector is excluded). Check: \( \mathbf{a}\cdot(1,-1,-2) = 1-3+2 = 0 \), \( \mathbf{b}\cdot(1,-1,-2) = 2-2 = 0 \).</p>`,
      answer: String.raw`\( \lambda(\mathbf{i}-\mathbf{j}-2\mathbf{k}),\ \lambda\in\mathbb{R} \)`
    },
    {
      id: "vec-t5a", kind: "tutorial", source: "Tutorial Q5(a)", paper: null, qnum: null, part: null, marks: null,
      section: "3.5", difficulty: 1,
      stem: "",
      prompt: String.raw`Let \( \mathbf{a} = a_1\mathbf{i}+a_2\mathbf{j}+a_3\mathbf{k} \) and \( \mathbf{b} = b_1\mathbf{i}+b_2\mathbf{j}+b_3\mathbf{k} \). From the formal definition of the vector product as the determinant of a matrix, write \( \mathbf{a}\times\mathbf{b} \) in terms of the unit vectors \( \mathbf{i},\mathbf{j},\mathbf{k} \).`,
      hints: [String.raw`Expand along the first row using \(2\times 2\) cofactors with signs \( +,-,+ \).`],
      solution: String.raw`\[ \mathbf{a}\times\mathbf{b} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix} = \begin{vmatrix}a_2&a_3\\b_2&b_3\end{vmatrix}\mathbf{i} - \begin{vmatrix}a_1&a_3\\b_1&b_3\end{vmatrix}\mathbf{j} + \begin{vmatrix}a_1&a_2\\b_1&b_2\end{vmatrix}\mathbf{k} \]
\[ = (a_2b_3-a_3b_2)\mathbf{i} - (a_1b_3-a_3b_1)\mathbf{j} + (a_1b_2-a_2b_1)\mathbf{k}. \]`,
      answer: String.raw`\( (a_2b_3-a_3b_2)\mathbf{i} - (a_1b_3-a_3b_1)\mathbf{j} + (a_1b_2-a_2b_1)\mathbf{k} \)`
    },
    {
      id: "vec-t5b", kind: "tutorial", source: "Tutorial Q5(b)", paper: null, qnum: null, part: null, marks: null,
      section: "3.6", difficulty: 2,
      stem: String.raw`\( \mathbf{a} = a_1\mathbf{i}+a_2\mathbf{j}+a_3\mathbf{k} \), \( \mathbf{b} = b_1\mathbf{i}+b_2\mathbf{j}+b_3\mathbf{k} \).`,
      prompt: String.raw`Let \( \mathbf{c} = c_1\mathbf{i}+c_2\mathbf{j}+c_3\mathbf{k} \). Using part (a) or otherwise, show that the triple scalar product \( (\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} \) can be written as
\[ (\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} = \begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}. \]
[Note: every row swap in a determinant changes its sign.]`,
      hints: [String.raw`Dot the answer to (a) with \( \mathbf{c} \): it looks like the expansion of a determinant whose top row is \( c_1, c_2, c_3 \).`, String.raw`Move the \( \mathbf{c} \) row to the bottom with two row swaps.`],
      solution: String.raw`<p>From (a),
\[ (\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} = c_1(a_2b_3-a_3b_2) - c_2(a_1b_3-a_3b_1) + c_3(a_1b_2-a_2b_1). \]
This is exactly the first-row expansion of
\[ \begin{vmatrix}c_1&c_2&c_3\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}. \]
Swap rows 1 and 2 (sign changes), then swap rows 2 and 3 (sign changes back):
\[ \begin{vmatrix}c_1&c_2&c_3\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix} = -\begin{vmatrix}a_1&a_2&a_3\\c_1&c_2&c_3\\b_1&b_2&b_3\end{vmatrix} = \begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}. \]
Hence \( (\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} = \begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix} \). \( \blacksquare \)</p>`,
      answer: String.raw`Shown (two row swaps leave the determinant unchanged).`
    },
    {
      id: "vec-t6", kind: "tutorial", source: "Tutorial Q6", paper: null, qnum: null, part: null, marks: null,
      section: "3.6", difficulty: 1,
      stem: "",
      prompt: String.raw`You are given that \( \mathbf{a} = \mathbf{i}-2\mathbf{j}+3\mathbf{k} \), \( \mathbf{b} = 2\mathbf{i}+\mathbf{j}-\mathbf{k} \), \( \mathbf{c} = 3\mathbf{i}+2\mathbf{j}-\mathbf{k} \). Find the triple scalar product \( (\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} \).`,
      hints: [String.raw`Either compute \( \mathbf{a}\times\mathbf{b} \) and dot with \( \mathbf{c} \), or evaluate the \(3\times 3\) determinant with rows \( \mathbf{a},\mathbf{b},\mathbf{c} \).`],
      solution: String.raw`<p>\( \mathbf{a}\times\mathbf{b} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\1&-2&3\\2&1&-1\end{vmatrix} = (2-3)\mathbf{i} - (-1-6)\mathbf{j} + (1+4)\mathbf{k} = -\mathbf{i}+7\mathbf{j}+5\mathbf{k} \).</p>
<p>\( (\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} = (-1)(3) + (7)(2) + (5)(-1) = -3 + 14 - 5 = 6 \).</p>`,
      answer: String.raw`\( 6 \)`
    },
    {
      id: "vec-t7a", kind: "tutorial", source: "Tutorial Q7(a)", paper: null, qnum: null, part: null, marks: null,
      section: "3.6", difficulty: 1,
      stem: String.raw`Consider the parallelepiped \( P \) with sides \( \mathbf{a} = 3\mathbf{i}+2\mathbf{j}+\mathbf{k} \), \( \mathbf{b} = \mathbf{i}+\mathbf{j}+2\mathbf{k} \), \( \mathbf{c} = \mathbf{i}+3\mathbf{j}+2\mathbf{k} \).`,
      prompt: String.raw`Find the volume of \( P \).`,
      hints: [String.raw`\( V = |(\mathbf{a}\times\mathbf{b})\cdot\mathbf{c}| \).`],
      solution: String.raw`<p>\( \mathbf{a}\times\mathbf{b} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\3&2&1\\1&1&2\end{vmatrix} = (4-1)\mathbf{i} - (6-1)\mathbf{j} + (3-2)\mathbf{k} = 3\mathbf{i}-5\mathbf{j}+\mathbf{k} \).</p>
<p>\( (\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} = 3 - 15 + 2 = -10 \). The volume is the modulus: \( V = |-10| = 10 \).</p>`,
      answer: String.raw`\( V = 10 \)`
    },
    {
      id: "vec-t7b", kind: "tutorial", source: "Tutorial Q7(b)", paper: null, qnum: null, part: null, marks: null,
      section: "3.5", difficulty: 1,
      stem: String.raw`\( \mathbf{a} = 3\mathbf{i}+2\mathbf{j}+\mathbf{k} \), \( \mathbf{b} = \mathbf{i}+\mathbf{j}+2\mathbf{k} \), \( \mathbf{c} = \mathbf{i}+3\mathbf{j}+2\mathbf{k} \).`,
      prompt: String.raw`Find the area of the face formed by \( \mathbf{a} \) and \( \mathbf{c} \).`,
      hints: [String.raw`The face is a parallelogram with sides \( \mathbf{a},\mathbf{c} \): area \( |\mathbf{a}\times\mathbf{c}| \).`],
      solution: String.raw`<p>\( \mathbf{a}\times\mathbf{c} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\3&2&1\\1&3&2\end{vmatrix} = (4-3)\mathbf{i} - (6-1)\mathbf{j} + (9-2)\mathbf{k} = \mathbf{i}-5\mathbf{j}+7\mathbf{k} \).</p>
<p>Area \( = |\mathbf{a}\times\mathbf{c}| = \sqrt{1+25+49} = \sqrt{75} = 5\sqrt3 \).</p>`,
      answer: String.raw`\( 5\sqrt3 \approx 8.66 \)`
    },
    {
      id: "vec-t7c", kind: "tutorial", source: "Tutorial Q7(c)", paper: null, qnum: null, part: null, marks: null,
      section: "3.6", difficulty: 2,
      stem: String.raw`\( \mathbf{a} = 3\mathbf{i}+2\mathbf{j}+\mathbf{k} \), \( \mathbf{b} = \mathbf{i}+\mathbf{j}+2\mathbf{k} \), \( \mathbf{c} = \mathbf{i}+3\mathbf{j}+2\mathbf{k} \).`,
      prompt: String.raw`Find the triple vector product \( (\mathbf{a}\times\mathbf{b})\times\mathbf{c} \).`,
      hints: [String.raw`You already have \( \mathbf{a}\times\mathbf{b} = 3\mathbf{i}-5\mathbf{j}+\mathbf{k} \); cross it with \( \mathbf{c} \).`, String.raw`Or use \( (\mathbf{a}\times\mathbf{b})\times\mathbf{c} = (\mathbf{a}\cdot\mathbf{c})\mathbf{b} - (\mathbf{b}\cdot\mathbf{c})\mathbf{a} \).`],
      solution: String.raw`<p>Directly: \( (\mathbf{a}\times\mathbf{b})\times\mathbf{c} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\3&-5&1\\1&3&2\end{vmatrix} = (-10-3)\mathbf{i} - (6-1)\mathbf{j} + (9+5)\mathbf{k} = -13\mathbf{i}-5\mathbf{j}+14\mathbf{k} \).</p>
<p>Check with the identity: \( \mathbf{a}\cdot\mathbf{c} = 3+6+2 = 11 \), \( \mathbf{b}\cdot\mathbf{c} = 1+3+4 = 8 \), so \( 11\mathbf{b} - 8\mathbf{a} = (11-24)\mathbf{i} + (11-16)\mathbf{j} + (22-8)\mathbf{k} = -13\mathbf{i}-5\mathbf{j}+14\mathbf{k} \). \( \checkmark \)</p>`,
      answer: String.raw`\( -13\mathbf{i}-5\mathbf{j}+14\mathbf{k} \)`
    },
    {
      id: "vec-t8a", kind: "tutorial", source: "Tutorial Q8(a)", paper: null, qnum: null, part: null, marks: null,
      section: "3.9", difficulty: 1,
      stem: "",
      prompt: String.raw`Find both the vector equation and the Cartesian equations of the line passing through the point \( (2,1,-2) \) and parallel to the vector \( \mathbf{u} = 4\mathbf{i}-2\mathbf{j}+3\mathbf{k} \).`,
      hints: [String.raw`\( \mathbf{r} = \mathbf{a} + t\mathbf{u} \), then equate components.`],
      solution: String.raw`<p>Vector equation: \( \mathbf{r} = 2\mathbf{i}+\mathbf{j}-2\mathbf{k} + t(4\mathbf{i}-2\mathbf{j}+3\mathbf{k}) = (2+4t)\mathbf{i} + (1-2t)\mathbf{j} + (-2+3t)\mathbf{k},\ t\in\mathbb{R} \).</p>
<p>Cartesian equations: \( x = 2+4t,\ y = 1-2t,\ z = -2+3t \) (\( t\in\mathbb{R} \)), or equivalently \( \dfrac{x-2}{4} = \dfrac{y-1}{-2} = \dfrac{z+2}{3} \).</p>`,
      answer: String.raw`\( \mathbf{r} = (2+4t)\mathbf{i}+(1-2t)\mathbf{j}+(-2+3t)\mathbf{k} \); \( \frac{x-2}{4} = \frac{y-1}{-2} = \frac{z+2}{3} \)`
    },
    {
      id: "vec-t8b", kind: "tutorial", source: "Tutorial Q8(b)", paper: null, qnum: null, part: null, marks: null,
      section: "3.9", difficulty: 1,
      stem: "",
      prompt: String.raw`Find both the vector equation and the Cartesian equations of the line passing through the points \( (3,-1,2) \) and \( (1,2,4) \).`,
      hints: [String.raw`Direction \( \mathbf{b}-\mathbf{a} \).`],
      solution: String.raw`<p>\( \mathbf{a} = 3\mathbf{i}-\mathbf{j}+2\mathbf{k} \), \( \mathbf{b} = \mathbf{i}+2\mathbf{j}+4\mathbf{k} \), \( \mathbf{b}-\mathbf{a} = -2\mathbf{i}+3\mathbf{j}+2\mathbf{k} \).</p>
<p>Vector equation: \( \mathbf{r} = 3\mathbf{i}-\mathbf{j}+2\mathbf{k} + t(-2\mathbf{i}+3\mathbf{j}+2\mathbf{k}) = (3-2t)\mathbf{i} + (-1+3t)\mathbf{j} + (2+2t)\mathbf{k},\ t\in\mathbb{R} \).</p>
<p>Cartesian: \( x = 3-2t,\ y = -1+3t,\ z = 2+2t \), or \( \dfrac{x-3}{-2} = \dfrac{y+1}{3} = \dfrac{z-2}{2} \). (Check: \( t = 1 \) gives \( (1,2,4) \).)</p>`,
      answer: String.raw`\( \mathbf{r} = (3-2t)\mathbf{i}+(-1+3t)\mathbf{j}+(2+2t)\mathbf{k} \); \( \frac{x-3}{-2} = \frac{y+1}{3} = \frac{z-2}{2} \)`
    },
    {
      id: "vec-t9a", kind: "tutorial", source: "Tutorial Q9(a)", paper: null, qnum: null, part: null, marks: null,
      section: "3.11", difficulty: 2,
      stem: "",
      prompt: String.raw`Find, if it exists, the point of intersection of the line through \( (5,1,-3) \) parallel to the vector \( 2\mathbf{i}+\mathbf{j}-2\mathbf{k} \), and the line through \( (2,-3,0) \) parallel to the vector \( -\mathbf{i}+2\mathbf{j}+\mathbf{k} \).`,
      hints: [String.raw`Use parameters \( t \) and \( s \). Solve the \( x \) and \( y \) equations, then check \( z \).`],
      solution: String.raw`<p>\( L_1: x = 5+2t,\ y = 1+t,\ z = -3-2t \). \( L_2: x = 2-s,\ y = -3+2s,\ z = s \).</p>
<p>Equate: (1) \( 5+2t = 2-s \Rightarrow 2t+s = -3 \); (2) \( 1+t = -3+2s \Rightarrow t-2s = -4 \); (3) \( -3-2t = s \).</p>
<p>From (1), \( s = -3-2t \); into (2): \( t + 6 + 4t = -4 \Rightarrow 5t = -10 \Rightarrow t = -2 \), \( s = 1 \).</p>
<p>Check (3): \( -3-2(-2) = 1 = s \). Consistent, so the lines meet. With \( t = -2 \): \( (5-4,\ 1-2,\ -3+4) = (1,-1,1) \). (With \( s = 1 \): \( (1,-1,1) \) also.)</p>`,
      answer: String.raw`They meet at \( (1,-1,1) \).`
    },
    {
      id: "vec-t9b", kind: "tutorial", source: "Tutorial Q9(b)", paper: null, qnum: null, part: null, marks: null,
      section: "3.11", difficulty: 2,
      stem: "",
      prompt: String.raw`Find, if it exists, the point of intersection of the line through \( (0,0,1) \) and \( (2,3,5) \), and the line through \( (0,0,-1) \) and \( (1,2,3) \).`,
      hints: [String.raw`Directions are \( 2\mathbf{i}+3\mathbf{j}+4\mathbf{k} \) and \( \mathbf{i}+2\mathbf{j}+4\mathbf{k} \).`, String.raw`The \( x \) and \( y \) equations force both parameters to be 0; now check \( z \).`],
      solution: String.raw`<p>\( L_1: x = 2t,\ y = 3t,\ z = 1+4t \). \( L_2: x = s,\ y = 2s,\ z = -1+4s \).</p>
<p>\( x \): \( 2t = s \). \( y \): \( 3t = 2s = 4t \Rightarrow t = 0 \), so \( s = 0 \).</p>
<p>\( z \): \( 1 + 0 = 1 \) but \( -1 + 0 = -1 \), and \( 1 \ne -1 \). Inconsistent, so the lines do <strong>not</strong> intersect. (Their directions are not parallel, so the lines are skew.)</p>`,
      answer: String.raw`No point of intersection (the lines are skew).`
    },
    {
      id: "vec-t10", kind: "tutorial", source: "Tutorial Q10", paper: null, qnum: null, part: null, marks: null,
      section: "3.10", difficulty: 1,
      stem: "",
      prompt: String.raw`Find a Cartesian equation of the plane that passes through the point \( (3,-1,7) \) and is perpendicular to the vector \( \mathbf{n} = 4\mathbf{i}+2\mathbf{j}-5\mathbf{k} \).`,
      hints: [String.raw`\( n_1x+n_2y+n_3z = \mathbf{n}\cdot\mathbf{a} \).`],
      solution: String.raw`<p>\( (\mathbf{r}-\mathbf{a})\cdot\mathbf{n} = 0 \): \( 4(x-3) + 2(y+1) - 5(z-7) = 0 \Rightarrow 4x + 2y - 5z - 12 + 2 + 35 = 0 \), i.e.
\[ 4x + 2y - 5z = -25. \]
Check: \( 12 - 2 - 35 = -25 \). \( \checkmark \)</p>`,
      answer: String.raw`\( 4x+2y-5z = -25 \)`
    },
    {
      id: "vec-t11", kind: "tutorial", source: "Tutorial Q11", paper: null, qnum: null, part: null, marks: null,
      section: "3.11", difficulty: 1,
      stem: "",
      prompt: String.raw`Determine whether or not the two planes \( 3x-4y+5z = 0 \) and \( -6x+8y-10z-4 = 0 \) are parallel.`,
      hints: [String.raw`Compare the normal vectors.`],
      solution: String.raw`<p>Normals: \( \mathbf{n}_1 = 3\mathbf{i}-4\mathbf{j}+5\mathbf{k} \), \( \mathbf{n}_2 = -6\mathbf{i}+8\mathbf{j}-10\mathbf{k} = -2\mathbf{n}_1 \). The normals are parallel, so the planes <strong>are parallel</strong>.</p>
<p>They are not the same plane: dividing the second by \( -2 \) gives \( 3x-4y+5z = -2 \), which has a different right-hand side from \( 3x-4y+5z = 0 \). So they are distinct parallel planes (they never meet).</p>`,
      answer: String.raw`Yes, parallel (\( \mathbf{n}_2 = -2\mathbf{n}_1 \)), and distinct.`
    },
    {
      id: "vec-t12", kind: "tutorial", source: "Tutorial Q12", paper: null, qnum: null, part: null, marks: null,
      section: "3.10", difficulty: 2,
      stem: "",
      prompt: String.raw`Find the equation of the plane determined by the three points \( P_1 = (3,-4,1) \), \( P_2 = (3,2,1) \), and \( P_3 = (-1,1,-2) \).`,
      hints: [String.raw`Normal \( \mathbf{n} = \overrightarrow{P_1P_2}\times\overrightarrow{P_1P_3} \).`],
      solution: String.raw`<p>\( \overrightarrow{P_1P_2} = 0\mathbf{i}+6\mathbf{j}+0\mathbf{k} \), \( \overrightarrow{P_1P_3} = -4\mathbf{i}+5\mathbf{j}-3\mathbf{k} \).</p>
<p>\( \mathbf{n} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\0&6&0\\-4&5&-3\end{vmatrix} = (-18-0)\mathbf{i} - (0-0)\mathbf{j} + (0+24)\mathbf{k} = -18\mathbf{i}+24\mathbf{k} = -6(3\mathbf{i}-4\mathbf{k}) \).</p>
<p>Use \( \mathbf{n} = 3\mathbf{i}-4\mathbf{k} \) and the point \( P_1 \): \( 3x - 4z = 3(3) - 4(1) = 5 \). So the plane is
\[ 3x - 4z = 5. \]
Check: \( P_2 \): \( 9-4 = 5 \); \( P_3 \): \( -3+8 = 5 \). \( \checkmark \)</p>`,
      answer: String.raw`\( 3x-4z = 5 \)`
    },
    {
      id: "vec-t13", kind: "tutorial", source: "Tutorial Q13", paper: null, qnum: null, part: null, marks: null,
      section: "3.11", difficulty: 2,
      stem: "",
      prompt: String.raw`The line through the point \( (1,2,6) \) that is orthogonal to the plane \( x+3y+z = 4 \) meets the plane at the point \( X \). Find the coordinates of \( X \).`,
      hints: [String.raw`The line's direction is the plane's normal \( \mathbf{i}+3\mathbf{j}+\mathbf{k} \).`, String.raw`Substitute \( x = 1+t \), etc. into the plane.`],
      solution: String.raw`<p>Line: \( x = 1+t,\ y = 2+3t,\ z = 6+t \).</p>
<p>Into the plane: \( (1+t) + 3(2+3t) + (6+t) = 4 \Rightarrow 13 + 11t = 4 \Rightarrow t = -\tfrac{9}{11} \).</p>
<p>\( X = \left(1-\tfrac9{11},\ 2-\tfrac{27}{11},\ 6-\tfrac9{11}\right) = \left(\tfrac{2}{11},\ -\tfrac{5}{11},\ \tfrac{57}{11}\right) \).</p>
<p>Check: \( \tfrac{2}{11} - \tfrac{15}{11} + \tfrac{57}{11} = \tfrac{44}{11} = 4 \). \( \checkmark \)</p>`,
      answer: String.raw`\( X = \left(\tfrac{2}{11}, -\tfrac{5}{11}, \tfrac{57}{11}\right) \)`
    },
    {
      id: "vec-t14", kind: "tutorial", source: "Tutorial Q14", paper: null, qnum: null, part: null, marks: null,
      section: "3.11", difficulty: 2,
      stem: "",
      prompt: String.raw`Show that the two planes \( p_1: 2x-4y-4z = 6 \) and \( p_2: 6x+2y-3z = 4 \) are not parallel. Find the angle of intersection of the two planes.`,
      hints: [String.raw`Show \( \mathbf{n}_1\times\mathbf{n}_2 \ne \mathbf{0} \) (or that the normals are not multiples).`, String.raw`The angle between planes is the angle between their normals.`],
      solution: String.raw`<p>\( \mathbf{n}_1 = 2\mathbf{i}-4\mathbf{j}-4\mathbf{k} \), \( \mathbf{n}_2 = 6\mathbf{i}+2\mathbf{j}-3\mathbf{k} \).</p>
<p>\( \mathbf{n}_1\times\mathbf{n}_2 = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\2&-4&-4\\6&2&-3\end{vmatrix} = (12+8)\mathbf{i} - (-6+24)\mathbf{j} + (4+24)\mathbf{k} = 20\mathbf{i}-18\mathbf{j}+28\mathbf{k} \ne \mathbf{0} \), so the normals (and planes) are not parallel.</p>
<p>\( \mathbf{n}_1\cdot\mathbf{n}_2 = 12 - 8 + 12 = 16 \), \( |\mathbf{n}_1| = \sqrt{4+16+16} = 6 \), \( |\mathbf{n}_2| = \sqrt{36+4+9} = 7 \).</p>
<p>\( \cos\theta = \dfrac{16}{42} = \dfrac{8}{21} \), so \( \theta = \cos^{-1}\!\left(\dfrac{8}{21}\right) \approx 1.180 \) rad \( \approx 67.6^\circ \).</p>`,
      answer: String.raw`\( \theta = \cos^{-1}(8/21) \approx 1.18 \) rad \( \approx 67.6^\circ \)`
    },
    {
      id: "vec-t15", kind: "tutorial", source: "Tutorial Q15", paper: null, qnum: null, part: null, marks: null,
      section: "3.12", difficulty: 2,
      stem: "",
      prompt: String.raw`Find the minimum distance from the point \( X = (2,-1,3) \) to the plane \( 2x+4y-z+1 = 0 \).`,
      hints: [String.raw`Line through \( X \) along \( \mathbf{n} = 2\mathbf{i}+4\mathbf{j}-\mathbf{k} \); find where it meets the plane.`, String.raw`Distance \( = |t||\mathbf{n}| \).`],
      solution: String.raw`<p>\( \mathbf{n} = 2\mathbf{i}+4\mathbf{j}-\mathbf{k} \). Line through \( X \) along \( \mathbf{n} \): \( x = 2+2t,\ y = -1+4t,\ z = 3-t \).</p>
<p>Into the plane: \( 2(2+2t) + 4(-1+4t) - (3-t) + 1 = 0 \Rightarrow 4+4t-4+16t-3+t+1 = 0 \Rightarrow 21t - 2 = 0 \Rightarrow t = \tfrac{2}{21} \).</p>
<p>The foot is \( Y = \left(\tfrac{46}{21}, -\tfrac{13}{21}, \tfrac{61}{21}\right) \), and \( \overrightarrow{XY} = \tfrac{2}{21}\mathbf{n} \), so
\[ |\overrightarrow{XY}| = \tfrac{2}{21}\sqrt{4+16+1} = \tfrac{2\sqrt{21}}{21} = \tfrac{2}{\sqrt{21}} \approx 0.436. \]
(Check with the formula: \( |4-4-3+1|/\sqrt{21} = 2/\sqrt{21} \).)</p>`,
      answer: String.raw`\( \dfrac{2}{\sqrt{21}} = \dfrac{2\sqrt{21}}{21} \approx 0.436 \)`
    },
    {
      id: "vec-t16", kind: "tutorial", source: "Tutorial Q16", paper: null, qnum: null, part: null, marks: null,
      section: "3.12", difficulty: 2,
      stem: "",
      prompt: String.raw`Find the minimum distance between the parallel planes \( x+2y-2z-3 = 0 \) and \( 2x+4y-4z-7 = 0 \).`,
      hints: [String.raw`Pick a simple point on the first plane, e.g. \( (3,0,0) \).`, String.raw`Then find its distance to the second plane using the normal line.`],
      solution: String.raw`<p>A point on the first plane: \( y = z = 0 \Rightarrow x = 3 \), so \( X = (3,0,0) \).</p>
<p>Normal of the second plane: \( \mathbf{n} = 2\mathbf{i}+4\mathbf{j}-4\mathbf{k} \), \( |\mathbf{n}| = 6 \). Line: \( x = 3+2t,\ y = 4t,\ z = -4t \).</p>
<p>Into \( 2x+4y-4z = 7 \): \( 6 + 4t + 16t + 16t = 7 \Rightarrow 36t = 1 \Rightarrow t = \tfrac1{36} \).</p>
<p>Distance \( = |t||\mathbf{n}| = \tfrac{1}{36}\cdot 6 = \tfrac16 \).</p>
<p>(Check: the planes are \( x+2y-2z = 3 \) and \( x+2y-2z = \tfrac72 \); distance \( = \tfrac{|3-7/2|}{\sqrt{1+4+4}} = \tfrac{1/2}{3} = \tfrac16 \).)</p>`,
      answer: String.raw`\( \dfrac16 \)`
    },
    // ---------------- Exam: Dec 2024 ----------------
    {
      id: "dec24-6a-i", kind: "exam", source: "Dec 2024 Q6(a)(i)", paper: "dec24", qnum: 6, part: "a(i)", marks: 1,
      section: "3.3", difficulty: 1,
      stem: String.raw`For the vectors \( \mathbf{a} = 3\mathbf{i}+2\mathbf{j}-\mathbf{k} \) and \( \mathbf{b} = 2\mathbf{i}-4\mathbf{j}+\mathbf{k} \), determine:`,
      prompt: String.raw`the unit vector in the direction of \( \mathbf{a} \).`,
      hints: [String.raw`Divide by \( |\mathbf{a}| \).`],
      solution: String.raw`<p>\( |\mathbf{a}| = \sqrt{9+4+1} = \sqrt{14} \), so \( \hat{\mathbf{a}} = \dfrac{1}{\sqrt{14}}(3\mathbf{i}+2\mathbf{j}-\mathbf{k}) \).</p>`,
      answer: String.raw`\( \hat{\mathbf{a}} = \frac{1}{\sqrt{14}}(3\mathbf{i}+2\mathbf{j}-\mathbf{k}) \)`
    },
    {
      id: "dec24-6a-ii", kind: "exam", source: "Dec 2024 Q6(a)(ii)", paper: "dec24", qnum: 6, part: "a(ii)", marks: 1,
      section: "3.4", difficulty: 1,
      stem: String.raw`For the vectors \( \mathbf{a} = 3\mathbf{i}+2\mathbf{j}-\mathbf{k} \) and \( \mathbf{b} = 2\mathbf{i}-4\mathbf{j}+\mathbf{k} \), determine:`,
      prompt: String.raw`the scalar product \( \mathbf{a}\cdot\mathbf{b} \).`,
      hints: [String.raw`Multiply matching components and add.`],
      solution: String.raw`<p>\( \mathbf{a}\cdot\mathbf{b} = (3)(2) + (2)(-4) + (-1)(1) = 6 - 8 - 1 = -3 \).</p>`,
      answer: String.raw`\( -3 \)`
    },
    {
      id: "dec24-6a-iii", kind: "exam", source: "Dec 2024 Q6(a)(iii)", paper: "dec24", qnum: 6, part: "a(iii)", marks: 1,
      section: "3.5", difficulty: 1,
      stem: String.raw`For the vectors \( \mathbf{a} = 3\mathbf{i}+2\mathbf{j}-\mathbf{k} \) and \( \mathbf{b} = 2\mathbf{i}-4\mathbf{j}+\mathbf{k} \), determine:`,
      prompt: String.raw`the vector product \( \mathbf{a}\times\mathbf{b} \).`,
      hints: [String.raw`Determinant with rows \( \mathbf{i},\mathbf{j},\mathbf{k} \); \( 3,2,-1 \); \( 2,-4,1 \).`],
      solution: String.raw`\[ \mathbf{a}\times\mathbf{b} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\3&2&-1\\2&-4&1\end{vmatrix} = (2-4)\mathbf{i} - (3+2)\mathbf{j} + (-12-4)\mathbf{k} = -2\mathbf{i}-5\mathbf{j}-16\mathbf{k}. \]
<p>Check: \( \mathbf{a}\cdot(-2,-5,-16) = -6-10+16 = 0 \); \( \mathbf{b}\cdot(-2,-5,-16) = -4+20-16 = 0 \).</p>`,
      answer: String.raw`\( -2\mathbf{i}-5\mathbf{j}-16\mathbf{k} \)`
    },
    {
      id: "dec24-6b-i", kind: "exam", source: "Dec 2024 Q6(b)(i)", paper: "dec24", qnum: 6, part: "b(i)", marks: 1,
      section: "3.11", difficulty: 1,
      stem: String.raw`Consider two planes \( P_1 \) and \( P_2 \) defined by \( P_1: 3x+2y-z = 4 \), \( P_2: 6x+4y-2z = 1 \).`,
      prompt: String.raw`Show that the planes \( P_1 \) and \( P_2 \) are parallel.`,
      hints: [String.raw`Read off the normals and compare.`],
      solution: String.raw`<p>\( \mathbf{n}_1 = 3\mathbf{i}+2\mathbf{j}-\mathbf{k} \) and \( \mathbf{n}_2 = 6\mathbf{i}+4\mathbf{j}-2\mathbf{k} = 2\mathbf{n}_1 \). The normals are parallel, so the planes are parallel. (They are distinct: \( P_2 \) is \( 3x+2y-z = \tfrac12 \ne 4 \).)</p>`,
      answer: String.raw`\( \mathbf{n}_2 = 2\mathbf{n}_1 \), so parallel.`
    },
    {
      id: "dec24-6b-ii", kind: "exam", source: "Dec 2024 Q6(b)(ii)", paper: "dec24", qnum: 6, part: "b(ii)", marks: 5,
      section: "3.12", difficulty: 2,
      stem: String.raw`Consider two planes \( P_1 \) and \( P_2 \) defined by \( P_1: 3x+2y-z = 4 \), \( P_2: 6x+4y-2z = 1 \).`,
      prompt: String.raw`Find the minimum distance between the planes \( P_1 \) and \( P_2 \).`,
      hints: [String.raw`Find a simple point on \( P_1 \): set \( x = y = 0 \).`, String.raw`Line from that point along the normal; intersect with \( P_2 \); distance \( = |t||\mathbf{n}| \).`],
      solution: String.raw`<p><strong>Point on \( P_1 \):</strong> \( x = y = 0 \Rightarrow -z = 4 \Rightarrow z = -4 \), so \( X = (0,0,-4) \).</p>
<p><strong>Normal line:</strong> take \( \mathbf{n} = 3\mathbf{i}+2\mathbf{j}-\mathbf{k} \) (normal to both planes). Line through \( X \): \( x = 3t,\ y = 2t,\ z = -4-t \).</p>
<p><strong>Meet \( P_2 \):</strong> \( 6(3t) + 4(2t) - 2(-4-t) = 1 \Rightarrow 18t + 8t + 8 + 2t = 1 \Rightarrow 28t = -7 \Rightarrow t = -\tfrac14 \).</p>
<p>So \( Y = \left(-\tfrac34, -\tfrac12, -\tfrac{15}{4}\right) \) and \( \overrightarrow{XY} = -\tfrac14(3\mathbf{i}+2\mathbf{j}-\mathbf{k}) \).</p>
<p><strong>Distance:</strong> \( |\overrightarrow{XY}| = \tfrac14\sqrt{9+4+1} = \dfrac{\sqrt{14}}{4} \approx 0.935 \).</p>
<p>(Check: writing \( P_2 \) as \( 3x+2y-z = \tfrac12 \), distance \( = \dfrac{|4-\tfrac12|}{\sqrt{14}} = \dfrac{7}{2\sqrt{14}} = \dfrac{\sqrt{14}}{4} \).)</p>`,
      answer: String.raw`\( \dfrac{\sqrt{14}}{4} = \dfrac{7}{2\sqrt{14}} \approx 0.935 \)`
    },
    // ---------------- Exam: May 2025 ----------------
    {
      id: "may25-5a", kind: "exam", source: "May 2025 Q5(a)", paper: "may25", qnum: 5, part: "a", marks: 2,
      section: "3.4", difficulty: 1,
      stem: String.raw`Consider the two vectors \( \mathbf{a} = \mathbf{i}+2\mathbf{j}-\mathbf{k} \) and \( \mathbf{b} = 2\mathbf{i}-\mathbf{j}+3\mathbf{k} \).`,
      prompt: String.raw`Find the angle between the vectors \( \mathbf{a} \) and \( \mathbf{b} \).`,
      hints: [String.raw`\( \cos\theta = \mathbf{a}\cdot\mathbf{b}/(|\mathbf{a}||\mathbf{b}|) \).`],
      solution: String.raw`<p>\( \mathbf{a}\cdot\mathbf{b} = 2 - 2 - 3 = -3 \); \( |\mathbf{a}| = \sqrt{1+4+1} = \sqrt6 \); \( |\mathbf{b}| = \sqrt{4+1+9} = \sqrt{14} \).</p>
<p>\( \cos\theta = \dfrac{-3}{\sqrt6\sqrt{14}} = \dfrac{-3}{\sqrt{84}} = -\dfrac{3}{2\sqrt{21}} \approx -0.327 \).</p>
<p>\( \theta = \cos^{-1}\!\left(-\dfrac{3}{2\sqrt{21}}\right) \approx 1.904 \) rad \( \approx 109.1^\circ \).</p>`,
      answer: String.raw`\( \theta = \cos^{-1}\!\left(-\frac{3}{\sqrt{84}}\right) \approx 1.90 \) rad \( \approx 109.1^\circ \)`
    },
    {
      id: "may25-5b", kind: "exam", source: "May 2025 Q5(b)", paper: "may25", qnum: 5, part: "b", marks: 2,
      section: "3.10", difficulty: 2,
      stem: String.raw`Consider the two vectors \( \mathbf{a} = \mathbf{i}+2\mathbf{j}-\mathbf{k} \) and \( \mathbf{b} = 2\mathbf{i}-\mathbf{j}+3\mathbf{k} \).`,
      prompt: String.raw`Find the equation of the plane \( P_1 \) parallel to both \( \mathbf{a} \) and \( \mathbf{b} \) and passing through the origin \( (0,0,0) \).`,
      hints: [String.raw`A normal to the plane is perpendicular to both \( \mathbf{a} \) and \( \mathbf{b} \): use \( \mathbf{a}\times\mathbf{b} \).`],
      solution: String.raw`<p>A normal is \( \mathbf{n} = \mathbf{a}\times\mathbf{b} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\1&2&-1\\2&-1&3\end{vmatrix} = (6-1)\mathbf{i} - (3+2)\mathbf{j} + (-1-4)\mathbf{k} = 5\mathbf{i}-5\mathbf{j}-5\mathbf{k} \), so we may take \( \mathbf{n} = \mathbf{i}-\mathbf{j}-\mathbf{k} \).</p>
<p>Through the origin: \( (\mathbf{r}-\mathbf{0})\cdot\mathbf{n} = 0 \), i.e.
\[ P_1:\ x - y - z = 0. \]
(Check: \( \mathbf{a} \): \( 1-2+1 = 0 \); \( \mathbf{b} \): \( 2+1-3 = 0 \), so both directions lie in the plane.)</p>`,
      answer: String.raw`\( x - y - z = 0 \)`
    },
    {
      id: "may25-5c", kind: "exam", source: "May 2025 Q5(c)", paper: "may25", qnum: 5, part: "c", marks: 4,
      section: "3.12", difficulty: 2,
      stem: String.raw`Consider the two vectors \( \mathbf{a} = \mathbf{i}+2\mathbf{j}-\mathbf{k} \) and \( \mathbf{b} = 2\mathbf{i}-\mathbf{j}+3\mathbf{k} \); \( P_1 \) is the plane through the origin parallel to both (from (b), \( x-y-z = 0 \)).`,
      prompt: String.raw`Find the distance between the plane \( P_1 \) and the point \( A(1,2,3) \).`,
      hints: [String.raw`Line through \( A \) along \( \mathbf{n} = \mathbf{i}-\mathbf{j}-\mathbf{k} \).`, String.raw`Find \( t \) where it meets \( x-y-z = 0 \); distance \( = |t|\sqrt3 \).`],
      solution: String.raw`<p>Normal \( \mathbf{n} = \mathbf{i}-\mathbf{j}-\mathbf{k} \), \( |\mathbf{n}| = \sqrt3 \). Line through \( A \): \( x = 1+t,\ y = 2-t,\ z = 3-t \).</p>
<p>Into \( x-y-z = 0 \): \( (1+t) - (2-t) - (3-t) = 0 \Rightarrow 3t - 4 = 0 \Rightarrow t = \tfrac43 \).</p>
<p>Foot of perpendicular: \( Y = \left(\tfrac73, \tfrac23, \tfrac53\right) \). \( \overrightarrow{AY} = \tfrac43(\mathbf{i}-\mathbf{j}-\mathbf{k}) \).</p>
<p>Distance \( = \tfrac43\sqrt3 = \dfrac{4}{\sqrt3} = \dfrac{4\sqrt3}{3} \approx 2.309 \).</p>
<p>(Check: \( |1-2-3|/\sqrt3 = 4/\sqrt3 \).)</p>`,
      answer: String.raw`\( \dfrac{4}{\sqrt3} = \dfrac{4\sqrt3}{3} \approx 2.31 \)`
    },
    // ---------------- Exam: Dec 2025 ----------------
    {
      id: "dec25-4a", kind: "exam", source: "Dec 2025 Q4(a)", paper: "dec25", qnum: 4, part: "a", marks: 2,
      section: "3.9", difficulty: 1,
      stem: "",
      prompt: String.raw`Write down both the vector equation and the Cartesian equations of the line \( L \) through the points \( A = (1,2,1) \) and \( B = (2,0,1) \).`,
      hints: [String.raw`\( \mathbf{r} = \mathbf{a} + t(\mathbf{b}-\mathbf{a}) \).`],
      solution: String.raw`<p>\( \mathbf{a} = \mathbf{i}+2\mathbf{j}+\mathbf{k} \), \( \mathbf{b}-\mathbf{a} = \mathbf{i}-2\mathbf{j} \).</p>
<p>Vector equation: \( \mathbf{r} = \mathbf{i}+2\mathbf{j}+\mathbf{k} + t(\mathbf{i}-2\mathbf{j}) = (1+t)\mathbf{i} + (2-2t)\mathbf{j} + \mathbf{k},\ t\in\mathbb{R} \).</p>
<p>Cartesian equations: \( x = 1+t,\ y = 2-2t,\ z = 1 \) (equivalently \( x-1 = \dfrac{y-2}{-2},\ z = 1 \)).</p>`,
      answer: String.raw`\( \mathbf{r} = (1+t)\mathbf{i}+(2-2t)\mathbf{j}+\mathbf{k} \); \( x = 1+t,\ y = 2-2t,\ z = 1 \)`
    },
    {
      id: "dec25-4b", kind: "exam", source: "Dec 2025 Q4(b)", paper: "dec25", qnum: 4, part: "b", marks: 2,
      section: "3.11", difficulty: 1,
      stem: String.raw`\( L \) is the line through \( A = (1,2,1) \) and \( B = (2,0,1) \): \( x = 1+t,\ y = 2-2t,\ z = 1 \).`,
      prompt: String.raw`Determine the point \( P \) of intersection between the line \( L \) and the plane \( \Pi \) with equation \( 3x+2y+z = 6 \).`,
      hints: [String.raw`Substitute the line into the plane and solve for \( t \).`],
      solution: String.raw`<p>\( 3(1+t) + 2(2-2t) + 1 = 6 \Rightarrow 3 + 3t + 4 - 4t + 1 = 6 \Rightarrow 8 - t = 6 \Rightarrow t = 2 \).</p>
<p>\( P = (1+2,\ 2-4,\ 1) = (3,-2,1) \). Check: \( 9 - 4 + 1 = 6 \). \( \checkmark \)</p>`,
      answer: String.raw`\( P = (3,-2,1) \)`
    },
    {
      id: "dec25-4c", kind: "exam", source: "Dec 2025 Q4(c)", paper: "dec25", qnum: 4, part: "c", marks: 1,
      section: "3.10", difficulty: 1,
      stem: String.raw`\( \Pi: 3x+2y+z = 6 \).`,
      prompt: String.raw`State a vector that is normal to the plane \( \Pi \).`,
      hints: [String.raw`Coefficients of \( x, y, z \).`],
      solution: String.raw`<p>The plane \( ax+by+cz = d \) has normal \( a\mathbf{i}+b\mathbf{j}+c\mathbf{k} \), so \( \mathbf{n} = 3\mathbf{i}+2\mathbf{j}+\mathbf{k} \) (or any non-zero multiple).</p>`,
      answer: String.raw`\( \mathbf{n} = 3\mathbf{i}+2\mathbf{j}+\mathbf{k} \)`
    },
    {
      id: "dec25-4d", kind: "exam", source: "Dec 2025 Q4(d)", paper: "dec25", qnum: 4, part: "d", marks: 2,
      section: "3.3", difficulty: 1,
      stem: String.raw`\( A = (1,2,1) \), \( B = (2,0,1) \), and \( P = (3,-2,1) \) is where \( L \) meets \( \Pi \).`,
      prompt: String.raw`What are the distances between the points \( A \) and \( P \), and the points \( B \) and \( P \)?`,
      hints: [String.raw`Distance \( = |\mathbf{p}-\mathbf{a}| \).`],
      solution: String.raw`<p>\( \overrightarrow{AP} = (3-1)\mathbf{i} + (-2-2)\mathbf{j} + 0\mathbf{k} = 2\mathbf{i}-4\mathbf{j} \), so \( |AP| = \sqrt{4+16} = \sqrt{20} = 2\sqrt5 \).</p>
<p>\( \overrightarrow{BP} = (3-2)\mathbf{i} + (-2-0)\mathbf{j} + 0\mathbf{k} = \mathbf{i}-2\mathbf{j} \), so \( |BP| = \sqrt{1+4} = \sqrt5 \).</p>
<p>(Consistent with \( P \) being at \( t = 2 \): \( |AP| = 2|\mathbf{b}-\mathbf{a}| \), \( |BP| = 1\cdot|\mathbf{b}-\mathbf{a}| \).)</p>`,
      answer: String.raw`\( |AP| = 2\sqrt5 \approx 4.47 \), \( |BP| = \sqrt5 \approx 2.24 \)`
    },
    // ---------------- Drills ----------------
    {
      id: "vec-d1", kind: "drill", source: "Drill", paper: null, qnum: null, part: null, marks: null,
      section: "3.5", difficulty: 2,
      stem: "",
      prompt: String.raw`Find the area of the triangle with vertices \( A = (1,0,0) \), \( B = (0,2,0) \), \( C = (0,0,3) \).`,
      hints: [String.raw`Area \( = \tfrac12|\overrightarrow{AB}\times\overrightarrow{AC}| \).`],
      solution: String.raw`<p>\( \overrightarrow{AB} = -\mathbf{i}+2\mathbf{j} \), \( \overrightarrow{AC} = -\mathbf{i}+3\mathbf{k} \).</p>
<p>\( \overrightarrow{AB}\times\overrightarrow{AC} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\-1&2&0\\-1&0&3\end{vmatrix} = (6-0)\mathbf{i} - (-3-0)\mathbf{j} + (0+2)\mathbf{k} = 6\mathbf{i}+3\mathbf{j}+2\mathbf{k} \).</p>
<p>\( |6\mathbf{i}+3\mathbf{j}+2\mathbf{k}| = \sqrt{36+9+4} = 7 \), so the area is \( \tfrac72 \).</p>`,
      answer: String.raw`\( \tfrac72 \)`
    },
    {
      id: "vec-d2", kind: "drill", source: "Drill", paper: null, qnum: null, part: null, marks: null,
      section: "3.6", difficulty: 1,
      stem: "",
      prompt: String.raw`Determine whether \( \mathbf{a} = \mathbf{i}+\mathbf{j} \), \( \mathbf{b} = \mathbf{j}+\mathbf{k} \) and \( \mathbf{c} = \mathbf{i}+2\mathbf{j}+\mathbf{k} \) are coplanar.`,
      hints: [String.raw`Compute \( (\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} \).`],
      solution: String.raw`<p>\( \mathbf{a}\times\mathbf{b} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\1&1&0\\0&1&1\end{vmatrix} = (1-0)\mathbf{i} - (1-0)\mathbf{j} + (1-0)\mathbf{k} = \mathbf{i}-\mathbf{j}+\mathbf{k} \).</p>
<p>\( (\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} = 1 - 2 + 1 = 0 \), so the vectors are coplanar. (Indeed \( \mathbf{c} = \mathbf{a}+\mathbf{b} \).)</p>`,
      answer: String.raw`Coplanar: \( (\mathbf{a}\times\mathbf{b})\cdot\mathbf{c} = 0 \).`
    },
    {
      id: "vec-d3", kind: "drill", source: "Drill", paper: null, qnum: null, part: null, marks: null,
      section: "3.12", difficulty: 2,
      stem: "",
      prompt: String.raw`The line \( L \) has vector equation \( \mathbf{r} = \mathbf{i} + t(\mathbf{i}+\mathbf{j}) \) and the plane \( P \) has equation \( x + z = 3 \). Find the point where \( L \) meets \( P \), and the angle between \( L \) and \( P \).`,
      hints: [String.raw`Cartesian form: \( x = 1+t,\ y = t,\ z = 0 \).`, String.raw`Find \( \alpha \) between \( \mathbf{u} = \mathbf{i}+\mathbf{j} \) and \( \mathbf{n} = \mathbf{i}+\mathbf{k} \); then \( \theta = \pi/2 - \alpha \) if acute.`],
      solution: String.raw`<p>\( x = 1+t,\ y = t,\ z = 0 \). Into \( x+z = 3 \): \( 1+t = 3 \Rightarrow t = 2 \), so the point is \( (3,2,0) \).</p>
<p>\( \mathbf{u} = \mathbf{i}+\mathbf{j} \), \( \mathbf{n} = \mathbf{i}+\mathbf{k} \): \( \mathbf{n}\cdot\mathbf{u} = 1  \gt  0 \), \( |\mathbf{n}| = |\mathbf{u}| = \sqrt2 \). \( \cos\alpha = \tfrac12 \Rightarrow \alpha = \tfrac{\pi}{3} \) (acute).</p>
<p>Angle between line and plane: \( \theta = \tfrac{\pi}{2} - \tfrac{\pi}{3} = \tfrac{\pi}{6} \) (\( 30^\circ \)).</p>`,
      answer: String.raw`\( (3,2,0) \); angle \( \pi/6 \)`
    },
    {
      id: "vec-d4", kind: "drill", source: "Drill", paper: null, qnum: null, part: null, marks: null,
      section: "3.11", difficulty: 2,
      stem: "",
      prompt: String.raw`Find the points where the line through \( (1,0,0) \) with direction \( \mathbf{j}+\mathbf{k} \) meets the sphere \( x^2+y^2+z^2 = 3 \).`,
      hints: [String.raw`\( x = 1,\ y = t,\ z = t \); substitute into the sphere.`],
      solution: String.raw`<p>Line: \( x = 1,\ y = t,\ z = t \). Substituting: \( 1 + t^2 + t^2 = 3 \Rightarrow t^2 = 1 \Rightarrow t = \pm1 \).</p>
<p>Points: \( (1,1,1) \) and \( (1,-1,-1) \). (Both satisfy \( 1+1+1 = 3 \).)</p>`,
      answer: String.raw`\( (1,1,1) \) and \( (1,-1,-1) \)`
    }
  ]
});
