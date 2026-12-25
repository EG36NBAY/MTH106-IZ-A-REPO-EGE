/* Ders haritası: 13 haftanın her konusu bir ekrana bağlı mı, gösterdiği söz o ekranın o bölümünde gerçekten yazıyor mu? */
const { test } = require('node:test'), assert = require('node:assert'), path = require('path'), fs = require('fs');
require('../araclar/dosyalar.js').forEach(d => require(path.join('..', d)));
require('../js/arayuz.js'); require('../js/kabuk.js'); fs.readdirSync(path.join(__dirname, '../js/ekran')).forEach(d => require('../js/ekran/' + d));
const I = globalThis.IZA, Y = I.yonetisim, H = I.harita, ui = I.arayuz.ui, N = 'B-0417', duz = h => h.replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ');
const D = I.durum.yeni(); D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc(); D.gor(N); D.kararVer(N, { sonuc: 'olumsuz', olcut: 'excel', gerekce: 'Excel ile rapor hazırladığına dair bilgi bulamadım' });
function metin(yol) { const [e, b] = yol.split('/'), r = Y.kimin(e, null); ui.form.rol = Y.ekip[r] ? r : 'model'; ui.hepsiAcik = !b; ui.acik = {}; if (b) ui.hepsiAcik = false; const eski = I.arayuz.katman; let h = I.ekranlar[e](D, b || (e === 'ekip-kayit' || e === 'isveren-aday' ? N : undefined)); ui.hepsiAcik = false; delete ui.form.rol; return { h, t: duz(h) }; }

test('harita: 13 hafta var, her haftada en az beş konu; her konuda kaynak ve durum yazar', () => {
  assert.deepStrictEqual(H.hafta.map(h => h.id), [...Array(13)].map((_, i) => 'H' + (i + 1))); H.hafta.forEach(h => { assert.ok(h.l.length >= 5, h.id); h.l.forEach(x => { assert.match(x.kaynak, /^s\.\d+/, x.konu); assert.match(x.hal, /^(var|kismen|yok)$/); assert.ok(x.hal === 'var' || x.not, h.id + ' ' + x.konu + ': eksikse nedeni yazmalı'); }); });
});
test('harita: Yönerge\'nin sekiz Dosya bölümü, İz A teslimleri ve kullanım kuralları var', () => { assert.strictEqual(H.yonerge.filter(g => /^Dosya \d/.test(g.ad)).length, 8); assert.ok(H.yonerge.some(g => /İz A/.test(g.ad)) && H.yonerge.some(g => /kullanım kuralları/.test(g.ad))); H.yonerge.forEach(g => g.l.forEach(x => assert.ok(x.hal === 'var' || x.not, x.konu))); });
test('harita: her satırın gösterdiği söz, o ekranın o bölümünde gerçekten yazıyor', () => {
  const yok = []; H.hafta.concat(H.yonerge).forEach(g => g.l.forEach(x => {
    if (!x.yol) { (x.kanit.match(/[\w./-]+\.(md|pdf)/g) || []).forEach(d => { if (!fs.existsSync(path.join(__dirname, '..', d))) yok.push(x.konu + ': ' + d); }); return; }
    if (!Y.ekran(x.yol.split('/')[0])) { yok.push('ekran yok: ' + x.yol); return; }
    const m = metin(x.yol), b = x.yol.split('/')[1]; if (b && !m.h.includes('id="bolum-' + b + '"')) yok.push((g.id || g.ad) + ' bölüm yok: ' + x.yol); if (!m.t.includes(x.kanit)) yok.push((g.id || g.ad) + ' ' + x.yol + ': ' + x.kanit); }));
  assert.deepStrictEqual(yok, []);
});
test('harita sayfası: her hafta çizilir, bağlantı doğru kişiye götürür', () => { for (const no of [undefined, 'yonerge', 'eksik'].concat(H.hafta.map(h => h.id))) { const h = I.haritaEkrani.ciz(D, no); assert.match(h, /<h1/); assert.ok(!/undefined|NaN/.test(duz(h)), no); for (const m of h.matchAll(/href="#\/([\w-]+)[^"]*" data-rol="(\w+)"/g)) assert.ok(Y.kisiler[m[2]].sayfa.includes(m[1]) || m[1] === 'isveren-aday', m[1] + ' ' + m[2]); } });
