/* Ekranlar düz metin üretir; bu yüzden tarayıcı açmadan denetlenebilir. */
const { test } = require('node:test'), assert = require('node:assert'), path = require('path'), fs = require('fs');
require('../araclar/dosyalar.js').forEach(d => require(path.join('..', d)));
require('../js/arayuz.js'); fs.readdirSync(path.join(__dirname, '../js/ekran')).forEach(d => require('../js/ekran/' + d));
const I = globalThis.IZA, duz = h => h.replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"');
const izler = JSON.parse(fs.readFileSync(path.join(__dirname, '../veri/kisisel-izler.json'), 'utf8'));
function acik() { const D = I.durum.yeni(); D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc(); return D; }

test('işveren: hiçbir katmanda ad, telefon, e-posta, okul ya da kişisel bilgi sızmaz', () => {
  const D = acik(); I.arayuz.ui.hepsiAcik = true;
  for (const no of D.aktifler()) {
    const b = D.basvuru(no), h = duz(I.ekranlar['isveren-aday'](D, no));
    assert.ok(!h.includes(b.kimlik.ad) && !h.includes(b.kimlik.eposta) && !h.includes(b.kimlik.telefon), no);
    (izler[no] || []).forEach(iz => assert.ok(!h.includes(iz), no + ': ' + iz));
  }
  for (const g of ['once', 'emin', 'kanit', 'okunamadi']) { I.arayuz.ui.form = { grup: g, kacTane: 2000 }; const h = duz(I.ekranlar['isveren-liste'](D)); for (const no of D.aktifler().slice(0, 300)) assert.ok(!h.includes(D.basvuru(no).kimlik.ad), no); }
  I.arayuz.ui.form = {}; I.arayuz.ui.hepsiAcik = false;
});
test('işveren: aday görüşmeye çağrılınca kimliği açılır, geri alınınca kapanır', () => {
  const D = acik(); assert.ok(!I.ekranlar['isveren-aday'](D, 'B-0417').includes('Nermin'));
  D.gor('B-0417'); D.kararVer('B-0417', { sonuc: 'ilerlet' }); assert.ok(I.ekranlar['isveren-aday'](D, 'B-0417').includes('Nermin'));
  D.kararGeriAl('B-0417'); assert.ok(!I.ekranlar['isveren-aday'](D, 'B-0417').includes('Nermin'));
});
test('işveren: puan ya da yüzde hiçbir başvuru sayfasında görünmez', () => {
  const D = acik(); I.arayuz.ui.hepsiAcik = true;
  for (const no of D.aktifler().slice(0, 200)) assert.ok(!/puanı|skoru|%\s?\d|\d\s?\/\s?(10|100)\b/.test(duz(I.ekranlar['isveren-aday'](D, no))), no);
  I.arayuz.ui.hepsiAcik = false;
});
test('işveren: dört gruptaki herkese listeden ulaşılır', () => {
  const D = acik(), gor = new Set();
  for (const g of ['once', 'emin', 'kanit', 'okunamadi']) { I.arayuz.ui.form = { grup: g, kacTane: 2000 }; for (const m of I.ekranlar['isveren-liste'](D).matchAll(/isveren-aday\/(B-\d+)/g)) gor.add(m[1]); }
  I.arayuz.ui.form = {}; assert.strictEqual(gor.size, 1200);
});
test('işveren: üç kişiye bakılmadan ilan kapanmaz; üçü de öne çıkmayanlardandır', () => {
  const D = acik(), uc = D.orneklem(); assert.strictEqual(uc.length, 3); uc.forEach(n => assert.notStrictEqual(D.okuma(n).grup, 'once'));
  assert.strictEqual(D.ilaniKapat(), false); uc.slice(0, 2).forEach(n => D.gor(n)); assert.strictEqual(D.ilaniKapat(), false); D.gor(uc[2]); assert.strictEqual(D.ilaniKapat(), true);
});
test('toplu ret yoktur: karar işlevi tek başvuru alır, listede karar düğmesi bulunmaz', () => {
  assert.ok(!/kararVer/.test(I.ekranlar['isveren-liste'](acik())));
});
