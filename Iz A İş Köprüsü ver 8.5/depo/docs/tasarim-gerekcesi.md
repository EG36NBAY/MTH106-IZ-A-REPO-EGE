# Tasarım gerekçesi

İşKöprüsü ön sıralama · MTH106 İz A · Vaka B

Sistem başvuruları okur ve işverene önce kime bakacağını önerir. Kararı insan verir; aday nedenini okur ve itiraz edebilir.

## 1. Neden üç katman?

İki istek çatışıyordu: ekran kolay olsun, ama isteyen sonuna kadar inebilsin. Her şeyi ilk ekrana koyarsak kimse okumaz. Ayrı bir "teknik bilgi" sayfası açarsak kimse gitmez. Bu yüzden ayrıntı, ait olduğu sonucun hemen altında duruyor.

| Katman | Yanıtladığı soru | Örnek: Aday 0417 |
| --- | --- | --- |
| Bakış | Ne oldu, ne yapabilirim? | "Excel için bir ifade bulamadım; sormadan 'yok' demeyin." |
| Neden? | Neye dayanıyor? | Özgeçmişteki cümleler, ölçüt ölçüt |
| Derine in | Nasıl bulundu, kim hesap veriyor? | Aranan ifadeler, sürümler, karar no |

İki kural koyduk. Yapay zeka bildirimi, belirsizlik, insan onayı ve itiraz yolu hiçbir zaman alt katmana inmez. Derine inmek yetkiyi büyütmez: kapalı bir bilgi üç katmanda da kapalıdır.

## 2. Sistemin sözü, insanın sözü

Sistemin sözü sarı fosforlu kalemle, insanın sözü mavi tükenmezle gösterilir; kişisel bilgi siyahla kapatılır. Kâğıt üstünde özgeçmiş okuyan herkes bu üç işareti bilir. Renk tek başına kullanılmaz, yanında kimin konuştuğu yazar.

![Başvuru sayfası: sarı işaretler sistemin bulduğu ifadeler, siyah kutular kapatılmış bilgiler, sağda insanın kararı](gorseller/iki-ses.png)

## 3. Bilerek yapmadıklarımız

| Vakada istenen ya da kolay olan | Neden yapmadık? | Yerine ne var? |
| --- | --- | --- |
| Uygunluk skoru | 50. ile 51. kişi arasındaki fark çoğu zaman gürültüdür, puan ise kesin görünür (U1) | Dört grup ve her birinin nedeni |
| İlk 50 listesi | Kimsenin açmadığı liste fiilen rettir (K3) | Geride kalan üç kişiye bakılmadan ilan kapanmaz |
| Eski tıklamalardan öğrenmek | Uygunluğu değil, geçmişteki tercihi ölçer (K4) | İlandaki üç ölçütü arayan açık kurallar |
| "Tarafsız işe alım" sloganı | Kanıtlayamayız (K11) | Ölçüm ve yazılı sınırlar |
| Toplu ret düğmesi | Olumsuz kararı bir insan, gerekçesiyle vermeli (K1) | Tek tek karar |
| Kendiliğinden durma | Durdurmak da bir karardır, sahibi olmalı (K12) | Uyarı ve tek kişilik durdurma yetkisi |

## 4. Tasarımın sınandığı yer: bir itiraz

Nermin Hanım özgeçmişine "Excel" değil, "Bilgisayar İşletmenliği kursu" yazmış. Sistem bu adı tanımıyor, işveren de olumsuz karar veriyor. Aynı kurs 115 başvuruda geçiyor. Sistem cinsiyete hiç bakmadığı hâlde kadın adaylar erkeklerin 0,77 katı oranında öne çıkıyor.

İtiraz haklı bulununca ifade sözlüğe ekleniyor ve oran 1,04 oluyor. Yeni sürüm, bu ölçüme bakılmadan yayımlanamıyor (U6). Düzelten kişi ile yayımlayan kişi de ayrı. Sorunu sentetik veriye biz koyduk (V6); gerçek dünyaya dair bir iddia değildir.

## 5. Kullanıcı testinden ne öğrendik?

**Eksik: test henüz yapılmadı.** Bu bölüm iki gerçek kişinin notlarıyla yazılacak. Bakacağımız üç şey: Kararı insanın verdiği anlaşılıyor mu? "Derine in"i kendiliğinden açan oluyor mu? Sarı ile mavinin farkı görülüyor mu?

## 6. Çözemediklerimiz

- **Üç kişi az.** Geride kalan uygun adaylardan birine rastlama olasılığı %36. %90 için 16 kişiye bakmak gerekir. Sayıya grup karar verecek.
- **Şeffaflığın bedeli var.** Aranan ifadeleri gören biri yalnız doğru sözcükleri yazıp öne çıkabilir. Kararı insan verdiği için bunu kabul ettik.
- **İşyeri adları gizlenmiyor.** "Kadın Kooperatifi" gibi bir ad cinsiyeti ele verebilir.
- **Durdurma yetkisinin vekili yok.** Model Sahibi'ne ulaşılamazsa sistemi kimse durduramaz.
