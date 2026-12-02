registerTopic({
  id: 2,
  slug: "matrices",
  title: "Matrices",
  short: "Matrices",
  notesFile: "MT1002MatrixLectureNotes-2.pdf",
  intro: String.raw`<p>The matrices chapter builds an arithmetic for rectangular arrays of numbers: equality, addition, scalar multiples, the zero matrix, matrix multiplication and its (non-)rules, transposes and special matrices, inverses of \(2\times 2\) matrices, solving simultaneous equations with an inverse, and \(2\times 2\) and \(3\times 3\) determinants. It finishes with the geometric meaning of multiplication and determinants (non-examinable) and the rotation and reflection matrices.</p>
<p>In every past paper Question 2 is a matrices question worth 9–10 marks. It is very predictable: check which products and sums are defined (shapes!), compute a few matrices, invert a \(2\times 2\) matrix and use it to solve a pair of simultaneous equations, and one short "show that" or determinant/invertibility part.</p>`,
  examFocus: [
    String.raw`Deciding whether an expression such as \(AB\), \(BA\), \(A-B\), \(A A^T\), \(3I_3 + A\) is defined (check shapes) and computing it if so — Dec 24 Q2(a), May 25 Q2(a), Dec 25 Q2(a).`,
    String.raw`Inverting a \(2\times 2\) matrix with \(\frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a\end{pmatrix}\) — Dec 24 Q2(c), May 25 Q2(b), Dec 25 Q2(b).`,
    String.raw`"Hence" solving two simultaneous linear equations by writing them as \(A\mathbf{x} = \mathbf{u}\) and computing \(\mathbf{x} = A^{-1}\mathbf{u}\) — asked on all three papers.`,
    String.raw`Using \(\det = 0 \iff\) not invertible to find parameter values (Dec 24 Q2(b)); tutorial Q10, Q11 are the same skill.`,
    String.raw`A short algebraic argument: solve a matrix equation \(AC = 2I + A^2\) by multiplying by \(A^{-1}\) on the left (May 25 Q2(d)); determinant of a lower triangular \(3\times 3\) matrix (Dec 25 Q2(d)).`,
    String.raw`Proof by induction of a formula for \(A^n\) also appears (Dec 24 Q3(b)) — that is covered in the Proofs topic, but it needs fluent \(2\times 2\) multiplication.`
  ],
  sections: [
    {
      id: "2.1",
      title: "Introduction to matrices",
      html: String.raw`<p>A matrix is a rectangular array of numbers. Matrices let us package a lot of information into one object and do algebra with it, in the same way that naming a polynomial \(p(x)\) lets us talk about \(p+12\), \(3p\), \(p^2\), \(p'\) and so on.</p>
<div class="defn"><h4>Definition 1.1 (Matrix)</h4><p>Given positive integers \(p\) and \(q\), a \(p\times q\) matrix \(A\) is a rectangular array of \(p\) rows and \(q\) columns, each entry being a number. The entry in row \(i\), column \(j\) is written \(a_{ij}\), \([A]_{ij}\) or \(A_{ij}\). Conversely, given numbers \(a_{ij}\) (\(1\le i\le p,\ 1\le j\le q\)) we write \([a_{ij}]\) or \([a_{ij}]_{p\times q}\) for the matrix with those entries.</p>
<p>The <strong>type</strong> or <strong>shape</strong> of \(A\) is \(p\times q\) — always <em>rows first, then columns</em>. \(A\) is a <em>real</em> matrix if all entries are real, an <em>integer</em> matrix if all are integers, etc.</p></div>
<div class="example"><h4>Example 1.2</h4><p>\[ A=\begin{pmatrix}0&1&2\\3&4&5\end{pmatrix},\quad B=\begin{pmatrix}\pi\\ e\end{pmatrix},\quad C=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix},\quad D=\begin{pmatrix}6\end{pmatrix}. \]</p>
<div class="working"><p>\(A\) is \(2\times 3\), \(B\) is \(2\times 1\), \(C\) is \(3\times 3\), \(D\) is \(1\times 1\).</p>
<p>The entry in row 1, column 3 of \(A\) is \(a_{13}=2\). Similarly \(b_{21}=e\), \(c_{33}=1\), \(d_{11}=6\).</p></div></div>
<p>Before doing arithmetic with a new kind of object we must say what it means for two of them to be equal.</p>
<div class="defn"><h4>Definition 1.3 (Matrix equality)</h4><p>A \(p\times q\) matrix \(A\) and an \(r\times s\) matrix \(B\) are equal, \(A=B\), precisely when \(p=r\), \(q=s\) and \(a_{ij}=b_{ij}\) for all \(1\le i\le p,\ 1\le j\le q\). That is: <strong>same shape and matching entries</strong>.</p></div>
<div class="example"><h4>Example 1.4</h4><p>\(\begin{pmatrix}1&2\\-20&-1\end{pmatrix}=\begin{pmatrix}1&2\\-20&-1\end{pmatrix}\), but \(\begin{pmatrix}1&2\\-20&-1\end{pmatrix}\ne\begin{pmatrix}2&2\\-20&-1\end{pmatrix}\) (an entry differs) and \(\begin{pmatrix}1&2\\-20&-1\end{pmatrix}\ne\begin{pmatrix}1&2&0\\-20&-1&0\end{pmatrix}\) (different shapes, even though the extra entries are zero).</p></div>
<div class="pitfall"><h4>Common mistake</h4><p>Writing the shape as columns \(\times\) rows. A matrix with 3 rows and 2 columns is \(3\times 2\). Getting this wrong ruins every "is this product defined?" question.</p></div>`
    },
    {
      id: "2.2",
      title: "Addition, subtraction, scalar multiples and the zero matrix",
      html: String.raw`<div class="defn"><h4>Definition 2.1 (Addition and subtraction)</h4><p>For two \(p\times q\) matrices \(A\) and \(B\),
\[ A+B=[a_{ij}+b_{ij}]_{p\times q},\qquad A-B=[a_{ij}-b_{ij}]_{p\times q}. \]
You add or subtract matching entries. If \(A\) and \(B\) have <strong>different shapes</strong>, \(A+B\) and \(A-B\) are <strong>undefined</strong>.</p></div>
<div class="example"><h4>Example 2.2</h4><p>Let \(A=\begin{pmatrix}0&1&2\\3&4&5\end{pmatrix}\), \(B=\begin{pmatrix}-1&6&3\\-2&0&0\end{pmatrix}\), \(C=\begin{pmatrix}0&1\\2&0\end{pmatrix}\).</p>
<div class="working"><p>\(A+C\) and \(B+C\) are undefined (\(2\times3\) versus \(2\times2\)).</p>
<p>\[ A+B=\begin{pmatrix}0+(-1)&1+6&2+3\\3+(-2)&4+0&5+0\end{pmatrix}=\begin{pmatrix}-1&7&5\\1&4&5\end{pmatrix},\qquad A-B=\begin{pmatrix}1&-5&-1\\5&4&5\end{pmatrix}, \]
and \(B-A=\begin{pmatrix}-1&5&1\\-5&-4&-5\end{pmatrix}=-(A-B)\).</p></div></div>
<div class="thm"><h4>Proposition 2.3</h4><p>If \(A+B\) is defined then \(A+B=B+A\).</p>
<p><em>Proof.</em> \(A+B=[a_{ij}+b_{ij}]=[b_{ij}+a_{ij}]=B+A\), using that addition of real numbers is commutative. \(\square\)</p></div>
<p>Two morals from this proof are used again and again (including in tutorial Q3, Q4): (1) properties of matrices are proved using properties of their entries; (2) the notation \([a_{ij}]\) makes such proofs short — you show the \(ij\)-th entries agree for every \(i,j\).</p>
<div class="defn"><h4>Definition 2.4 (Scalar multiplication)</h4><p>For a \(p\times q\) matrix \(A\) and a number (scalar) \(\lambda\), \(\lambda A=[\lambda a_{ij}]_{p\times q}\): multiply every entry by \(\lambda\).</p></div>
<div class="example"><h4>Example 2.5</h4><p>With \(A=\begin{pmatrix}0&1&2\\3&4&5\end{pmatrix}\): \(2A=\begin{pmatrix}0&2&4\\6&8&10\end{pmatrix}\), \(0A=\begin{pmatrix}0&0&0\\0&0&0\end{pmatrix}\), \((-1)A=\begin{pmatrix}0&-1&-2\\-3&-4&-5\end{pmatrix}\).</p></div>
<div class="defn"><h4>Definition 2.6 (Zero matrix, negative)</h4><p>The zero matrix \(0_{p\times q}\) is the \(p\times q\) matrix with every entry \(0\). We write \(-A\) for \((-1)A\); equivalently \(-A\) is the matrix \(B\) with \(A+B=0_{p\times q}\).</p></div>
<div class="pitfall"><h4>Common mistake</h4><p>Adding a scalar to a matrix, e.g. "\(B-3\)". This is not defined; to subtract 3 from the diagonal you must write \(B-3I_2\) (see the identity matrix, Section 2.5).</p></div>`
    },
    {
      id: "2.3",
      title: "Matrix multiplication",
      html: String.raw`<div class="defn"><h4>Definition 2.7 (Matrix multiplication)</h4><p>Let \(A\) be \(p\times q\) and \(B\) be \(r\times s\). The product \(AB\) is <strong>only defined if \(q=r\)</strong> (columns of \(A\) = rows of \(B\)). Then \(AB\) is the \(p\times s\) matrix \(M=[m_{ij}]\) with
\[ m_{ij}=\sum_{k=1}^{q} a_{ik}b_{kj}=a_{i1}b_{1j}+a_{i2}b_{2j}+\cdots+a_{iq}b_{qj}. \]
In words: the \(ij\)-th entry of \(AB\) is obtained by running along <strong>row \(i\) of \(A\)</strong> and down <strong>column \(j\) of \(B\)</strong>, multiplying matching entries and adding.</p></div>
<div class="method"><h4>Method: is the product defined, and what shape is it?</h4><ol>
<li>Write the shapes side by side: \((p\times q)(r\times s)\).</li>
<li>If the <em>inner</em> numbers agree (\(q=r\)) the product is defined; otherwise it is undefined — say so and give this reason.</li>
<li>The result has the <em>outer</em> numbers as its shape: \(p\times s\).</li>
<li>Compute each entry as (row \(i\) of the first) \(\cdot\) (column \(j\) of the second).</li>
</ol></div>
<div class="example"><h4>Example 2.8</h4><p>With \(A=\begin{pmatrix}0&1&2\\3&4&5\end{pmatrix}\) (\(2\times3\)), \(B=\begin{pmatrix}-1&6&3\\-2&0&0\end{pmatrix}\) (\(2\times3\)), \(C=\begin{pmatrix}0&1\\2&0\end{pmatrix}\) (\(2\times2\)), find all products that are defined.</p>
<div class="working"><p>\(AB\): \((2\times3)(2\times3)\), inner \(3\ne2\), undefined. Likewise \(AA\), \(BA\), \(BB\), \(AC\), \(BC\) are undefined.</p>
<p>\(CA\): \((2\times2)(2\times3)\), defined, shape \(2\times 3\):
\[ CA=\begin{pmatrix}0\cdot0+1\cdot3 & 0\cdot1+1\cdot4 & 0\cdot2+1\cdot5\\ 2\cdot0+0\cdot3 & 2\cdot1+0\cdot4 & 2\cdot2+0\cdot5\end{pmatrix}=\begin{pmatrix}3&4&5\\0&2&4\end{pmatrix}. \]</p>
<p>\(CB=\begin{pmatrix}0(-1)+1(-2)&0(6)+1(0)&0(3)+1(0)\\2(-1)+0(-2)&2(6)+0(0)&2(3)+0(0)\end{pmatrix}=\begin{pmatrix}-2&0&0\\-2&12&6\end{pmatrix}.\)</p>
<p>\(C^2=CC=\begin{pmatrix}0\cdot0+1\cdot2&0\cdot1+1\cdot0\\2\cdot0+0\cdot2&2\cdot1+0\cdot0\end{pmatrix}=\begin{pmatrix}2&0\\0&2\end{pmatrix}.\)</p></div></div>
<div class="pitfall"><h4>Common mistake</h4><p>Multiplying entry-by-entry. Matrix multiplication is row-times-column; entrywise multiplication is not what \(AB\) means. Also, only <em>square</em> matrices can be squared: \(A^2\) is undefined if \(A\) is not square.</p></div>
<div class="aside"><h4>Remark (non-examinable in the notes)</h4><p>If you know dot products: \(m_{ij}\) is the dot product of row \(i\) of \(A\) (turned into a column) with column \(j\) of \(B\).</p></div>`
    },
    {
      id: "2.4",
      title: "Properties of matrix arithmetic",
      html: String.raw`<p>Not all rules of ordinary arithmetic survive for matrices. Two important failures:</p>
<div class="example"><h4>Example 3.1 (multiplication is not commutative)</h4><p>\(A=\begin{pmatrix}1&2\\3&4\end{pmatrix}\), \(B=\begin{pmatrix}0&1\\1&0\end{pmatrix}\).</p>
<div class="working"><p>\(AB=\begin{pmatrix}1(0)+2(1)&1(1)+2(0)\\3(0)+4(1)&3(1)+4(0)\end{pmatrix}=\begin{pmatrix}2&1\\4&3\end{pmatrix}\), but \(BA=\begin{pmatrix}0(1)+1(3)&0(2)+1(4)\\1(1)+0(3)&1(2)+0(4)\end{pmatrix}=\begin{pmatrix}3&4\\1&2\end{pmatrix}\). So \(AB\ne BA\); this is the typical situation, not a fluke.</p></div></div>
<div class="example"><h4>Example 3.2 (multiplication is not cancellative)</h4><p>\(A=\begin{pmatrix}1&2\\3&6\end{pmatrix}\), \(B=\begin{pmatrix}2&4\\-1&-2\end{pmatrix}\), \(C=0_{2\times2}\).</p>
<div class="working"><p>\(AB=\begin{pmatrix}2-2&4-4\\6-6&12-12\end{pmatrix}=0_{2\times 2}=AC\), yet \(B\ne C\). We cannot "cancel" \(A\) because, as Section 2.6 shows, this \(A\) has no inverse.</p></div></div>
<div class="pitfall"><h4>Warning (memorise)</h4><p>1. Order matters: even when \(AB\) and \(BA\) are both defined they are usually <strong>not equal</strong>. So \((A+B)^2=A^2+AB+BA+B^2\), not \(A^2+2AB+B^2\).<br>2. \(AB=AC\) does <strong>not</strong> in general imply \(B=C\). (It does if \(A\) is invertible — tutorial Q15.) Also \(AB=0\) does not force \(A=0\) or \(B=0\) (tutorial Q5).</p></div>
<div class="thm"><h4>Proposition 3.3 (Properties of matrix algebra)</h4><p>For real matrices \(A,B,C\) and \(\lambda\in\mathbb{R}\), whenever the sums and products are defined:</p><ol>
<li>\((A+B)+C=A+(B+C)\);</li>
<li>\((AB)C=A(BC)\) (associativity, so \(ABC\) is unambiguous);</li>
<li>\(\lambda(A+B)=\lambda A+\lambda B\);</li>
<li>\(A(B+C)=AB+AC\) and \((A+B)C=AC+BC\) (distributivity);</li>
<li>\(A+B=B+A\);</li>
<li>\(A(\lambda B)=\lambda(AB)\).</li></ol></div>
<div class="example"><h4>Proof of \(A(B+C)=AB+AC\) (model for entrywise proofs)</h4><p>Let \(A=[a_{ij}]_{p\times q}\), \(B=[b_{ij}]_{q\times r}\), \(C=[c_{ij}]_{q\times r}\).</p>
<div class="working"><p>The \(ij\)-th entry of \(A(B+C)\) is
\[ \sum_{k=1}^{q}a_{ik}(b_{kj}+c_{kj})=\sum_{k=1}^{q}(a_{ik}b_{kj}+a_{ik}c_{kj})=\sum_{k=1}^{q}a_{ik}b_{kj}+\sum_{k=1}^{q}a_{ik}c_{kj}, \]
which is the \(ij\)-th entry of \(AB\) plus the \(ij\)-th entry of \(AC\). Since this holds for every \(i,j\) (and both sides are \(p\times r\)), \(A(B+C)=AB+AC\). \(\square\)</p></div></div>
<div class="method"><h4>Method: proving a matrix identity</h4><ol>
<li>Name the entries: \(A=[a_{ij}]\) etc., and state the shapes.</li>
<li>Write the \(ij\)-th entry of the left side using the definitions (sum formula for products).</li>
<li>Rearrange using real-number algebra.</li>
<li>Recognise the result as the \(ij\)-th entry of the right side; conclude the matrices are equal (same shape, all entries equal).</li></ol></div>`
    },
    {
      id: "2.5",
      title: "Special matrices: transpose, identity, diagonal, symmetric",
      html: String.raw`<div class="defn"><h4>Definition 4.1 (Leading diagonal, transpose)</h4><p>The <strong>leading diagonal</strong> of a \(p\times q\) matrix \(A\) consists of \(a_{11},a_{22},\dots,a_{rr}\), \(r=\min(p,q)\): start top-left and go diagonally down-right.</p>
<p>The <strong>transpose</strong> of \(A\) is the \(q\times p\) matrix \(A^T=[a_{ji}]_{q\times p}\), i.e. \((A^T)_{ij}=a_{ji}\). Row \(i\) of \(A\) becomes column \(i\) of \(A^T\) — "flip in the leading diagonal".</p></div>
<div class="example"><h4>Example 4.2</h4><p>\(A=\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}\), \(B=\begin{pmatrix}-8&12&\pi\\e&21&57\\-1&143&13\end{pmatrix}\).</p>
<div class="working"><p>Leading diagonal of \(A\): \(1,5\); of \(B\): \(-8,21,13\).</p>
<p>\(A^T=\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}\) (\(3\times 2\)), \(B^T=\begin{pmatrix}-8&e&-1\\12&21&143\\\pi&57&13\end{pmatrix}\).</p></div></div>
<div class="thm"><h4>Useful transpose facts (tutorial Q2)</h4><p>\((A^T)^T=A\), \((A+B)^T=A^T+B^T\), and \((AB)^T=B^TA^T\) — note the <strong>reversed order</strong>.</p></div>
<div class="defn"><h4>Definition 4.3 (Square matrix)</h4><p>A \(p\times q\) matrix is square if \(p=q\).</p></div>
<div class="defn"><h4>Definition 4.5 (Identity matrix)</h4><p>\(I_p\) is the \(p\times p\) matrix with \(1\)s on the leading diagonal and \(0\)s elsewhere: its \(ij\)-th entry is \(\delta_{ij}=1\) if \(i=j\) and \(0\) otherwise. E.g. \(I_2=\begin{pmatrix}1&0\\0&1\end{pmatrix}\), \(I_3=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}\).</p></div>
<div class="thm"><h4>Proposition 4.7</h4><p>If \(A\) is \(p\times q\) then \(I_pA=A\) and \(AI_q=A\).</p>
<p><em>Proof (one side).</em> The \(ij\)-th entry of \(I_pA\) is \(\sum_{k=1}^{p}\delta_{ik}a_{kj}\). Every \(\delta_{ik}\) is \(0\) except \(\delta_{ii}=1\), so the sum is \(a_{ij}\). Hence \(I_pA=A\). \(\square\)</p></div>
<div class="thm"><h4>Proposition 4.8 (Uniqueness of identity; proof non-examinable, but it is tutorial Q14)</h4><p>The only matrix \(X\) with \(XA=A\) for <em>all</em> \(p\times q\) matrices \(A\) is \(X=I_p\). (For <em>some</em> \(A\) other \(X\) work, e.g. \(A=0\).)</p></div>
<div class="defn"><h4>Definition 4.9 (Diagonal and symmetric)</h4><p>A square matrix is <strong>diagonal</strong> if \(a_{ij}=0\) whenever \(i\ne j\) (diagonal entries may be anything, including 0). A square matrix is <strong>symmetric</strong> if \(A^T=A\), i.e. \(a_{ij}=a_{ji}\) for all \(i,j\).</p></div>
<div class="example"><h4>Example 4.10</h4><div class="working"><p>\(\begin{pmatrix}1&2&3\\2&3&4\end{pmatrix}\) is not square, so neither diagonal nor symmetric.</p>
<p>\(\begin{pmatrix}1&2&3\\2&3&4\\3&5&5\end{pmatrix}\) is square but not symmetric (\(b_{23}=4\ne5=b_{32}\)) and not diagonal.</p>
<p>\(\begin{pmatrix}1&2&3\\2&3&4\\3&4&5\end{pmatrix}\) is symmetric. \(\begin{pmatrix}1&0&0\\0&2&0\\0&0&0\end{pmatrix}\) is diagonal and symmetric — every diagonal matrix is symmetric. \(I_p\) and \(0_{p\times p}\) are both diagonal and symmetric.</p></div></div>
<div class="aside"><h4>Not in the notes, but used in Dec 2025 Q2(d)</h4><p>A square matrix is <strong>lower triangular</strong> if every entry above the leading diagonal is \(0\) (\(x_{ij}=0\) for \(i \lt j\)), and <strong>upper triangular</strong> if every entry below it is 0. The paper defines this for you; its determinant is the product of the diagonal entries (see Section 2.8).</p></div>`
    },
    {
      id: "2.6",
      title: "Matrix inverses",
      html: String.raw`<p>To "divide" by a matrix we multiply by its inverse, just as \(x/y=x\,y^{-1}\). Because \(AB\ne BA\) in general we must be careful which side we multiply on.</p>
<div class="defn"><h4>Definition 5.1 (Inverse)</h4><p>For a square \(n\times n\) matrix \(A\), an inverse is a matrix \(A^{-1}\) with \(AA^{-1}=A^{-1}A=I_n\). If an inverse exists it is unique, and \(A\) is called <strong>invertible</strong>. Only square matrices can have inverses.</p></div>
<div class="example"><h4>Example 5.2</h4><p>\(A=\begin{pmatrix}1&2\\3&4\end{pmatrix}\) has inverse \(A^{-1}=\begin{pmatrix}-2&1\\ \tfrac32&-\tfrac12\end{pmatrix}\).</p>
<div class="working"><p>\(AA^{-1}=\begin{pmatrix}1(-2)+2(\tfrac32)&1(1)+2(-\tfrac12)\\3(-2)+4(\tfrac32)&3(1)+4(-\tfrac12)\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}\), and similarly \(A^{-1}A=I_2\).</p>
<p>By contrast \(0_{2\times2}\) has no inverse, since \(0_{2\times 2}C=0_{2\times2}\ne I_2\) for every \(C\).</p></div></div>
<div class="thm"><h4>Proposition 5.3 (Inverting a \(2\times2\) matrix)</h4><p>\(A=\begin{pmatrix}a&b\\c&d\end{pmatrix}\) has an inverse precisely when \(ad-bc\ne0\), and then
\[ A^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}. \]</p>
<p><em>Check.</em> \(\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}=\begin{pmatrix}ad-bc&-ab+ba\\cd-dc&-cb+da\end{pmatrix}=(ad-bc)I_2\), so dividing by \(ad-bc\) gives \(I_2\). Similarly on the other side.</p></div>
<div class="method"><h4>Recipe: \(2\times2\) inverse</h4><ol>
<li>Compute \(ad-bc\). If it is \(0\), the matrix is not invertible — stop.</li>
<li><strong>Swap</strong> the two diagonal entries \(a\leftrightarrow d\).</li>
<li><strong>Negate</strong> the two off-diagonal entries \(b,c\) (do not swap them).</li>
<li>Multiply by \(\frac{1}{ad-bc}\).</li>
<li>Check quickly that \(AA^{-1}=I_2\) (costs 20 seconds, catches sign errors).</li></ol></div>
<div class="example"><h4>Example 5.4</h4><p>\(M=\begin{pmatrix}7&1\\-9&-1\end{pmatrix}\).</p>
<div class="working"><p>\(ad-bc=7(-1)-(-9)(1)=2\ne0\), so \(M^{-1}=\frac12\begin{pmatrix}-1&-1\\9&7\end{pmatrix}\).</p>
<p>Check: \(\begin{pmatrix}7&1\\-9&-1\end{pmatrix}\begin{pmatrix}-1&-1\\9&7\end{pmatrix}=\begin{pmatrix}2&0\\0&2\end{pmatrix}\), and \(\frac12\) of that is \(I_2\).</p>
<p>For \(A=\begin{pmatrix}1&2\\3&6\end{pmatrix}\) (Example 3.2), \(ad-bc=6-6=0\): no inverse. That is exactly why we could not cancel \(A\) there.</p></div></div>
<div class="pitfall"><h4>Common mistakes</h4><p>Swapping \(b\) and \(c\) instead of negating them; forgetting the factor \(\frac{1}{ad-bc}\); using \(ad+bc\). Also: \((AB)^{-1}=B^{-1}A^{-1}\) (reversed order), not \(A^{-1}B^{-1}\).</p></div>
<div class="aside"><h4>Remarks</h4><p>(Non-examinable) If \(A,C\) are square and \(AC=I_n\) then automatically \(CA=I_n\). The formula in Prop 5.3 can be derived by solving \(\begin{pmatrix}x&y\\z&t\end{pmatrix}\begin{pmatrix}a&b\\c&d\end{pmatrix}=I_2\), four equations in four unknowns. In MT1002 you only need to invert \(2\times2\) matrices.</p></div>`
    },
    {
      id: "2.7",
      title: "Solving systems of equations",
      html: String.raw`<p>The system
\[ ax+by=u,\qquad cx+dy=v \]
can be written as a single matrix equation, because \(\begin{pmatrix}ax+by\\cx+dy\end{pmatrix}=\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}\):
\[ A\mathbf{x}=\mathbf{u},\qquad A=\begin{pmatrix}a&b\\c&d\end{pmatrix},\ \mathbf{x}=\begin{pmatrix}x\\y\end{pmatrix},\ \mathbf{u}=\begin{pmatrix}u\\v\end{pmatrix}. \]
If \(A\) is invertible, multiply both sides <strong>on the left</strong> by \(A^{-1}\):
\[ A^{-1}(A\mathbf{x})=(A^{-1}A)\mathbf{x}=I_2\mathbf{x}=\mathbf{x}=A^{-1}\mathbf{u}. \]</p>
<div class="method"><h4>Method (the exam's "hence solve")</h4><ol>
<li>Read off the coefficient matrix \(A\) (row 1 = coefficients of equation 1, in the order \(x,y\)), and \(\mathbf{u}\).</li>
<li>Find \(A^{-1}\) by Prop 5.3 (often done in the previous part).</li>
<li>Compute \(\begin{pmatrix}x\\y\end{pmatrix}=A^{-1}\mathbf{u}\) — the inverse goes on the <strong>left</strong> of \(\mathbf{u}\).</li>
<li>Substitute back into both original equations to check.</li></ol></div>
<div class="example"><h4>Example 5.5</h4><p>Solve \(3x+7y=7,\ 2x+4y=3\).</p>
<div class="working"><p>\(\begin{pmatrix}3&7\\2&4\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}7\\3\end{pmatrix}\). Here \(ad-bc=12-14=-2\), so \(\begin{pmatrix}3&7\\2&4\end{pmatrix}^{-1}=-\frac12\begin{pmatrix}4&-7\\-2&3\end{pmatrix}\).</p>
<p>\(\begin{pmatrix}x\\y\end{pmatrix}=-\frac12\begin{pmatrix}4&-7\\-2&3\end{pmatrix}\begin{pmatrix}7\\3\end{pmatrix}=-\frac12\begin{pmatrix}28-21\\-14+9\end{pmatrix}=-\frac12\begin{pmatrix}7\\-5\end{pmatrix}\), so \(x=-\tfrac72,\ y=\tfrac52\).</p>
<p>Check: \(3(-\tfrac72)+7(\tfrac52)=-\tfrac{21}{2}+\tfrac{35}{2}=7\) and \(2(-\tfrac72)+4(\tfrac52)=-7+10=3\).</p></div></div>
<p>Tip from the example: keep the scalar \(\frac{1}{ad-bc}\) outside until the end — it keeps the arithmetic in integers.</p>
<div class="aside"><h4>Remark</h4><p>This is not faster than elimination for one system, but once \(A^{-1}\) is known, \(\mathbf{x}=A^{-1}\mathbf{u}\) is immediate for any right-hand side \(\mathbf{u}\) (tutorial Q7(b),(c)). It also illustrates "cancelling" an invertible matrix, the idea behind tutorial Q15 and May 2025 Q2(d).</p></div>`
    },
    {
      id: "2.8",
      title: "Determinants",
      html: String.raw`<div class="defn"><h4>Definition 6.1 (\(2\times2\) determinant)</h4><p>\(\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc.\)</p></div>
<div class="defn"><h4>Definition 6.2 (\(3\times3\) determinant)</h4><p>\[ \begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix}=a\begin{vmatrix}e&f\\h&i\end{vmatrix}-b\begin{vmatrix}d&f\\g&i\end{vmatrix}+c\begin{vmatrix}d&e\\g&h\end{vmatrix}=a(ei-fh)-b(di-fg)+c(dh-eg). \]</p>
<p>Remember the middle form: each entry of the top row times the \(2\times2\) determinant left when you delete that entry's row and column, with signs \(+,-,+\).</p></div>
<div class="example"><h4>Example 6.3</h4><p>Compute \(\begin{vmatrix}1&2&3\\4&5&6\\7&8&9\end{vmatrix}\).</p>
<div class="working"><p>\(=1\begin{vmatrix}5&6\\8&9\end{vmatrix}-2\begin{vmatrix}4&6\\7&9\end{vmatrix}+3\begin{vmatrix}4&5\\7&8\end{vmatrix}\).</p>
<p>\(\begin{vmatrix}5&6\\8&9\end{vmatrix}=45-48=-3\), \(\begin{vmatrix}4&6\\7&9\end{vmatrix}=36-42=-6\), \(\begin{vmatrix}4&5\\7&8\end{vmatrix}=32-35=-3\).</p>
<p>So the determinant is \(1(-3)-2(-6)+3(-3)=-3+12-9=0\). (The printed notes give the first minor as \(-9\) and the answer \(-6\); that is an arithmetic slip — \(5\cdot9-6\cdot8=-3\), and the correct value is \(0\). Consistent with this, the matrix is not invertible: row 3 \(=2\times\) row 2 \(-\) row 1.)</p></div></div>
<div class="thm"><h4>Proposition 6.4 (Determinants and invertibility)</h4><p>A square matrix \(A\) is invertible <strong>if and only if</strong> \(\det(A)\ne0\).</p></div>
<div class="method"><h4>Method: "for which values of \(t\) is the matrix (not) invertible?"</h4><ol>
<li>Compute the determinant as a polynomial in the parameter.</li>
<li>Factorise and solve \(\det=0\).</li>
<li>Not invertible exactly at those roots; invertible for all other values.</li></ol></div>
<div class="pitfall"><h4>Common mistakes</h4><p>Forgetting the minus sign on the middle term of a \(3\times3\) determinant. Using the wrong minor (you delete the <em>row and column</em> of the entry). Mixing up \(ad-bc\) with \(ac-bd\).</p></div>
<div class="thm"><h4>Useful facts (proved for \(2\times 2\) in tutorial Q12)</h4><p>\(\det(AB)=\det(A)\det(B)\), \(\det(A^{-1})=1/\det(A)\), \(\det(A^T)=\det(A)\). The determinant of a triangular (or diagonal) matrix is the product of the leading-diagonal entries (Dec 2025 Q2(d)).</p></div>
<div class="aside"><h4>Remark (non-examinable): larger determinants</h4><p>For \(n\times n\) matrices the determinant is defined in the same way, breaking it into \(n\) determinants of size \((n-1)\times(n-1)\). Even the \(2\times2\) formula fits this: with \(\det(x)=x\) for a \(1\times1\) matrix, \(\begin{vmatrix}a&b\\c&d\end{vmatrix}=a\det(d)-b\det(c)\).</p></div>
<h4>Geometric meaning</h4>
<p>Form the parallelogram with vertices \((0,0),(a,c),(b,d),(a+b,c+d)\). It sits inside the rectangle \([0,a+b]\times[0,c+d]\) of area \((a+b)(c+d)\). Removing two triangles of total area \(ac\), two of total area \(bd\) and two rectangles of total area \(2bc\) leaves
\[ (a+b)(c+d)-ac-bd-2bc=ad-bc. \]
So \(\det\) is the <strong>signed area</strong> of the parallelogram spanned by the columns \((a,c)\) and \((b,d)\); the sign records orientation. A \(2\times2\) matrix is invertible iff this parallelogram has non-zero area. For \(3\times3\) matrices the determinant is the signed volume of the parallelepiped spanned by the columns.</p>`
    },
    {
      id: "2.9",
      title: "Geometry and transformations (non-examinable)",
      html: String.raw`<p>This chapter of the notes is non-examinable, but it explains <em>why</em> the definitions are as they are.</p>
<p>The <strong>linear transformation</strong> \(T\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}3x+y\\x+2y\end{pmatrix}\) can be written \(T\begin{pmatrix}x\\y\end{pmatrix}=M_T\begin{pmatrix}x\\y\end{pmatrix}\) with \(M_T=\begin{pmatrix}3&1\\1&2\end{pmatrix}\). It sends the unit square with corners \((0,0),(1,0),(0,1),(1,1)\) to the parallelogram with corners \((0,0),(3,1),(1,2),(4,3)\) — the columns of \(M_T\) are the images of \((1,0)\) and \((0,1)\).</p>
<h4>Why matrix multiplication is row-times-column</h4>
<p>Let \(S\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}2x-y\\-7x+2y\end{pmatrix}\), \(M_S=\begin{pmatrix}2&-1\\-7&2\end{pmatrix}\). Then
\[ (S\circ T)\begin{pmatrix}x\\y\end{pmatrix}=S\begin{pmatrix}3x+y\\x+2y\end{pmatrix}=\begin{pmatrix}2(3x+y)-(x+2y)\\-7(3x+y)+2(x+2y)\end{pmatrix}=\begin{pmatrix}5x\\-19x-3y\end{pmatrix}, \]
and \(M_SM_T=\begin{pmatrix}2(3)+(-1)(1)&2(1)+(-1)(2)\\-7(3)+2(1)&-7(1)+2(2)\end{pmatrix}=\begin{pmatrix}5&0\\-19&-3\end{pmatrix}\). So \(M_SM_T=M_{S\circ T}\): <strong>matrix multiplication is composition of linear maps</strong>. This is also why order matters — doing \(T\) then \(S\) is generally different from \(S\) then \(T\).</p>
<h4>Why determinants detect invertibility</h4>
<p>\(\det M_T=3(2)-1(1)=5\) is the area of the image of the unit square, and since \(T\) is linear it scales the area of <em>every</em> region by \(\det M_T\). If \(M_U^{-1}\) exists then \(V(\mathbf{x})=M_U^{-1}\mathbf{x}\) is an inverse function for \(U\). If \(\det M_U=0\), \(U\) squashes the plane flat, so distinct points map to the same point; \(U\) is not injective and has no inverse function, hence \(M_U^{-1}\) cannot exist.</p>`
    },
    {
      id: "2.10",
      title: "Rotation and reflection matrices",
      html: String.raw`<p>Two important transformations of the plane are rotations about the origin and reflections in lines through the origin. Both are found by writing a point in polar form
\[ \begin{pmatrix}\alpha\\\beta\end{pmatrix}=r\begin{pmatrix}\cos\phi\\\sin\phi\end{pmatrix},\qquad r=\sqrt{\alpha^2+\beta^2}, \]
where \(\phi\) is the anticlockwise angle from the positive \(x\)-axis.</p>
<h4>Rotation</h4>
<p>Rotating anticlockwise by \(\theta\) keeps \(r\) and changes the angle to \(\phi+\theta\), so we need \(A=\begin{pmatrix}a&b\\c&d\end{pmatrix}\) with
\[ r\begin{pmatrix}a\cos\phi+b\sin\phi\\c\cos\phi+d\sin\phi\end{pmatrix}=r\begin{pmatrix}\cos(\phi+\theta)\\\sin(\phi+\theta)\end{pmatrix}=r\begin{pmatrix}\cos\phi\cos\theta-\sin\phi\sin\theta\\\cos\phi\sin\theta+\sin\phi\cos\theta\end{pmatrix}. \]
Comparing coefficients of \(\cos\phi\) and \(\sin\phi\) (for \(r\ne0\)): \(a=\cos\theta,\ b=-\sin\theta,\ c=\sin\theta,\ d=\cos\theta\).</p>
<div class="thm"><h4>Proposition 8.1 (Rotation matrix)</h4><p>The matrix rotating points anticlockwise about the origin by \(\theta\) is
\[ \begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}. \]
(For \(r=0\) the origin is fixed by any matrix, so nothing is lost.) Its determinant is \(\cos^2\theta+\sin^2\theta=1\): rotations preserve area and orientation.</p></div>
<h4>Reflection</h4>
<p>Let \(L_\psi\) be the line through the origin at angle \(\psi\) to the positive \(x\)-axis. The angle from the point to the line is \(\psi-\phi\), and by "angle of incidence = angle of reflection" the reflected point is at angle \(\psi+(\psi-\phi)=2\psi-\phi\). Expanding \(r(\cos(2\psi-\phi),\sin(2\psi-\phi))\) with the subtraction formulae and comparing coefficients gives:</p>
<div class="thm"><h4>Proposition 8.2 (Reflection matrix)</h4><p>The matrix reflecting points in the line \(L_\psi\) through the origin at angle \(\psi\) to the positive \(x\)-axis is
\[ \begin{pmatrix}\cos2\psi&\sin2\psi\\\sin2\psi&-\cos2\psi\end{pmatrix}. \]
Its determinant is \(-\cos^2 2\psi-\sin^2 2\psi=-1\): area preserved, orientation reversed.</p></div>
<div class="example"><h4>Examples</h4><div class="working"><p>Rotation by \(\frac{\pi}{2}\): \(\begin{pmatrix}0&-1\\1&0\end{pmatrix}\); it sends \((1,0)\mapsto(0,1)\).</p>
<p>Reflection in \(y=x\) (\(\psi=\frac{\pi}{4}\), \(2\psi=\frac{\pi}{2}\)): \(\begin{pmatrix}0&1\\1&0\end{pmatrix}\); it swaps coordinates, \((3,1)\mapsto(1,3)\).</p>
<p>Reflection in the \(x\)-axis (\(\psi=0\)): \(\begin{pmatrix}1&0\\0&-1\end{pmatrix}\).</p></div></div>
<div class="pitfall"><h4>Common mistake</h4><p>In the reflection matrix the angle is \(2\psi\), not \(\psi\); and the minus sign is on the bottom-right entry (for rotation it is on the top-right entry).</p></div>`
    }
  ],
  formulas: [
    { name: "Matrix product entry", tex: String.raw`(AB)_{ij}=\sum_{k=1}^{q} a_{ik}b_{kj}\quad (A\ p\times q,\ B\ q\times s \Rightarrow AB\ p\times s)` },
    { name: "Sum / scalar multiple", tex: String.raw`A\pm B=[a_{ij}\pm b_{ij}],\qquad \lambda A=[\lambda a_{ij}]` },
    { name: "Transpose", tex: String.raw`(A^T)_{ij}=a_{ji},\qquad (AB)^T=B^TA^T` },
    { name: "Identity", tex: String.raw`I_pA=A=AI_q\quad (A\ p\times q)` },
    { name: "Inverse of a 2x2 matrix", tex: String.raw`\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix},\quad ad-bc\ne 0` },
    { name: "Solving a linear system", tex: String.raw`A\mathbf{x}=\mathbf{u}\ \Rightarrow\ \mathbf{x}=A^{-1}\mathbf{u}` },
    { name: "2x2 determinant", tex: String.raw`\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc` },
    { name: "3x3 determinant", tex: String.raw`\begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix}=a(ei-fh)-b(di-fg)+c(dh-eg)` },
    { name: "Invertibility test", tex: String.raw`A \text{ invertible} \iff \det A\ne 0` },
    { name: "Determinant rules", tex: String.raw`\det(AB)=\det A\,\det B,\quad \det(A^{-1})=\frac{1}{\det A},\quad \det(A^T)=\det A` },
    { name: "Rotation by angle theta", tex: String.raw`\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}` },
    { name: "Reflection in line at angle psi", tex: String.raw`\begin{pmatrix}\cos2\psi&\sin2\psi\\\sin2\psi&-\cos2\psi\end{pmatrix}` }
  ],
  flashcards: [
    { front: String.raw`What is the shape of a matrix with 3 rows and 2 columns?`, back: String.raw`\(3\times 2\) — rows first, then columns.` },
    { front: String.raw`When are two matrices equal?`, back: String.raw`When they have the same shape and all corresponding entries are equal.` },
    { front: String.raw`When is \(A+B\) defined?`, back: String.raw`Only when \(A\) and \(B\) have the same shape; then add matching entries.` },
    { front: String.raw`When is \(AB\) defined, and what is its shape?`, back: String.raw`\(A\) is \(p\times q\), \(B\) is \(r\times s\): defined iff \(q=r\) (inner numbers match); \(AB\) is \(p\times s\) (outer numbers).` },
    { front: String.raw`Formula for the \(ij\)-th entry of \(AB\)?`, back: String.raw`\(\sum_k a_{ik}b_{kj}\): row \(i\) of \(A\) times column \(j\) of \(B\).` },
    { front: String.raw`Is \(AB=BA\) in general?`, back: String.raw`No. Matrix multiplication is not commutative, even when both products are defined.` },
    { front: String.raw`Does \(AB=AC\) imply \(B=C\)?`, back: String.raw`Not in general (e.g. \(A=\begin{pmatrix}1&2\\3&6\end{pmatrix}\)). It does if \(A\) is invertible: multiply on the left by \(A^{-1}\).` },
    { front: String.raw`Give two non-zero \(2\times2\) matrices with \(AB=0\).`, back: String.raw`\(A=\begin{pmatrix}1&0\\0&0\end{pmatrix}\), \(B=\begin{pmatrix}0&0\\0&1\end{pmatrix}\).` },
    { front: String.raw`List the rules of matrix algebra that DO hold.`, back: String.raw`\((A+B)+C=A+(B+C)\), \((AB)C=A(BC)\), \(\lambda(A+B)=\lambda A+\lambda B\), \(A(B+C)=AB+AC\), \((A+B)C=AC+BC\), \(A+B=B+A\), \(A(\lambda B)=\lambda AB\).` },
    { front: String.raw`Define the transpose \(A^T\). What shape is it?`, back: String.raw`\((A^T)_{ij}=a_{ji}\); rows become columns. If \(A\) is \(p\times q\), \(A^T\) is \(q\times p\).` },
    { front: String.raw`\((AB)^T=\ ?\)`, back: String.raw`\(B^TA^T\) (order reversed).` },
    { front: String.raw`What is the leading diagonal?`, back: String.raw`The entries \(a_{11},a_{22},\dots,a_{rr}\) with \(r=\min(p,q)\), from top-left going down-right.` },
    { front: String.raw`Define the identity matrix \(I_p\) and its key property.`, back: String.raw`\(p\times p\), 1s on the leading diagonal, 0s elsewhere. \(I_pA=A\) and \(AI_q=A\) for \(A\) of shape \(p\times q\).` },
    { front: String.raw`Diagonal matrix? Symmetric matrix?`, back: String.raw`Diagonal: square with \(a_{ij}=0\) for \(i\ne j\). Symmetric: square with \(A^T=A\), i.e. \(a_{ij}=a_{ji}\). Every diagonal matrix is symmetric.` },
    { front: String.raw`Definition of the inverse of a square matrix \(A\).`, back: String.raw`A matrix \(A^{-1}\) with \(AA^{-1}=A^{-1}A=I_n\). It is unique if it exists.` },
    { front: String.raw`Inverse of \(\begin{pmatrix}a&b\\c&d\end{pmatrix}\)?`, back: String.raw`\(\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}\), provided \(ad-bc\ne0\). Swap the diagonal, negate the off-diagonal, divide by the determinant.` },
    { front: String.raw`How do you solve \(ax+by=u,\ cx+dy=v\) with matrices?`, back: String.raw`Write \(A\mathbf{x}=\mathbf{u}\) with \(A=\begin{pmatrix}a&b\\c&d\end{pmatrix}\); then \(\mathbf{x}=A^{-1}\mathbf{u}\) (inverse on the LEFT).` },
    { front: String.raw`\(3\times3\) determinant formula (expand along the top row)?`, back: String.raw`\(a(ei-fh)-b(di-fg)+c(dh-eg)\); signs \(+,-,+\); each minor deletes that entry's row and column.` },
    { front: String.raw`When is a square matrix invertible?`, back: String.raw`If and only if \(\det A\ne 0\).` },
    { front: String.raw`\(\det(AB)\), \(\det(A^{-1})\), \(\det(A^T)\)?`, back: String.raw`\(\det A\det B\); \(1/\det A\); \(\det A\).` },
    { front: String.raw`Determinant of a lower (or upper) triangular \(3\times3\) matrix?`, back: String.raw`The product of the leading-diagonal entries, \(x_{11}x_{22}x_{33}\).` },
    { front: String.raw`Geometric meaning of \(\begin{vmatrix}a&b\\c&d\end{vmatrix}\)?`, back: String.raw`The signed area of the parallelogram spanned by \((a,c)\) and \((b,d)\) (the columns); the factor by which the transformation scales areas.` },
    { front: String.raw`Why is matrix multiplication defined row-by-column?`, back: String.raw`So that \(M_SM_T=M_{S\circ T}\): the product matches composition of linear transformations.` },
    { front: String.raw`Matrix of anticlockwise rotation by \(\theta\)?`, back: String.raw`\(\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}\)` },
    { front: String.raw`Matrix of reflection in the line through the origin at angle \(\psi\)?`, back: String.raw`\(\begin{pmatrix}\cos2\psi&\sin2\psi\\\sin2\psi&-\cos2\psi\end{pmatrix}\)` },
    { front: String.raw`Is \(B-3\) meaningful for a matrix \(B\)? What should you write?`, back: String.raw`No — you cannot add a scalar to a matrix. Write \(B-3I\), which subtracts 3 from each diagonal entry.` }
  ],
  questions: [
    // ---------------- Tutorial Q1 ----------------
    ...(function () {
      const stem = String.raw`<p>You are given the following five matrices:
\[ A=\begin{pmatrix}1&2\\-3&4\end{pmatrix},\quad B=\begin{pmatrix}2&1\\0&3\\-1&1\end{pmatrix},\quad C=\begin{pmatrix}1&0\\1&2\end{pmatrix}, \]
\[ D=\begin{pmatrix}1&5&2\\-1&0&1\\3&2&4\end{pmatrix},\quad E=\begin{pmatrix}6&1&3\\-1&1&2\\4&1&3\end{pmatrix}. \]
Decide if the following matrices are defined, and evaluate those that are.</p>`;
      const shapes = String.raw`Shapes: \(A\) is \(2\times2\), \(B\) is \(3\times2\), \(C\) is \(2\times2\), \(D\) and \(E\) are \(3\times3\).`;
      const mk = (p, prompt, sol, ans, sec, diff) => ({
        id: "mat-t1" + p, kind: "tutorial", source: "Tutorial Q1(" + p + ")", paper: null, qnum: null, part: null, marks: null,
        section: sec, difficulty: diff || 1, stem: stem, prompt: prompt,
        hints: [String.raw`Write down the shapes of the matrices involved first.`, sec === "2.3" ? String.raw`A product \((p\times q)(r\times s)\) needs \(q=r\); the result is \(p\times s\). Entry \(ij\) = row \(i\) of the first times column \(j\) of the second.` : String.raw`Sums and differences need identical shapes; scalar multiples multiply every entry.`],
        solution: "<p>" + shapes + "</p>" + sol, answer: ans
      });
      return [
        mk("a", String.raw`\(A+B\)`, String.raw`<p>\(A\) is \(2\times2\) and \(B\) is \(3\times2\). They have different shapes, so \(A+B\) is <strong>not defined</strong>.</p>`, String.raw`Not defined (shapes \(2\times2\) and \(3\times2\) differ).`, "2.2"),
        mk("b", String.raw`\(2A+C\)`, String.raw`<p>Both are \(2\times2\), so it is defined.
\[ 2A+C=\begin{pmatrix}2&4\\-6&8\end{pmatrix}+\begin{pmatrix}1&0\\1&2\end{pmatrix}=\begin{pmatrix}3&4\\-5&10\end{pmatrix}. \]</p>`, String.raw`\(\begin{pmatrix}3&4\\-5&10\end{pmatrix}\)`, "2.2"),
        mk("c", String.raw`\(B-B\)`, String.raw`<p>Defined (same shape). Every entry is \(b_{ij}-b_{ij}=0\), so \(B-B=0_{3\times2}=\begin{pmatrix}0&0\\0&0\\0&0\end{pmatrix}\).</p>`, String.raw`\(0_{3\times 2}\)`, "2.2"),
        mk("d", String.raw`\(AB\)`, String.raw`<p>\(A\) is \(2\times2\), \(B\) is \(3\times2\). The number of columns of \(A\) (2) is not the number of rows of \(B\) (3), so \(AB\) is <strong>not defined</strong>.</p>`, String.raw`Not defined (\(2\ne3\)).`, "2.3"),
        mk("e", String.raw`\(BA\)`, String.raw`<p>\((3\times2)(2\times2)\): defined, result \(3\times2\).
\[ BA=\begin{pmatrix}2(1)+1(-3)&2(2)+1(4)\\0(1)+3(-3)&0(2)+3(4)\\-1(1)+1(-3)&-1(2)+1(4)\end{pmatrix}=\begin{pmatrix}-1&8\\-9&12\\-4&2\end{pmatrix}. \]</p>`, String.raw`\(\begin{pmatrix}-1&8\\-9&12\\-4&2\end{pmatrix}\)`, "2.3"),
        mk("f", String.raw`\(BC\)`, String.raw`<p>\((3\times2)(2\times2)\): defined, result \(3\times2\).
\[ BC=\begin{pmatrix}2(1)+1(1)&2(0)+1(2)\\0(1)+3(1)&0(0)+3(2)\\-1(1)+1(1)&-1(0)+1(2)\end{pmatrix}=\begin{pmatrix}3&2\\3&6\\0&2\end{pmatrix}. \]</p>`, String.raw`\(\begin{pmatrix}3&2\\3&6\\0&2\end{pmatrix}\)`, "2.3"),
        mk("g", String.raw`\(4E-2D\)`, String.raw`<p>Both \(3\times3\): defined.
\[ 4E-2D=\begin{pmatrix}24&4&12\\-4&4&8\\16&4&12\end{pmatrix}-\begin{pmatrix}2&10&4\\-2&0&2\\6&4&8\end{pmatrix}=\begin{pmatrix}22&-6&8\\-2&4&6\\10&0&4\end{pmatrix}. \]</p>`, String.raw`\(\begin{pmatrix}22&-6&8\\-2&4&6\\10&0&4\end{pmatrix}\)`, "2.2"),
        mk("h", String.raw`\(-3(D+E)\)`, String.raw`<p>Defined.
\[ D+E=\begin{pmatrix}7&6&5\\-2&1&3\\7&3&7\end{pmatrix},\qquad -3(D+E)=\begin{pmatrix}-21&-18&-15\\6&-3&-9\\-21&-9&-21\end{pmatrix}. \]</p>`, String.raw`\(\begin{pmatrix}-21&-18&-15\\6&-3&-9\\-21&-9&-21\end{pmatrix}\)`, "2.2"),
        mk("i", String.raw`\(AC\)`, String.raw`<p>\((2\times2)(2\times2)\): defined, \(2\times2\).
\[ AC=\begin{pmatrix}1(1)+2(1)&1(0)+2(2)\\-3(1)+4(1)&-3(0)+4(2)\end{pmatrix}=\begin{pmatrix}3&4\\1&8\end{pmatrix}. \]</p>`, String.raw`\(\begin{pmatrix}3&4\\1&8\end{pmatrix}\)`, "2.3"),
        mk("j", String.raw`\(ED\)`, String.raw`<p>\((3\times3)(3\times3)\): defined, \(3\times3\). Row by column:</p>
<p>Row 1 of \(E\) is \((6,1,3)\): \((6+(-1)+9,\ 30+0+6,\ 12+1+12)=(14,36,25)\).<br>
Row 2 \((-1,1,2)\): \((-1-1+6,\ -5+0+4,\ -2+1+8)=(4,-1,7)\).<br>
Row 3 \((4,1,3)\): \((4-1+9,\ 20+0+6,\ 8+1+12)=(12,26,21)\).
\[ ED=\begin{pmatrix}14&36&25\\4&-1&7\\12&26&21\end{pmatrix}. \]</p>`, String.raw`\(\begin{pmatrix}14&36&25\\4&-1&7\\12&26&21\end{pmatrix}\)`, "2.3", 2),
        mk("k", String.raw`\(AE\)`, String.raw`<p>\(A\) is \(2\times2\), \(E\) is \(3\times3\); \(2\ne3\), so \(AE\) is <strong>not defined</strong>.</p>`, String.raw`Not defined.`, "2.3"),
        mk("l", String.raw`\(DB\)`, String.raw`<p>\((3\times3)(3\times2)\): defined, \(3\times2\).
\[ DB=\begin{pmatrix}1(2)+5(0)+2(-1)&1(1)+5(3)+2(1)\\-1(2)+0(0)+1(-1)&-1(1)+0(3)+1(1)\\3(2)+2(0)+4(-1)&3(1)+2(3)+4(1)\end{pmatrix}=\begin{pmatrix}0&18\\-3&0\\2&13\end{pmatrix}. \]</p>`, String.raw`\(\begin{pmatrix}0&18\\-3&0\\2&13\end{pmatrix}\)`, "2.3")
      ];
    })(),
    {
      id: "mat-t2", kind: "tutorial", source: "Tutorial Q2", paper: null, qnum: null, part: null, marks: null, section: "2.5", difficulty: 2,
      stem: String.raw`<p>Use the matrices \(A,B,C,D,E\) of Tutorial Q1: \(A=\begin{pmatrix}1&2\\-3&4\end{pmatrix}\), \(B=\begin{pmatrix}2&1\\0&3\\-1&1\end{pmatrix}\), \(C=\begin{pmatrix}1&0\\1&2\end{pmatrix}\), \(D=\begin{pmatrix}1&5&2\\-1&0&1\\3&2&4\end{pmatrix}\), \(E=\begin{pmatrix}6&1&3\\-1&1&2\\4&1&3\end{pmatrix}\).</p>`,
      prompt: String.raw`For each matrix \(A,B,C,D,E\) from Question 1, write down the transpose of that matrix. Show that \((ED)^T=D^TE^T\).`,
      hints: [String.raw`Row \(i\) of the matrix becomes column \(i\) of the transpose.`, String.raw`Use \(ED\) from Q1(j), transpose it, then separately compute \(D^TE^T\) row-by-column and compare.`],
      solution: String.raw`<p>\[ A^T=\begin{pmatrix}1&-3\\2&4\end{pmatrix},\quad B^T=\begin{pmatrix}2&0&-1\\1&3&1\end{pmatrix},\quad C^T=\begin{pmatrix}1&1\\0&2\end{pmatrix}, \]
\[ D^T=\begin{pmatrix}1&-1&3\\5&0&2\\2&1&4\end{pmatrix},\quad E^T=\begin{pmatrix}6&-1&4\\1&1&1\\3&2&3\end{pmatrix}. \]</p>
<p>From Q1(j), \(ED=\begin{pmatrix}14&36&25\\4&-1&7\\12&26&21\end{pmatrix}\), so \((ED)^T=\begin{pmatrix}14&4&12\\36&-1&26\\25&7&21\end{pmatrix}\).</p>
<p>Now compute \(D^TE^T\):<br>
Row 1 of \(D^T\), \((1,-1,3)\), times the columns of \(E^T\): \((6-1+9,\ -1-1+6,\ 4-1+9)=(14,4,12)\).<br>
Row 2, \((5,0,2)\): \((30+0+6,\ -5+0+4,\ 20+0+6)=(36,-1,26)\).<br>
Row 3, \((2,1,4)\): \((12+1+12,\ -2+1+8,\ 8+1+12)=(25,7,21)\).</p>
<p>So \(D^TE^T=\begin{pmatrix}14&4&12\\36&-1&26\\25&7&21\end{pmatrix}=(ED)^T\). \(\square\)</p>`,
      answer: String.raw`\((ED)^T=D^TE^T=\begin{pmatrix}14&4&12\\36&-1&26\\25&7&21\end{pmatrix}\)`
    },
    {
      id: "mat-t3", kind: "tutorial", source: "Tutorial Q3", paper: null, qnum: null, part: null, marks: null, section: "2.4", difficulty: 2,
      stem: "",
      prompt: String.raw`Let \(A\) and \(B\) be \(2\times3\) matrices and let \(C\) be a \(3\times2\) matrix. Show that \((A+B)C=AC+BC\). Show that the same statement is true if \(A\) and \(B\) are \(n\times p\) matrices and \(C\) is a \(p\times r\) matrix. (Hint: use \(A=[a_{ij}]\), \(B=[b_{ij}]\) and \(C=[c_{ij}]\) to represent your matrices.)`,
      hints: [String.raw`Check shapes first: both sides are \(2\times2\) (resp. \(n\times r\)).`, String.raw`Write the \(ij\)-th entry of \((A+B)C\) as \(\sum_k (a_{ik}+b_{ik})c_{kj}\) and split the sum.`],
      solution: String.raw`<p><strong>The \(2\times3\) case.</strong> \(A+B\) is \(2\times3\), so \((A+B)C\) is \(2\times2\); \(AC\) and \(BC\) are each \(2\times2\), so \(AC+BC\) is \(2\times2\). The shapes agree. For \(i,j\in\{1,2\}\) the \(ij\)-th entry of \((A+B)C\) is
\[ (a_{i1}+b_{i1})c_{1j}+(a_{i2}+b_{i2})c_{2j}+(a_{i3}+b_{i3})c_{3j} \]
\[ =\big(a_{i1}c_{1j}+a_{i2}c_{2j}+a_{i3}c_{3j}\big)+\big(b_{i1}c_{1j}+b_{i2}c_{2j}+b_{i3}c_{3j}\big), \]
which is (\(ij\)-th entry of \(AC\)) + (\(ij\)-th entry of \(BC\)). All four entries agree, so \((A+B)C=AC+BC\).</p>
<p><strong>General case.</strong> Let \(A=[a_{ij}]_{n\times p}\), \(B=[b_{ij}]_{n\times p}\), \(C=[c_{ij}]_{p\times r}\). Then \(A+B=[a_{ij}+b_{ij}]_{n\times p}\) and \((A+B)C\) is \(n\times r\), as is \(AC+BC\). For \(1\le i\le n,\ 1\le j\le r\):
\[ [(A+B)C]_{ij}=\sum_{k=1}^{p}(a_{ik}+b_{ik})c_{kj}=\sum_{k=1}^{p}\big(a_{ik}c_{kj}+b_{ik}c_{kj}\big)=\sum_{k=1}^{p}a_{ik}c_{kj}+\sum_{k=1}^{p}b_{ik}c_{kj}=[AC]_{ij}+[BC]_{ij}=[AC+BC]_{ij}, \]
using the distributive law and rearranging finite sums of real numbers. Same shape and equal entries, so \((A+B)C=AC+BC\). \(\square\)</p>`,
      answer: String.raw`Entrywise: \(\sum_k(a_{ik}+b_{ik})c_{kj}=\sum_k a_{ik}c_{kj}+\sum_k b_{ik}c_{kj}\).`
    },
    {
      id: "mat-t4", kind: "tutorial", source: "Tutorial Q4", paper: null, qnum: null, part: null, marks: null, section: "2.4", difficulty: 1,
      stem: "",
      prompt: String.raw`Show that given a \(p\times q\) matrix \(A\), a \(q\times r\) matrix \(B\), and a scalar \(\lambda\), we have \(A(\lambda B)=\lambda(AB)\).`,
      hints: [String.raw`\(\lambda B=[\lambda b_{ij}]\).`, String.raw`Factor \(\lambda\) out of the sum \(\sum_k a_{ik}(\lambda b_{kj})\).`],
      solution: String.raw`<p>Let \(A=[a_{ij}]_{p\times q}\), \(B=[b_{ij}]_{q\times r}\). Then \(\lambda B=[\lambda b_{ij}]_{q\times r}\), so \(A(\lambda B)\) is defined and is \(p\times r\); also \(AB\) and hence \(\lambda(AB)\) are \(p\times r\). For each \(i,j\):
\[ [A(\lambda B)]_{ij}=\sum_{k=1}^{q}a_{ik}(\lambda b_{kj})=\lambda\sum_{k=1}^{q}a_{ik}b_{kj}=\lambda[AB]_{ij}=[\lambda(AB)]_{ij}, \]
using commutativity/associativity of real multiplication and the distributive law. Hence \(A(\lambda B)=\lambda(AB)\). \(\square\)</p>`,
      answer: String.raw`\([A(\lambda B)]_{ij}=\sum_k a_{ik}\lambda b_{kj}=\lambda[AB]_{ij}\).`
    },
    {
      id: "mat-t5", kind: "tutorial", source: "Tutorial Q5", paper: null, qnum: null, part: null, marks: null, section: "2.4", difficulty: 1,
      stem: "",
      prompt: String.raw`Find an example of two \(2\times2\) matrices \(A\) and \(B\), neither of which is \(0_{2\times2}\), such that \(AB=0_{2\times2}\).`,
      hints: [String.raw`Try matrices with lots of zeros.`, String.raw`Make every row of \(A\) "miss" every column of \(B\): e.g. \(A\) only has a non-zero first column, \(B\) only a non-zero second row... or vice versa.`],
      solution: String.raw`<p>Take \(A=\begin{pmatrix}1&0\\0&0\end{pmatrix}\), \(B=\begin{pmatrix}0&0\\0&1\end{pmatrix}\); neither is the zero matrix. Then
\[ AB=\begin{pmatrix}1\cdot0+0\cdot0&1\cdot0+0\cdot1\\0\cdot0+0\cdot0&0\cdot0+0\cdot1\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}. \]
(Another example from the notes: \(\begin{pmatrix}1&2\\3&6\end{pmatrix}\begin{pmatrix}2&4\\-1&-2\end{pmatrix}=0_{2\times2}\).) This shows that, unlike real numbers, \(AB=0\) does not force \(A=0\) or \(B=0\).</p>`,
      answer: String.raw`e.g. \(A=\begin{pmatrix}1&0\\0&0\end{pmatrix},\ B=\begin{pmatrix}0&0\\0&1\end{pmatrix}\)`
    },
    {
      id: "mat-t6", kind: "tutorial", source: "Tutorial Q6", paper: null, qnum: null, part: null, marks: null, section: "2.6", difficulty: 1,
      stem: "",
      prompt: String.raw`Find the inverse of the following matrices:
\[ A=\begin{pmatrix}1&1\\3&4\end{pmatrix}\qquad B=\begin{pmatrix}2&0\\0&3\end{pmatrix}\qquad C=\begin{pmatrix}2&-1\\3&-2\end{pmatrix} \]`,
      hints: [String.raw`Compute \(ad-bc\) for each.`, String.raw`\(\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}\).`],
      solution: String.raw`<p>\(A\): \(ad-bc=4-3=1\), so \(A^{-1}=\begin{pmatrix}4&-1\\-3&1\end{pmatrix}\). Check: \(\begin{pmatrix}1&1\\3&4\end{pmatrix}\begin{pmatrix}4&-1\\-3&1\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}\).</p>
<p>\(B\): \(ad-bc=6\), so \(B^{-1}=\frac16\begin{pmatrix}3&0\\0&2\end{pmatrix}=\begin{pmatrix}\frac12&0\\0&\frac13\end{pmatrix}\) (a diagonal matrix inverts by taking reciprocals of the diagonal entries).</p>
<p>\(C\): \(ad-bc=2(-2)-(-1)(3)=-4+3=-1\), so \(C^{-1}=-1\begin{pmatrix}-2&1\\-3&2\end{pmatrix}=\begin{pmatrix}2&-1\\3&-2\end{pmatrix}\). Interestingly \(C^{-1}=C\), i.e. \(C^2=I_2\). Check: \(\begin{pmatrix}2&-1\\3&-2\end{pmatrix}^2=\begin{pmatrix}4-3&-2+2\\6-6&-3+4\end{pmatrix}=I_2\).</p>`,
      answer: String.raw`\(A^{-1}=\begin{pmatrix}4&-1\\-3&1\end{pmatrix}\), \(B^{-1}=\begin{pmatrix}\frac12&0\\0&\frac13\end{pmatrix}\), \(C^{-1}=\begin{pmatrix}2&-1\\3&-2\end{pmatrix}=C\)`
    },
    {
      id: "mat-t7a", kind: "tutorial", source: "Tutorial Q7(a)", paper: null, qnum: null, part: null, marks: null, section: "2.6", difficulty: 1,
      stem: String.raw`<p>Given the matrix \(A=\begin{pmatrix}3&2\\1&1\end{pmatrix}\),</p>`,
      prompt: String.raw`Find the inverse of \(A\).`,
      hints: [String.raw`\(ad-bc=3-2\).`, String.raw`Swap the diagonal, negate the off-diagonal.`],
      solution: String.raw`<p>\(ad-bc=3(1)-2(1)=1\ne0\), so \(A^{-1}=\frac11\begin{pmatrix}1&-2\\-1&3\end{pmatrix}=\begin{pmatrix}1&-2\\-1&3\end{pmatrix}\). Check: \(\begin{pmatrix}3&2\\1&1\end{pmatrix}\begin{pmatrix}1&-2\\-1&3\end{pmatrix}=\begin{pmatrix}3-2&-6+6\\1-1&-2+3\end{pmatrix}=I_2\).</p>`,
      answer: String.raw`\(A^{-1}=\begin{pmatrix}1&-2\\-1&3\end{pmatrix}\)`
    },
    {
      id: "mat-t7b", kind: "tutorial", source: "Tutorial Q7(b)", paper: null, qnum: null, part: null, marks: null, section: "2.7", difficulty: 1,
      stem: String.raw`<p>Given the matrix \(A=\begin{pmatrix}3&2\\1&1\end{pmatrix}\),</p>`,
      prompt: String.raw`Show that the equations
\[ 3x+2y=1,\qquad x+y=2 \]
may be written as \(\begin{pmatrix}3&2\\1&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix}\), and then solve the system of equations.`,
      hints: [String.raw`Multiply out the left-hand side and use matrix equality.`, String.raw`Multiply on the left by \(A^{-1}\) from part (a).`],
      solution: String.raw`<p>By the definition of matrix multiplication,
\[ \begin{pmatrix}3&2\\1&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}3x+2y\\x+y\end{pmatrix}, \]
and by matrix equality \(\begin{pmatrix}3x+2y\\x+y\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix}\) holds exactly when \(3x+2y=1\) and \(x+y=2\). So the system is \(A\mathbf{x}=\mathbf{u}\).</p>
<p>Multiplying on the left by \(A^{-1}\):
\[ \begin{pmatrix}x\\y\end{pmatrix}=A^{-1}\begin{pmatrix}1\\2\end{pmatrix}=\begin{pmatrix}1&-2\\-1&3\end{pmatrix}\begin{pmatrix}1\\2\end{pmatrix}=\begin{pmatrix}1-4\\-1+6\end{pmatrix}=\begin{pmatrix}-3\\5\end{pmatrix}. \]
So \(x=-3,\ y=5\). Check: \(3(-3)+2(5)=1\), \(-3+5=2\).</p>`,
      answer: String.raw`\(x=-3,\ y=5\)`
    },
    {
      id: "mat-t7c", kind: "tutorial", source: "Tutorial Q7(c)", paper: null, qnum: null, part: null, marks: null, section: "2.7", difficulty: 1,
      stem: String.raw`<p>Given the matrix \(A=\begin{pmatrix}3&2\\1&1\end{pmatrix}\),</p>`,
      prompt: String.raw`Using your answer to part (a), solve
\[ 3x+2y=7,\qquad x+y=-3. \]`,
      hints: [String.raw`Same \(A\), new right-hand side \(\begin{pmatrix}7\\-3\end{pmatrix}\).`, String.raw`\(\mathbf{x}=A^{-1}\mathbf{u}\).`],
      solution: String.raw`<p>The system is \(A\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}7\\-3\end{pmatrix}\), so
\[ \begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}1&-2\\-1&3\end{pmatrix}\begin{pmatrix}7\\-3\end{pmatrix}=\begin{pmatrix}7+6\\-7-9\end{pmatrix}=\begin{pmatrix}13\\-16\end{pmatrix}. \]
Check: \(3(13)+2(-16)=39-32=7\), \(13-16=-3\).</p>`,
      answer: String.raw`\(x=13,\ y=-16\)`
    },
    {
      id: "mat-t8", kind: "tutorial", source: "Tutorial Q8", paper: null, qnum: null, part: null, marks: null, section: "2.8", difficulty: 1,
      stem: "",
      prompt: String.raw`You are given the following five matrices.
\[ A=\begin{pmatrix}1&2\\3&4\end{pmatrix}\quad B=\begin{pmatrix}5&1\\1&0\end{pmatrix}\quad C=\begin{pmatrix}1&1&3\\0&2&3\\1&-1&0\end{pmatrix}\quad D=\begin{pmatrix}2&2&1\\5&3&1\\0&0&1\end{pmatrix}\quad E=\begin{pmatrix}3&1&1\\1&5&1\\3&0&2\end{pmatrix} \]
Find their determinants.`,
      hints: [String.raw`\(2\times2\): \(ad-bc\).`, String.raw`\(3\times3\): expand along the top row with signs \(+,-,+\).`],
      solution: String.raw`<p>\(\det A=1(4)-2(3)=-2\).</p>
<p>\(\det B=5(0)-1(1)=-1\).</p>
<p>\(\det C=1\begin{vmatrix}2&3\\-1&0\end{vmatrix}-1\begin{vmatrix}0&3\\1&0\end{vmatrix}+3\begin{vmatrix}0&2\\1&-1\end{vmatrix}=1(0+3)-1(0-3)+3(0-2)=3+3-6=0.\)</p>
<p>\(\det D=2\begin{vmatrix}3&1\\0&1\end{vmatrix}-2\begin{vmatrix}5&1\\0&1\end{vmatrix}+1\begin{vmatrix}5&3\\0&0\end{vmatrix}=2(3)-2(5)+1(0)=-4.\)</p>
<p>\(\det E=3\begin{vmatrix}5&1\\0&2\end{vmatrix}-1\begin{vmatrix}1&1\\3&2\end{vmatrix}+1\begin{vmatrix}1&5\\3&0\end{vmatrix}=3(10)-1(2-3)+1(0-15)=30+1-15=16.\)</p>
<p>(So \(C\) is the only non-invertible one.)</p>`,
      answer: String.raw`\(\det A=-2,\ \det B=-1,\ \det C=0,\ \det D=-4,\ \det E=16\)`
    },
    {
      id: "mat-t9", kind: "tutorial", source: "Tutorial Q9", paper: null, qnum: null, part: null, marks: null, section: "2.8", difficulty: 2,
      stem: "",
      prompt: String.raw`Solve the following equation for \(x\):
\[ \begin{vmatrix}x&-1\\3&1-x\end{vmatrix}=\begin{vmatrix}1&0&-3\\2&x&-6\\1&3&x-5\end{vmatrix} \]`,
      hints: [String.raw`Expand both determinants as polynomials in \(x\).`, String.raw`You should get a quadratic; use the quadratic formula.`],
      solution: String.raw`<p>Left side: \(x(1-x)-(-1)(3)=x-x^2+3=-x^2+x+3\).</p>
<p>Right side, expanding along the top row:
\[ 1\begin{vmatrix}x&-6\\3&x-5\end{vmatrix}-0\begin{vmatrix}2&-6\\1&x-5\end{vmatrix}+(-3)\begin{vmatrix}2&x\\1&3\end{vmatrix}=\big(x(x-5)+18\big)-3(6-x)=x^2-5x+18-18+3x=x^2-2x. \]</p>
<p>Setting them equal: \(-x^2+x+3=x^2-2x\iff 2x^2-3x-3=0\), so
\[ x=\frac{3\pm\sqrt{9+24}}{4}=\frac{3\pm\sqrt{33}}{4}. \]</p>`,
      answer: String.raw`\(x=\dfrac{3\pm\sqrt{33}}{4}\)`
    },
    {
      id: "mat-t10a", kind: "tutorial", source: "Tutorial Q10(a)", paper: null, qnum: null, part: null, marks: null, section: "2.8", difficulty: 1,
      stem: String.raw`<p>Find all values of \(\lambda\) for which the following matrices are invertible.</p>`,
      prompt: String.raw`\(\begin{pmatrix}\lambda-4&1\\-4&\lambda+4\end{pmatrix}\)`,
      hints: [String.raw`Invertible \(\iff\det\ne0\).`, String.raw`\((\lambda-4)(\lambda+4)+4\).`],
      solution: String.raw`<p>\(\det=(\lambda-4)(\lambda+4)-(1)(-4)=\lambda^2-16+4=\lambda^2-12\). This is zero iff \(\lambda=\pm\sqrt{12}=\pm2\sqrt3\). So the matrix is invertible for all real \(\lambda\ne\pm2\sqrt3\).</p>`,
      answer: String.raw`All \(\lambda\ne\pm2\sqrt3\)`
    },
    {
      id: "mat-t10b", kind: "tutorial", source: "Tutorial Q10(b)", paper: null, qnum: null, part: null, marks: null, section: "2.8", difficulty: 2,
      stem: String.raw`<p>Find all values of \(\lambda\) for which the following matrices are invertible.</p>`,
      prompt: String.raw`\(\begin{pmatrix}\lambda-4&0&0\\0&\lambda&2\\0&3&\lambda-1\end{pmatrix}\)`,
      hints: [String.raw`Expanding along the top row, only the first term survives.`, String.raw`Factorise \(\lambda(\lambda-1)-6\).`],
      solution: String.raw`<p>Expanding along the top row (the other two entries are 0):
\[ \det=(\lambda-4)\begin{vmatrix}\lambda&2\\3&\lambda-1\end{vmatrix}=(\lambda-4)\big(\lambda(\lambda-1)-6\big)=(\lambda-4)(\lambda^2-\lambda-6)=(\lambda-4)(\lambda-3)(\lambda+2). \]
This vanishes iff \(\lambda\in\{4,3,-2\}\). So the matrix is invertible for all \(\lambda\notin\{-2,3,4\}\).</p>`,
      answer: String.raw`All \(\lambda\) except \(\lambda=-2,3,4\)`
    },
    {
      id: "mat-t11", kind: "tutorial", source: "Tutorial Q11", paper: null, qnum: null, part: null, marks: null, section: "2.8", difficulty: 2,
      stem: "",
      prompt: String.raw`For which values of \(x\) is the matrix \(\begin{pmatrix}1&0&2\\2&x&2\\2&1&x+1\end{pmatrix}\) invertible?`,
      hints: [String.raw`Compute the determinant as a quadratic in \(x\).`, String.raw`It factorises as \((x-1)(x-2)\).`],
      solution: String.raw`<p>\[ \det=1\begin{vmatrix}x&2\\1&x+1\end{vmatrix}-0+2\begin{vmatrix}2&x\\2&1\end{vmatrix}=\big(x(x+1)-2\big)+2(2-2x)=x^2+x-2+4-4x=x^2-3x+2=(x-1)(x-2). \]
The matrix is invertible iff \(\det\ne0\), i.e. for all real \(x\ne1,2\).</p>`,
      answer: String.raw`All \(x\ne1,2\)`
    },
    {
      id: "mat-t12a", kind: "tutorial", source: "Tutorial Q12(a)", paper: null, qnum: null, part: null, marks: null, section: "2.8", difficulty: 2,
      stem: String.raw`<p>Let \(A\) and \(B\) be two \(2\times2\) matrices. Prove the following statements:</p>`,
      prompt: String.raw`\(\det(AB)=\det(A)\det(B)\).`,
      hints: [String.raw`Write \(A=\begin{pmatrix}a&b\\c&d\end{pmatrix}\), \(B=\begin{pmatrix}e&f\\g&h\end{pmatrix}\) and compute \(AB\).`, String.raw`Expand \(\det(AB)\); four terms cancel, and the rest factorises as \((ad-bc)(eh-fg)\).`],
      solution: String.raw`<p>Let \(A=\begin{pmatrix}a&b\\c&d\end{pmatrix}\), \(B=\begin{pmatrix}e&f\\g&h\end{pmatrix}\). Then \(AB=\begin{pmatrix}ae+bg&af+bh\\ce+dg&cf+dh\end{pmatrix}\) and
\[ \det(AB)=(ae+bg)(cf+dh)-(af+bh)(ce+dg) \]
\[ =(acef+adeh+bcfg+bdgh)-(acef+adfg+bceh+bdgh)=adeh+bcfg-adfg-bceh \]
\[ =ad(eh-fg)-bc(eh-fg)=(ad-bc)(eh-fg)=\det(A)\det(B).\ \square \]</p>`,
      answer: String.raw`\(\det(AB)=(ad-bc)(eh-fg)\)`
    },
    {
      id: "mat-t12b", kind: "tutorial", source: "Tutorial Q12(b)", paper: null, qnum: null, part: null, marks: null, section: "2.8", difficulty: 2,
      stem: String.raw`<p>Let \(A\) and \(B\) be two \(2\times2\) matrices. Prove the following statements:</p>`,
      prompt: String.raw`\(\det(A^{-1})=1/\det(A)\).`,
      hints: [String.raw`Apply part (a) to \(AA^{-1}=I_2\).`, String.raw`\(\det I_2=1\).`],
      solution: String.raw`<p>Here \(A\) is assumed invertible. Since \(AA^{-1}=I_2\), part (a) gives \(\det(A)\det(A^{-1})=\det(I_2)=1\cdot1-0\cdot0=1\). In particular \(\det(A)\ne0\), and dividing gives \(\det(A^{-1})=1/\det(A)\). \(\square\)</p>
<p>(Alternatively: \(A^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}\) has determinant \(\frac{1}{(ad-bc)^2}(da-bc)=\frac{1}{ad-bc}\).)</p>`,
      answer: String.raw`\(\det A\det A^{-1}=\det I_2=1\)`
    },
    {
      id: "mat-t12c", kind: "tutorial", source: "Tutorial Q12(c)", paper: null, qnum: null, part: null, marks: null, section: "2.8", difficulty: 2,
      stem: String.raw`<p>Let \(A\) and \(B\) be two \(2\times2\) matrices. Prove the following statements:</p>`,
      prompt: String.raw`If \(A^T=A^{-1}\), then \(\det(A)=\pm1\).`,
      hints: [String.raw`Take determinants of both sides and use parts (b) and (d).`, String.raw`You get \(\det A=1/\det A\).`],
      solution: String.raw`<p>Suppose \(A^T=A^{-1}\). Taking determinants and using (d) and (b):
\[ \det(A)=\det(A^T)=\det(A^{-1})=\frac{1}{\det(A)}. \]
Hence \((\det A)^2=1\), so \(\det(A)=\pm1\). \(\square\)</p>
<p>(Or without (b): \(AA^T=AA^{-1}=I_2\), so by (a) and (d) \(\det(A)^2=\det(A)\det(A^T)=1\).)</p>`,
      answer: String.raw`\((\det A)^2=1\Rightarrow\det A=\pm1\)`
    },
    {
      id: "mat-t12d", kind: "tutorial", source: "Tutorial Q12(d)", paper: null, qnum: null, part: null, marks: null, section: "2.8", difficulty: 1,
      stem: String.raw`<p>Let \(A\) and \(B\) be two \(2\times2\) matrices. Prove the following statements:</p>`,
      prompt: String.raw`\(\det(A^T)=\det(A)\).`,
      hints: [String.raw`Write out \(A^T\) explicitly.`],
      solution: String.raw`<p>If \(A=\begin{pmatrix}a&b\\c&d\end{pmatrix}\) then \(A^T=\begin{pmatrix}a&c\\b&d\end{pmatrix}\), so \(\det(A^T)=ad-cb=ad-bc=\det(A)\). \(\square\)</p>`,
      answer: String.raw`\(\det A^T=ad-cb=\det A\)`
    },
    {
      id: "mat-t13", kind: "tutorial", source: "Tutorial Q13", paper: null, qnum: null, part: null, marks: null, section: "2.8", difficulty: 2,
      stem: "",
      prompt: String.raw`Let \(A=\begin{pmatrix}1&-2\\3&1\end{pmatrix}\). Show that \(|A-\lambda I_2|=\lambda^2-2\lambda+7\). What is the value of \(A^2-2A+7I_2\)?`,
      hints: [String.raw`\(A-\lambda I_2=\begin{pmatrix}1-\lambda&-2\\3&1-\lambda\end{pmatrix}\).`, String.raw`Compute \(A^2\) and then combine the three matrices.`],
      solution: String.raw`<p>\(A-\lambda I_2=\begin{pmatrix}1-\lambda&-2\\3&1-\lambda\end{pmatrix}\), so
\[ |A-\lambda I_2|=(1-\lambda)^2-(-2)(3)=1-2\lambda+\lambda^2+6=\lambda^2-2\lambda+7. \]</p>
<p>Now \(A^2=\begin{pmatrix}1-6&-2-2\\3+3&-6+1\end{pmatrix}=\begin{pmatrix}-5&-4\\6&-5\end{pmatrix}\), so
\[ A^2-2A+7I_2=\begin{pmatrix}-5&-4\\6&-5\end{pmatrix}-\begin{pmatrix}2&-4\\6&2\end{pmatrix}+\begin{pmatrix}7&0\\0&7\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}. \]
So \(A^2-2A+7I_2=0_{2\times2}\): the matrix satisfies its own "characteristic polynomial" (an instance of the Cayley–Hamilton theorem, which you will meet in later modules).</p>`,
      answer: String.raw`\(A^2-2A+7I_2=0_{2\times2}\)`
    },
    {
      id: "mat-t14", kind: "tutorial", source: "Tutorial Q14", paper: null, qnum: null, part: null, marks: null, section: "2.5", difficulty: 2,
      stem: "",
      prompt: String.raw`Suppose that a square (\(p\times p\)) matrix \(X\) has the property that for all matrices \(A\), if \(XA\) is defined then \(XA=A\). Show that \(X=I_p\).`,
      hints: [String.raw`The property holds for <em>all</em> \(A\) — choose a clever one.`, String.raw`Take \(A=I_p\) and use Proposition 4.7.`],
      solution: String.raw`<p>Since \(X\) is \(p\times p\), the product \(XI_p\) is defined, so by hypothesis (with \(A=I_p\)) \(XI_p=I_p\). But by Proposition 4.7 (\(AI_q=A\) for any \(p\times q\) matrix \(A\)), \(XI_p=X\). Therefore \(X=XI_p=I_p\). \(\square\)</p>`,
      answer: String.raw`Take \(A=I_p\): \(X=XI_p=I_p\).`
    },
    {
      id: "mat-t15", kind: "tutorial", source: "Tutorial Q15", paper: null, qnum: null, part: null, marks: null, section: "2.6", difficulty: 1,
      stem: "",
      prompt: String.raw`Recall that for three matrices \(A\), \(B\), and \(C\), if \(AB=AC\) this <em>does not</em> imply that \(B=C\). Show that if we also assume that \(A\) is an invertible matrix, then \(AB=AC\) <em>does</em> imply that \(B=C\).`,
      hints: [String.raw`Multiply both sides on the left by \(A^{-1}\).`, String.raw`Use associativity and \(I B=B\).`],
      solution: String.raw`<p>Let \(A\) be invertible (\(n\times n\)) with \(AB=AC\). Multiply both sides on the left by \(A^{-1}\):
\[ A^{-1}(AB)=A^{-1}(AC). \]
By associativity, \((A^{-1}A)B=(A^{-1}A)C\), i.e. \(I_nB=I_nC\), and since \(I_nB=B\), \(I_nC=C\) (Prop 4.7), we get \(B=C\). \(\square\)</p>`,
      answer: String.raw`\(B=A^{-1}AB=A^{-1}AC=C\)`
    },
    // ---------------- Dec 2024 ----------------
    ...(function () {
      const stem = String.raw`<p>Let \(A=\begin{pmatrix}2&3\\1&2\\1&3\end{pmatrix}\), \(B=\begin{pmatrix}0&1\\1&2\end{pmatrix}\).</p><p>(a) For each of the following expressions, either calculate the resulting matrix when the expression is defined, or explain why the given expression is not defined.</p>`;
      const base = { kind: "exam", paper: "dec24", qnum: 2, marks: 1, difficulty: 1, stem: stem };
      return [
        Object.assign({}, base, { id: "dec24-2ai", source: "Dec 2024 Q2(a)(i)", part: "a(i)", section: "2.2",
          prompt: String.raw`\(A-B\)`,
          hints: [String.raw`What shapes are \(A\) and \(B\)?`],
          solution: String.raw`<p>\(A\) is \(3\times2\) and \(B\) is \(2\times2\). Subtraction requires matrices of the same shape, so \(A-B\) is <strong>not defined</strong>.</p>`,
          answer: String.raw`Not defined: \(A\) is \(3\times2\), \(B\) is \(2\times2\).` }),
        Object.assign({}, base, { id: "dec24-2aii", source: "Dec 2024 Q2(a)(ii)", part: "a(ii)", section: "2.3",
          prompt: String.raw`\(AB+2A\)`,
          hints: [String.raw`\((3\times2)(2\times2)\) is defined and gives \(3\times2\), the same shape as \(2A\).`, String.raw`Compute \(AB\) row by column, then add \(2A\).`],
          solution: String.raw`<p>\(A\) is \(3\times2\), \(B\) is \(2\times2\): \(AB\) is defined and \(3\times2\), the same shape as \(2A\), so the expression is defined.
\[ AB=\begin{pmatrix}2(0)+3(1)&2(1)+3(2)\\1(0)+2(1)&1(1)+2(2)\\1(0)+3(1)&1(1)+3(2)\end{pmatrix}=\begin{pmatrix}3&8\\2&5\\3&7\end{pmatrix},\qquad 2A=\begin{pmatrix}4&6\\2&4\\2&6\end{pmatrix}, \]
\[ AB+2A=\begin{pmatrix}7&14\\4&9\\5&13\end{pmatrix}. \]
(Equivalently \(AB+2A=A(B+2I_2)=\begin{pmatrix}2&3\\1&2\\1&3\end{pmatrix}\begin{pmatrix}2&1\\1&4\end{pmatrix}\), giving the same result.)</p>`,
          answer: String.raw`\(\begin{pmatrix}7&14\\4&9\\5&13\end{pmatrix}\)` }),
        Object.assign({}, base, { id: "dec24-2aiii", source: "Dec 2024 Q2(a)(iii)", part: "a(iii)", section: "2.3",
          prompt: String.raw`\(BA\)`,
          hints: [String.raw`Inner dimensions of \((2\times2)(3\times2)\)?`],
          solution: String.raw`<p>\(B\) is \(2\times2\) and \(A\) is \(3\times2\). The number of columns of \(B\) (2) does not equal the number of rows of \(A\) (3), so \(BA\) is <strong>not defined</strong>.</p>`,
          answer: String.raw`Not defined: \(B\) has 2 columns but \(A\) has 3 rows.` }),
        Object.assign({}, base, { id: "dec24-2aiv", source: "Dec 2024 Q2(a)(iv)", part: "a(iv)", section: "2.5",
          prompt: String.raw`\(B-3I_2\)`,
          hints: [String.raw`\(3I_2=\begin{pmatrix}3&0\\0&3\end{pmatrix}\).`],
          solution: String.raw`<p>Both are \(2\times2\), so it is defined:
\[ B-3I_2=\begin{pmatrix}0&1\\1&2\end{pmatrix}-\begin{pmatrix}3&0\\0&3\end{pmatrix}=\begin{pmatrix}-3&1\\1&-1\end{pmatrix}. \]</p>`,
          answer: String.raw`\(\begin{pmatrix}-3&1\\1&-1\end{pmatrix}\)` })
      ];
    })(),
    {
      id: "dec24-2b", kind: "exam", source: "Dec 2024 Q2(b)", paper: "dec24", qnum: 2, part: "b", marks: 2, section: "2.8", difficulty: 1,
      stem: "",
      prompt: String.raw`For which values of \(t\) is the matrix \(\begin{pmatrix}5t&3\\4t&t\end{pmatrix}\) not invertible?`,
      hints: [String.raw`A matrix is not invertible exactly when its determinant is 0.`, String.raw`\(\det=5t^2-12t\); factorise.`],
      solution: String.raw`<p>A square matrix is invertible iff its determinant is non-zero. Here
\[ \det\begin{pmatrix}5t&3\\4t&t\end{pmatrix}=5t\cdot t-3\cdot4t=5t^2-12t=t(5t-12). \]
This is zero iff \(t=0\) or \(t=\frac{12}{5}\). So the matrix is not invertible precisely when \(t=0\) or \(t=\frac{12}{5}\).</p>`,
      answer: String.raw`\(t=0\) or \(t=\tfrac{12}{5}\)`
    },
    {
      id: "dec24-2c", kind: "exam", source: "Dec 2024 Q2(c)", paper: "dec24", qnum: 2, part: "c", marks: 3, section: "2.7", difficulty: 1,
      stem: "",
      prompt: String.raw`Find the inverse of the matrix \(\begin{pmatrix}5&3\\4&1\end{pmatrix}\), and hence solve the simultaneous equations
\[ 5x+3y=1,\qquad 4x+y=0. \]`,
      hints: [String.raw`\(ad-bc=5-12=-7\).`, String.raw`Write the system as \(\begin{pmatrix}5&3\\4&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}1\\0\end{pmatrix}\) and multiply on the left by the inverse.`],
      solution: String.raw`<p>Let \(M=\begin{pmatrix}5&3\\4&1\end{pmatrix}\). Then \(\det M=5(1)-3(4)=-7\ne0\), so
\[ M^{-1}=-\frac17\begin{pmatrix}1&-3\\-4&5\end{pmatrix}=\frac17\begin{pmatrix}-1&3\\4&-5\end{pmatrix}. \]
Check: \(\begin{pmatrix}5&3\\4&1\end{pmatrix}\begin{pmatrix}-1&3\\4&-5\end{pmatrix}=\begin{pmatrix}-5+12&15-15\\-4+4&12-5\end{pmatrix}=7I_2\). (Checks.)</p>
<p>The equations are \(M\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}1\\0\end{pmatrix}\), so
\[ \begin{pmatrix}x\\y\end{pmatrix}=M^{-1}\begin{pmatrix}1\\0\end{pmatrix}=\frac17\begin{pmatrix}-1\\4\end{pmatrix}. \]
So \(x=-\frac17,\ y=\frac47\). Check: \(5(-\frac17)+3(\frac47)=\frac{-5+12}{7}=1\), \(4(-\frac17)+\frac47=0\).</p>`,
      answer: String.raw`\(M^{-1}=\frac17\begin{pmatrix}-1&3\\4&-5\end{pmatrix}\); \(x=-\tfrac17,\ y=\tfrac47\)`
    },
    // ---------------- May 2025 ----------------
    {
      id: "may25-2a", kind: "exam", source: "May 2025 Q2(a)", paper: "may25", qnum: 2, part: "a", marks: 2, section: "2.3", difficulty: 1,
      stem: String.raw`<p>Let \(A\) and \(B\) be the matrices: \(A=\begin{pmatrix}2&-6\\-1&4\end{pmatrix}\), \(B=\begin{pmatrix}2&4\\4&-1\\-2&3\end{pmatrix}\).</p>`,
      prompt: String.raw`Determine whether the matrix products \(AB\) and \(BA\) are defined, and if so, find the product.`,
      hints: [String.raw`\(A\) is \(2\times2\), \(B\) is \(3\times2\).`, String.raw`Only one of the two products is defined; it is \(3\times2\).`],
      solution: String.raw`<p>\(A\) is \(2\times2\) and \(B\) is \(3\times2\).</p>
<p>\(AB\): \(A\) has 2 columns, \(B\) has 3 rows; \(2\ne3\), so \(AB\) is <strong>not defined</strong>.</p>
<p>\(BA\): \(B\) has 2 columns, \(A\) has 2 rows, so \(BA\) is defined and is \(3\times2\):
\[ BA=\begin{pmatrix}2(2)+4(-1)&2(-6)+4(4)\\4(2)+(-1)(-1)&4(-6)+(-1)(4)\\-2(2)+3(-1)&-2(-6)+3(4)\end{pmatrix}=\begin{pmatrix}0&4\\9&-28\\-7&24\end{pmatrix}. \]</p>`,
      answer: String.raw`\(AB\) undefined; \(BA=\begin{pmatrix}0&4\\9&-28\\-7&24\end{pmatrix}\)`
    },
    {
      id: "may25-2b", kind: "exam", source: "May 2025 Q2(b)", paper: "may25", qnum: 2, part: "b", marks: 2, section: "2.6", difficulty: 1,
      stem: String.raw`<p>Let \(A\) and \(B\) be the matrices: \(A=\begin{pmatrix}2&-6\\-1&4\end{pmatrix}\), \(B=\begin{pmatrix}2&4\\4&-1\\-2&3\end{pmatrix}\).</p>`,
      prompt: String.raw`Find the inverse of \(A\).`,
      hints: [String.raw`\(\det A=8-6\).`, String.raw`\(\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}\).`],
      solution: String.raw`<p>\(\det A=2(4)-(-6)(-1)=8-6=2\ne0\), so
\[ A^{-1}=\frac12\begin{pmatrix}4&6\\1&2\end{pmatrix}=\begin{pmatrix}2&3\\\tfrac12&1\end{pmatrix}. \]
Check: \(\begin{pmatrix}2&-6\\-1&4\end{pmatrix}\begin{pmatrix}2&3\\\frac12&1\end{pmatrix}=\begin{pmatrix}4-3&6-6\\-2+2&-3+4\end{pmatrix}=I_2\). (Checks.)</p>`,
      answer: String.raw`\(A^{-1}=\begin{pmatrix}2&3\\\tfrac12&1\end{pmatrix}\)`
    },
    {
      id: "may25-2c", kind: "exam", source: "May 2025 Q2(c)", paper: "may25", qnum: 2, part: "c", marks: 2, section: "2.7", difficulty: 1,
      stem: String.raw`<p>Let \(A\) and \(B\) be the matrices: \(A=\begin{pmatrix}2&-6\\-1&4\end{pmatrix}\), \(B=\begin{pmatrix}2&4\\4&-1\\-2&3\end{pmatrix}\).</p>`,
      prompt: String.raw`Use part (b) to find the solution to the simultaneous equations
\[ 2x-6y=2,\qquad -x+4y=3. \]`,
      hints: [String.raw`The coefficient matrix is exactly \(A\).`, String.raw`\(\begin{pmatrix}x\\y\end{pmatrix}=A^{-1}\begin{pmatrix}2\\3\end{pmatrix}\).`],
      solution: String.raw`<p>The system is \(A\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}2\\3\end{pmatrix}\). Multiplying on the left by \(A^{-1}\):
\[ \begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}2&3\\\tfrac12&1\end{pmatrix}\begin{pmatrix}2\\3\end{pmatrix}=\begin{pmatrix}4+9\\1+3\end{pmatrix}=\begin{pmatrix}13\\4\end{pmatrix}. \]
So \(x=13,\ y=4\). Check: \(2(13)-6(4)=26-24=2\), \(-13+16=3\).</p>`,
      answer: String.raw`\(x=13,\ y=4\)`
    },
    {
      id: "may25-2d", kind: "exam", source: "May 2025 Q2(d)", paper: "may25", qnum: 2, part: "d", marks: 3, section: "2.6", difficulty: 2,
      stem: String.raw`<p>Let \(A\) and \(B\) be the matrices: \(A=\begin{pmatrix}2&-6\\-1&4\end{pmatrix}\), \(B=\begin{pmatrix}2&4\\4&-1\\-2&3\end{pmatrix}\).</p>`,
      prompt: String.raw`Find a \(2\times2\) matrix \(C\) such that \(AC=2I+A^2\), where \(I\) is the \(2\times2\) identity matrix.`,
      hints: [String.raw`\(A\) is invertible; multiply both sides on the <em>left</em> by \(A^{-1}\).`, String.raw`\(C=A^{-1}(2I+A^2)=2A^{-1}+A\).`],
      solution: String.raw`<p>Since \(A\) is invertible (part (b)), multiply \(AC=2I+A^2\) on the left by \(A^{-1}\):
\[ C=A^{-1}(2I+A^2)=2A^{-1}I+A^{-1}AA=2A^{-1}+A. \]
Using part (b):
\[ C=2\begin{pmatrix}2&3\\\tfrac12&1\end{pmatrix}+\begin{pmatrix}2&-6\\-1&4\end{pmatrix}=\begin{pmatrix}4&6\\1&2\end{pmatrix}+\begin{pmatrix}2&-6\\-1&4\end{pmatrix}=\begin{pmatrix}6&0\\0&6\end{pmatrix}=6I. \]</p>
<p>Check: \(AC=6A=\begin{pmatrix}12&-36\\-6&24\end{pmatrix}\), and \(A^2=\begin{pmatrix}4+6&-12-24\\-2-4&6+16\end{pmatrix}=\begin{pmatrix}10&-36\\-6&22\end{pmatrix}\), so \(2I+A^2=\begin{pmatrix}12&-36\\-6&24\end{pmatrix}\). (Checks.)</p>
<p>(Note that \(C\) is unique since \(A\) is invertible. Multiplying on the right instead would be wrong in general, because matrix multiplication is not commutative.)</p>`,
      answer: String.raw`\(C=2A^{-1}+A=\begin{pmatrix}6&0\\0&6\end{pmatrix}=6I\)`
    },
    // ---------------- Dec 2025 ----------------
    ...(function () {
      const stem = String.raw`<p>Let \(A\) and \(B\) be the matrices \(A=\begin{pmatrix}1&2&3\\0&-1&-2\end{pmatrix}\); \(B=\begin{pmatrix}1&4\\-2&-6\end{pmatrix}\).</p><p>(a) For each of the following expressions, either calculate the resulting matrix when the expression is defined, or explain why the given expression is not defined:</p>`;
      const base = { kind: "exam", paper: "dec25", qnum: 2, marks: 1, difficulty: 1, stem: stem };
      return [
        Object.assign({}, base, { id: "dec25-2ai", source: "Dec 2025 Q2(a)(i)", part: "a(i)", section: "2.3",
          prompt: String.raw`\(AB\);`,
          hints: [String.raw`\(A\) is \(2\times3\), \(B\) is \(2\times2\).`],
          solution: String.raw`<p>\(A\) is \(2\times3\) and \(B\) is \(2\times2\). \(A\) has 3 columns but \(B\) has 2 rows, so \(AB\) is <strong>not defined</strong>.</p>`,
          answer: String.raw`Not defined (\(3\ne2\)).` }),
        Object.assign({}, base, { id: "dec25-2aii", source: "Dec 2025 Q2(a)(ii)", part: "a(ii)", section: "2.5",
          prompt: String.raw`\(A(A^T)\);`,
          hints: [String.raw`\(A^T\) is \(3\times2\), so \(AA^T\) is \(2\times2\).`, String.raw`Entry \(ij\) of \(AA^T\) is (row \(i\) of \(A\)) \(\cdot\) (row \(j\) of \(A\)).`],
          solution: String.raw`<p>\(A^T=\begin{pmatrix}1&0\\2&-1\\3&-2\end{pmatrix}\) is \(3\times2\), so \(AA^T\) is \((2\times3)(3\times2)\): defined and \(2\times2\).
\[ AA^T=\begin{pmatrix}1+4+9&0-2-6\\0-2-6&0+1+4\end{pmatrix}=\begin{pmatrix}14&-8\\-8&5\end{pmatrix}. \]
(As expected, \(AA^T\) is symmetric.)</p>`,
          answer: String.raw`\(\begin{pmatrix}14&-8\\-8&5\end{pmatrix}\)` }),
        Object.assign({}, base, { id: "dec25-2aiii", source: "Dec 2025 Q2(a)(iii)", part: "a(iii)", section: "2.5",
          prompt: String.raw`\(3I_3+A\).`,
          hints: [String.raw`What shape is \(I_3\)?`],
          solution: String.raw`<p>\(3I_3\) is \(3\times3\) while \(A\) is \(2\times3\). Matrices of different shapes cannot be added, so \(3I_3+A\) is <strong>not defined</strong>.</p>`,
          answer: String.raw`Not defined (\(3\times3\) plus \(2\times3\)).` })
      ];
    })(),
    {
      id: "dec25-2b", kind: "exam", source: "Dec 2025 Q2(b)", paper: "dec25", qnum: 2, part: "b", marks: 2, section: "2.6", difficulty: 1,
      stem: String.raw`<p>Let \(A=\begin{pmatrix}1&2&3\\0&-1&-2\end{pmatrix}\); \(B=\begin{pmatrix}1&4\\-2&-6\end{pmatrix}\).</p>`,
      prompt: String.raw`Find \(B^{-1}\).`,
      hints: [String.raw`\(\det B=-6-(-8)\).`],
      solution: String.raw`<p>\(\det B=1(-6)-4(-2)=-6+8=2\ne0\), so
\[ B^{-1}=\frac12\begin{pmatrix}-6&-4\\2&1\end{pmatrix}=\begin{pmatrix}-3&-2\\1&\tfrac12\end{pmatrix}. \]
Check: \(\begin{pmatrix}1&4\\-2&-6\end{pmatrix}\begin{pmatrix}-3&-2\\1&\frac12\end{pmatrix}=\begin{pmatrix}-3+4&-2+2\\6-6&4-3\end{pmatrix}=I_2\). (Checks.)</p>`,
      answer: String.raw`\(B^{-1}=\begin{pmatrix}-3&-2\\1&\tfrac12\end{pmatrix}\)`
    },
    {
      id: "dec25-2c", kind: "exam", source: "Dec 2025 Q2(c)", paper: "dec25", qnum: 2, part: "c", marks: 2, section: "2.7", difficulty: 1,
      stem: String.raw`<p>Let \(A=\begin{pmatrix}1&2&3\\0&-1&-2\end{pmatrix}\); \(B=\begin{pmatrix}1&4\\-2&-6\end{pmatrix}\).</p>`,
      prompt: String.raw`Using part (b), solve the simultaneous equations
\[ x+4y=1,\qquad -2x-6y=3. \]`,
      hints: [String.raw`The coefficient matrix is \(B\).`, String.raw`\(\begin{pmatrix}x\\y\end{pmatrix}=B^{-1}\begin{pmatrix}1\\3\end{pmatrix}\).`],
      solution: String.raw`<p>The system is \(B\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}1\\3\end{pmatrix}\). Multiplying on the left by \(B^{-1}\):
\[ \begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}-3&-2\\1&\tfrac12\end{pmatrix}\begin{pmatrix}1\\3\end{pmatrix}=\begin{pmatrix}-3-6\\1+\tfrac32\end{pmatrix}=\begin{pmatrix}-9\\\tfrac52\end{pmatrix}. \]
So \(x=-9,\ y=\frac52\). Check: \(-9+4(\frac52)=1\), \(-2(-9)-6(\frac52)=18-15=3\).</p>`,
      answer: String.raw`\(x=-9,\ y=\tfrac52\)`
    },
    {
      id: "dec25-2d", kind: "exam", source: "Dec 2025 Q2(d)", paper: "dec25", qnum: 2, part: "d", marks: 2, section: "2.8", difficulty: 2,
      stem: "",
      prompt: String.raw`A square matrix \(X\) is <em>lower triangular</em> if every entry above the leading diagonal is 0, i.e. if \(i \lt j\) then \(x_{ij}=0\). Show that for any \(3\times3\) lower triangular matrix \(X\), the determinant \(\det(X)\) is the product of the entries on the leading diagonal.`,
      hints: [String.raw`Write \(X\) with general entries, putting zeros above the diagonal.`, String.raw`Expand along the top row: two of the three terms vanish.`],
      solution: String.raw`<p>A general \(3\times3\) lower triangular matrix is
\[ X=\begin{pmatrix}x_{11}&0&0\\x_{21}&x_{22}&0\\x_{31}&x_{32}&x_{33}\end{pmatrix}. \]
Expanding along the top row,
\[ \det X=x_{11}\begin{vmatrix}x_{22}&0\\x_{32}&x_{33}\end{vmatrix}-0\begin{vmatrix}x_{21}&0\\x_{31}&x_{33}\end{vmatrix}+0\begin{vmatrix}x_{21}&x_{22}\\x_{31}&x_{32}\end{vmatrix}=x_{11}\big(x_{22}x_{33}-0\cdot x_{32}\big)=x_{11}x_{22}x_{33}, \]
which is the product of the leading-diagonal entries. \(\square\)</p>`,
      answer: String.raw`\(\det X=x_{11}x_{22}x_{33}\)`
    },
    // ---------------- Drills ----------------
    {
      id: "mat-d1", kind: "drill", source: "Drill", paper: null, qnum: null, part: null, marks: null, section: "2.8", difficulty: 1,
      stem: "",
      prompt: String.raw`Compute \(\begin{vmatrix}2&1&0\\1&3&-1\\0&2&4\end{vmatrix}\) and state whether the matrix is invertible.`,
      hints: [String.raw`Expand along the top row; the third term has coefficient 0.`],
      solution: String.raw`<p>\[ 2\begin{vmatrix}3&-1\\2&4\end{vmatrix}-1\begin{vmatrix}1&-1\\0&4\end{vmatrix}+0=2(12+2)-1(4-0)=28-4=24. \]
Since \(24\ne0\), the matrix is invertible.</p>`,
      answer: String.raw`\(24\); invertible`
    },
    {
      id: "mat-d2", kind: "drill", source: "Drill", paper: null, qnum: null, part: null, marks: null, section: "2.7", difficulty: 2,
      stem: "",
      prompt: String.raw`Let \(A=\begin{pmatrix}2&1\\5&3\end{pmatrix}\) and \(B=\begin{pmatrix}1&0\\2&1\end{pmatrix}\). Find the \(2\times2\) matrix \(X\) such that \(AX=B\).`,
      hints: [String.raw`Multiply on the left by \(A^{-1}\): \(X=A^{-1}B\).`, String.raw`\(\det A=1\).`],
      solution: String.raw`<p>\(\det A=6-5=1\), so \(A^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}\). Multiplying \(AX=B\) on the left by \(A^{-1}\) gives
\[ X=A^{-1}B=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}\begin{pmatrix}1&0\\2&1\end{pmatrix}=\begin{pmatrix}3-2&0-1\\-5+4&0+2\end{pmatrix}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}. \]
Check: \(AX=\begin{pmatrix}2-1&-2+2\\5-3&-5+6\end{pmatrix}=\begin{pmatrix}1&0\\2&1\end{pmatrix}=B\). (Checks.) (Note \(BA^{-1}\) would be wrong: order matters.)</p>`,
      answer: String.raw`\(X=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}\)`
    },
    {
      id: "mat-d3", kind: "drill", source: "Drill", paper: null, qnum: null, part: null, marks: null, section: "2.10", difficulty: 1,
      stem: "",
      prompt: String.raw`(i) Write down the matrix \(R\) that rotates the plane anticlockwise about the origin by \(\frac{\pi}{3}\), and find the image of the point \((2,0)\). (ii) Write down the matrix \(F\) that reflects in the line \(y=x\), and find the image of \((3,1)\).`,
      hints: [String.raw`Rotation: \(\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}\).`, String.raw`Reflection: \(\begin{pmatrix}\cos2\psi&\sin2\psi\\\sin2\psi&-\cos2\psi\end{pmatrix}\) with \(\psi=\frac{\pi}{4}\).`],
      solution: String.raw`<p>(i) \(R=\begin{pmatrix}\cos\frac{\pi}{3}&-\sin\frac{\pi}{3}\\\sin\frac{\pi}{3}&\cos\frac{\pi}{3}\end{pmatrix}=\begin{pmatrix}\frac12&-\frac{\sqrt3}{2}\\\frac{\sqrt3}{2}&\frac12\end{pmatrix}\), and \(R\begin{pmatrix}2\\0\end{pmatrix}=\begin{pmatrix}1\\\sqrt3\end{pmatrix}\) (radius 2, angle \(\frac{\pi}{3}\), as expected).</p>
<p>(ii) The line \(y=x\) has \(\psi=\frac{\pi}{4}\), so \(2\psi=\frac{\pi}{2}\) and \(F=\begin{pmatrix}0&1\\1&0\end{pmatrix}\). Then \(F\begin{pmatrix}3\\1\end{pmatrix}=\begin{pmatrix}1\\3\end{pmatrix}\).</p>`,
      answer: String.raw`\(R=\begin{pmatrix}\frac12&-\frac{\sqrt3}{2}\\\frac{\sqrt3}{2}&\frac12\end{pmatrix}\), \((2,0)\mapsto(1,\sqrt3)\); \(F=\begin{pmatrix}0&1\\1&0\end{pmatrix}\), \((3,1)\mapsto(1,3)\)`
    }
  ]
});
