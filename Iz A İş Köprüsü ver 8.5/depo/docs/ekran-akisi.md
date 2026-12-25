# Ekran akışı

## Ana senaryo

Nermin Hanım'ın Excel bilgisi özgeçmişinde başka bir adla yazıyor. Sistem bunu tanımıyor ve onu geride bırakıyor. İtirazı, aynı şeyi yazan herkesi düzeltiyor.

```mermaid
flowchart TD
  subgraph IS["İşveren · Tolga Bey"]
    A["İlan<br/>sorunlu ifade düzelir"] --> B["Başvurular<br/>dört grup"]
    B --> C["Başvuru sayfası<br/>kanıt, belirsizlik, karar"]
    C --> D["İlanı kapat<br/>rastgele üç kişi"]
  end
  subgraph AD["Aday · Nermin Hanım"]
    E["Başvurmadan önce<br/>yapay zeka bildirimi"] --> F["Özgeçmişim nasıl okundu?"]
    F --> G["Başvurum ne durumda?"]
    G --> H["İtiraz et"]
  end
  subgraph EK["Yönetişim ekibi"]
    I["Bugün<br/>göstergeler"] --> J["İtirazlar<br/>insan kararı"]
    J --> K["Yeni kural sürümü<br/>adillik ölçülür, onaylanır"]
    I --> L["Durdur ve aç"]
    M["Karar kaydı"]
    N["AI kartı"]
    O["Kararlarımız"]
    P["RACI ve eşikler<br/>her işte tek hesap veren"]
    Q["Kapılar ve AB Yasası<br/>açılabilir mi?"]
    R["Metadata, KVKK, riskler"]
  end
  subgraph TE["Teknik ekip · Barış Bey"]
    S["Veri hattı ve testler"]
    T["Güvenlik ve mimari"]
  end
  E -. başvuru .-> B
  B -. "Excel için kanıt bulunamadı" .-> G
  H == itiraz ==> J
  F -. düzeltme .-> B
  K == "aynı durumdaki herkes düzelir" ==> B
  K -. yanıt .-> G
  C -. her karar kaydolur .-> M
  L -. sıralama kapanır .-> B
  P -. sınırlar .-> K
  S -. okunan veri .-> B
  R -. izin ve tanım .-> S
  T -. kilitler .-> M
  K -. ölçüm sonucu .-> Q
```

## Bir ekranın içi: üç katman

```mermaid
flowchart LR
  B["Bakış<br/>Sonuç ne? Ne yapabilirim?"] --> N["Neden?<br/>2-3 neden, eksik bilgi"] --> D["Derine in<br/>hesap, veri, sürüm, hesap veren"]
  Y{{"Rolün yetkisi<br/>üç katmanda da aynı"}} --- B
  Y --- N
  Y --- D
```

## Ekranlar

<!-- ekranlar:bas -->
| Rol | Ekran | Yanıtladığı soru | Bakış | Neden? | Derine in |
| --- | --- | --- | --- | --- | --- |
| İşveren | İşveren paneli | İlanım ne durumda, nerede kaldım? | Gelen, bakılan ve karar verilen başvurular; sıradaki iş | Hangi gruba hiç bakılmadığı ve bunun neden önemli olduğu | Sayıların kaynağı, sürüm, veri tarihi |
| İşveren | İlan | Bu ilanla sıralama açılabilir mi? | Sorunlu ifade var mı, varsa yerinde işaretli | İfade kimi, neden dışarıda bırakıyor; yerine ne yazılabilir | Kontrol listesi, dayanak, hesap veren |
| İşveren | Başvurular | Kime önce bakmalıyım, geride kim kaldı? | Dört grup ve her grupta kaç kişi olduğu; hepsine aynı kolaylıkla ulaşılır | Gruplar neye göre ayrıldı; sistem nerede emin değil | Kural, sürüm, veri tarihi, kullanılmayan bilgiler |
| İşveren | Başvuru sayfası | Bu kişi hakkında ne biliyoruz, ne bilmiyoruz? | Hangi ölçüt kanıtlandı, hangisi belirsiz; karar düğmeleri | Her ölçütün özgeçmişteki cümlesi; özet ve kaynağı | Eşleşen ifade, sürümler, gizlenen bilgiler, karar no |
| İşveren | İlanı kapat | Kapatmadan önce atladığım biri var mı? | Bakılmamış başvurulardan rastgele üç kişi | Neden bu üç kişiye de bakılıyor | Seçimin nasıl yapıldığı, kaç başvurunun hiç açılmadığı |
| Aday | Başvurmadan önce | Başvurursam bana ne olacak? | Yapay zeka ne yapıyor, ne yapmıyor; kararı kim veriyor | Hangi bilgi hangi amaçla kullanılıyor, hangisi kullanılmıyor | Aydınlatma metninin tamamı, saklama süresi, haklar |
| Aday | Özgeçmişim nasıl okundu? | Sistem beni doğru anlamış mı? | Bulunan ve bulunamayan ölçütler | Her ölçüt için özgeçmişteki cümle | Eşleşen ifadeler, okuma tarihi, gizlenen bilgiler |
| Aday | Başvurum ne durumda? | Biri başvuruma baktı mı, sonuç neden böyle? | İnsan baktı mı bakmadı mı; şimdi ne yapabilirim | Sade dille iki üç neden | Olan bitenin tarihli dökümü, karar no, sürüm |
| Aday | İtiraz et | Yanlışsa kime, nasıl söylerim? | İtirazı kimin okuyacağı ve ne zaman yanıtlayacağı | Neyi yazmak işe yarar | Yasal haklar, itirazın geçtiği adımlar |
| Aday | Verilerim | Hangi bilgim kime gidiyor, başvuruma kim baktı? | Özgeçmişin kendi gözünden ve işverenin gözünden görünümü; kimin baktığı | Hangi bilgi neden açık, hangisi neden kapalı | Verinin kopyası, saklama süresi, haklar |
| Kendi ilanınız | İlanı kurun | Sıfırdan bir ilan yazsam sistem ondan ne anlar? | İlan metni, sistemin çıkardığı ölçütler, düzelmesi gerekenler | Hangi söz neden ölçüt olmadı | Her ölçütte aranan ifadeler |
| Kendi ilanınız | Size göre plan | Benim durumumda sistem ne yapmalı, ne yapmamalı? | Açılabilir mi, sistem ne yapacak, kim karar verecek | Her önlemin nedeni ve başka işverenlerdeki hâli | Hesap veren ve kaynak |
| Kendi ilanınız | Sonuç | Hangi ölçüt kimi geride bırakıyor? | Gruplar, onay bekleyen ifadeler, İK'nın kararları | Bir ölçütü gevşetince ne değişir | Kayıt, sürüm, aynı özgeçmişin başka ilandaki sonucu |
| Kendi ilanınız | İlana başvurun | Özgeçmişimi göndermeden nasıl okunacağını görebilir miyim? | Açık ilanlar, özgeçmiş alanı, göndermeden önce okunuş | Aynı işi bilen iki kişinin neden farklı okunduğu | İK uzmanının göreceği gizlenmiş metin |
| Kendi ilanınız | Başvurunuzun sonucu | Ne anlaşıldı, karar ne, itiraz edebilir miyim? | Bulunan, belirsiz ve bulunamayan ölçütler; insanın kararı | Kararın gerekçesi | İtirazın geçtiği adımlar |
| Kendi ilanınız | İK masası | Kime bakayım, geride kim kaldı? | Gruplar ya da geliş sırası, başvuru sayfası, karar | Bu kişi neden bu grupta | Eşleşen ifadeler ve sürüm |
| Kendi ilanınız | Görüşme hazırlığı | Bu adaya ne sorayım, neyi sormayayım? | Adaya özel sorular, yan yana karşılaştırma, soru denetimi | Her sorunun nedeni | Sorulmayacak konuların listesi |
| Kendi ilanınız | Sözler ve itirazlar | Sistem hangi sözü tanımıyor, bunu kim düzeltir? | Tanınmayan cümleler, itirazlar, önerilen ifadeler | Bir ifade eklenince kaç kişinin okunuşu değişir | Sürümler ve onaylar |
| Yönetişim ekibi | Veri izinleri | Aday verisi neye, kimin için kullanılabilir? | İki kullanım izni ve bekleyen erişim istekleri | İzin kalkarsa ne durur, erişim neden tek kayıtla sınırlı | Alan alan envanter: kişisel mi, kim görür, neden kullanılmaz |
| Yönetişim ekibi | Veri kalitesi | Veri bu iş için yeterince iyi mi? | Eşiğini aşan ölçüler ve sistemin tanımadığı ifadeler | Aşılınca ne yapılır, kaynağında mı akışta mı düzelir | Hesap, test, hesap veren |
| Yönetişim ekibi | Sistem | Sistem çalışıyor mu, insanlar ona nasıl uyuyor? | Sistemin durumu, yayındaki sürüm ve bekleyen iş | Hangi ölçütte emin değil | İnsan kararı ile öneri yan yana; sürüm geçmişi |
| Yönetişim ekibi | Adillik | Sistem iki gruba aynı mı davranıyor, fark nereden geliyor? | Etki oranı ve sınırı; iki grubun sonucu yan yana | Fark hangi ölçütten doğuyor | Üç adillik ölçüsü ve neden ikisinin seçildiği |
| Yönetişim ekibi | Denetim | Kayıtlar eksiksiz mi, kurallar gerçekten uygulanmış mı? | Kayıtların üzerinde çalışan dokuz soru | Soru neden soruluyor, hangi kayıt eksik | Olay kaydının tamamı, süzgeçle |
| Teknik ekip | Veri hattı | Hat çalışıyor mu, veri nerede takılıyor? | Yedi adım, her adımda kaç başvuru | Adım ne yapar, nerede durur | Ölçülen süre, günlük, kod dosyası |
| Yönetişim ekibi | Göstergeler | Bugün ilgilenmem gereken ne var? | Sınırı aşan göstergeler ve bekleyen işler | Göstergenin ne söylediği, aşılırsa ne yapılacağı | Hesap, sayılar, ölçüm zamanı, hesap veren |
| Yönetişim ekibi | İtirazlar | Aday haklı mı, haklıysa başka kim etkilendi? | Bekleyen itiraz, süre ve karar | Adayın sözü ile sistemin okuması yan yana | Aynı ifadeyi yazan kişiler, yeni kural sürümü, adillik ölçümü |
| Yönetişim ekibi | Durdur ve aç | Bir şey ters giderse kim, nasıl durdurur? | Sıralama açık mı, kim durdurabilir | Durunca işverenin ve adayın ne göreceği | Olayın beş adımı, kim ne zaman ne yaptı |
| Yönetişim ekibi | Karar kaydı | Bu karar neden, kimin tarafından, neye dayanarak verildi? | Bir başvurunun başından geçenler | O gün sistem ne gördü, insan ne dedi | O günkü veri ve kural sürümüyle yeniden kurma; kimin açtığı |
| Yönetişim ekibi | AI kartı | Bu sistem ne yapar, nerede yanılır, nerede kullanılmaz? | Sınırlar ve kullanım dışı alanlar | Ne için yapıldı, kimi etkiler | Sözlük, soyağacı, sekiz bölümlü kart, beş dakika testi |
| Yönetişim ekibi | Kararlarımız | Neyi neden böyle yaptık, neyi yapmadık? | Bütün kararlar, tek cümleyle | Elenen seçenek ve nedeni | Hesap veren, slayt, Dosya bölümü, bağlı ekranlar |
| Yönetişim ekibi | RACI ve iş dağılımı | Bu iş kimin, hesabını kim veriyor? | On beş faaliyet, sekiz rol; her satırda tek hesap veren | Beş kontrol kuralı, matrisi değiştirince canlı çalışır | Hukuki roller, anlaşmazlık yolu, sahadan gelen istekler |
| Yönetişim ekibi | Eşikler | Hangi sınırı kim koydu, değişirse ne olur? | Sekiz sınır, bugünkü değeri ve hesap vereni | Kaydırınca ne değişeceği, kaydetmeden önce | Kim, ne zaman, neden değiştirdi |
| Yönetişim ekibi | Metadata ve katalog | Bu veri nerede, ne demek, nereden geliyor? | Dokuz veri kaydı; teknik, iş ve operasyonel bilgisi | Aynı kelimenin üç anlamı ve sayıyı nasıl değiştirdiği | Veri sözleşmesi, kolon düzeyi soyağacı, OpenLineage olayı |
| Yönetişim ekibi | Veri hazırlama | Bu veri bu işe hazır mı, hangi kararlarla hazırlandı? | Altı adım ve her adımda verilen karar | Etiketin neyi ölçtüğü, kimin eksik olduğu | Sızıntı sınaması, köken ve lisans, veri seti kartı |
| Yönetişim ekibi | Gizlilik ve KVKK | Bu veriyi neye dayanarak, ne kadar süre işliyoruz? | Beş ilke ve üründeki karşılığı | Her işlemenin amacı, dayanağı ve süresi | Adayın hakları, saklama döngüsü, 72 saatlik ihlal kaydı |
| Yönetişim ekibi | Yaşam döngüsü kapıları | Sistem canlıya alınabilir mi? | Altı kapı, hangisi açık hangisi kapalı | Canlıya alma kurulunun sekiz maddesi | Yapay zeka envanteri, model sözleşmesi, sistemin katmanları |
| Yönetişim ekibi | Açıklama | Sistem bu başvuruda neye baktı, genelde neye bakıyor? | Bir başvuruda her ölçütün katkısı | Ne değişse grup değişirdi | SHAP hesabı, LIME ile farkı, karar kaydının alanları |
| Yönetişim ekibi | İzleme ve kayma | Sistem bozulursa kim, ne zaman fark eder? | Ne izleniyor, ne sıklıkla, kim bakıyor | Kayma benzetimi: insanlar başka sözcük yazarsa | DataOps ve MLOps döngüsü, yeniden sınama kuralı |
| Yönetişim ekibi | AB Yapay Zeka Yasası | Bu sistem hangi risk sınıfında, ne yapmak zorundayız? | Risk sınıfı ve gerekçesi | Aynı sistem başka işte kullanılırsa sınıfı nasıl değişir | Madde madde yükümlülük, takvim, denetim günü, diğer çerçeveler |
| Yönetişim ekibi | Risk kaydı ve etik | Ne ters gidebilir, yanlılık nereden girer? | Beş model riski; her birinin önlemi ve sahibi | Yanlılığın beş kapısı ve dolaylı izler | Azaltma yolları ve bedeli, çatışan etik ilkeler |
| Teknik ekip | Güvenlik | Kim neye erişebilir, biri kandırmaya kalkarsa ne olur? | Veri sınıfları ve her sınıfın kuralı | Erişim ve saldırı denemesi, canlı | Koruma teknikleri, anonimlik sınaması, gürültü ekleme |
| Teknik ekip | Veri mimarisi | Veri nerede yaşıyor, neden orada? | Seçtiğimiz bileşenler ve elediklerimiz | Ana veri: aynı kişi için tek doğru kayıt | Kavramsaldan fiziksele üç model, veri ürünü, bataklık belirtileri |
| Teknik ekip | Kalite testleri | Veri beklediğimiz gibi mi, kalan hatayı kim kabul etti? | On beklenti; geçen ve kalan | Veriye çekilen röntgen: profil tablosu | Kurala uyan yanlış veri, kalite borcu |
| Teknik ekip | Dil modeline giden istek | Buluttaki dil modeline tam olarak ne gidiyor? | Gidecek metin, kapatılan yerleriyle | Neyin neden kapatıldığı | İsteğin tamamı ve yanıta uygulanan denetim |
<!-- ekranlar:son -->
