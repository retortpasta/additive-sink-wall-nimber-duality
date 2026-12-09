# 加法的減算ゲームにおける Sink vs Wall 完全ニム数双対性予想 (Eq. 3) の証明

**Yusuke Saito** · 2026年12月9日 · 未査読プレプリント

[論文 (PDF)](paper/main.pdf) · [English README](README.md) · [証明全文](PROOF.md) · [定理と信頼境界](STATEMENTS.md) · [一次資料](SOURCES.md)

A. Bhagat, U. Larsson, H. Manabe, T. Yamashita (`arXiv:2601.18715v3`, 2026年3月) において $0$-局面以外の一般ニム数 $\{0,1,2,3\}$ について未解決であった予想式 **Eq. (3)** を、すべての $m, \delta \in \mathbb{N}$ について完全証明しました。

![ニム数双対性図](figures/diagram.svg)

## 主定理

任意の $m, \delta \in \mathbb{Z}_{\ge 1}$ と減算集合 $S = \{s_1, s_2, s_3\} = \{m,\, m+\delta,\, 2m+\delta\}$ に対し、Wall 型と Sink 型のニム数列は同一周期 $p$ の純周期列となり、すべての $x \ge 0$ について次が厳密に成り立つ：

$$v_{\mathrm{wall}}([x]_p) = \sigma\big(v_{\mathrm{sink}}([-s_2 - x]_p)\big), \qquad \sigma = (0 \leftrightarrow 2,\ 1 \leftrightarrow 1,\ 3 \leftrightarrow 3).$$

## 検証方法

```bash
node figures/draw.mjs
node verify.mjs
```

## 注意事項

本研究は査読前プレプリントであり、AI支援のもとで導出され、`verify.mjs` で 36 通りの有効三つ組真理値表と 350 組の $(m,\delta)$ の全数検算を行っています。
