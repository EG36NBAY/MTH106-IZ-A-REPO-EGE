# ver08.5 raporu · Kendi ilanınız ve "neden çalışıyor?"

**25.12.2026** · ver8 olduğu gibi duruyor. Tolga Bey'in hikâyesi ve sayıları da değişmedi.

## Ne değişti?

- **Girişte üç sekme:** Kimin ekranı? · Ne anlatıyor, neden çalışıyor? · Size göre. İkincisinde her iddianın yanında o anda çalışan bir deneme var. Üçüncüsü kim olduğunuzu sorup size uygun gezintiyi başlatıyor.
- **Kendi ilanınız:** sıfırdan işveren olup ilanı düz yazıyla yazıyorsunuz. Sistem ölçütleri çıkarıyor, dört soruyla durumunuzu soruyor ve planı buna göre kuruyor.
- **Duruma göre başka davranış:** 15 ya da daha az başvuruda yapay zeka önermiyor. "Uymayanı otomatik ele" isteğini reddediyor. Yüz ifadesi okutmak isteyen işverende o parçayı yasaklı diye kapatıyor. Tanımadığı ölçütü insana bırakıyor.
- **Beş hazır işveren:** kahveci, lojistik, hastane, yazılım şirketi, holding. Hepsi ayrı sonuç veriyor, yan yana karşılaştırılıyor.
- **Başvuran:** altı hazır aday ya da kendi özgeçmişiniz. Göndermeden önce sistemin ne anladığını görüyor, sonra itiraz edebiliyorsunuz.
- **İK Uzmanı:** ilk üç başvuruya sistemin önerisini görmeden bakıyor, neden yazarak karar veriyor. Gözden kaçan sözü sözlüğe öneriyor; işveren onaylamadan geçerli olmuyor.
- **Slayt eksikleri:** 13 haftanın slaytları baştan okundu, 38 konu eklendi. Kriz masası, risk hesabı, "kayma mı, veri hatası mı?" panosu ve bozuk RACI örneği etkileşimli.
- **Ders haritası:** 166 konu, 162'si tam, 4'ü kısmen.

## Hangi hoca kuralı?

Yeni kararlar: U13 (başka işverene geçince kurallar baştan kurulur), U14 (az başvuruda sistem önermez), U15 (sözlüğü İK önerir, işveren onaylar). Konuların slayt numaraları ders haritasında.

## Test

- 174 otomatik test geçti (21'i yeni).
- Yeni işler gerçek tıklamayla bilgisayar ve telefon boyutunda baştan sona yapıldı.
- Rastgele tıklama bir çökme buldu, düzeltildi. Ardından aynı tıklamalar hatasız geçti.
- Sayfa ve bölümlerin erişilebilirlik taraması temiz (axe).

## Ne eksik?

- **Kullanıcı testi yapılmadı.** Ekran sayısı 44 oldu; yeni gelen birinin kaybolup kaybolmadığını ancak gerçek kişiler gösterir.
- İlan okuma 34 beceriyi tanıyor. Dışındakileri "tanımıyorum" deyip insana bırakıyor.
- 27 karar, 20 varsayım, risk haritası ve hukuki dayanaklar grup onayı bekliyor.
- Üyelerin commit'i ve GitHub yayını yok.

## Nerede yanıldım?

- Sekiz başvurulu kafeye aynı anda "yapay zekaya gerek yok" ve "yüksek riskli" demiştim.
- Ayrımcı söz listesinde "prezantabl" yanlış yazılmıştı. Bu hata ver8'de de var.
- "İş Tanımı:" başlığını büyük İ yüzünden tanıyamıyordum.
- İtiraz haklı bulunup sözlük henüz değişmemişken işverenin aday ekranı çöküyordu.

**Commit mesajı:** `feat: kendi ilanınız, neden çalışıyor sekmesi ve eksik slayt konuları`
