# Ortak kurallar

Bu depoda çalışan her yapay zeka asistanı ve her grup üyesi bu kurallara uyar.

**Proje:** MTH106 dönem projesi, İz A (Yönerge Bölüm 5), Vaka B · İşKöprüsü. Bu depo yalnız İz A teslimidir. Vaka B'nin Yönetişim Dosyası ayrı teslim edilir; buradaki ekranlar onun kararlarına bağlanır.

## Hocanın kuralları

- Her önemli ekran öğesi bir karara, her karar bir slayta ya da yönerge maddesine bağlanır. Kaynağı yoksa "varsayım" diye yazılır.
- Her işte tek hesap veren (A) vardır (H5 s.10).

## Üç katman

| Katman | Yanıtladığı soru | İçinde ne var? |
| --- | --- | --- |
| Bakış | Sonuç ne, şimdi ne yapabilirim? | Tek cümlelik sonuç ve yapılacak iş |
| Neden? | Neden böyle? | En etkili 2–3 neden, eksik bilgi, ne kadar emin olunduğu |
| Derine in | Bunu nasıl doğrularım? | Hesap, veri kaynağı ve tarihi, kural, sürüm, karar no, hesap veren, slayt |

- Yapay zeka bildirimi, belirsizlik, insan onayı ve itiraz yolu hep ilk katmandadır.
- Derine inmek yetki artırmaz: herkes yalnız rolünün görebileceğini görür (H6 s.7-8).

## Kişiler

- Ürün üç katmandır; her kişinin kenar bölmesinde bir tuşu ve kendi ekranları vardır.
- Ekrandaki sayı ya uygulamanın kendi verisinden hesaplanır ya da yanında "varsayım" yazar. Sayı uydurulmaz.
- Renkler: sarı sistem, mavi insan, lacivert-siyah yönetişim, petrol yeşili teknik. Renk tek başına anlam taşımaz.

## Dil

- Günlük Türkçe, "siz" dili. Teknik terim ilk katmanda günlük karşılığıyla, derin katmanda gerçek adı ve tanımıyla geçer. Konuyu basitleştirme, sırala.

## Dürüstlük

- Bütün veri sentetik, "model" sabit kural; ikisi de ekranda yazar.
- Ölçülmeyene "ölçülmedi" de. Sonuç, kullanıcı yorumu ya da hata uydurma.

## Sürüm kuralı (her promptun sonunda)

1. Önceki sürümün üstüne yazma. Testleri çalıştır, ana senaryoyu masaüstü ve telefon boyutunda tarayıcıda oyna.
2. Üç dosya gönder (08'den sonra N: 08.1, 08.2 …): `IzA_verN.zip` (bütün depo), `IzA_verN.html` (çift tıklayınca açılan tek dosya), `IzA_verN_rapor.md` (en fazla 1 sayfa: ne değişti, hangi hoca kuralı karşılandı, test sonucu, ne eksik, nerede yanıldın, commit mesajı).
3. `docs/yz-gunlugu.md` dosyasına satır ekle: Tarih | Araç | Ne istedik? | Ne üretti? | Ne yaptık ve ne öğrendik? Promptun tam metnini de yaz, son sütunu gruba bırak.
4. Dur ve sonraki promptu bekle.

## Kod düzeni

- Düz HTML, CSS ve JavaScript. Kurulum ve internet gerektirmez; `index.html` çift tıklanınca açılır.
- Kişiler, katmanlar, kararlar, ekranlar ve öğe bağları yalnız `js/yonetisim.js` içinde değişir. Belgelerdeki tablolar oradan üretilir (`npm run belge`).
- Yeni kural yazmadan önce başarısız olan testi göster.
