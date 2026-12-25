# İşKöprüsü ön sıralama · İz A prototipi

MTH106 dönem projesi, İz A (ürün deneyimi ve prototip). Vaka B: İşKöprüsü.

Sistem, bir ilana gelen başvuruları okur ve işverene hangi başvuruya önce bakacağını önerir. Kararı insan verir.

**Durum:** ver08.3. **Kullanıcı testi yapılmadı**, kararlar grup onayı bekliyor. Kalan işler: `docs/teslim-kontrol.md`.

**Sürümler:** ver1–ver8 ilk ürün. ver8 olduğu gibi duruyor; 08.1 ve sonrası onun ayrı bir kopyası üzerinde ilerler ve tarayıcıdaki kaydı da ayrıdır.

| Sürüm | Ne geldi? |
| --- | --- |
| 08.1 | Kenar bölmesi: üç katman, altı kişi, her kişinin kendi ekranı. Logo, simgeler, köprü girişi, bekleyen iş sayıları |
| 08.2 | Sekiz kişi ve her birinin canlı paneli; veri izinleri, erişim istekleri, kalite planı, adillik ekranı, denetim ve çalışan veri hattı |
| 08.3 | "İş nasıl ilerliyor?": dört yönetişim akışı sekans olarak; rehber, iş devri bildirimi, kendiliğinden oynatma, Risk ve Uyum'un görüşü |

## Çalıştırma

1. ZIP'i açın.
2. `index.html` dosyasını çift tıklayın. Kurulum, hesap ve internet gerekmez.
3. Soldaki bölmeden (telefonda üstteki çubuktan) bir kişi seçin. Ana senaryonun sırası: `docs/demo.md`.

Yaptıklarınız yalnız kendi tarayıcınızda saklanır. Baştan başlamak için giriş sayfasında "Yaptıklarımı sil, baştan başla"ya basın.

**Testler:** Node.js 18 ya da üstü kurulu olmalı. Klasörde terminal açıp `npm test` yazın; `npm install` gerekmez, çünkü dışarıdan paket yok.

## GitHub'a yükleme

**Geçmişiyle birlikte** (önerilen; ver1'den ver8'e her adım görünür). `IzA_gecmis.bundle` dosyasını indirin, bulunduğu klasörde terminal açın:

1. GitHub'da "New repository" ile **boş** bir depo açın; README ekletmeyin. Ücretsiz hesapta Pages için deponun **Public** olması gerekir.
2. `git clone -b main IzA_gecmis.bundle iskoprusu-iza`
3. `cd iskoprusu-iza`
4. `git remote set-url origin https://github.com/KULLANICI/iskoprusu-iza.git`
5. `git push -u origin main --tags`

**Yalnız son hâli:** ZIP'i açıp klasörü VS Code'da açın → Source Control → "Publish to GitHub".

Sonra her üye depoyu kendi bilgisayarına alıp en az bir anlamlı değişiklik yapmalı ve kendi hesabıyla commit atmalı.

## GitHub Pages'te yayımlama

1. Depoda **Settings → Pages**.
2. "Source" altında **Deploy from a branch**.
3. "Branch" altında **main** ve **/ (root)**, sonra **Save**.
4. En çok on dakika bekleyin. Adres `https://KULLANICI.github.io/iskoprusu-iza/` olur.
5. Adresi gizli pencerede açıp ana senaryoyu bir kez oynayın, sonra bu README'nin başına ekleyin.

## Sentetik veri

Hiçbir kayıt gerçek bir kişiye ait değildir; verinin **tamamı (%100) sentetiktir** ve her kayıtta `sentetik: true` yazar.

- **Nasıl üretildi?** `araclar/veri-uret.js`, sabit bir tohumla (106) rastgele seçim yaparak üretir: `npm run veri`. Aynı komut her zaman aynı veriyi verir. Betiği Claude yazdı.
- **Ne kadar?** 1.200 kişi, 1.209 başvuru. Dokuz kişi iki kez başvurmuş; eski başvuru yenisiyle birleştirilir.
- **Bilerek konan sorunlar:** okunamayan dosyalar, eksik tarihler, "ODTÜ / METU" gibi farklı yazımlar, serbest metinde telefon ve aile bilgisi, bir özgeçmişe gizlenmiş talimat (B-0233).
- **İki dosya:** `veri/basvurular.js` sistemin okuduğu veridir. `veri/olcum-gruplari.js` yalnız adillik ölçümü içindir; sıralama kuralları onu okumaz.
- **Telefonlar** `0500 000` ile başlar, e-postalar `.invalid` ile biter; kimseye ulaşmaz. Kişi, işyeri ve ilan adları uydurmadır. Okul adlarından yalnız ODTÜ gerçektir, çünkü vaka metninde örnek olarak geçer.

### Kim eksik temsil ediliyor?

<!-- dagilim:bas -->
| Beyan edilen grup | Başvuru | Beyan edenler içindeki payı | Dosyası okunamayan |
| --- | --- | --- | --- |
| Erkek | 512 | %48,7 | %4,9 |
| Kadın | 539 | %51,3 | %5,8 |
| 18–29 yaş | 380 | %36,7 | %3,9 |
| 30–44 yaş | 460 | %44,4 | %3,5 |
| 45+ yaş | 196 | %18,9 | %13,3 |
<!-- dagilim:son -->

- 45 yaş ve üstü az, üstelik dosyaları daha sık okunamıyor. Bu yüzden okunamayan dosya "karşılamıyor" sayılmaz, insana gider.
- Yaşını ya da cinsiyetini yazmayan kişiler bu tabloda yoktur; onlar için adillik ölçemiyoruz.
- Kadın ve erkek adayların gerçek uygunluk oranı bilerek aynı üretildi. Aralarında çıkan fark adaylardan değil, sistemden gelir.
- "Bilgisayar İşletmenliği" kursunu kadınların daha sık yazması bizim koyduğumuz bir sorundur (V6). Gerçek dünyaya dair bir iddia değildir.

## Roller gerçek güvenlik değildir

Uygulamada kişi değiştirince görünen bilgi değişir: Veri Gözetmeni adayların kayıtlarını izinsiz açamaz, Denetçi hiçbir şeyi değiştiremez, Teknik Ekip karar veremez. Ama her şey tarayıcıda çalışır. Kaynak kodu açan biri bütün (sentetik) veriyi görür. Gerçek üründe yetki sunucuda denetlenmelidir.

## Klasörler

| Yol | Ne var? |
| --- | --- |
| `js/` | Kurallar, durum ve ekranlar; her dosyanın işi `docs/kod-rehberi.md` içinde |
| `veri/` | Sentetik başvurular ve ölçüm grupları |
| `docs/` | Tasarım gerekçesi, eşleme tablosu, ekran akışı, kararlar, günlük, denetim |
| `araclar/` | Veri, belge ve tek dosya üreticileri |
| `testler/` | Otomatik testler |

## Sınırlar

En önemli dördü; tamamı `docs/bilinen-sinirlar.md` içinde.

- Bütün ölçümler kendi ürettiğimiz veriyle yapıldı; gerçek başvurularda sonuç daha kötü çıkar.
- Özeti yazan dil modeli taklittir; gerçek bir hizmete hiçbir şey gönderilmez.
- Üç kişilik kontrol zayıftır; geride kalan uygun birini %36 olasılıkla yakalar.
- Roller tarayıcıda çalışır, gerçek güvenlik değildir.

## Kaynaklar ve lisanslar

| Kaynak | Nerede kullandık? | Lisans / not |
| --- | --- | --- |
| Dönem Projesi Yönergesi ve H1–H13 slaytları, Ümit Erdem Saltan | Bütün kurallar; `docs/hoca-kurallari.md` sayfa numarası verir | Ders malzemesi; depoya konmadı |
| Vaka B Yönetişim Dosyası'nın karar listesi | K1–K12 | Grubun kendi çalışması |
| Atkinson Hyperlegible Next, Braille Institute | Ekrandaki yazı tipi; `css/yazitipi.css` içine gömülü | SIL Open Font License 1.1, metni `css/YAZITIPI-LISANS.txt` |
| Atkinson Hyperlegible Mono, Braille Institute | Sürüm ve kural adları; `css/yazitipi.css` içine gömülü | SIL Open Font License 1.1 |
| Lucide simgeleri 1.96.0 | Menü ve düğmelerdeki simgeler; çizimleri `js/ikon.js` içinde | ISC, metni `css/IKON-LISANS.txt` |
| İşKöprüsü ve Karaçam logoları, kişi yüzleri | Bu proje için çizildi; gerçek bir kuruma ya da kişiye ait değil | Depoyla aynı |
| Claude (Opus 5.6), Anthropic | Kodun, verinin ve belgelerin tamamının ilk hâli | Her adım `docs/yz-gunlugu.md` içinde |
| Mermaid | `docs/ekran-akisi.md` diyagramı; GitHub kendisi çizer | Depoda kodu yok |
| Node.js test aracı | `npm test` | Node.js ile gelir, depoda kodu yok |

Kanun ve AB Yapay Zeka Yasası maddeleri slaytlardan alındı; hukuki görüş değildir.

**Gizli bilgi:** Bu depoda staj ya da iş yerinden veri, kod veya belge kullanılmadı. Bunun için **grup beyanı** gerekir: `[ad, tarih]`
