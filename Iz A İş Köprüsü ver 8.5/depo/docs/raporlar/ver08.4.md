# ver08.4 raporu · Dersin tamamı ekranda

**25.12.2026** · ver8 olduğu gibi duruyor.

## Ne değişti?

- **RACI ve iş dağılımı:** 14 iş, 8 rol, beş kontrol kuralı. Matris bozulup denenebiliyor. Kimde iş biriktiği sayıyla görünüyor.
- **Eşikler:** sekiz sınır kaydırıcıyla değişiyor. Yalnız hesap veren kaydedebiliyor, nedenini yazıyor; değer uygulamanın her yerinde geçerli oluyor.
- **Metadata:** dokuz kayıtlık aranabilir katalog, iş sözlüğü, sekiz alanlı sözleşme (YAML), kolon düzeyinde soyağacı. Gözetmen tanımı yazıyor, Veri Sahibi onaylıyor.
- **Veri hazırlama:** altı adım, etiket tanımı, zamana göre sınama, temsil, veri seti kartı.
- **AI kartı:** kimlik şeridi, sınırlar, sekiz bölüm, beş soru, verinin yolu.
- **AB Yapay Zeka Yasası:** risk sınıfı denemesi, 13 yükümlülük (5 ✓, 6 ≈, 2 ✗), takvim, ceza, denetim günü. KVKK, GDPR, ISO 42001 ve NIST yan yana.
- **Riskler ve KVKK:** beş risk, yanlılığın beş kapısı, dolaylı izler, etik çatışmalar; KVKK ilkeleri, dayanaklar, verinin ömrü, 72 saatlik ihlal günü.
- **Güvenlik:** erişim denemesi, dört saldırı, anonimlik sınaması, gürültü ekleme. Hepsi o anda gerçekten çalışıyor.
- **Teknik:** mimari kararı, ana veri, kalite testleri, profil, kalite borcu, dil modeline giden isteğin tamamı.
- **Model:** altı kapı, canlıya alma kurulu, yapay zeka envanteri, her ölçütün payı (Shapley), izleme planı, kayma benzetimi.
- **Ders haritası:** 13 haftanın 128 konusu ve Yönerge'nin 34 isteği. Konuya dokununca o işi yapan kişinin ekranı açılıyor. 124 konu tam, 4'ü kısmen; yönergede 29 tam, 3 kısmen, 2 eksik.
- Geniş tablolar telefonda satır satır okunuyor.

## Hangi hoca kuralı?

Hepsi ders haritasında, slayt numarasıyla. Yeni kararlar: U10 (sınırı kim değiştirir), U11 (metadatayı kim yazar), U12 (kapıları kim açar).

## Test

- 153 otomatik test geçti (22'si yeni).
- Yeni işler gerçek tıklamayla iki ekran boyutunda baştan sona yapıldı.
- 2.340 rastgele tıklamada hata çıkmadı.
- 54 sayfa ve bölümde erişilebilirlik taraması temiz (axe).

## Ne eksik?

- **Kullanıcı testi yapılmadı.** Bu kadar ekran varken daha da gerekli: yeni gelen biri kaybolabilir.
- 24 karar, 17 varsayım, risk haritası ve hukuki dayanaklar grup onayı bekliyor.
- Üyelerin commit'i ve GitHub yayını yok.

## Nerede yanıldım?

- Telefonların 79'unu "aynı kişi" sanmıştım; yalnız 9'u öyle.
- Son başvurularda sistemin 10 puan daha az kişi bulduğunu ilk metinde yazmamıştım.
- Bir yönetişim ekranında adayın adını yazmıştım; test de kaçırmıştı.
- Hafta 4'ün slayt numaraları bir kaymıştı.

**Commit mesajı:** `feat: RACI, AB Yasası, metadata, AI kartı, güvenlik ve ders haritası`
