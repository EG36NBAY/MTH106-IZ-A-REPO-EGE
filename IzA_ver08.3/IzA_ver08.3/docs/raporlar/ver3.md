# ver3 raporu · Tasarım dili ve işveren yolculuğu

**Prompt 3 · 24.12.2026**

## Ne değişti?

İşverenin dört ekranı gerçek ürün gibi çalışıyor.

- **Tasarım fikri:** Sistem özgeçmişi fosforlu kalemle işaretler, insan altına tükenmez kalemle imza atar. Öbür seçenek sohbet eden bir asistandı; ona hak edilmemiş güven doğacağı için elendi. İkisi yan yana: `docs/tasarim-yonleri.html`.
- **İlan:** Sorunlu iki ifade yerinde işaretli, yanında nedeni ve tek dokunuşla düzeltmesi var. Düzelmeden sıralama açılmıyor.
- **Başvurular:** Dört grup yan yana, hepsine aynı kolaylıkla giriliyor.
- **Başvuru sayfası:** Ad, okul ve kişisel bilgiler kapalı; görüşmeye çağırınca açılıyor. Olumsuz karar gerekçe istiyor, "çocukları var" gibi bir gerekçeyi kabul etmiyor.
- **İlanı kapat:** Rastgele üç kişiye bakmadan kapanmıyor. Kaç kişiye hiç bakılmadığını da söylüyor.

## Hangi hoca kuralı karşılandı?

"Neden bu sonuç?" ve kaynağı (öğe 2, 8), insan onayı (öğe 3), belirsizlik (öğe 6), hiçbir insanın görmediği adayın fiilen elenmesi (H8 s.19), sorunu kaynağında düzeltmek (H3 s.17), en az yetki (H6 s.7).

## Test

46 test geçti. Bir test, 1.200 başvuru sayfasının hepsini bütün katmanları açık çizip kişisel bilgi sızıp sızmadığına bakıyor. İşveren yolculuğu bilgisayar ve telefon boyutunda baştan sona oynandı.

## Ne eksik?

- Aday ve ekip ekranları hâlâ iskelet.
- Taranmış dosyayı sistem okuyamadığı için kişisel bilgileri de kapatamıyor. İşveren açmadan önce bunu okuyor, açması kayda geçiyor.

## Nerede yanıldım?

Nermin Hanım'ın işyerine "Kadın Kooperatifi" adını vermiştim; gizlediğimiz cinsiyet oradan belli oluyordu. Testler görmedi, ekrana bakınca fark ettim. Aynı sorun gerçek özgeçmişlerde de çıkar, `docs/bilinen-sinirlar.md` içine yazdım.

**Commit mesajı:** `feat: tasarım dili ve işveren ekranları`
