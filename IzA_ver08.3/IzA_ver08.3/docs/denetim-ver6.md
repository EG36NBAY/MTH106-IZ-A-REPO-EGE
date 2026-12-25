# ver6 denetimi

Yapay zekanın kendi denetimidir. **Kullanıcı testi değildir**; gerçek kişilerin ne yaşayacağını göstermez.

Ürün üç gözle baştan sona kullanıldı: acelesi olan bir insan kaynakları uzmanı (İK), olumsuz yanıt almış bir aday (A), kuşkucu bir denetçi (D). Ayrıca 3.000 rastgele tıklama ve erişilebilirlik taraması (axe-core) yapıldı.

## Bulgular, önem sırasıyla

| No | Kim fark etti? | Bulgu | Düzeltme |
| --- | --- | --- | --- |
| B1 | D | "Kuralları dene" sayfası her başvuruyu rol sormadan ve kayda yazmadan açıyordu. Kayıt sayfası kapalı olan Veri Gözetmeni buradan bakabilirdi | Sayfa artık gerçek başvuru açmıyor, yalnız sizin yazdığınız metni okuyor |
| B2 | D | Üç kişilik kontrolün ne kadar zayıf olduğu hiçbir yerde yazmıyordu | Olasılığı "Derine in" katmanında hesaplanıp yazılıyor. Sayı grup kararı bekliyor |
| B3 | A | "Başvuruma bir insan baksın" diyen adaya "Haklıydınız, düzelttik", işverene "Hata sistemdeydi" deniyordu. İkisi de yanlıştı | İstek ayrı ele alınıyor, reddedilemiyor |
| B4 | D | Sıralama açıldıktan sonra ilana "genç ve dinamik" geri yazılabiliyordu | Sıralama kendiliğinden kapanıyor |
| B5 | D | Sistem durdurulmuşken "İlanı kapat" sayfası sistemin okumasını göstermeye devam ediyordu | O sayfada da gizleniyor |
| B6 | İK | "Görüşme" hem ölçütün hem iş görüşmesinin adıydı: "Görüşme yazıyor", "Görüşmeye çağır" | Ölçütün adı "Müşteri iletişimi" oldu |
| B7 | İK | Başvurudan listeye dönünce liste başa sarıyordu | Aynı yere dönüyor |
| B8 | İK | "Yaptıklarımı sil" tek dokunuşla her şeyi siliyordu; canlı demoda tehlikeli | Önce soruyor |
| B9 | D | Sıralama hiç açılmamışken "Sıralama çalışıyor" yazıyordu | Doğru durum yazıyor |
| B10 | İK | Sözlük işi beklerken başlık "Bekleyen itiraz yok" diyordu | Başlık bekleyen işi söylüyor |
| B11 | A | Karar geri alındıktan sonra o karara itiraz gönderilebiliyordu | Gönderilemiyor |
| B12 | hepsi | "%52'i", "%74'i" gibi yanlış ekler | Ek, sayının okunuşuna göre yazılıyor |
| B13 | tarama | Kaydırılan tablolara klavyeyle ulaşılamıyor, bazı başlıklar sıra atlıyordu | Düzeltildi, taramada ihlal kalmadı |
| B14 | tarama | 320 piksel genişlikte bir satır taşıyordu | Düzeltildi |
| B15 | D | Kayıttaki saatlerin gerçek olmadığı yazmıyordu | "Demo saati" açıklaması eklendi |

On bulgu için, düzeltmeden önce başarısız olan bir test yazıldı: `testler/denetim.test.js`.

## Düzeltilemeyenler

`docs/bilinen-sinirlar.md` içinde.
