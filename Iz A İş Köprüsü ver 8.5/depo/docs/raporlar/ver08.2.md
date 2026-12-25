# ver08.2 raporu · Herkesin canlı paneli

**25.12.2026** · ver8 olduğu gibi duruyor.

## Ne değişti?

- **İki yeni kişi:** Teknik Ekip (H5'teki Veri Emanetçisi) ve Veri Sahibi. Kararların beşinde hesap veren Veri Sahibi'ydi ama ekranı yoktu.
- **Sekiz panel:** hepsindeki sayılar 1.209 başvurudan ve olay kaydından o anda hesaplanıyor. Uydurma sayı yok, ölçülmeyenin yerinde "ölçülmedi" yazıyor (yeni karar U8).
- **Gerçekten çalışan düğmeler:**
  - Veri Sahibi izni kaldırınca gruplar gizleniyor, işveren geliş sırasıyla devam ediyor.
  - Kapalı kayıt için erişim isteniyor; izin çıkarsa yalnız o kayıt açılıyor.
  - Teknik Ekip yedi adımlı hattı çalıştırıyor, süreler o cihazda ölçülüyor.
  - Denetçi sekiz soruyu kayıtların üzerinde çalıştırıyor.
  - Risk ve Uyum farkın kaynağını arıyor: kaçırılan 72 uygun kadının 46'sında sorun Excel ölçütü.

## Hangi hoca kuralı?

- H3 s.14 ve Yönerge Bölüm 3: yedi kalite ölçüsü; eşik, eylem, tek hesap veren, kaynağında mı akışta mı.
- H5 s.6–7 ve s.16: dört temel rol, süreli kullanım izni, emanetçi karar vermez.
- H6 s.7–8: amaçla ve tek kayıtla sınırlı erişim, erişim kaydı.
- H9 s.9–11: iki grubun karışıklık matrisi ve üç adillik ölçüsü.

## Test

120 test geçti (15'i yeni). Ana senaryo ve sekiz kişinin bütün sekmeleri 1366 ve 360 pikselde gezildi: hata ve yana taşma yok.

## Ne eksik?

- İş devri ekranda adım adım izlenemiyor; 08.3'te geliyor.
- Veri sözleşmesi, katalog, RACI ve AB Yasası ekranları yok; 08.4'te geliyor.
- Eşiklerin çoğu varsayım; grup onayı bekliyor.

## Nerede yanıldım?

- Gün grafiğinde uzun sütunlar aynı boyda kesiliyordu. Test yakalamadı, görüntüye bakınca gördüm.
- "Sıra Nermin Hanım'da" satırı adayın adını ekibe gösteriyordu; sızıntı testi yakaladı.

**Commit mesajı:** `feat: sekiz kişinin canlı paneli, veri izinleri, erişim istekleri ve veri hattı`
