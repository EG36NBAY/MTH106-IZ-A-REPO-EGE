/* 08.5: giriş sekmeleri ("Ne anlatıyor?", "Size göre") ve derste geçen konular ile üç alıştırma. */
const { test } = require('node:test'), assert = require('node:assert'), path = require('path'), fs = require('fs');
require('../araclar/dosyalar.js').forEach(d => require(path.join('..', d)));
require('../js/arayuz.js'); require('../js/kabuk.js'); fs.readdirSync(path.join(__dirname, '../js/ekran')).forEach(d => require('../js/ekran/' + d));
const I = globalThis.IZA, A = I.anlatim, Y = I.yonetisim, DR = I.ders, ui = I.arayuz.ui, duz = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const acik = () => { const D = I.durum.yeni(); D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc(); return D; };
const varMi = (yol, rol, ne) => { const e = yol.split('/')[0]; assert.ok(['harita', 'akis', 'dene', 'test'].includes(e) || (Y.ekran(e) && (!rol || Y.kisiler[rol].sayfa.includes(e))), ne + ': ' + yol + ' ' + rol); };

test('ne anlatıyor: hikâyenin ve çalışanların bağlantıları gerçek ekrana, kanıtı gerçek test dosyasına gider', () => {
  const D = acik(); A.hikaye(D).forEach(h => varMi(h[2], h[3], h[0])); assert.strictEqual(A.hikaye(D).length, 6); A.CALISAN.forEach(x => { varMi(x.yol, '', x.ad); assert.ok(fs.existsSync(path.join(__dirname, '..', x.kanit)), x.kanit); assert.ok(x.nasil && x.neden && x.olmasa); });
});
test('ne anlatıyor: "Şimdi dene" denemelerinin hepsi doğru sonuç verir', () => { const D = acik(); const l = A.CALISAN.filter(x => x.canli); assert.ok(l.length >= 5); l.forEach(x => { const r = x.canli(D); assert.ok(r.tamam, x.ad + ': ' + r.yanit); assert.ok(!/undefined|NaN/.test(r.yanit)); }); });
test('size göre: her gezintide üç ya da daha çok durak var, hepsi açılır; şerit sıradakini gösterir', () => {
  const D = acik(); Object.entries(A.ROTA).forEach(([k, r]) => { assert.ok(r.durak.length >= 3 && I.ikon.YOL[r.simge], k); r.durak.forEach(d => varMi(d[0], d[1], k)); });
  assert.strictEqual(I.giris.rotaSeridi(D), ''); I.eylemler.rotaSec(D, 'ik'); assert.strictEqual(I.giris.rotaSeridi(D), ''); D.s.rota.i = 0; assert.match(duz(I.giris.rotaSeridi(D)), /1 \/ 4.*Sıradaki: Görüşme soruları/); D.s.rota.i = 3; assert.match(duz(I.giris.rotaSeridi(D)), /Gezintiyi bitir/);
  for (const f of ['ciz', 'anlat', 'size']) { const h = I.giris[f](D); assert.strictEqual((h.match(/class="giris-sekme"/g) || []).length, 1); assert.strictEqual((h.split('giris-sekme')[1].split('</nav>')[0].match(/aria-current/g) || []).length, 1); assert.ok(!/undefined|NaN/.test(duz(h))); }
});
test('ders konuları: her birinin yeri, kaynağı ve içeriği var; ekranda kapalı soru olarak durur', () => {
  const D = acik(), id = new Set(); assert.ok(DR.BLOK.length >= 30); DR.BLOK.forEach(b => { assert.ok(!id.has(b[1])); id.add(b[1]); assert.match(b[3], /^H\d+ s\.\d+/); varMi(b[0], '', b[1]); const h = b[4](D); assert.ok(duz(h).length > 80 && !/undefined|NaN/.test(duz(h)), b[1]); assert.ok(!/Nermin/.test(h), b[1]); });
  const h = I.arayuz.dersler(D, 'teknik-guvenlik/anonim'); assert.match(h, /aria-expanded="false"/); assert.strictEqual(I.arayuz.dersler(D, 'olmayan/yer'), '');
});
test('adillik hesabı: derste çözülen alıştırmanın sonucunu verir', () => {
  const r = DR.adil({ DP: 240, YN: 60, YP: 60, DN: 240 }, { DP: 120, YN: 80, YP: 20, DN: 180 }), y = v => Math.round(1000 * v) / 10; assert.deepStrictEqual([y(r.a.dogruluk), y(r.b.dogruluk), y(r.a.secilme), y(r.b.secilme), y(r.a.yakalama), y(r.b.yakalama), y(r.a.yanlis), y(r.b.yanlis)], [80, 75, 50, 35, 80, 60, 20, 10]); assert.ok(Math.abs(r.etki - .7) < 1e-9); assert.strictEqual(y(r.firsat), -20); assert.strictEqual(y(r.esitlik), -15);
  const k = DR.adil({ DP: 720, YN: 80, YP: 60, DN: 140 }, { DP: 182, YN: 98, YP: 24, DN: 96 }); assert.deepStrictEqual([y(k.a.secilme), y(k.b.secilme), y(k.esitlik), y(k.firsat)], [78, 51.5, -26.5, -25]); assert.strictEqual(k.etki.toFixed(2), '0.66'); assert.strictEqual(DR.adil({ DP: 1, YN: 0, YP: 0, DN: 0 }, { DP: 1, YN: 1, YP: 1, DN: 1 }), null); assert.strictEqual(DR.adil({ DP: NaN, YN: 1, YP: 1, DN: 1 }, { DP: 1, YN: 1, YP: 1, DN: 1 }), null);
});
test('kriz masası ve pano: işler RACI matrisinden, yanıtlar senaryodan gelir', () => {
  DR.KRIZ.is.forEach(x => assert.ok(I.raci.FAALIYET.find(f => f.id === x[0]), x[0])); assert.strictEqual(DR.KRIZ.kart.length, 7); DR.PANO.satir.forEach(x => assert.ok(['kayma', 'hata', 'sonuc'].includes(x[4]) && x[2].length === 3)); ui.form = Object.assign(ui.form, { kriz: {}, pano: {} }); assert.match(duz(I.dersEkran.pano()), /Bu bir senaryodur, ölçüm değil/); assert.match(duz(I.dersEkran.kriz()), /0 \/ 7 iş dolduruldu/);
});
