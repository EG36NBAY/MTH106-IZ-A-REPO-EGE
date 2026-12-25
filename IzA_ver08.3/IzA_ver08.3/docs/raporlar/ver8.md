# ver8 raporu · Teslim belgeleri ve son denetim

**Prompt 8 · 25.12.2026**

## Ne değişti?

- **Eşleme tablosu:** 14 ekran, her biri bir bulguya, karara ve öğeye bağlı.
- **Tasarım gerekçesi:** 2 sayfa PDF. Kullanıcı testi bölümü sarıyla "eksik" yazıyor.
- **README:** çalıştırma, GitHub'a yükleme, Pages, sınırlar, kaynaklar ve lisanslar.
- **Sunum soruları:** 10 soru, kısa yanıt ve gösterilecek ekran.
- **Demo yedeği:** ana senaryonun ekran görüntüleri.

## Son denetim: 59 kural

| ✓ var | ≈ kısmen | ✗ yok |
| --- | --- | --- |
| 45 | 11 | 3 |

Her ✓ için kanıtın yerini yazdım; bir test o kanıtı gerçekten arıyor. **✗ olan üçü:** kullanıcı testi, testten öğrenilenlerin uygulanması, IDE'de üyelerin commit'leri. Üçü de sizde.

## Bölüm 5'in altı teslimi

Prototip ✓ · Ekran akışı ✓ · Eşleme tablosu ✓ · Git deposu ≈ (GitHub'da değil) · Gerekçe ≈ (test bölümü boş) · Kullanıcı testi ✗

Günlük: 16 kayıt (en az 12), 6 yanılma (en az 3). "Ne öğrendik?" sütunu boş.

## Test

97 test geçti. ZIP boş bir klasörde README'deki adımlarla açıldı ve ana senaryo sonuna kadar oynatıldı.

## Nerede yanıldım?

- Hiç açılmamış başvuruya karar verilebiliyordu. Ekranda yolu yoktu ama kural izin veriyordu; düzelttim.
- %99 sınırının bizim varsayımımız olduğu yazmıyordu.
- Kod rehberinde 19 dosya eksikti, oysa "her dosya anlatılıyor" demiştim.

**Siz ne yapacaksınız?** `docs/teslim-kontrol.md`, önem sırasıyla dokuz iş.

**Commit mesajı:** `docs: teslim belgeleri ve kanıtlı son denetim`
