// أسئلة رياضية صعبة بتتولد تلقائي
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), N = n => R(1, n) * (Math.random() < .5 ? -1 : 1);
const S = n => n < 0 ? ' − ' + -n : ' + ' + n, M = s => '\u2066' + s + '\u2069';
const circ = (h, k, r) => M(`(x${S(-h)})² + (y${S(-k)})² = ${r * r}`);
const gen = [
  () => { const p = R(2, 9), q = R(2, 9); return [`مجموع جذري المعادلة ${M(`x² − ${p+q}x + ${p*q} = 0`)}`, p + q, [p * q, -(p + q), p + q + 2]] },
  () => { const a = R(2, 12); return [`قيمة النهاية عندما x تؤول إلى ${a} للدالة ${M(`(x² − ${a*a}) ÷ (x − ${a})`)}`, 2 * a, [a, 0, a * a]] },
  () => { const a = R(2, 9), d = R(2, 7), n = R(10, 25); return [`مجموع أول ${n} حدًا من متتابعة حسابية حدها الأول ${a} وأساسها ${d}`, n * (2*a + (n-1)*d) / 2, [a + (n-1)*d, n * (a + d), n * (2*a + n*d) / 2]] },
  () => { const [x, y, z] = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]][R(0, 3)], k = R(1, 5), p = R(1, 9); return [`المسافة بين النقطتين ${M(`(${p}, ${p})`)} و ${M(`(${p+x*k}, ${p+y*k})`)}`, z * k, [(x + y) * k, z * k + 1, y * k]] },
  () => { const b = R(2, 5), n = R(2, 6); return [`قيمة ${M(`log ${b**n}`)} للأساس ${b}`, n, [n + 1, n - 1, b]] },
  () => { const a = N(9), b = N(9), c = N(9), d = N(9); return [`محدد المصفوفة التي صفها الأول ${M(`(${a} , ${b})`)} وصفها الثاني ${M(`(${c} , ${d})`)}`, a*d - b*c, [a*d + b*c, a*c - b*d, b*c - a*d]] },
  () => { const n = R(6, 12); return [`بكم طريقة نختار لجنة من 3 طلاب من بين ${n} طلاب؟`, n*(n-1)*(n-2)/6, [n*(n-1)*(n-2), n*(n-1)/2, 3*n]] },
  () => { const a = N(5), b = N(8), x = R(1, 5); return [`المشتقة الثانية للدالة ${M(`f(x) = ${a}x⁴${S(b)}x²`)} عند ${M(`x = ${x}`)}`, 12*a*x*x + 2*b, [4*a*x**3 + 2*b*x, 12*a*x + 2*b, 12*a*x*x + b]] },
  () => { const x = R(3, 15), y = R(2, x - 1); return [`إذا كان ${M(`x + y = ${x+y}`)} و ${M(`x − y = ${x-y}`)} فما قيمة ${M('x × y')}؟`, x*y, [x*y + x, x + y, x*x - y*y]] },
  () => { const a = N(6), b = N(8), c = N(9), x = N(4); return [`إذا كانت ${M(`f(x) = ${a}x³${S(b)}x²${S(c)}x`)} فما قيمة ${M(`f′(${x})`)}؟`, 3*a*x*x + 2*b*x + c, [3*a*x*x + b*x + c, a*x*x + 2*b*x + c, 3*a*x*x - 2*b*x + c]] },
  () => { const m = N(5), c = N(7), x = N(4), d = R(1, 4), L = (p, q) => M(`y = ${p}x${S(q)}`); return [`معادلة المستقيم المار بالنقطتين ${M(`(${x}, ${m*x+c})`)} و ${M(`(${x+d}, ${m*(x+d)+c})`)}`, L(m, c), [L(-m, c), L(m, -c), L(m, c + m)]] },
  () => { const h = N(6), k = N(6), r = R(3, 9); return [`معادلة الدائرة ذات المركز ${M(`(${h}, ${k})`)} ونصف القطر ${r}`, circ(h, k, r), [circ(-h, -k, r), circ(h, -k, r), circ(h, k, r + 1)]] },
  () => { const h = N(7), k = N(7), r = R(3, 9), P = (a, b) => M(`(${a}, ${b})`); return [`مركز الدائرة ${M(`x² + y²${S(-2*h)}x${S(-2*k)}y${S(h*h+k*k-r*r)} = 0`)}`, P(h, k), [P(-h, -k), P(2*h, 2*k), P(h, -k)]] },
  () => { const a = R(13, 48), b = R(12, 39), c = R(6, 19), d = R(11, 60); return [`احسب ${M(`${a} × ${b} − ${c}² + ${d*c} ÷ ${c}`)}`, a*b - c*c + d, [a*b - c*c + d + 10, a*b - 2*c + d, a*b + c*c + d]] },
  () => { const a = R(1, 5), b = N(6), n = R(2, 5); return [`التكامل من 0 إلى ${n} للدالة ${M(`${3*a}x²${S(2*b)}x`)}`, a*n**3 + b*n*n, [a*n**3 - b*n*n, 3*a*n*n + 2*b*n, a*n**3 + 2*b*n]] },
];
let bag = [];
module.exports = () => {
  if (!bag.length) bag = [...gen].sort(() => Math.random() - .5);
  const [q, ans, wrong] = bag.pop()(), o = [...new Set([ans, ...wrong].map(String))];
  for (let i = 1; o.length < 4; i++) o.push(String(Number(ans) + 7 * i));
  o.sort(() => Math.random() - .5);
  return { q, o, c: o.indexOf(String(ans)) };
};
