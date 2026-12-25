/* Kabuk: kenar bölmesi, kişiler, sekmeler ve bekleyen iş sayıları. */
const { test } = require('node:test'), assert = require('node:assert'), path = require('path'), fs = require('fs');
require('../araclar/dosyalar.js').forEach(d => require(path.join('..', d)));
require('../js/arayuz.js'); require('../js/kabuk.js'); fs.readdirSync(path.join(__dirname, '../js/ekran')).forEach(d => require('../js/ekran/' + d));
const I = globalThis.IZA, Y = I.yonetisim, N = 'B-0417', duz = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const acik = () => { const D = I.durum.yeni(); D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc(); return D; };
const red = { sonuc: 'olumsuz', olcut: 'excel', gerekce: 'Excel ile rapor hazırladığına dair bilgi bulamadım' };
const isler = (D, r) => I.gorev.liste(D, r).map(x => x.anahtar);

test('kabuk: her sayfa en az bir kişinin sekmesinde, her sekme gerçek bir sayfada', () => {
  const hepsi = new Set(Object.values(Y.kisiler).flatMap(k => k.sayfa));
  for (const e of Y.ekranlar) if (e.id !== 'isveren-aday') assert.ok(hepsi.has(e.id), e.id);
  for (const s of hepsi) assert.ok(Y.ekran(s) && I.ekranlar[s], s);
});
test('kabuk: kenar bölmesinde her kişi bir kez, katmanının altında ve kendi ilk ekranına bağlı', () => {
  const h = I.kabuk.yanlik(acik(), 'model', 'ekip-bugun');
  for (const [r, P] of Object.entries(Y.kisiler)) { assert.ok(Y.katmanlar[P.katman], r); assert.strictEqual(h.split('id="kisi-' + r + '"').length, 2, r); assert.ok(h.includes('href="#/' + P.sayfa[0] + '" data-rol="' + r + '"'), r); assert.ok(!((Y.ekip[r] || {}).kapali || []).includes(P.sayfa[0]), r + ' ilk ekranı kapalı'); }
  assert.strictEqual((h.match(/aria-current="true"/g) || []).length, 1);
});
test('kabuk: kapalı sekme kilitli görünür ve ekran okuyucuya söylenir', () => { const h = I.kabuk.masa(acik(), 'risk', 'ekip-bugun'); assert.match(h, /kapali-sekme/); assert.match(duz(h), /Karar kaydı \(bu role kapalı\)/); });
test('kabuk: ürünün deneme olduğu ve önerinin sabit kuraldan geldiği her sayfanın üstünde yazar', () => { for (const r of [null, 'isveren', 'aday', 'denetci']) assert.match(duz(I.kabuk.ustCubuk(acik(), r)), /Deneme sürümü\. Kişiler ve veriler uydurma, önerileri sabit kurallar veriyor/); });
test('görevler: iş kişiden kişiye geçer ve yapılınca kendiliğinden kapanır', () => {
  const D = I.durum.yeni(); assert.deepStrictEqual(isler(D, 'isveren'), ['ilan']); D.ilanDuzelt(I.durum.ILAN_TEMIZ); assert.deepStrictEqual(isler(D, 'isveren'), ['ac']); D.siralamayiAc();
  D.gor(N); D.kararVer(N, red); assert.ok(isler(D, 'aday').some(x => /^karar-/.test(x))); assert.deepStrictEqual(isler(D, 'model'), []);
  D.itirazEt(N, { konu: 'okuma', olcut: 'excel', metin: 'Bilgisayar İşletmenliği kursum var' }); assert.strictEqual(isler(D, 'model').length, 1);
  D.itirazYanitla('model', D.itiraz(N).no, { hakli: true, herkes: true, yanit: 'Kursunuz tablo programını kapsıyor.' }); assert.deepStrictEqual(isler(D, 'model'), []); assert.strictEqual(isler(D, 'gozetmen').length, 1); assert.ok(isler(D, 'isveren').some(x => /^yeniden-/.test(x)));
  D.sozlukHazirla('gozetmen', 'bilgisayar işletmenliği*'); assert.deepStrictEqual(isler(D, 'gozetmen'), []); assert.deepStrictEqual(isler(D, 'model'), ['surum-sözlük-2']); D.olcumGor('model'); D.surumYayimla('model'); assert.deepStrictEqual(isler(D, 'model'), []);
  D.durdur('model', 'Kadın adaylar geride kalıyor'); D.etkiOlc('model'); assert.deepStrictEqual(isler(D, 'risk'), []); D.acmaIste('model', 'Sözlük düzeltildi, oran sınırın üstünde'); assert.deepStrictEqual(isler(D, 'risk'), ['onay']);
});
test('görevler: haber türündeki iş okununca biter ve bu bilgi saklanır', () => {
  const D = acik(); D.gor(N); D.kararVer(N, red); const once = isler(D, 'aday').length; I.gorev.okundu(D, 'aday', 'aday-durum'); assert.strictEqual(isler(D, 'aday').length, once - 1);
  const E = I.durum.yeni(JSON.parse(JSON.stringify(D.s))); assert.strictEqual(isler(E, 'aday').length, once - 1);
});
test('köprü: bariyer sıralamanın gerçek durumunu gösterir', () => {
  const D = I.durum.yeni(); assert.ok(!/bariyer kalkik/.test(I.giris.kopru(D))); assert.match(I.giris.yolDurumu(D)[1], /2 ayrımcı ifade/); D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc(); assert.match(I.giris.kopru(D), /bariyer kalkik/); D.durdur('model', 'Kadın adaylar geride kalıyor'); assert.ok(!/bariyer kalkik/.test(I.giris.kopru(D)));
});
test('ver8 ile karışmaz: tarayıcı kaydının adı ayrıdır', () => assert.match(fs.readFileSync(path.join(__dirname, '../js/uygulama.js'), 'utf8'), /ANAHTAR = 'iskoprusu-iza-08'/));
