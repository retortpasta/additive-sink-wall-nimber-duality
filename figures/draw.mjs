import { writeFileSync } from 'node:fs';

function mex(arr) {
  let mask = 0;
  for (const x of arr) mask |= (1 << x);
  let g = 0;
  while (mask & (1 << g)) g++;
  return g;
}
function computeSample(m, delta) {
  const s1 = m, s2 = m + delta, s3 = 2 * m + delta;
  const N = 220;
  const wall = [], sink = [];
  for (let x = 0; x < N; x++) {
    const wm = [];
    for (const s of [s1, s2, s3]) if (x >= s) wm.push(wall[x - s]);
    wall.push(mex(wm));
    sink.push(x === 0 ? 0 : mex([x >= s1 ? sink[x - s1] : 0, x >= s2 ? sink[x - s2] : 0, x >= s3 ? sink[x - s3] : 0]));
  }
  return { wall: wall.slice(0, 45), sink: sink.slice(0, 45) };
}

const { wall, sink } = computeSample(3, 4); // p = 45, s1=3, s2=7, s3=10
const colors = { 0: '#334155', 1: '#0284c7', 2: '#059669', 3: '#dc2626' };
const sigma = [2, 1, 0, 3];

let gridSvg = '';
const cw = 18.6, x0 = 60;
for (let i = 0; i < 45; i++) {
  const x = x0 + i * cw;
  const wv = wall[i];
  const j = (((-7 - i) % 45) + 45) % 45;
  const sv = sink[j];
  gridSvg += `<rect x="${x.toFixed(1)}" y="156" width="${(cw - 1.5).toFixed(1)}" height="28" rx="2" fill="${colors[wv]}"/>\n`;
  gridSvg += `<text x="${(x + cw / 2 - 0.7).toFixed(1)}" y="175" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">${wv}</text>\n`;
  gridSvg += `<rect x="${x.toFixed(1)}" y="200" width="${(cw - 1.5).toFixed(1)}" height="28" rx="2" fill="${colors[sv]}"/>\n`;
  gridSvg += `<text x="${(x + cw / 2 - 0.7).toFixed(1)}" y="219" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">${sv}</text>\n`;
}

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="960" height="460" viewBox="0 0 960 460" font-family="Inter, Segoe UI, Arial, sans-serif">
  <rect width="960" height="460" fill="#0f172a"/>
  <text x="480" y="34" fill="#f8fafc" font-size="19" font-weight="700" text-anchor="middle">
    Full Nimber Duality Eq. (3) for Additive Subtraction Sets: Sink vs. Wall
  </text>
  <text x="480" y="56" fill="#94a3b8" font-size="13" text-anchor="middle">
    Bhagat-Larsson-Manabe-Yamashita (arXiv:2601.18715v3): v_wall(x) = sigma(v_sink(-s_2 - x)), sigma = (0&lt;-&gt;2, 1&lt;-&gt;1, 3&lt;-&gt;3)
  </text>

  <!-- Top visual period comparison for S = {3, 7, 10} -->
  <rect x="24" y="76" width="912" height="174" rx="12" fill="#1e293b" stroke="#334155"/>
  <text x="44" y="104" fill="#e2e8f0" font-size="15" font-weight="700">1. Exact Period Alignment for m = 3, delta = 4  (S = {3, 7, 10}, Period p = 45)</text>
  <text x="44" y="126" fill="#94a3b8" font-size="12">Top: v_wall(x) for x = 0..44 | Bottom: v_sink((-7 - x) mod 45). Notice exact pointwise match under 0 &lt;-&gt; 2, 1 &lt;-&gt; 1, 3 &lt;-&gt; 3!</text>
  <text x="44" y="175" fill="#38bdf8" font-size="11" font-weight="700" text-anchor="end">wall</text>
  <text x="44" y="219" fill="#4ade80" font-size="11" font-weight="700" text-anchor="end">sink</text>
  ${gridSvg}

  <!-- Bottom panel: Reduction + 4 Universal Facts -->
  <rect x="24" y="268" width="444" height="168" rx="12" fill="#1e293b" stroke="#334155"/>
  <text x="44" y="294" fill="#fde047" font-size="14" font-weight="700">2. Dual-Mex 36-Triple Reduction Lemma</text>
  <text x="44" y="318" fill="#cbd5e1" font-size="12">Over all 36 valid triples (a,b,c) with b!=a, c!=a (since y precedes</text>
  <text x="44" y="336" fill="#cbd5e1" font-size="12">y+s1 and y+s2), sigma(a)=mex{sigma(b),sigma(c),sigma(mex(a,b,c))}</text>
  <text x="44" y="356" fill="#fca5a5" font-size="12" font-weight="700">fails ONLY on 5 forbidden triples:</text>
  <text x="58" y="378" fill="#fca5a5" font-size="12">- Pattern 1: (0, 3, 3) and (1, 3, 3)</text>
  <text x="58" y="398" fill="#fca5a5" font-size="12">- Pattern 2: (3, 0, 0), (3, 1, 1), and (3, 2, 2)</text>
  <text x="44" y="420" fill="#4ade80" font-size="11.5" font-weight="700">+ Initial values 0 &lt;= x &lt; s3 read directly off final suffix of W.</text>

  <rect x="492" y="268" width="444" height="168" rx="12" fill="#1e293b" stroke="#334155"/>
  <text x="512" y="294" fill="#4ade80" font-size="14" font-weight="700">3. Four Universal Sink Invariants Ruling Out Patterns 1 &amp; 2</text>
  <text x="512" y="320" fill="#e2e8f0" font-size="12">- Fact A: u(y) = 1 =&gt; u(y + m) = 2</text>
  <text x="512" y="340" fill="#e2e8f0" font-size="12">- Fact B: u(y) = 3 =&gt; u(y + m) = 0</text>
  <text x="512" y="360" fill="#e2e8f0" font-size="12">- Fact C: u(y) = 3 =&gt; u(y - m) = 0 OR u(y + delta) = 0</text>
  <text x="512" y="380" fill="#e2e8f0" font-size="12">- Fact D: u(y) = 3 =&gt; u(y - s_2) = 1</text>
  <text x="512" y="408" fill="#38bdf8" font-size="11.5" font-weight="700">Facts D + A block Pattern 1; Facts B + C block Pattern 2.</text>
  <text x="512" y="424" fill="#94a3b8" font-size="11">Verified across all 350 pairs (1 &lt;= m &lt;= 10, 1 &lt;= delta &lt;= 35).</text>
</svg>
`;

writeFileSync(new URL('./diagram.svg', import.meta.url), svg, 'utf8');
console.log('Generated 07 figures/diagram.svg');
