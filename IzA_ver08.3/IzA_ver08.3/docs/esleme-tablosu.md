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
| **Sistem kartı** (Yönetişim ekibi) | "Tarafsız işe alım" sloganı kanıtlanamaz; sınırlarını yazmayan kart güven vermez. | 2. Veri envanteri ve mimari kararı; 4. Sözlük, sözleşme, soyağacı; 8. Model kartı, açıklanabilirlik ve izleme | K4, K5, K11 | 5. Aydınlatma ve amaç bilgisi; 8. Veri kaynağı ve tazelik |
| **Kararlarımız** (Yönetişim ekibi) | Kullanmama kararı, kullanma kararı kadar değerlidir (Yönerge Bölüm 4). | Hepsi | K1–K12, U1–U9 | 5. Aydınlatma ve amaç bilgisi |
<!-- esleme:son -->

## Sekiz yönetişim öğesi

Yönerge en az beşini istiyor; üründe sekizi de var.

<!-- ogeler:bas -->
| Öğe | Hangi ekranlarda? |
| --- | --- |
| 1. Yapay zeka bildirimi | İşveren paneli, İlan, Başvurular, Başvuru sayfası, Başvurmadan önce |
| 2. "Neden bu sonuç?" paneli | Başvuru sayfası, Özgeçmişim nasıl okundu?, Başvurum ne durumda? |
| 3. İnsan onayı ve geçersiz kılma | İşveren paneli, İlan, Başvuru sayfası, İlanı kapat, Başvurum ne durumda?, İtiraz et, Veri izinleri, Sistem, İtirazlar, Durdur ve aç, Karar kaydı |
| 4. İtiraz ya da düzeltme akışı | Özgeçmişim nasıl okundu?, Başvurum ne durumda?, İtiraz et, İtirazlar |
| 5. Aydınlatma ve amaç bilgisi | Başvurmadan önce, Verilerim, Veri izinleri, Sistem kartı, Kararlarımız |
| 6. Belirsizlik gösterimi | Başvurular, Başvuru sayfası, İlanı kapat, Veri kalitesi, Sistem, Adillik |
| 7. Yönetici izleme paneli | Veri kalitesi, Sistem, Adillik, Denetim, Veri hattı, Göstergeler, Durdur ve aç |
| 8. Veri kaynağı ve tazelik | İşveren paneli, Başvurular, Başvuru sayfası, Özgeçmişim nasıl okundu?, Verilerim, Veri izinleri, Veri kalitesi, Denetim, Veri hattı, Göstergeler, Karar kaydı, Sistem kartı |
<!-- ogeler:son -->

**Grubun kontrol etmesi gereken:** Teslim edeceğiniz Dosya'daki karar numaraları K1–K12 ile aynı mı? Farklıysa `js/yonetisim.js` içindeki numaraları değiştirip `npm run belge` çalıştırın; ekranlar ve bu tablo birlikte güncellenir.
