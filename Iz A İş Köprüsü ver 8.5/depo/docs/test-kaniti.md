# Test kanıtı: önce başarısız, sonra geçti

Testler kurallardan önce yazıldı. Kuralların yerinde hiçbir şey yapmayan boş işlevler varken 36 testin 24'ü başarısız oldu; geçen 12'si ya karar listesini ya da "masum ifade takılmasın" gibi boş kuralda da doğru olan durumları sınıyor. Asıl kurallar yazılınca hepsi geçti.

Boş kuralda başarısız olanlar:

- üç gerekli ölçüt de kanıtlıysa "önce bakılacaklar"
- belirsiz ifade "emin olamadıklarımız" grubuna gider, elenmez
- okunamayan dosya "karşılamıyor" sayılmaz, ayrı gruba gider
- "Excel bilmiyorum" kanıt sayılmaz
- süre iki yıldan kısaysa ya da yazmıyorsa sistem emin değildir
- çakışan işlerin süresi iki kez sayılmaz
- her kanıt özgeçmişteki satırı ve sözü gösterir
- ilan: yaş ve cinsiyet çağrıştıran ifadeler bulunur
- ilan: bulunan ifadenin yeri, nedeni ve önerisi vardır
- gerekçe: korumalı bilgi içeren gerekçe kabul edilmez
- gerekçe: boş ya da çok kısa gerekçe kabul edilmez
- gizleme: telefon, e-posta, kimlik no, bağlantı ve ad gizlenir
- gizleme: aile, yaş, sağlık, askerlik bilgisi gizlenir
- gizleme: okul adının her yazımı gizlenir, işle ilgili cümle kalır
- gizleme: sentetik özgeçmişlerdeki izlerin en az %99'u yakalanır
- özet beş cümledir, her cümle bir satıra ya da "bilinmiyor"a dayanır ve kişisel bilgi taşımaz
- özgeçmişe gizlenen talimat uygulanmaz, işaretlenir
- karar kaydında H10 s.8 alanları vardır
- sorunlu ilanla sıralama açılmaz
- olumsuz karar gerekçesiz ya da korumalı bilgiyle verilemez; geri alınabilir ve ikisi de kaydolur
- aynı kişinin eski başvurusu birleştirilir, listede bir kez görünür
- etki oranı ve eşit fırsat farkı dersteki örnekle aynı çıkar (H9 s.19)
- PSI: aynı dağılımda sıfır, farklıda artı
- sayfa ile testler aynı dosyaları aynı sırayla yükler

## Son denetim (ver8)

Üç test önce başarısız oldu, düzeltmeden sonra geçti:

- hiç açılmamış başvuruya karar verilemez (B16)
- ekranda "varsayım" denen her sınır varsayım listesinde de var (B17)
- kod rehberi depodaki her kod ve veri dosyasını anlatır (19 dosya eksikti)

Ana senaryo ayrıca gerçek bir tarayıcıda (Chrome) iki ekran boyutunda oynatıldı: 14 ekran, hata yok. 3.000 rastgele tıklamada da hata çıkmadı. Bunlar yapay zekanın denemesidir, kullanıcı testi değildir.
