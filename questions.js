// أسئلة رياضية صعبة بتتولد تلقائي
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), N = n => R(1, n) * (Math.random() < .5 ? -1 : 1);
const S = n => n < 0 ? ' − ' + -n : ' + ' + n, M = s => '\u2066' + s + '\u2069';
const circ = (h, k, r) => M(`(x${S(-h)})² + (y${S(-k)})² = ${r * r}`);
const gen = [
  () => { const a = N(6), b = N(8), c = N(9), x = N(4); return [`إذا كانت ${M(`f(x) = ${a}x³${S(b)}x²${S(c)}x`)} فما قيمة ${M(`f′(${x})`)}؟`, 3*a*x*x + 2*b*x + c, [3*a*x*x + b*x + c, a*x*x + 2*b*x + c, 3*a*x*x - 2*b*x + c]] },
  () => { const m = N(5), c = N(7), x = N(4), d = R(1, 4), L = (p, q) => M(`y = ${p}x${S(q)}`); return [`معادلة المستقيم المار بالنقطتين ${M(`(${x}, ${m*x+c})`)} و ${M(`(${x+d}, ${m*(x+d)+c})`)}`, L(m, c), [L(-m, c), L(m, -c), L(m, c + m)]] },
  () => { const h = N(6), k = N(6), r = R(3, 9); return [`معادلة الدائرة ذات المركز ${M(`(${h}, ${k})`)} ونصف القطر ${r}`, circ(h, k, r), [circ(-h, -k, r), circ(h, -k, r), circ(h, k, r + 1)]] },
  () => { const h = N(7), k = N(7), r = R(3, 9), P = (a, b) => M(`(${a}, ${b})`); return [`مركز الدائرة ${M(`x² + y²${S(-2*h)}x${S(-2*k)}y${S(h*h+k*k-r*r)} = 0`)}`, P(h, k), [P(-h, -k), P(2*h, 2*k), P(h, -k)]] },
  () => { const a = R(13, 48), b = R(12, 39), c = R(6, 19), d = R(11, 60); return [`احسب ${M(`${a} × ${b} − ${c}² + ${d*c} ÷ ${c}`)}`, a*b - c*c + d, [a*b - c*c + d + 10, a*b - 2*c + d, a*b + c*c + d]] },
  () => { const a = R(1, 5), b = N(6), n = R(2, 5); return [`التكامل من 0 إلى ${n} للدالة ${M(`${3*a}x²${S(2*b)}x`)}`, a*n**3 + b*n*n, [a*n**3 - b*n*n, 3*a*n*n + 2*b*n, a*n**3 + 2*b*n]] },
];
module.exports = () => {
  const [q, ans, wrong] = gen[R(0, gen.length - 1)](), o = [...new Set([ans, ...wrong].map(String))];
  for (let i = 1; o.length < 4; i++) o.push(String(Number(ans) + 7 * i));
  o.sort(() => Math.random() - .5);
  return { q, o, c: o.indexOf(String(ans)) };
};
