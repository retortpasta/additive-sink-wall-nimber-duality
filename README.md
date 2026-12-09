# Full Nimber Duality (Eq. 3) for Additive Sink vs. Wall Subtraction

**Yusuke Saito** · December 9, 2026 · Unrefereed preprint

[Paper (PDF)](paper/main.pdf) · [日本語解説](README.ja.md) · [Proof](PROOF.md) · [Statements](STATEMENTS.md) · [Sources](SOURCES.md)

A complete proof resolving the **full nimber duality conjecture (Eq. 3)** of A. Bhagat, U. Larsson, H. Manabe, and T. Yamashita (`arXiv:2601.18715v3`, March 2026) for all $3$-element additive subtraction sets $S = \{m,\, m + \delta,\, 2m + \delta\}$ ($m, \delta \in \mathbb{N}$).

![Nimber Duality Diagram](figures/diagram.svg)

## Headline Theorem

For every $m, \delta \in \mathbb{Z}_{\ge 1}$, let $s_1 = m$, $s_2 = m + \delta$, $s_3 = 2m + \delta$. Then the wall and sink nimber sequences $v_{\mathrm{wall}}(x)$ and $v_{\mathrm{sink}}(x)$ are purely periodic with the same period $p$, and for **all** $x \ge 0$ (covering every nimber value $\{0, 1, 2, 3\}$, not only $0$-positions):

$$v_{\mathrm{wall}}([x]_p) = \sigma\big(v_{\mathrm{sink}}([-s_2 - x]_p)\big), \qquad \sigma = (0 \leftrightarrow 2,\ 1 \leftrightarrow 1,\ 3 \leftrightarrow 3).$$

## Quick Verification

```bash
node figures/draw.mjs
node verify.mjs
```

## Repository Contents

- [`PROOF.md`](PROOF.md) — Complete 36-valid-triple dual-mex reduction, universal sink invariants (Facts A–D), and initial-condition verification.
- [`STATEMENTS.md`](STATEMENTS.md) — Formal theorem statements and trust boundaries.
- [`SOURCES.md`](SOURCES.md) — Primary bibliography and dated (`2026-12-08`) novelty audit.
- [`paper/main.tex`](paper/main.tex) — Self-contained LaTeX manuscript.
- [`verify.mjs`](verify.mjs) — Exact 36-valid-triple truth-table proof and exhaustive verification across 350 pairs $(m, \delta) \in [1,10]\times[1,35]$.

## Scope & Transparency Notice

This work has not undergone external peer review; it was produced with AI assistance and verified both analytically and computationally via `verify.mjs`.
