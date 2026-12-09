# Formal Statements and Trust Boundaries

## Theorem 1 (Full Nimber Duality — Eq. 3 of `arXiv:2601.18715v3`)
For every additive 3-element subtraction set $S = \{m,\, m + \delta,\, 2m + \delta\}$ ($m, \delta \in \mathbb{Z}_{\ge 1}$), the wall and sink nimber sequences have equal period $p$ and satisfy
$$v_{\mathrm{wall}}([x]_p) = \sigma\big(v_{\mathrm{sink}}([-s_2 - x]_p)\big) \qquad \text{for all } x \in \mathbb{Z}_{\ge 0},$$
where $\sigma = (0 \leftrightarrow 2,\ 1 \leftrightarrow 1,\ 3 \leftrightarrow 3)$.

## Trust Boundaries

| Claim | Verification Status |
| :--- | :--- |
| 36-valid-triple Reduction Lemma ($b,c \ne a$; Patterns 1 & 2 are the 5 sole obstructions) | Exhaustively verified over all 36 valid triples (`verify.mjs`). |
| Facts A–D + initial values imply Eq. (3) | Pure finite deductive argument (`PROOF.md` §§1–3). |
| Closed-form `buildSinkWord`, Facts A–D, initial $0 \le x < s_3$, and Eq. (3) | Exhaustively verified across all 350 pairs $1 \le m \le 10, 1 \le \delta \le 35$ (`verify.mjs`, 0 failures); `PROOF.md` §2 outlines the general Case (i) & Case (ii) run-shift proof via `arXiv:2601.18715v3` Theorem 2. |
