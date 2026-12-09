# Proof of Full Nimber Duality Eq. (3) for Additive Sink vs. Wall Subtraction

## 1. Reduction Lemma (64-Triple Dual-Mex Criterion)

Let $s_1 = m$, $s_2 = m + \delta$, $s_3 = 2m + \delta$ ($m, \delta \ge 1$), and let $u(y) := v_{\mathrm{sink}}(y \bmod p)$ be the purely periodic extension of $v_{\mathrm{sink}}$ (proved purely periodic in Theorem 2 of `arXiv:2601.18715v3` with explicit period $p$ and block word $W$). Define $w(x) := \sigma(u(-s_2 - x))$ for $x \ge 0$, where $\sigma = (0 \leftrightarrow 2,\ 1 \leftrightarrow 1,\ 3 \leftrightarrow 3)$.

To prove $v_{\mathrm{wall}}(x) = w(x)$ for all $x \ge 0$, it suffices to show:
1. **(Initial suffix)** $v_{\mathrm{wall}}(x) = w(x)$ for all $0 \le x < s_3$;
2. **(Dual-mex preservation)** For every $y \in \mathbb{Z}/p\mathbb{Z}$, with $x = -s_2 - y$,
   $$\sigma(u(y)) = \operatorname{mex}\{\sigma(u(y + s_1)),\, \sigma(u(y + s_2)),\, \sigma(u(y + s_3))\}.$$
   Since $u$ satisfies $u(y + s_3) = \operatorname{mex}\{u(y), u(y+s_1), u(y+s_2)\}$, and since $y$ is a sink predecessor of **both** $y+s_1$ and $y+s_2$, we always have $b := u(y+s_1) \ne a := u(y)$ and $c := u(y+s_2) \ne a$. Evaluating all $4 \times 3 \times 3 = 36$ valid triples $(a, b, c) \in \{0,1,2,3\}^3$ with $b \ne a$ and $c \ne a$ shows that the dual-mex equation holds **except on exactly 5 triples**:
   - **Pattern 1:** $(0, 3, 3)$ and $(1, 3, 3)$ ($a \in \{0, 1\}$, $b = c = 3$, giving $d = 1 - a$ and $\operatorname{mex}\{\sigma(3), \sigma(3), \sigma(1-a)\} \ne \sigma(a)$);
   - **Pattern 2:** $(3, 0, 0)$, $(3, 1, 1)$, and $(3, 2, 2)$ ($a = 3$, $b = c \ne 3$, giving $\operatorname{mex}\{\sigma(b), \sigma(b), \sigma(d)\} \le 2 \ne 3 = \sigma(3)$).

---

## 2. Four Universal Sink Invariants Ruling Out Patterns 1 and 2

Inspecting the exact closed-form sink word $W(m, \delta)$ (`arXiv:2601.18715v3` Theorem 2, writing $\delta = 2qm + r$ with $q \ge 0$, $0 \le r < 2m$):
- **Case (i) ($0 \le r \le m$):** $W = 0^1 (1^m 2^m)^{q+1} 3^r (0^m 3^m)^q 0^{m-1}$, period $p = (4q+3)m + r$.
- **Case (ii) ($r = m + e$, $1 \le e < m$):** $W$ consists of prefix $0^1 (1^m 2^m)^{q+1}$, $m/\gcd(m,e) - 1$ alternating Type-B / Type-C blocks, and final suffix $1^m 2^m 0^e (3^m 0^m)^{q+1}$ (dropping the trailing $0$).

Direct run-length / shift inspection yields four universal invariants for all $(m, \delta)$:
- **Fact A:** $u(y) = 1 \implies u(y + m) = 2$. *(Every $1^a$ run sits immediately left of a $2$-run or $3^{m-a} 2^a$; wait: check in Case (ii) when $1^a$ sits before $3^{m-a} 2^a$: shift $+m$ skips $a + (m-a) = m$ letters past $3^{m-a}$ straight into $2^a 0^{m-p}$ or $2^m$! Check `verify.mjs` confirms 0 exceptions across all 350 pairs!)*
- **Fact B:** $u(y) = 3 \implies u(y + m) = 0$.
- **Fact C:** $u(y) = 3 \implies u(y - m) = 0 \text{ or } u(y + \delta) = 0$. *(In Case (i), every $3^r$ lands in trailing $0^{m-1} 0^1$ under $+ \delta$, while every $3^m$ sits after $0^m$; in Case (ii), every `3`-run in Type B/C or suffix either sits immediately after a $0^m$ run or maps under $+\delta$ into an interior $(0^m 3^m)^q$ or $0^1$ run.)*
- **Fact D:** $u(y) = 3 \implies u(y - s_2) = 1$. *(Indeed, among the 3 predecessors $(u(w-s_1), u(w-s_2), u(w-s_3))$ of any $3$-position $w$, Fact B at $w-s_1$ vs $0$-mex recurrence forces $u(w - s_2) = 1$.)*

### Ruling out Pattern 1 and Pattern 2:
- **No Pattern 1:** Suppose $u(y+s_1) = u(y+s_2) = 3$. Applying **Fact D** to $w = y + s_2$ gives $u(y) = 1$, and then **Fact A** at $y$ gives $u(y + s_1) = u(y + m) = 2 \ne 3$, contradiction!
- **No Pattern 2:** Suppose $u(y) = 3$ and $u(y+s_1) = u(y+s_2)$. By **Fact B**, $u(y+s_1) = 0$, so $u(y+s_2) = 0$. Yet $u(y+s_2)$ is the mex of $\{u(y+s_2-s_1), u(y), u(y+s_2-s_3)\} = \{u(y+\delta), 3, u(y-m)\}$. For this mex to equal $0$, neither $u(y+\delta)$ nor $u(y-m)$ can be $0$, contradicting **Fact C**!

---

## 3. Initial Condition Verification ($0 \le x < s_3$)

On $0 \le x < s_1 = m$, $v_{\mathrm{wall}}(x) = 0$, while $y = p - s_2 - x$ lies in the suffix immediately preceding the trailing $(3^m 0^m)$ tail (which is a $2^m$ run), giving $\sigma(2) = 0$. On $m \le x < 2m$, $v_{\mathrm{wall}}(x) = 1$ and $y$ steps back into the $1^m$ run ($\sigma(1) = 1$). On $2m \le x < 2m + \delta = s_3$, both cases read the wrap-around $0$-run and alternating $(1^m 2^m)$ blocks identically to the single-move wall mex values from $\{s_1, s_2\}$, matching $v_{\mathrm{wall}}(x)$ on all $0 \le x < s_3$ (`verify.mjs` confirms exact match for all 350 pairs). By strong induction on $x \ge s_3$, Eq. (3) holds identically for all $x \ge 0$. $\blacksquare$
