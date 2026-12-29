// فلتر الإساءة: زوّد أو شيل كلمات من القائمتين دول
const WORDS = 'غبي غبيه اغبيا متخلف متخلفه حقير حقيره زباله وسخ وسخه قذر قذره خول عرص شرموطه منيوك متناك كسمك احا fuck fucking shit bitch asshole bastard';
const PHRASES = ['يا حمار', 'يا كلب', 'يا حيوان', 'يا جاموس', 'ابن الكلب', 'ابن كلب', 'ابن وسخه', 'كس امك', 'يلعن ابوك', 'يلعن دينك'];
const norm = s => String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
  .replace(/[^a-z\u0621-\u064A]+/g, ' ').replace(/(.)\1{2,}/g, '$1').trim();
const set = new Set(WORDS.split(' ').map(norm)), phr = PHRASES.map(p => ' ' + norm(p) + ' ');
module.exports = text => { const n = norm(text); return n.split(' ').some(w => set.has(w) || set.has(w.replace(/^(و|يا|ال|وال)/, ''))) || phr.some(p => (' ' + n + ' ').includes(p)); };
