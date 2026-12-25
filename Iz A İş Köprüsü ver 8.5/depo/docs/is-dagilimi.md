# İş dağılımı

**Öneri; grup doldurup değiştirecek.** Ürünün ilk hâlini yapay zeka yazdı (Yönerge Bölüm 7 bunu serbest bırakıyor, ama açıklayamadığınız şeyi teslim etmenizi yasaklıyor). Bu yüzden dağılım "kim yazdı?" değil, "kim sahiplenip anlatacak?" sorusuna göre yapıldı.

Kural, ürünün içindekiyle aynı: **her parçada tek hesap veren.** Yanındaki kişi yedeğidir; o gün gelemeyen olursa o anlatır.

| Üye | Hesabını verdiği bölüm | Haftalar | Dosyaları | Sunumda gösterdiği ekran | Kendi commit'i için iş | Yedeği |
| --- | --- | --- | --- | --- | --- | --- |
| Üye 1 `[ad]` | İşveren tarafı ve insan kararı | H8, H12 | `js/okuma.js`, `js/sozluk.js`, `js/ekran/isveren.js`, `js/atolye.js`, `js/ekran/kendi.js` | İlan, başvurular, karar | Kapanışta 3 mü 16 mı: seçilen sayıyı `js/esik.js` içine yazmak | Üye 2 |
| Üye 2 `[ad]` | Aday, şeffaflık ve itiraz | H1, H10 | `js/ekran/aday.js`, `js/ekran/basvuran.js`, `js/gizleme.js`, `js/ekran/model.js` | Adayın durumu, itiraz, açıklama | Kullanıcı testinin notlarını `docs/kullanici-testi.md` dosyasına yazmak | Üye 3 |
| Üye 3 `[ad]` | Veri: kalite, metadata, hazırlama | H2, H3, H4, H7 | `js/yetenek.js`, `js/katalog.js`, `js/kalite.js`, `js/hazirlik.js`, `veri/` | Metadata, veri kalitesi | İş sözlüğündeki bir tanımı kendi sözüyle düzeltmek (`js/kart.js`) | Üye 4 |
| Üye 4 `[ad]` | Yönetişim: RACI, AB Yasası, KVKK, riskler | H5, H6, H12 | `js/raci.js`, `js/ekran/ik.js`, `js/uyum.js`, `js/risk.js` | RACI, AB Yasası, KVKK | Risk haritasındaki yerleri onaylamak ya da değiştirmek (`js/risk.js`) | Üye 5 |
| Üye 5 `[ad]` | Teknik: hat, güvenlik, izleme, adillik ölçümü | H6, H9, H11, H13 | `js/olcum.js`, `js/ders.js`, `js/guvenlik.js`, `js/model.js`, `testler/` | Veri hattı, güvenlik denemesi, adillik | README'nin başına yayımlanan bağlantıyı eklemek | Üye 1 |

## Birlikte yapılacaklar

| İş | Hesap veren | Ne zaman? |
| --- | --- | --- |
| İki kişilik kullanıcı testi, 10'ar dakika | Üye 2 | Teslimden önce, ilk iş |
| 27 kararın onayı (`docs/kararlar.md`) | Üye 4 | Testten sonra |
| Günlüğün son sütunu, herkes kendi kayıtlarını | Üye 1 | Testten sonra |
| GitHub deposu ve Pages | Üye 5 | Her üye commit atabilsin diye ilk gün |
| Saatle prova | Üye 1 | Sunumdan bir gün önce |

## Herkesin yanıtlayabilmesi gereken üç soru

1. Sizin dosyanız ne yapar? (`docs/kod-rehberi.md` içinde iki cümle)
2. O bölümdeki kararı neden böyle verdiniz, neyi elediniz? (`docs/kararlar.md`)
3. Yapay zeka orada nerede yanıldı? (`docs/yz-gunlugu.md`)
