/* risk.js: beş model riski, yanlılığın beş kapısı, dolaylı izler ve etik ilkeler (H8 s.6, H9 s.5–7, s.14, s.16).
   Dolaylı izlerin payı beyan veren adaylardan hesaplanır; olasılık ve etki puanları grubun değerlendirmesidir (varsayım V17). */
(function (IZA) {
  'use strict';
  const vir = function (n, k) { return IZA.gosterge.vir(n, k); };

  function riskler(D) {
    const a = IZA.model.adilMi(D), d = D.adillik().kadinErkek, u = IZA.kalite.hepsi(D), oku = u.find(function (x) { return x.id === 'okunabilen'; }), bul = u.find(function (x) { return x.id === 'uygun-bulunan'; }), it = D.itirazlar();
    return [
      { id: 'dogruluk', ad: 'Doğruluk riski', ne: 'İşi yapabilecek biri geride kalır.', olasi: 3, etki: 3, simdi: 'Uygun adayların ' + IZA.gosterge.yuzEk(bul.oran, 0) + ' öne çıkıyor', onlem: 'Geride kalana da bakılır, aday itiraz edebilir, tanınmayan ifadeler listelenir.', kalan: 'Üç kişilik kontrol zayıf', a: 'Model Sahibi', yol: 'gozetmen-hazirlik/sinama' },
      { id: 'yanlilik', ad: 'Yanlılık riski', ne: 'Bir grup sürekli geride kalır.', olasi: a.tamam ? 2 : 3, etki: 3, simdi: 'Etki oranı ' + vir(a.oran) + ', sınır ' + vir(a.sinir), onlem: 'Her sürümde iki grup ayrı ölçülür; sınırı tutmayan sürüm yayımlanamaz.', kalan: 'Beyan vermeyenler ölçülemiyor', a: 'Risk ve Uyum', yol: 'risk-panel' },
      { id: 'veri', ad: 'Veri riski', ne: 'Eksik ya da yanlış veri doğru sanılır.', olasi: 2, etki: 2, simdi: 'Dosyaların ' + IZA.gosterge.yuzEk(oku.oran) + ' okunabiliyor', onlem: 'Okunamayan "yok" sayılmaz; yedi ölçünün eşiği ve sahibi var.', kalan: 'Adayın yazdığının doğruluğu bilinmiyor', a: 'Veri Sahibi', yol: 'gozetmen-panel' },
      { id: 'operasyon', ad: 'Operasyonel risk', ne: 'Sistem başka bir iş için kullanılır ya da durdurulamaz.', olasi: 2, etki: 3, simdi: D.durduMu() ? 'Şu an durdurulmuş' : 'Çalışıyor; durduran belli, vekili yok', onlem: 'Kullanım dışı alanlar kartta; bir kişi durdurur, iki kişi açar.', kalan: 'Model Sahibi\'nin vekili belli değil', a: 'Model Sahibi', yol: 'ekip-durdur' },
      { id: 'mevzuat', ad: 'Mevzuat riski', ne: 'Aday nedenini öğrenemez, itiraz edemez.', olasi: 1, etki: 3, simdi: it.length ? it.length + ' itiraz, ' + it.filter(function (i) { return i.durum === 'bekliyor'; }).length + ' tanesi bekliyor' : 'Henüz itiraz yok', onlem: 'Neden, kararı veren kişi ve itiraz yolu adayın ekranında; yanıt süresi yazılı.', kalan: 'Aydınlatma metni hukuk onayı bekliyor', a: 'Risk ve Uyum', yol: 'risk-uyum' }
    ];
  }

  // Yanlılık beş kapıdan girebilir (H9 s.5)
  const KAPI = [
    ['Dünya', 'Tarihsel yanlılık', 'Geçmişte kim işe alındıysa sistem onu "iyi aday" sanır.', 'Eski tıklamalardan öğrenmiyoruz (K4).', 'var'],
    ['Toplama', 'Örnekleme yanlılığı', '"Genç ve dinamik" ilanını gören 45 yaşındaki kişi hiç başvurmaz.', 'İlan düzelmeden sıralama açılmaz (K6). Vazgeçenleri ölçemiyoruz.', 'kismen'],
    ['Etiketleme', 'Etiket yanlılığı', '"Uygun" diyen kişinin önyargısı sisteme geçer.', 'Etiket sıralamaya girmez. Gerçekte iki uzman kör bakacak.', 'kismen'],
    ['Kural', 'Algoritmik yanlılık', 'Sözlük bir grubun kullandığı sözcükleri tanımaz.', 'Tam olarak bu oldu: "Bilgisayar İşletmenliği". Ölçtük, itirazla düzelttik.', 'var'],
    ['Kullanım', 'Geri besleme', 'Öne çıkarılmayan işe alınmaz, sonraki veride hiç görünmez.', 'Kararlar sisteme geri dönmez; geride kalana rastgele bakılır (K3).', 'var']
  ];
  /* Dolaylı izler (H9 s.7): kullanmadığımız bir bilgi, cinsiyeti ne kadar ele veriyor? */
  const IZ = [
    ['Askerlikten söz eden', /askerli/i, 'Cinsiyet', 'Cümlesiyle kapatılır'],
    ['Doğum izni ya da çocuktan söz eden', /doğum izn|çocuğ|çocuk|kızım|oğlum/i, 'Cinsiyet, aile', 'Cümlesiyle kapatılır'],
    ['Kız lisesinden mezun', /Kız Meslek|KML/, 'Cinsiyet', 'Okul adı kapatılır'],
    ['"Bilgisayar İşletmenliği" kursu yazan', /[Bb]ilgisayar [İi]şletmenliği/, 'Cinsiyet', 'Kapatılmaz: işle ilgili. sözlük-2 onu tanıyor']
  ];
  function izler(D) {
    return IZ.map(function (x) {
      let K = 0, E = 0, t = 0; D.aktifler().forEach(function (n) { const b = D.basvuru(n); if (!b.metin.some(function (m) { return x[1].test(m); })) return; t++; const c = IZA.olcumVerisi[n].cinsiyet; if (c === 'K') K++; else if (c === 'E') E++; });
      return { ad: x[0], toplam: t, K: K, E: E, pay: K / (K + E), tasir: x[2], ne: x[3] };
    }).concat({ ad: 'Mezuniyet yılı', tasir: 'Yaş', ne: 'Yıl kapatılır', not: 'Yaş silinse de yıldan hesaplanır' }, { ad: 'İşe ara verme', tasir: 'Cinsiyet, sağlık', ne: 'Sorulmaz, puan düşürmez', not: 'Yalnız çalışılan aylar toplanır' }, { ad: 'İşyeri adı', tasir: 'Cinsiyet', ne: 'Kapatılmıyor', not: 'Bilinen sınır: "Kadın Kooperatifi" gibi bir ad ele verir' });
  }
  // Azaltmanın üç yeri ve bedeli (H9 s.14)
  const AZALT = [['Veride', 'Sözlüğe eksik ifadeyi eklemek; ilanı düzeltmek', 'Yaptığımız', 'En kalıcısı. Bedeli: her yeni ifade için insan emeği'], ['Kuralda', 'Adilliği şart koşan bir model eğitmek', 'Yapmadığımız', 'Model eğitmiyoruz. Bedeli genel doğruluk olurdu'], ['Kararda', 'Belirsizi insana göndermek; gerekçe ve itiraz', 'Yaptığımız', 'En hızlısı. Bedeli: işverenin vakti'], ['Kararda', 'Gruba göre ayrı sınır koymak', 'Yapmadığımız', 'Hukuken tartışmalı; adayın hangi gruptan olduğunu sıralamaya sokmak gerekir']];
  // Dört etik ilke ve çatışmaları (H9 s.16)
  const ILKE = [['Adalet', 'Sistem bir grubu sürekli geride bırakmaz.', 'risk-panel'], ['Şeffaflık', 'Aday neyle karşılaştığını ve nedenini bilir.', 'aday-ilan'], ['Hesap verebilirlik', 'Her kararın arkasında adı belli bir insan var.', 'ekip-raci'], ['Mahremiyet', 'Yalnız işe yarayan bilgi kullanılır.', 'sahip-gizlilik']];
  const CATISMA = [
    ['Adalet ve mahremiyet', 'Yanlılığı ölçmek için cinsiyeti bilmek gerekir.', 'Beyan isteğe bağlı, ayrı dosyada, sıralamaya kapalı. AB Yasası md. 10/5 de sıkı güvenceyle buna izin verir.', 'Risk ve Uyum'],
    ['Şeffaflık ve güvenlik', 'Aranan ifadeleri açıklarsak biri yalnız doğru sözcükleri yazıp öne çıkabilir.', 'Açıkladık. Kararı insan verdiği için risk kabul edildi ve sınırlara yazıldı.', 'Model Sahibi'],
    ['İnsan gözetimi ve hız', 'Daha çok kişiye bakmak işverenin vaktini alır.', 'Üç kişiyle başladık; sayıyı Model Sahibi "Eşikler"de değiştirebilir.', 'Model Sahibi'],
    ['İki adalet ölçüsü', 'Eşit sonuç ile eşit fırsat aynı anda sağlanamayabilir.', 'Bu veride uygun aday oranı iki grupta neredeyse aynı, bu yüzden çatışmıyor. Gerçek veride yeniden bakılmalı.', 'Risk ve Uyum']
  ];
  IZA.risk = { riskler: riskler, KAPI: KAPI, izler: izler, AZALT: AZALT, ILKE: ILKE, CATISMA: CATISMA };
})(globalThis.IZA = globalThis.IZA || {});
