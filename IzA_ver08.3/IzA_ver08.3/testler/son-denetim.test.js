/* Son denetimdeki her kanıtı arar: ekranda o söz, testlerde o ad, depoda o dosya var mı? */
const { test } = require('node:test'), assert = require('node:assert'), path = require('path'), fs = require('fs');
require('../araclar/dosyalar.js').forEach(d => require(path.join('..', d)));
require('../js/arayuz.js'); fs.readdirSync(path.join(__dirname, '../js/ekran')).forEach(d => require('../js/ekran/' + d));
const I = globalThis.IZA, N = 'B-0417', ui = I.arayuz.ui, H = require('../araclar/hoca-kurallari.js'), S = require('../araclar/son-denetim.js'), kok = path.join(__dirname, '..');
const duz = h => h.replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ');
const oku = y => fs.readFileSync(path.join(kok, y), 'utf8');

// Öykünün üç anında bütün ekranların metni
const metin = {}, topla = (D, rol) => { ui.hepsiAcik = true; ui.form.rol = rol; Object.keys(I.ekranlar).forEach(e => { metin[e] = (metin[e] || '') + ' ' + duz(I.ekranlar[e](D, N)); }); ui.hepsiAcik = false; delete ui.form.rol; };
const D = I.durum.yeni(); D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc(); topla(D, 'model');
D.gor(N); D.kararVer(N, { sonuc: 'olumsuz', olcut: 'excel', gerekce: 'Excel ile rapor hazırladığına dair bilgi bulamadım' }); topla(D, 'model');
D.itirazEt(N, { konu: 'okuma', olcut: 'excel', metin: 'Bilgisayar İşletmenliği kursum var' }); topla(D, 'denetci');
const testAdlari = fs.readdirSync(__dirname).map(d => oku('testler/' + d)).join('\n').split('\n').filter(s => /^test\(/.test(s)).map(s => s.replace(/\\'/g, "'"));

test('son denetim: her kuralın durumu var, ✗ olmayan her satırın kanıtı var', () => {
  H.yonerge.concat(H.slayt).forEach(k => { const s = S[k[0]]; assert.ok(s, k[0]); assert.match(s[0], /^[✓≈✗]$/); assert.ok(s[1]); assert.ok(s[0] === '✗' || s[2].length, k[0] + ' kanıtsız'); });
  assert.strictEqual(Object.keys(S).length, H.yonerge.length + H.slayt.length);
});
test('son denetim: gösterilen her kanıt gerçekten yerinde', () => {
  const yok = [];
  Object.entries(S).forEach(([no, s]) => s[2].forEach(k => {
    if (k[0] === 'ekran' && !(metin[k[1]] || '').includes(k[2])) yok.push(no + ' ekran ' + k[1] + ': ' + k[2]);
    if (k[0] === 'test' && !testAdlari.some(t => t.includes(k[1]))) yok.push(no + ' test: ' + k[1]);
    if (k[0] === 'dosya' && !(fs.existsSync(path.join(kok, k[1])) && (!k[2] || oku(k[1]).includes(k[2])))) yok.push(no + ' dosya ' + k[1] + ': ' + k[2]);
  }));
  assert.deepStrictEqual(yok, []);
});
test('kod rehberi depodaki her kod ve veri dosyasını anlatır', () => {
  const r = oku('docs/kod-rehberi.md'), l = ['js', 'js/ekran', 'araclar', 'testler', 'veri', 'css'].flatMap(k => fs.readdirSync(path.join(kok, k)).filter(d => /\.\w+$/.test(d)).map(d => k + '/' + d));
  assert.deepStrictEqual(l.filter(d => !r.includes('`' + d + '`')), []);
});
