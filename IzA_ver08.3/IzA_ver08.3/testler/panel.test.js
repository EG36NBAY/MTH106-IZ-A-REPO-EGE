/* Paneller: sayılar gerçekten veriden mi geliyor, izin ve erişim kuralları çalışıyor mu, panelden bir şey sızıyor mu? */
const { test } = require('node:test'), assert = require('node:assert'), path = require('path'), fs = require('fs');
require('../araclar/dosyalar.js').forEach(d => require(path.join('..', d)));
require('../js/arayuz.js'); require('../js/kabuk.js'); fs.readdirSync(path.join(__dirname, '../js/ekran')).forEach(d => require('../js/ekran/' + d));
const I = globalThis.IZA, N = 'B-0417', IS = I.istatistik, ui = I.arayuz.ui, duz = h => h.replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ');
const acik = () => { const D = I.durum.yeni(); D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc(); return D; };
const ekran = (D, ad, rol, no) => { ui.form.rol = rol; ui.hepsiAcik = true; const h = duz(I.ekranlar[ad](D, no)); ui.hepsiAcik = false; delete ui.form.rol; return h; };
const PANEL = { 'isveren-panel': 'isveren', 'aday-veri': 'aday', 'sahip-panel': 'sahip', 'gozetmen-panel': 'gozetmen', 'model-panel': 'model', 'risk-panel': 'risk', 'denetci-panel': 'denetci', 'teknik-panel': 'teknik' };
const red = { sonuc: 'olumsuz', olcut: 'excel', gerekce: 'Excel ile rapor hazırladığına dair bilgi bulamadım' };

test('panel: her kişinin kendi paneli var, üç katmanı ve en az iki yönetişim bağı var', () => {
  const D = acik(); for (const [e, r] of Object.entries(PANEL)) { ui.form.rol = r; const h = I.ekranlar[e](D); delete ui.form.rol; assert.match(h, /<h1/, e); assert.match(h, /class="katman"/, e); assert.ok((h.match(/data-y="/g) || []).length >= 2, e); for (const m of h.matchAll(/data-y="([^"]+)"/g)) assert.ok(I.yonetisim.baglar[m[1]], e + ' ' + m[1]); }
});
test('istatistik: günler, gruplar ve ölçütler toplamı başvuru sayısını verir', () => {
  const D = acik(), t = l => l.reduce((a, x) => a + x.n, 0); assert.strictEqual(t(IS.gunler()), 1209); assert.strictEqual(IS.gunler().length, 16); assert.strictEqual(t(IS.turler()), 1209); assert.strictEqual(t(IS.gruplar(D)), 1200);
  for (const o of IS.olcutler(D)) assert.strictEqual(o.var + o.kismen + o.yok + o.okunamadi, 1200, o.id);
});
test('istatistik: son günün etki oranı, adillik ölçümüyle aynıdır', () => { const D = acik(), g = IS.oranGunleri(D); assert.ok(Math.abs(g[g.length - 1].oran - D.adillik().kadinErkek.etkiOrani) < 1e-9); assert.ok(Math.abs(IS.adillik(D, 'cinsiyet').etki - D.adillik().kadinErkek.etkiOrani) < 1e-9); });
test('istatistik: üç adillik ölçüsü H9 s.11\'deki formüllerle hesaplanır', () => { const a = IS.adillik(acik(), 'cinsiyet'), o = m => (m.DP + m.YP) / (m.DP + m.YN + m.YP + m.DN), y = m => m.DP / (m.DP + m.YN); assert.strictEqual(a.esitlik, o(a.b.m) - o(a.a.m)); assert.strictEqual(a.etki, o(a.b.m) / o(a.a.m)); assert.strictEqual(a.firsat, y(a.b.m) - y(a.a.m)); });
test('farkın kaynağı: kaçırılan uygun kadınlarda en büyük fark Excel ölçütünde', () => { const k = IS.kaynak(acik(), 'cinsiyet'); assert.strictEqual(k.enBuyuk.id, 'excel'); assert.ok(k.enBuyuk.b > 3 * k.enBuyuk.a); });
test('tanınmayan ifadeler: Excel için ilk sırada "bilgisayar işletmenliği"; sözlük düzelince listeden düşer', () => {
  const D = acik(); assert.strictEqual(IS.radar(D, 'excel').liste[0].ifade, 'bilgisayar işletmenliği');
  D.gor(N); D.itirazEt(N, { konu: 'okuma', olcut: 'excel', metin: 'Bilgisayar İşletmenliği kursum var' }); D.itirazYanitla('model', D.itiraz(N).no, { hakli: true, herkes: true, yanit: 'Kursunuz tablo programını kapsıyor.' }); D.sozlukHazirla('gozetmen', 'bilgisayar işletmenliği*'); D.olcumGor('model'); assert.ok(D.surumYayimla('model').tamam);
  assert.ok(!IS.radar(D, 'excel').liste.some(x => x.ifade === 'bilgisayar işletmenliği'));
});
test('kalite planı: en az beş ölçü; her birinin eşiği, eylemi, tek hesap vereni, yeri ve testi var; üç boyut kritik', () => {
  const l = I.kalite.hepsi(acik()); assert.ok(l.length >= 5); assert.strictEqual(l.filter(x => x.kritik).length, 3); assert.ok(new Set(l.map(x => x.boyut)).size >= 5);
  for (const x of l) { assert.ok(x.esik && x.eylem && x.test && /^(Kaynağında|Akışta)$/.test(x.nerede), x.id); assert.ok(!/[,\/]/.test(x.a), x.id); assert.strictEqual(typeof x.gecti, 'boolean'); }
});
test('hat: her adımda giren ve çıkan yazar, süre ölçülür, grup sayıları ekrandakiyle aynıdır', () => {
  const D = acik(), h = IS.hat(D); assert.deepStrictEqual(h.map(x => x.id), IS.HAT.map(x => x.id)); assert.strictEqual(h[1].cikan, 1200); h.forEach(x => assert.ok(x.ms >= 0 && x.not, x.id)); const g = D.gruplar(); assert.ok(h[5].not.startsWith(g.once.length + ' önce bakılacaklar')); assert.ok(!h[6].dur);
  assert.ok(IS.hat(I.durum.yeni())[6].dur); D.durdur('model', 'Kadın adaylar geride kalıyor'); assert.match(IS.hat(D)[6].not, /durdurdu/);
});
test('izin: Veri Sahibi izni kaldırınca gruplar gizlenir, iş durmaz, izin gelince döner; başka kimse kaldıramaz', () => {
  const D = acik(); for (const r of ['model', 'gozetmen', 'risk', 'denetci', 'teknik']) assert.strictEqual(D.izinDegistir(r, 'siralama', 'Amaç dışı kullanım şüphesi var').tamam, false, r);
  assert.strictEqual(D.izinDegistir('sahip', 'siralama', 'kısa').tamam, false); assert.ok(D.izinDegistir('sahip', 'siralama', 'Amaç dışı kullanım şüphesi var').tamam); assert.strictEqual(D.sirasiz().tur, 'izin'); assert.strictEqual(D.izinVar('siralama'), false);
  const h = ekran(D, 'isveren-liste', 'isveren'); assert.match(h, /geliş sırasıyla/); assert.match(h, /iznini kaldırdı/); assert.ok(!/Önce bakılacaklar/.test(h)); D.gor(N); assert.ok(D.kararVer(N, { sonuc: 'beklet' }).tamam); assert.ok(IS.hat(D)[6].dur);
  const K = I.durum.yeni(); K.ilanDuzelt(I.durum.ILAN_TEMIZ); K.izinDegistir('sahip', 'siralama', 'Amaç dışı kullanım şüphesi var'); const a = K.siralamayiAc(); assert.strictEqual(a.tamam, false); assert.match(a.neden, /izin/i); assert.ok(D.izinDegistir('sahip', 'siralama', 'İnceleme bitti, amaç doğrulandı').tamam); assert.strictEqual(D.sirasiz(), null); assert.match(ekran(D, 'isveren-liste', 'isveren'), /Önce bakılacaklar/);
});
test('izin: özet izni kalkınca dil modeline metin gitmez ve işveren özet görmez, grup değişmez', () => {
  const D = acik(), g = D.okuma(N).grup; assert.match(ekran(D, 'isveren-aday', null, N), /Beş cümlelik özet/); D.izinDegistir('sahip', 'ozet', 'Hizmet sözleşmesi yenilenene kadar'); assert.strictEqual(D.okuma(N).grup, g); assert.match(ekran(D, 'isveren-aday', null, N), /Özet kapalı/);
});
test('erişim: kapalı kaydı görmek isteyen amacını yazar; yalnız Veri Sahibi açar, yalnız o kayıt açılır, hepsi kayda geçer', () => {
  const D = acik(); assert.match(ekran(D, 'ekip-kayit', 'gozetmen', N), /rolünüze kapalı/);
  assert.strictEqual(D.erisimIste('gozetmen', N, 'bakacağım').tamam, false); assert.strictEqual(D.erisimIste('gozetmen', 'B-9999', 'Kurs satırını sözlükle karşılaştıracağım').tamam, false); const i = D.erisimIste('gozetmen', N, 'Kurs satırını sözlükle karşılaştıracağım'); assert.ok(i.tamam);
  assert.strictEqual(I.gorev.liste(D, 'sahip').length, 1); assert.strictEqual(D.erisimYanitla('model', i.istek.no, true, '').tamam, false); assert.strictEqual(D.erisimYanitla('sahip', i.istek.no, false, '').tamam, false);
  assert.ok(D.erisimYanitla('sahip', i.istek.no, true, '').tamam); assert.ok(D.erisimVar('gozetmen', N)); assert.ok(!D.erisimVar('risk', N)); assert.match(ekran(D, 'ekip-kayit', 'gozetmen', N), /Geçici erişim/); assert.match(ekran(D, 'ekip-kayit', 'gozetmen', 'B-0233'), /rolünüze kapalı/);
  assert.ok(D.olaylar(N).filter(o => o.tur === 'erisim').length >= 2); assert.strictEqual(I.gorev.liste(D, 'sahip').length, 0);
});
test('denetim: kayıtlar üzerinde gerçekten çalışır ve bozuk kaydı yakalar', () => {
  const D = acik(); assert.ok(IS.denetim(D).filter(x => x.sonuc === 'bos').length >= 5); D.gor(N); D.kararVer(N, red); assert.ok(IS.denetim(D).every(x => x.sonuc !== 'sorun'));
  D.s.kayitlar[0].gerekce = ''; assert.ok(IS.denetim(D).some(x => x.sonuc === 'sorun')); D.s.kayitlar[0].gerekce = red.gerekce; D.s.olaylar.splice(1, 1); assert.ok(IS.denetim(D).some(x => /silinmiş/.test(x.soru) && x.sonuc === 'sorun'));
});
test('sızıntı: işveren, veri sahibi, gözetmen, risk ve teknik ekip panellerinde hiçbir adayın kimliği yok', () => {
  const D = acik(); D.gor(N); D.kararVer(N, red);
  for (const [e, r] of Object.entries(PANEL)) { if (r === 'aday') continue; const h = ekran(D, e, r); for (const x of ['Nermin', 'Koçak', '0500 000', '@ornek', 'Kız Meslek', 'çocuklarım']) assert.ok(!h.includes(x), e + ': ' + x); }
  const h = ekran(D, 'isveren-panel', 'isveren'); assert.ok(!/%|puan|skor|etki oranı|kadın/i.test(h), 'işveren panelinde ölçüm sayısı');
});
test('aday verileri: yalnız kendi başvurusunu gösterir, kimin baktığını yazar, kopyasını verir', () => {
  const D = acik(); let h = ekran(D, 'aday-veri', 'aday'); assert.ok(!/Nermin|Kız Meslek/.test(h)); I.eylemler.gozDegis(D, 'ben'); h = ekran(D, 'aday-veri', 'aday'); assert.match(h, /Nermin/); assert.match(h, /Kız Meslek/); delete ui.form.goz; assert.ok(!/1\.200|1\.209|Aday 0(?!417)/.test(h)); assert.match(h, /henüz kimse/i); D.gor(N); D.kayitAc('denetci', N); h = ekran(D, 'aday-veri', 'aday'); assert.match(h, /İşveren/); assert.match(h, /Denetçi/);
  I.eylemler.kopyaGoster(D); const j = I.ekranlar['aday-veri'](D).match(/<textarea[^>]*>([\s\S]*?)<\/textarea>/)[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'); assert.strictEqual(JSON.parse(j).basvuru_no, N); delete ui.form.kopya;
});
test('teknik ekip karar vermez: hiçbir karar işlevi teknik rolle çalışmaz', () => {
  const D = acik(); D.gor(N); D.itirazEt(N, { konu: 'okuma', olcut: 'excel', metin: 'Bilgisayar İşletmenliği kursum var' }); const no = D.itiraz(N).no;
  for (const r of [D.itirazYanitla('teknik', no, { hakli: true, yanit: 'Kursunuz tablo programını kapsıyor.' }), D.sozlukHazirla('teknik', 'bilgisayar işletmenliği*'), D.surumYayimla('teknik'), D.durdur('teknik', 'Hat yavaşladı, durduruyorum'), D.acmaOnayla('teknik'), D.izinDegistir('teknik', 'ozet', 'Sözleşme bitti sayılır')]) assert.strictEqual(r.tamam, false);
});
