/* yetenek.js: "Kendi ilanınız" bölümünün sözlüğü. Karaçam ilanının sözlüğü (js/sozluk.js) beş ölçüt bilir; buradaki liste başka işler içindir.
   ilan: ilan metninde aranır. guclu: özgeçmişte tek başına kanıt sayılır. belirsiz: insana sorulur.
   Büyük I ile başlayan yabancı adlar Türkçede ı'ya küçülür; bu yüzden "ınstagram" da yazılıdır.
   ornek: uydurma özgeçmişlere yazılan cümleler. t: işi gerçekten anlatır ama sözlük tanımaz; sistemin yanılacağı yer burasıdır. */
(function (IZA) {
  'use strict';
  const l = [], ekle = function (id, ad, kisa, ilan, guclu, belirsiz, soru, gorev, ornek, belge) { l.push({ id: id, ad: ad, kisa: kisa, ilan: ilan, guclu: guclu, belirsiz: belirsiz, soru: soru, gorev: gorev, ornek: ornek, belge: !!belge }); };

  // Mağaza, kafe, mutfak
  ekle('kasa', 'Kasa kullanma', 'Kasa', ['kasa*', 'kasiyer*', 'yazar kasa*'], ['kasa* … baktım', 'kasa* … kullan*', 'kasa* … durdum', 'kasiyer*', 'yazar kasa*'], ['mağaza* … çalıştım', 'market* … çalıştım'],
    'Kasada bir gün sonunda para tutmadığında ne yaptınız?', ['Kasiyer', 'Umut Market'], { g: ['Kasaya baktım.', 'Yazar kasa kullandım.'], b: ['Mağazada çalıştım.'], t: ['Gün sonunda parayı sayıp teslim ettim.'] });
  ekle('servis', 'Masaya servis yapma', 'Servis', ['garson*', 'servis* … yap*', 'servis eleman*', 'masa* … bak*'], ['garson*', 'servis yap*', 'masalara … bak*', 'komi*'], ['restoran* … çalıştım', 'kafe* … çalıştım'],
    'Aynı anda kalabalık bir masa grubuna baktığınız bir akşamı anlatır mısınız?', ['Garson', 'Liman Lokantası'], { g: ['Garsonluk yaptım.', 'Masalara baktım.'], b: ['Restoranda çalıştım.'], t: ['Siparişi alıp tabakları götürdüm.'] });
  ekle('kahve', 'Kahve hazırlama', 'Kahve', ['barista*', 'kahve* … hazırla*', 'kahve* … yap*', 'espresso*'], ['barista*', 'espresso*', 'kahve* … hazırla*', 'filtre kahve*'], ['kafe* … çalıştım', 'içecek* … hazırla*'],
    'Bir espressonun fazla acı çıktığını fark ettiniz. Neyi değiştirirsiniz?', ['Barista', 'Köşe Kahve'], { g: ['Barista olarak çalıştım.', 'Espresso makinesi kullandım.'], b: ['İçecekleri hazırladım.'], t: ['Latte ve flat white yapıyordum.'] });
  ekle('mutfak', 'Yemek hazırlama', 'Mutfak', ['aşçı*', 'mutfak*', 'yemek* … hazırla*', 'yemek* … pişir*'], ['aşçı*', 'yemek* … pişir*', 'yemek* … hazırla*', 'sıcak mutfak*'], ['mutfak* … çalış*', 'mutfak* … yardım*'],
    'Yoğun bir öğle servisine nasıl hazırlanırsınız?', ['Aşçı yardımcısı', 'Sofra Yemek'], { g: ['Günde 80 kişiye yemek hazırladım.', 'Sıcak mutfaktan sorumluydum.'], b: ['Mutfakta yardım ettim.'], t: ['Tencere yemeklerinin başındaydım.'] });
  ekle('satis', 'Mağazada satış yapma', 'Satış', ['satış*', 'mağaza* … deneyim*'], ['satış yap*', 'satış danışman*', 'satış temsilci*', 'satış görevli*'], ['mağaza* … çalıştım', 'reyon*'],
    'Kararsız bir müşteriye ürün önerdiğiniz bir anı anlatır mısınız?', ['Satış danışmanı', 'Moda Pınar'], { g: ['Satış danışmanı olarak çalıştım.', 'Vitrin düzenledim, satış yaptım.'], b: ['Reyonda çalıştım.'], t: ['Gelenlere doğru bedeni buldum, ürünü anlattım.'] });
  ekle('musteri', 'Müşteriyle iletişim', 'Müşteri', ['müşteri*', 'misafir* … ilgilen*', 'misafir* … karşıla*'], ['müşteri* … görüş*', 'müşteri* … ilgilen*', 'müşteri hizmet*', 'müşteri temsilci*', 'müşteri* … karşıla*', 'müşteri* … yazış*'], ['insan ilişki*', 'iletişim* … güçlü', 'halkla ilişki*'],
    'Haklı olmadığını düşündüğünüz kızgın bir müşteriyle konuşmanızı anlatır mısınız?', ['Danışma görevlisi', 'Ege Gişe'], { g: ['Müşterilerle ilgilendim.', 'Müşteri hizmetlerinde çalıştım.'], b: ['İnsan ilişkilerim iyidir.'], t: ['Gelen herkesin derdini dinleyip çözüm buldum.'] });
  ekle('telefon', 'Telefonda görüşme', 'Telefon', ['telefon* … görüş*', 'telefon* … yanıtla*', 'telefon* … cevap*', 'telefonla*', 'çağrı*', 'santral*'], ['çağrı merkez*', 'telefon* … görüş*', 'telefon* … yanıtla*', 'telefon* … cevap*', 'santral*', 'çağrı* … karşıla*'], ['sekreter*', 'danışma*'],
    'Telefonda sesini yükselten birini nasıl sakinleştirirsiniz?', ['Çağrı merkezi çalışanı', 'Ses Destek'], { g: ['Çağrı merkezinde çalıştım.', 'Günde 60 telefona cevap verdim.'], b: ['Sekreterlik yaptım.'], t: ['Arayanları doğru birime yönlendirdim.'] });
  ekle('stok', 'Stok ya da sipariş takibi', 'Stok', ['stok*', 'sipariş* … takip*', 'sipariş* … takib*', 'depo* … sayım*', 'envanter*'], ['stok* … takip*', 'stok* … takib*', 'stok say*', 'stok kontrol*', 'sipariş* … takip*', 'sipariş* … takib*', 'envanter*'], ['depo* … çalıştım', 'mal kabul*'],
    'Sayımla kayıt birbirini tutmadığında ne yaptınız?', ['Depo sorumlusu', 'Yayla Depo'], { g: ['Stok takibi yaptım.', 'Aylık stok sayımını yürüttüm.'], b: ['Depoda çalıştım.'], t: ['Raflardaki eksikleri deftere yazıp bildirdim.'] });
  ekle('excel', 'Excel\'de tablo ve rapor hazırlama', 'Excel', ['excel*', 'tablo* … hazırla*', 'ms office', 'ofis program*'], ['excel*', 'hesap tablosu*', 'tablolama*'], ['ms office', 'ofis program*', 'office program*', 'bilgisayar bilgi*'],
    'Excel\'de hazırladığınız bir tabloyu anlatır mısınız? Kim, ne için kullandı?', ['Büro görevlisi', 'Ova Tarım'], { g: ['Excel ile haftalık rapor hazırladım.', 'Hesap tablosu kullanırım.'], b: ['Ofis programlarını kullanırım.'], t: ['Bilgisayar İşletmenliği kursunu bitirdim.'] });

  // Büro
  ekle('muhasebe', 'Ön muhasebe ve fatura', 'Ön muhasebe', ['ön muhasebe*', 'muhasebe*', 'fatura*'], ['ön muhasebe*', 'fatura* … kes*', 'fatura* … düzenle*', 'cari hesap*'], ['muhasebe* … çalış*', 'muhasebe* … yardım*'],
    'Bir faturayla irsaliye uyuşmadığında hangi adımları izlersiniz?', ['Ön muhasebe elemanı', 'Tekin Hırdavat'], { g: ['Fatura kestim, cari hesapları izledim.', 'Ön muhasebeyi yürüttüm.'], b: ['Muhasebe servisinde çalıştım.'], t: ['Alacak verecek defterini tuttum.'] });
  ekle('yazisma', 'Resmî yazışma ve evrak', 'Yazışma', ['yazışma*', 'evrak*', 'arşiv*'], ['resmî yazışma*', 'resmi yazışma*', 'yazışma* … yürüt*', 'evrak* … takip*', 'evrak* … takib*', 'evrak* … düzenle*', 'arşiv*'], ['sekreter*', 'büro* … çalıştım'],
    'Aradığınız bir evrakı bulamadınız. Düzeninizi nasıl kurarsınız?', ['Büro elemanı', 'Deniz Danışmanlık'], { g: ['Resmî yazışmaları yürüttüm.', 'Evrak takibi yaptım.'], b: ['Büroda çalıştım.'], t: ['Gelen giden kâğıtları dosyaladım.'] });
  ekle('randevu', 'Randevu ve takvim düzenleme', 'Randevu', ['randevu*', 'takvim*'], ['randevu* … ver*', 'randevu* … düzenle*', 'randevu* … takip*', 'takvim* … yönet*'], ['sekreter*', 'danışma*'],
    'İki kişiye aynı saat verildi. Ne yaparsınız?', ['Muayenehane sekreteri', 'Dr. Kaya Muayenehanesi'], { g: ['Hastalara randevu verdim.', 'Randevuları düzenledim.'], b: ['Danışmada durdum.'], t: ['Kimin saat kaçta geleceğini ben ayarlıyordum.'] });
  ekle('ingilizce', 'İngilizce yazışma', 'İngilizce', ['ingilizce*'], ['ingilizce … yazış*', 'ingilizce orta', 'ingilizce iyi', 'ingilizce ileri', 'ingilizce … konuş*', 'ingilizce b2', 'ingilizce c1'], ['ingilizce*'],
    'Son yazdığınız İngilizce e-posta ne hakkındaydı?', null, { g: ['İngilizce yazışma yaparım.', 'İngilizce iyi.'], b: ['İngilizce.'], t: ['Yurt dışındaki müşterilere e-posta yazıyorum.'] });
  ekle('ekip', 'Ekip yönetme', 'Ekip yönetimi', ['ekip* … yönet*', 'ekib* … yönet*', 'takım* … yönet*', 'ekip lider*', 'takım lider*', 'yöneticilik*'], ['ekip* … yönet*', 'ekib* … yönet*', 'takım* … yönet*', 'ekip lider*', 'takım lider*', 'vardiya amir*'], ['sorumlu* … olarak'],
    'Ekibinizde işini aksatan biriyle konuşmanızı anlatır mısınız?', ['Vardiya amiri', 'Bulut Plastik'], { g: ['Altı kişilik ekibi yönettim.', 'Vardiya amiriydim.'], b: ['Mağaza sorumlusu olarak görev aldım.'], t: ['Dört arkadaşın işini ben paylaştırıyordum.'] });

  // Sağlık
  ekle('hastakayit', 'Hasta kaydı açma', 'Hasta kaydı', ['hasta kay*', 'hasta kabul*'], ['hasta kay*', 'hasta kabul*'], ['hastane* … çalıştım', 'poliklinik*'],
    'Kimliği yanında olmayan bir hasta geldi. Kaydı nasıl açarsınız?', ['Hasta kabul görevlisi', 'Şifa Tıp Merkezi'], { g: ['Hasta kaydı açtım.', 'Hasta kabulde görev yaptım.'], b: ['Poliklinikte görev aldım.'], t: ['Gelenlerin bilgilerini sisteme girip sıraya aldım.'] });
  ekle('hbys', 'Hastane bilgi sistemi', 'Hastane programı', ['hastane bilgi*', 'hbys*', 'hastane program*'], ['hbys*', 'hastane bilgi*', 'hastane program*'], ['otomasyon*', 'bilgisayar program*'],
    'Sistem kapandığında kayıtları nasıl sürdürürsünüz?', null, { g: ['HBYS kullandım.', 'Hastane bilgi sistemiyle çalıştım.'], b: ['Otomasyon kullandım.'], t: ['Kayıtları ekrandan yapıyorduk, bütün menülerini bilirim.'] });
  ekle('ilkyardim', 'İlk yardım sertifikası', 'İlk yardım', ['ilk yardım*', 'ilkyardım*'], ['ilk yardım sertifika*', 'ilkyardım sertifika*', 'ilk yardım belge*'], ['ilk yardım*', 'ilkyardım*'],
    'Sertifikanız ne zamana kadar geçerli?', null, { g: ['İlk yardım sertifikam var.'], b: ['İlk yardım eğitimine katıldım.'], t: ['Kızılay kursunu bitirdim.'] }, true);

  // Depo, taşıma, üretim
  ekle('forklift', 'Forklift kullanma ve belgesi', 'Forklift', ['forklift*', 'istif makine*'], ['forklift operatör*', 'forklift belge*', 'forklift ehliyet*', 'forklift kullan*', 'istif makine*'], ['forklift*', 'iş makine*'],
    'Yükün arkasını göremediğiniz bir rampada nasıl inersiniz?', ['Forklift operatörü', 'Kargo Yıldız'], { g: ['Forklift operatörüydüm.', 'Forklift belgem var.'], b: ['İş makinesi kullandım.'], t: ['G sınıfı ehliyetim var, paletleri rampaya çıkardım.'] }, true);
  ekle('ehliyet', 'Ehliyet ve araç kullanma', 'Ehliyet', ['ehliyet*', 'sürücü belge*', 'araç kullan*'], ['b sınıfı ehliyet*', 'c sınıfı ehliyet*', 'sürücü belge*', 'şoför*'], ['araç kullan*', 'ehliyet*'],
    'Günde kaç durak yaptınız, rotayı nasıl planladınız?', ['Dağıtım şoförü', 'Hızlı Teslim'], { g: ['B sınıfı ehliyetim var.', 'Şoförlük yaptım.'], b: ['Araç kullanırım.'], t: ['Dört yıl kamyonetle dağıtım yaptım.'] }, true);
  ekle('sevkiyat', 'Yükleme ve sevkiyat', 'Sevkiyat', ['sevkiyat*', 'yükleme*', 'sevk*'], ['sevkiyat*', 'yükleme* … yap*', 'irsaliye*', 'mal kabul*'], ['depo* … çalıştım', 'nakliye*'],
    'Yanlış adrese giden bir sevkiyatı nasıl düzelttiniz?', ['Sevkiyat elemanı', 'Göksu Ambalaj'], { g: ['Sevkiyatı hazırladım.', 'İrsaliye düzenledim.'], b: ['Nakliye firmasındaydım.'], t: ['Kolileri kamyona sırasıyla dizdim.'] });
  ekle('bakim', 'Makine bakımı', 'Bakım', ['makine bakım*', 'bakım onarım*', 'arıza*', 'bakım* … teknisyen*'], ['makine bakım*', 'bakım onarım*', 'arıza* … gider*', 'bakım teknisyen*'], ['fabrika* … çalıştım', 'teknik servis*'],
    'En son hangi arızayı buldunuz, nasıl buldunuz?', ['Bakım teknisyeni', 'Demir Makine'], { g: ['Makine bakımı yaptım.', 'Arızaları giderdim.'], b: ['Teknik serviste bulundum.'], t: ['Duran tezgâhı söküp yeniden çalıştırırdım.'] });
  ekle('cnc', 'CNC tezgâhı kullanma', 'CNC', ['cnc*', 'torna*'], ['cnc operatör*', 'cnc tezgâh*', 'cnc tezgah*', 'cnc kullan*', 'torna*'], ['cnc*', 'tezgâh* … çalıştım'],
    'Ölçüden çıkan parçayı nasıl fark edersiniz?', ['CNC operatörü', 'Hassas Metal'], { g: ['CNC operatörüydüm.', 'Torna kullandım.'], b: ['Tezgâhta çalıştım.'], t: ['Programı yükleyip parçayı milimetrik işliyordum.'] });
  ekle('elektrik', 'Elektrik işleri', 'Elektrik', ['elektrikçi*', 'elektrik* … bilgi*', 'elektrik tesisat*', 'elektrik* … deneyim*'], ['elektrikçi*', 'elektrik tesisat*', 'elektrik teknisyen*', 'elektrik pano*'], ['elektrik*'],
    'Panoda çalışmaya başlamadan önce ilk yaptığınız üç şey nedir?', ['Elektrikçi', 'Işık Tesisat'], { g: ['Elektrik tesisatı döşedim.', 'Elektrik panosu topladım.'], b: ['Elektrik bölümünü bitirdim.'], t: ['Bina kablolarını çekip prizleri bağladım.'] });
  ekle('kaynak', 'Kaynak yapma', 'Kaynak', ['kaynakçı*', 'kaynak yap*', 'gazaltı*', 'argon*'], ['kaynakçı*', 'gazaltı*', 'argon*', 'kaynak yap*'], ['metal* … çalıştım'],
    'Hangi kalınlıkta, hangi yöntemi seçersiniz?', ['Kaynakçı', 'Çelik İş'], { g: ['Gazaltı kaynağı yaptım.', 'Kaynakçıydım.'], b: ['Metal atölyesinde çalıştım.'], t: ['Profilleri birleştirip korkuluk yaptım.'] });
  ekle('temizlik', 'Temizlik ve düzen', 'Temizlik', ['temizlik*', 'temizle*'], ['temizlik görevli*', 'temizlik yap*', 'temizlik eleman*', 'temizlik işi*'], ['otel* … çalıştım', 'kat görevli*'],
    'Hangi ürünleri birbirine karıştırmazsınız?', ['Temizlik görevlisi', 'Pırıl Hizmet'], { g: ['Temizlik görevlisiydim.', 'Ofislerde temizlik yaptım.'], b: ['Otelde çalıştım.'], t: ['Üç katın süpürme ve silme işi bendeydi.'] });
  ekle('guvenlik', 'Özel güvenlik kartı', 'Güvenlik kartı', ['güvenlik görevli*', 'güvenlik kart*', 'özel güvenlik*'], ['özel güvenlik kart*', 'güvenlik kimlik*', 'güvenlik görevli*'], ['güvenlik*'],
    'Kartınızın geçerlilik tarihi nedir?', ['Güvenlik görevlisi', 'Kalkan Koruma'], { g: ['Özel güvenlik kartım var.', 'Güvenlik görevlisiydim.'], b: ['Güvenlik kursuna gittim.'], t: ['Gece girişte nöbet tuttum.'] }, true);

  // Yazılım, tasarım, tanıtım
  ekle('javascript', 'JavaScript ile web arayüzü', 'JavaScript', ['javascript*', 'typescript*', 'react*', 'vue*', 'web arayüz*', 'frontend*'], ['javascript*', 'typescript*', 'react*', 'vue*', 'angular*'], ['frontend*', 'web site* … yap*', 'web tasarım*'],
    'Yavaş açılan bir sayfayı hızlandırdığınız bir işi anlatır mısınız?', ['Arayüz geliştirici', 'Mavi Kod'], { g: ['React ile arayüz geliştirdim.', 'JavaScript yazdım.'], b: ['Frontend tarafındaydım.'], t: ['Next.js ile bir sipariş ekranı yaptım.'] });
  ekle('python', 'Python', 'Python', ['python*'], ['python*', 'django*', 'fastapi*'], ['yazılım kurs*', 'programlama*'],
    'Python\'da yazdığınız ve bugün farklı yazacağınız bir kodu anlatır mısınız?', ['Yazılım geliştirici', 'Derin Veri'], { g: ['Python ile servis yazdım.', 'Django kullandım.'], b: ['Programlama biliyorum.'], t: ['pandas ile veri temizleyen betikler yazdım.'] });
  ekle('sql', 'Veritabanı sorgusu yazma', 'SQL', ['sql*', 'veritaban*', 'veri taban*'], ['sql*', 'postgresql*', 'mysql*', 'veritabanı sorgu*'], ['veritaban*', 'veri taban*'],
    'Yavaş çalışan bir sorguyu nasıl incelersiniz?', null, { g: ['SQL sorguları yazdım.', 'PostgreSQL kullandım.'], b: ['Veritabanı dersi aldım.'], t: ['Tabloları birleştirip rapor çekiyordum.'] });
  ekle('git', 'Git ile sürüm yönetimi', 'Git', ['git', 'github*', 'gitlab*', 'sürüm kontrol*'], ['git', 'github*', 'gitlab*'], ['sürüm kontrol*', 'açık kaynak*'],
    'Yanlış dala gönderdiğiniz bir değişikliği nasıl geri aldınız?', null, { g: ['Git kullanıyorum.', 'GitHub üzerinde çalıştım.'], b: ['Açık kaynak projelere katıldım.'], t: ['Kodları dallara ayırıp inceleme isteği açarım.'] });
  ekle('test', 'Yazılım testi', 'Test', ['yazılım test*', 'test yaz*', 'birim test*', 'test otomasyon*'], ['birim test*', 'test otomasyon*', 'test uzman*', 'selenium*', 'yazılım test*', 'test yaz*'], ['kalite* … çalıştım'],
    'Bulduğunuz ama kimsenin önemsemediği bir hatayı anlatır mısınız?', null, { g: ['Birim testleri yazdım.', 'Selenium kullandım.'], b: ['Kalite ekibinde çalıştım.'], t: ['Her sürümden önce ekranları tek tek denerdim.'] });
  ekle('sosyal', 'Sosyal medya yönetimi', 'Sosyal medya', ['sosyal medya*', 'instagram*', 'ınstagram*'], ['sosyal medya* … yönet*', 'sosyal medya uzman*', 'instagram* … yönet*', 'ınstagram* … yönet*', 'içerik üret*'], ['sosyal medya*', 'instagram*', 'ınstagram*'],
    'Tutmayan bir gönderiden ne öğrendiniz?', ['Sosyal medya uzmanı', 'Renk Ajans'], { g: ['Üç markanın sosyal medya hesaplarını yönettim.', 'İçerik ürettim.'], b: ['Instagram kullanırım.'], t: ['Dükkânın hesabını 400 kişiden 9.000 kişiye çıkardım.'] });
  ekle('tasarim', 'Photoshop ve grafik tasarım', 'Tasarım', ['photoshop*', 'grafik tasarım*', 'illustrator*', 'ıllustrator*', 'görsel tasarım*'], ['photoshop*', 'illustrator*', 'ıllustrator*', 'grafik tasarım*', 'indesign*', 'ındesign*'], ['tasarım*', 'afiş*'],
    'Bir işinizi gösterip en zor kararını anlatır mısınız?', ['Grafik tasarımcı', 'Baskı Evi'], { g: ['Photoshop ile görsel hazırladım.', 'Grafik tasarım yaptım.'], b: ['Afiş hazırladım.'], t: ['Canva ile kampanya görselleri çıkardım.'] });
  ekle('cizim', 'Teknik çizim', 'Teknik çizim', ['autocad*', 'solidworks*', 'teknik çizim*', 'teknik resim*'], ['autocad*', 'solidworks*', 'teknik çizim*'], ['teknik resim*', 'çizim*'],
    'Üretimden geri dönen bir çizimi anlatır mısınız? Sorun neydi?', ['Teknik ressam', 'Yapı Proje'], { g: ['AutoCAD ile çizim yaptım.', 'SolidWorks kullandım.'], b: ['Teknik resim okurum.'], t: ['Parçaları üç boyutlu modelleyip atölyeye verdim.'] });

  /* Özgeçmişten okunamayacak koşullar ve herkesin yazabileceği sözler. İkisi de ölçüt yapılmaz. */
  const KOSUL = ['vardiya*', 'hafta son*', 'tam zamanlı*', 'yarı zamanlı*', 'seyahat*', 'uzaktan çalış*', 'fazla mesai*', 'esnek çalışma*', 'hemen … başla*', 'gece çalış*'];
  const SOYUT = ['takım çalışma*', 'ekip çalışma*', 'ekip ruhu*', 'dinamik*', 'enerjik*', 'güler yüz*', 'stres*', 'sorumluluk sahibi', 'sorumluluk* … al*', 'titiz*', 'dikkatli*', 'çözüm odaklı*', 'öğrenmeye açık*', 'öğrenmeye istekli*', 'disiplinli*', 'iletişim* … güçlü*', 'iletişim beceri*', 'analitik*', 'güvenilir*', 'sabırlı*', 'dakik*', 'motivasyon*', 'tutkulu*', 'hevesli*'];
  /* Yasak sayılmayan ama başka bir bilgiyi ele veren istekler (dolaylı değişken, H9 s.7) */
  const DOLAYLI = [
    { ifadeler: ['ikamet*', 'oturan', 'oturuyor olma*', 'yakın* … yaşayan'], konu: 'oturduğu yer', neden: 'Oturulan yer gelir ve köken hakkında da bilgi taşır.', oneri: 'İşe zamanında gelebilmesi yeter; bunu görüşmede sorun.' },
    { ifadeler: ['fotoğraf*', 'fotoğraflı*'], konu: 'fotoğraf', neden: 'Yaşı, cinsiyeti ve görünümü ele verir.', oneri: 'Fotoğraf istemeyin.' },
    { ifadeler: ['anadil*', 'ana dil*', 'aksansız*'], konu: 'ana dil', neden: 'Kökene bakar; işin gereği dilin düzeyidir.', oneri: '"Türkçe yazışma yapabilen" gibi yazın.' },
    { ifadeler: ['diksiyon*', 'düzgün konuşma*'], konu: 'konuşma biçimi', neden: 'Aksanı ya da konuşma güçlüğü olanları dışarıda bırakabilir.', oneri: 'Gereken işi yazın: "telefonda sipariş alabilen" gibi.' },
    { ifadeler: ['sigara*', 'alkol*'], konu: 'özel yaşam', neden: 'İş dışındaki yaşama bakar.', oneri: 'İş yerinde uyulacak kuralı yazın.' },
    { ifadeler: ['üniversite mezun*', 'lisans mezun*', 'lise mezun*', 'yüksekokul mezun*', 'fakülte* … mezun*'], konu: 'diploma', neden: 'Yasal zorunluluk değilse işi başka yoldan öğrenmiş olanları dışarıda bırakır.', oneri: 'Diplomanın sağlamasını beklediğiniz beceriyi yazın.' }
  ];
  IZA.yetenek = { liste: l, bul: function (id) { return l.find(function (y) { return y.id === id; }); }, KOSUL: KOSUL, SOYUT: SOYUT, DOLAYLI: DOLAYLI };
})(globalThis.IZA = globalThis.IZA || {});
