/* Aday tarafı ve uçtan uca bağ: adayın yaptığı, işverende ve kayıtta görünür. */
const { test } = require('node:test'), assert = require('node:assert'), path = require('path'), fs = require('fs');
require('../araclar/dosyalar.js').forEach(d => require(path.join('..', d)));
require('../js/arayuz.js'); fs.readdirSync(path.join(__dirname, '../js/ekran')).forEach(d => require('../js/ekran/' + d));
const I = globalThis.IZA, N = 'B-0417', duz = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const acik = () => { const D = I.durum.yeni(); D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc(); return D; };
const ekran = (D, ad, no) => duz(I.ekranlar[ad](D, no));
const hepsi = f => { I.arayuz.ui.hepsiAcik = true; try { return f(); } finally { I.arayuz.ui.hepsiAcik = false; } };

test('düzeltme: adayın eklediği bilgi okumayı yeniler, işveren görür, kayda geçer', () => {
  const D = acik(); assert.strictEqual(D.okuma(N).grup, 'kanit');
  const r = D.ekle(N, 'excel', 'Kooperatifte haftalık siparişleri Excel tablosunda tutuyorum');
  assert.strictEqual(r.tamam, true); assert.strictEqual(D.okuma(N).grup, 'once'); assert.ok(D.gruplar().once.includes(N));
  assert.ok(hepsi(() => ekran(D, 'isveren-aday', N)).includes('haftalık siparişleri Excel tablosunda')); assert.ok(D.olaylar(N).some(o => o.tur === 'duzeltme'));
});
test('düzeltme: tanınmayan ifade "yok" sayılmaz, insana kalır', () => { const D = acik(); D.ekle(N, 'excel', 'Kursta tablolar ve listeler yapmayı öğrendim'); assert.strictEqual(D.okuma(N).grup, 'emin'); });
test('düzeltme: yalnız eklendiği ölçütte sayılır; "bilmiyorum" kanıt olmaz', () => {
  const D = acik(); D.ekle('B-0002', 'iletisim', 'Excel ile rapor hazırladım'); assert.notStrictEqual(D.okuma('B-0002').olcutler.find(o => o.id === 'excel').durum, 'var');
  const E = acik(); E.ekle(N, 'excel', 'Excel bilmiyorum ama öğrenirim'); assert.strictEqual(E.okuma(N).olcutler.find(o => o.id === 'excel').durum, 'yok');
});
test('düzeltme: adayın yazdığı kişisel bilgi işverene kapalı gider', () => {
  const D = acik(); D.ekle(N, 'excel', 'Excel tablosu tutuyorum. 43 yaşındayım, iki çocuk annesiyim. Numaram 0500 000 44 17.');
  const h = hepsi(() => ekran(D, 'isveren-aday', N)); assert.ok(h.includes('Excel tablosu tutuyorum')); assert.ok(!/43 yaş|annesiyim|44 17/.test(h));
});
test('düzeltme geri alınabilir ve geri alma da kaydolur', () => { const D = acik(); D.ekle(N, 'excel', 'Excel tablosu tutuyorum'); D.ekSil(N, 0); assert.strictEqual(D.okuma(N).grup, 'kanit'); assert.strictEqual(D.olaylar(N).filter(o => o.tur === 'duzeltme').length, 2); });
test('itiraz: Model Sahibi\'ne gider, son tarihi 10 iş günüdür, işverende ve karar kaydında görünür', () => {
  const D = acik(); D.gor(N); D.kararVer(N, { sonuc: 'olumsuz', olcut: 'excel', gerekce: 'Excel ile rapor hazırladığına dair bilgi bulamadım' });
  const r = D.itirazEt(N, { konu: 'okuma', olcut: 'excel', metin: 'Bilgisayar İşletmenliği kursunda Excel öğrendim' });
  assert.strictEqual(r.tamam, true); const i = D.itiraz(N); assert.strictEqual(i.kime, 'model'); assert.strictEqual(i.sonTarih, '2027-01-08'); assert.strictEqual(i.durum, 'bekliyor');
  assert.match(D.karar(N).kayit.itiraz, /ITR-/); assert.ok(/itiraz/i.test(ekran(D, 'isveren-aday', N)));
});
test('itiraz: boş itiraz gönderilmez, ne yazılacağı söylenir; aynı anda iki itiraz açılmaz', () => {
  const D = acik(); assert.strictEqual(D.itirazEt(N, { konu: 'okuma', olcut: 'excel', metin: '' }).tamam, false); assert.strictEqual(D.itirazEt(N, { konu: 'okuma', metin: 'Kursum var, tablo yapıyorum' }).tamam, false);
  assert.ok(D.itirazEt(N, { konu: 'insan', metin: '' }).tamam); assert.strictEqual(D.itirazEt(N, { konu: 'insan', metin: '' }).tamam, false);
});
test('durum: insan bakmadıysa açıkça yazar, bakınca değişir', () => {
  const D = acik(); assert.match(ekran(D, 'aday-durum'), /insan bakmadı/); D.gor(N); assert.ok(!/insan bakmadı/.test(ekran(D, 'aday-durum')));
});
test('durum: işverenin gerekçesi adaya olduğu gibi ve kimin yazdığı belli olarak gider', () => {
  const D = acik(); D.gor(N); D.kararVer(N, { sonuc: 'olumsuz', olcut: 'excel', gerekce: 'Excel ile rapor hazırladığına dair bilgi bulamadım' });
  const h = ekran(D, 'aday-durum'); assert.match(h, /Excel ile rapor hazırladığına dair bilgi bulamadım/); assert.match(h, /İşveren/); assert.match(h, /[İi]tiraz/);
});
test('ilan bakılmadan kapanırsa adaya söylenir', () => { const D = acik(); D.orneklem().forEach(n => D.gor(n)); D.ilaniKapat(); if (!D.s.goruldu[N]) assert.match(ekran(D, 'aday-durum'), /bakılmadan|insan bakmadı/); });
test('aday hiçbir ekranda başka adayı, kaç kişi olduğunu ya da sırasını görmez', () => {
  const D = acik(); D.gor('B-0001'); D.gor('B-0002'); D.kararVer('B-0002', { sonuc: 'ilerlet' });
  hepsi(() => { for (const e of ['aday-ilan', 'aday-okuma', 'aday-durum', 'aday-itiraz']) { const h = ekran(D, e); assert.ok(!/B-0001|Aday 0001|Aday 0002|1\.200|\b201\b|\b818\b/.test(h), e); } });
});
test('aday ekranlarında "tarafsız", "anonim" ve boş teselli sözleri yoktur', () => {
  const D = acik(); hepsi(() => { for (const e of ['aday-ilan', 'aday-okuma', 'aday-durum', 'aday-itiraz']) assert.ok(!/tarafsız|maalesef|üzülerek|başarılar dileriz|anonimdir/i.test(ekran(D, e)), e); });
});
test('aday bildirimi: yapay zeka, yanılabilir, insan karar verir sözleri ilk katmandadır', () => {
  const h = I.ekranlar['aday-ilan'](acik()), ilk = duz(h.split('data-ac=')[0]); assert.match(ilk, /yapay zeka/i); assert.match(ilk, /yanılabilir/); assert.match(ilk, /insan|işveren/i);
});
