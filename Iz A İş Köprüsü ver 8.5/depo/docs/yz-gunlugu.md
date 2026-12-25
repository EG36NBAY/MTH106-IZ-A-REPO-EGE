# Yapay Zeka Kullanım Günlüğü

Tablo, Yönerge Bölüm 7'deki şablonu kullanır. Son sütunu grup kendi sözleriyle doldurur; yapay zeka orayı boş bırakır. Girilen promptların tam metni tablonun altındadır.

**Durum:** 26 kayıt · yapay zekanın yanıldığı kayıt: 10 · son sütunu grup dolduracak

| No | Tarih | Araç | Ne istedik? | Ne üretti? | Ne yaptık ve ne öğrendik? |
| --- | --- | --- | --- | --- | --- |
| 1 | 24.12.2026 | Claude (Opus 5.6) | Gün içinde başka bir sohbette İz A deposunu kurmasını istedik. | **Yapay zeka yanıldı:** 0.1.0–0.6.0 paketlerini "İz A" adıyla üretti ama Vaka B'nin işiyle karıştırdı. Fark eden: Ege. O paket Vaka B olarak ayrıldı, İz A sıfırdan başladı. | `[grup dolduracak]` |
| 2 | 24.12.2026 14:31 | Claude (Opus 5.6) | Yönerge Bölüm 5'in ekran görüntüsünü verip final ürün için sıralı promptlar istedik: insancıl ama aşırı kolaylaştırılmamış, isteyen derine bakabilsin. [Tam metin](#p2) | Sekiz promptluk set (ver1–ver8) ve her ekranda üç katman fikri: Bakış, Neden?, Derine in. | `[grup dolduracak]` |
| 3 | 24.12.2026 23:35 | Claude (Opus 5.6) | Sekiz promptun sırayla uygulanmasını, her birinden sonra sürüm ve rapor istedik. [Tam metin](#p3) | Prompt 1'den başladı. Arada onay beklenmediği için kararlar "onay bekliyor" diye işaretlendi. | `[grup dolduracak]` |
| 4 | 25.12.2026 13:49 | Claude (Opus 5.6) | **Prompt 1:** ortak kurallar, hocanın kuralları, karar listesi, tıklanabilir iskelet. [Tam metin](#p4) | 59 kaynaklı kural, 18 karar (12'si Dosya'dan, 6'sı bu ürün için), 14 boş ekran, ekran akışı diyagramı. İki eski karar listesi arasındaki beş fark ayrı tabloda. | `[grup dolduracak]` |
| 5 | 25.12.2026 13:49 | Claude (Opus 5.6) | **Prompt 2:** sentetik veri, okuma ve gruplama kuralları, gizleme, ilan ve gerekçe kontrolü, karar kaydı; her kural için önce başarısız test. [Tam metin](#p5) | 1.209 sentetik başvuru, dört grup, 39 test. Boş kurallarla 24 test başarısız oldu, kurallar yazılınca geçti. | `[grup dolduracak]` |
| 6 | 25.12.2026 13:49 | Claude (Opus 5.6) | Üretilen verinin ölçülmesini istedik (Prompt 2'nin parçası). | **Yapay zeka yanıldı:** veri üreticisi iki yıllık işlerin tarihini 20 ay çıkacak biçimde yazmıştı; işi yapabilen her dört kişiden yalnız biri öne çıkıyordu. Testlerin hepsi geçiyordu, hata grup sayılarına bakınca görüldü. Fark eden: Claude. | `[grup dolduracak]` |
| 7 | 25.12.2026 13:49 | Claude (Opus 5.6) | **Prompt 3:** iki tasarım yönü, seçilen dil ve işverenin dört ekranı. [Tam metin](#p7) | "Fosforlu kalem" yönü seçildi: sistem özgeçmişi işaretler, insan imzalar. İlan, başvurular, başvuru sayfası ve ilanı kapatma çalışıyor. 46 test. | `[grup dolduracak]` |
| 8 | 25.12.2026 13:49 | Claude (Opus 5.6) | Çıkan ekranların görüntüsüne bakılmasını istedik (Prompt 3'ün parçası). | **Yapay zeka yanıldı:** ana karakterin işyerine "Yayla Kadın Kooperatifi" adını vermişti. Okul adını gizleyen ekran, cinsiyeti işyeri adından ele veriyordu. Testler yakalamadı, ekrana bakınca görüldü. Ad değişti; işyeri adlarının iz taşıyabileceği bilinen sınırlara yazıldı. Fark eden: Claude. | `[grup dolduracak]` |
| 9 | 25.12.2026 13:50 | Claude (Opus 5.6) | **Prompt 4:** adayın dört ekranı; düzeltme ve itiraz işverende ve kayıtta görünsün, testle kanıtlansın. [Tam metin](#p9) | Önce 13 başarısız test, sonra ekranlar. Aday özgeçmişinin nasıl okunduğunu görüyor, bilgi ekliyor, itirazının kime gittiğini ve son tarihini okuyor. 59 test. | `[grup dolduracak]` |
| 10 | 25.12.2026 13:51 | Claude (Opus 5.6) | **Prompt 5:** dört rollü yönetişim ekibi; izleme, itiraz yanıtı, yeni sürüm, durdurma, karar kaydı, sistem kartı, kararlar ve yönetişim görünümü. [Tam metin](#p10) | Önce 20 başarısız test, sonra altı ekran. Ana senaryo ilk kez uçtan uca oynadı: aday itiraz etti, sözlük düzeldi, oran 0,78'den 1,04'e çıktı. 79 test. | `[grup dolduracak]` |
| 11 | 25.12.2026 13:51 | Claude (Opus 5.6) | Durdurma ekranının metninin okunmasını istedik (Prompt 5'in parçası). | **Yapay zeka yanıldı:** "Model Sahibi'ne ulaşılamazsa vekili Risk ve Uyum'dur" diye bir varsayım yazmıştı. Yeniden açmayı da Risk ve Uyum onayladığı için aynı kişi hem durdurup hem açabilecekti; bu, "bir kişi durdurur, iki kişi açar" kararını bozuyordu. Cümle silindi, vekil konusu grup kararına bırakıldı. Fark eden: Claude. | `[grup dolduracak]` |
| 12 | 25.12.2026 13:52 | Claude (Opus 5.6) | **Prompt 6:** yeni özellik eklemeden üç gözle denetim, düzeltmeler, test görevleri ve demo sırası. [Tam metin](#p12) | 15 bulgu; onu için önce başarısız test yazıldı. Hepsi düzeldi, düzeltilemeyenler bilinen sınırlara eklendi. 89 test, erişilebilirlik taramasında ihlal yok. | `[grup dolduracak]` |
| 13 | 25.12.2026 13:52 | Claude (Opus 5.6) | Ürüne kuşkucu bir denetçi gibi bakmasını istedik (Prompt 6'nın parçası). | **Yapay zeka yanıldı:** kendi yaptığı "Kuralları dene" sayfası bütün başvuruları rol sormadan ve kayda yazmadan açıyordu. Yetkileri kurduktan sonra bu yan kapıyı unutmuştu; 79 testin hiçbiri yakalamadı. Fark eden: Claude, denetimde. | `[grup dolduracak]` |
| 14 | 25.12.2026 13:53 | Claude (Opus 5.6) | **Prompt 7:** kullanıcı testi notlarından belge ve düzeltmeler. [Tam metin](#p14) | Not verilmediği için sonuç yazılmadı ve ürün teste göre değiştirilmedi. Onun yerine testi yürütmeyi kolaylaştıran sayfa (görev, süre, gezilen ekranlar, kopyalanacak not) ve boş test belgesi hazırlandı. | `[grup dolduracak]` |
| 15 | 25.12.2026 13:55 | Claude (Opus 5.6) | **Prompt 8:** teslim belgeleri, son denetim, sunum soruları ve boş klasörde deneme. [Tam metin](#p15) | Eşleme tablosu, iki sayfalık gerekçe ve PDF'i, README, 59 kurallık kanıtlı denetim, on sunum sorusu. Yapılmayan işler (kullanıcı testi, üyelerin commit'leri, yayımlama) "eksik" yazıldı. | `[grup dolduracak]` |
| 16 | 25.12.2026 13:55 | Claude (Opus 5.6) | Son denetimde her ekranın metninin baştan okunmasını istedik (Prompt 8'in parçası). | **Yapay zeka yanıldı:** kural katmanı, hiç açılmamış başvuruya karar verilmesine izin veriyordu; adaya aynı sayfada "bir insan bakmadı" ve "olumsuz karar" yazabiliyordu. Ekranda bu yola çıkan bir düğme yoktu, bu yüzden tıklama denemeleri yakalamadı. %99 sınırının varsayım olduğu yazmıyordu, kod rehberinde de 19 dosya eksikti. Üçü de düzeltildi. Fark eden: Claude. | `[grup dolduracak]` |
| 17 | 25.12.2026 13:46 | Claude (Opus 5.6) | ver8'in ayrı bir kopyasında, her katmandaki kişinin kendi ekranı olan, daha anlaşılır ve daha teknik bir ürün istedik. [Tam metin](#p17) | **08.1:** kenar bölmesi, altı kişinin kendi masası ve sekmeleri, 84 simge, iki logo, yedi yüz, köprü girişi, bekleyen iş sayıları. ver8 bayt bayt aynı kaldı. 105 test. | `[grup dolduracak]` |
| 18 | 25.12.2026 | Claude (Opus 5.6) | Kişilerin ekranlarının gerçek bir ürün gibi istatistiklerle dolmasını istedik (Kayıt 17'nin parçası). | **08.2:** iki yeni kişi (Veri Sahibi, Teknik Ekip) ve sekiz panel. Örnek sayı uydurmak yerine 1.209 başvurudan hesapladı; "sayılar uydurulmaz" kuralı U8 kararı oldu. Önce 15 yeni test yazıldı, 6'sı başarısızdı, sonra ekranlar. 120 test. | `[grup dolduracak]` |
| 19 | 25.12.2026 | Claude (Opus 5.6) | Yeni panellerin görüntüsüne bakılmasını istedik (Kayıt 17'nin parçası). | **Yapay zeka yanıldı:** gün gün başvuru grafiğinde uzun sütunların hepsini aynı boyda çizmişti; 74 başvurulu gün ile 93 başvurulu gün aynı görünüyordu. Testler geçiyordu, ekrana bakınca görüldü. Ayrıca "sıra Nermin Hanım'da" satırı adayın adını yönetişim ekibine gösteriyordu; onu sızıntı testi yakaladı. İkisi de düzeltildi. Fark eden: Claude. | `[grup dolduracak]` |
| 20 | 25.12.2026 | Claude (Opus 5.6) | Yönetişimin her adımında ilgili kişinin gerçek bir ekranla karşılaşmasını istedik (Kayıt 17'nin parçası). | **08.3:** dört akış (itiraz, durdurma, erişim, izin), sekans çizimi, altta yol gösteren rehber, "sıra kimde?" bildirimi, yayımdan önce Risk ve Uyum'un görüşü. Adımlar durumdan okunuyor, elle işaretlenen kutu yok. İlk denemede rehber, "bak" adımını kullanıcı okumadan geçiyordu; gerçek tıklamalarla oynatınca görüldü, düzeltildi. 131 test. | `[grup dolduracak]` |
| 21 | 25.12.2026 15:23 | Claude (Opus 5.6) | İz A için README yazılmasını istedik. [Tam metin](#p21) | Çalıştırma adımları, beş dakikalık gezinti, veri, sınırlar, GitHub adımları ve dört ekran görüntüsü. Yazarken eski belgedeki bir hata bulundu: Node 18 yazıyordu, Windows'ta testlerin çalışması için 22 gerekiyor. Adımlar boş bir klasörde denendi. | `[grup dolduracak]` |
| 22 | 25.12.2026 16:40 | Claude (Opus 5.6) | RACI, AB Yasası, iş dağılımı, metadata, AI kartı, güvenlik ve slaytlardaki bütün konuların ekrana girmesini istedik. [Tam metin](#p22) | **08.4:** 14 yeni ekran (toplam 36), değiştirilebilen sekiz sınır, üç yeni karar (U10–U12), 13 haftanın 128 konusunu ekranlara bağlayan ders haritası. Her satırın sözünü ekranda arayan bir test yazıldı. 153 test. | `[grup dolduracak]` |
| 23 | 25.12.2026 | Claude (Opus 5.6) | Yeni ekranlardaki sayıların ve sözlerin tek tek doğrulanmasını istedik (Kayıt 22'nin parçası). | **Yapay zeka yanıldı:** (1) "79 telefon iki kez geçiyor: aynı kişinin ikinci başvurusu" yazmıştı; oysa yalnız 9'u aynı kişi, kalanı uydurma numaraların çakışması. (2) Zamana göre sınamada "düşüş yok" yazmıştı; hesap 10 puan düşüş gösterdi, metin hata payıyla yeniden yazıldı. (3) Hafta 4'ün slayt numaralarını bir kaydırmıştı. Üçü de düzeltildi. Fark eden: Claude, sayıları ve slaytları yeniden okurken. | `[grup dolduracak]` |
| 24 | 25.12.2026 | Claude (Opus 5.6) | Yeni sayfalarda gizlilik kuralının denetlenmesini istedik (Kayıt 22'nin parçası). | **Yapay zeka yanıldı:** "Aday 0417 neden anonim değil?" açıklamasında adayın adını yönetişim ekranına yazmıştı. Sızıntı testi bunu yakalamadı, çünkü yalnız ad ve soyadı birlikte arıyordu. Metin düzeltildi, test artık adı tek başına da arıyor. Fark eden: Claude. | `[grup dolduracak]` |
| 25 | 25.12.2026 18:09 | Claude (Opus 5.6) | Girişe sunumun neyi anlattığını ve neyin neden çalıştığını gösteren bir sekme, sıfırdan işveren olabilme, farklı adaylar, ayrı İK işleri ve slaytlarda eksik kalan yerlerin tamamını istedik. [Tam metin](#p25) | **08.5:** "Ne anlatıyor?" ve "Size göre" sekmeleri, "Kendi ilanınız" bölümü (3 kişi, 8 ekran, 5 hazır işveren, 6 hazır aday), 38 yeni ders konusu, adillik hesabı, kriz masası, pano alıştırması. | `[grup dolduracak]` |
| 26 | 25.12.2026 | Claude (Opus 5.6) | Yeni bölümün ekranına bakılıp gerçek ilan metinleriyle denenmesini istedik (Kayıt 25'in parçası). | **Yapay zeka yanıldı:** (1) Sekiz başvurulu kafenin planında hem "yapay zekaya gerek yok" hem "yüksek riskli, sistem önerir" yazıyordu. (2) Ayrımcı söz listesinde "prezantabl" yanlış yazılmıştı; doğru yazan işverenin ilanı ver8'de de denetimden geçiyordu. (3) "İş Tanımı:" başlığı büyük İ yüzünden tanınmıyor, işin anlatımı ölçüt sanılıyordu. (4) Bir ders kutusunda, ürünün yalnız yarısını yaptığı bir denetime "evet, var" demişti. Dördü de düzeltildi. Fark eden: Claude, ekrana ve denemelere bakarken. | `[grup dolduracak]` |
<!-- satir -->

## Girilen promptlar (tam metin)

<a id="p2"></a>
### Kayıt 2 · 24.12.2026 14:31

```
yonergedeki bu kısmı yapacaksın. yaparken hocanın atmış olduğu eri yönetişimi
kurallarını dikkate al. user interfce ve kullanımı insancıl olsun lain aşırı
kolaylaştırma, isteyen bir kişi daha derin bakabilsin. iskeleti doğru şekilde
yapabilmek için gerekecek promptları bana sıra ile yazdır ki ben bunları tek tek
girebileyim. Ek olarak her adımdan sonra olan uruun saveini al raporla ve bana tek
tek ver1 ver 2 ver 3 gibi atacaksın. lakin şu anda sade fina produtc için promptları
dizayn et
```

<a id="p3"></a>
### Kayıt 3 · 24.12.2026 23:35

```
Bu iz A için promptların hepsini tek tek yap. Her birininden sonra sürümleme yap ve
rapor ver
```

<a id="p4"></a>
### Kayıt 4 · 25.12.2026 13:49

Yönetişim Dosyası ekte değildi; kararlar, aynı gün onaylanan Vaka B sürümünün kayıtlarından alındı.

```
MTH106 dönem projesinde İz A'yı (yönerge Bölüm 5) Vaka B · İşKöprüsü için yapıyoruz.
Teslim bir Git deposu olacak. Önce projedeki yönergeyi, bütün slaytları ve ekteki
Yönetişim Dosyası'nı oku. Ekte eski depo varsa yalnız kurallarını ve testlerini
incele, arayüzünü alma.

1) AGENTS.md yaz. Aşağıdaki ortak kurallar bundan sonraki her adımda geçerli:

HOCANIN KURALLARI
- Her önemli ekran öğesi bir karara, her karar bir slayta ya da yönerge maddesine
  bağlanır. Kaynağı yoksa "varsayım" diye yazılır.
- Her işte tek hesap veren (A) vardır (H5 s.10).

ÜÇ KATMAN
- Bakış: sonuç ne, şimdi ne yapabilirim?
- Neden?: en etkili 2-3 neden, eksik bilgi, ne kadar emin olunduğu.
- Derine in: hesap, veri kaynağı ve tarihi, kural, sürüm, karar no, hesap veren, slayt.
- Yapay zeka bildirimi, belirsizlik, insan onayı ve itiraz yolu hep ilk katmandadır.
- Derine inmek yetki artırmaz: herkes yalnız rolünün görebileceğini görür (H6 s.7-8).

DİL
- Günlük Türkçe, "siz" dili. Teknik terim ilk katmanda günlük karşılığıyla, derin
  katmanda gerçek adı ve tanımıyla geçer. Konuyu basitleştirme, sırala.

DÜRÜSTLÜK
- Bütün veri sentetik, "model" sabit kural; ikisi de ekranda yazar.
- Ölçülmeyene "ölçülmedi" de. Sonuç, kullanıcı yorumu ya da hata uydurma.

SÜRÜM KURALI (her promptun sonunda)
- Önceki sürümün üstüne yazma. Testleri çalıştır, ana senaryoyu masaüstü ve
  telefon boyutunda tarayıcıda oyna.
- Bana üç dosya gönder: IzA_verN.zip (bütün depo), IzA_verN.html (çift tıklayınca
  açılan tek dosya), IzA_verN_rapor.md (en fazla 1 sayfa: ne değişti, hangi hoca
  kuralı karşılandı, test sonucu, ne eksik, nerede yanıldın, commit mesajı).
- docs/yz-gunlugu.md'ye satır ekle: Tarih | Araç | Ne istedik? | Ne üretti? |
  Ne yaptık ve ne öğrendik? Promptun tam metnini de yaz, son sütunu bana bırak.
- Dur ve sonraki promptumu bekle.

2) docs/hoca-kurallari.md: Kural | Kaynak (hafta, slayt) | Hangi ekranda? | Nasıl kanıtlarız?

3) docs/kararlar.md: MTH106_Aktarim_Dokumu.md Bölüm 9.1'deki 12 karardan başla,
   Dosya ile karşılaştır, çelişkiyi göster. Sütunlar: Soru | Karar | Elediğimiz
   seçenek ve nedeni | Hesap veren | Kaynak | Onay. Hepsine "onay bekliyor" yaz.

4) Tıklanabilir iskelet: üç yolculuk (işveren, aday, yönetişim ekibi). Renksiz, sade
   ekranlar. Her ekranda başlık, yanıtladığı soru, üç katmanın yeri ve taşıdığı
   yönetişim öğesi yazsın. Menü ve geçişler çalışsın. Ekran akışını
   docs/ekran-akisi.md'ye Mermaid ile çiz.

Sürüm kuralını uygula → ver1. Raporun sonunda onayımı bekleyen en önemli beş kararı yaz.
```

<a id="p5"></a>
### Kayıt 5 · 25.12.2026 13:49

Köşeli parantezler doldurulmadı; kararlar ve iskelet değiştirilmeden devam edildi.

```
Kararlar: [hepsi tamam / şunu değiştir: ...]
İskelet: [tamam / şunu değiştir: ...]

AGENTS.md'ye uy, ver1'den devam et. Bu adımda görünümü güzelleştirme; ürünün içini kur.

1) Sentetik veri: yaklaşık 1.200 başvuru, sabit tohum sayısı. Gerçek hayattaki
   dağınıklık bilerek içinde olsun: okunamayan dosya, eksik bilgi, "ODTÜ / METU"
   gibi farklı yazımlar, serbest metinde telefon ve aile bilgisi, özgeçmişe
   gizlenmiş bir talimat (H6 s.14). Üretim yöntemini, dağılımı ve kimin eksik temsil
   edildiğini README'ye yaz (H7 s.12 ve s.14).
2) Sıralama: ilandaki işe ilişkin ölçütlerin karşılanmasına bakan açık kurallar.
   Yaş, cinsiyet, askerlik, fotoğraf, mezuniyet yılı, okul prestiji ve davranış
   verisi hesaba girmez (H9 s.7). Geçmiş "ele" tıklamaları etiket olmaz (H7 s.9).
   Grup bilgisi yalnız adillik ölçümü için ayrı tutulur.
3) Sonuç kesin puan değil bant olsun. Kararsız kalınan aday "emin değiliz",
   okunamayan "değerlendirilemedi" olur; ikisi de insana gider.
4) Özet: maskeli metinden beş cümle, her cümlenin özgeçmişteki yeri belli. Özet
   sıralamayı etkilemez ve kararın nedeni diye sunulmaz (H10 s.7).
5) İlan kontrolü: "genç ve dinamik", "askerliğini tamamlamış" gibi ifadeler
   düzelmeden sıralama açılmaz.
6) Karar kaydı: H10 s.8'deki alanlar.

Her kural için önce başarısız olan testi göster, sonra kuralı yaz. Masum ifadelerin
takılmadığını da test et ("SQL raporlaması", "sağlık sektörü"). docs/kod-rehberi.md'de
her dosyayı iki cümleyle anlat; sunumda ben anlatacağım.

Sürüm kuralını uygula → ver2.
```

<a id="p7"></a>
### Kayıt 7 · 25.12.2026 13:49

```
AGENTS.md'ye uy, ver2'den devam et. Kod yazmadan önce iki farklı tasarım yönünü aynı
aday kartı üzerinde göster, birini öner ve gerekçesini yaz; beklemeden onunla devam et.
Ürün insanların güvenerek kullanacağı gerçek bir iş ilanı sitesi gibi dursun: sakin,
okunaklı, bol boşluklu. Rozet yığını, süslü geçişler ve pano görüntüsü istemiyorum.

İşveren yolculuğu:
1) İlan: sorunlu ifadeyi yerinde göster, nedenini söyle, düzeltme öner.
2) Liste: ilk 50 ve geri kalanlar. Geri kalanlara "düşük uygunluk" deme; hepsine aynı
   kolaylıkla ulaşılsın. İşveren listeyi kapatmadan önce geri kalanlardan rastgele
   seçilmiş birkaç kişiye de baksın (H8 s.19: kimsenin görmediği aday fiilen elenmiştir).
3) Aday sayfası: Bakış → Neden? → Derine in. Lehine ve aleyhine olan, bilinmeyen,
   verinin kaynağı ve tarihi görünsün. Kesin puan işverene hiçbir katmanda
   görünmesin; ipuçları toplanınca da çıkmasın.
4) Karar: ilerlet, beklet, olumsuz. İşveren öneriye uymayabilir. Olumsuz kararda
   işle ilgili gerekçe zorunlu; korumalı bilgi içeren gerekçe kabul edilmez. Toplu
   ret yok. Karar geri alınabilir ve kayda geçer.

Boş, yükleniyor ve hata durumlarını da tasarla. Mesaj ne olduğunu ve ne
yapılacağını söylesin. Sürüm kuralını uygula → ver3.
```

<a id="p9"></a>
### Kayıt 9 · 25.12.2026 13:50

```
AGENTS.md'ye uy, ver3'ün tasarım diliyle devam et. Bu ekranların okuru, on ilana
başvurup yanıt alamamış biri. Ona dürüst, saygılı ve net davran; boş teselli yazma.

1) Başvurmadan önce: yapay zekanın ne yaptığı, ne yapmadığı, hangi verinin hangi
   amaçla kullanıldığı, hangisinin kullanılmadığı, kimin göreceği (H6 s.11, H12 s.6).
   Kısa metin ilk katmanda, tamamı derin katmanda.
2) Sistem beni nasıl okudu?: adayın özgeçmişinden çıkarılan bilgiler. Yanlışı
   düzeltir, eksiği ekler; düzeltme değerlendirmeyi yeniler ve kayda geçer.
3) Başvurum ne durumda?: insan baktı mı, bakmadı mı açıkça yazar.
4) Neden bu sonuç?: sade dille iki-üç neden ve yapabileceği şey (H8 s.14).
   Başka adaylar ve sıra numarası görünmez.
5) İtiraz: ne yazacağını kolaylaştır. İtirazın Model Sahibine gittiğini, bir insanın
   inceleyeceğini ve ne zaman yanıtlanacağını göster (H5 s.8). Süre bizim
   varsayımımızsa öyle yaz.

Uçtan uca bağla: adayın düzeltmesi ve itirazı işveren tarafında ve karar kaydında
görünsün. Bunu testle kanıtla. Sürüm kuralını uygula → ver4.
```

<a id="p10"></a>
### Kayıt 10 · 25.12.2026 13:51

```
AGENTS.md'ye uy, ver4'ten devam et. Roller: Model Sahibi, Risk ve Uyum, Veri
Gözetmeni, Denetçi. Her rol yalnız kendi işine gerekeni görsün. README'ye bunun gerçek
sunucu güvenliği olmadığını yaz.

1) İzleme: önce "bugün ilgilenmeniz gereken ne var?", sonra göstergeler. Her gösterge:
   değer, eşik, aşılırsa ne yapılır, kim hesap verir, ne zaman ölçüldü (H3 s.14).
   Veri kalitesi, kayma (PSI 0,10 ve 0,25; H11 s.7), ayrımcı etki oranı (0,80; H9 s.11)
   ve eşit fırsat farkı (H9 s.13). Hesabı derin katmanda sayılarla göster. Eşit fırsat
   için gerçek sonuç gerekir; yoksa "ölçülmedi" yaz.
2) Durdurma: yetki Model Sahibinde. Durunca işveren sırasız liste ve kısa bir açıklama
   görsün. Yeniden açmak gerekçe ve onay istesin. Olay, H11 s.8'deki beş adımla ilerlesin.
3) İtirazlar: gelen itiraz, ilgili karar kaydı, insan kararı, adaya giden yanıt.
4) Karar kaydı: bir kararı bul, o günkü veri ve kural sürümüyle yeniden göster.
   Kimin hangi başvuruyu açtığı da kaydolsun.
5) Sistem kartı: H8 s.10'daki sekiz bölüm; sınırlar ve kullanım dışı alanlar en görünür
   yerde. İş sözlüğü ve soyağacı buradan açılsın; H4 s.17'deki beş soru beş dakikada
   yanıtlansın.
6) Kararlarımız: aldığımız kararlar, elediğimiz seçenekler, nedeni ve hesap veren.
7) Yönetişim görünümü anahtarı: kapalıyken normal ürün. Açılınca her önemli öğenin
   yanında karar, neden, hesap veren ve slayt yazsın. Bağsız öğe kalmadığını test etsin.

Sürüm kuralını uygula → ver5.
```

<a id="p12"></a>
### Kayıt 12 · 25.12.2026 13:52

```
AGENTS.md'ye uy, ver5'ten devam et. Yeni özellik ekleme. Ürünü üç gözle baştan sona
kullan: acelesi olan bir İK uzmanı, olumsuz yanıt almış bir aday, kuşkucu bir denetçi.

Şunları ara:
- İlk katmanda anlaşılmayan ya da gereksiz duran cümle; yalnız derin katmanda kalmış
  kritik bilgi.
- "Derine in" dendiğinde boş ya da yüzeysel kalan yer.
- Bir ekranda gizlenip başka ekrandan sızan bilgi.
- Bir insana hiç görünmeden elenen aday.
- Çalışmayan düğme, geri dönülemeyen ekran, sıfırlanan seçim.
- 360 piksel genişlikte taşma, klavyeyle ulaşılamayan öğe, yalnız renkle anlatılan durum.

Önce bulguları önem sırasıyla yaz, sonra hepsini düzelt. Düzeltemediğini
docs/bilinen-sinirlar.md'ye ekle. Bu senin denetimin; kullanıcı testi diye yazma.

Sonra gerçek test için docs/test-gorevleri.md hazırla: 10 dakikalık, yönlendirmeyen 5
görev (en az biri derin katmana inmeyi gerektirsin) ve boş not formu. Ana senaryoyu
2-3 dakikalık canlı demo olarak da sırala. Sürüm kuralını uygula → ver6.
```

<a id="p14"></a>
### Kayıt 14 · 25.12.2026 13:53

Köşeli parantezler boştu: test henüz yapılmamıştı.

```
ver6'yı iki kişi 10'ar dakika kullandı. Notlarım:
P1 (kim, hangi rolü denedi): [ne yapamadı / ne anlamadı / neye güvenmedi / kendi cümlesi]
P2 (kim, hangi rolü denedi): [ne yapamadı / ne anlamadı / neye güvenmedi / kendi cümlesi]

AGENTS.md'ye uy. Yalnız bu notları kullan, eksik yeri doldurma. docs/kullanici-testi.md:
Ne gördük? | Neden oldu? | Neyi değiştirdik? | Neyi değiştirmedik ve neden?
En önemli üç sorunu düzelt; değişen ekranların önceki ve sonraki hâlini rapora koy.
Bir düzeltme yönetişim kararıyla çelişiyorsa kararı sessizce bozma, bana sor.
Sürüm kuralını uygula → ver7.
```

<a id="p15"></a>
### Kayıt 15 · 25.12.2026 13:55

```
AGENTS.md'ye uy, ver7'den devam et.
1) docs/esleme-tablosu.md: Ekran | Yönetişim Dosyası'ndaki bulgu | Karar | Yönetişim öğesi
2) docs/tasarim-gerekcesi.md ve PDF'i: en fazla 2 sayfa. Neden üç katman, neyi
   bilerek yapmadık, testten ne öğrendik?
3) README: ürün, yerel çalıştırma, sentetik verinin üretimi, sınırlar, kaynaklar ve
   lisanslar. GitHub'a yükleme ve Pages'te yayımlama adımlarını tek tek yaz.
4) Son denetim: docs/hoca-kurallari.md'yi H13 s.9'daki gibi işaretle: ✓ var, ≈ kısmen,
   ✗ yok. Kanıt olarak ekranı ve dosyayı göster; göremediğine ✓ verme.
5) Bölüm 5'teki altı teslimi, günlükte en az 12 kaydı ve en az 3 gerçek yapay zeka
   yanılmasını say. Eksik olanı doldurma, "eksik" yaz.
6) Sunumda gelebilecek 10 soruyu ve kısa yanıtlarını yaz (docs/sunum-sorulari.md).
Depoyu boş bir klasörde README'deki adımlarla sıfırdan çalıştırıp dene.
Sürüm kuralını uygula → ver8. Teslimden önce benim yapmam gerekenleri ayrı listele.
```

<a id="p17"></a>
### Kayıt 17 · 25.12.2026 13:46

```
Bu chatteki iz A olarak yapılan dosyanın ayrı bir kopyasını oluştur. Yani eskisi olduğu
yerde dursun. Sen bu yeni chatte önceki chatlerdeki parametrelere göre daha anlaşılabilir
ve daha teknik bir site yap. Daha çok logo daha çok user interface için kullanılabilir
şeyler yapabilirsin. Mesela işveren aday teknik ekip gibi olan farklı katmanlar var ya bu
projelerde?Onları daha belirgin bir şekilde kenar bölmeye (ayrı bir yer yani)koy. O tuşa
basıldığında kişi gerçekten bir ekren görsün. Bu ekranı fake metriklerle de dolrurabilirsin
ya da cidden oluşturduğun aday durumuna göre istatistik yapabilirsin (yani siteyi gerçek
bir son ürünmüş gibi kurgula). Burada amacımız her yönetişimin olduğu sekansta o kişilerin
gerçek bir ekran ile karşılaşması ve daha interaktif bir deneyim sundurmamız. Yaptığın her
büyük değişimde versiyonlama yap 08.1/08.2 gibi bunu bu chatte sadece iz A için yap.
Hocanın istediği bilgileri asla geçme ve hepsini yine dahil et. En önemli kısım bu.
```

<a id="p21"></a>
### Kayıt 21 · 25.12.2026 15:23

```
iz A için README yaz
```

<a id="p22"></a>
### Kayıt 22 · 25.12.2026 16:40

```
08.4 ile birlikte raci matris ab yasası. İş dağılımı. Metadata düzenlemesi. Ai kartı ve
güvenlik gibi diğer konuların hepsini doldur ve düzenle yeni sürümü şimdi yap. Bütün
slaytlardaki konuları içersin
```

<a id="p25"></a>
### Kayıt 25 · 25.12.2026 18:09

```
Bu sunumun neyi anlattığını da ekle girişte bir sekme ile göster nelerin niye çalıştığını
vs falan. Hangi şeye tailored olduğunu sor. Başka işverenlerin durumlarına göre de başka
şeyler yap. Mesela sıfırdan biri bir işveren olabilsin yazı yazsın ve ayrı sonuç alsın.
Farklı adaylar buna başvurabilsin interaktiv olsun. İk ayrı şeyler yapabilsin. Slaytlarda
eksik bir yer varsa hepsini eklemeyi unutma
```

<!-- prompt -->
