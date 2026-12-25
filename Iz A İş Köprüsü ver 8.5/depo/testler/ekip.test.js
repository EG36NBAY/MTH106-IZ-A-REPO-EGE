/* Yönetişim ekibi: yetkiler, itiraz yanıtı, yeni sürüm, durdurma, karar kaydı, göstergeler. */
const { test } = require('node:test'), assert = require('node:assert'), path = require('path'), fs = require('fs');
require('../araclar/dosyalar.js').forEach(d => require(path.join('..', d)));
require('../js/arayuz.js'); fs.readdirSync(path.join(__dirname, '../js/ekran')).forEach(d => require('../js/ekran/' + d));
const I = globalThis.IZA, Y = I.yonetisim, N = 'B-0417', ui = I.arayuz.ui, duz = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const acik = () => { const D = I.durum.yeni(); D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc(); return D; };
const itirazli = () => { const D = acik(); D.gor(N); D.kararVer(N, { sonuc: 'olumsuz', olcut: 'excel', gerekce: 'Excel ile rapor hazırladığına dair bilgi bulamadım' }); D.itirazEt(N, { konu: 'okuma', olcut: 'excel', metin: 'Bilgisayar İşletmenliği kursum var' }); return D; };
const yanit = { hakli: true, yanit: 'Kursunuz tablo programını kapsıyor, sistem bunu tanımıyordu.', herkes: true };
const ekran = (D, ad, rol, no) => { ui.form.rol = rol; ui.hepsiAcik = true; try { return duz(I.ekranlar[ad](D, no)); } finally { ui.hepsiAcik = false; delete ui.form.rol; } };
const yayimli = () => { const D = itirazli(); D.itirazYanitla('model', D.itiraz(N).no, yanit); D.sozlukHazirla('gozetmen', 'bilgisayar işletmenliği*'); D.olcumGor('model'); D.surumYayimla('model'); return D; };

test('itirazı yalnız Model Sahibi yanıtlar ve yanıtı gerekçesiz olamaz', () => {
  const D = itirazli(), no = D.itiraz(N).no; for (const r of ['risk', 'gozetmen', 'denetci']) assert.strictEqual(D.itirazYanitla(r, no, yanit).tamam, false, r);
  assert.strictEqual(D.itirazYanitla('model', no, { hakli: true, yanit: '' }).tamam, false); assert.strictEqual(D.itirazYanitla('model', no, yanit).tamam, true);
  assert.strictEqual(D.okuma(N).grup, 'once'); assert.strictEqual(D.itiraz(N).durum, 'hakli');
});
test('itiraz haksız bulunursa okuma değişmez ama aday gerekçeyi okur', () => {
  const D = itirazli(); D.itirazYanitla('model', D.itiraz(N).no, { hakli: false, yanit: 'Bu kurs tablo programını içermiyor, belgede yalnız yazı programı var.' });
  assert.strictEqual(D.okuma(N).grup, 'kanit'); assert.match(duz(I.ekranlar['aday-itiraz'](D)), /yalnız yazı programı/);
});
test('görev ayrılığı: sözlüğü Gözetmen hazırlar, Model Sahibi yayımlar', () => {
  const D = itirazli(); D.itirazYanitla('model', D.itiraz(N).no, yanit);
  assert.strictEqual(D.sozlukHazirla('model', 'bilgisayar işletmenliği*').tamam, false); assert.strictEqual(D.sozlukHazirla('gozetmen', 'bilgisayar işletmenliği*').tamam, true);
  assert.strictEqual(D.surumYayimla('gozetmen').tamam, false);
});
test('sözlük: itiraz edilen satırı bulmayan ya da çok geniş ifade kabul edilmez', () => {
  const D = itirazli(); D.itirazYanitla('model', D.itiraz(N).no, yanit);
  assert.strictEqual(D.sozlukHazirla('gozetmen', 'muhasebe sertifikası*').tamam, false); assert.strictEqual(D.sozlukHazirla('gozetmen', 'e*').tamam, false);
});
test('yeni sürüm adillik ölçümü görülmeden yayımlanamaz', () => {
  const D = itirazli(); D.itirazYanitla('model', D.itiraz(N).no, yanit); D.sozlukHazirla('gozetmen', 'bilgisayar işletmenliği*');
  assert.strictEqual(D.surumYayimla('model').tamam, false); assert.strictEqual(D.s.sozluk, 'sözlük-1'); D.olcumGor('model'); assert.strictEqual(D.surumYayimla('model').tamam, true); assert.strictEqual(D.s.sozluk, 'sözlük-2');
});
test('hata herkes için düzelir: aynı ifadeyi yazanların okuması da değişir, işveren uyarılır', () => {
  const D = yayimli(); assert.ok(D.s.degisenler.length > 50, String(D.s.degisenler.length)); assert.match(duz(I.ekranlar['isveren-liste'](D)), /grubu değişti/);
  assert.match(duz(I.ekranlar['aday-itiraz'](D)), /kişinin/);
});
test('kayıt: eski karar o günkü sözlükle yeniden kurulur, bugünkü okumadan farklı çıkar', () => {
  const D = yayimli(), k = D.s.kayitlar[0]; assert.strictEqual(D.yenidenKur(k).grup, 'kanit'); assert.strictEqual(D.yenidenKur(k).sozluk, 'sözlük-1'); assert.strictEqual(D.okuma(N).grup, 'once');
});
test('kayıt: saklanan durum geri yüklenince yeni sözlük de geri gelir', () => { const D = yayimli(), s = JSON.parse(JSON.stringify(D.s)), E = I.durum.yeni(s); assert.strictEqual(E.s.sozluk, 'sözlük-2'); assert.strictEqual(E.okuma(N).grup, 'once'); });
test('kayıt: kimin hangi başvuruyu açtığı yazılır, denetçinin bakışı da kaydolur', () => {
  const D = acik(); D.gor(N); D.kayitAc('denetci', N); const l = D.olaylar(N).filter(o => o.tur === 'goruntuleme').map(o => o.kim); assert.ok(l.some(x => /İşveren/.test(x)) && l.some(x => /Denetçi/.test(x)));
});
test('durdurma: yalnız Model Sahibi durdurur; açmak için ikinci bir kişi, Risk ve Uyum, onaylar', () => {
  const D = acik(); for (const r of ['risk', 'gozetmen', 'denetci']) assert.strictEqual(D.durdur(r, 'Kadın adaylar geride kalıyor').tamam, false, r);
  assert.strictEqual(D.durdur('model', '').tamam, false); assert.strictEqual(D.durdur('model', 'Kadın adaylar geride kalıyor').tamam, true); assert.ok(D.durduMu());
  assert.strictEqual(D.acmaOnayla('risk').tamam, false, 'istek yokken onay'); D.etkiOlc('model');
  assert.strictEqual(D.acmaIste('model', 'Sözlük düzeltildi, oran sınırın üstünde').tamam, true); assert.strictEqual(D.acmaOnayla('model').tamam, false, 'aynı kişi'); assert.ok(D.durduMu());
  assert.strictEqual(D.acmaOnayla('risk').tamam, true); assert.ok(!D.durduMu()); assert.strictEqual(D.olayDosyasi().adim, 4); D.olayKapat('model', 'İşverene ve etkilenen adaylara yazıldı'); assert.strictEqual(D.olayDosyasi().adim, 5);
});
test('durdurma: olay adımları atlanamaz', () => { const D = acik(); D.durdur('model', 'Kadın adaylar geride kalıyor'); assert.strictEqual(D.acmaIste('model', 'Düzeltildi, açalım artık').tamam, false); assert.strictEqual(D.olayKapat('model', 'Bitti gitti').tamam, false); });
test('durdurma: işveren grup görmez, başvurular tarih sırasıyla gelir', () => {
  const D = acik(); D.durdur('model', 'Kadın adaylar geride kalıyor'); const h = I.ekranlar['isveren-liste'](D);
  assert.ok(!/Önce bakılacaklar|Kanıt bulamadıklarımız/.test(h)); const no = [...h.matchAll(/isveren-aday\/(B-\d+)/g)].map(m => m[1]), t = no.map(n => D.basvuru(n).tarih); assert.ok(no.length >= 50); assert.deepStrictEqual(t, t.slice().sort());
  assert.ok(!/<mark/.test(I.ekranlar['isveren-aday'](D, N)));
});
test('göstergeler: her birinin eşiği, eylemi, hesap vereni ve ölçüm zamanı var; ölçülmeyene sayı yazılmaz', () => {
  const l = I.gosterge.hepsi(acik()); assert.ok(l.length >= 7);
  for (const g of l) { for (const a of ['ad', 'cumle', 'esik', 'eylem', 'a', 'zaman', 'nasil']) assert.ok(g[a], g.id + ' ' + a); if (g.durum === 'olculmedi') assert.match(g.cumle, /ölçülmedi/i); }
  assert.strictEqual(l.find(g => g.id === 'etki-cinsiyet').durum, 'incele'); assert.strictEqual(l.find(g => g.id === 'psi').durum, 'incele'); assert.ok(l.some(g => g.durum === 'olculmedi'));
});
test('göstergeler: düzeltmeden sonra etki oranı sınırın üstüne çıkar', () => assert.strictEqual(I.gosterge.hepsi(yayimli()).find(g => g.id === 'etki-cinsiyet').durum, 'iyi'));
test('gizleme ölçümü veriyle birlikte güncel', () => { const o = I.olcum.gizlemeOlc(JSON.parse(fs.readFileSync(path.join(__dirname, '../veri/kisisel-izler.json'), 'utf8'))); assert.strictEqual(I.gizlemeOlcumu.toplam, o.toplam); assert.strictEqual(I.gizlemeOlcumu.kacan, o.kacan.length); });
test('roller: kapalı ekranda başvuru bilgisi görünmez, kimin görebileceği yazar', () => {
  const D = itirazli(); for (const r of ['risk', 'gozetmen']) { const h = ekran(D, 'ekip-kayit', r, N); assert.match(h, /kapalı/); assert.ok(!/KRR-|0417|Excel ile rapor/.test(h), r); }
});
test('roller: Gözetmen, Risk ve Denetçi adayın adını ve kişisel bilgisini hiçbir ekranda görmez', () => {
  const D = itirazli(); D.itirazYanitla('model', D.itiraz(N).no, yanit); D.sozlukHazirla('gozetmen', 'bilgisayar işletmenliği*');
  for (const r of ['risk', 'gozetmen', 'denetci']) for (const e of ['ekip-bugun', 'ekip-itiraz', 'ekip-durdur', 'ekip-kayit', 'ekip-kart']) assert.ok(!/Nermin|0500 000|Kız Meslek|çocuklarım/.test(ekran(D, e, r, N)), r + ' ' + e);
});
test('sistem kartı sekiz bölümlüdür, sınırlar ve kullanım dışı alanlar ilk katmandadır, beş soru yanıtlıdır', () => {
  const h = I.ekranlar['ekip-kart'](acik()); assert.strictEqual(I.kart.bolumler.length, 8); const ilk = duz(h.split('data-ac=')[0]); assert.match(ilk, /Kullanılamayacağı yerler/); assert.match(ilk, /Nerede yanılır/); assert.strictEqual(I.kart.sorular(acik()).length, 5);
});
test('soyağacı: özgeçmişten karara yol var; sözlük bozulursa karar da etkilenir', () => { assert.ok(I.kart.ileri('ozgecmis').includes('karar')); assert.ok(I.kart.ileri('sozluk').includes('karar')); assert.ok(!I.kart.ileri('olcum').includes('grup')); });
test('yönetişim bağları: ekranlardaki her işaret listede, listedeki her bağ bir ekranda ve geçerli bir karara bağlı', () => {
  const kod = fs.readdirSync(path.join(__dirname, '../js/ekran')).map(d => fs.readFileSync(path.join(__dirname, '../js/ekran', d), 'utf8')).join('\n') + ['uygulama', 'kabuk', 'arayuz'].map(d => fs.readFileSync(path.join(__dirname, '../js/' + d + '.js'), 'utf8')).join('\n');
  const kullanilan = new Set([...kod.matchAll(/\bbag\('([\w-]+)'\)/g), ...kod.matchAll(/(?:sistem|insan)\([^\n]*?, '([a-z]+-[\w-]+)'\)/g)].map(m => m[1])), liste = new Set(Object.keys(Y.baglar));
  assert.deepStrictEqual([...kullanilan].filter(x => !liste.has(x)), []); assert.deepStrictEqual([...liste].filter(x => !kullanilan.has(x)), []);
  for (const [k, b] of Object.entries(Y.baglar)) { assert.ok(Y.karar(b.karar), k); assert.ok(b.oge.every(o => Y.ogeler[o]), k); }
  for (let o = 1; o <= 8; o++) assert.ok(Object.values(Y.baglar).some(b => b.oge.includes(o)), 'öğe ' + o);
});
