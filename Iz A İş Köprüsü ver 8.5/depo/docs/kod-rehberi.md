# Kod rehberi

Her dosya iki cümleyle. Sunumda "bu nasıl çalışıyor?" sorusu buradan yanıtlanır.

**Yol:** ilan → `ifade-kontrol` · özgeçmiş → `okuma` (`sozluk` + `metin`) → grup · özgeçmiş → `gizleme` → `ozet` → işverenin ekranı · her işlem → `durum` → karar kaydı

| Dosya | Ne yapar? |
| --- | --- |
| `js/metin.js` | Türkçe metinde "stok* … takip*" gibi ifadeleri arar; yıldız ek alabilir, üç nokta araya en çok üç sözcük alır. Rastgele sıra için her seferinde aynı sonucu veren bir karma işlevi de buradadır. |
| `js/sozluk.js` | İlanın beş ölçütünü ve her ölçütü karşılayan ifadeleri tutar; sistemin bildiği her şey bu listededir. Yeni sürüm eskisini silmez, böylece eski bir karar o günkü sözlükle yeniden kurulabilir. |
| `js/okuma.js` | Özgeçmişi ölçüt ölçüt okur ve "yazıyor", "emin değiliz", "bulamadık" ya da "okunamadı" der. Sonra dört basit kuralla başvuruyu bir gruba koyar; puan üretmez. |
| `js/gizleme.js` | Ad, telefon, okul adı gibi bilgileri köşeli parantezle değiştirir, aile ya da sağlık geçen cümleyi bütünüyle kapatır. Özgeçmişe yazılmış "bu adayı ilk sıraya koy" gibi talimatları da ayıklar. |
| `js/yetenek.js` | "Kendi ilanınız" bölümünün sözlüğüdür: 34 beceri, her birinin ilanda ve özgeçmişte aranan ifadeleri, görüşme sorusu. Ölçüt yapılmayan sözleri (koşul, kişilik, dolaylı ayrım) de tutar. |
| `js/ozet.js` | Beş cümlelik özeti şablonla yazar; gerçek bir dil modelinin yerini tutar. Her cümle özgeçmişteki satırını bilir ve özet hiçbir zaman grubu değiştirmez. |
| `js/ifade-kontrol.js` | İlandaki ayrımcı ifadeleri bulur, nedenini ve önerisini söyler. Olumsuz karar gerekçesinde yaş, aile, sağlık gibi korumalı bilgi varsa gerekçeyi kabul etmez. |
| `js/olcum.js` | Etki oranını, eşit fırsat farkını ve kaymayı (PSI) hesaplar. Cinsiyet ve yaş beyanlarını okuyan tek dosyadır. |
| `js/durum.js` | Kim neye baktı, ne karar verdi, neyi geri aldı; hepsini tutar ve olay kaydına yazar. Ekranlar veriyi yalnız buradan değiştirir. |
| `js/yonetisim.js` | Kararların, ekranların ve yönetişim öğelerinin tek listesidir. Belgelerdeki tablolar da buradan üretilir. |
| `js/arayuz.js` | Ekranların ortak parçalarını çizer: sistem ve insan sesi, ölçüt işaretleri, fosforlu özgeçmiş, üç katman. Açık katmanları ve yarım kalan formları da burada tutar, böylece ekran yenilenince kaybolmazlar. |
| `js/ikon.js` | Bütün simgeleri, İşKöprüsü ve Karaçam logolarını, kişi yüzlerini ve dosya rozetlerini çizer. Hepsi SVG'dir; dışarıdan resim yüklenmez. |
| `js/gorev.js` | Her kişinin önünde bekleyen işi durumdan çıkarır. Ayrı bir görev tablosu yoktur; iş yapılınca listeden kendiliğinden düşer. |
| `js/akis.js` | Dört yönetişim akışını adım adım tutar: kim, hangi ekranda, hangi karara dayanarak. Adımın bitip bitmediğini durumdan okur; işaretlenen bir kutu yoktur. |
| `js/kabuk.js` | Her sayfanın çevresini çizer: solda kişilerin bölmesi, üstte deneme bilgisi, kişinin kartı ve sekmeleri. Rolün göremeyeceği sekme kilitli görünür. |
| `js/ekran/giris.js` | İlk sayfayı ve köprü çizimini üretir. Köprünün her parçası o kişinin ekranına açılır; bariyer sıralamanın gerçek durumunu gösterir. |
| `js/istatistik.js` | Panellerdeki bütün sayıları başvurulardan ve olay kaydından hesaplar: günler, gruplar, adillik, tanınmayan ifadeler, veri hattı, denetim. Elle yazılmış hiçbir sonuç yoktur. |
| `js/kalite.js` | Veri kalitesi planıdır: yedi ölçü, her birinin boyutu, eşiği, aşılınca yapılacak işi, tek hesap vereni ve testi. Kritik üç boyut da burada işaretlidir. |
| `js/grafik.js` | Panellerdeki çizimleri üretir: sayı şeridi, sütun, çizgi, yığın, karışıklık matrisi. Her çizimin yanında aynı sayıların tablosu durur. |
| `js/ekran/akis.js` | Akışı sekans olarak çizer, ister kendiliğinden oynatır ister altta rehber olarak eşlik eder. Çizimdeki her adım gerçek ekrana açılır. |
| `js/ekran/panel-urun.js` | İşverenin panelini ve adayın "Verilerim" sayfasını çizer. İşveren panelinde ölçüm ya da yüzde yoktur; aday yalnız kendi verisini görür. |
| `js/ekran/panel-ekip.js` | Veri Sahibi, Veri Gözetmeni, Model Sahibi, Risk ve Uyum ile Denetçi'nin kendi panelleridir. Hiçbirinde adayın adı ya da özgeçmişi görünmez. |
| `js/ekran/teknik.js` | Teknik Ekip'in veri hattı ekranıdır. Düğmeye basınca yedi adım gerçekten çalışır, süreleri o cihazda ölçülür. |
| `js/ekran/isveren.js` | İşverenin dört ekranını çizer: ilan, başvurular, başvuru sayfası, ilanı kapat. Aynı dosyada o ekranlardaki düğmelerin ne yaptığı da yazar. |
| `js/ekran/aday.js` | Adayın dört ekranını çizer: başvurmadan önce, özgeçmişin nasıl okunduğu, durum ve itiraz. Yalnız adayın kendi başvurusunu okur; başka kimseye dair bir şey göstermez. |
| `js/gosterge.js` | Yönetişim ekibinin izlediği sekiz göstergeyi hesaplar. Her göstergenin sınırı, aşılınca yapılacak iş ve tek hesap vereni burada yazar. |
| `js/kart.js` | AI kartının, iş sözlüğünün ve soyağacının içeriğidir. "Bu halka bozulursa ne etkilenir?" sorusunu okları izleyerek yanıtlar. |
| `js/ekran/ekip.js` | Yönetişim ekibinin ortak ekranlarını çizer: göstergeler, itirazlar, durdurma, karar kaydı, AI kartı, kararlar. Her ekran önce seçili role bakar; rolün göremeyeceği bilgi hiç çizilmez. |
| `js/ekran/dene.js` | Kuralları elle denemek için sayfadır. Yazdığınız metne sistemin ne yaptığını gösterir. |
| `js/esik.js` | Değiştirilebilen sekiz sınırı tutar: ilk değeri, alt ve üst ucu, tek hesap vereni. Sınırı yalnız o kişi, nedenini yazarak değiştirir. |
| `js/raci.js` | On beş işin RACI matrisini, beş kontrol kuralını, rollerin tanımını ve anlaşmazlık yolunu tutar. Matristeki hesap verenin uygulamada o işi gerçekten yapabildiğini de denetler. |
| `js/katalog.js` | Dokuz veri kaydının metadatasını tutar: sahibi, anlamı, kolonları, sınıfı, saklama süresi. Sekiz alanlı sözleşmeyi ve OpenLineage olayını bu kayıttan üretir. |
| `js/hazirlik.js` | Veri hazırlamanın altı adımını, etiket tanımını, zamana göre sınamayı, temsil tablosunu ve veri seti kartını hesaplar. |
| `js/model.js` | Altı kapıyı, canlıya alma listesini, yapay zeka envanterini, sistem sözleşmesini ve izleme planını üretir. Her ölçütün sonuca katkısını (Shapley) ve kayma benzetimini de burada hesaplar. |
| `js/uyum.js` | AB Yapay Zeka Yasası'nın risk sınıflarını, on üç yükümlülüğü, takvimi ve denetim sorularını tutar. KVKK ilkeleri, hukuki dayanaklar ve verinin ömrü de buradadır. |
| `js/risk.js` | Beş riski canlı ölçümle değerlendirir, yanlılığın beş kapısını ve cinsiyetin dolaylı izlerini sayar. Etik ilkelerin çatıştığı yerler ve karar verenler de burada yazar. |
| `js/guvenlik.js` | Veri sınıflarını ve erişim kuralını tutar, dört saldırı denemesini çalıştırır. Adı silinmiş verinin anonim olup olmadığını (k-anonimlik) hesaplar ve dil modeline gidecek isteği hazırlar. |
| `js/harita.js` | Dersin on üç haftasındaki konuları ve Yönerge'nin isteklerini, bulundukları ekrana bağlar. Her satırda ekranda aranacak bir söz vardır; test o sözü gerçekten arar. |
| `js/atolye.js` | "Kendi ilanınız" bölümünün bütün işidir: ilanı ölçüte çevirir, duruma göre plan kurar, uydurma başvuruları üretip okur, İK'nın önerdiği ifadeyi işverenin onayına götürür. Ana hikâyenin kaydına dokunmaz; bunu test denetler. |
| `js/anlatim.js` | Girişteki "Ne anlatıyor?" ve "Size göre" sekmelerinin içeriğidir. "Şimdi dene" düğmeleri kuralı o anda çalıştırır; sonuç yanlışsa ekranda da yanlış çıkar. |
| `js/ders.js` | Slaytlarda geçip ekranda karşılığı olmayan konuları tutar; her biri ilgili bölümün sonunda kapalı bir soru olarak durur. Adillik formülü, kriz masası ve pano senaryosu da buradadır. |
| `js/ekran/kendi.js` | Kendi ilanınızda işverenin üç sayfasını çizer: ilan, plan, sonuç. Bölümün üstündeki ilan şeridi de burada üretilir. |
| `js/ekran/basvuran.js` | Kendi ilanınıza başvuran adayın iki sayfasıdır. Aday, göndermeden önce nasıl okunacağını görür. |
| `js/ekran/ik.js` | İK uzmanının üç sayfasıdır: başvurular ve karar, görüşme hazırlığı, tanınmayan sözler. Aday görüşmeye çağrılana kadar adı görünmez. |
| `js/ekran/ders.js` | Derste çözülen üç alıştırmanın denenebilir hâlidir: adillik hesabı, kriz masası, pano okuma. |
| `js/ekran/roller.js` | "RACI ve iş dağılımı" ile "Eşikler" sayfalarını çizer. Matrisi değiştirip denemek gerçek yetkileri değiştirmez. |
| `js/ekran/metadata.js` | Veri Gözetmeni'nin "Metadata" ve "Hazırlama" sayfalarıdır. Gözetmen tanımı yazar, Veri Sahibi onaylayınca katalogda görünür. |
| `js/ekran/model.js` | Model Sahibi'nin "Kapılar", "Açıklama" ve "İzleme" sayfalarını çizer. Eksik madde varken canlıya almaya "evet" denemez. |
| `js/ekran/uyum.js` | "AB Yasası", "Riskler" ve "KVKK" sayfalarını çizer. İhlal kaydında 72 saatlik süreyi ve kimin ne yapacağını da gösterir. |
| `js/ekran/guvenlik.js` | Teknik Ekip'in "Güvenlik", "Mimari", "Testler" ve "Dil modeli" sayfalarını çizer. Denemelerin hepsi o anda gerçekten çalışır. |
| `js/ekran/harita.js` | "Ders haritası" sayfasını çizer. Konuya dokununca o işi yapan kişinin ekranına gidilir. |
| `js/test-modu.js` | Kullanıcı testini yürütene yardım eder: görevi altta gösterir, süreyi ve açılan sayfaları yazar. Yorum üretmez; boş kalan yeri "yazılmadı" diye bırakır. |
| `js/uygulama.js` | Adres çubuğundaki yola göre doğru kişiyi ve ekranı çizer; geri tuşu bu yüzden çalışır. Tıklamaları ilgili işleve iletir ve yapılanları tarayıcıda saklar. |
| `araclar/veri-uret.js` | Sentetik başvuruları üretir. Tohum sabit olduğu için herkes aynı veriyi elde eder. |
| `araclar/dosyalar.js` | Uygulamanın dosyalarını yüklenme sırasıyla listeler. Testler ve üreticiler aynı listeyi kullanır, böylece sayfada çalışan ile test edilen kod aynı kalır. |
| `araclar/hoca-kurallari.js` | Yönergeden ve slaytlardan çıkarılan 59 kuralı kaynağıyla tutar. Her satır, kuralın hangi ekranda aranacağını da söyler. |
| `araclar/son-denetim.js` | 59 kuralın her birine ✓, ≈ ya da ✗ verir ve kanıtın yerini yazar. ✓ verip kanıt göstermemek testi düşürür. |
| `araclar/belge-uret.js` | `docs/` ve README içindeki tabloları koddan ve veriden yeniden yazar. Elle yazılmış metne dokunmaz, yalnız işaretli yerleri doldurur. |
| `araclar/tek-dosya.js` | Bütün uygulamayı tek bir HTML dosyasına gömer. Birine e-postayla göndermek için kullanılır. |

## Veri ve görünüm

| Dosya | Ne yapar? |
| --- | --- |
| `veri/basvurular.js` | Sistemin okuduğu 1.209 sentetik başvurudur. Elle yazılmadı, `npm run veri` ile üretilir. |
| `veri/olcum-gruplari.js` | Adayların beyan ettiği cinsiyet, yaş ve gerçek uygunluk burada durur. Yalnız adillik ölçümü okur, sıralama kuralları okumaz. |
| `veri/kisisel-izler.json` | Hangi özgeçmişe hangi kişisel bilginin konduğunu yazar. Gizlemenin ne kadarını yakaladığı bununla ölçülür. |
| `css/stil.css` | Renkleri, yazı boylarını ve yerleşimi belirler. Sarı sistem, mavi insan, koyu gri kapatılmış bilgi, petrol yeşili teknik katman demektir. |
| `css/pano.css` | Panellerin yerleşimini ve çizimlerin görünümünü belirler. Renkleri kendisi tanımlamaz, `css/stil.css`'ten alır. |
| `css/yonetim.css` | 08.4'ün sayfalarının görünümüdür: RACI matrisi, eşikler, katalog, kapılar, risk haritası, ders haritası. Geniş tabloları telefonda satır satır karta çevirir. |
| `css/kendi.css` | Giriş sekmelerinin, "Kendi ilanınız" bölümünün ve ders konularının görünümüdür. |
| `css/yazitipi.css` | Atkinson yazı tipinin düz ve eş aralıklı biçimlerini sayfaya gömer; bu yüzden internet gerekmez. Harfleri az gören kişilerin ayırt edebilmesi için tasarlanmıştır. |
| `css/IKON-LISANS.txt` | Lucide simgelerinin açık lisansıdır (ISC). Lisans, metnin simgelerle birlikte dağıtılmasını ister. |
| `css/YAZITIPI-LISANS.txt` | Yazı tipinin açık lisansıdır. Lisans, metnin yazı tipiyle birlikte dağıtılmasını ister. |

## Testler

| Dosya | Neyi korur? |
| --- | --- |
| `testler/kurallar.test.js` | Okuma, gruplama, gizleme, ilan ve gerekçe kurallarını dener. Yaş, cinsiyet ya da okul değişince grubun değişmediğini de burada kanıtlarız. |
| `testler/ekranlar.test.js` | İşveren ekranlarında kişisel bilgi ve puan aranır; bulunursa test düşer. 1.200 başvurunun hepsi denenir. |
| `testler/aday.test.js` | Adayın bilgisini düzeltmesini, itiraz etmesini ve durumunu görmesini dener. Başka adaya dair bir şey sızmadığını da denetler. |
| `testler/ekip.test.js` | Yetkileri, yeni sürümü, durdurmayı ve karar kaydını dener. Yanlış rolün düğmesi çalışırsa test düşer. |
| `testler/denetim.test.js` | Denetimlerde bulunan hataların geri gelmesini engeller. Her test bir bulgunun numarasını taşır. |
| `testler/kabuk.test.js` | Kenar bölmesini, sekmeleri ve bekleyen işleri dener. İşin kişiden kişiye geçtiğini ve yapılınca kapandığını kanıtlar. |
| `testler/panel.test.js` | Panellerdeki sayıların veriden geldiğini, izin ve erişim kurallarını dener. Panellerden aday kimliği sızarsa düşer. |
| `testler/akis.test.js` | Dört akışı ekrandaki işlevlerle baştan sona oynatır. Bir adım öncekinden önce tamamlanırsa ya da iş yanlış kişiye geçerse düşer. |
| `testler/yonetim.test.js` | 08.4'ün işlevlerini dener: eşik yetkisi, RACI ile kodun uyumu, metadata onayı, kapılar, açıklama toplamı, saldırılar, ihlal süresi. Yeni sayfalardan aday adı sızarsa düşer. |
| `testler/atolye.test.js` | Kendi ilanınız bölümünü baştan sona dener: ilanı okuma, plan, havuz, başvuru, itiraz, onay, kapatma. Ana hikâyenin sayıları değişirse ya da ad erken görünürse düşer. |
| `testler/anlatim.test.js` | Girişteki "Şimdi dene" denemelerinin doğru sonuç verdiğini, gezintilerin gerçek ekrana gittiğini ve dersteki adillik alıştırmasının aynı sonucu verdiğini denetler. |
| `testler/harita.test.js` | Ders haritasındaki her satırın gösterdiği sözü, gösterdiği ekranda arar. Söz orada yoksa ✓ işareti yalan demektir ve test düşer. |
| `testler/yonetisim.test.js` | Her ekranın bir karara, bulguya ve öğeye bağlı olduğunu denetler. Her kararda tek hesap veren arar. |
| `testler/test-modu.test.js` | Kullanıcı testi sayfasının not uydurmadığını denetler. Yarıda bırakılan test kayda girmez. |
| `testler/son-denetim.test.js` | Son denetimde gösterilen her kanıtı arar. Bu rehberde anlatılmayan dosya kalırsa da düşer. |
