/* esik.js: değiştirilebilen sınırların listesi. Her sınırın varsayılanı, izin verilen aralığı ve tek hesap vereni burada durur.
   Değeri js/durum.js saklar; göstergeler, kalite planı ve ilan kapatma ekranı oradan okur (karar U10). */
(function (IZA) {
  'use strict';
  const SOZ = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on'];
  const l = [
    { id: 'orneklem', ad: 'Kapatmadan önce bakılacak kişi', deger: 3, alt: 1, ust: 40, adim: 1, bicim: function (v) { return v + ' kişi'; }, a: 'model', kaynak: 'K3, varsayım V2', yer: 'isveren-kapat',
      ne: 'İşveren ilanı kapatmadan önce geride kalanlardan kaç kişiye baksın?', az: 'Az kişi: hızlı, ama geride kalan uygun kişi görülmeden kalır.', cok: 'Çok kişi: işverenin yükü artar.' },
    { id: 'etki', ad: 'Etki oranının alt sınırı', deger: 0.8, alt: 0.8, ust: 1, adim: 0.01, bicim: function (v) { return v.toFixed(2).replace('.', ','); }, a: 'risk', kaynak: 'H9 s.11', yer: 'risk-panel',
      ne: 'Kadınların öne çıkma oranı erkeklerinkinin en az kaç katı olmalı?', az: '0,80\'in altına inilemez: dört beşte bir kuralı.', cok: 'Yükseldikçe daha küçük farklar da inceleme başlatır ve yeni sürüm yayımlamak zorlaşır.' },
    { id: 'firsat', ad: 'Uygun adayı bulma farkı', deger: 10, alt: 2, ust: 20, adim: 1, bicim: function (v) { return v + ' puan'; }, a: 'risk', kaynak: 'H9 s.13, varsayım V7', yer: 'ekip-bugun',
      ne: 'Uygun kadınlarla uygun erkekler arasında en çok kaç puan fark kabul edilir?', az: 'Az: küçük fark da incelenir.', cok: 'Çok: bir grubun daha sık kaçırılması gözden kaçar.' },
    { id: 'okunabilen', ad: 'Okunabilen dosyalar', deger: 95, alt: 80, ust: 100, adim: 1, bicim: function (v) { return '%' + v; }, a: 'sahip', kaynak: 'H3 s.14, varsayım V7', yer: 'gozetmen-panel',
      ne: 'Dosyaların en az yüzde kaçı okunabilmeli?', az: 'Düşük: 45 yaş üstünün okunamayan dosyaları olağan sayılır.', cok: 'Yüksek: başvuru sayfasının düzelmesi gerekir.' },
    { id: 'okul-yazimi', ad: 'Tek biçimde yazılan okul adları', deger: 95, alt: 50, ust: 100, adim: 1, bicim: function (v) { return '%' + v; }, a: 'sahip', kaynak: 'H3 s.14, varsayım V10', yer: 'gozetmen-panel',
      ne: 'Okul adlarının en az yüzde kaçı listedeki yazımla gelmeli?', az: 'Düşük: aynı okul raporda iki okul görünür.', cok: 'Yüksek: forma okul listesi koymak gerekir.' },
    { id: 'tarih', ad: 'Tarihi yazılmış işler', deger: 95, alt: 70, ust: 100, adim: 1, bicim: function (v) { return '%' + v; }, a: 'sahip', kaynak: 'H3 s.14, varsayım V10', yer: 'gozetmen-panel',
      ne: 'İş satırlarının en az yüzde kaçında tarih yazmalı?', az: 'Düşük: süresi sayılamayan iş çoğalır.', cok: 'Yüksek: adaydan daha çok bilgi istenir.' },
    { id: 'psi', ad: 'Kaymada inceleme sınırı', deger: 0.1, alt: 0.05, ust: 0.25, adim: 0.01, bicim: function (v) { return v.toFixed(2).replace('.', ','); }, a: 'model', kaynak: 'H11 s.7', yer: 'model-izleme',
      ne: 'Başvuru biçimi ne kadar değişince inceleme başlasın?', az: 'Düşük: olağan dalgalanma da alarm verir.', cok: '0,25\'in üstüne çıkılamaz: orada kuralların yeniden sınanması gerekir.' },
    { id: 'itiraz', ad: 'İtirazı yanıtlama süresi', deger: 10, alt: 3, ust: 20, adim: 1, bicim: function (v) { return v + ' iş günü'; }, a: 'model', kaynak: 'K10, varsayım V3', yer: 'ekip-itiraz',
      ne: 'Aday en geç kaç iş gününde yanıt alsın?', az: 'Kısa: acele yanıt riski.', cok: 'Uzun: ilan kapanmış olabilir.' }
  ];
  function bul(id) { return l.find(function (x) { return x.id === id; }); }
  IZA.esik = { liste: l, bul: bul, yaziyla: function (n) { return SOZ[n] || String(n); } };
})(globalThis.IZA = globalThis.IZA || {});
