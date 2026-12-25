/* kalite.js: veri kalitesi planı (Yönerge 4, Bölüm 3; H3 s.13–15). Her ölçünün boyutu, eşiği, aşılınca yapılacak iş, tek hesap vereni
   ve o ölçüyü sınayan bir testi vardır. Eşiği Veri Sahibi koyar, ölçümü Teknik Ekip çalıştırır (H3 s.14). */
(function (IZA) {
  'use strict';
  const okunan = function (D) { return D.aktifler().map(function (n) { return D.basvuru(n); }).filter(function (b) { return b.okunur; }); };
  const say = function (l, iyi) { return { toplam: l.length, iyi: l.filter(iyi).length }; };

  const olculer = [
    { id: 'okunabilen', boyut: 'Bütünlük', kritik: 'Okunamayan dosyanın sahibi hiç görünmez.', ad: 'Okunabilen dosyalar', ne: 'başvurunun dosyası okunabiliyor', enAz: .95, a: 'Aday Verisi Sahibi', nerede: 'Kaynağında',
      eylem: 'Başvuru sayfası "dosyanız okunamadı, form doldurun" der; o güne kadar insan bakar.', test: 'ExpectColumnValuesToNotBeNull(column="metin", mostly=0.95)', varsayim: true,
      olc: function (D) { return say(D.aktifler(), function (n) { return D.basvuru(n).okunur; }); } },
    { id: 'uygun-bulunan', boyut: 'Doğruluk', kritik: 'Yanlış okunan kişi haksız yere geride kalır.', ad: 'Uygun olup öne çıkanlar', ne: 'uygun adayın üç ölçütü de tanındı', enAz: .8, a: 'Model Sahibi', nerede: 'Akışta',
      eylem: 'Kaçırılanların ortak ifadesi aranır, sözlüğe yeni sürüm hazırlanır.', test: 'ExpectColumnPairValuesToBeEqual("okuma", "gercek", mostly=0.80)', varsayim: true, not: 'Yalnız sentetik veride hesaplanır. Gerçekte iki kişinin ayrı ayrı baktığı bir örneklem gerekir.',
      olc: function (D) { return say(D.aktifler().filter(function (n) { return IZA.olcumVerisi[n].gercek; }), function (n) { return D.okuma(n).grup === 'once'; }); } },
    { id: 'okul-yazimi', boyut: 'Tutarlılık', kritik: 'Aynı şey farklı yazılınca sistem iki ayrı şey sanır.', ad: 'Tek biçimde yazılan okul adları', ne: 'okul adı listedeki asıl yazımla', enAz: .95, a: 'Veri Gözetmeni', nerede: 'Akışta',
      eylem: 'Yazımlar okul listesiyle eşleştirilir; başvuru formuna liste konur.', test: 'ExpectColumnValuesToBeInSet(column="okul", value_set=okul_listesi)', varsayim: true, not: 'Okul adı sıralamada kullanılmadığı için bu sorun bugün kimsenin yerini değiştirmiyor.',
      olc: function (D) { return say(D.aktifler().map(function (n) { return okul(D.basvuru(n)); }).filter(Boolean), function (x) { return x[0] === x[1]; }); } },
    { id: 'tarih', boyut: 'Geçerlilik', ad: 'Tarihi yazılmış işler', ne: 'iş satırında başlangıç ve bitiş var', enAz: .95, a: 'Aday Verisi Sahibi', nerede: 'Kaynağında',
      eylem: 'Süre sayılamaz; ölçüt "emin değiliz" olur ve adaydan tarih istenir.', test: 'ExpectColumnValuesToMatchRegex(column="is_tarihi", regex="^\\d{2}\\.\\d{4} – ", mostly=0.95)', varsayim: true,
      olc: function (D) { return say([].concat.apply([], okunan(D).map(function (b) { return b.metin.filter(function (m) { return /·/.test(m); }); })), function (m) { return !!IZA.okuma.aralik(m); }); } },
    { id: 'iletisim', boyut: 'Geçerlilik', ad: 'Kurala uyan telefon ve e-posta', ne: 'telefon ve e-posta biçime uyuyor', enAz: 1, a: 'Aday Verisi Sahibi', nerede: 'Kaynağında',
      eylem: 'Kayıt ayrılır, adaydan düzeltmesi istenir.', test: 'ExpectColumnValuesToMatchRegex(column="eposta", regex="^\\S+@\\S+$")', varsayim: true,
      olc: function (D) { return say(D.aktifler(), function (n) { const k = D.basvuru(n).kimlik; return /^0\d{10}$/.test(k.telefon) && /^[^@\s]+@[^@\s]+\.\w+$/.test(k.eposta); }); } },
    { id: 'tekil', boyut: 'Benzersizlik', ad: 'Bir kişi, bir başvuru', ne: 'başvuru tek; aynı kişiden ikincisi yok', enAz: .995, a: 'Aday Verisi Sahibi', nerede: 'Akışta',
      eylem: 'Aynı ad ve telefon eşleştirilir; yalnız son başvuru okunur.', test: 'ExpectCompoundColumnsToBeUnique(["ad", "telefon"], mostly=0.995)', not: 'Birleştirildikleri için sıralamaya girmezler.',
      olc: function (D) { return { toplam: IZA.veri.basvurular.length, iyi: IZA.veri.basvurular.length - D.birlestirilen().length }; } },
    { id: 'tazelik', boyut: 'Güncellik', ad: 'Son başvurunun yaşı', enCokSaat: 24, a: 'Aday Verisi Sahibi', nerede: 'Akışta', ne: '',
      eylem: 'Listenin üstünde "eski veri" uyarısı çıkar.', test: 'ExpectColumnMaxToBeBetween(column="tarih", min_value=simdi - 24 saat)',
      olc: function (D) { const son = IZA.veri.basvurular.reduce(function (a, b) { return b.tarih > a ? b.tarih : a; }, ''); return { saat: (new Date(D.zaman() + ':00Z') - new Date(son + ':00Z')) / 36e5 }; } }
  ];
  function okul(b) {                                      // [yazılan ad, listedeki asıl ad]
    const e = (b.metin || []).find(function (m) { return /^Eğitim:/.test(m); }); if (!e) return null;
    for (const g of IZA.veri.okullar) { const f = g.slice().sort(function (x, y) { return y.length - x.length; }).find(function (a) { return e.includes(a); }); if (f) return [f, g.slice().sort(function (x, y) { return y.length - x.length; })[0]]; }
    return null;
  }
  function yazimlar(D) { const t = {}; D.aktifler().forEach(function (n) { const o = okul(D.basvuru(n)); if (!o) return; (t[o[1]] = t[o[1]] || {})[o[0]] = ((t[o[1]] || {})[o[0]] || 0) + 1; }); return t; }

  function hepsi(D) {
    return olculer.map(function (x) {
      const r = x.olc(D), t0 = r.saat !== undefined;
      const enAz = IZA.esik.bul(x.id) ? D.esik(x.id) / 100 : x.enAz;                          // Veri Sahibi değiştirebilir (U10)
      return Object.assign({}, x, r, { enAz: enAz, test: x.test.replace(/mostly=[\d.]+/, 'mostly=' + (enAz || 0).toFixed(x.id === 'tekil' ? 3 : 2)), oran: t0 ? null : r.iyi / r.toplam, gecti: t0 ? r.saat <= x.enCokSaat : r.iyi / r.toplam >= enAz, esik: t0 ? 'en çok ' + x.enCokSaat + ' saat' : 'en az %' + String(Math.round(enAz * 1000) / 10).replace('.', ',') });
    });
  }
  IZA.kalite = { olculer: olculer, hepsi: hepsi, yazimlar: yazimlar };
})(globalThis.IZA = globalThis.IZA || {});
