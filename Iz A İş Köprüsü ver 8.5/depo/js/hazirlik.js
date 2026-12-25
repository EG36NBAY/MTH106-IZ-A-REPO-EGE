/* hazirlik.js: veri hazırlama kararları (Yönerge 4, Bölüm 7; H7). Altı adım, etiket tanımı, bölme sınaması, temsil, köken ve veri seti kartı.
   Sayılar başvurulardan hesaplanır. Kurallar eğitilmediği için "bölme" burada bir eğitim değil, zamana göre bir sınamadır. */
(function (IZA) {
  'use strict';
  const yuz = function (n, k) { return IZA.gosterge.yuz(n, k); };

  function adimlar(D) {
    const h = IZA.veri.basvurular, a = D.aktifler(), okunmayan = a.filter(function (n) { return !D.basvuru(n).okunur; }).length, kap = IZA.istatistik.kapatilan(), tarih = IZA.kalite.hepsi(D).find(function (x) { return x.id === 'tarih'; });
    return [
      { ad: 'Toplama', karar: 'Yalnız bu ilana gelen başvurular alındı.', kayit: h.length.toLocaleString('tr') + ' başvuru, ' + IZA.veri.bilgi.surum, almadik: 'Eski tıklamalar ve site davranışı alınmadı: amaç dışı ve eski tercihi ölçüyor (K4).' },
      { ad: 'Temizleme', karar: 'Hiçbir satır silinmedi, boşluk tahminle doldurulmadı.', kayit: okunmayan + ' okunamayan dosya kendi grubunda insanı bekliyor; tarihi olmayan ' + (tarih.toplam - tarih.iyi) + ' iş "emin değiliz" sayıldı', almadik: 'Ortalamayla doldurmak elendi: kişiyi ortalama biri yapar.' },
      { ad: 'Dönüştürme', karar: 'Metin sayıya çevrilmedi. Her ölçüt dört durumdan birini alır.', kayit: 'var, kısmen, yok, okunamadı; ' + kap.tur.reduce(function (t, x) { return t + x.n; }, 0).toLocaleString('tr') + ' yerde kişisel bilgi kapandı', almadik: 'Puan elendi: 50. ile 51. kişi arasında olmayan bir fark uydurur.' },
      { ad: 'Etiketleme', karar: 'Etiket yalnız ölçüm için kullanılır, sıralamaya girmez.', kayit: '"Uygun aday" tanımı iş sözlüğünde, sahibi Risk ve Uyum', almadik: '"Çağır / ele" tıklaması etiket yapılmadı.' },
      { ad: 'Bölme', karar: 'Aynı kişi iki kez sayılmaz; sınama zamana göre yapılır.', kayit: D.birlestirilen().length + ' kişinin eski başvurusu yenisiyle birleşti', almadik: 'Rastgele bölme elendi: gelecekteki başvuru geçmişe karışır.' },
      { ad: 'Doğrulama', karar: 'Testler ve veri seti kartı olmadan veri kullanılmaz.', kayit: IZA.kalite.hepsi(D).length + ' kalite ölçüsü, ' + IZA.kalite.hepsi(D).filter(function (x) { return !x.gecti; }).length + ' tanesi eşiğini aşıyor', almadik: '"Baktık, temiz" demek elendi: ölçülmeyen kalite izlenimdir.' }
    ];
  }
  function olc(D, l) { const u = l.filter(function (n) { return IZA.olcumVerisi[n].gercek; }), o = l.filter(function (n) { return D.okuma(n).grup === 'once'; }); return { n: l.length, uygun: u.length, one: o.length, yakalama: u.filter(function (n) { return D.okuma(n).grup === 'once'; }).length / u.length, dogruluk: l.filter(function (n) { return (D.okuma(n).grup === 'once') === !!IZA.olcumVerisi[n].gercek; }).length / l.length }; }
  // Zamana göre: ilk yüzde 70 ve son yüzde 30. Kurallar yalnız geçmişi biliyorsa sonuç son bölümde düşerdi.
  function bolme(D) { const l = D.tarihSirasi(), k = Math.round(l.length * .7); return { ilk: olc(D, l.slice(0, k)), son: olc(D, l.slice(k)), sinir: D.basvuru(l[k]).tarih.slice(0, 10), hepsi: olc(D, l) }; }
  function temsil(D) {
    const a = D.aktifler(), say = function (alan, d) { const l = a.filter(function (n) { return (IZA.olcumVerisi[n][alan] || null) === d; }); return { n: l.length, pay: l.length / a.length, okunmayan: l.filter(function (n) { return !D.basvuru(n).okunur; }).length / l.length }; };
    return [['Kadın', 'cinsiyet', 'K'], ['Erkek', 'cinsiyet', 'E'], ['Cinsiyetini yazmayan', 'cinsiyet', null], ['18–29 yaş', 'yas', '18–29'], ['30–44 yaş', 'yas', '30–44'], ['45 yaş ve üstü', 'yas', '45+'], ['Yaşını yazmayan', 'yas', null]].map(function (x) { return Object.assign({ ad: x[0] }, say(x[1], x[2])); });
  }
  // Etiketin üç sorusu (H7 s.9) ve etiket hataları (H7 s.8)
  const ETIKET = [
    ['Geçmiş tıklama ("çağır")', 'İşverenin o gün kimi beğendiğini', 'Hiç açılmayan başvurular "elenmiş" görünür; eski tercihler sürer', 'yok', 'Elendi (K4)'],
    ['İşe alınan ve kalan çalışan', 'Kimin işe alındığını', 'İşe alınmayanın ne yapabileceği hiç bilinmez', 'yok', 'Elendi'],
    ['İki uzmanın ayrı ayrı baktığı örneklem', 'Üç ölçütü karşılayıp karşılamadığını', 'Yorgunluk, belirsiz kılavuz', 'var', 'Gerçek ürün için seçtiğimiz'],
    ['Veriyi üretirken yazdığımız "gerçek"', 'Bizim kurduğumuz dünyayı', 'Gerçek hayatı temsil etmez, sonuç iyimserdir', 'kismen', 'Bu denemede kullanılan']
  ];
  const ETIKET_PLAN = [['Kılavuz', 'Üç ölçüt için örnek ve sınır durumlar yazılır: "Bilgisayar İşletmenliği" Excel sayılır mı?'], ['Kör değerlendirme', '200 başvuruya iki uzman birbirinden habersiz bakar; ad, yaş, okul kapalıdır (varsayım V14).'], ['Uyum', 'Cohen\'in kappa katsayısı ölçülür; 0,70\'in altında kılavuz düzeltilir (varsayım V14).'], ['Altın set', 'Yanıtı bilinen 20 başvuru araya gizlice konur.'], ['Anlaşmazlık', 'Uyuşmayan örneklere üçüncü bir uzman bakar, kılavuz güncellenir.']];
  const KOKEN = [
    ['Özgeçmişler', 'araclar/veri-uret.js, tohum 106', '24 Aralık 2026', 'Bizim ürettiğimiz veri; lisans sorunu yok', 'Yok: kişiler uydurma', 'var'],
    ['Cinsiyet, yaş ve "gerçek"', 'Aynı betik, ayrı dosya', '24 Aralık 2026', 'Yalnız ölçüm için', 'Yok: kişiler uydurma', 'var'],
    ['Okul adları', 'Elle yazıldı', '24 Aralık 2026', 'ODTÜ dışında hepsi uydurma', 'Kişisel veri değil', 'var'],
    ['Eski işveren tıklamaları', 'Vakada geçiyor', '6 yıllık', 'Başka amaçla toplandı; aydınlatma bu kullanımı kapsamıyor', 'Var', 'yok'],
    ['Bazı işverenlerin kendi verisi', 'Vakada geçiyor', 'Bilinmiyor', 'Üçüncü tarafın verisi: sahiplik değil, sözleşmeyle kullanım hakkı olur', 'Var', 'yok']
  ];
  function kart(D) {                                       // H7 s.16: altı başlık
    const t = temsil(D), g = function (ad) { return t.find(function (x) { return x.ad === ad; }); };
    return [
      ['Motivasyon', 'Bir ilana gelen başvuruların okunup sıralanmasını ve bunun adil olup olmadığını denemek.'],
      ['Bileşim', IZA.veri.basvurular.length.toLocaleString('tr') + ' başvuru, ' + D.aktifler().length.toLocaleString('tr') + ' kişi. Eksik olan: 45 yaş ve üstü (' + yuz(g('45 yaş ve üstü').pay) + '). Hiç olmayan: Türkçe dışında yazanlar, engelli adayların ihtiyaçları.'],
      ['Toplama', 'Toplanmadı, üretildi. Tamamı (%100) sentetik; betik ve tohum depoda, her kayıtta "sentetik" yazar.'],
      ['Ön işleme ve etiket', 'Satır silinmedi, boşluk doldurulmadı. "Uygun" etiketini veriyi üretirken biz yazdık.'],
      ['Kullanımlar', 'Uygun: bu prototipi denemek, dersi anlatmak. Uygun değil: gerçek bir modeli eğitmek, gerçek başvuru hakkında sonuç çıkarmak.'],
      ['Bakım', 'Sahibi proje grubu. Kural ya da veri değişince yeni sürüm: ' + IZA.veri.bilgi.surum + ' şu an yayında.']
    ];
  }
  function hazir(D) {                                      // H7 s.20: sekiz madde
    const as = IZA.kalite.hepsi(D).filter(function (x) { return !x.gecti; }).length;
    return [
      ['Temiz', 'Temizleme kararları kayıtlı', as ? 'kismen' : 'var', as ? 'Kararlar yazılı, ama ' + as + ' ölçü eşiğini aşıyor' : 'Bütün ölçüler eşiğin içinde', 'H3, H7'],
      ['Etiketli', 'Etiket tanımı yazılı, uyum ölçülmüş', 'kismen', 'Tanım yazılı; uyum ölçülmedi, çünkü iki uzman henüz bakmadı', 'H4, H7'],
      ['Temsil edici', 'Kimin eksik olduğu biliniyor', 'kismen', '45 yaş üstü az ve dosyaları daha sık okunamıyor; izleniyor', 'H3, H7'],
      ['Versiyonlu', 'Hangi sürümle çalıştığı biliniyor', 'var', IZA.veri.bilgi.surum + ', ' + D.s.sozluk + ', ' + IZA.okuma.KURAL + ' her kararda yazıyor', 'H2, H4'],
      ['Tanımlı', 'Metadata, sözlük, soyağacı', 'var', IZA.katalog.KAYIT.length + ' kayıt katalogda', 'H4'],
      ['Sahipli', 'Sahip, gözetmen, izin', D.izinVar('siralama') ? 'var' : 'yok', D.izinVar('siralama') ? 'İzin ' + IZA.durum.IZIN.siralama.gecerlilik.split('-').reverse().join('.') + ' gününe kadar geçerli' : 'Veri Sahibi izni kaldırdı', 'H5'],
      ['Korunmuş', 'Sınıfı, erişimi, maskesi belli', 'kismen', 'Kurallar çalışıyor; yetki tarayıcıda, gerçek güvenlik değil', 'H6'],
      ['Hakkı olan', 'Kökeni ve lisansı belgeli', 'var', 'Veriyi biz ürettik', 'H7']
    ];
  }
  IZA.hazirlik = { adimlar: adimlar, bolme: bolme, temsil: temsil, ETIKET: ETIKET, ETIKET_PLAN: ETIKET_PLAN, KOKEN: KOKEN, kart: kart, hazir: hazir };
})(globalThis.IZA = globalThis.IZA || {});
