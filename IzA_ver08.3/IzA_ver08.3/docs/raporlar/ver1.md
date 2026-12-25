# ver1 raporu · İskelet ve kararlar

**Prompt 1 · 24.12.2026**

## Ne değişti?

Sıfırdan yeni depo. Üç yolculuk, 14 boş ekran: her ekranda yanıtladığı soru, üç katmanda ne olacağı ve bağlı olduğu karar yazıyor. Tasarım ve veri henüz yok.

- `AGENTS.md`: bundan sonraki her adımın ortak kuralları. VS Code ya da Cursor'daki asistan da bunu okur.
- `docs/hoca-kurallari.md`: yönerge ve slaytlardan 59 kural, hepsinin kaynağı yazılı.
- `docs/kararlar.md`: 18 karar, 6 varsayım, iki eski karar listesi arasındaki 5 fark.
- `docs/ekran-akisi.md`: ana senaryo ve ekran haritası.

## Hangi hoca kuralı karşılandı?

En az 6 ekran (Bölüm 5), ekran akışı diyagramı (Bölüm 5), her kararda tek hesap veren (H5 s.10), elenen seçeneklerin yazılması (Bölüm 4).

## Test

4 test geçti. 14 ekran bilgisayar ve 360 piksel telefon genişliğinde düğmelerle gezildi, hata ve taşma yok.

## Ne eksik?

- Kararlar grup onayı bekliyor; beklemeden devam ettim.
- Yönetişim Dosyası'nın PDF'i bende yok. Kararları bugün onayladığın Vaka B kayıtlarından aldım.

## Nerede yanıldım?

Bu adımda yakaladığım bir hata yok. Günlüğün ilk satırında bugünkü eski hata var: İz A ile Vaka B'yi karıştıran paket.

## Onayını bekleyen beş karar

1. **U1 · Puan yok, dört grup var.** Vakadaki "uygunluk skoru" ve "ilk 50" yerine geçiyor. En büyük değişiklik bu.
2. **K3 · Geride kalanlardan üç kişiye bakılmadan ilan kapanmaz.** "Üç" sayısı bizim varsayımımız.
3. **K12 · Bir kişi durdurur, iki kişi açar.** 17 Aralık listesinde otomatik durdurma vardı; kaldırdım.
4. **U3 · Aday adı görüşmeye çağrılınca açılır.** İşverenler buna direnebilir.
5. **U2 · Aynı gruptakilerin sırası her gün karıştırılır.** Slaytta yok, bizim fikrimiz.

**Commit mesajı:** `docs: ortak kurallar, kararlar ve tıklanabilir iskelet`
