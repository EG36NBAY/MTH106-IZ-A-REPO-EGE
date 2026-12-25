# İşKöprüsü · İz A prototipi

**Sistem işaretler, insan karar verir.**

İşKöprüsü, bir ilana gelen başvuruları okur ve işverene hangilerine önce bakacağını önerir. Kimseyi elemez, kimseye puan vermez. Bu depo o ürünün tıklanabilir prototipidir: aynı başvuruya işverenin, adayın, yönetişim ekibinin ve teknik ekibin gözünden bakarsınız.

MTH106 Dönem Projesi · İz A: Ürün Deneyimi ve Prototip · Vaka B: İşe Alımda Akıllı Ön Eleme

![Giriş sayfası: aday ile işveren arasında bir köprü, ayaklarında hesap veren beş kişi](docs/gorseller/readme-1-giris.png)

> **Durum: ver08.5.** Prototip çalışıyor, 174 test geçiyor. **Kullanıcı testi yapılmadı** ve 27 karar grup onayı bekliyor. Kalan işler: [`docs/teslim-kontrol.md`](docs/teslim-kontrol.md).

**İçindekiler:** [Çalıştırma](#çalıştırma) · [Beş dakikada gezin](#beş-dakikada-gezin) · [Neden böyle bir ürün?](#neden-böyle-bir-ürün) · [Nasıl çalışıyor?](#nasıl-çalışıyor) · [Kendi ilanınız](#kendi-ilanınız) · [Kim ne yapar?](#kim-ne-yapar) · [Yönetişim nerede görünüyor?](#yönetişim-nerede-görünüyor) · [Sentetik veri](#sentetik-veri) · [Sınırlar](#sınırlar) · [Depoda ne var?](#depoda-ne-var) · [GitHub'a yükleme](#githuba-yükleme) · [Kaynaklar](#kaynaklar-ve-lisanslar)

## Çalıştırma

1. ZIP'i açın.
2. `index.html` dosyasını çift tıklayın.

Kurulum, hesap ve internet gerekmez. Yaptıklarınız yalnız kendi tarayıcınızda saklanır. Baştan başlamak için giriş sayfasının altındaki "Yaptıklarımı sil, baştan başla"ya basın.

**Testler:** Node.js 22 ya da üstü kurulu olmalı. Klasörde terminal açıp `npm test` yazın. `npm install` gerekmez, çünkü dışarıdan paket yok.

## Beş dakikada gezin

1. Girişte **Ne anlatıyor, neden çalışıyor?** sekmesini açın: altı adımlık hikâye, neyin gerçek neyin taklit olduğu ve o an çalışan küçük denemeler. **Size göre** sekmesi neden baktığınızı sorar ve kısa bir gezinti kurar.
2. Soldaki bölmede (telefonda üstteki çubukta) **İş nasıl ilerliyor?** sayfasını açın.
3. **Bir itirazın yolculuğu**nu seçin.
4. **Ben yapayım, bana yol gösterin** deyin. Rehber sizi 12 adımda yedi kişinin ekranından geçirir. Yalnız izlemek isterseniz **Kendiliğinden oynat**a basın.
5. Bitince üstteki **Yönetişim görünümü**nü açın. Her önemli öğenin yanında dayandığı karar, hesap veren kişi ve ders slaydı yazar.
6. Derste geçen bir konuyu arıyorsanız soldan **Ders haritası**nı açın. Haftayı seçip konuya dokununca o işi yapan kişinin ekranına gidersiniz.

![Bir itirazın yolculuğu: işin yedi kişi arasında kimden kime geçtiğini gösteren çizim](docs/gorseller/readme-4-akis.png)

Sunumdaki demo sırası [`docs/demo.md`](docs/demo.md) içindedir.

## Neden böyle bir ürün?

Vakada bir aday soruyor: *"Beni bir algoritma mı eliyor?"* İşveren yalnız ilk 50 kişiye bakarsa yanıt fiilen evettir, çünkü 51. adayı hiçbir insan görmez. Bu prototip, yanıtın "hayır" olması için nelerin gerektiğini gösterir.

Hikâyenin merkezinde Nermin Hanım var. Excel biliyor, ama özgeçmişine "Bilgisayar İşletmenliği kursu" yazmış. Sistem bu ifadeyi tanımıyor ve onu geride bırakıyor. Nermin Hanım itiraz ediyor. Model Sahibi onu haklı buluyor ve düzeltmeyi aynı ifadeyi yazan herkese uyguluyor:

| | İtirazdan önce | Düzeltmeden sonra |
| --- | --- | --- |
| Kadınların öne çıkma oranı ÷ erkeklerinki (sınır en az 0,80) | 0,77 | 1,04 |
| "Önce bakılacaklar" grubundaki kişi | 201 | 248 |

Sistem cinsiyete hiç bakmıyordu, ama fark yine de oluşmuştu. **Bir bilgiyi kullanmamak, sonucun adil olduğunu göstermez; ölçmek gerekir.**

Bu sayılar bizim ürettiğimiz veriden çıkar. Sorunu veriye bilerek koyduk; gerçek hayatta böyle olduğunu kanıtlamaz.

## Nasıl çalışıyor?

```mermaid
flowchart TD
  I["İlan"] --> K{"Ayrımcı ifade<br/>var mı?"}
  K -- "var" --> D["İşveren düzeltir"] --> K
  K -- "yok" --> O["Okuma<br/>beş ölçüt, sözlük"]
  B["Özgeçmiş"] --> O
  O --> G["Dört grup<br/>puan yok"]
  B --> M["Kimlik gizleme"] --> S["Beş cümlelik özet"]
  G --> E["İşverenin ekranı"]
  S --> E
  E --> V["Kararı insan verir"]
  V --> A["Aday nedenini görür"]
  A -- "itiraz" --> H["İnsan inceler"]
  H -- "sistem yanılmış" --> Y["Sözlüğün yeni sürümü"] --> O
```

**"Model" eğitilmiş değildir.** Sabit kurallar ve bir sözlükten oluşur; yönerge buna izin verir (Bölüm 1). Özeti de gerçek bir dil modeli değil, şablon yazar. İkisi de ekranda söylenir.

Sistem özgeçmişte ilanın beş ölçütünü arar. Üçü gereklidir: stok takibi, Excel, müşteri iletişimi. Başvurunun grubunu bu üçü belirler:

| Grup | Ne demek? | Kişi |
| --- | --- | --- |
| Önce bakılacaklar | Üç gerekli ölçüt de özgeçmişte yazıyor | 201 |
| Emin olamadıklarımız | Eksik görünen yok, ama en az biri belirsiz | 116 |
| Kanıt bulamadıklarımız | En az bir gerekli ölçüt için bir şey bulunamadı | 818 |
| Okuyamadıklarımız | Dosya açılamadı; sistem bir şey söyleyemez | 65 |

- **Aynı grubun içinde sıra rastgeledir.** Üstte olmak daha iyi olmak demek değildir.
- **Geride kalan unutulmaz.** İşveren, geride kalanlardan rastgele üç kişiye bakmadan ilanı kapatamaz.
- **Hiç bakılmayan bilgiler:** yaş, cinsiyet, askerlik, medeni durum, fotoğraf, mezuniyet yılı, okul adı, sitedeki davranış ve işverenlerin eski "çağır / ele" tıklamaları.

![Başvurular sayfası: 1.200 başvuru dört grupta, adaylar yalnız numarayla](docs/gorseller/readme-2-basvurular.png)

## Kendi ilanınız

Ana hikâye tek bir ilana göre kuruldu: Karaçam Mobilya'nın stok sorumlusu. **Başka bir işveren gelince ne olur?** Kenar bölmesindeki "Kendi ilanınız" bunu denetir. Ana hikâyenin kaydına ve sayılarına dokunmaz.

![Kendi ilanınızın sonucu: hangi ölçütün kaç kişiyi geride bıraktığı](docs/gorseller/readme-7-kendi-ilan.png)

1. **İşveren sizsiniz.** İlanı kendi sözlerinizle yazın ya da beş hazır işverenden birini seçin. Sistem metinden ölçüt çıkarır, tanımadığını size sorar.
2. **Plan durumunuza göre değişir.** Dört soru sorulur: kaç başvuru, sistemden ne bekliyorsunuz, kararı kim verecek, Avrupa Birliği'yle bağınız var mı?
3. **Aday olun.** Kendi özgeçmişinizi yazın ya da altı hazır adaydan birini seçin. Göndermeden önce nasıl okunacağını görürsünüz.
4. **İK masasına oturun.** Karar verin, görüşme sorularını hazırlayın, adayları karşılaştırın, yasak soruları ayıklayın, sistemin tanımadığı sözleri bulun.
5. **Sonuca bakın.** Hangi ölçüt kaç kişiyi geride bırakıyor, gevşetirseniz ne değişir?

| Hazır işveren | Durumu | Sistem ne yapar? |
| --- | --- | --- |
| Çınardibi Kahve | 8 başvuru | Susar; hepsini insan okur, sistem yalnız ilanı denetler |
| Yelkovan Lojistik | Belge gereken iş | Okuma sırası önerir, belgeyi insan görür |
| Defneli Hastanesi | Tanınmayan bir ölçüt | Aranacak sözü işverene sorar |
| Kuzgun Yazılım | 1.000 başvuru, eleme isteği | Eleme isteği kalkana kadar açılmaz |
| Rüzgârgülü Holding | Yüz ifadesine puan isteği | Yasak; o istek kalkmadan hiçbir şey açılmaz |

Değişmeyenler: kararı insan verir, kişisel bilgi okunmaz, aday nedenini okuyup itiraz eder, hazırlayan yayımlamaz, her adım kaydolur.

## Kim ne yapar?

Ana hikâyede sekiz kişi, üç katman. "Kendi ilanınız" bölümünde üç kişi daha var: işveren olarak siz, başvuran ve İK uzmanı Derya Hanım. Her birinin kendi ekranı vardır ve yalnız işine gerekeni görür. Birinin işi bitince sıradaki kişinin yanında bekleyen iş sayısı belirir.

```mermaid
flowchart TD
  P["İşKöprüsü"] --> U["Ürünü kullananlar"]
  P --> Y["Yönetişim ekibi"]
  P --> T["Teknik ekip"]
  U --> U1["İşveren"]
  U --> U2["Aday"]
  Y --> Y1["Veri Sahibi"]
  Y --> Y2["Veri Gözetmeni"]
  Y --> Y3["Model Sahibi"]
  Y --> Y4["Risk ve Uyum"]
  Y --> Y5["Denetçi"]
  T --> T1["Teknik Ekip"]
```

| Kişi | Ne yapar? | Ne yapamaz? |
| --- | --- | --- |
| **İşveren** · Tolga Bey | İlanı düzeltir, başvurulara bakar, kararı verir | Görüşmeye çağırmadan adayın adını göremez |
| **Aday** · Nermin Hanım | Nasıl okunduğunu görür, eksiği ekler, itiraz eder | Başka adaya dair bir şey göremez |
| **Veri Sahibi** · Gülay Hanım | Aday verisinin neye kullanılacağına ve kimin göreceğine karar verir | Sürüm yayımlayamaz |
| **Veri Gözetmeni** · Aylin Hanım | Sözlüğü ve veri kalitesini korur, düzeltmeyi hazırlar | Hazırladığını kendisi yayımlayamaz |
| **Model Sahibi** · Selin Hanım | İtirazı yanıtlar, sürümü yayımlar, gerekirse sistemi durdurur | Ölçüme bakmadan yayımlayamaz, tek başına yeniden açamaz |
| **Risk ve Uyum** · Kerem Bey | Adillik ölçüsünden hesap verir, yeniden açılışı onaylar | Sistemi durduramaz |
| **Denetçi** · Murat Bey | Her kararın dayanağına bakar | Hiçbir şeyi değiştiremez |
| **Teknik Ekip** · Barış Bey | Veri hattını işletir, verilen kararı uygular | Karar veremez |

### Roller gerçek güvenlik değildir

Kişi değiştirince görünen bilgi ve çalışan düğmeler de değişir. Ama her şey tarayıcıda çalışır; kaynak kodu açan biri bütün (sentetik) veriyi görür. Gerçek üründe yetki sunucuda denetlenmelidir.

## Yönetişim nerede görünüyor?

Yönerge sekiz öğeden en az beşini istiyor. Üründe sekizi de var:

| Öğe | En kolay nerede görülür? |
| --- | --- |
| 1. Yapay zeka bildirimi | Aday → Başvurmadan önce |
| 2. "Neden bu sonuç?" | İşveren → bir başvuru: her ölçütün özgeçmişteki cümlesi |
| 3. İnsan onayı ve geçersiz kılma | İşveren → bir başvuru: olumsuz karar gerekçe ister, geri alınabilir |
| 4. İtiraz ve düzeltme | Aday → İtiraz et: itirazı kimin okuyacağı adıyla yazar |
| 5. Aydınlatma ve amaç | Aday → Verilerim · Veri Sahibi → İzinler |
| 6. Belirsizlik | İşveren → Başvurular: "Emin olamadıklarımız" ayrı bir gruptur |
| 7. İzleme paneli | Risk ve Uyum → Adillik · bütün ekip → Göstergeler |
| 8. Veri kaynağı ve tazelik | Her ekranda "Derine in" katmanı |

### Ders konuları hangi ekranda?

| Konu | Nerede? | Neyi deneyebilirsiniz? |
| --- | --- | --- |
| RACI ve iş dağılımı | Ekiple ortak → RACI | Bir harfi değiştirin, beş kural hatayı yakalasın |
| Eşikler | Ekiple ortak → Eşikler | Kaydırın, kaydetmeden etkisini görün |
| Metadata, sözlük, sözleşme, soyağacı | Veri Gözetmeni → Metadata | Bir tanımı değiştirin, Veri Sahibi olarak onaylayın |
| Veri hazırlama, etiket, veri seti kartı | Veri Gözetmeni → Hazırlama | |
| AI kartı | Ekiple ortak → AI kartı | Bir halkaya dokunun, bozulursa nereyi etkilediğini görün |
| Kapılar, envanter, sistem sözleşmesi | Model Sahibi → Kapılar | Eksik varken "evet" demeyi deneyin |
| SHAP, LIME, kime ne kadar açıklama | Model Sahibi → Açıklama | Başka bir aday numarası yazın |
| Kayma, izleme planı, MLOps | Model Sahibi → İzleme | Kaydırıcıyı çekin: alarm geç kalıyor |
| AB Yapay Zeka Yasası, ISO, NIST | Risk ve Uyum → AB Yasası | Kullanımı değiştirin, risk sınıfı değişsin |
| Riskler, yanlılık, etik | Risk ve Uyum → Riskler | |
| KVKK, saklama, veri ihlali | Veri Sahibi → KVKK | Bir ihlal kaydı açın, 72 saat işlesin |
| Güvenlik ve anonimlik | Teknik Ekip → Güvenlik | Sistemi kandırmayı deneyin |
| Veri mimarisi, kalite testleri | Teknik Ekip → Mimari, Testler | Testleri çalıştırın |
| Adillik hesabı | Risk ve Uyum → Riskler → Adillik hesabı | Dersteki alıştırmayı kendi sayılarınızla çözün |
| RACI masası | Ekiple ortak → RACI → Kriz masası | Yedi işin hesabını dağıtın |
| İzleme panosu | Model Sahibi → İzleme → Panoyu siz okuyun | Kayma mı, veri hatası mı, siz ayırın |

![RACI matrisi: on beş iş, sekiz rol, her satırda tek hesap veren](docs/gorseller/readme-5-raci.png)

**On üç haftanın 166 konusu** ve Yönerge'nin 34 isteği uygulamadaki ders haritasında tek tek yazar. 162 konu tam, 4'ü kısmen karşılanıyor. Otomatik test her satırın sözünü o ekranda arar; bulamazsa düşer.

![Ders haritası: haftalar solda, konular ve bulundukları ekranlar sağda](docs/gorseller/readme-6-harita.png)

Her ekran aynı üç katmanla kurulur: **Bakış** (sonuç ne, ne yapabilirim?), **Neden?** (en etkili nedenler) ve **Derine in** (hesap, veri, sürüm, hesap veren). Sarı sistemin, mavi insanın sözüdür.

**Kararların izi:** 44 ekranın her biri Yönetişim Dosyası'ndaki bir bulguya ve karara bağlıdır. Bağsız ekran kalırsa test düşer. Tam tablo [`docs/esleme-tablosu.md`](docs/esleme-tablosu.md), 27 karar ve elenen seçenekler [`docs/kararlar.md`](docs/kararlar.md) içindedir.

![Risk ve Uyum'un adillik ekranı: kadın ve erkek adayların sonucu yan yana](docs/gorseller/readme-3-adillik.png)

## Sentetik veri

Hiçbir kayıt gerçek bir kişiye ait değildir. Verinin **tamamı (%100) sentetiktir** ve her kayıtta `sentetik: true` yazar.

- **Nasıl üretildi?** `araclar/veri-uret.js`, sabit bir tohumla (106) rastgele seçim yaparak üretir: `npm run veri`. Aynı komut her zaman aynı veriyi verir. Betiği Claude yazdı.
- **Ne kadar?** 1.200 kişi, 1.209 başvuru. Dokuz kişi iki kez başvurmuştur; eski başvuru yenisiyle birleştirilir.
- **Bilerek konan sorunlar:** okunamayan dosyalar, eksik tarihler, "ODTÜ / METU" gibi farklı yazımlar, serbest metinde telefon ve aile bilgisi, bir özgeçmişe gizlenmiş talimat (B-0233).
- **İki ayrı dosya:** `veri/basvurular.js` sistemin okuduğu veridir. `veri/olcum-gruplari.js` yalnız adillik ölçümü içindir; sıralama kuralları onu okumaz.
- **Kimseye ulaşmaz:** telefonlar `0500 000` ile başlar, e-postalar `.invalid` ile biter. Kişi, işyeri ve ilan adları uydurmadır. Okul adlarından yalnız ODTÜ gerçektir, çünkü vaka metninde örnek olarak geçer.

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
- "Bilgisayar İşletmenliği" kursunu kadınların daha sık yazması bizim koyduğumuz bir sorundur. Gerçek dünyaya dair bir iddia değildir.

## Sınırlar

En önemli beşi; tamamı [`docs/bilinen-sinirlar.md`](docs/bilinen-sinirlar.md) içinde.

- **Kullanıcı testi yapılmadı.** Ekranların gerçekten anlaşıldığını henüz bilmiyoruz.
- **Ölçümler kendi ürettiğimiz veriyle yapıldı.** Gerçek başvurularda sonucun daha kötü çıkmasını bekleriz.
- **Üç kişilik kontrol zayıftır.** Geride kalan uygun birini %36 olasılıkla yakalar; %90 için 16 kişi gerekir. Sayıya grup karar verecek.
- **Model Sahibi'nin vekili belli değil.** Ona ulaşılamazsa sistemi kimse durduramaz.
- **Yasal yükümlülükler tamam değil.** On üç maddeden beşi tam, altısı kısmen, ikisi yok. Hukuki dayanaklar taslaktır.

## Depoda ne var?

Uygulama düz HTML, CSS ve JavaScript'tir; derleme adımı yoktur.

| Yol | Ne var? |
| --- | --- |
| `index.html` | Uygulamanın kendisi; buradan açılır |
| `js/` | Kurallar, durum ve ekranlar. Her dosyanın işi iki cümleyle [`docs/kod-rehberi.md`](docs/kod-rehberi.md) içinde |
| `css/` | Görünüm, yazı tipi ve lisans metinleri |
| `veri/` | Sentetik başvurular ve ölçüm grupları |
| `testler/` | 174 otomatik test |
| `araclar/` | Veri, belge ve tek dosya üreticileri |
| `docs/` | Teslim belgeleri |

| Yönergenin istediği | Dosya |
| --- | --- |
| Ekran akışı diyagramı | [`docs/ekran-akisi.md`](docs/ekran-akisi.md) |
| Yönetişim–Ekran Eşleme Tablosu | [`docs/esleme-tablosu.md`](docs/esleme-tablosu.md) |
| Tasarım gerekçesi, iki sayfa | [`docs/tasarim-gerekcesi.pdf`](docs/tasarim-gerekcesi.pdf) |
| Kullanıcı testi notu | [`docs/kullanici-testi.md`](docs/kullanici-testi.md) (**boş, test bekliyor**) |
| Yapay Zeka Kullanım Günlüğü | [`docs/yz-gunlugu.md`](docs/yz-gunlugu.md) (son sütunu grup dolduracak) |
| Grup içi iş dağılımı | [`docs/is-dagilimi.md`](docs/is-dagilimi.md) (öneri, adları grup yazacak) |
| Ders kurallarının tek tek denetimi | [`docs/hoca-kurallari.md`](docs/hoca-kurallari.md) |

| Komut | Ne yapar? |
| --- | --- |
| `npm test` | Bütün testleri çalıştırır |
| `npm run veri` | Sentetik veriyi yeniden üretir |
| `npm run belge` | `docs/` ve bu dosyadaki tabloları koddan yeniler |
| `npm run tek-dosya` | Uygulamayı tek bir HTML dosyasına gömer |

### Sürümler

ver1–ver8 ilk üründür ve ayrı durur. 08.1 ve sonrası, ver8'in ayrı bir kopyası üzerinde ilerler.

| Sürüm | Ne geldi? |
| --- | --- |
| 08.1 | Kenar bölmesi, kişilerin kendi ekranları, köprü girişi, bekleyen iş sayıları |
| 08.2 | Sekiz canlı panel, veri izinleri, erişim istekleri, kalite planı, denetim, çalışan veri hattı |
| 08.3 | "İş nasıl ilerliyor?": dört yönetişim akışı, rehber, iş devri bildirimi |
| 08.4 | RACI, eşikler, metadata, AI kartı, AB Yasası, KVKK, riskler, güvenlik, mimari, kapılar, ders haritası |
| 08.5 | "Ne anlatıyor?" ve "Size göre" sekmeleri, "Kendi ilanınız" bölümü, slaytlarda eksik kalan 38 konu, üç alıştırma |

## GitHub'a yükleme

**Geçmişiyle birlikte** (önerilen). `IzA_gecmis.bundle` dosyası ver8 kopyasından bugüne her adımı taşır. Dosyanın bulunduğu klasörde terminal açın:

1. GitHub'da "New repository" ile **boş** bir depo açın; README ekletmeyin. Ücretsiz hesapta Pages için deponun **Public** olması gerekir.
2. `git clone -b main IzA_gecmis.bundle iskoprusu-iza`
3. `cd iskoprusu-iza`
4. `git remote set-url origin https://github.com/KULLANICI/iskoprusu-iza.git`
5. `git push -u origin main --tags`

**Yalnız son hâli:** ZIP'i açıp klasörü VS Code'da açın → Source Control → "Publish to GitHub".

Sonra her üye depoyu kendi bilgisayarına almalı, en az bir anlamlı değişiklik yapmalı ve kendi hesabıyla commit atmalı.

**GitHub Pages'te yayımlama:**

1. Depoda **Settings → Pages**.
2. "Source" altında **Deploy from a branch**.
3. "Branch" altında **main** ve **/ (root)**, sonra **Save**.
4. Birkaç dakika bekleyin. Adres `https://KULLANICI.github.io/iskoprusu-iza/` olur.
5. Adresi gizli pencerede açıp bir akışı sonuna kadar oynayın, sonra bu README'nin başına ekleyin.

## Kaynaklar ve lisanslar

| Kaynak | Nerede kullandık? | Lisans / not |
| --- | --- | --- |
| Dönem Projesi Yönergesi ve H1–H13 slaytları, Ümit Erdem Saltan | Bütün kurallar; `docs/hoca-kurallari.md` sayfa numarası verir | Ders malzemesi; depoya konmadı |
| Vaka B Yönetişim Dosyası'nın karar listesi | K1–K12 | Grubun kendi çalışması |
| Atkinson Hyperlegible Next ve Mono, Braille Institute | Ekrandaki yazı tipleri; `css/yazitipi.css` içine gömülü | SIL Open Font License 1.1, metni `css/YAZITIPI-LISANS.txt` |
| Lucide simgeleri 1.96.0 | Menü ve düğmeler; çizimleri `js/ikon.js` içinde | ISC, metni `css/IKON-LISANS.txt` |
| İşKöprüsü ve Karaçam logoları, kişi yüzleri | Bu proje için çizildi | Gerçek bir kuruma ya da kişiye ait değil |
| Claude (Opus 5.6), Anthropic | Kodun, verinin ve belgelerin tamamının ilk hâli | Her adım `docs/yz-gunlugu.md` içinde |
| Mermaid | Bu dosyadaki ve `docs/ekran-akisi.md` içindeki çizimler | GitHub kendisi çizer; depoda kodu yok |
| Node.js test aracı | `npm test` | Node.js ile gelir; depoda kodu yok |

Deponun kendi kodu için henüz bir lisans seçilmedi. Kanun ve AB Yapay Zeka Yasası maddeleri slaytlardan alındı; hukuki görüş değildir.

**Gizli bilgi:** Bu depoda staj ya da iş yerinden veri, kod veya belge kullanılmadı. Bunun için **grup beyanı** gerekir: `[ad, tarih]`
