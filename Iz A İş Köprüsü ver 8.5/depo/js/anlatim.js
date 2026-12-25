/* anlatim.js: girişteki "Ne anlatıyor?" ve "Size göre" sekmelerinin içeriği. Ne çalışıyor, neden öyle yapıldı, nerede görülür?
   canli: o an gerçekten çalıştırılan küçük deneme. Yanlış sonuç verirse ekranda da yanlış görünür. */
(function (IZA) {
  'use strict';
  const yuz = function (o) { return '%' + Math.round(100 * o); }, S = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };

  /* Sunumun hikâyesi, altı adımda. n: kaydın o anki hâlinden gelen sayılar */
  function hikaye(D) {
    const n = S(D.aktifler().length), g = D.s.acik ? D.gruplar() : null;
    return [
      ['Bir ilana ' + n + ' kişi başvuruyor', 'Kimse hepsini aynı dikkatle okuyamaz. İşveren üsttekilere bakar, geri kalan sessizce elenir.', 'isveren-panel', 'isveren'],
      ['Önce ilan denetleniyor', '"Genç ve dinamik" yazan bir ilan, sıralama başlamadan insanları dışarıda bırakır. Düzelmeden sıralama açılmaz.', 'isveren-ilan', 'isveren'],
      ['Sistem okuyor, puan vermiyor', 'Her ölçüt için özgeçmişte bir cümle arar ve başvuruyu dört gruptan birine koyar.' + (g ? ' Şu an ' + S(g.once.length) + ' kişi önce bakılacaklar arasında.' : ''), 'isveren-liste', 'isveren'],
      ['Nermin Hanım kaçıyor', '"Bilgisayar İşletmenliği kursu" yazmış; sistem bunun Excel anlamına geldiğini bilmiyor. Kendisi görüyor ve itiraz ediyor.', 'aday-okuma', 'aday'],
      ['Bir insan bakıyor, herkes için düzeliyor', 'Selin Hanım hak veriyor, Aylin Hanım ifadeyi hazırlıyor. Yeni sürüm adillik ölçülmeden yayımlanamıyor.', 'ekip-itiraz', 'model'],
      ['Ekip ölçmeye devam ediyor', 'Bir grup geride kalırsa Kerem Bey görür. Gerekirse sistem tek kişiyle durur, iki kişiyle açılır.', 'risk-panel', 'risk']
    ];
  }

  /* Ne çalışıyor? [ad, nasıl, neden böyle, öyle olmasaydı, ekran, rol, kanıt] */
  const CALISAN = [
    { ad: 'Özgeçmişi okumak', nasil: 'Sözlükteki ifadeleri arar. Süreyi tarihlerden toplar, "bilmiyorum" diyeni saymaz.', neden: 'Her sonucun özgeçmişte gösterilebilen bir cümlesi olsun diye.', olmasa: 'Geçmiş tıklamalardan öğrenen bir model, eski ayrımcılığı da öğrenirdi.', yol: 'dene', kanit: 'testler/kurallar.test.js',
      canli: function () { const o = IZA.okuma.oku({ no: 'x', okunur: true, metin: ['Beceriler: Excel bilmiyorum, öğrenmek istiyorum.'] }, 'sözlük-1').olcutler.find(function (x) { return x.id === 'excel'; }); return { soz: '"Excel bilmiyorum" yazan biri Excel biliyor sayılıyor mu?', yanit: o.durum === 'yok' ? 'Sayılmıyor.' : 'Sayılıyor.', tamam: o.durum === 'yok' }; } },
    { ad: 'Puan yerine dört grup', nasil: 'Hepsi yazıyorsa önce bakılır, emin değilse ayrı durur, bulamadıysa ve okuyamadıysa öyle söyler.', neden: '50. ile 51. kişi arasındaki fark çoğu zaman gerçek değildir.', olmasa: 'Belirsizlik düşük puana dönüşür, kimse nedenini görmezdi.', yol: 'isveren-liste', kanit: 'testler/kurallar.test.js',
      canli: function (D) { const g = D.gruplar(), t = Object.keys(g).reduce(function (a, k) { return a + g[k].length; }, 0); return { soz: 'Dört grubun toplamı başvuru sayısına eşit mi, kaybolan var mı?', yanit: S(t) + ' / ' + S(D.aktifler().length) + '. ' + (t === D.aktifler().length ? 'Kaybolan yok.' : 'Eksik var.'), tamam: t === D.aktifler().length }; } },
    { ad: 'Kişisel bilgiyi kapatmak', nasil: 'Ad, telefon, yaş, aile, askerlik ve okul adı metinden çıkar; işveren ve dil modeli kapatılmış metni görür.', neden: 'Bakılmayacak bilgiyi göstermemek, "bakmayın" demekten güvenlidir.', olmasa: 'Karar gerekçesi temiz görünür, karar yine de yaşa bakardı.', yol: 'teknik-istek', kanit: 'testler/son-denetim.test.js',
      canli: function () { const m = IZA.gizleme.gizle('Not: 1995 doğumluyum. Telefonum 0500 000 12 34.', null).metin; return { soz: '"1995 doğumluyum. Telefonum 0500 000 12 34" nasıl görünüyor?', yanit: m, tamam: !/1995|0500/.test(m) }; } },
    { ad: 'Geride kalanlara rastgele bakmak', nasil: 'İlan kapanmadan önce geride kalan başvurulardan rastgele seçilen kişilere bakılır.', neden: 'Sistemin kaçırdığını, onun öne çıkardıklarına bakarak bulamazsınız.', olmasa: 'Kaçan aday için hiç kimse itiraz etmez, hata görünmezdi.', yol: 'isveren-kapat', kanit: 'testler/ekranlar.test.js',
      canli: function (D) { const g = IZA.istatistik.orneklemGucu(D), k = D.esik('orneklem'); return { soz: k + ' kişiye bakınca kaçırılmış bir adaya rastlama olasılığı ne?', yanit: yuz(g.olasilik(k)) + '. %90 için ' + g.gereken(.9) + ' kişi gerekir; bu yüzden sayı grup onayı bekliyor.', tamam: true, bilgi: true }; } },
    { ad: 'İtiraz ve herkes için düzeltme', nasil: 'İtirazı insan okur. Hata sözlükteyse yeni ifade eklenir ve bütün başvurular yeniden okunur.', neden: 'Bir kişi kaçtıysa aynı sözü yazan herkes kaçmıştır.', olmasa: 'Yalnız itiraz etmeyi bilen kazanırdı.', yol: 'ekip-itiraz', kanit: 'testler/ekip.test.js',
      canli: function (D) { const k = D.aktifler().filter(function (no) { return D.basvuru(no).metin.some(function (s) { return IZA.metin.bul(s, 'bilgisayar işletmenliği*'); }); }).length; return { soz: 'Nermin Hanım\'ın yazdığı sözü kaç kişi daha yazmış?', yanit: S(k - 1) + ' kişi daha. Tek itiraz hepsini ilgilendiriyor.', tamam: k > 1 }; } },
    { ad: 'Ölçülmeden yayımlamamak', nasil: 'Sözlüğün yeni sürümü, kadın ve erkek ile yaş grupları karşılaştırılmadan yayına çıkamaz.', neden: 'İyi niyetli bir düzeltme başka bir grubu geride bırakabilir.', olmasa: 'Hata yayından sonra, zarar görenlerden öğrenilirdi.', yol: 'ekip-itiraz', kanit: 'testler/ekip.test.js' },
    { ad: 'Durdurmak kolay, açmak zor', nasil: 'Model Sahibi tek başına durdurur; açmak için etki ölçümü ve Risk ve Uyum\'un onayı gerekir.', neden: 'Yanlış durdurmanın bedeli gecikme, yanlış açmanın bedeli insanlardır.', olmasa: 'Sorunu gören kişi önce izin beklerdi.', yol: 'ekip-durdur', kanit: 'testler/ekip.test.js' },
    { ad: 'Kararı yeniden kurmak', nasil: 'Her karar o günkü veri ve sözlük sürümüyle saklanır; eski sürümler silinmez.', neden: 'Altı ay sonra "neden?" diye sorulduğunda yanıt verilebilsin.', olmasa: 'Bugünün kuralıyla dünün kararı savunulmaya çalışılırdı.', yol: 'ekip-kayit', kanit: 'testler/ekip.test.js' },
    { ad: 'Yetki ekranda değil kodda', nasil: 'Bir düğmeyi yalnız o işin hesabını veren kişi çalıştırabilir. Kapalı bilgi hiç çizilmez.', neden: 'Ekranda "yapamazsınız" yazmak yetmez.', olmasa: 'RACI tablosu bir temenni olarak kalırdı.', yol: 'ekip-raci', kanit: 'testler/yonetim.test.js' },
    { ad: 'Başka ilana uyarlanmak', nasil: 'Yazdığınız ilandan ölçüt çıkarır, duruma göre plan kurar, uydurma bir havuzu okur.', neden: 'Tek ilanda çalışan kural başka ilanda sessizce yanılır.', olmasa: 'Karaçam\'ın sözlüğü bir kafede herkesi geride bırakırdı.', yol: 'kendi-ilan', kanit: 'testler/atolye.test.js',
      canli: function () { const l = IZA.atolye.ilanOku('Kasa kullanabilen, tercihen İngilizce bilen, en az 1 yıl deneyimli birini arıyoruz.').olcutler; return { soz: '"Kasa kullanabilen, tercihen İngilizce bilen, en az 1 yıl deneyimli" cümlesinden ne anlıyor?', yanit: l.map(function (o) { return o.kisa + (o.gerekli ? ' gerekli' : ' olursa iyi') + (o.ek ? ', ' + o.ek : ''); }).join('; ') + '.', tamam: l.length === 2 && l[0].enAzAy === 12 && !l[1].gerekli }; } }
  ];

  const GERCEK = [
    ['var', 'Okuma, gruplama, gizleme, itiraz, ölçüm, kayıt', 'Gerçekten çalışır. Sayılar siz bir şey yapınca yeniden hesaplanır.'],
    ['var', 'Yetkiler ve kurallar', 'Kodda uygulanır, testlerle denetlenir.'],
    ['kismen', 'Özet yazan dil modeli', 'Taklit. Beş cümleyi sabit kurallar yazar; dışarıya hiçbir metin gitmez.'],
    ['kismen', 'Kişi değiştirmek', 'Bir giriş ekranı değil, bakış açısı değiştirmedir. Gerçek üründe bunu sunucu denetler.'],
    ['yok', 'Gerçek kişiler', 'Yok. İşveren, adaylar ve özgeçmişlerin tamamı uydurma.'],
    ['yok', 'Gerçek kullanıcı testi', 'Henüz yapılmadı. Ölçülmeyen her yerde "ölçülmedi" yazar.']
  ];
  const DEGISEN = [['Ölçütler ve sözlük', 'İş değişince aranan sözler de değişir.'], ['Sistemin çalışıp çalışmaması', 'Sekiz başvuruda susar, yasak istekte hiç açılmaz.'], ['Rastgele bakılacak kişi sayısı', 'Geride kalanların sayısından hesaplanır.'], ['Uygulanan yasa', 'Avrupa Birliği\'yle bağınıza göre değişir.'], ['Adillik ölçüsü', 'Az başvuruda oran anlamlı çıkmaz, söylenir.']];
  const DEGISMEYEN = [['Kararı insan verir', 'Sistem yalnız önerir.'], ['Kişisel bilgi okunmaz', 'Yaş, cinsiyet, aile, okul adı.'], ['Aday nedenini okur', 'İtiraz edebilir, insan yanıtlar.'], ['Hazırlayan yayımlamaz', 'Her değişikliği başka biri onaylar.'], ['Her adım kaydolur', 'Kim, ne zaman, neye dayanarak.']];

  /* "Size göre": kime göre uyarlayalım? Durak: [ekran, rol, ad, neden] */
  const ROTA = {
    ders: { ad: 'Dersin ve yönergenin karşılığını arıyorum', simge: 'harita', durak: [['harita/yonerge', '', 'Yönergenin her isteği', 'Hangi istek nerede karşılandı, ne eksik'], ['ekip-kart', 'model', 'AI kartı', 'Sekiz bölüm, sınırlar ve kullanım dışı alanlar'], ['ekip-raci', 'model', 'RACI matrisi', 'Her işte tek hesap veren'], ['risk-uyum', 'risk', 'AB Yasası ve KVKK', 'Madde madde ne var, ne yok'], ['ekip-kararlar', 'denetci', 'Kararlar', 'Her kararın elenen seçeneği ve kaynağı'], ['model-kapilar', 'model', 'Altı kapı', 'Neden gerçek hayatta henüz açılamaz']] },
    isveren: { ad: 'İşverenim, ilan açacağım', simge: 'kendi', durak: [['kendi-ilan', 'kendi', 'İlanınızı yazın', 'Sistem ondan ne anladı'], ['kendi-plan', 'kendi', 'Size göre plan', 'Yapay zekaya gerek var mı'], ['kendi-sonuc', 'kendi', 'Sonuç', 'Hangi ölçüt kimi geride bırakıyor'], ['isveren-liste', 'isveren', 'Büyük bir ilanda nasıl?', 'Karaçam\'ın 1.200 başvurusu']] },
    aday: { ad: 'İş arıyorum', simge: 'aday', durak: [['basvuran-ilan', 'basvuran', 'Başvurmadan deneyin', 'Özgeçmişiniz nasıl okunurdu'], ['aday-okuma', 'aday', 'Nermin Hanım\'ın okunuşu', 'Bildiği bir şeyi sistem neden bulamadı'], ['aday-itiraz', 'aday', 'İtiraz', 'Kime gider, ne zaman yanıtlanır'], ['aday-veri', 'aday', 'Verileriniz', 'Kim neyi gördü']] },
    ik: { ad: 'İnsan kaynaklarında çalışıyorum', simge: 'ik', durak: [['ik-masa', 'ik', 'İK masası', 'Kime bakacağınız ve kararınız'], ['ik-gorusme', 'ik', 'Görüşme soruları', 'Ne sorulur, ne sorulmaz'], ['ik-sozluk', 'ik', 'Kaçan sözler', 'Sistemin tanımadığını siz bulursunuz'], ['isveren-kapat', 'isveren', 'İlanı kapatmak', 'Neden geride kalanlara da bakılır']] },
    teknik: { ad: 'Nasıl yapıldığını merak ediyorum', simge: 'teknik', durak: [['teknik-mimari', 'teknik', 'Mimari', 'Neden bu yapı seçildi'], ['dene', '', 'Kuralları deneyin', 'Kendi cümlenizle sınayın'], ['model-aciklama', 'model', 'Açıklama', 'Katkılar nasıl hesaplandı'], ['teknik-test', 'teknik', 'Kalite testleri', 'Hangisi geçiyor, hangisi kalıyor'], ['teknik-guvenlik', 'teknik', 'Saldırı denemesi', 'Sistemi kandırmayı deneyin']] },
    yasa: { ad: 'Yasaya ve adalete bakıyorum', simge: 'uyum', durak: [['risk-uyum', 'risk', 'Risk sınıfı ve maddeler', 'Neden yüksek riskli'], ['risk-panel', 'risk', 'Adillik', 'Kadın ve erkeklerin öne çıkma oranı'], ['sahip-gizlilik', 'sahip', 'KVKK', 'Neye dayanarak, ne kadar süre'], ['ekip-durdur', 'model', 'Durdurma', 'Kim durdurur, kim açar']] },
    kisa: { ad: 'Yalnız özünü görmek istiyorum', simge: 'oynat', durak: [['akis', '', 'Bir itirazın yolu', 'Beş kişi, tek hata'], ['aday-okuma', 'aday', 'Hatanın kendisi', 'Sistemin kaçırdığı söz'], ['risk-panel', 'risk', 'Neden önemli?', 'Hata herkese eşit düşmüyor']] }
  };
  IZA.anlatim = { hikaye: hikaye, CALISAN: CALISAN, GERCEK: GERCEK, DEGISEN: DEGISEN, DEGISMEYEN: DEGISMEYEN, ROTA: ROTA };
})(globalThis.IZA = globalThis.IZA || {});
