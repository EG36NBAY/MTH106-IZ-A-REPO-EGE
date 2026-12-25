/* kart.js: sistem kartı, iş sözlüğü, soyağacı ve "beş dakika testi"nin içeriği. */
(function (IZA) {
  'use strict';
  const sinirlar = [
    'Listesinde olmayan bir ifadeyi, doğru olsa bile tanımaz.',
    'Taranmış görüntüleri okuyamaz; bu 45 yaş üstünde daha sık oluyor.',
    'Ne yazıldığına bakar, doğru olup olmadığını bilemez.',
    'Uygunluğu değil, yalnız ilandaki üç ölçütün yazılıp yazılmadığını söyler.'
  ];
  const disi = ['Otomatik ret: bir insan bakmadan olumsuz karar verilemez.', 'Terfi, maaş ya da performans değerlendirmesi.', 'Bu ilandan başka bir ilan; ölçütler ve sözlük buna göre yazıldı.', '"Tarafsız işe alım" iddiası. Tarafsızlığı kanıtlayamayız, yalnız ölçeriz.'];

  const bolumler = [   // H8 s.10'daki sekiz bölüm
    ['Sistem ayrıntıları', 'İşKöprüsü ön sıralama. Kural sürümü kural-1. Eğitilmiş bir model değil, sabit kurallar ve bir ifade sözlüğü. Özet yazan dil modeli bu denemede taklittir. Sahibi: Model Sahibi.'],
    ['Amaçlanan kullanım', 'Bir ilana gelen başvurularda işverene hangi başvuruya önce bakacağını önermek. Kullanan: işverenin insan kaynakları uzmanı. Kararı o verir.'],
    ['Kullanım dışı alanlar', disi.join(' ')],
    ['Veri', '1.209 sentetik başvuru (veri-1, 8–23 Aralık 2026). Geçmiş "çağır / ele" tıklamaları kullanılmadı: işe uygunluğu değil, eski tercihleri ölçerler.'],
    ['Ölçüler', 'Etki oranı ve eşit fırsat farkı. İşe alımda öne çıkmak hem sonuç hem fırsattır, bu yüzden ikisi birlikte izlenir (H9 s.13).'],
    ['Gruplara göre sonuçlar', null],
    ['Sınırlar ve riskler', sinirlar.join(' ') + ' Sonuçlar sentetik veriyle ölçüldü; gerçek başvurularda yeniden ölçülmeden kullanılamaz.'],
    ['Etik değerlendirme', 'Kararın etkisi büyük: insanlar iş bulur ya da bulamaz. AB Yapay Zeka Yasası\'nda işe alım yüksek risklidir (Ek III; H12 s.4). En çok zarar görebilecekler: farklı sözcük kullananlar, işe ara verenler, dosyası okunmayanlar.']
  ];

  const terimler = [
    ['Başvuru', 'Bir kişinin bir ilana gönderdiği son özgeçmiş. Aynı kişi iki kez gönderdiyse sonuncusu.', 'Aday Verisi Sahibi', 'veri/basvurular.js'],
    ['Gerekli ölçüt', 'İlanda "gerekli olanlar" altında yazan ve grubu belirleyen üç madde.', 'İlan Verisi Sahibi', 'js/sozluk.js'],
    ['Yazıyor', 'Özgeçmişte, sözlükte tanımlı bir ifade geçiyor. Kişinin bunu gerçekten yapabildiği anlamına gelmez.', 'Model Sahibi', 'js/okuma.js'],
    ['Öne çıkmak', '"Önce bakılacaklar" grubuna girmek. İşe alınmak ya da görüşmeye çağrılmak değildir.', 'Model Sahibi', 'js/okuma.js'],
    ['Bakıldı', 'İşveren başvurunun sayfasını açtı. Listede görmüş olmak sayılmaz.', 'Model Sahibi', 'js/durum.js'],
    ['Olumsuz', 'Bir insanın, işle ilgili yazılı gerekçeyle verdiği karar. Sistem olumsuz karar üretmez.', 'Model Sahibi', 'karar kaydı'],
    ['Uygun aday', 'İlandaki üç gerekli ölçütü gerçekten karşılayan kişi. Öne çıkmak ya da çağrılmak demek değildir. Yalnız ölçüm için kullanılan etikettir.', 'Risk ve Uyum', 'veri/olcum-gruplari.js, "gercek"'],
    ['Etki oranı', 'Kadınların öne çıkma oranı ÷ erkeklerin öne çıkma oranı. Sınırı "Eşikler" sayfasında.', 'Risk ve Uyum', 'js/olcum.js'],
    ['Kimliği gizlenmiş', 'Ad, telefon, okul, aile ve sağlık bilgisi kapatılmış metin. Anonim değildir: aday numarası bizde kişiye geri bağlanır.', 'Aday Verisi Sahibi', 'js/gizleme.js']
  ];

  // Soyağacı: verinin yolu. "sonra": bu halka bozulursa doğrudan etkilenenler
  const halkalar = {
    ozgecmis: { ad: 'Özgeçmiş', ne: 'Adayın gönderdiği dosya ya da form', sonra: ['gizleme', 'okuma'] },
    ilan: { ad: 'İlan', ne: 'İşverenin yazdığı ölçütler', sonra: ['sozluk'] },
    sozluk: { ad: 'Sözlük', ne: 'Ölçütleri karşılayan ifadeler', sonra: ['okuma'] },
    gizleme: { ad: 'Gizleme', ne: 'Ad, telefon, okul, aile kapanır', sonra: ['ozet', 'karar'] },
    ozet: { ad: 'Özet', ne: 'Beş cümle; grubu etkilemez', sonra: ['karar'] },
    okuma: { ad: 'Okuma', ne: 'Hangi ölçüt yazıyor, hangisi belirsiz', sonra: ['grup'] },
    grup: { ad: 'Grup', ne: 'Dört gruptan biri', sonra: ['karar', 'olcum'] },
    karar: { ad: 'Karar', ne: 'İşverenin imzası ve gerekçesi', sonra: ['kayit'] },
    kayit: { ad: 'Karar kaydı', ne: 'Kim, ne zaman, hangi sürümle', sonra: [] },
    olcum: { ad: 'Adillik ölçümü', ne: 'Beyan edilen cinsiyet ve yaşla; sıralamaya geri dönmez', sonra: [] }
  };
  function gez(id, komsu) { const g = [], s = [id]; while (s.length) komsu(s.shift()).forEach(function (h) { if (!g.includes(h)) { g.push(h); s.push(h); } }); return g; }
  function ileri(id) { return gez(id, function (h) { return halkalar[h].sonra; }); }
  function geri(id) { return gez(id, function (h) { return Object.keys(halkalar).filter(function (k) { return halkalar[k].sonra.includes(h); }); }); }

  function sorular(D) {   // H4 s.17
    return [
      ['"Öne çıkmak" ne demek, tanımı nerede?', terimler[3][1] + ' Tanımı aşağıdaki iş sözlüğünde, sahibi Model Sahibi.'],
      ['Etki oranı nasıl hesaplanıyor?', 'Kadınların öne çıkma oranı ÷ erkeklerin öne çıkma oranı. Sayıları "Göstergeler" sayfasında, Derine in altında.'],
      ['Veri hangi kaynaktan geliyor?', 'Adayların gönderdiği özgeçmişlerden. Bu denemede hepsi araclar/veri-uret.js ile üretildi.'],
      ['En son ne zaman güncellendi?', 'Son başvuru 23 Aralık 2026. Sözlüğün son sürümü ' + D.s.sozluk + ', ' + IZA.sozluk.surumler[D.s.sozluk].tarih.split('-').reverse().join('.') + '.'],
      ['Karar hangi veri ve kural sürümüyle verildi?', 'Her karar kaydında yazar. Şu an geçerli olan: ' + IZA.okuma.KURAL + ', ' + D.s.sozluk + ', ' + IZA.veri.bilgi.surum + '.']
    ];
  }
  IZA.kart = { sinirlar: sinirlar, disi: disi, bolumler: bolumler, terimler: terimler, halkalar: halkalar, ileri: ileri, geri: geri, sorular: sorular };
})(globalThis.IZA = globalThis.IZA || {});
