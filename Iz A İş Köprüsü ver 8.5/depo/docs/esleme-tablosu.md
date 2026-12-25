# Yönetişim–Ekran Eşleme Tablosu

Her ekran, Yönetişim Dosyası'ndaki bir bulguya yanıt verir. Tablo `js/yonetisim.js` dosyasından üretilir; bağsız ekran kalırsa test düşer.

**Nasıl okunur?** Bulgu sorunu, karar yanıtı, öğe de yanıtın ekranda nasıl göründüğünü söyler. Bölüm numaraları Yönerge Bölüm 4'teki sekiz Dosya bölümüdür. K1–K12 Vaka B Dosyası'nın, U1–U6 bu ürünün kararlarıdır (`docs/kararlar.md`).

**Uygulamada görmek için:** üst çubuktan "Yönetişim görünümü"nü açın. Her önemli öğenin yanında kararı, hesap vereni ve slaydı yazar.

## Ekranlar

<!-- esleme:bas -->
| Ekran | Yönetişim Dosyası'ndaki bulgu | Dosya bölümü | Karar | Yönetişim öğesi |
| --- | --- | --- | --- | --- |
| **İşveren paneli** (İşveren) | İşveren yalnız üsttekilere bakarsa geride kalanlar kimse fark etmeden elenir. | 1. Problem, kullanıcılar ve risk sınıfı; 8. Model kartı, açıklanabilirlik ve izleme | K1, K3, U8 | 1. Yapay zeka bildirimi; 3. İnsan onayı ve geçersiz kılma; 8. Veri kaynağı ve tazelik |
| **İlan** (İşveren) | Bazı ilanlarda "genç ve dinamik", "askerliğini tamamlamış" yazıyor; ölçüt yanlışsa sıralama da yanlış olur. | 3. Veri kalitesi planı | K6 | 1. Yapay zeka bildirimi; 3. İnsan onayı ve geçersiz kılma |
| **Başvurular** (İşveren) | İlk 50 dışında kalanlar "daha düşük uygunluk" diye ayrılıyor; 51. aday fiilen görünmez oluyor. | 1. Problem, kullanıcılar ve risk sınıfı; 2. Veri envanteri ve mimari kararı; 3. Veri kalitesi planı | K1, K2, U1, U2, K5 | 1. Yapay zeka bildirimi; 6. Belirsizlik gösterimi; 8. Veri kaynağı ve tazelik |
| **Başvuru sayfası** (İşveren) | İşveren sistemin nedenini görmezse öneriye körü körüne uyar ya da hiç güvenmez. | 6. Gizlilik, güvenlik ve KVKK; 8. Model kartı, açıklanabilirlik ve izleme | K1, K2, K7, K9, U3, U4, U5 | 1. Yapay zeka bildirimi; 2. "Neden bu sonuç?" paneli; 3. İnsan onayı ve geçersiz kılma; 6. Belirsizlik gösterimi; 8. Veri kaynağı ve tazelik |
| **İlanı kapat** (İşveren) | Sınırın altında kalana hiçbir insan bakmazsa bu fiilen otomatik rettir. | 1. Problem, kullanıcılar ve risk sınıfı; 8. Model kartı, açıklanabilirlik ve izleme | K1, K3 | 3. İnsan onayı ve geçersiz kılma; 6. Belirsizlik gösterimi |
| **Başvurmadan önce** (Aday) | Bir aday soruyor: "Beni bir algoritma mı eliyor?" | 1. Problem, kullanıcılar ve risk sınıfı; 6. Gizlilik, güvenlik ve KVKK | K1, K5, K7, K11 | 1. Yapay zeka bildirimi; 5. Aydınlatma ve amaç bilgisi |
| **Özgeçmişim nasıl okundu?** (Aday) | Özgeçmişler serbest biçimde; okuma hatası adayın hatası gibi görünüyor. | 3. Veri kalitesi planı; 6. Gizlilik, güvenlik ve KVKK | K2, K9, K10 | 2. "Neden bu sonuç?" paneli; 4. İtiraz ya da düzeltme akışı; 8. Veri kaynağı ve tazelik |
| **Başvurum ne durumda?** (Aday) | "On ilana başvurdum, hiçbirinden ses çıkmadı." | 6. Gizlilik, güvenlik ve KVKK; 8. Model kartı, açıklanabilirlik ve izleme | K1, K9, U4, U5 | 2. "Neden bu sonuç?" paneli; 3. İnsan onayı ve geçersiz kılma; 4. İtiraz ya da düzeltme akışı |
| **İtiraz et** (Aday) | Hukuk birimi soruyor: "Bir aday elendiğini ve nedenini sorarsa ne diyeceğiz?" | 5. Sahiplik ve RACI; 6. Gizlilik, güvenlik ve KVKK | K10, K9 | 3. İnsan onayı ve geçersiz kılma; 4. İtiraz ya da düzeltme akışı |
| **Verilerim** (Aday) | Aday, özgeçmişinin kimlerin önünden geçtiğini ve hangi bilgisinin görüldüğünü bilmiyor. | 6. Gizlilik, güvenlik ve KVKK | K5, K8, U3 | 5. Aydınlatma ve amaç bilgisi; 8. Veri kaynağı ve tazelik |
| **İlanı kurun** (Kendi ilanınız) | Ölçüt yanlışsa en dikkatli sıralama da yanlış kişiyi öne çıkarır. | 1. Problem, kullanıcılar ve risk sınıfı; 3. Veri kalitesi planı | U13, K6 | 1. Yapay zeka bildirimi; 3. İnsan onayı ve geçersiz kılma |
| **Size göre plan** (Kendi ilanınız) | Aynı sistem sekiz başvuruda gereksiz, bin başvuruda yüksek riskli olabilir. | 1. Problem, kullanıcılar ve risk sınıfı; 6. Gizlilik, güvenlik ve KVKK | U13, U14, K11 | 1. Yapay zeka bildirimi; 7. Yönetici izleme paneli |
| **Sonuç** (Kendi ilanınız) | Tek bir ölçüt, işi bilen onlarca kişiyi sessizce geride bırakabilir. | 3. Veri kalitesi planı; 6. Gizlilik, güvenlik ve KVKK; 8. Model kartı, açıklanabilirlik ve izleme | U13, U15, K11 | 2. "Neden bu sonuç?" paneli; 6. Belirsizlik gösterimi; 8. Veri kaynağı ve tazelik |
| **İlana başvurun** (Kendi ilanınız) | Aday nasıl okunduğunu ancak elendikten sonra öğreniyor. | 2. Veri envanteri ve mimari kararı; 6. Gizlilik, güvenlik ve KVKK | K2, K5, U13 | 1. Yapay zeka bildirimi; 5. Aydınlatma ve amaç bilgisi |
| **Başvurunuzun sonucu** (Kendi ilanınız) | Aday neden geride kaldığını bilmiyor, düzeltecek yer bulamıyor. | 4. Sözlük, sözleşme, soyağacı; 6. Gizlilik, güvenlik ve KVKK | K9, K10 | 2. "Neden bu sonuç?" paneli; 4. İtiraz ya da düzeltme akışı |
| **İK masası** (Kendi ilanınız) | Öneri, ona bakan insanın işine uygun değilse körü körüne izlenir. | 2. Veri envanteri ve mimari kararı; 6. Gizlilik, güvenlik ve KVKK; 8. Model kartı, açıklanabilirlik ve izleme | K1, K3, U14 | 1. Yapay zeka bildirimi; 3. İnsan onayı ve geçersiz kılma; 6. Belirsizlik gösterimi |
| **Görüşme hazırlığı** (Kendi ilanınız) | Özgeçmişte korunan bilgi, görüşmede sorulan bir soruyla geri gelebilir. | 3. Veri kalitesi planı; 6. Gizlilik, güvenlik ve KVKK | K2, K5, K9 | 3. İnsan onayı ve geçersiz kılma; 5. Aydınlatma ve amaç bilgisi |
| **Sözler ve itirazlar** (Kendi ilanınız) | Bir adayın kaçan sözü, aynı sözü yazan herkesin kaçtığını gösterir. | 3. Veri kalitesi planı; 4. Sözlük, sözleşme, soyağacı; 7. Eğitim verisi, etiketleme ve yanlılık | U15, K10 | 4. İtiraz ya da düzeltme akışı; 7. Yönetici izleme paneli; 8. Veri kaynağı ve tazelik |
| **Veri izinleri** (Yönetişim ekibi) | Özgeçmişlerin hangi amaçla ve kimin izniyle kullanıldığı yazılı değil. | 2. Veri envanteri ve mimari kararı; 5. Sahiplik ve RACI; 6. Gizlilik, güvenlik ve KVKK | K4, K5, K7, K8 | 3. İnsan onayı ve geçersiz kılma; 5. Aydınlatma ve amaç bilgisi; 8. Veri kaynağı ve tazelik |
| **Veri kalitesi** (Yönetişim ekibi) | Aynı okul ve aynı beceri farklı biçimlerde yazılıyor; bazı dosyalar hiç okunamıyor. | 3. Veri kalitesi planı; 4. Sözlük, sözleşme, soyağacı | K2, K10, U6 | 6. Belirsizlik gösterimi; 7. Yönetici izleme paneli; 8. Veri kaynağı ve tazelik |
| **Sistem** (Yönetişim ekibi) | Sonuçtan tek bir kişi hesap vermezse itirazın muhatabı bulunmaz. | 5. Sahiplik ve RACI; 8. Model kartı, açıklanabilirlik ve izleme | K1, K12, U8 | 3. İnsan onayı ve geçersiz kılma; 6. Belirsizlik gösterimi; 7. Yönetici izleme paneli |
| **Adillik** (Yönetişim ekibi) | İşe uygun kadın adaylar daha az öne çıkıyor; genel doğruluğa bakan bunu göremez. | 7. Eğitim verisi, etiketleme ve yanlılık; 8. Model kartı, açıklanabilirlik ve izleme | K11, U6 | 6. Belirsizlik gösterimi; 7. Yönetici izleme paneli |
| **Denetim** (Yönetişim ekibi) | Belgelenmemiş bir karar denetçiye gösterilemez. | 5. Sahiplik ve RACI; 8. Model kartı, açıklanabilirlik ve izleme | K1, K8, K9 | 7. Yönetici izleme paneli; 8. Veri kaynağı ve tazelik |
| **Veri hattı** (Teknik ekip) | Teknik ekip veriyi taşır ama anlamına karar vermez; bu sınır yazılı değilse karar onun omzunda kalır. | 2. Veri envanteri ve mimari kararı; 5. Sahiplik ve RACI | U7, K2, K7 | 7. Yönetici izleme paneli; 8. Veri kaynağı ve tazelik |
| **Göstergeler** (Yönetişim ekibi) | Yönetişim hatası sessizdir: sistem çalışır, kararlar yanlış olur. | 3. Veri kalitesi planı; 7. Eğitim verisi, etiketleme ve yanlılık; 8. Model kartı, açıklanabilirlik ve izleme | K11, K2, U9 | 7. Yönetici izleme paneli; 8. Veri kaynağı ve tazelik |
| **İtirazlar** (Yönetişim ekibi) | İtirazı kimin yanıtlayacağı belli değilse aday muhatap bulamaz. | 4. Sözlük, sözleşme, soyağacı; 5. Sahiplik ve RACI; 7. Eğitim verisi, etiketleme ve yanlılık | K10, U6, K8 | 3. İnsan onayı ve geçersiz kılma; 4. İtiraz ya da düzeltme akışı |
| **Durdur ve aç** (Yönetişim ekibi) | Durdurma yetkisi yazılı değilse hatalı sistem hafta sonu çalışmaya devam eder. | 5. Sahiplik ve RACI; 8. Model kartı, açıklanabilirlik ve izleme | K12 | 3. İnsan onayı ve geçersiz kılma; 7. Yönetici izleme paneli |
| **Karar kaydı** (Yönetişim ekibi) | Kayda geçmeyen karar altı ay sonra savunulamaz. | 4. Sözlük, sözleşme, soyağacı; 8. Model kartı, açıklanabilirlik ve izleme | K8, K1 | 3. İnsan onayı ve geçersiz kılma; 8. Veri kaynağı ve tazelik |
| **AI kartı** (Yönetişim ekibi) | "Tarafsız işe alım" sloganı kanıtlanamaz; sınırlarını yazmayan kart güven vermez. | 2. Veri envanteri ve mimari kararı; 4. Sözlük, sözleşme, soyağacı; 8. Model kartı, açıklanabilirlik ve izleme | K4, K5, K11 | 5. Aydınlatma ve amaç bilgisi; 8. Veri kaynağı ve tazelik |
| **Kararlarımız** (Yönetişim ekibi) | Kullanmama kararı, kullanma kararı kadar değerlidir (Yönerge Bölüm 4). | Hepsi | K1–K12, U1–U15 | 5. Aydınlatma ve amaç bilgisi |
| **RACI ve iş dağılımı** (Yönetişim ekibi) | Kimin hesap verdiği yazılı değilse sorumluluk dağılmaz, buharlaşır. | 5. Sahiplik ve RACI | U9, K12, U10 | 3. İnsan onayı ve geçersiz kılma; 7. Yönetici izleme paneli |
| **Eşikler** (Yönetişim ekibi) | Eşiği olmayan ölçü bir gözlemdir; eşiği kimin koyduğu belli değilse kimse uymaz. | 3. Veri kalitesi planı; 5. Sahiplik ve RACI; 7. Eğitim verisi, etiketleme ve yanlılık | U10, K3, K11 | 3. İnsan onayı ve geçersiz kılma; 7. Yönetici izleme paneli |
| **Metadata ve katalog** (Yönetişim ekibi) | Okul ve şirket adları standart değil, davranış verisi iki uygulamada farklı; tanımı yazılmayan veriyi model yanlış anlar. | 2. Veri envanteri ve mimari kararı; 4. Sözlük, sözleşme, soyağacı | U11, K4, K5 | 5. Aydınlatma ve amaç bilgisi; 8. Veri kaynağı ve tazelik |
| **Veri hazırlama** (Yönetişim ekibi) | Veri ekibi altı yıllık tıklamayı etiket yapmak istiyor; etiketin neyi ölçtüğünü kimse sormamış. | 3. Veri kalitesi planı; 7. Eğitim verisi, etiketleme ve yanlılık | K4, K2, K11 | 6. Belirsizlik gösterimi; 8. Veri kaynağı ve tazelik |
| **Gizlilik ve KVKK** (Yönetişim ekibi) | Özgeçmişte fotoğraf, doğum tarihi, medeni durum var; neye dayanarak işlendiği yazılı değil. | 6. Gizlilik, güvenlik ve KVKK | K7, K5, K8 | 5. Aydınlatma ve amaç bilgisi; 8. Veri kaynağı ve tazelik |
| **Yaşam döngüsü kapıları** (Yönetişim ekibi) | "Üç ay içinde canlıda olmalıyız" deniyor; hangi koşulla açılacağı yazılı değil. | 1. Problem, kullanıcılar ve risk sınıfı; 8. Model kartı, açıklanabilirlik ve izleme | U12, U6, K12 | 3. İnsan onayı ve geçersiz kılma; 7. Yönetici izleme paneli |
| **Açıklama** (Yönetişim ekibi) | Hukuk birimi soruyor: "Bir aday elendiğini ve nedenini sorarsa ne diyeceğiz?" | 8. Model kartı, açıklanabilirlik ve izleme | K9, U1 | 2. "Neden bu sonuç?" paneli; 6. Belirsizlik gösterimi |
| **İzleme ve kayma** (Yönetişim ekibi) | Sistem sessizce bozulur; izleyen yoksa ilk fark eden aday olur. | 8. Model kartı, açıklanabilirlik ve izleme | U6, K11, U9 | 6. Belirsizlik gösterimi; 7. Yönetici izleme paneli |
| **AB Yapay Zeka Yasası** (Yönetişim ekibi) | İşe alım yüksek risklidir; hangi maddeye neyle uyulduğu gösterilemezse çalışan sistem de uyumsuzdur. | 1. Problem, kullanıcılar ve risk sınıfı; 6. Gizlilik, güvenlik ve KVKK | K1, U5, K11 | 1. Yapay zeka bildirimi; 3. İnsan onayı ve geçersiz kılma; 5. Aydınlatma ve amaç bilgisi |
| **Risk kaydı ve etik** (Yönetişim ekibi) | Geçmiş tıklamalar ve "genç ve dinamik" ilanlar eski eşitsizliği yeni sisteme taşıyabilir. | 7. Eğitim verisi, etiketleme ve yanlılık; 8. Model kartı, açıklanabilirlik ve izleme | K11, K5, K4 | 6. Belirsizlik gösterimi; 7. Yönetici izleme paneli |
| **Güvenlik** (Teknik ekip) | Özgeçmiş metinleri buluttaki bir dil modeline gidecek; serbest metinde sağlık ve aile bilgisi var. | 6. Gizlilik, güvenlik ve KVKK | K8, K7, U3 | 5. Aydınlatma ve amaç bilgisi; 8. Veri kaynağı ve tazelik |
| **Veri mimarisi** (Teknik ekip) | Aynı okul üç ayrı yazımla duruyor; ortak ana veri yok. | 2. Veri envanteri ve mimari kararı | U7, K2, K5 | 8. Veri kaynağı ve tazelik |
| **Kalite testleri** (Teknik ekip) | Ölçülmeyen kalite bir izlenimdir; serbest biçimli özgeçmişte neyin eksik olduğu bilinmiyor. | 3. Veri kalitesi planı | K2, U10, U7 | 7. Yönetici izleme paneli; 8. Veri kaynağı ve tazelik |
| **Dil modeline giden istek** (Teknik ekip) | Özgeçmiş metinleri bir bulut sağlayıcısının API'sine gönderilecek. | 6. Gizlilik, güvenlik ve KVKK | K7 | 5. Aydınlatma ve amaç bilgisi; 8. Veri kaynağı ve tazelik |
<!-- esleme:son -->

## Sekiz yönetişim öğesi

Yönerge en az beşini istiyor; üründe sekizi de var.

<!-- ogeler:bas -->
| Öğe | Hangi ekranlarda? |
| --- | --- |
| 1. Yapay zeka bildirimi | İşveren paneli, İlan, Başvurular, Başvuru sayfası, Başvurmadan önce, İlanı kurun, Size göre plan, İlana başvurun, İK masası, AB Yapay Zeka Yasası |
| 2. "Neden bu sonuç?" paneli | Başvuru sayfası, Özgeçmişim nasıl okundu?, Başvurum ne durumda?, Sonuç, Başvurunuzun sonucu, Açıklama |
| 3. İnsan onayı ve geçersiz kılma | İşveren paneli, İlan, Başvuru sayfası, İlanı kapat, Başvurum ne durumda?, İtiraz et, İlanı kurun, İK masası, Görüşme hazırlığı, Veri izinleri, Sistem, İtirazlar, Durdur ve aç, Karar kaydı, RACI ve iş dağılımı, Eşikler, Yaşam döngüsü kapıları, AB Yapay Zeka Yasası |
| 4. İtiraz ya da düzeltme akışı | Özgeçmişim nasıl okundu?, Başvurum ne durumda?, İtiraz et, Başvurunuzun sonucu, Sözler ve itirazlar, İtirazlar |
| 5. Aydınlatma ve amaç bilgisi | Başvurmadan önce, Verilerim, İlana başvurun, Görüşme hazırlığı, Veri izinleri, AI kartı, Kararlarımız, Metadata ve katalog, Gizlilik ve KVKK, AB Yapay Zeka Yasası, Güvenlik, Dil modeline giden istek |
| 6. Belirsizlik gösterimi | Başvurular, Başvuru sayfası, İlanı kapat, Sonuç, İK masası, Veri kalitesi, Sistem, Adillik, Veri hazırlama, Açıklama, İzleme ve kayma, Risk kaydı ve etik |
| 7. Yönetici izleme paneli | Size göre plan, Sözler ve itirazlar, Veri kalitesi, Sistem, Adillik, Denetim, Veri hattı, Göstergeler, Durdur ve aç, RACI ve iş dağılımı, Eşikler, Yaşam döngüsü kapıları, İzleme ve kayma, Risk kaydı ve etik, Kalite testleri |
| 8. Veri kaynağı ve tazelik | İşveren paneli, Başvurular, Başvuru sayfası, Özgeçmişim nasıl okundu?, Verilerim, Sonuç, Sözler ve itirazlar, Veri izinleri, Veri kalitesi, Denetim, Veri hattı, Göstergeler, Karar kaydı, AI kartı, Metadata ve katalog, Veri hazırlama, Gizlilik ve KVKK, Güvenlik, Veri mimarisi, Kalite testleri, Dil modeline giden istek |
<!-- ogeler:son -->

**Grubun kontrol etmesi gereken:** Teslim edeceğiniz Dosya'daki karar numaraları K1–K12 ile aynı mı? Farklıysa `js/yonetisim.js` içindeki numaraları değiştirip `npm run belge` çalıştırın; ekranlar ve bu tablo birlikte güncellenir.
