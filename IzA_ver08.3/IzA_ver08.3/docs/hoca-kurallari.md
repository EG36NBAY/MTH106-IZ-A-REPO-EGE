# Hocanın kuralları

Yönergenin ve H1–H13 slaytlarının bu üründen istedikleri. "H8 s.19", Hafta 8 slaytlarının 19. sayfası demektir. Kaynağı gösterilemeyen kural yazılmadı.

## Son denetim

**✓** var · **≈** kısmen · **✗** yok (işaretler H13 s.9'daki gibi). ✓ yalnız kanıtı ekranda, testte ya da dosyada görülen kurala verildi. `testler/son-denetim.test.js` gösterilen her kanıtı arar; biri kaybolursa test düşer. Denetimi yapay zeka yaptı, grubun da göz gezdirmesi gerekir.

<!-- sayim:bas -->
|  | ✓ var | ≈ kısmen | ✗ yok | Toplam |
| --- | --- | --- | --- | --- |
| Yönerge | 12 | 6 | 3 | 21 |
| Slaytlar | 33 | 5 | 0 | 38 |
| Hepsi | 45 | 11 | 3 | 59 |
<!-- sayim:son -->

## Yönergeden

<!-- yonerge:bas -->
| No | Kural | Kaynak | Durum | Kanıt | Nerede? |
| --- | --- | --- | --- | --- | --- |
| Y1 | Çalışan, tıklanabilir prototip; en az 6 ekran | Bölüm 5 | ✓ | 14 ekran; ana senaryo tarayıcıda baştan sona oynatıldı | `testler/yonetisim.test.js`, `docs/ekran-akisi.md` |
| Y2 | Bağlantı ya da yerel çalıştırma talimatı | Bölüm 5 | ✓ | Yerel talimat boş bir klasörde denendi. Yayımlanmış bağlantı henüz yok, yönerge ikisinden birini istiyor | `README.md` |
| Y3 | Git deposunda kod, README ve sentetik veri | Bölüm 5 | ✓ | Kod, README ve sentetik veri aynı depoda | `README.md`, `veri/basvurular.js`, `js/okuma.js` |
| Y4 | Prototip IDE içinde yapay zeka asistanıyla geliştirilir, son ürün depoda yaşar | Bölüm 5 | ✗ | Depo var ama IDE'de çalışılmadı; geçmişte yalnız Claude'un commit'leri var, üyelerinki yok | yok |
| Y5 | Ekran akışı diyagramı | Bölüm 5 | ✓ | Kodla yazılmış akış diyagramı ve 14 ekranlık tablo | `docs/ekran-akisi.md` |
| Y6 | Yönetişim–Ekran Eşleme Tablosu | Bölüm 5 | ✓ | Her ekranın bulgusu, Dosya bölümü, kararı ve öğesi yazılı | `docs/esleme-tablosu.md`, `testler/yonetisim.test.js` |
| Y7 | Kullanıcı testi: en az iki kişi, 10'ar dakika | Bölüm 5 | ✗ | Test yapılmadı. Görevler, süre tutan sayfa ve boş belge hazır | yok |
| Y8 | Tasarım gerekçesi, en fazla 2 sayfa | Bölüm 5 | ≈ | 2 sayfa, PDF'i var. Kullanıcı testi paragrafı boş, çünkü test yapılmadı | `docs/tasarim-gerekcesi.md`, `docs/tasarim-gerekcesi.pdf` |
| Y9 | Sekiz yönetişim öğesinden en az beşi | Bölüm 5 | ✓ | Sekiz öğenin sekizi de var | `testler/yonetisim.test.js`, `docs/esleme-tablosu.md` |
| Y10 | Gerçek kişisel veri yok; sentetik verinin üretimi README'de | Bölüm 7 | ✓ | Bütün veri üretilmiş; betik ve tohum sayısı depoda | `testler/kurallar.test.js`, `araclar/veri-uret.js` |
| Y11 | Staj ya da iş yerinden veri, kod, belge yok | Bölüm 7 | ≈ | Depoda böyle bir belge kullanılmadı. Beyanı grup vermeli | `README.md` |
| Y12 | Açıklayamadığımız satırı teslim etmeyiz | Bölüm 7 | ≈ | Her dosya iki cümleyle anlatılıyor. Üyelerin anlatabildiği denenmedi | `testler/son-denetim.test.js`, `docs/kod-rehberi.md` |
| Y13 | Kaynak gösterilir, lisansa uyulur | Bölüm 7, 10 | ✓ | Kaynak ve lisans tablosu README'de, yazı tipinin lisansı depoda | `README.md`, `css/YAZITIPI-LISANS.txt` |
| Y14 | Günlükte en az 12 kayıt, en az 3'ü yapay zekanın yanıldığı an | Bölüm 7 | ≈ | Kayıt ve yanılma sayısı yeterli. "Ne öğrendik?" sütununu grup dolduracak | `docs/yz-gunlugu.md` |
| Y15 | Model eğitilmez; sabit kural ya da sahte çıktı yeter | Bölüm 1, 10 | ✓ | Sabit kural; ekranda "eğitilmiş model değil" yazıyor | ekran: Sistem kartı, `js/okuma.js` |
| Y16 | Eksik bilgi varsayımla tamamlanır ve yazılır | Bölüm 3, 10 | ✓ | Dokuz varsayım, nedenleriyle | `docs/kararlar.md`, `testler/denetim.test.js` |
| Y17 | Her önemli öğe Dosya'daki bir karara bağlanır (12 puan) | Bölüm 9 | ≈ | Bağsız öğe yok; hepsi K1–K12 ya da U1–U6'ya bağlı. Grubun teslim edeceği Dosya ile karşılaştırılmadı | `testler/ekip.test.js` |
| Y18 | Talimatla sorunsuz çalışır, ana senaryo izlenir (10 puan) | Bölüm 9 | ✓ | Ana senaryo iki ekran boyutunda hatasız oynatıldı | `docs/test-kaniti.md`, `docs/demo.md` |
| Y19 | Kullanıcı testinden öğrenilenler uygulanır (8 puan) | Bölüm 9 | ✗ | Test yapılmadığı için uygulanan bir şey de yok | yok |
| Y20 | "Neyi yapmayacağız ve neden?" sorusu da yanıtlanır | Bölüm 4 | ✓ | 18 kararın her birinde elenen seçenek ve nedeni var | `testler/yonetisim.test.js`, ekran: Kararlarımız |
| Y21 | 8 dakika sunum, canlı demo | Bölüm 8 | ≈ | Demo sırası yazılı. Süre tutulmadı, prova yapılmadı | `docs/demo.md` |
<!-- yonerge:son -->

## Slaytlardan

<!-- slayt:bas -->
| No | Kural | Kaynak | Durum | Kanıt | Nerede? |
| --- | --- | --- | --- | --- | --- |
| H1-1 | Bir hata olduğunda "model mi, veri mi?" sorusu yanıtlanabilir | H1 s.4 | ✓ | Kayıtta kural, sözlük ve veri sürümü ayrı yazıyor; eski karar o günkü sözlükle yeniden kuruluyor | ekran: Karar kaydı, `testler/ekip.test.js` |
| H1-2 | İtiraz modele değil insana yapılır; karşılayan Model Sahibi'dir | H1 s.16 | ✓ | İtirazı kimin okuyacağı adıyla yazıyor | ekran: İtiraz et, `testler/ekip.test.js` |
| H2-1 | Aynı kişi ya da kurum için tek doğru kayıt olur | H2 s.11 | ✓ | Dokuz mükerrer başvuru birleşti, okul adının her yazımı tanınıyor | `testler/kurallar.test.js`, ekran: Başvurular |
| H2-2 | Soyağacı geriye ve ileriye okunur | H2 s.15 | ✓ | Yol iki yöne okunuyor; sözlük değişince etkilenen başvurular sayılıyor | ekran: Sistem kartı, `testler/ekip.test.js` |
| H3-1 | Boş alan görülünce "kimin verisi eksik?" sorulur | H3 s.8 | ✓ | Okunamayan dosya yaş grubuna göre gösteriliyor | ekran: Göstergeler |
| H3-2 | Her ölçümün eşiği, eylemi ve sahibi vardır | H3 s.14 | ✓ | Sekiz göstergenin her birinde sınır, eylem ve hesap veren var | `testler/ekip.test.js` |
| H3-3 | Sorun kaynağında düzeltilir | H3 s.17 | ✓ | İfade düzelmeden sıralama açılmıyor, geri yazılırsa kapanıyor | `testler/kurallar.test.js`, `testler/denetim.test.js` |
| H4-1 | Kritik terimin tek tanımı ve sahibi vardır | H4 s.8 | ✓ | İş sözlüğünde her terimin tanımı ve sahibi var | ekran: Sistem kartı |
| H4-2 | Beş soru beş dakikada yanıtlanır | H4 s.17 | ✓ | Beş sorunun yanıtı tek sayfada | ekran: Sistem kartı, `testler/ekip.test.js` |
| H5-1 | Her işte tek hesap veren vardır | H5 s.10 | ✓ | Her kararda tek hesap veren | `testler/yonetisim.test.js` |
| H5-2 | Canlıya alma, durdurma ve itiraz Model Sahibi'nindir | H5 s.8 | ✓ | Yayımlama, durdurma ve itiraz yanıtı başka rolde çalışmıyor | `testler/ekip.test.js` |
| H6-1 | En az yetki, görev ayrılığı, erişim kaydı | H6 s.7 | ≈ | Üçü de işliyor ama yalnız tarayıcıda; gerçek yetki sunucuda denetlenmeli | `testler/ekip.test.js`, `README.md` |
| H6-2 | Sistem, kullanan kişinin yetkisini aşmaz | H6 s.8 | ✓ | Kapalı bilgi hiçbir katmanda çıkmıyor (1.200 başvuruda denendi) | `testler/ekranlar.test.js` |
| H6-3 | Takma ad anonim değildir | H6 s.9 | ✓ | "Anonim midir? Hayır" diye açıkça yazıyor | ekran: Başvurmadan önce, `testler/aday.test.js` |
| H6-4 | Amaç, ölçülülük ve süre açıkça söylenir | H6 s.11 | ≈ | Amaç ve kullanılmayan bilgiler yazıyor. Saklama süresi varsayım, metin hukuk onayı bekleyen taslak | ekran: Başvurmadan önce |
| H6-5 | Belgeye gizlenen talimat çalıştırılmaz; çıktıda kişisel veri süzülür | H6 s.14 | ✓ | Gizli talimat uygulanmıyor, işaretleniyor; kişisel bilgi süzülüyor | `testler/kurallar.test.js` |
| H7-1 | Eksik değer tahminle doldurulmaz, "bilinmiyor" diye işaretlenir | H7 s.6 | ✓ | Okunamayan dosya ayrı grupta, kısa süre "emin değiliz" | `testler/kurallar.test.js`, ekran: Başvurular |
| H7-2 | Etiketin neyi ölçtüğü sorulur; tıklama etiket olmaz | H7 s.9 | ✓ | Tıklama kullanılmıyor, nedeni kartta | ekran: Sistem kartı, `testler/kurallar.test.js` |
| H7-3 | Kimin eksik temsil edildiği yazılır | H7 s.12 | ✓ | Dağılım veriden sayılıyor: 45 yaş üstü az ve daha sık okunamıyor | `README.md` |
| H7-4 | Sentetik verinin oranı ve yöntemi yazılır, veri etiketlenir | H7 s.14 | ✓ | %100 sentetik, yöntemi yazılı, her kayıt etiketli | `README.md`, `testler/kurallar.test.js` |
| H8-1 | Sistem kartında sekiz bölüm vardır; en değerlisi sınırlardır | H8 s.10 | ✓ | Sekiz bölüm var, kart sınırlarla başlıyor | `testler/ekip.test.js`, ekran: Sistem kartı |
| H8-2 | Açıklama kişiye göre değişir | H8 s.14 | ✓ | Aynı karar aday, işveren ve denetçi için ayrı anlatılıyor | ekran: Karar kaydı |
| H8-3 | Hiçbir insanın görmediği aday fiilen elenmiştir | H8 s.19 | ≈ | Üç kişiye bakılmadan ilan kapanmıyor, bakılmayana söyleniyor. Ama kontrol zayıf: geride kalan uygun birini %36 olasılıkla yakalıyor | `testler/ekranlar.test.js`, ekran: İlanı kapat |
| H8-4 | Durdurma yetkisi canlıya almadan önce bellidir | H8 s.9 | ≈ | Yetkili ekranda yazıyor, vekili belli değil | ekran: Durdur ve aç, `docs/bilinen-sinirlar.md` |
| H9-1 | Hassas bilgiyi silmek yetmez; dolaylı izler de taşır | H9 s.7 | ≈ | Kullanılmayan alanlar değişince grup değişmiyor. İşyeri adları gizlenmiyor, iz taşıyabilir | `testler/kurallar.test.js`, `docs/bilinen-sinirlar.md` |
| H9-2 | Etki oranı 0,8'in altındaysa inceleme başlar; hüküm değildir | H9 s.11 | ✓ | Oran veriden hesaplanıyor, "suçlama değil, alarm" yazıyor | ekran: Göstergeler, `testler/kurallar.test.js` |
| H9-3 | İşe alımda etki oranı ve eşit fırsat birlikte izlenir | H9 s.13 | ✓ | İki ölçü de panelde | ekran: Göstergeler |
| H9-4 | Ölçüyü ve eşiği Risk ve Uyum sahiplenir | H9 s.15 | ✓ | Adillik göstergelerinde hesap veren Risk ve Uyum | ekran: Göstergeler |
| H10-1 | Yerel ve genel açıklama ayrı soruları yanıtlar | H10 s.4 | ✓ | Tek kararın nedeni kayıtta, sistemin bütünü kartta | ekran: Karar kaydı |
| H10-2 | Dil modelinin yazdığı metin kararın nedeni sayılmaz | H10 s.7 | ✓ | Özetin yanında "Kararın nedeni değildir" yazıyor | ekran: Başvuru sayfası, `testler/kurallar.test.js` |
| H10-3 | Karar kaydında no, tarih, sürümler, neden, insan kararı ve itiraz durumu olur | H10 s.8 | ✓ | Altı alan da kayıtta | `testler/kurallar.test.js` |
| H11-1 | PSI 0,10 ve 0,25 eşikleriyle izlenir | H11 s.7 | ✓ | PSI hesaplanıyor (0,19), iki sınırda ne yapılacağı yazıyor | ekran: Göstergeler, `testler/kurallar.test.js` |
| H11-2 | Yeni sürüm yeni onay ister; adillik ölçümü şarttır | H11 s.7 | ✓ | Ölçüme bakılmadan yayımlanamıyor | `testler/ekip.test.js` |
| H11-3 | Olay beş adımda yönetilir | H11 s.8 | ✓ | Beş adım sırayla ilerliyor | `testler/ekip.test.js` |
| H12-1 | İşe alım yüksek risklidir | H12 s.4 | ✓ | Kartta "Yüksek" ve gerekçesi var | ekran: Sistem kartı |
| H12-2 | İnsan anlayabilir, müdahale edebilir, durdurabilir | H12 s.5 | ✓ | Neden görülüyor, karar değiştiriliyor, sistem durduruluyor | ekran: Başvuru sayfası, `testler/kurallar.test.js`, `testler/ekip.test.js` |
| H12-3 | Kişi bir yapay zekayla karşı karşıya olduğunu bilir | H12 s.6 | ✓ | Bildirim iki ekranın da ilk katmanında | `testler/aday.test.js`, ekran: Başvuru sayfası |
| H13-1 | Kullanım sınırı yazılıdır | H13 s.8 | ✓ | Dört kullanım dışı alan yazılı | ekran: Sistem kartı |
<!-- slayt:son -->
