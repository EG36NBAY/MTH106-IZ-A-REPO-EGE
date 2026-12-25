/* raci.js: hangi işi kim yapar, kim hesap verir, kime danışılır, kime haber verilir (Yönerge 4, Bölüm 5; H5).
   "yetki" alanı, o işi uygulamada gerçekten yapabilen roldür; testler matristeki A ile aynı olduğunu denetler. */
(function (IZA) {
  'use strict';
  const ROL = { sahip: 'Veri Sahibi', gozetmen: 'Veri Gözetmeni', model: 'Model Sahibi', risk: 'Risk ve Uyum', teknik: 'Teknik Ekip', isveren: 'İşveren', denetci: 'Denetçi', hukuk: 'Hukuk' };
  const HARF = { A: 'hesap veren', R: 'yapan', C: 'danışılan', I: 'bilgilendirilen', 'A/R': 'hem yapan hem hesap veren' };
  // [kimlik, aşama, faaliyet, matris, A neden o?, ekran]
  const FAALIYET = [
    ['ilan', 'Veri', 'İlandaki ayrımcı ifadeyi düzeltmek', { isveren: 'A/R', risk: 'C', hukuk: 'C', model: 'I' }, 'İlanın verisi onu yazanındır; ölçütü değiştirebilecek tek kişi o.', 'isveren-ilan'],
    ['izin', 'Veri', 'Verinin yapay zekada kullanılmasına izin vermek', { sahip: 'A', model: 'R', risk: 'C', hukuk: 'C', teknik: 'I', denetci: 'I' }, 'Verinin modelde kullanılması teknik değil, iş kararıdır. İzin dosyasını Model Sahibi hazırlar.', 'sahip-panel'],
    ['erisim', 'Veri', 'Kapalı bir kayda erişim vermek', { sahip: 'A', teknik: 'R', risk: 'C', denetci: 'I' }, 'Aday verisini kimin göreceğine onun sahibi karar verir; kilidi Teknik Ekip işletir.', 'sahip-panel'],
    ['tanim', 'Veri', 'Bir terimi ya da metadatayı tanımlamak', { sahip: 'A', gozetmen: 'R', model: 'C', teknik: 'I' }, 'Gözetmen yazar, ama tanımın sonucundan verinin sahibi hesap verir.', 'gozetmen-katalog'],
    ['kalite', 'Veri', 'Veri kalitesi eşiğini belirlemek', { sahip: 'A', gozetmen: 'R', teknik: 'C', model: 'C' }, 'Kaç eksik kaydın kabul edileceği bir iş kararıdır; mühendis yalnız ölçer.', 'ekip-esik'],
    ['hat', 'Veri', 'Veri hattını işletmek', { sahip: 'A', teknik: 'R', gozetmen: 'C', model: 'I' }, 'Teknik Ekip çalıştırır, ama hattın taşıdığı veriden sahibi hesap verir.', 'teknik-panel'],
    ['adillik', 'Model', 'Adillik ölçüsünü ve sınırını seçmek', { risk: 'A', model: 'R', sahip: 'C', hukuk: 'C', denetci: 'I' }, 'Sistemi yapan, kendi sınavının geçme notunu koymamalı.', 'ekip-esik'],
    ['hassas', 'Model', 'Cinsiyet ve yaşı yalnız ölçüm için tutmak', { sahip: 'A', teknik: 'R', hukuk: 'C', risk: 'C', denetci: 'I' }, 'Ölçmek için gereken bilgi, okumaya karışmadan ayrı durmalı; amacından verinin sahibi hesap verir.', 'sahip-panel'],
    ['surum', 'Model', 'Yeni sözlük sürümünü yayımlamak', { model: 'A', gozetmen: 'R', risk: 'C', teknik: 'I', denetci: 'I' }, 'Yeniden eğitimin buradaki karşılığı. Hazırlayan ile yayımlayan ayrıdır.', 'ekip-itiraz'],
    ['canli', 'Model', 'Canlıya alma kararını vermek', { model: 'A', teknik: 'R', risk: 'C', sahip: 'C', hukuk: 'C', isveren: 'I' }, 'Çıktıyı sahiplenen bir isim olmadan sistem açılmaz.', 'model-kapilar'],
    ['karar', 'Kullanım', 'Bir aday hakkında karar vermek', { isveren: 'A/R', model: 'I' }, 'Kararı insan verir. Kuralın hesabı Model Sahibi\'nde, tek tek kararların hesabı işverendedir.', 'isveren-liste'],
    ['itiraz', 'Kullanım', 'İtirazı yanıtlamak', { model: 'A/R', gozetmen: 'C', hukuk: 'C', isveren: 'I', denetci: 'I' }, 'Aday sisteme değil bir insana itiraz eder; karşılayan Model Sahibi\'dir.', 'ekip-itiraz'],
    ['durdur', 'Kullanım', 'Sistemi durdurmak', { model: 'A', teknik: 'R', risk: 'C', isveren: 'I', sahip: 'I', denetci: 'I' }, 'Durdurmak ucuzdur, tek kişi yeter. Kurul beklenmez.', 'ekip-durdur'],
    ['acma', 'Kullanım', 'Durdurulan sistemi yeniden açmak', { risk: 'A', model: 'R', teknik: 'I', isveren: 'I', denetci: 'I' }, 'Açmak risklidir: isteyen ile onaylayan ayrı kişi olur.', 'ekip-durdur'],
    ['ihlal', 'Kullanım', 'Kişisel veri ihlalini bildirmek', { sahip: 'A', teknik: 'R', risk: 'R', hukuk: 'C', model: 'I' }, 'Kurum adına bildirimi verinin sahibi yapar; yolu Teknik Ekip kapatır, nedenini Risk ve Uyum yazar.', 'sahip-gizlilik']
  ].map(function (x) { return { id: x[0], asama: x[1], ad: x[2], r: x[3], neden: x[4], yol: x[5] }; });
  const YETKI = { izin: 'sahip', erisim: 'sahip', tanim: 'sahip', kalite: 'sahip', adillik: 'risk', surum: 'model', canli: 'model', itiraz: 'model', durdur: 'model', acma: 'risk', ihlal: 'sahip', ilan: 'isveren', karar: 'isveren' };

  function kopya() { return FAALIYET.map(function (f) { return Object.assign({}, f, { r: Object.assign({}, f.r) }); }); }
  function kimler(f, h) { return Object.keys(f.r).filter(function (k) { return f.r[k] && f.r[k].split('/').includes(h); }); }

  /* Beş kontrol kuralı (H5 s.12). Her biri sorunlu satırları ya da kişileri döndürür. */
  function kurallar(l) {
    const n = l.length, as = {}; l.forEach(function (f) { kimler(f, 'A').forEach(function (k) { as[k] = (as[k] || 0) + 1; }); });
    const ad = function (x) { return x.map(function (f) { return f.ad; }); };
    return [
      { soru: 'Her satırda tam olarak bir A var mı?', sorun: ad(l.filter(function (f) { return kimler(f, 'A').length !== 1; })), neden: 'İki kişi hesap veriyorsa aslında kimse vermiyordur.' },
      { soru: 'Her satırda en az bir R var mı?', sorun: ad(l.filter(function (f) { return !kimler(f, 'R').length; })), neden: 'Yapanı olmayan iş yapılmaz.' },
      { soru: 'C\'ler gerçekten gerekli mi?', sorun: ad(l.filter(function (f) { return kimler(f, 'C').length > 3; })), neden: 'Üçten çok danışılan, kararı toplantıya çevirir (üç sayısı varsayım).' },
      { soru: 'Bir kişi her satırda A mı?', sorun: Object.keys(as).filter(function (k) { return as[k] > n / 2; }).map(function (k) { return ROL[k] + ' (' + as[k] + ' iş)'; }), neden: 'Yarıdan çok işin hesabı tek kişideyse iş onda birikir.' },
      { soru: 'A, bu kararı gerçekten verebilecek kişi mi?', sorun: ad(l.filter(function (f) { const a = kimler(f, 'A')[0]; return YETKI[f.id] && a && a !== YETKI[f.id]; })), neden: 'Yetkisi olmayan sorumluluk tüketir. Uygulamadaki yetkiyle karşılaştırılır.' }
    ];
  }
  // Sütunları okuyunca bir kişinin iş yükü görünür (H5 s.11)
  function yuk(l) { return Object.keys(ROL).map(function (k) { const s = { rol: k, ad: ROL[k] }; ['A', 'R', 'C', 'I'].forEach(function (h) { s[h] = l.filter(function (f) { return kimler(f, h).includes(k); }).length; }); return s; }); }

  // Slayttaki rol → üründeki kişi (H1 s.14, H5 s.6 ve s.8)
  const ROLLER = [
    ['Veri Sahibi', 'Gülay Hanım, aday ilişkileri müdürü', 'Verinin neden kullanıldığını belirler, erişimi ve yapay zeka kullanımını onaylar.', 'Verinin maliki değil, vekilidir.'],
    ['İlan Verisi Sahibi', 'Tolga Bey, işveren', 'İlandaki ölçütleri yazar ve düzeltir.', 'Aday verisi üzerinde karar hakkı yoktur.'],
    ['Veri Gözetmeni', 'Aylin Hanım', 'Sözlüğü, metadatayı ve günlük kaliteyi korur; sorunu sahibine taşır.', 'Karar vermez, önerir.'],
    ['Veri Emanetçisi', 'Barış Bey, Teknik Ekip', 'Saklar, yedekler, hattı ve kilitleri işletir.', '"Veri BT\'nin" yanlıştır: anlamına o karar vermez.'],
    ['Veri Kullanıcısı', 'Okuma kuralları, özet yazan dil modeli, işveren', 'Veriyi amacına uygun kullanır, sorunu bildirir.', 'Suyun kalitesinden sorumlu değildir.'],
    ['Model Sahibi', 'Selin Hanım', 'Sonuçtan hesap verir: canlıya alma, durdurma, itiraz.', '"Veri yanlıştı" deyip dosyayı kapatamaz.'],
    ['Veri Bilimci / ML Mühendisi', 'Bu üründe yok', 'Model eğitilmiyor. Kural yazma işini Veri Gözetmeni hazırlar.', 'Model eğitilirse bu rol atanmalıdır; yapan ile hesap veren ayrı kalır.'],
    ['Risk ve Uyum Sorumlusu', 'Kerem Bey', 'Risk sınıfı, adillik ölçüsü ve belgeler.', 'Sistemi durduramaz; açılışı o onaylar.'],
    ['İnsan Denetimi Sorumlusu', 'Tolga Bey, işveren', 'Öneriyi inceler, gerektiğinde tersine karar verir.', 'Bakmadan karar veremez.'],
    ['Veri Yönetişim Kurulu', 'Gülay Hanım, Selin Hanım, Kerem Bey ve hukuk (varsayım V11)', 'Kimsenin veremediği kararı verir.', 'Her kararı vermez; yoksa iş durur.']
  ];
  // Kurum içi rol ile hukuki rol aynı şey değildir (H5 s.9)
  const HUKUKI = [
    ['KVKK', 'Veri sorumlusu', 'İşKöprüsü. İşveren de kendi verdiği karar için ayrı bir veri sorumlusudur (varsayım V12).', 'Gülay Hanım'],
    ['KVKK', 'Veri işleyen', 'Özeti yazan dil modelini sunan bulut sağlayıcısı.', 'Gülay Hanım (sözleşme ve izin)'],
    ['AB Yapay Zeka Yasası', 'Sağlayıcı', 'İşKöprüsü: sistemi geliştirip sunan.', 'Selin Hanım'],
    ['AB Yapay Zeka Yasası', 'Uygulayıcı (kullanan kurum)', 'Karaçam Mobilya: sistemi kendi ilanında kullanan.', 'Tolga Bey']
  ];
  const YOL = [['Veri Gözetmeni', 'Sorunu saptar, iki tarafın isteğini yazıya döker.'], ['Veri sahipleri', 'Kendi aralarında uzlaşmaya çalışır.'], ['Veri Yönetişim Kurulu', 'Uzlaşma yoksa karar verir; karar kayda geçer.'], ['Üst yönetim', 'Yalnız strateji ya da bütçe gerekiyorsa.']];
  // Vakada sahadan gelen istekler: kim ister, kimle çatışır, kim karar verir?
  const CATISMA = [
    { kim: 'Veri bilimci', soz: 'Geçmiş tıklamalar harika bir etiket.', karsi: 'Risk ve Uyum: tıklama uygunluğu değil, eski tercihi ölçer.', a: 'Veri Sahibi', sonuc: 'Kullanılmaz. Kurula çıkmadan ikinci adımda kapandı.', karar: 'K4', adim: 2 },
    { kim: 'Bazı işverenler', soz: 'Kendi geçmiş işe alım verimizi de ekleyin.', karsi: 'Hukuk: adaylar bu amaç için aydınlatılmadı. Risk ve Uyum: eski eşitsizlik taşınır.', a: 'Veri Sahibi', sonuc: 'Eklenmez. İstek yinelenirse kurul yanıtlar.', karar: 'K4', adim: 3 },
    { kim: 'Pazarlama', soz: '"Yapay zeka ile tarafsız işe alım" diyelim.', karsi: 'Risk ve Uyum: kanıtlanamayan söz, denetimde aleyhe delil olur.', a: 'Risk ve Uyum', sonuc: 'Slogan kullanılmaz; ölçtüğümüz sayı yayımlanır.', karar: 'K11', adim: 3 },
    { kim: 'Ürün müdürü', soz: 'Rakipler yaptı, üç ayda canlıda olmalıyız.', karsi: 'Model Sahibi: kapalı kapı varken açılamaz.', a: 'Model Sahibi', sonuc: 'Tarih değil, kapılar belirler. Bütçe gerekirse üst yönetime çıkar.', karar: 'U12', adim: 4 },
    { kim: 'Büyük işverenler', soz: 'Bize yalnız ilk 50 kişiyi gösterin.', karsi: 'Hukuk: 51. adayı kimse görmezse bu otomatik rettir.', a: 'Model Sahibi', sonuc: 'Puan ve ilk 50 listesi yok; dört grup var.', karar: 'U1', adim: 2 }
  ];
  // Roller yaratılmaz, keşfedilir (H5 s.15)
  const KESIF = [['Envanter çıkar', 'var', 'Aday verisini bugün fiilen kim tanımlıyor, kim düzeltiyor? Rol tablosu bu soruyla yazıldı.'], ['Resmîleştir', 'kismen', 'Roller yazılı, yetki uygulamada. Gerçek kurumda görev tanımına girmesi gerekir.'], ['Kataloğa bağla', 'var', 'Her veri kaydında sahip ve gözetmen yazıyor.'], ['Sözleşmeye bağla', 'var', 'Veri sözleşmesinde rol ve izin var; izin yoksa hat çalışmıyor.']];
  IZA.raci = { ROL: ROL, HARF: HARF, FAALIYET: FAALIYET, YETKI: YETKI, kopya: kopya, kimler: kimler, kurallar: kurallar, yuk: yuk, ROLLER: ROLLER, HUKUKI: HUKUKI, YOL: YOL, CATISMA: CATISMA, KESIF: KESIF };
})(globalThis.IZA = globalThis.IZA || {});
