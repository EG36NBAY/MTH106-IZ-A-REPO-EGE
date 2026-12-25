/* Akış: iş kişiden kişiye gerçekten geçiyor mu? Her senaryo, ekranlardaki işlevlerle baştan sona oynatılır. */
const { test } = require('node:test'), assert = require('node:assert'), path = require('path'), fs = require('fs');
require('../araclar/dosyalar.js').forEach(d => require(path.join('..', d)));
require('../js/arayuz.js'); require('../js/kabuk.js'); fs.readdirSync(path.join(__dirname, '../js/ekran')).forEach(d => require('../js/ekran/' + d));
const I = globalThis.IZA, Y = I.yonetisim, K = I.akis, N = 'B-0417', duz = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

test('akış: her adımın kişisi, ekranı, kararı ve ekranda bir hedefi var; kişi o ekranı açabiliyor', () => {
  assert.ok(Object.keys(K.AKIS).length >= 4);
  for (const [id, a] of Object.entries(K.AKIS)) a.adim.forEach((x, i) => {
    const s = x.yol.split('/')[0], ait = s === 'isveren-aday' ? 'isveren-liste' : s; assert.ok(Y.kisiler[x.rol], id + i); assert.ok(Y.kisiler[x.rol].sayfa.includes(ait), id + i + ' ' + x.yol);
    assert.ok(Y.karar(x.karar), id + i); assert.ok(x.ad && x.ne && x.nasil, id + i); assert.ok(Y.baglar[x.hedef], id + i + ' hedef ' + x.hedef); if (x.kime) assert.ok(Y.kisiler[x.kime], id + i);
  });
});
test('akış: itirazın yolculuğu sekiz kişiden yedisinden geçer', () => { const r = new Set(K.AKIS.itiraz.adim.map(x => x.rol)); assert.deepStrictEqual([...r].sort(), ['aday', 'denetci', 'gozetmen', 'isveren', 'model', 'risk', 'teknik']); assert.ok(K.AKIS.itiraz.adim.length >= 10); });
for (const id of ['itiraz', 'durdurma', 'erisim', 'izin']) test('akış: "' + id + '" baştan sona oynar, her adım bir öncekinden sonra tamamlanır', () => {
  const D = I.durum.yeni(); K.hazirla(D, id); const n = K.AKIS[id].adim.length;
  for (let i = 0; i < n; i++) { const d = K.durum(D, id); assert.strictEqual(d.simdi, i, id + ' adım ' + (i + 1));
    const x = K.AKIS[id].adim[i], y = x.yol.split('/'); I.arayuz.ui.form = { rol: x.rol }; assert.ok(I.ekranlar[y[0]](D, y[1]).includes('data-y="' + x.hedef + '"'), id + ' adım ' + (i + 1) + ': ekranda ' + x.hedef + ' yok'); I.arayuz.ui.form = {};
    const r = K.yap(D, id); assert.ok(r, id + ' adım ' + (i + 1) + ' yapılamadı'); }
  assert.strictEqual(K.durum(D, id).simdi, n); assert.ok(I.istatistik.denetim(D).every(x => x.sonuc !== 'sorun'), JSON.stringify(I.istatistik.denetim(D).filter(x => x.sonuc === 'sorun').map(x => x.soru)));
});
test('akış: itiraz bitince aday öne çıkar, karar değişir, eski karar kayıtta kalır', () => {
  const D = I.durum.yeni(); K.hazirla(D, 'itiraz'); while (K.yap(D, 'itiraz')); assert.strictEqual(D.okuma(N).grup, 'once'); assert.strictEqual(D.karar(N).sonuc, 'ilerlet'); assert.strictEqual(D.s.sozluk, 'sözlük-2'); assert.ok(D.s.kayitlar.length >= 2); assert.strictEqual(D.s.kayitlar[0].sozluk, 'sözlük-1');
});
test('akış: adım ekranda elle yapılınca da ilerler; "bak" adımı ilgili sayfa açılınca tamamlanır', () => {
  const D = I.durum.yeni(); assert.strictEqual(K.durum(D, 'itiraz').simdi, 0); D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc(); assert.strictEqual(K.durum(D, 'itiraz').simdi, 1);
  D.gor(N); D.kararVer(N, { sonuc: 'olumsuz', olcut: 'excel', gerekce: 'Excel ile rapor hazırladığına dair bilgi bulamadım' }); const d = K.durum(D, 'itiraz'); assert.ok(K.AKIS.itiraz.adim[d.simdi].bak); K.sayfaAcildi(D, 'aday', 'aday-okuma'); assert.strictEqual(K.durum(D, 'itiraz').simdi, d.simdi + 1);
});
test('görüş: Risk ve Uyum yayımdan önce görüş yazar; karar yine Model Sahibinde kalır; danışılmadan yayım denetimde görünür', () => {
  const kur = () => { const D = I.durum.yeni(); K.hazirla(D, 'itiraz'); while (K.AKIS.itiraz.adim[K.durum(D, 'itiraz').simdi].rol !== 'risk') K.yap(D, 'itiraz'); return D; };
  const D = kur(); assert.ok(I.gorev.liste(D, 'risk').some(x => /görüş/i.test(x.baslik))); assert.strictEqual(D.surumGorus('gozetmen', true, 'Oran sınırın üstünde, yayımlanabilir').tamam, false); assert.strictEqual(D.surumGorus('risk', true, 'kısa').tamam, false); assert.ok(D.surumGorus('risk', false, 'Erkek adaylarda düşüş var, yeniden bakılsın').tamam);
  D.olcumGor('model'); assert.ok(D.surumYayimla('model').tamam, 'danışılan görüş bağlayıcı değildir');
  const E = kur(); E.olcumGor('model'); E.surumYayimla('model'); assert.ok(I.istatistik.denetim(E).some(x => /danış/i.test(x.soru) && x.sonuc === 'sorun'));
});
test('akış sayfası: seçilen senaryonun bütün adımları ve sıradaki kişinin ekranına giden bağlantı var', () => {
  const D = I.durum.yeni(); for (const id of Object.keys(K.AKIS)) { D.s.akis = { secili: id }; const h = I.akisEkrani.ciz(D), m = duz(h); K.AKIS[id].adim.forEach(x => assert.ok(m.includes(x.ad), id + ': ' + x.ad)); const s = K.AKIS[id].adim[K.durum(D, id).simdi]; assert.ok(h.includes('href="#/' + s.yol + '" data-rol="' + s.rol + '"'), id); }
});
test('devir: bir işlem başka birine iş düşürünce kime düştüğü söylenir', () => {
  const D = I.durum.yeni(); D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc(); D.gor(N); const once = I.gorev.anahtarlar(D); D.itirazEt(N, { konu: 'okuma', olcut: 'excel', metin: 'Bilgisayar İşletmenliği kursum var' }); assert.deepStrictEqual(I.gorev.devir(D, once, 'aday'), ['model']); assert.deepStrictEqual(I.gorev.devir(D, I.gorev.anahtarlar(D), 'aday'), []);
});
