/* yonetisim.js: kararların, ekranların ve yönetişim öğelerinin tek kaynağı.
   Ekranlar da docs/ içindeki tablolar da buradan üretilir. */
(function (IZA) {
  'use strict';

  // Yönerge Bölüm 5'teki sekiz öğe
  const ogeler = {
    1: 'Yapay zeka bildirimi',
    2: '"Neden bu sonuç?" paneli',
    3: 'İnsan onayı ve geçersiz kılma',
    4: 'İtiraz ya da düzeltme akışı',
    5: 'Aydınlatma ve amaç bilgisi',
    6: 'Belirsizlik gösterimi',
    7: 'Yönetici izleme paneli',
    8: 'Veri kaynağı ve tazelik'
  };

  // Yönerge Bölüm 4'teki sekiz Dosya bölümü. Numaralar yönergeden gelir,
  // bu yüzden grubun Dosya'sı hangisi olursa olsun değişmez.
  const dosya = {
    1: 'Problem, kullanıcılar ve risk sınıfı', 2: 'Veri envanteri ve mimari kararı',
    3: 'Veri kalitesi planı', 4: 'Sözlük, sözleşme, soyağacı', 5: 'Sahiplik ve RACI',
    6: 'Gizlilik, güvenlik ve KVKK', 7: 'Eğitim verisi, etiketleme ve yanlılık',
    8: 'Model kartı, açıklanabilirlik ve izleme'
  };

  /* K1–K12: Vaka B Yönetişim Dosyası'ndaki kararlar.
     U1–U9: yalnız bu ürünün kararları. */
  const kararlar = [
    { no: 'K1', soru: 'Bir adayın sonucuna kim karar verir?', karar: 'Kararı insan verir. Sistem yalnız hangi başvuruya önce bakılacağını önerir.',
      elenen: 'Sınırın altındakini otomatik elemek', neden: 'O zaman aleyhe kararı hiçbir insan vermemiş olur.',
      a: 'Model Sahibi', kaynak: 'H8 s.19, H12 s.5 (md. 14)', bolum: [1] },
    { no: 'K2', soru: 'Sistem emin değilse ne olur?', karar: 'Emin olmadığını söyler. Okuyamadığı bilgiyi "yok" saymaz, insana gönderir.',
      elenen: 'Boş ya da okunamayan bilgiyi "karşılamıyor" saymak', neden: 'Dosya biçimi yüzünden insan elenir.',
      a: 'Model Sahibi', kaynak: 'H7 s.6, H9 s.14', bolum: [3, 8] },
    { no: 'K3', soru: 'Geride kalan başvurulara biri bakar mı?', karar: 'Geride kalanlardan rastgele üç kişiye bakılmadan ilan kapanmaz.',
      elenen: 'Geridekileri ayrı bir listeye koyup bırakmak', neden: 'Kimsenin açmadığı liste, fiilen otomatik rettir.',
      a: 'Model Sahibi', kaynak: 'H8 s.19; "üç kişi" sayısı varsayım', bolum: [1, 8] },
    { no: 'K4', soru: 'İşverenlerin eski "çağır / ele" tıklamaları kullanılır mı?', karar: 'Hayır. Sistem geçmiş tıklamalardan öğrenmez.',
      elenen: 'Altı yıllık tıklamayı etiket yapmak', neden: 'Tıklama işe uygunluğu değil, geçmişteki tercihi ölçer.',
      a: 'Aday Verisi Sahibi', kaynak: 'H7 s.9, H9 s.6', bolum: [2, 7] },
    { no: 'K5', soru: 'Hangi bilgilere hiç bakılmaz?', karar: 'Yaş, cinsiyet, askerlik, medeni durum, fotoğraf, mezuniyet yılı, okul adı ve sitedeki davranış.',
      elenen: 'Yalnız cinsiyet ve yaşı silmek', neden: 'Askerlik cinsiyeti, mezuniyet yılı yaşı ele verir.',
      a: 'Aday Verisi Sahibi', kaynak: 'H9 s.7', bolum: [2, 6, 7] },
    { no: 'K6', soru: 'İlanda ayrımcı ifade varsa?', karar: 'İfade düzelmeden sıralama açılmaz.',
      elenen: 'Uyarı gösterip devam etmek', neden: 'Ölçüt yanlışsa en dikkatli sistem de yanlış sıralar.',
      a: 'İlan Verisi Sahibi', kaynak: 'H3 s.17, H9 s.17', bolum: [3] },
    { no: 'K7', soru: 'Dil modeline ne gider?', karar: 'Yalnız kimliği gizlenmiş metin. Özet, sıralamayı etkilemez.',
      elenen: 'Özgeçmişi olduğu gibi göndermek', neden: 'Kişisel veri dışarı çıkar; özgeçmişe gizlenen talimat da işe karışır.',
      a: 'Aday Verisi Sahibi', kaynak: 'H6 s.9, H6 s.14, H10 s.7', bolum: [6] },
    { no: 'K8', soru: 'Kim neyi görür?', karar: 'Herkes yalnız işine gerekeni görür. Kimin baktığı da kaydolur.',
      elenen: 'Ekipteki herkese tam erişim', neden: 'Sızıntı da merak da aynı kapıdan girer.',
      a: 'Aday Verisi Sahibi', kaynak: 'H6 s.7, H6 s.8', bolum: [6] },
    { no: 'K9', soru: '"Neden?" sorusuna nasıl yanıt verilir?', karar: 'Aday, işveren ve denetçi nedeni kendi işine yarayacak dilde okur.',
      elenen: 'Herkese aynı teknik açıklama', neden: 'Aday ne yapacağını, denetçi neye dayandığını öğrenmek ister.',
      a: 'Model Sahibi', kaynak: 'H8 s.14, H10 s.9', bolum: [8] },
    { no: 'K10', soru: 'Aday itiraz ederse?', karar: 'İtiraza insan bakar. Hata sistemdeyse aynı durumdaki herkes için düzelir.',
      elenen: 'Yalnız itiraz edeni düzeltmek', neden: 'İtiraz etmeyenler aynı hatayla kalır.',
      a: 'Model Sahibi', kaynak: 'H5 s.8, H1 s.16, H12 s.7', bolum: [5, 8] },
    { no: 'K11', soru: 'Adil olduğunu nasıl biliyoruz?', karar: 'Ölçeriz ve sonucu yayımlarız. "Tarafsız" demeyiz.',
      elenen: '"Yapay zeka ile tarafsız işe alım" sloganı', neden: 'Kanıtlanamayan bir söz; cinsiyete bakmamak adil olmaya yetmez.',
      a: 'Risk ve Uyum', kaynak: 'H9 s.3, H9 s.11, H9 s.13', bolum: [7, 8] },
    { no: 'K12', soru: 'Sistemi kim durdurur?', karar: 'Bir kişi durdurur, iki kişi açar.',
      elenen: 'Yalnız kurul kararıyla durdurmak', neden: 'Hata hafta sonu fark edilirse kurul toplanana kadar sürer.',
      a: 'Model Sahibi', kaynak: 'H5 s.8, H8 s.9, H6 s.7', bolum: [5, 8] },

    { no: 'U1', soru: 'İşveren puan görür mü?', karar: 'Puan yoktur. Başvurular, neyin kanıtlandığına göre dört gruba ayrılır.',
      elenen: '0–100 arası "uygunluk skoru" ve ilk 50 listesi', neden: '50. ile 51. kişi arasındaki fark çoğu zaman gürültüdür; puan ise kesin görünür.',
      a: 'Model Sahibi', kaynak: 'K2\'nin ekrana yansıması; dört grup varsayım', bolum: [1, 8] },
    { no: 'U2', soru: 'Aynı gruptakiler hangi sırayla görünür?', karar: 'Her gün yeniden karıştırılan rastgele sırayla.',
      elenen: 'Başvuru saatine göre sıralamak', neden: 'İlanı erken görebilen kazanır; bunun işle ilgisi yoktur.',
      a: 'Model Sahibi', kaynak: 'varsayım (K2 ve K5\'ten türetildi)', bolum: [7] },
    { no: 'U3', soru: 'İşveren adayın adını ne zaman görür?', karar: 'Görüşmeye çağırdığında. O ana kadar aday bir numaradır.',
      elenen: 'Adı ve fotoğrafı baştan göstermek', neden: 'Ad, cinsiyeti ve kökeni ele verir; seçim için gerekmez.',
      a: 'Aday Verisi Sahibi', kaynak: 'H6 s.7, H9 s.7', bolum: [6, 7] },
    { no: 'U4', soru: 'Ne kadar ayrıntı gösterilir?', karar: 'Her ekranda üç katman: Bakış, Neden?, Derine in. Kritik bilgi hep ilk katmandadır.',
      elenen: 'Ayrı bir "teknik bilgi" sayfası', neden: 'Kimse oraya gitmez; şeffaflık kâğıt üstünde kalır.',
      a: 'Model Sahibi', kaynak: 'H8 s.14, H10 s.4', bolum: [8] },
    { no: 'U5', soru: 'Neyi sistemin, neyi insanın söylediği anlaşılıyor mu?', karar: 'İki ses farklı görünür. Her cümlede "Sistem" ya da "İnsan" yazar.',
      elenen: 'Sayfanın altına tek bir uyarı koymak', neden: 'Okuyan, hangi cümlenin kime ait olduğunu bilemez.',
      a: 'Model Sahibi', kaynak: 'H12 s.6 (md. 50), H9 s.16', bolum: [1, 8] },
    { no: 'U6', soru: 'Kural değişince ne olur?', karar: 'Yeni sürüm, adillik ölçümü görülmeden ve onaylanmadan yayına çıkmaz.',
      elenen: 'Düzeltmeyi hemen canlıya almak', neden: 'Bir grubu düzeltirken başka bir grubu bozabilir.',
      a: 'Model Sahibi', kaynak: 'H11 s.7', bolum: [5, 8] },
    { no: 'U7', soru: 'Teknik ekip neye karar verir?', karar: 'Hiçbir şeye. Hattı işletir, verilen kararı uygular; izin yoksa çalıştırmaz.',
      elenen: 'Eşiği ya da sözlüğü teknik ekibin değiştirmesi', neden: 'Tanım kararı teknik ekibe kalırsa iş birimi hesap vermez.',
      a: 'Aday Verisi Sahibi', kaynak: 'H5 s.6, H5 s.7, H5 s.16', bolum: [2, 5] },
    { no: 'U8', soru: 'Panellerdeki sayılar nereden geliyor?', karar: 'Uygulamanın kendi kaydından, ekran açılınca hesaplanır. Ölçülmeyenin yerinde "ölçülmedi" yazar.',
      elenen: 'Paneli örnek sayılarla doldurmak', neden: 'Kaynağı gösterilemeyen sayı, denetçiye kanıt olmaz.',
      a: 'Model Sahibi', kaynak: 'H3 s.5, H3 s.13, H8 s.13', bolum: [3, 8] },
    { no: 'U9', soru: 'Bir iş kişiden kişiye nasıl geçer?', karar: 'Durum değişince iş, sıradaki kişinin ekranına kendiliğinden düşer.',
      elenen: 'Kişilerin birbirine haber vermesini beklemek', neden: 'Sahibi belli olmayan iş ortada kalır.',
      a: 'Model Sahibi', kaynak: 'H5 s.3, H5 s.10', bolum: [5, 8] }
  ];

  const roller = {
    isveren: { ad: 'İşveren', kisi: 'Tolga Bey', tanim: 'Karaçam Mobilya, insan kaynakları uzmanı' },
    aday: { ad: 'Aday', kisi: 'Nermin Hanım', tanim: '"Sipariş ve Stok Sorumlusu" ilanına başvurdu' },
    teknik: { ad: 'Teknik ekip', kisi: 'Barış Bey', tanim: 'Veri hattını işleten, kararları uygulayan ekip' },
    ekip: { ad: 'Yönetişim ekibi', kisa: 'Ekip', kisi: 'İşKöprüsü', tanim: 'Sistemden hesap veren, onu izleyen ve denetleyen kişiler' }
  };

  /* Ekranlar. "bulgu": Dosya'daki hangi soruna yanıt verdiği.
     bakis / neden / derin: üç katmanda ne olduğu. */
  const ekranlar = [
    { id: 'isveren-panel', rol: 'isveren', ad: 'İşveren paneli', menu: 'Panel', soru: 'İlanım ne durumda, nerede kaldım?',
      bakis: 'Gelen, bakılan ve karar verilen başvurular; sıradaki iş', neden: 'Hangi gruba hiç bakılmadığı ve bunun neden önemli olduğu', derin: 'Sayıların kaynağı, sürüm, veri tarihi',
      oge: [1, 3, 8], karar: ['K1', 'K3', 'U8'], bolum: [1, 8], bulgu: 'İşveren yalnız üsttekilere bakarsa geride kalanlar kimse fark etmeden elenir.' },
    { id: 'isveren-ilan', rol: 'isveren', ad: 'İlan', soru: 'Bu ilanla sıralama açılabilir mi?',
      bakis: 'Sorunlu ifade var mı, varsa yerinde işaretli', neden: 'İfade kimi, neden dışarıda bırakıyor; yerine ne yazılabilir', derin: 'Kontrol listesi, dayanak, hesap veren',
      oge: [1, 3], karar: ['K6'], bolum: [3], bulgu: 'Bazı ilanlarda "genç ve dinamik", "askerliğini tamamlamış" yazıyor; ölçüt yanlışsa sıralama da yanlış olur.' },
    { id: 'isveren-liste', rol: 'isveren', ad: 'Başvurular', soru: 'Kime önce bakmalıyım, geride kim kaldı?',
      bakis: 'Dört grup ve her grupta kaç kişi olduğu; hepsine aynı kolaylıkla ulaşılır', neden: 'Gruplar neye göre ayrıldı; sistem nerede emin değil', derin: 'Kural, sürüm, veri tarihi, kullanılmayan bilgiler',
      oge: [1, 6, 8], karar: ['K1', 'K2', 'U1', 'U2', 'K5'], bolum: [1, 2, 3], bulgu: 'İlk 50 dışında kalanlar "daha düşük uygunluk" diye ayrılıyor; 51. aday fiilen görünmez oluyor.' },
    { id: 'isveren-aday', rol: 'isveren', ad: 'Başvuru sayfası', soru: 'Bu kişi hakkında ne biliyoruz, ne bilmiyoruz?',
      bakis: 'Hangi ölçüt kanıtlandı, hangisi belirsiz; karar düğmeleri', neden: 'Her ölçütün özgeçmişteki cümlesi; özet ve kaynağı', derin: 'Eşleşen ifade, sürümler, gizlenen bilgiler, karar no',
      oge: [1, 2, 3, 6, 8], karar: ['K1', 'K2', 'K7', 'K9', 'U3', 'U4', 'U5'], bolum: [6, 8], bulgu: 'İşveren sistemin nedenini görmezse öneriye körü körüne uyar ya da hiç güvenmez.' },
    { id: 'isveren-kapat', rol: 'isveren', ad: 'İlanı kapat', soru: 'Kapatmadan önce atladığım biri var mı?',
      bakis: 'Bakılmamış başvurulardan rastgele üç kişi', neden: 'Neden bu üç kişiye de bakılıyor', derin: 'Seçimin nasıl yapıldığı, kaç başvurunun hiç açılmadığı',
      oge: [3, 6], karar: ['K1', 'K3'], bolum: [1, 8], bulgu: 'Sınırın altında kalana hiçbir insan bakmazsa bu fiilen otomatik rettir.' },

    { id: 'aday-ilan', rol: 'aday', ad: 'Başvurmadan önce', soru: 'Başvurursam bana ne olacak?',
      bakis: 'Yapay zeka ne yapıyor, ne yapmıyor; kararı kim veriyor', neden: 'Hangi bilgi hangi amaçla kullanılıyor, hangisi kullanılmıyor', derin: 'Aydınlatma metninin tamamı, saklama süresi, haklar',
      oge: [1, 5], karar: ['K1', 'K5', 'K7', 'K11'], bolum: [1, 6], bulgu: 'Bir aday soruyor: "Beni bir algoritma mı eliyor?"' },
    { id: 'aday-okuma', rol: 'aday', ad: 'Özgeçmişim nasıl okundu?', menu: 'Nasıl okundu?', soru: 'Sistem beni doğru anlamış mı?',
      bakis: 'Bulunan ve bulunamayan ölçütler', neden: 'Her ölçüt için özgeçmişteki cümle', derin: 'Eşleşen ifadeler, okuma tarihi, gizlenen bilgiler',
      oge: [2, 4, 8], karar: ['K2', 'K9', 'K10'], bolum: [3, 6], bulgu: 'Özgeçmişler serbest biçimde; okuma hatası adayın hatası gibi görünüyor.' },
    { id: 'aday-durum', rol: 'aday', ad: 'Başvurum ne durumda?', menu: 'Ne durumda?', soru: 'Biri başvuruma baktı mı, sonuç neden böyle?',
      bakis: 'İnsan baktı mı bakmadı mı; şimdi ne yapabilirim', neden: 'Sade dille iki üç neden', derin: 'Olan bitenin tarihli dökümü, karar no, sürüm',
      oge: [2, 3, 4], karar: ['K1', 'K9', 'U4', 'U5'], bolum: [6, 8], bulgu: '"On ilana başvurdum, hiçbirinden ses çıkmadı."' },
    { id: 'aday-itiraz', rol: 'aday', ad: 'İtiraz et', soru: 'Yanlışsa kime, nasıl söylerim?',
      bakis: 'İtirazı kimin okuyacağı ve ne zaman yanıtlayacağı', neden: 'Neyi yazmak işe yarar', derin: 'Yasal haklar, itirazın geçtiği adımlar',
      oge: [3, 4], karar: ['K10', 'K9'], bolum: [5, 6], bulgu: 'Hukuk birimi soruyor: "Bir aday elendiğini ve nedenini sorarsa ne diyeceğiz?"' },

    { id: 'aday-veri', rol: 'aday', ad: 'Verilerim', soru: 'Hangi bilgim kime gidiyor, başvuruma kim baktı?',
      bakis: 'Özgeçmişin kendi gözünden ve işverenin gözünden görünümü; kimin baktığı', neden: 'Hangi bilgi neden açık, hangisi neden kapalı', derin: 'Verinin kopyası, saklama süresi, haklar',
      oge: [5, 8], karar: ['K5', 'K8', 'U3'], bolum: [6], bulgu: 'Aday, özgeçmişinin kimlerin önünden geçtiğini ve hangi bilgisinin görüldüğünü bilmiyor.' },

    { id: 'sahip-panel', rol: 'ekip', ad: 'Veri izinleri', menu: 'İzinler', soru: 'Aday verisi neye, kimin için kullanılabilir?',
      bakis: 'İki kullanım izni ve bekleyen erişim istekleri', neden: 'İzin kalkarsa ne durur, erişim neden tek kayıtla sınırlı', derin: 'Alan alan envanter: kişisel mi, kim görür, neden kullanılmaz',
      oge: [3, 5, 8], karar: ['K4', 'K5', 'K7', 'K8'], bolum: [2, 5, 6], bulgu: 'Özgeçmişlerin hangi amaçla ve kimin izniyle kullanıldığı yazılı değil.' },
    { id: 'gozetmen-panel', rol: 'ekip', ad: 'Veri kalitesi', menu: 'Kalite', soru: 'Veri bu iş için yeterince iyi mi?',
      bakis: 'Eşiğini aşan ölçüler ve sistemin tanımadığı ifadeler', neden: 'Aşılınca ne yapılır, kaynağında mı akışta mı düzelir', derin: 'Hesap, test, hesap veren',
      oge: [6, 7, 8], karar: ['K2', 'K10', 'U6'], bolum: [3, 4], bulgu: 'Aynı okul ve aynı beceri farklı biçimlerde yazılıyor; bazı dosyalar hiç okunamıyor.' },
    { id: 'model-panel', rol: 'ekip', ad: 'Sistem', soru: 'Sistem çalışıyor mu, insanlar ona nasıl uyuyor?',
      bakis: 'Sistemin durumu, yayındaki sürüm ve bekleyen iş', neden: 'Hangi ölçütte emin değil', derin: 'İnsan kararı ile öneri yan yana; sürüm geçmişi',
      oge: [3, 6, 7], karar: ['K1', 'K12', 'U8'], bolum: [5, 8], bulgu: 'Sonuçtan tek bir kişi hesap vermezse itirazın muhatabı bulunmaz.' },
    { id: 'risk-panel', rol: 'ekip', ad: 'Adillik', soru: 'Sistem iki gruba aynı mı davranıyor, fark nereden geliyor?',
      bakis: 'Etki oranı ve sınırı; iki grubun sonucu yan yana', neden: 'Fark hangi ölçütten doğuyor', derin: 'Üç adillik ölçüsü ve neden ikisinin seçildiği',
      oge: [6, 7], karar: ['K11', 'U6'], bolum: [7, 8], bulgu: 'İşe uygun kadın adaylar daha az öne çıkıyor; genel doğruluğa bakan bunu göremez.' },
    { id: 'denetci-panel', rol: 'ekip', ad: 'Denetim', soru: 'Kayıtlar eksiksiz mi, kurallar gerçekten uygulanmış mı?',
      bakis: 'Kayıtların üzerinde çalışan dokuz soru', neden: 'Soru neden soruluyor, hangi kayıt eksik', derin: 'Olay kaydının tamamı, süzgeçle',
      oge: [7, 8], karar: ['K1', 'K8', 'K9'], bolum: [5, 8], bulgu: 'Belgelenmemiş bir karar denetçiye gösterilemez.' },
    { id: 'teknik-panel', rol: 'teknik', ad: 'Veri hattı', menu: 'Hat', soru: 'Hat çalışıyor mu, veri nerede takılıyor?',
      bakis: 'Yedi adım, her adımda kaç başvuru', neden: 'Adım ne yapar, nerede durur', derin: 'Ölçülen süre, günlük, kod dosyası',
      oge: [7, 8], karar: ['U7', 'K2', 'K7'], bolum: [2, 5], bulgu: 'Teknik ekip veriyi taşır ama anlamına karar vermez; bu sınır yazılı değilse karar onun omzunda kalır.' },

    { id: 'ekip-bugun', rol: 'ekip', ad: 'Göstergeler', soru: 'Bugün ilgilenmem gereken ne var?',
      bakis: 'Sınırı aşan göstergeler ve bekleyen işler', neden: 'Göstergenin ne söylediği, aşılırsa ne yapılacağı', derin: 'Hesap, sayılar, ölçüm zamanı, hesap veren',
      oge: [7, 8], karar: ['K11', 'K2', 'U9'], bolum: [3, 7, 8], bulgu: 'Yönetişim hatası sessizdir: sistem çalışır, kararlar yanlış olur.' },
    { id: 'ekip-itiraz', rol: 'ekip', ad: 'İtirazlar', soru: 'Aday haklı mı, haklıysa başka kim etkilendi?',
      bakis: 'Bekleyen itiraz, süre ve karar', neden: 'Adayın sözü ile sistemin okuması yan yana', derin: 'Aynı ifadeyi yazan kişiler, yeni kural sürümü, adillik ölçümü',
      oge: [3, 4], karar: ['K10', 'U6', 'K8'], bolum: [4, 5, 7], bulgu: 'İtirazı kimin yanıtlayacağı belli değilse aday muhatap bulamaz.' },
    { id: 'ekip-durdur', rol: 'ekip', ad: 'Durdur ve aç', soru: 'Bir şey ters giderse kim, nasıl durdurur?',
      bakis: 'Sıralama açık mı, kim durdurabilir', neden: 'Durunca işverenin ve adayın ne göreceği', derin: 'Olayın beş adımı, kim ne zaman ne yaptı',
      oge: [3, 7], karar: ['K12'], bolum: [5, 8], bulgu: 'Durdurma yetkisi yazılı değilse hatalı sistem hafta sonu çalışmaya devam eder.' },
    { id: 'ekip-kayit', rol: 'ekip', ad: 'Karar kaydı', soru: 'Bu karar neden, kimin tarafından, neye dayanarak verildi?',
      bakis: 'Bir başvurunun başından geçenler', neden: 'O gün sistem ne gördü, insan ne dedi', derin: 'O günkü veri ve kural sürümüyle yeniden kurma; kimin açtığı',
      oge: [3, 8], karar: ['K8', 'K1'], bolum: [4, 8], bulgu: 'Kayda geçmeyen karar altı ay sonra savunulamaz.' },
    { id: 'ekip-kart', rol: 'ekip', ad: 'Sistem kartı', soru: 'Bu sistem ne yapar, nerede yanılır, nerede kullanılmaz?',
      bakis: 'Sınırlar ve kullanım dışı alanlar', neden: 'Ne için yapıldı, kimi etkiler', derin: 'Sözlük, soyağacı, sekiz bölümlü kart, beş dakika testi',
      oge: [5, 8], karar: ['K4', 'K5', 'K11'], bolum: [2, 4, 8], bulgu: '"Tarafsız işe alım" sloganı kanıtlanamaz; sınırlarını yazmayan kart güven vermez.' },
    { id: 'ekip-kararlar', rol: 'ekip', ad: 'Kararlarımız', soru: 'Neyi neden böyle yaptık, neyi yapmadık?',
      bakis: 'Bütün kararlar, tek cümleyle', neden: 'Elenen seçenek ve nedeni', derin: 'Hesap veren, slayt, Dosya bölümü, bağlı ekranlar',
      oge: [5], karar: kararlar.map(function (k) { return k.no; }), bolum: [1, 2, 3, 4, 5, 6, 7, 8], bulgu: 'Kullanmama kararı, kullanma kararı kadar değerlidir (Yönerge Bölüm 4).' }
  ];

  /* Ekip rolleri ve hangi ekranı açabildikleri. "kapali" ise ekran açılmaz ve kimin görebileceği yazar. */
  const ekip = {
    sahip: { ad: 'Aday Verisi Sahibi', kisi: 'Gülay Hanım', is: 'Aday verisinin neye kullanılacağına karar verir; izni ve erişimi o açar.', kapali: ['ekip-kayit'] },
    gozetmen: { ad: 'Veri Gözetmeni', kisi: 'Aylin Hanım', is: 'Sözlüğü ve veri kalitesini korur; düzeltmeyi hazırlar, yayımlamaz.', kapali: ['ekip-kayit'] },
    model: { ad: 'Model Sahibi', kisi: 'Selin Hanım', is: 'Sistemin sonucundan hesap verir: itirazı yanıtlar, yayımlar, durdurur.' },
    risk: { ad: 'Risk ve Uyum', kisi: 'Kerem Bey', is: 'Adillik ölçüsünden ve sınırından hesap verir; yeniden açmayı onaylar.', kapali: ['ekip-kayit'] },
    denetci: { ad: 'Denetçi', kisi: 'Murat Bey', is: 'Her kararın dayanağına bakar; hiçbir şeyi değiştiremez.' },
    teknik: { ad: 'Teknik Ekip', kisi: 'Barış Bey', is: 'Veri hattını işletir, kararları uygular; karar vermez.', kapali: ['ekip-kayit'] }
  };

  /* Üç katman ve içindeki kişiler. Kenar bölmesi, sekmeler ve rol yetkileri buradan çizilir.
     sayfa: kişinin sekmeleri, ilki onun ilk ekranıdır. */
  const katmanlar = {
    urun: { ad: 'Ürünü kullananlar', ne: 'Köprünün iki yakası: başvuran kişi ve başvuruya bakan kişi.' },
    yonetisim: { ad: 'Yönetişim ekibi', ne: 'Köprünün ayakları: izin verir, tanımlar, yayımlar, ölçer, denetler.' },
    teknik: { ad: 'Teknik ekip', ne: 'Köprünün altındaki hat: veriyi taşır, kararları uygular.' }
  };
  const kisiler = {
    isveren: { katman: 'urun', rol: 'İşveren', kisi: 'Tolga Bey', is: 'Karaçam Mobilya\'da insan kaynakları uzmanı. İlanı düzeltir, başvurulara bakar, kararı verir.', sayfa: ['isveren-panel', 'isveren-ilan', 'isveren-liste', 'isveren-kapat'] },
    aday: { katman: 'urun', rol: 'Aday', kisi: 'Nermin Hanım', is: '"Sipariş ve Stok Sorumlusu" ilanına başvurdu. Nasıl okunduğunu görür, eksiği ekler, itiraz eder.', sayfa: ['aday-durum', 'aday-okuma', 'aday-veri', 'aday-itiraz', 'aday-ilan'] },
    sahip: { katman: 'yonetisim', rol: 'Veri Sahibi', kisi: 'Gülay Hanım', is: 'Aday ilişkileri müdürü. Aday verisinin neye kullanılacağına ve kimin göreceğine karar verir.', sayfa: ['sahip-panel', 'ekip-bugun', 'ekip-kart', 'ekip-kararlar', 'ekip-kayit'] },
    gozetmen: { katman: 'yonetisim', rol: 'Veri Gözetmeni', kisi: 'Aylin Hanım', is: 'Sözlüğü ve veri kalitesini korur; düzeltmeyi hazırlar ama yayımlamaz.', sayfa: ['gozetmen-panel', 'ekip-itiraz', 'ekip-bugun', 'ekip-kart', 'ekip-kararlar', 'ekip-kayit'] },
    model: { katman: 'yonetisim', rol: 'Model Sahibi', kisi: 'Selin Hanım', is: 'Sistemin sonucundan hesap verir: itirazı yanıtlar, yeni sürümü yayımlar, gerekirse durdurur.', sayfa: ['model-panel', 'ekip-itiraz', 'ekip-durdur', 'ekip-bugun', 'ekip-kayit', 'ekip-kart', 'ekip-kararlar'] },
    risk: { katman: 'yonetisim', rol: 'Risk ve Uyum', kisi: 'Kerem Bey', is: 'Adillik ölçüsünden ve sınırından hesap verir; durdurulan sistemin yeniden açılmasını onaylar.', sayfa: ['risk-panel', 'ekip-durdur', 'ekip-bugun', 'ekip-itiraz', 'ekip-kart', 'ekip-kararlar', 'ekip-kayit'] },
    denetci: { katman: 'yonetisim', rol: 'Denetçi', kisi: 'Murat Bey', is: 'Her kararın dayanağına bakar; hiçbir şeyi değiştiremez.', sayfa: ['denetci-panel', 'ekip-kayit', 'ekip-bugun', 'ekip-itiraz', 'ekip-durdur', 'ekip-kart', 'ekip-kararlar'] },
    teknik: { katman: 'teknik', rol: 'Teknik Ekip', kisi: 'Barış Bey', is: 'Veri emanetçisi: hattı işletir, kilitleri ve kararları uygular. Karar vermez.', sayfa: ['teknik-panel', 'ekip-bugun', 'ekip-kart', 'ekip-kararlar', 'ekip-kayit'] }
  };
  // Bir sayfa hangi kişinin ekranında açılır? Şimdiki kişi o sayfayı görebiliyorsa onda kalır.
  function kimin(sayfa, simdiki) {
    const ait = sayfa === 'isveren-aday' ? 'isveren-liste' : sayfa, k = ['model'].concat(Object.keys(kisiler));
    if (simdiki && kisiler[simdiki].sayfa.includes(ait)) return simdiki;
    return k.find(function (r) { return kisiler[r].sayfa.includes(ait) && !((ekip[r] || {}).kapali || []).includes(ait); }) || null;
  }

  /* Yönetişim bağları: ekranda data-y ile işaretlenen her önemli öğe hangi karara dayanıyor?
     "Yönetişim görünümü" açılınca öğenin yanında bu bilgi görünür. */
  const baglar = {
    'deneme-serit': { karar: 'U5', oge: [1], ne: 'Ürünün deneme olduğu ve önerinin sabit kuraldan geldiği hep görünür.' },
    'ilan-kontrol': { karar: 'K6', oge: [3], ne: 'Ayrımcı ifade yerinde işaretlenir, düzeltmeyi insan seçer.' },
    'siralama-ac': { karar: 'K6', oge: [3], ne: 'Sıralama ancak ilan temizlenince açılır.' },
    'liste-bildirim': { karar: 'K1', oge: [1], ne: 'Önerinin yapay zekadan geldiği, kararın işverende olduğu ilk cümlede.' },
    'gruplar': { karar: 'U1', oge: [6], ne: 'Puan yerine dört grup; belirsizlik ayrı bir gruptur.' },
    'grup-aciklama': { karar: 'U2', oge: [6], ne: 'Sıranın üstünlük olmadığı söylenir.' },
    'kapat-yolu': { karar: 'K3', oge: [3], ne: 'İlanı kapatma yolu, bakılmayanları hatırlatır.' },
    'aday-okuma-sonucu': { karar: 'K2', oge: [1, 6], ne: 'Sistem neyi bulduğunu, neyi bulamadığını ve emin olmadığını ayrı söyler.' },
    'talimat': { karar: 'K7', oge: [8], ne: 'Özgeçmişe gizlenmiş talimat uygulanmaz ve işverene söylenir.' },
    'kimlik-kapali': { karar: 'U3', oge: [5], ne: 'Seçim için gerekmeyen kişisel bilgi kapalıdır.' },
    'kimlik-ac': { karar: 'U3', oge: [5], ne: 'Kimlik yalnız görüşmeye çağrılınca açılır.' },
    'ozet': { karar: 'K7', oge: [2, 8], ne: 'Özetin her cümlesi kaynağını gösterir; karar nedeni diye sunulmaz.' },
    'karar': { karar: 'K1', oge: [3], ne: 'Kararı insan verir, geri alabilir; ikisi de kaydolur.' },
    'gerekce': { karar: 'K9', oge: [2, 3], ne: 'Olumsuz karar gerekçe ister; korumalı bilgi kabul edilmez.' },
    'isveren-itiraz': { karar: 'K10', oge: [4], ne: 'Adayın itirazı işverenin önüne de gelir.' },
    'uc-kisi': { karar: 'K3', oge: [3], ne: 'Üç kişiye bakılmadan ilan kapanmaz.' },
    'durdu-isveren': { karar: 'K12', oge: [3], ne: 'Sistem durunca iş durmaz; başvurular insana gider.' },
    'grubu-degisen': { karar: 'K10', oge: [4], ne: 'Kural düzelince etkilenen başvurular işverene gösterilir.' },
    'aday-bildirim': { karar: 'K1', oge: [1, 5], ne: 'Aday, başvurmadan önce bir yapay zekanın okuyacağını ve kararı insanın vereceğini öğrenir.' },
    'aday-okuma': { karar: 'K9', oge: [2, 6], ne: 'Sistem adaya ne anladığını kendi diliyle söyler.' },
    'aday-duzeltme': { karar: 'K2', oge: [4], ne: 'Aday eksik bilgiyi kendisi ekler; tanınmayan ifade "yok" sayılmaz.' },
    'aday-insan-bakti': { karar: 'K1', oge: [3], ne: 'Bir insanın bakıp bakmadığı başlıkta yazar.' },
    'aday-gerekce': { karar: 'K9', oge: [2], ne: 'İşverenin gerekçesi, sistemin sözünden ayrı görünür.' },
    'itiraz-kime': { karar: 'K10', oge: [4], ne: 'İtirazı kimin okuyacağı adıyla yazar.' },
    'itiraz-form': { karar: 'K10', oge: [4], ne: 'İtiraz, sistemin kaçırdığı satırı göstermeye yardım eder.' },
    'gosterge-uyari': { karar: 'K11', oge: [7], ne: 'Yalnız sınırı aşan göstergeler öne çıkar.' },
    'gosterge-iyi': { karar: 'K11', oge: [7, 8], ne: 'Sınırın içindekiler ve ölçülmeyenler de saklanmaz.' },
    'bekleyen-is': { karar: 'K10', oge: [4, 7], ne: 'Bekleyen itiraz ve son tarihi ilk sırada.' },
    'itiraz-yanit': { karar: 'K10', oge: [3, 4], ne: 'İtirazı insan yanıtlar; gerekçe adaya gider.' },
    'sozluk-hazirla': { karar: 'U6', oge: [3], ne: 'Düzeltmeyi hazırlayan ile yayımlayan ayrı kişidir.' },
    'surum-olcum': { karar: 'U6', oge: [7], ne: 'Yayımlamadan önce kadın ve erkek adaylardaki etki yan yana görülür.' },
    'surum-gorus': { karar: 'K11', oge: [3, 7], ne: 'Risk ve Uyum yayımdan önce görüş yazar; görüş kayda geçer, kararı Model Sahibi verir.' },
    'sekans': { karar: 'U9', oge: [3, 7], ne: 'İşin kimden kime geçtiği ve şu an kimde olduğu görünür.' },
    'surum-yayimla': { karar: 'U6', oge: [3], ne: 'Ölçüme bakılmadan yayımlama düğmesi çalışmaz.' },
    'durdurma': { karar: 'K12', oge: [3], ne: 'Bir kişi durdurabilir; nedeni yazılıdır.' },
    'olay-adimlari': { karar: 'K12', oge: [7], ne: 'Olay beş adımda ilerler, adım atlanmaz.' },
    'kayit-ara': { karar: 'K8', oge: [8], ne: 'Kaydı açmak da kaydolur.' },
    'yeniden-kur': { karar: 'K9', oge: [2, 8], ne: 'Eski karar, o günkü sözlükle yeniden gösterilir.' },
    'kapali-ekran': { karar: 'K8', oge: [8], ne: 'Rolün göremeyeceği yerde neden göremediği yazar.' },
    'kart-sinir': { karar: 'K11', oge: [1, 5], ne: 'Sistemin yapamadıkları, yapabildiklerinden önce gelir.' },
    'bes-soru': { karar: 'K4', oge: [8], ne: 'Hangi veri, hangi tanım, hangi sürüm: tek sayfada.' },
    'soyagaci': { karar: 'K5', oge: [8], ne: 'Verinin yolu geriye ve ileriye izlenir; bakılmayanlar da görünür.' },
    'panel-sayilar': { karar: 'U8', oge: [7, 8], ne: 'Sayılar uygulamanın kendi kaydından, bu ekran açılırken hesaplanır.' },
    'sirada': { karar: 'U9', oge: [7], ne: 'Bekleyen iş, sıradaki kişinin ekranına kendiliğinden düşer.' },
    'panel-gruplar': { karar: 'K3', oge: [3, 6], ne: 'Her gruptan kaçına bakıldığı görünür; bakılmayan grup saklanmaz.' },
    'aday-gozler': { karar: 'U3', oge: [5], ne: 'Aday, işverenin ne gördüğünü olduğu gibi görür.' },
    'aday-bakanlar': { karar: 'K8', oge: [5, 8], ne: 'Başvuruya kimin baktığı yalnız denetçiye değil, adaya da görünür.' },
    'izinler': { karar: 'K7', oge: [3, 5], ne: 'Veri, sahibinin yazılı ve süreli izni olmadan yapay zekada kullanılamaz.' },
    'erisim-istek': { karar: 'K8', oge: [3, 8], ne: 'Kapalı kayıt amaç yazılarak istenir; izin tek kayıtla sınırlıdır.' },
    'envanter': { karar: 'K5', oge: [5, 8], ne: 'Kullanılmayan bilgi de envanterde durur, neden kullanılmadığı yazar.' },
    'tiklama': { karar: 'K4', oge: [8], ne: 'Eski tıklamalar envanterde "kullanılmaz" diye durur.' },
    'kalite-tablo': { karar: 'K2', oge: [6, 7], ne: 'Her ölçünün eşiği, aşılınca yapılacak iş ve tek hesap vereni yazar.' },
    'radar': { karar: 'K10', oge: [4, 6], ne: 'Sistemin tanımadığı ifadeler, itiraz gelmeden de görünür.' },
    'sistem-durum': { karar: 'K12', oge: [3, 7], ne: 'Sistemin açık mı kapalı mı olduğu ve durdurma yolu ilk sırada.' },
    'emin-degil': { karar: 'K2', oge: [6], ne: 'Sistemin emin olmadığı yerler sayıyla görünür.' },
    'uyum': { karar: 'K1', oge: [3, 7], ne: 'İnsan kararının öneriye ne kadar uyduğu izlenir.' },
    'matrisler': { karar: 'K11', oge: [7], ne: 'Tek bir doğruluk sayısı yerine iki grubun sonucu ayrı gösterilir.' },
    'kaynak-ara': { karar: 'K11', oge: [6, 7], ne: 'Sınır aşılınca farkın hangi ölçütten geldiği aranır.' },
    'denetim-soru': { karar: 'K9', oge: [7, 8], ne: 'Denetim, belgelerin değil kayıtların üzerinde çalışır.' },
    'olay-kaydi': { karar: 'K8', oge: [8], ne: 'Kimin ne zaman neye baktığı ve ne yaptığı silinmeden durur.' },
    'hat': { karar: 'U7', oge: [7, 8], ne: 'Her adımın girdisi, çıktısı ve süresi görünür; izin yoksa yayın kapısı açılmaz.' },
    'hat-gunluk': { karar: 'U7', oge: [8], ne: 'Teknik ekibin her çalıştırması kayda geçer.' },
    'karar-listesi': { karar: 'U4', oge: [5], ne: 'Her kararın elenen seçeneği ilk katmanda yazar.' }
  };

  IZA.yonetisim = {
    ekip: ekip, baglar: baglar, katmanlar: katmanlar, kisiler: kisiler, kimin: kimin,
    ogeler: ogeler, dosya: dosya, kararlar: kararlar, roller: roller, ekranlar: ekranlar,
    karar: function (no) { return kararlar.find(function (k) { return k.no === no; }); },
    ekran: function (id) { return ekranlar.find(function (e) { return e.id === id; }); }
  };
})(globalThis.IZA = globalThis.IZA || {});
