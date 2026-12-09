import { strict as assert } from 'node:assert';

const sigma = [2, 1, 0, 3];
function mex(arr) {
  let mask = 0;
  for (const x of arr) mask |= (1 << x);
  let g = 0;
  while (mask & (1 << g)) g++;
  return g;
}

// 1. Exhaustively check ALL 4^3 = 64 triples (a, b, c) = (u(y), u(y+s1), u(y+s2))!
//    Since y is a sink predecessor of BOTH y+s1 and y+s2, b != a and c != a ALWAYS hold (36 valid triples).
//    Sink recurrence: d := u(y+s3) = mex(a, b, c).
//    Dual wall recurrence holds at y iff sigma(a) == mex(sigma(b), sigma(c), sigma(d)).
function verifyTruthTable() {
  const failingTriples = [];
  for (let a = 0; a < 4; a++) {
    for (let b = 0; b < 4; b++) {
      if (b === a) continue;
      for (let c = 0; c < 4; c++) {
        if (c === a) continue;
        const d = mex([a, b, c]);
        const lhs = sigma[a];
        const rhs = mex([sigma[b], sigma[c], sigma[d]]);
        if (lhs !== rhs) {
          failingTriples.push([a, b, c]);
          // Check that EVERY failing valid triple is Pattern 1 ((0,3,3), (1,3,3)) or Pattern 2 ((3,x,x), x != 3):
          assert.ok(
            (a === 0 && b === 3 && c === 3) ||
            (a === 1 && b === 3 && c === 3) ||
            (a === 3 && b === c && b !== 3),
            `Unexpected failing triple (${a}, ${b}, ${c})`
          );
        }
      }
    }
  }
  assert.equal(failingTriples.length, 5);
  return failingTriples;
}

// 2. Exact closed-form word W(m, delta) matching Theorem 2 of arXiv:2601.18715v3
function gcd(a, b) {
  while (b !== 0) { const t = a % b; a = b; b = t; }
  return a;
}

function buildSinkWord(m, delta) {
  const q = Math.floor(delta / (2 * m));
  const r = delta % (2 * m);
  const out = [];
  const push = (v, cnt) => { for (let i = 0; i < cnt; i++) out.push(v); };

  if (r <= m) {
    // Case (i): W = 0^1 (1^m 2^m)^{q+1} 3^r (0^m 3^m)^q 0^{m-1}
    push(0, 1);
    for (let t = 0; t < q + 1; t++) { push(1, m); push(2, m); }
    push(3, r);
    for (let t = 0; t < q; t++) { push(0, m); push(3, m); }
    push(0, m - 1);
    return out;
  }

  // Case (ii): r = m + e, 1 <= e < m
  const e = r - m;
  const g = gcd(m, e);
  const steps = m / g;
  push(0, 1);
  for (let t = 0; t < q + 1; t++) { push(1, m); push(2, m); }
  let prev = 0;
  for (let i = 1; i < steps; i++) {
    const a = (i * e) % m;
    if (prev + e < m) {
      push(1, a);
      push(3, m - a);
      push(2, a);
      push(0, m - prev);
      for (let t = 0; t < q; t++) { push(3, m); push(0, m); }
      push(3, a);
      push(1, m - a);
      push(0, a);
      push(2, m - a);
      for (let t = 0; t < q; t++) { push(1, m); push(2, m); }
    } else {
      push(1, m); push(2, m);
      push(1, a);
      push(0, m - prev);
      push(3, m - e);
      push(2, a);
      push(3, e - a);
      push(0, m);
      for (let t = 0; t < q; t++) { push(3, m); push(0, m); }
      push(3, a);
      push(1, m - a);
      push(0, a);
      push(2, m - a);
      for (let t = 0; t < q; t++) { push(1, m); push(2, m); }
    }
    prev = a;
  }
  // Final suffix ending with 0^{m-1} (last 0 dropped since next period starts with 0^1)
  push(1, m); push(2, m);
  push(0, e);
  for (let t = 0; t < q + 1; t++) { push(3, m); push(0, m); }
  out.pop();
  return out;
}

console.log('=== Problem 07: Additive Sink vs Wall Full Nimber Duality Eq. (3) ===');
const fail64 = verifyTruthTable();
console.log(`64-entry dual-mex truth table verified: only ${JSON.stringify(fail64)} fail (exact Patterns 1 & 2).`);

let pairsChecked = 0;
for (let m = 1; m <= 10; m++) {
  for (let delta = 1; delta <= 35; delta++) {
    const s1 = m, s2 = m + delta, s3 = 2 * m + delta;
    const W = buildSinkWord(m, delta);
    const p = W.length;
    const N = Math.max(2 * p + s3 + 10, 60);
    const wall = new Int32Array(N);
    const sink = new Int32Array(N);
    for (let x = 0; x < N; x++) {
      // Wall
      const wMoves = [];
      for (const s of [s1, s2, s3]) if (x >= s) wMoves.push(wall[x - s]);
      wall[x] = mex(wMoves);
      // Sink
      if (x === 0) sink[0] = 0;
      else sink[x] = mex([x >= s1 ? sink[x - s1] : 0, x >= s2 ? sink[x - s2] : 0, x >= s3 ? sink[x - s3] : 0]);
    }
    // Check closed-form word matches v_sink across 2 full periods
    for (let x = 0; x < 2 * p; x++) {
      assert.equal(sink[x], W[x % p], `Sink word mismatch at m=${m}, d=${delta}, x=${x}`);
    }
    // Check Facts A, B, C, D cyclically on W
    const u = (idx) => W[((idx % p) + p) % p];
    for (let y = 0; y < p; y++) {
      if (u(y) === 1) assert.equal(u(y + m), 2, `Fact A failed at m=${m}, d=${delta}, y=${y}`);
      if (u(y) === 3) {
        assert.equal(u(y + m), 0, `Fact B failed at m=${m}, d=${delta}, y=${y}`);
        assert.ok(u(y - m) === 0 || u(y + delta) === 0, `Fact C failed at m=${m}, d=${delta}, y=${y}`);
        assert.equal(u(y - s2), 1, `Fact D failed at m=${m}, d=${delta}, y=${y}`);
      }
    }
    // Check initial values 0 <= x < s3 AND full Eq. (3) over 2 periods
    for (let x = 0; x < 2 * p; x++) {
      assert.equal(wall[x], sigma[u(-s2 - x)], `Eq. (3) failed at m=${m}, d=${delta}, x=${x}`);
    }
    pairsChecked++;
  }
}
console.log(`Verified closed-form word, Facts A-D, initial conditions, and Eq. (3) across ALL ${pairsChecked} pairs (1<=m<=10, 1<=delta<=35): PASS.`);
console.log('ALL CHECKS PASSED.');
