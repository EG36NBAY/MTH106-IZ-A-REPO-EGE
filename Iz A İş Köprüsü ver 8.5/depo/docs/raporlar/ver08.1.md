# ver08.1 raporu · Kenar bölmesi ve herkesin kendi ekranı

**25.12.2026** · ver8 olduğu gibi duruyor (dosyası bayt bayt aynı); bu sürüm onun ayrı bir kopyası.

## Ne değişti?

- **Kenar bölmesi:** üç katman hep solda. Tuşa basınca o kişinin kendi masası açılıyor: yüzü, neyden hesap verdiği, kendi sekmeleri. Telefonda üstteki çubuktan açılıyor.
- **Bekleyen iş sayıları:** bir kişinin işi bitince sıradakinin yanında sayı beliriyor. Sayılar durumdan hesaplanıyor.
- **Köprü girişi:** sarı yol sistemin işi, mavi ayaklar hesap veren insanlar. Bariyer sıralamanın gerçek durumunu gösteriyor.
- **Görünüm:** İşKöprüsü ve Karaçam logoları, 84 simge, yedi yüz, dosya türü rozetleri. İlan ve özgeçmiş kâğıt gibi, geri kalanı ürün gibi duruyor.
- **Yetki görünür:** rolün göremeyeceği sekme kilitli.

## Hangi hoca kuralı?

- H6 s.7: herkes yalnız işine gerekeni görür; kapalı sekme kilitli.
- H5 s.10: her masada tek hesap veren yazıyor.
- ver8'deki 59 kuralın kanıtları yerinde; test hepsini yeniden aradı.

## Test

105 test geçti (8'i yeni). Ana senaryo ve altı kişinin bütün sekmeleri 1366 ve 360 pikselde gezildi: hata ve yana taşma yok.

## Ne eksik?

- Kişilerin kendi istatistik panelleri yok; 08.2'de geliyor.
- "Teknik ekip" henüz bir kişi değil; 08.2'de Veri Emanetçisi olarak geliyor (H5 s.6–7).
- Kullanıcı testi yapılmadı, kararlar grup onayı bekliyor.

## Nerede yanıldım?

- Telefonda kilitli sekmesi olan üç kişide sayfa yana taşıyordu. Senaryoyu gerçek tıklamalarla oynatınca çıktı, düzelttim.

**Commit mesajı:** `feat: kenar bölmesi, kişilerin kendi ekranları ve bekleyen işler`
