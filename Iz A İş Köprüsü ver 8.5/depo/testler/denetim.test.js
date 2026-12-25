/* ver6 denetiminde bulunan hatalar. Her test bir bulgunun geri gelmesini engeller. */
const { test } = require('node:test'), assert = require('node:assert'), path = require('path'), fs = require('fs');
require('../araclar/dosyalar.js').forEach(d => require(path.join('..', d)));
require('../js/arayuz.js'); fs.readdirSync(path.join(__dirname, '../js/ekran')).forEach(d => require('../js/ekran/' + d));
const I = globalThis.IZA, N = 'B-0417', duz = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const acik = () => { const D = I.durum.yeni(); D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc(); return D; };

test('B1: "Kuralları dene" sayfası gerçek başvuruları açmaz (rol ve kayıt atlanıyordu)', () => assert.ok(!/Başvuru no|B-0417/.test(I.ekranDene.ciz(acik()))));
test('B2: "insan baksın" isteği yanıtlanınca işverene ve adaya "hata sistemdeydi" denmez', () => {
  const D = acik(); D.itirazEt(N, { konu: 'insan', metin: '' }); D.itirazYanitla('model', D.itiraz(N).no, { hakli: true, yanit: 'İşverenden başvurunuza bakmasını istedik.' });
  assert.ok(!/Hata sistemdeydi/.test(duz(I.ekranlar['isveren-aday'](D, N)))); assert.ok(!/Haklıydınız/.test(duz(I.ekranlar['aday-itiraz'](D)))); assert.match(duz(I.ekranlar['isveren-aday'](D, N)), /bakmanızı istedi/);
});
test('B3: sıralama açıkken ilana ayrımcı ifade geri yazılırsa sıralama kapanır', () => { const D = acik(); D.ilanDuzelt(I.durum.ILAN_ILK); assert.strictEqual(D.s.acik, false); });
test('B4: sistem durdurulmuşken "İlanı kapat" sayfası sistemin okumasını göstermez', () => { const D = acik(); D.orneklem(); D.durdur('model', 'Okuma hatası inceleniyor'); assert.ok(!/class="isaret (var|kismen|yok|okunamadi)/.test(I.ekranlar['isveren-kapat'](D))); });
test('B5: sıralama hiç açılmadıysa "Sıralama çalışıyor" yazmaz', () => assert.ok(!/Sıralama çalışıyor/.test(duz(I.ekranlar['ekip-durdur'](I.durum.yeni())))));
test('B6: ölçüt adı "Görüşme" iş görüşmesiyle karışmaz', () => assert.ok(!I.sozluk.olcutler.some(o => o.kisa === 'Görüşme')));
test('B7: yüzdelerin ekleri doğru yazılır', () => {
  const e = I.gosterge.ek; for (const [s, b] of [['52', 'si'], ['74', 'ü'], ['5,4', 'ü'], ['68', 'i'], ['70', 'i'], ['90', 'ı'], ['36', 'sı'], ['19', 'u'], ['30', 'u'], ['100', 'ü'], ['13,3', 'ü'], ['40', 'ı']]) assert.strictEqual(e(s), b, s);
  assert.ok(!/%\d*[2346]'i\b/.test(I.gosterge.hepsi(acik()).map(g => g.cumle).join(' ')));
});
test('B8: sözlük işi beklerken başlık "Bekleyen itiraz yok" demez', () => {
  const D = acik(); D.itirazEt(N, { konu: 'okuma', olcut: 'excel', metin: 'Bilgisayar İşletmenliği kursum var' }); D.itirazYanitla('model', D.itiraz(N).no, { hakli: true, herkes: true, yanit: 'Kurs tablo programını kapsıyor, düzelttik.' });
  assert.ok(!/<h1>Bekleyen itiraz yok/.test(I.ekranlar['ekip-itiraz'](D)));
});
test('B9: karar geri alındıysa "karara itiraz" gönderilemez', () => { const D = acik(); assert.strictEqual(D.itirazEt(N, { konu: 'karar', metin: 'Bu gerekçe doğru değil bence' }).tamam, false); });
test('B10: üç kişilik kontrolün ne kadar zayıf olduğu ekranda yazar', () => { I.arayuz.ui.hepsiAcik = true; const h = duz(I.ekranlar['isveren-kapat'](acik())); I.arayuz.ui.hepsiAcik = false; assert.match(h, /yakalama olasılığı/); });
test('B16: hiç açılmamış başvuruya karar verilemez; adaya "bir insan bakmadı" ile "karar verildi" yan yana yazılmaz', () => {
  const D = acik(), k = { sonuc: 'olumsuz', olcut: 'excel', gerekce: 'Excel ile rapor hazırladığına dair bilgi bulamadım' };
  assert.strictEqual(D.kararVer('B-0417', k).tamam, false); D.gor('B-0417'); assert.strictEqual(D.kararVer('B-0417', k).tamam, true);
  assert.ok(!/Bir insan bakmadı/.test(duz(I.ekranlar['aday-durum'](D))));
});
test('B17: ekranda "varsayım" denen her sınır varsayım listesinde de var', () => {
  const v = fs.readFileSync(path.join(__dirname, '../docs/kararlar.md'), 'utf8').split('## Varsayımlar')[1];
  I.gosterge.hepsi(acik()).filter(g => /varsayım/.test(g.esik)).forEach(g => assert.ok(v.includes(g.ad), g.ad));
});
test('B-08.5: itiraz haklı bulunup sözlük henüz değişmemişken işveren başvuruyu açabilir; özet kimin doğruladığını yazar', () => {
  for (const herkes of [true, false]) { const D = I.durum.yeni(), N = 'B-0417'; D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc(); D.itirazEt(N, { konu: 'okuma', olcut: 'excel', metin: 'Bilgisayar İşletmenliği kursum var' }); D.itirazYanitla('model', D.itiraz(N).no, { hakli: true, herkes, yanit: 'Kursunuz tablo programını kapsıyor.' }); const o = D.okuma(N), z = I.ozet.yaz(D.basvuru(N), o); assert.strictEqual(z.cumleler.length, 5); if (!o.olcutler.find(x => x.id === 'excel').kanit.length) assert.ok(z.cumleler.some(c => /doğruladı/.test(c.metin)), z.cumleler.map(c => c.metin).join(' | ')); }
});
