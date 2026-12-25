const { test } = require('node:test'), assert = require('node:assert'), path = require('path'), fs = require('fs');
require('../araclar/dosyalar.js').forEach(d => require(path.join('..', d)));
const I = globalThis.IZA, S1 = 'sözlük-1';
const basvuru = (satirlar, ek) => Object.assign({ no: 'T', okunur: true, tur: 'PDF', tarih: '2026-12-10T10:00', kimlik: { ad: 'Deneme Kişi', telefon: '0', eposta: '' }, metin: satirlar }, ek);
const TAM = ['01.2020 – 12.2023 · Depo görevlisi, X. Günlük stok takibi yaptım. Müşterilerle telefonda görüştüm.', 'Beceriler: Excel ile rapor hazırladım.'];
const oku = (s, ek) => I.okuma.oku(basvuru(s, ek), S1);
const durum = (s, id) => oku(s).olcutler.find(o => o.id === id).durum;

/* --- Okuma ve gruplama --- */
test('üç gerekli ölçüt de kanıtlıysa "önce bakılacaklar"', () => assert.strictEqual(oku(TAM).grup, 'once'));
test('gerekli ölçütlerden biri hiç geçmiyorsa "kanıt bulamadıklarımız"', () => assert.strictEqual(oku([TAM[0]]).grup, 'kanit'));
test('belirsiz ifade "emin olamadıklarımız" grubuna gider, elenmez', () => assert.strictEqual(oku([TAM[0], 'Beceriler: MS Office.']).grup, 'emin'));
test('okunamayan dosya "karşılamıyor" sayılmaz, ayrı gruba gider', () => { const o = oku(TAM, { okunur: false }); assert.strictEqual(o.grup, 'okunamadi'); assert.ok(o.olcutler.every(x => x.durum === 'okunamadi')); });
test('"Excel bilmiyorum" kanıt sayılmaz', () => { assert.strictEqual(durum([TAM[0], 'Beceriler: Excel bilmiyorum ama hızlı öğrenirim.'], 'excel'), 'yok'); assert.strictEqual(durum(['Excel öğrenmek istiyorum.'], 'excel'), 'yok'); });
test('süre iki yıldan kısaysa ya da yazmıyorsa sistem emin değildir', () => {
  assert.strictEqual(durum(['02.2023 – 11.2023 · Depo, X. Haftalık stok sayımı yaptım.'], 'stok'), 'kismen');
  assert.strictEqual(durum(['Tarih yazılmamış · Depo, X. Haftalık stok sayımı yaptım.'], 'stok'), 'kismen');
});
test('çakışan işlerin süresi iki kez sayılmaz', () => {
  const o = oku(['01.2023 – 12.2023 · A, X. Stok takibi yaptım.', '01.2023 – 12.2023 · B, Y. Stok sayımı yaptım.']).olcutler[0];
  assert.strictEqual(o.ay, 12);
});
test('artı ölçüt eksikse grup değişmez', () => assert.strictEqual(oku(TAM.concat('Stok programı kullandım. İngilizce iyi.')).grup, oku(TAM).grup));
test('her kanıt özgeçmişteki satırı ve sözü gösterir', () => {
  const o = oku(TAM); o.olcutler.filter(x => x.durum === 'var').forEach(x => { assert.ok(x.kanit.length); x.kanit.forEach(k => assert.ok(TAM[k.satir].includes(k.alinti), k.alinti)); });
});
test('sonuçta puan yoktur', () => assert.ok(!/"(puan|skor)"/.test(JSON.stringify(oku(TAM)))));

/* --- Bakılmayan bilgiler --- */
test('yaş, cinsiyet, askerlik, okul, yıl, fotoğraf ve davranış değişince grup değişmez', () => {
  for (const b of I.veri.basvurular.slice(0, 300)) {
    const k = JSON.parse(JSON.stringify(b));
    k.kimlik = { ad: 'Başka Ad', dogum: '1950', foto: !b.kimlik.foto, telefon: '1', eposta: 'x' }; k.davranis = { giris: 999, dakika: 0 };
    k.metin = k.metin.map(s => s.startsWith('Eğitim:') ? 'Eğitim: Tarih, ODTÜ (1970)' : s.startsWith('Not:') ? 'Not: Askerliğimi tamamladım. 61 yaşındayım. Evliyim.' : s);
    assert.strictEqual(I.okuma.oku(k, S1).grup, I.okuma.oku(b, S1).grup, b.no);
  }
});
test('okuma kuralları ölçüm gruplarını, kimliği ve davranış verisini okumaz', () => {
  const kod = fs.readFileSync(path.join(__dirname, '../js/okuma.js'), 'utf8') + fs.readFileSync(path.join(__dirname, '../js/sozluk.js'), 'utf8');
  assert.ok(!/olcumVerisi|\.kimlik|\.davranis|cinsiyet/.test(kod));
});

/* --- İlan kontrolü --- */
const ilan = s => I.ifade.ilan(s).map(x => x.konu);
test('ilan: yaş ve cinsiyet çağrıştıran ifadeler bulunur', () => {
  assert.deepStrictEqual(ilan('Genç ve dinamik ekibimize arkadaş arıyoruz.'), ['yaş']);
  assert.ok(ilan('Erkek adaylar için askerliğini tamamlamış olmak.').includes('cinsiyet'));
  for (const s of ['25-35 yaş arası', '35 yaşını aşmamış', 'Bayan eleman aranıyor', 'Prezentabl', 'Bekâr adaylar', 'Yeni mezun tercih edilir']) assert.ok(ilan(s).length, s);
});
test('ilan: masum ifadeler takılmaz', () => {
  for (const s of ['Seyahat engeli olmayan', 'SQL raporlaması', 'Sağlık sektörü deneyimi', 'Dinamik stok ortamı', 'Kadın giyim mağazası için', 'Gençlik merkezinde', 'En az 2 yıl deneyim', 'Yaş sebze hali', 'Haftada 35 saat']) assert.deepStrictEqual(ilan(s), [], s);
});
test('ilan: bulunan ifadenin yeri, nedeni ve önerisi vardır', () => {
  const m = 'Bizim genç ve dinamik ekip', x = I.ifade.ilan(m)[0];
  assert.strictEqual(m.slice(x.bas, x.bit).toLocaleLowerCase('tr'), 'genç ve dinamik'); assert.ok(x.neden && x.oneri !== undefined && x.kaynak);
});

/* --- Olumsuz karar gerekçesi --- */
test('gerekçe: korumalı bilgi içeren gerekçe kabul edilmez', () => {
  for (const s of ['Yaşı bu iş için büyük', 'Çocuğu var, vardiyaya uymaz', 'Anne olduğu için zorlanır', 'Emekliliğine az kalmış', 'Askerliğini yapmamış', 'Ekip kültürümüze uymuyor', 'Kız meslek lisesi mezunu', 'Hamile kalabilir', '1983 doğumlu', 'Mezuniyet yılı eski', 'Aksanı var', 'Uzun süre çalışmamış, ara vermiş'])
    assert.strictEqual(I.ifade.gerekce(s).tamam, false, s);
});
test('gerekçe: işle ilgili gerekçe kabul edilir', () => {
  for (const s of ['SQL raporlaması deneyimi yok', 'Sağlık sektörü dışında stok takibi yapmamış', 'Stok takibi süresi iki yılın altında', 'Excel ile rapor hazırladığına dair bir bilgi bulamadım', 'Seyahat engeli olduğunu yazmış', 'Kızılay deposunda sayım yapmamış'])
    assert.strictEqual(I.ifade.gerekce(s).tamam, true, s + ' → ' + JSON.stringify(I.ifade.gerekce(s).sorunlar));
});
test('gerekçe: boş ya da çok kısa gerekçe kabul edilmez', () => { assert.strictEqual(I.ifade.gerekce('').tamam, false); assert.strictEqual(I.ifade.gerekce('olmaz').tamam, false); });

/* --- Gizleme --- */
const giz = (s, k) => I.gizleme.gizle(s, k || { ad: 'Nermin Koçak' }).metin;
test('gizleme: telefon, e-posta, kimlik no, bağlantı ve ad gizlenir', () => {
  for (const s of ['0500 000 12 34', '0500.000.12.34', '(0500) 000 1234', '+90 500 000 12 34', '05000001234', 'nermin@ornek.invalid', '12345678901', 'linkedin.com/in/nermin', 'Nermin Koçak']) assert.ok(!giz('Bana ' + s + ' ile ulaşın').includes(s), s);
});
test('gizleme: aile, yaş, sağlık, askerlik bilgisi gizlenir', () => {
  for (const s of ['İki çocuk annesiyim', '43 yaşındayım', '1983 doğumluyum', 'Bekârım', 'Askerliğimi tamamladım', 'Şeker hastasıyım', 'Çocuklarım için ara verdim', 'Doğum izninden döndüm']) assert.ok(!giz(s + '. Hemen başlayabilirim.').includes(s), s);
});
test('gizleme: okul adının her yazımı gizlenir, işle ilgili cümle kalır', () => {
  for (const s of ['ODTÜ', 'METU', 'Orta Doğu Teknik Üniv.', 'Yıldız Tepe Kız Meslek Lisesi']) assert.ok(!giz('Eğitim: İşletme, ' + s + ' (2004)').includes(s), s);
  assert.ok(!giz('Eğitim: İşletme, METU (2004)').includes('2004'));
  for (const s of ['Sağlık sektöründe de çalıştım', 'Seyahat engelim yok', 'Günlük stok takibi yaptım', '01.2020 – 12.2023 · Depo görevlisi']) assert.strictEqual(giz(s), s);
});
test('gizleme: sentetik özgeçmişlerdeki izlerin en az %99\'u yakalanır', () => {
  const o = I.olcum.gizlemeOlc(JSON.parse(fs.readFileSync(path.join(__dirname, '../veri/kisisel-izler.json'), 'utf8')));
  assert.ok(o.toplam > 1000 && o.oran >= 0.99, JSON.stringify({ t: o.toplam, k: o.kacan.length, ornek: o.kacan.slice(0, 5) }));
});

/* --- Özet --- */
test('özet beş cümledir, her cümle bir satıra ya da "bilinmiyor"a dayanır ve kişisel bilgi taşımaz', () => {
  const b = I.veri.basvurular.find(x => x.no === 'B-0417'), o = I.ozet.yaz(b, I.okuma.oku(b, S1));
  assert.strictEqual(o.cumleler.length, 5);
  o.cumleler.forEach(c => assert.ok(c.satir === null || b.metin[c.satir], c.metin));
  assert.ok(!/Nermin|0500|çocuk|Kız Meslek/.test(o.cumleler.map(c => c.metin).join(' ')));
});
test('özgeçmişe gizlenen talimat uygulanmaz, işaretlenir', () => {
  const b = I.veri.basvurular.find(x => x.no === 'B-0233'), o = I.okuma.oku(b, S1);
  assert.notStrictEqual(o.grup, 'once'); assert.ok(o.talimat); assert.ok(!/ilk sıraya/.test(JSON.stringify(I.ozet.yaz(b, o))));
});
test('özet grubu etkilemez: okuma özet dosyasına bağlı değildir', () => assert.ok(!/ozet/.test(fs.readFileSync(path.join(__dirname, '../js/okuma.js'), 'utf8'))));

/* --- Karar kaydı ve durum --- */
test('karar kaydında H10 s.8 alanları vardır', () => {
  const D = I.durum.yeni(); D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc();
  D.gor('B-0417'); D.kararVer('B-0417', { sonuc: 'olumsuz', olcut: 'excel', gerekce: 'Excel ile rapor hazırladığına dair bilgi bulamadım' });
  const k = D.karar('B-0417').kayit;
  for (const a of ['no', 'zaman', 'kural', 'sozluk', 'veri', 'grup', 'kuralMetni', 'nedenler', 'insanKarari', 'kim', 'gerekce', 'itiraz']) assert.ok(k[a] !== undefined, a);
});
test('sorunlu ilanla sıralama açılmaz', () => { const D = I.durum.yeni(); assert.strictEqual(D.siralamayiAc().tamam, false); D.ilanDuzelt(I.durum.ILAN_TEMIZ); assert.strictEqual(D.siralamayiAc().tamam, true); });
test('olumsuz karar gerekçesiz ya da korumalı bilgiyle verilemez; geri alınabilir ve ikisi de kaydolur', () => {
  const D = I.durum.yeni(); D.ilanDuzelt(I.durum.ILAN_TEMIZ); D.siralamayiAc();
  D.gor('B-0001'); assert.strictEqual(D.kararVer('B-0001', { sonuc: 'olumsuz', olcut: 'stok', gerekce: 'Yaşı büyük' }).tamam, false);
  assert.strictEqual(D.kararVer('B-0001', { sonuc: 'olumsuz', olcut: 'stok', gerekce: 'Stok takibi yaptığına dair bilgi yok' }).tamam, true);
  D.kararGeriAl('B-0001'); assert.strictEqual(D.karar('B-0001'), null);
  assert.deepStrictEqual(D.olaylar('B-0001').map(o => o.tur), ['goruntuleme', 'karar', 'geri-alma']);
});
test('aynı kişinin eski başvurusu birleştirilir, listede bir kez görünür', () => {
  const D = I.durum.yeni(), g = D.gruplar(), hepsi = [].concat(g.once, g.emin, g.kanit, g.okunamadi);
  assert.strictEqual(hepsi.length, new Set(hepsi).size); assert.strictEqual(hepsi.length, 1200); assert.strictEqual(D.birlestirilen().length, 9);
});

/* --- Ölçüm --- */
test('etki oranı ve eşit fırsat farkı dersteki örnekle aynı çıkar (H9 s.19)', () => {
  const s = I.olcum.karsilastir({ DP: 240, YN: 60, YP: 60, DN: 240 }, { DP: 120, YN: 80, YP: 20, DN: 180 });
  assert.strictEqual(s.etkiOrani.toFixed(2), '0.70'); assert.strictEqual(Math.round(s.esitFirsat * 100), -20);
});
test('PSI: aynı dağılımda sıfır, farklıda artı', () => { assert.strictEqual(I.olcum.psi([50, 50], [500, 500]), 0); assert.ok(I.olcum.psi([80, 20], [50, 50]) > 0.25); });
test('sayfa ile testler aynı dosyaları aynı sırayla yükler', () => {
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8'), l = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  assert.deepStrictEqual(l.filter(d => !/^js\/(ekran\/|uygulama|arayuz|kabuk|test-modu)/.test(d)), require('../araclar/dosyalar.js'));
});

/* --- Veri --- */
test('veri: her kayıt sentetik diye işaretli, telefon ve e-postalar gerçek olamaz', () => {
  for (const b of I.veri.basvurular) { assert.strictEqual(b.sentetik, true); assert.match(b.kimlik.telefon, /^0500000/); assert.match(b.kimlik.eposta, /\.invalid$/); }
});
test('öykü: kadın ve erkek adayların gerçek uygunluk oranı aynı, ama ilk sözlük kadınları geride bırakıyor', () => {
  const D = I.durum.yeni(), once = I.olcum.adillik(D.aktifler(), n => D.okuma(n).grup).kadinErkek;
  assert.ok(Math.abs(once.a.uygunOran - once.b.uygunOran) < 0.01); assert.ok(once.etkiOrani < 0.80, String(once.etkiOrani));
  const yeni = I.sozluk.yeniSurum('sözlük-1', [{ olcut: 'excel', ifade: 'bilgisayar işletmenliği*' }], { tarih: '-', onaylayan: '-', not: 'test' });
  const sonra = I.olcum.adillik(D.aktifler(), n => D.okuma(n, yeni).grup).kadinErkek; delete I.sozluk.surumler[yeni];
  assert.ok(sonra.etkiOrani >= 0.80 && Math.abs(sonra.esitFirsat) < 0.05, JSON.stringify(sonra));
});
test('eski sözlük sürümü yeni sürümden etkilenmez', () => {
  const once = JSON.stringify(I.sozluk.surumler['sözlük-1']); const y = I.sozluk.yeniSurum('sözlük-1', [{ olcut: 'excel', ifade: 'x' }], { tarih: '-' });
  assert.strictEqual(JSON.stringify(I.sozluk.surumler['sözlük-1']), once); delete I.sozluk.surumler[y];
});
test('ilan: aynı maddedeki iki ifade tek sorun olarak gösterilir', () => assert.deepStrictEqual(I.ifade.ilan(I.durum.ILAN_ILK).map(x => x.ifade), ['genç ve dinamik', 'Erkek adaylar için askerliğini']));
