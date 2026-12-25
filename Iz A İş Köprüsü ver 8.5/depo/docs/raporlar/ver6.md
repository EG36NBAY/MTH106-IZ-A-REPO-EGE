# ver6 raporu · Hata avı ve test hazırlığı

**Prompt 6 · 25.12.2026**

## Ne değişti?

Yeni özellik yok. Ürüne acelesi olan bir işveren, olumsuz yanıt almış bir aday ve kuşkucu bir denetçi gibi baktım; 15 bulgunun hepsini düzelttim. En önemlileri:

1. **Yan kapı:** "Kuralları dene" sayfası bütün başvuruları rol sormadan ve kayda yazmadan açıyordu. Artık yalnız sizin yazdığınız metni okuyor.
2. **Üç kişilik kontrol zayıf:** Geride kalan 999 kişinin 140'ı aslında uygun. Üç kişiye bakınca birine rastlama olasılığı yalnız **%36**. Bunu ekrana yazdım.
3. **Yanlış yanıt:** "Bir insan baksın" diyen adaya "Haklıydınız, düzelttik" deniyordu.
4. **İki anlamlı söz:** "Görüşme" hem ölçüt hem iş görüşmesiydi. Ölçüt "Müşteri iletişimi" oldu.

Tamamı: `docs/denetim-ver6.md`. Bu benim denetimim, kullanıcı testi değil.

## Hazır olanlar

- `docs/test-gorevleri.md`: 10 dakikalık, 5 görevli test ve boş not formu.
- `docs/demo.md`: 2 dakika 45 saniyelik canlı demo sırası.

## Hangi hoca kuralı karşılandı?

En az yetki ve erişim kaydı (H6 s.7), çalışırlık (Bölüm 9), sınırların açıkça yazılması (H8 s.12).

## Test

89 test geçti; 10'u bu bulgular için ve düzeltmeden önce başarısızdı. 3.000 rastgele tıklamada hata yok. Erişilebilirlik taramasında (axe) ihlal yok. 320 piksele kadar taşma yok.

## Grubun kararını bekleyen iki şey

- **Kaç kişiye bakılsın?** Üç yerine **16** kişi olursa olasılık %90'a çıkıyor. Ben 16'yı öneririm; demoda üçte bırakıp nedenini söyleyebilirsiniz.
- **Vekil kim?** Model Sahibi'ne ulaşılamazsa kim durduracak?

## Nerede yanıldım?

Yan kapıyı ben açmıştım. Rolleri kurarken unutmuşum; 79 testin hiçbiri görmedi.

**Commit mesajı:** `fix: denetim bulguları, test görevleri ve demo sırası`
