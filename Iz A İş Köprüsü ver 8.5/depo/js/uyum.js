/* uyum.js: AB Yapay Zeka Yasası, KVKK ve öteki çerçeveler (Yönerge 4, Bölüm 1 ve 6; H1 s.13, H6 s.11–12, H8 s.15, H12).
   Durumlar uygulamanın kendisinden okunur. Metinler ders slaytlarından alındı; hukuki görüş değildir. */
(function (IZA) {
  'use strict';
  const vir = function (n) { return IZA.gosterge.vir(n); };

  /* Risk sınıfını teknoloji değil, kullanım belirler (H12 s.4, H13 s.8) */
  const SINIF = { yasak: ['Kabul edilemez', 'md. 5', 'Yapılamaz.'], yuksek: ['Yüksek', 'md. 6–15', 'Sıkı yükümlülükler.'], sinirli: ['Sınırlı', 'md. 50', 'Kişi, karşısında yapay zeka olduğunu bilmeli.'], minimal: ['Minimal', 'gönüllü ilkeler', 'Yasa ek yükümlülük getirmez; KVKK yine geçerli.'] };
  const KULLANIM = [
    { id: 'siralama', ad: 'Başvuruları okuma sırası önermek', bizde: 'Yaptığımız', sinif: 'yuksek', neden: 'İşe alımda kişileri değerlendiren sistemler Ek III\'te sayılır. "Kararı insan veriyor" demek sınıfı değiştirmez, çünkü öneri kimin görüleceğini etkiler.', yap: 'Aşağıdaki yükümlülüklerin hepsi geçerli.' },
    { id: 'ret', ad: 'Sınırın altındakini otomatik elemek', bizde: 'Elediğimiz (K1)', sinif: 'yuksek', neden: 'Yine işe alım, yine yüksek risk. Üstüne insan gözetimi (md. 14) ortadan kalkar ve KVKK md. 11 itirazı doğar.', yap: 'Yasak değil, ama insan gözetimi olmadan uyumlu olamaz. Yapmıyoruz.' },
    { id: 'ozet', ad: 'Dil modeliyle beş cümlelik özet', bizde: 'Yaptığımız', sinif: 'yuksek', neden: 'Aynı kararın önüne konduğu için sistemin parçası sayılır. Dil modelinin kendisi ayrıca genel amaçlı yapay zeka kurallarına girer; onu sunan şirket yükümlüdür.', yap: 'Özet işaretlenir, kaynağı gösterilir, grubu etkilemez.' },
    { id: 'yuz', ad: 'Video mülakatta yüz ifadesinden "motivasyon" puanı', bizde: 'Yapmayız', sinif: 'yasak', neden: 'İş yerinde duygu tanıma kabul edilemez uygulamalar arasındadır.', yap: 'Pakete eklenmesi istenirse sistemin tamamı durur.' },
    { id: 'bot', ad: 'Adayın sorularını yanıtlayan sohbet botu', bizde: 'Yok', sinif: 'sinirli', neden: 'Değerlendirme yapmıyorsa yalnız şeffaflık yükümlülüğü doğar.', yap: '"Ben bir yapay zekayım" diye başlar, bir insana bağlanma yolu sunar.' },
    { id: 'yazim', ad: 'İlanda yazım hatası bulmak', bizde: 'Yok', sinif: 'minimal', neden: 'Kişi hakkında bir sonuç doğurmaz.', yap: 'Ek yükümlülük yok.' },
    { id: 'terfi', ad: 'Aynı sistemi terfi için kullanmak', bizde: 'Yasak kullanım', sinif: 'yuksek', neden: 'Terfi de Ek III kapsamında; üstelik sistem bunun için sınanmadı.', yap: 'AI kartında "kullanılamaz" yazar. Yeni amaç, yeni değerlendirme ister.' }
  ];

  /* Yükümlülükler: [madde, ad, ne ister, durum, bizde ne var, ekran, hafta] */
  function maddeler(D) {
    const a = IZA.model.adilMi(D), as = IZA.kalite.hepsi(D).filter(function (x) { return !x.gecti; }).length, k = (D.s.kayitlar || []).length;
    return [
      ['md. 9', 'Risk yönetimi', 'Riskleri yaşam döngüsü boyunca tanımla, ölç, azalt', 'var', 'Beş risk; her birinin önlemi, sahibi ve güncel ölçümü var', 'risk-kayit', 'H8'],
      ['md. 10', 'Veri ve veri yönetişimi', 'Uygun, temsil edici, belgelenmiş veri; yanlılık incelemesi', 'kismen', (as ? as + ' kalite ölçüsü eşiğini aşıyor; ' : '') + 'etki oranı ' + vir(a.oran) + '. Yalnız sentetik veri', 'gozetmen-hazirlik', 'H2–H7'],
      ['md. 11', 'Teknik dokümantasyon', 'Amaç, veri, başarım ve sınırlar yazılı', 'var', 'AI kartı, veri seti kartı, veri ve model sözleşmesi', 'ekip-kart', 'H8'],
      ['md. 12', 'Kayıt tutma', 'Karar ve olaylar otomatik kaydedilir', 'var', 'Olay kaydı ' + D.olaylar().length + ' satır, karar kaydı ' + k + '. Silinmez', 'denetci-panel', 'H10–H11'],
      ['md. 13', 'Kullanan kuruma şeffaflık', 'İşveren çıktıyı yorumlayabilmeli', 'var', 'Her ölçütün özgeçmişteki cümlesi ve belirsizliği görünüyor', 'isveren-liste', 'H10'],
      ['md. 14', 'İnsan gözetimi', 'İnsan anlar, müdahale eder, durdurur', 'kismen', 'Üçü de çalışıyor. Durduranın vekili belli değil', 'ekip-durdur', 'H5'],
      ['md. 15', 'Doğruluk, sağlamlık, güvenlik', 'Beyan edilen başarım korunur, saldırıya dayanır', 'kismen', 'Gizli talimat uygulanmıyor. Yetki tarayıcıda, gerçek güvenlik değil', 'teknik-guvenlik', 'H6, H11'],
      ['md. 26', 'Kullanan kurumun yükümlülüğü', 'İşveren talimata uyar, kayıtları en az 6 ay saklar', 'kismen', 'Kayıt 2 yıl (varsayım V4). İşverene verilecek kullanım kılavuzu yazılmadı', 'ekip-kayit', 'H11'],
      ['md. 27', 'Temel haklar etki değerlendirmesi', 'Bazı kullanan kurumlar için gerekir', 'yok', 'Yapılmadı. Karaçam Mobilya\'nın kapsama girip girmediğine hukuk bakmalı', 'risk-uyum/denetim', 'H12'],
      ['md. 50', 'Kişiye şeffaflık', 'Kişi yapay zekayla karşı karşıya olduğunu bilir', 'var', 'Aday başvurmadan önce okuyor; her ekranda "Sistem" sözü ayrı görünüyor', 'aday-ilan', 'H12'],
      ['md. 72', 'Piyasa sonrası izleme', 'Canlıdaki başarımı izleyen bir plan', 'kismen', 'Yedi satırlık plan yazılı; gerçek ortamda çalışmadı', 'model-izleme', 'H11'],
      ['md. 73', 'Ciddi olay bildirimi', 'Ciddi olay yetkili kuruma bildirilir', 'kismen', 'Olay beş adımda kaydediliyor; hangi kuruma bildirileceği yazılmadı', 'ekip-durdur', 'H11'],
      ['Ek', 'Uygunluk değerlendirmesi, CE işareti, AB veri tabanı kaydı', 'Piyasaya sunmadan önce tamamlanır', 'yok', 'Prototip olduğu için yapılmadı', 'model-kapilar/kurul', 'H12']
    ];
  }
  // Takvim: H1 s.13 ve H12 s.3; yüksek risk tarihleri 2026/1744 sayılı değişiklik tüzüğüyle kesinleşti
  const TAKVIM = [['2024-08-01', 'Ağu 2024', 'Yasa yürürlüğe girdi', 'Tüzük 2024/1689'], ['2025-02-02', 'Şub 2025', 'Yasak uygulamalar ve yapay zeka okuryazarlığı', 'Yüz ifadesinden duygu okuma bu yüzden kapalı'], ['2025-08-02', 'Ağu 2025', 'Genel amaçlı modellerin yükümlülükleri', 'Özeti yazan dil modelini sunan şirketi ilgilendirir'], ['2026-08-02', 'Ağu 2026', 'Şeffaflık (md. 50)', 'Adaya ve işverene bildirim bugün zorunlu'], ['2027-12-02', 'Ara 2027', 'Ek III: tek başına yüksek riskli sistemler', 'Bizim asıl tarihimiz bu'], ['2028-08-02', 'Ağu 2028', 'Ek I: ürüne gömülü yüksek riskli sistemler', 'Bizi ilgilendirmiyor']];
  const CEZA = [['Yasak uygulama', '35 milyon € ya da cironun %7\'si'], ['Öteki yükümlülükler', '15 milyon € ya da cironun %3\'ü']];

  /* Denetim günü (H12 s.8): bankanın veremediği altı yanıt, bu üründe */
  function denetim(D) {
    const a = IZA.model.adilMi(D), k = (D.s.kayitlar || []), o = k.filter(function (x) { return x.insanKarari === 'Olumsuz'; }).slice(-1)[0];
    return [
      { soru: 'Risk sınıfı belirlendi mi?', yanit: 'Evet: yüksek. Gerekçesi bu sayfanın ilk bölümünde.', hal: 'var', madde: 'md. 6, Ek III', yol: 'risk-uyum/sinif' },
      { soru: 'Veri belgelendi, yanlılık incelendi mi?', yanit: 'Veri seti kartı var. Etki oranı ' + vir(a.oran) + (a.tamam ? ', sınırın içinde; ama ölçüm sentetik veriyle.' : ', sınırın altında; düzeltme sürüyor.'), hal: 'kismen', madde: 'md. 10', yol: 'risk-panel' },
      { soru: 'AI kartı ve teknik belgeler nerede?', yanit: 'Sekiz bölümlü kart, veri ve model sözleşmesi hazır. Onayı grup verecek.', hal: 'var', madde: 'md. 11', yol: 'ekip-kart' },
      { soru: 'Şu aday neden olumsuz sonuçlandı?', yanit: o ? A4(o.basvuru) + ': "' + o.gerekce + '" Kararı işveren verdi, o günkü sürümle yeniden kurulabiliyor.' : 'Henüz olumsuz karar yok. Verilince nedeni, sürümü ve kararı veren kişi kayda düşer.', hal: 'var', madde: 'md. 13, KVKK md. 11', yol: o ? 'ekip-kayit/' + o.basvuru : 'ekip-kayit' },
      { soru: 'Kararlar kayıt altında mı?', yanit: k.length + ' karar kaydı, ' + D.olaylar().length + ' olay satırı. Kayıt bu tarayıcıda durur; gerçek üründe değiştirilemez bir depoda olmalı.', hal: 'kismen', madde: 'md. 12, 26', yol: 'denetci-panel' },
      { soru: 'Olumsuz karardan önce bir insan bakıyor mu?', yanit: 'Evet. Açılmamış başvuruya karar verilemiyor; otomatik ret yok.', hal: 'var', madde: 'md. 14', yol: 'isveren-liste' }
    ];
  }
  const A4 = function (no) { return 'Aday ' + no.slice(2); };

  // Üç hukuki çerçeve (H6 s.12, H12 s.7) ve gönüllü çerçeveler (H8 s.15)
  const UC = [
    ['Neyi korur?', 'Kişisel veriyi', 'Kişisel veriyi (AB)', 'Yapay zekanın etkisinden kişiyi'],
    ['Kime yükler?', 'Veri sorumlusuna', 'Veri sorumlusuna ve işleyene', 'Sağlayıcıya ve kullanan kuruma'],
    ['Kişinin hakkı', 'Bilgi, düzeltme, silme, otomatik analize itiraz (md. 11)', 'Silinme (md. 17), taşıma (md. 20), otomatik karara güvence (md. 22)', 'Yapay zekayla karşılaştığını bilme (md. 50)'],
    ['Olay bildirimi', 'Kurula 72 saat içinde', 'Otoriteye 72 saat içinde (md. 33)', 'Ciddi olay bildirimi (md. 73)'],
    ['Bu üründe', 'Geçerli: adaylar Türkiye\'de', 'AB\'de yaşayan aday varsa geçerli', 'AB pazarında ya da çıktısı AB\'de kullanılırsa geçerli (md. 2)']
  ];
  const GONULLU = [
    ['ISO/IEC 42001', 'Kurum yapay zekayı düzenli yönetiyor mu?', 'kismen', 'Politika, rol, risk ve iyileştirme döngüsü yazılı. Belge almak için kurum denetimi gerekir.'],
    ['NIST AI RMF', 'Bu sistemin riskini nasıl bulur, ölçeriz?', 'kismen', 'Yönet: RACI. Haritala: risk sınıfı ve envanter. Ölç: adillik ve kalite. Yönet (müdahale): durdurma ve itiraz.'],
    ['6701 sayılı Kanun (Türkiye)', 'İstihdamda ayrımcılık var mı?', 'var', 'İlandaki ayrımcı ifade ve korumalı gerekçe reddediliyor. "Algoritma yaptı" mazeret değil.'],
    ['KVKK ajan rehberi (Mart 2026)', 'Ajan kendi başına işlem yapıyor mu?', 'var', 'Yapmıyor. Sistem hiçbir işlemi başlatmaz; yalnız öneri gösterir.']
  ];

  /* KVKK: beş ilke (H6 s.11) */
  function ilkeler(D) {
    return [
      ['Hukuka ve dürüstlüğe uygunluk', 'var', 'Aday başvurmadan önce yapay zekanın okuyacağını öğrenir. Gizlice eğitim yok.', 'aday-ilan'],
      ['Doğru ve güncel olma', 'var', 'Aday nasıl okunduğunu görür, eksiği ekler, yanlışa itiraz eder.', 'aday-okuma'],
      ['Belirli, açık ve meşru amaç', D.izinVar('siralama') ? 'var' : 'yok', D.izinVar('siralama') ? 'Tek amaç: bu ilandaki başvuruları sıralamak. İzin yazılı ve süreli.' : 'Sıralama izni kaldırıldı.', 'sahip-panel'],
      ['Amaçla sınırlı ve ölçülü olma', 'var', 'Dokuz bilgi türünden yalnız biri sıralamaya girer: iş geçmişi, kurs ve beceri.', 'sahip-panel'],
      ['Gerektiği kadar saklama', 'kismen', 'Süreler yazılı ama varsayım (V4, V13); hukuk birimi kesinleştirmeli.', 'sahip-gizlilik/dongu']
    ];
  }
  // İşleme faaliyetleri: amaç, veri, dayanak (taslak), süre
  const DAYANAK = [
    ['Başvuruyu almak ve işverene iletmek', 'Kimlik, iletişim, özgeçmiş', 'Sözleşmenin kurulması için gerekli olma (md. 5)', 'İlan kapandıktan 6 ay sonraya kadar (V13)'],
    ['Okuma sırası önermek', 'İş geçmişi, kurs, beceri', 'Meşru menfaat, denge testiyle (md. 5). Aday bir insanın bakmasını isteyebilir.', 'Özgeçmişle birlikte silinir'],
    ['Beş cümlelik özet', 'Kimliği gizlenmiş metin', 'Meşru menfaat (md. 5); yurt dışındaki sağlayıcı için ayrıca aktarım kuralları', 'Saklanmaz'],
    ['Adillik ölçümü', 'Cinsiyet ve yaş beyanı', 'Açık rıza: soru isteğe bağlı, sonucu etkilemez, geri alınabilir (md. 5)', 'Ölçümden sonra yalnız toplam kalır (V13)'],
    ['Karar kaydı', 'Aday numarası, karar, gerekçe', 'Hakkın tesisi ve savunulması (md. 5)', '2 yıl (V4)'],
    ['Özgeçmişteki sağlık bilgisi', 'Adayın kendi yazdığı cümle', 'Dayanağımız yok (md. 6). Bu yüzden kullanılmaz, cümlesiyle kapatılır.', 'Özgeçmişle birlikte silinir']
  ];
  const HAKLAR = [['Bilgi istemek', 'Verilerim sayfası: hangi bilgi kime gidiyor, kim baktı', 'aday-veri', 'var'], ['Düzeltmek', 'Özgeçmişim nasıl okundu? sayfasında bilgi eklenir', 'aday-okuma', 'var'], ['Otomatik sonuca itiraz', 'İtiraz sayfası; yanıtı insan verir', 'aday-itiraz', 'var'], ['Bir insanın bakmasını istemek', 'İtiraz sayfasındaki üçüncü seçenek', 'aday-itiraz', 'var'], ['Silinmesini istemek', 'Hak yazılı; uygulamada silme düğmesi yok', 'aday-veri', 'yok']];
  // Veri yaşam döngüsü: altı aşama (H1 s.12)
  const DONGU = [['Üretim', 'Aday özgeçmişini yazar', 'Veri Aday\'da doğar'], ['Toplama', 'Başvuru formu ve dosya', 'Aydınlatma metni gösterilir; sağlık bilgisi istenmez'], ['Saklama', 'Ham dosya ayrı, okuma sonucu ayrı', 'Sınıfı kişisel; içinde özel nitelikli çıkabilir'], ['Kullanım', 'Sıralama, özet, ölçüm', 'Hiçbir model eğitilmez; eğitilseydi silme isteği modeli geri alamazdı'], ['Arşivleme', 'Karar kaydı', '2 yıl; yalnız Denetçi ve Model Sahibi açar'], ['Silme', 'Özgeçmiş 6 ay sonra', 'Silindiğine dair kayıt kalır, içeriği kalmaz']];
  const YANILGI = [['"Açık rıza aldık, her şey serbest."', 'Rıza belirli bir konu içindir ve geri alınabilir. Başvurmanın şartı yapılırsa rıza sayılmaz.'], ['"Adı sildik, artık anonim."', 'Aday numarası bizde kişiye geri bağlanır. Okul, yıl ve ilçe de birlikte kişiyi ele verebilir.'], ['"Şifreli tutuyoruz, uyumluyuz."', 'Şifre kapıyı kilitler; içeride neyin, neden yapıldığını söylemez.']];
  IZA.uyum = { SINIF: SINIF, KULLANIM: KULLANIM, maddeler: maddeler, TAKVIM: TAKVIM, CEZA: CEZA, denetim: denetim, UC: UC, GONULLU: GONULLU, ilkeler: ilkeler, DAYANAK: DAYANAK, HAKLAR: HAKLAR, DONGU: DONGU, YANILGI: YANILGI };
})(globalThis.IZA = globalThis.IZA || {});
