/* 08.5: kendi ilanınız. İlan metnini okuma, duruma göre plan, uydurma havuz, aday, İK masası, sözlük onayı ve ana hikâyeden ayrılık. */
const { test } = require('node:test'), assert = require('node:assert'), path = require('path'), fs = require('fs');
require('../araclar/dosyalar.js').forEach(d => require(path.join('..', d)));
require('../js/arayuz.js'); require('../js/kabuk.js'); fs.readdirSync(path.join(__dirname, '../js/ekran')).forEach(d => require('../js/ekran/' + d));
const I = globalThis.IZA, T = I.atolye, Y = I.yetenek, bul = I.metin.bul, ui = I.arayuz.ui, duz = h => h.replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ');
const kur = (id, D = I.durum.yeni()) => { const il = T.ornekAc(D, id).ilan; for (let i = 0; i < 9 && T.engeller(il).length; i++) T.duzelt(D, il, 0); return { D, il }; }, acik = id => { const x = kur(id); assert.ok(T.yayinla(x.D, x.il).tamam, id); return x; };
const EKRAN = ['kendi-ilan', 'kendi-plan', 'kendi-sonuc', 'basvuran-ilan', 'basvuran-durum', 'ik-masa', 'ik-gorusme', 'ik-sozluk'];

test('beceri bankası: güçlü, belirsiz ve tanınmayan örnek cümleler gerçekten öyle okunur', () => {
  assert.ok(Y.liste.length >= 30); assert.strictEqual(new Set(Y.liste.map(y => y.id)).size, Y.liste.length);
  for (const y of Y.liste) { const v = (s, l) => l.some(t => bul(s, t)); y.ornek.g.forEach(s => assert.ok(v(s, y.guclu), y.id + ' güçlü: ' + s)); y.ornek.b.forEach(s => assert.ok(!v(s, y.guclu) && v(s, y.belirsiz), y.id + ' belirsiz: ' + s)); y.ornek.t.forEach(s => assert.ok(!v(s, y.guclu) && !v(s, y.belirsiz), y.id + ' tanınmayan: ' + s)); assert.match(y.soru, /\?$/); assert.deepStrictEqual(T.soruDenetle(y.soru), [], y.id); }
});
test('ilan okuma: gerekli, tercih, süre, koşul, soyut söz, tanınmayan ve dolaylı istek ayrılır', () => {
  const o = T.ilanOku('Kasa kullanabilen, tercihen İngilizce bilen, en az 1 yıl deneyimli birini arıyoruz.'); assert.deepStrictEqual(o.olcutler.map(x => [x.yetenek, x.gerekli, x.enAzAy]), [['kasa', true, 12], ['ingilizce', false, undefined]]); assert.ok(o.olcutler[0].tahmin);
  const h = T.ilanOku(T.ORNEK.find(x => x.id === 'hastane').metin); assert.deepStrictEqual(h.bilinmeyen.map(x => x.soz), ['İşaret dili bilmek']); assert.strictEqual(h.soyutlar.length, 1); assert.ok(h.olcutler.find(x => x.yetenek === 'hbys' && !x.gerekli));
  const l = T.ilanOku(T.ORNEK.find(x => x.id === 'lojistik').metin); assert.strictEqual(l.olcutler.find(x => x.yetenek === 'forklift').enAzAy, 12); assert.strictEqual(l.kosullar.length, 1); assert.strictEqual(l.dolayli[0].konu, 'oturduğu yer');
  assert.deepStrictEqual(T.ilanOku('Excel bilmesi şart değil. Kahve hazırlayacak biri arıyoruz.').olcutler.map(x => x.yetenek), ['kahve']); assert.strictEqual(T.ilanOku('Üç yıl SQL deneyimi olan').olcutler[0].enAzAy, 36);
});
test('kişisel istek ölçüt yapılamaz; işverenin kendi sözü aranan ifadeye döner', () => {
  const { D, il } = kur('hastane'); assert.strictEqual(T.olcutEkle(D, il, { ad: 'Genç olmak', ifadeler: '25 yaşındayım' }).tamam, false); assert.strictEqual(T.olcutEkle(D, il, { ad: 'Evli olmamak', ifadeler: 'bekar' }).tamam, false); assert.strictEqual(T.olcutEkle(D, il, { ad: 'İşaret dili', ifadeler: '' }).tamam, false);
  assert.ok(T.olcutEkle(D, il, { ad: 'İşaret dili', ifadeler: 'işaret dili, TİD eğitimi' }).tamam); const o = il.olcutler.at(-1); assert.ok(bul('İşaret dilini akıcı kullanırım', o.guclu[0]) && !bul('Yabancı dil bilirim', o.guclu[0]));
});
test('plan işverenin durumuna göre değişir: az başvuruda susar, yasakta ve elemede açılmaz', () => {
  const D = I.durum.yeni(), p = id => { const il = T.ornekAc(D, id).ilan; return { il, l: Object.fromEntries(T.plan(il).map(x => [x.id, x])) }; };
  const k = p('kahve'); assert.strictEqual(T.mod(k.il), 'elle'); assert.match(k.l.gerek.baslik, /gerek yok/); assert.match(k.l.risk.baslik, /En düşük/); T.yineDe(D, k.il); assert.strictEqual(T.mod(k.il), 'sirali'); assert.match(T.plan(k.il)[0].baslik, /Yüksek riskli/);
  const h = p('holding'); assert.match(h.l.risk.baslik, /Yasak/); assert.ok(T.engeller(h.il).some(x => /Yüz ifadesine/.test(x.baslik))); assert.strictEqual(T.yayinla(D, h.il).tamam, false); assert.match(h.l.kural.baslik, /AB Yapay Zeka Yasası$/);
  const y = p('yazilim'); assert.strictEqual(T.engeller(y.il).length, 3); assert.strictEqual(T.yayinla(D, y.il).tamam, false); const l = p('lojistik'); assert.ok(l.l.belge); assert.strictEqual(l.l.adil.hal, 'yok');
  for (const o of T.ORNEK) for (const x of T.plan(T.ornekAc(D, o.id).ilan)) assert.ok(x.ne && x.neden && x.a && !/[,/]/.test(x.a) && /[HKUV]\d/.test(x.kaynak), o.id + ' ' + x.id);
});
test('düzeltme düğmeleri cümleyi bozmadan engeli kaldırır', () => { for (const o of T.ORNEK) { const { il } = kur(o.id); assert.deepStrictEqual(T.engeller(il), [], o.id); assert.ok(!/ ,|  |\bbir arıyoruz|kişi arıyoruz arıyoruz/.test(il.metin), il.metin.slice(0, 120)); assert.match(il.metin.split('\n')[0], /[a-zçğıöşü]+ arıyoruz\./); } });
test('havuz: aynı ilan aynı havuzu verir, kimse kaybolmaz, tanınmayan söz işi bileni geride bırakır', () => {
  const a = acik('hastane'), b = acik('hastane'), g = T.gruplar(a.il); assert.deepStrictEqual(T.havuz(a.il).map(x => x.metin), T.havuz(b.il).map(x => x.metin)); assert.strictEqual(Object.values(g).flat().length, 150);
  const o = T.orneklem(a.il); assert.ok(o.u > 0 && o.sec >= 3 && o.sec <= 20); T.havuz(a.il).forEach(x => assert.ok(x.sentetik && /@ornek\.invalid$/.test(x.kimlik.eposta) && /^05000001/.test(x.kimlik.telefon)));
  for (const y of Y.liste.slice(0, 12)) { const D = I.durum.yeni(), r = T.yeniIlan(D, { firma: 'D', baslik: y.kisa, metin: 'Bir arkadaş arıyoruz, ayrıntı aşağıda.', kosul: { kac: 'cok' } }); T.olcutEkle(D, r.ilan, { yetenek: y.id }); T.yayinla(D, r.ilan); const id = 'y-' + y.id; for (const x of T.havuz(r.ilan)) { if (!x.okunur) continue; const d = T.oku(r.ilan, x).olcutler[0].durum, f = x.bicim[id].b; assert.strictEqual(d, f === 'g' ? 'var' : f === 'b' ? 'kismen' : 'yok', y.id + ' ' + f + ' ' + x.metin.join(' | ')); } }
});
test('ölçüt etkisi: gevşetince önce grubu küçülmez, sayılar gruplarla tutar', () => { const { D, il } = acik('holding'), e = T.etki(il), g = T.gruplar(il); e.forEach(x => { assert.strictEqual(x.once, g.once.length); assert.ok(x.bilen <= x.yalniz); if (x.tersine !== null) assert.ok(x.o.gerekli ? x.tersine >= x.once : x.tersine <= x.once, x.o.id); }); const o = e.find(x => x.o.gerekli); T.gerekliDegistir(D, il, o.o.id); assert.strictEqual(T.gruplar(il).once.length, o.tersine); assert.strictEqual(T.gerekliDegistir(D, il, T.gerekliler(il)[0].id).tamam, false); });
test('altı hazır aday aynı ilana farklı okunur; kariyer arası sonucu değiştirmez, talimat uygulanmaz', () => {
  const { il } = acik('holding'), r = Object.fromEntries(T.hazirAdaylar(il).map(h => [h.id, T.oku(il, T.adayKur(il, h))])); assert.strictEqual(r.acik.grup, 'once'); assert.strictEqual(r.baska.grup, 'kanit'); assert.strictEqual(r.belirsiz.grup, 'emin'); assert.strictEqual(r.ara.grup, r.acik.grup); assert.ok(r.talimat.talimat && r.talimat.grup !== 'once');
});
test('itirazdan onaya: İK önerir, işveren onaylar, herkes yeniden okunur; öteki ilan ve ana sözlük değişmez', () => {
  const { D, il } = acik('holding'), h = T.hazirAdaylar(il).find(x => x.id === 'baska'), no = T.basvur(D, il, h).no, id = 'y-musteri', once = JSON.stringify(I.sozluk.surumler), m = T.oku(il, T.basvuru(il, no)); assert.strictEqual(m.olcutler.find(x => x.id === id).durum, 'yok');
  assert.ok(T.itirazEt(D, il, no, id, 'derdini dinleyip çözüm buldum').tamam); assert.strictEqual(T.itirazEt(D, il, no, id, 'derdini dinleyip çözüm buldum').tamam, false); assert.ok(T.ifadeOner(D, il, id, 'derdini dinleyip çözüm buldum', 't1').tamam); assert.strictEqual(T.oku(il, T.basvuru(il, no)).olcutler.find(x => x.id === id).durum, 'yok', 'onaysız ifade sayılmaz');
  const e = T.terimDene(il, id, 'derdini dinleyip çözüm buldum'); assert.ok(e.yeni > 1); const r = T.oneriYanitla(D, il, 'n1', true); assert.strictEqual(r.degisen, e.grup); assert.strictEqual(T.oku(il, T.basvuru(il, no)).olcutler.find(x => x.id === id).durum, 'var'); assert.strictEqual(il.itirazlar[0].durum, 'hakli'); assert.strictEqual(il.surum, 2); assert.strictEqual(JSON.stringify(I.sozluk.surumler), once);
  assert.ok(T.terimDene(il, 'y-excel', 'yaptım') === null || T.terimDene(il, 'y-excel', 'çalıştım').yanlis > 0, 'geniş söz uyarı verir'); assert.strictEqual(T.ifadeOner(D, il, id, 'evliyim').tamam, false);
});
test('İK masası: gerekçesiz ya da kişisel gerekçeli ret olmaz; geride kalanlara bakılmadan ilan kapanmaz', () => {
  const { D, il } = acik('lojistik'); const o = T.gerekliler(il)[0].id; for (const g of ['', 'kısa', 'Yaşı bize göre büyük geldi', 'Nereli olduğunu, aksanını beğenmedim']) assert.strictEqual(T.kararVer(D, il, 'A-0001', { sonuc: 'olumsuz', olcut: o, gerekce: g }).tamam, false, g); assert.ok(T.kararVer(D, il, 'A-0001', { sonuc: 'olumsuz', olcut: o, gerekce: 'Forklift kullandığına dair bilgi bulamadım' }).tamam);
  assert.strictEqual(T.kapat(D, il).tamam, false); const a = T.atlanan(D, il), g = T.gruplar(il); a.liste.forEach(n => assert.ok(!g.once.includes(n))); a.liste.forEach(n => T.gor(D, il, n)); assert.ok(T.kapat(D, il).tamam); assert.strictEqual(T.kararVer(D, il, 'A-0002', { sonuc: 'ilerlet' }).tamam, false);
  const k = acik('kahve'); assert.strictEqual(T.atlanan(k.D, k.il).liste.length, 8); assert.strictEqual(T.kapat(k.D, k.il).tamam, false);
});
test('görüşme soruları ölçütten çıkar ve kendisi yasak konuya girmez; yasak sorular yakalanır', () => {
  const { il } = acik('lojistik'), b = T.havuz(il).find(x => T.oku(il, x).grup === 'kanit'), s = T.sorular(il, T.oku(il, b)); assert.ok(['yok', 'okunamadi'].includes(s[0].durum)); s.forEach(x => assert.deepStrictEqual(T.soruDenetle(x.soru), [], x.soru)); T.SORULMAZ.forEach(k => assert.deepStrictEqual(T.soruDenetle(k.yerine), [], k.yerine));
  for (const q of ['Evli misiniz?', 'Kaç yaşındasınız?', 'Nerelisiniz?', 'Hangi mahallede oturuyorsunuz?', 'Çocuk düşünüyor musunuz?', 'Askerliğinizi yaptınız mı?', 'Kronik hastalığınız var mı?', 'Sendikaya üye misiniz?']) assert.ok(T.soruDenetle(q).length, q); assert.deepStrictEqual(T.soruDenetle('En son hangi sorunu nasıl çözdünüz?'), []);
});
test('ana hikâye etkilenmez: olay kaydı, gruplar ve ölçüler aynı kalır; kayıt yeniden açılınca ilan durur', () => {
  const D = I.durum.yeni(); D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc(); const f = () => JSON.stringify([D.olaylar().length, D.gruplar(), D.adillik(), I.gorev.sirada(D)]), once = f(); const il = T.ornekAc(D, 'lojistik').ilan; T.duzelt(D, il, 0); T.yayinla(D, il); T.basvur(D, il, T.hazirAdaylar(il)[0]); T.kararVer(D, il, 'A-9001', { sonuc: 'ilerlet' }); assert.strictEqual(f(), once);
  const E = I.durum.yeni(JSON.parse(JSON.stringify(D.s))); assert.strictEqual(T.secili(E).firma, 'Yelkovan Lojistik'); assert.deepStrictEqual(T.gruplar(T.secili(E)), T.gruplar(il)); assert.strictEqual(I.durum.yeni().s.atolye, undefined);
});
test('ekranlar: her durumda çizilir, bozuk sayı yok, ad ancak görüşmeye çağrılınca görünür', () => {
  const D = I.durum.yeni(), ciz = (e, no) => { const h = I.ekranlar[e](D, no); assert.match(h, /<h1/, e); assert.ok(!/undefined|NaN|Infinity|\[object/.test(duz(h)), e + ': ' + (duz(h).match(/.{60}(undefined|NaN|Infinity|\[object).{40}/) || [''])[0]); return h; };
  const hepsi = () => { for (const acikMi of [false, true]) { ui.hepsiAcik = acikMi; EKRAN.forEach(e => ciz(e)); ui.hepsiAcik = false; } }; hepsi(); for (const o of T.ORNEK) { const il = T.ornekAc(D, o.id).ilan; hepsi(); for (let i = 0; i < 9 && T.engeller(il).length; i++) T.duzelt(D, il, 0); if (o.id === 'yazilim') continue; T.yayinla(D, il); hepsi(); const no = T.basvur(D, il, { ad: 'Zümrüt Yakamoz', metin: '01.2020 – 03.2024 · Eleman, Yakamoz Market. Zümrüt Yakamoz olarak raf düzenledim.\n1990 doğumluyum.' }).no; hepsi();
    const once = duz(ciz('ik-masa', no)) + duz(ciz('ik-masa')) + duz(ciz('ik-gorusme', 'sorular')) + duz(ciz('ik-sozluk', 'sozler')); assert.ok(!/Zümrüt|1990/.test(once), o.id + ' ad sızdı'); T.kararVer(D, il, no, { sonuc: 'ilerlet' }); assert.match(duz(ciz('ik-masa', no)), /Zümrüt/); }
});
test('kullanıcının yazdığı metin sayfaya kod olarak girmez', () => {
  const D = I.durum.yeni(), x = '<img src=x onerror=alert(1)>', r = T.yeniIlan(D, { firma: x, baslik: x, metin: 'Kasa kullanabilen birini arıyoruz ' + x }); T.olcutEkle(D, r.ilan, { ad: x + ' ölçütü', ifadeler: 'deneme sözü' }); T.yayinla(D, r.ilan); T.basvur(D, r.ilan, { ad: x, metin: 'Kasada çalıştım ' + x + ' uzun bir satır' }); T.itirazEt(D, r.ilan, 'A-9001', r.ilan.olcutler[0].id, x + ' kasada'); T.kararVer(D, r.ilan, 'A-9001', { sonuc: 'ilerlet' }); ui.hepsiAcik = true; for (const e of EKRAN) assert.ok(!/<img/.test(I.ekranlar[e](D)), e); assert.ok(!/<img/.test(I.ekranlar['ik-masa'](D, 'A-9001'))); ui.hepsiAcik = false;
});
