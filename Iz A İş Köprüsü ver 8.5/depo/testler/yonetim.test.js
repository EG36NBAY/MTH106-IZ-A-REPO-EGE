/* 08.4: eşikler, RACI, metadata, kapılar, açıklama, güvenlik ve ihlal. Ekranda yazan yetkinin kodda da geçerli olduğunu denetler. */
const { test } = require('node:test'), assert = require('node:assert'), path = require('path'), fs = require('fs');
require('../araclar/dosyalar.js').forEach(d => require(path.join('..', d)));
require('../js/arayuz.js'); require('../js/kabuk.js'); fs.readdirSync(path.join(__dirname, '../js/ekran')).forEach(d => require('../js/ekran/' + d));
const I = globalThis.IZA, Y = I.yonetisim, ui = I.arayuz.ui, N = 'B-0417', EKIP = ['sahip', 'gozetmen', 'model', 'risk', 'denetci', 'teknik'], duz = h => h.replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ');
const acik = () => { const D = I.durum.yeni(); D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc(); return D; };
const ekran = (D, ad, rol, no) => { ui.form.rol = rol; ui.hepsiAcik = true; const h = I.ekranlar[ad](D, no); ui.hepsiAcik = false; delete ui.form.rol; return h; };
const uzun = 'Nedenini yeterince uzun yazıyorum';
const YENI = ['ekip-raci', 'ekip-esik', 'gozetmen-katalog', 'gozetmen-hazirlik', 'sahip-gizlilik', 'model-kapilar', 'model-aciklama', 'model-izleme', 'risk-uyum', 'risk-kayit', 'teknik-guvenlik', 'teknik-mimari', 'teknik-test', 'teknik-istek'];

test('eşik: yalnız hesap veren değiştirir, neden ister, aralık dışına çıkamaz, kayda geçer', () => {
  for (const E of I.esik.liste) { const y = E.deger === E.ust ? E.alt : E.ust; for (const r of EKIP) { const D = acik(), s = D.esikDegistir(r, E.id, y, uzun); assert.strictEqual(s.tamam, r === E.a, E.id + ' ' + r); if (r === E.a) { assert.strictEqual(D.esik(E.id), y); assert.match(D.olaylar().slice(-1)[0].metin, /→/); assert.strictEqual(D.s.esikGecmisi[0].eski, E.deger); } } }
  const D = acik(); assert.strictEqual(D.esikDegistir('risk', 'etki', .9, 'kısa').tamam, false); assert.strictEqual(D.esikDegistir('risk', 'etki', .7, uzun).tamam, false); assert.strictEqual(D.esikDegistir('risk', 'etki', .8, uzun).tamam, false);
});
test('eşik: örneklem büyüyünce o kadar kişiye bakılmadan ilan kapanmaz', () => {
  const D = acik(); assert.strictEqual(D.orneklem().length, 3); assert.ok(D.esikDegistir('model', 'orneklem', 16, uzun).tamam); const l = D.orneklem(); assert.strictEqual(l.length, 16); l.slice(0, 15).forEach(n => D.gor(n)); assert.strictEqual(D.ilaniKapat(), false); D.gor(l[15]); assert.strictEqual(D.ilaniKapat(), true); assert.match(duz(ekran(acik(), 'isveren-kapat', 'isveren')), /üç kişiye daha bakın/);
});
test('eşik: etki sınırı yükselince eskiden geçen sürüm yayımlanamaz; kalite sınırı düşünce ölçü geçer', () => {
  const D = acik(); assert.ok(D.esikDegistir('sahip', 'okunabilen', 90, uzun).tamam); assert.ok(I.kalite.hepsi(D).find(x => x.id === 'okunabilen').gecti); assert.ok(!I.kalite.hepsi(acik()).find(x => x.id === 'okunabilen').gecti);
  D.itirazEt(N, { konu: 'okuma', olcut: 'excel', metin: 'Bilgisayar İşletmenliği kursum var' }); D.itirazYanitla('model', D.itiraz(N).no, { hakli: true, herkes: true, yanit: 'Kursunuz tablo programını kapsıyor.' }); D.sozlukHazirla('gozetmen', 'bilgisayar işletmenliği*'); D.olcumGor('model');
  assert.ok(D.esikDegistir('risk', 'etki', 1, uzun).tamam); assert.strictEqual(D.surumYayimla('model').tamam, false); D.esikDegistir('risk', 'etki', .8, uzun); assert.ok(D.surumYayimla('model').tamam);
});
test('RACI: en az altı faaliyet, beş kontrol kuralı tutar, bozulunca kural yakalar', () => {
  const R = I.raci; assert.ok(R.FAALIYET.length >= 6); R.kurallar(R.FAALIYET).forEach(k => assert.deepStrictEqual(k.sorun, [], k.soru));
  const b = i => { const l = R.kopya(); i(l); return R.kurallar(l).map(k => k.sorun.length > 0); };
  assert.ok(b(l => { l[3].r.model = 'A'; })[0]); assert.ok(b(l => { l[3].r = { sahip: 'A' }; })[1]); assert.ok(b(l => { Object.assign(l[3].r, { isveren: 'C', risk: 'C', hukuk: 'C' }); })[2]); assert.ok(b(l => { l.forEach(f => { Object.keys(f.r).forEach(k => { if (/A/.test(f.r[k])) f.r[k] = 'R'; }); f.r.model = 'A'; }); })[3]); assert.ok(b(l => { const f = l.find(x => x.id === 'acma'); f.r.risk = 'C'; f.r.model = 'A'; })[4]);
  assert.ok(R.FAALIYET.every(f => Y.ekran(f.yol)));
});
test('RACI: matristeki hesap veren, işlemi kodda gerçekten yapabilen tek roldür', () => {
  const itirazli = () => { const D = acik(); D.itirazEt(N, { konu: 'okuma', olcut: 'excel', metin: 'Bilgisayar İşletmenliği kursum var' }); return D; }, durmus = () => { const D = acik(); D.durdur('model', uzun); D.etkiOlc('model'); D.acmaIste('model', uzun); return D; };
  const surumlu = () => { const D = itirazli(); D.itirazYanitla('model', D.itiraz(N).no, { hakli: true, herkes: true, yanit: uzun }); D.sozlukHazirla('gozetmen', 'bilgisayar işletmenliği*'); D.olcumGor('model'); return D; };
  const DENE = { izin: [acik, (D, r) => D.izinDegistir(r, 'siralama', uzun)], erisim: [() => { const D = acik(); D.erisimIste('gozetmen', N, uzun); return D; }, (D, r) => D.erisimYanitla(r, D.erisimler()[0].no, true)], tanim: [() => { const D = acik(); D.ustveriOner('gozetmen', 'okul.listesi', uzun); return D; }, (D, r) => D.ustveriYanitla(r, 'UST-1', true)], kalite: [acik, (D, r) => D.esikDegistir(r, 'okunabilen', 90, uzun)], adillik: [acik, (D, r) => D.esikDegistir(r, 'etki', .9, uzun)],
    surum: [surumlu, (D, r) => D.surumYayimla(r)], canli: [acik, (D, r) => D.kurulKarari(r, 'hayir', uzun)], itiraz: [itirazli, (D, r) => D.itirazYanitla(r, D.itiraz(N).no, { hakli: false, yanit: uzun })], durdur: [acik, (D, r) => D.durdur(r, uzun)], acma: [durmus, (D, r) => D.acmaOnayla(r)], ihlal: [acik, (D, r) => D.ihlalAc(r, { ne: uzun, kisi: 12 })] };
  for (const [id, [hazir, yap]] of Object.entries(DENE)) { const f = I.raci.FAALIYET.find(x => x.id === id), a = I.raci.kimler(f, 'A')[0], yapan = EKIP.filter(r => yap(hazir(), r).tamam); assert.deepStrictEqual(yapan, [a], id); assert.strictEqual(I.raci.YETKI[id], a, id); }
});
test('metadata: gözetmen önerir, sahibi onaylamadan katalogda görünmez, geri çevrilince nedeni yazılır', () => {
  const D = acik(), K = I.katalog, k = K.bul('okul.listesi'), eski = K.aciklama(D, k); assert.strictEqual(D.ustveriOner('sahip', k.id, uzun).tamam, false); assert.ok(D.ustveriOner('gozetmen', k.id, 'Okulların asıl adı ve bütün yazımları').tamam); assert.strictEqual(K.aciklama(D, k), eski); assert.strictEqual(I.gorev.liste(D, 'sahip').length, 1);
  assert.strictEqual(D.ustveriYanitla('sahip', 'UST-1', false, 'kısa').tamam, false); assert.ok(D.ustveriYanitla('sahip', 'UST-1', true).tamam); assert.strictEqual(K.aciklama(D, k), 'Okulların asıl adı ve bütün yazımları'); assert.deepStrictEqual(I.gorev.liste(D, 'sahip'), []);
  const E = I.durum.yeni(JSON.parse(JSON.stringify(D.s))); assert.strictEqual(K.aciklama(E, k), 'Okulların asıl adı ve bütün yazımları');
});
test('katalog: her kayıtta sahip, açıklama, sınıf, kolon anlamı ve sekiz alanlı sözleşme var; arama tanımda da arar', () => {
  const D = acik(), K = I.katalog; for (const k of K.KAYIT) { assert.ok(k.sahip && k.ne.length > 40 && K.SINIF[k.sinif] && k.kolon.length && k.amac && k.yasak && k.saklama, k.id); k.kolon.forEach(c => assert.ok(c[2] && K.SINIF[c[3]], k.id + ' ' + c[0])); const s = K.sozlesme(D, k); assert.strictEqual(s.length, 8); s.forEach(x => assert.ok(x[1] && !/undefined|NaN/.test(x[1]), k.id + ' ' + x[0])); assert.ok(!/undefined|NaN/.test(K.yaml(D, k)), k.id); }
  assert.ok(K.ara(D, 'METU').some(k => k.id === 'okul.listesi')); assert.strictEqual(K.ara(D, 'olmayan söz').length, 0); assert.ok(I.kart.terimler.length >= 5);
  assert.match(K.yaml(D, K.bul('aday.ozgecmisler')), /siralama: onayli/); D.izinDegistir('sahip', 'siralama', uzun); assert.match(K.yaml(D, K.bul('aday.ozgecmisler')), /siralama: durduruldu/); assert.strictEqual(JSON.parse(K.olay(D)).eventType, 'OTHER');
});
test('kapılar: etki oranı, izin ve kurul kararı değişince kapı da değişir', () => {
  const D = acik(), M = I.model, h = i => M.kapilar(D)[i].hal; assert.strictEqual(M.kapilar(D).length, 6); assert.strictEqual(h(3), 'yok'); assert.notStrictEqual(h(1), 'yok'); D.izinDegistir('sahip', 'siralama', uzun); assert.strictEqual(h(1), 'yok');
  assert.strictEqual(h(4), 'yok'); assert.strictEqual(D.kurulKarari('model', 'evet').tamam, false); assert.strictEqual(D.kurulKarari('model', 'kosullu', 'kısa').tamam, false); assert.ok(D.kurulKarari('model', 'kosullu', uzun).tamam); assert.strictEqual(h(4), 'kismen');
});
test('açıklama: katkıların toplamı sonuç ile ortalamanın farkına eşittir (1.200 başvuruda)', () => {
  const D = acik(), M = I.model; for (const n of D.aktifler()) { const x = M.acikla(D, n), t = x.ne.reduce((a, o) => a + o.katki, 0); assert.ok(Math.abs(t - (x.sonuc - x.ortalama)) < 1e-9, n); assert.strictEqual(x.sonuc === 1, x.grup === 'once', n); }
  const x = M.acikla(D, N); assert.ok(Math.abs(x.ortalama - D.gruplar().once.length / 1200) < 1e-9); assert.deepStrictEqual(x.eksik, ['Excel']);
});
test('kayma: payı artınca uygun adayların bulunma oranı düşer, sıfırda hiçbir şey değişmez', () => { const D = acik(), k = [0, 20, 40, 60].map(p => I.model.kayma(D, p)); assert.strictEqual(k[0].psi, 0); assert.strictEqual(k[0].yakalama, k[0].ilkYakalama); for (let i = 1; i < 4; i++) { assert.ok(k[i].yakalama < k[i - 1].yakalama); assert.ok(k[i].psi > k[i - 1].psi); } });
test('erişim kuralı: ekranların gerçek yetkisiyle aynıdır', () => {
  const G = I.guvenlik; for (const r of EKIP) assert.strictEqual(G.erisim(r, 'kayit', {}).izin, !(Y.ekip[r].kapali || []).includes('ekip-kayit'), r);
  assert.strictEqual(G.erisim('isveren', 'kimlik', {}).izin, false); assert.strictEqual(G.erisim('isveren', 'kimlik', { cagrildi: true }).izin, true); for (const k of Object.keys(G.KIM)) if (k !== 'aday') assert.strictEqual(G.erisim(k, 'beyan', { cagrildi: true, izinli: true }).izin, false, k); assert.strictEqual(G.erisim('dil', 'kimlik', { izinli: true }).izin, false); assert.strictEqual(G.erisim('baskaAday', 'ozgecmis', { izinli: true }).izin, false);
});
test('saldırılar: dört savunma da tutar ve kayıtlara dokunmaz', () => { const D = acik(), once = JSON.stringify(D.s); I.guvenlik.SALDIRI.forEach(x => assert.ok(x.calistir(x.ornek || '', D).tuttu, x.id)); assert.strictEqual(JSON.stringify(D.s), once); });
test('dil modeline giden istek: telefon, aile, sağlık, okul ve aday numarası içermez', () => { const D = acik(), r = I.guvenlik.istek(D, D.basvuru(N).metin.join('\n')), t = JSON.stringify(r.govde); for (const s of ['0500', 'çocuk', 'Yıldız Tepe', '0417', '2001']) assert.ok(!t.includes(s), s); assert.ok(r.gider); D.izinDegistir('sahip', 'ozet', uzun); assert.strictEqual(I.guvenlik.istek(D, 'x').gider, false); });
test('anonimlik: adı silinen tabloda doğum yılı ve okul kişiyi ele verir, geniş aralık vermez', () => { const D = acik(), G = I.guvenlik; assert.ok(G.kAnonim(D, ['cinsiyet', 'dogum', 'okul'], 5).tek > 100); assert.ok(G.kAnonim(D, ['cinsiyet'], 5).tamam); const s = e => [1, 2, 3, 4, 5, 6, 7, 8].reduce((t, i) => t + Math.abs(G.gurultu(196, e, i) - 196), 0); assert.ok(s(.05) > s(1)); });
test('ihlal: 72 saat fark edildiği andan işler, her adımı kendi sorumlusu yapar', () => {
  const D = acik(); assert.strictEqual(D.ihlalAc('sahip', { ne: uzun, kisi: 0 }).tamam, false); assert.ok(D.ihlalAc('sahip', { ne: uzun, kisi: 37 }).tamam); const i = D.s.ihlal; assert.strictEqual((new Date(i.son + ':00Z') - new Date(i.zaman + ':00Z')) / 36e5, 72); assert.strictEqual(I.gorev.liste(D, 'teknik').length, 1);
  assert.strictEqual(D.ihlalAdimi('sahip', 'durdur').tamam, false); assert.ok(D.ihlalAdimi('teknik', 'durdur').tamam && D.ihlalAdimi('sahip', 'kurul').tamam && D.ihlalAdimi('sahip', 'aday').tamam && D.ihlalAdimi('risk', 'kok').tamam); assert.ok(D.s.ihlal.bitti);
});
test('AB Yasası: 13 madde; hepsinin durumu, kanıtı ve açılan ekranı var; yapılmayan "yok" yazar', () => { const l = I.uyum.maddeler(acik()); assert.strictEqual(l.length, 13); l.forEach(x => assert.ok(/^(var|kismen|yok)$/.test(x[3]) && x[4] && Y.ekran(x[5].split('/')[0]), x[0])); assert.ok(l.some(x => x[3] === 'yok')); assert.strictEqual(I.uyum.KULLANIM.find(k => k.id === 'siralama').sinif, 'yuksek'); assert.strictEqual(I.uyum.KULLANIM.find(k => k.id === 'yuz').sinif, 'yasak'); });
test('yeni sayfalar: üç katman, bozuk sayı yok, adayın adı ve kişisel bilgisi sızmaz', () => {
  const D = acik(); D.gor(N); D.kararVer(N, { sonuc: 'olumsuz', olcut: 'excel', gerekce: 'Excel ile rapor hazırladığına dair bilgi bulamadım' }); D.ihlalAc('sahip', { ne: uzun, kisi: 5, ozel: true }); D.ustveriOner('gozetmen', 'okul.listesi', uzun);
  const adlar = new Set(I.veri.basvurular.map(b => b.kimlik.ad)), tel = new Set(I.veri.basvurular.map(b => b.kimlik.telefon));
  for (const e of YENI) for (const r of Object.keys(Y.kisiler).filter(k => Y.kisiler[k].sayfa.includes(e))) { const h = ekran(D, e, r), t = duz(h); assert.match(h, /<h1/, e); assert.match(h, /class="katman"/, e); assert.ok(!/Nermin/.test(t), e + ': adayın adı görünüyor'); assert.ok(!/undefined|NaN|\[object/.test(t), e + ' ' + r + ' ' + (t.match(/.{40}(undefined|NaN|\[object).{20}/) || [''])[0]); for (const a of adlar) assert.ok(!t.includes(a), e + ' ' + a); for (const x of tel) assert.ok(!t.includes(x), e + ' ' + x); for (const m of h.matchAll(/data-y="([^"]+)"/g)) assert.ok(Y.baglar[m[1]], e + ' ' + m[1]); }
});
test('yeni sayfalar: içlerindeki her bağlantı var olan bir ekrana ve bölüme gider', () => {
  const D = acik(), bolum = {}; for (const e of Object.keys(I.ekranlar)) { const r = Y.kimin(e, null); bolum[e] = new Set([...ekran(D, e, r).matchAll(/id="bolum-([\w-]+)"/g)].map(m => m[1])); }
  for (const e of YENI.concat('ekip-kart')) for (const m of ekran(D, e, Y.kimin(e, null)).matchAll(/href="#\/([\w-]+)(?:\/([\w-]+))?"/g)) { if (['dene', 'akis', 'test', 'harita'].includes(m[1])) continue; assert.ok(Y.ekran(m[1]), e + ' → ' + m[1]); if (m[2] && !/^B-/.test(m[2])) assert.ok(bolum[m[1]].has(m[2]), e + ' → ' + m[1] + '/' + m[2]); }
});
