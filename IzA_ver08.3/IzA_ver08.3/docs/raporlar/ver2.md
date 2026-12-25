# ver2 raporu · Veri ve kurallar

**Prompt 2 · 24.12.2026**

## Ne değişti?

Ürünün içi çalışıyor. Ekranlar hâlâ iskelet; denemek için giriş sayfasındaki **Kuralları dene** bağlantısına girin.

- **1.209 sentetik başvuru** (1.200 kişi, 9'u iki kez başvurmuş). Sistem bunları dört gruba ayırıyor: önce bakılacaklar 201, emin olamadıklarımız 116, kanıt bulamadıklarımız 818, okuyamadıklarımız 65.
- **Puan yok.** Grup, üç gerekli ölçütün özgeçmişte yazıp yazmadığına bakıyor. Her sonuç, dayandığı cümleyi gösteriyor.
- **Gizleme:** Metne konan 1.753 kişisel izin hepsi kapanıyor. Ama bu, kendi ürettiğimiz veriyle ölçüldü; gerçek özgeçmişlerde daha düşük çıkar.

## Ana senaryonun dayandığı bulgu

Kadın ve erkek adayların gerçek uygunluk oranı aynı: %28. Sistem cinsiyete hiç bakmıyor. Yine de kadınları erkeklerin 0,77 katı oranında öne çıkarıyor; dersteki alarm sınırı 0,80 (H9 s.11). Neden: "Bilgisayar İşletmenliği" kursu yazanları Excel biliyor saymıyor, bunu da çoğunlukla kadınlar yazıyor. İfade sözlüğe girince oran 1,04 oluyor.

## Hangi hoca kuralı karşılandı?

Dolaylı değişkenler (H9 s.7), tıklamadan öğrenmemek (H7 s.9), eksik bilgiyi "bilinmiyor" saymak (H7 s.6), gizli talimatı uygulamamak (H6 s.14), karar kaydı alanları (H10 s.8), sentetik verinin yazılması (H7 s.14).

## Test

39 test geçti. Kurallardan önce 24'ü başarısızdı; listesi `docs/test-kaniti.md` içinde.

## Ne eksik?

- Yazıyla yazılmış telefon ("sıfır beş yüz…") gizlenmiyor.
- Sistem uygun olmayan hiç kimseyi öne çıkarmıyor. Bu başarı değil, sentetik verinin fazla temiz olmasının sonucu.

## Nerede yanıldım?

İlk veride iki yıllık işler 20 ay çıkıyordu, bu yüzden uygun adayların yalnız dörtte biri öne geçiyordu. Bütün testler geçiyordu; hatayı grup sayılarına bakınca gördüm.

**Commit mesajı:** `feat: sentetik veri, okuma ve gruplama kuralları, testler`
