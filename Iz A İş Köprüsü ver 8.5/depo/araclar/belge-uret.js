/* belge-uret.js: docs/ içindeki tabloları js/yonetisim.js'ten üretir.
   Yalnız <!-- x:bas --> ile <!-- x:son --> arasını değiştirir; elle yazılan metne dokunmaz. */
const fs = require('fs'), path = require('path');
const kok = path.join(__dirname, '..');
require('./dosyalar.js').forEach(d => require('../' + d));
const Y = globalThis.IZA.yonetisim, H = require('./hoca-kurallari.js');
const satir = l => '| ' + l.map(x => String(x).replace(/\|/g, '\\|')).join(' | ') + ' |';
const tablo = (b, s) => [satir(b), satir(b.map(() => '---'))].concat(s.map(satir)).join('\n');
function yaz(dosya, ad, metin) {
  const y = path.join(kok, 'docs', dosya); let s = fs.readFileSync(y, 'utf8');
  const bas = '<!-- ' + ad + ':bas -->', son = '<!-- ' + ad + ':son -->';
  const i = s.indexOf(bas), j = s.indexOf(son);
  if (i < 0 || j < 0) throw new Error(dosya + ' içinde ' + ad + ' işareti yok');
  fs.writeFileSync(y, s.slice(0, i + bas.length) + '\n' + metin + '\n' + s.slice(j));
}
const ekranAdlari = no => Y.ekranlar.filter(e => e.id !== 'ekip-kararlar' && e.karar.includes(no)).map(e => e.ad).join(', ');
const kararTablo = on => tablo(['No', 'Soru', 'Karar', 'Elediğimiz seçenek ve nedeni', 'Hesap veren', 'Kaynak', 'Ekran'],
  Y.kararlar.filter(k => k.no[0] === on).map(k => [k.no, k.soru, k.karar, k.elenen + '. ' + k.neden, k.a, k.kaynak, ekranAdlari(k.no)]));
yaz('kararlar.md', 'dosya-kararlari', kararTablo('K'));
yaz('kararlar.md', 'urun-kararlari', kararTablo('U'));
// Hoca kuralları: durum ve kanıt araclar/son-denetim.js'ten gelir
const S = require('./son-denetim.js'), testDosyalari = fs.readdirSync(path.join(kok, 'testler'));
const yer = k => k[0] === 'ekran' ? 'ekran: ' + Y.ekranlar.find(e => e.id === k[1]).ad : k[0] === 'dosya' ? '`' + k[1] + '`'
  : '`testler/' + testDosyalari.find(d => fs.readFileSync(path.join(kok, 'testler', d), 'utf8').replace(/\\'/g, "'").split('\n').some(l => l.startsWith('test(') && l.includes(k[1]))) + '`';
const kurallar = l => tablo(['No', 'Kural', 'Kaynak', 'Durum', 'Kanıt', 'Nerede?'], l.map(k => [k[0], k[1], k[2], S[k[0]][0], S[k[0]][1], [...new Set(S[k[0]][2].map(yer))].join(', ') || 'yok']));
const say = (l, d) => l.filter(k => S[k[0]][0] === d).length;
yaz('hoca-kurallari.md', 'sayim', tablo(['', '✓ var', '≈ kısmen', '✗ yok', 'Toplam'], [['Yönerge', H.yonerge], ['Slaytlar', H.slayt], ['Hepsi', H.yonerge.concat(H.slayt)]].map(x => [x[0], say(x[1], '✓'), say(x[1], '≈'), say(x[1], '✗'), x[1].length])));
yaz('hoca-kurallari.md', 'yonerge', kurallar(H.yonerge));
yaz('hoca-kurallari.md', 'slayt', kurallar(H.slayt));
yaz('ekran-akisi.md', 'ekranlar', tablo(['Rol', 'Ekran', 'Yanıtladığı soru', 'Bakış', 'Neden?', 'Derine in'],
  Y.ekranlar.map(e => [Y.roller[e.rol].ad, e.ad, e.soru, e.bakis, e.neden, e.derin])));
yaz('esleme-tablosu.md', 'esleme', tablo(['Ekran', 'Yönetişim Dosyası\'ndaki bulgu', 'Dosya bölümü', 'Karar', 'Yönetişim öğesi'],
    Y.ekranlar.map(e => ['**' + e.ad + '** (' + Y.roller[e.rol].ad + ')', e.bulgu, e.bolum.length === 8 ? 'Hepsi' : e.bolum.map(b => b + '. ' + Y.dosya[b]).join('; '),
      e.id === 'ekip-kararlar' ? 'K1–K12, U1–U' + Y.kararlar.filter(k => k.no[0] === 'U').length : e.karar.join(', '), e.oge.map(o => o + '. ' + Y.ogeler[o]).join('; ')])));
yaz('esleme-tablosu.md', 'ogeler', tablo(['Öğe', 'Hangi ekranlarda?'], Object.keys(Y.ogeler).map(o => [o + '. ' + Y.ogeler[o],
    Y.ekranlar.filter(e => e.oge.includes(Number(o))).map(e => e.ad).join(', ')])));
// README: sentetik verinin dağılımı, dosyadan sayılır
const I = globalThis.IZA, D = I.durum.yeni(), n = D.aktifler(), yuzde = (a, b) => '%' + (100 * a / b).toFixed(1).replace('.', ',');
const dagilim = (alan, ad) => { const b = n.filter(x => I.olcumVerisi[x][alan]); return [...new Set(b.map(x => I.olcumVerisi[x][alan]))].sort().map(d => { const l = b.filter(x => I.olcumVerisi[x][alan] === d);
  return [ad(d), l.length, yuzde(l.length, b.length), yuzde(l.filter(x => !D.basvuru(x).okunur).length, l.length)]; }); };
yaz('../README.md', 'dagilim', tablo(['Beyan edilen grup', 'Başvuru', 'Beyan edenler içindeki payı', 'Dosyası okunamayan'],
  dagilim('cinsiyet', d => d === 'K' ? 'Kadın' : 'Erkek').concat(dagilim('yas', d => d + ' yaş'))));
const G = fs.readFileSync(path.join(kok, 'docs/yz-gunlugu.md'), 'utf8').split('\n').filter(l => /^\| \d+ \|/.test(l)), sayi = r => G.filter(l => r.test(l)).length;
yaz('teslim-kontrol.md', 'gunluk', tablo(['İstenen', 'Sayılan', 'Durum'], [['En az 12 kayıt', G.length, G.length >= 12 ? '✓' : '✗'], ['En az 3 yanılma', sayi(/Yapay zeka yanıldı/), sayi(/Yapay zeka yanıldı/) >= 3 ? '✓' : '✗'],
  ['"Ne yaptık ve ne öğrendik?" dolu', G.length - sayi(/grup dolduracak/), sayi(/grup dolduracak/) ? '✗ eksik, grup dolduracak' : '✓']]));
console.log('Belgeler güncellendi:', Y.kararlar.length, 'karar,', Y.ekranlar.length, 'ekran,', H.yonerge.length + H.slayt.length, 'kural');
