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
    N["Sistem kartı"]
    O["Kararlarımız"]
  end
  E -. başvuru .-> B
  B -. "Excel için kanıt bulunamadı" .-> G
  H == itiraz ==> J
  F -. düzeltme .-> B
  K == "aynı durumdaki herkes düzelir" ==> B
  K -. yanıt .-> G
  C -. her karar kaydolur .-> M
  L -. sıralama kapanır .-> B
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
| Yönetişim ekibi | Sistem kartı | Bu sistem ne yapar, nerede yanılır, nerede kullanılmaz? | Sınırlar ve kullanım dışı alanlar | Ne için yapıldı, kimi etkiler | Sözlük, soyağacı, sekiz bölümlü kart, beş dakika testi |
| Yönetişim ekibi | Kararlarımız | Neyi neden böyle yaptık, neyi yapmadık? | Bütün kararlar, tek cümleyle | Elenen seçenek ve nedeni | Hesap veren, slayt, Dosya bölümü, bağlı ekranlar |
<!-- ekranlar:son -->
