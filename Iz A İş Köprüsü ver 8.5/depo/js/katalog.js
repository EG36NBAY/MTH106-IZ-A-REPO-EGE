/* katalog.js: veri kataloğu, metadata, veri sözleşmesi ve kolon düzeyi soyağacı (Yönerge 4, Bölüm 4; H1 s.10, H4).
   Teknik ve operasyonel bilgi canlı hesaplanır; iş açıklamasını insan yazar, sahibi onaylar (karar U11). */
(function (IZA) {
  'use strict';
  const sayi = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  const SAHIP = 'Aday Verisi Sahibi', GOZ = 'Veri Gözetmeni', EMA = 'Teknik Ekip';
  const izler = function (D) { return D.olaylar(); };

  /* sinif: genel | ic | gizli | kisisel | ozel (H6 s.6). ham → islenmis → sonuc: verinin hangi katta olduğu */
  const KAYIT = [
    { id: 'aday.ozgecmisler', ad: 'Özgeçmişler', kat: 'ham', yer: 'veri/basvurular.js', sahip: SAHIP, alan: 'Aday', sinif: 'ozel', kritik: true,
      ne: 'Bir kişinin bir ilana gönderdiği özgeçmiş. Her satır bir başvurudur; aynı kişi iki kez başvurduysa iki satırı vardır.', kpi: 'Önce bakılacaklar oranı, okunabilen dosya oranı', terim: ['Başvuru'], amac: 'Yalnız bu ilandaki başvuruları sıralamak', yasak: 'Başka ilan, terfi, maaş, reklam', saklama: 'İlan kapandıktan 6 ay sonra silinir (varsayım V13)',
      kolon: [['no', 'metin(6)', 'Adayın takma adı; ad yerine görünür', 'kisisel', 1], ['tarih', 'tarih-saat', 'Başvurunun geldiği an', 'kisisel', 1], ['tur', 'liste: PDF, Word, Form, Taranmış', 'Dosyanın biçimi', 'ic', 1], ['okunur', 'evet/hayır', 'Metin çıkarılabildi mi?', 'ic', 1], ['kimlik.ad', 'metin', 'Ad soyad; işveren çağırınca görür', 'kisisel', 1], ['kimlik.telefon', 'metin(11)', 'Cep telefonu', 'kisisel', 1], ['kimlik.eposta', 'metin', 'E-posta', 'kisisel', 1], ['kimlik.dogum', 'yıl', 'Doğum yılı; hiçbir kural okumaz', 'kisisel', 0], ['metin', 'metin listesi', 'Özgeçmişin satırları; serbest metin, içinde sağlık bilgisi çıkabilir', 'ozel', 0], ['davranis', 'nesne', 'Siteye giriş sayısı; hiçbir kural okumaz', 'kisisel', 0]],
      satir: function () { return IZA.veri.basvurular.length; }, taze: function () { return IZA.veri.basvurular.reduce(function (a, b) { return b.tarih > a ? b.tarih : a; }, ''); }, kalite: ['okunabilen', 'tekil', 'iletisim', 'tarih'], kullanan: ['Gizleme', 'Okuma', 'Aday ekranları'], onceki: ['Başvuru formu ve yüklenen dosya'], sonraki: ['okuma.sonuclari', 'ozet.metinleri'] },
    { id: 'ilan.metinleri', ad: 'İlan metinleri', kat: 'ham', yer: 'js/durum.js', sahip: 'İlan Verisi Sahibi', alan: 'İlan', sinif: 'genel',
      ne: 'İşverenin yazdığı ilan: pozisyon, gerekli ve olursa iyi olur ölçütler. Sıralama ancak ayrımcı ifade kalmayınca açılır.', kpi: 'Düzelen ayrımcı ifade sayısı', terim: ['Gerekli ölçüt'], amac: 'Ölçütleri belirlemek', yasak: 'Ayrımcı ölçüt', saklama: 'İlanla birlikte arşivlenir',
      kolon: [['metin', 'metin', 'İlanın tamamı', 'genel', 1], ['sorunlar', 'liste (hesaplanır)', 'Yakalanan ayrımcı ifadeler ve nedeni', 'ic', 0]], satir: function () { return 1; }, taze: function (D) { const o = izler(D).filter(function (x) { return x.tur === 'ilan'; }).slice(-1)[0]; return o ? o.zaman : '2026-12-08T09:00'; }, kalite: [], kullanan: ['İfade kontrolü', 'Sözlük'], onceki: ['İşverenin yazdığı metin'], sonraki: ['sozluk.ifadeler'] },
    { id: 'sozluk.ifadeler', ad: 'İfade sözlüğü', kat: 'islenmis', yer: 'js/sozluk.js', sahip: 'Model Sahibi', alan: 'Kural', sinif: 'ic', kritik: true,
      ne: 'Bir ölçütü karşılayan ifadeler. "Sistem neyi biliyor?" sorusunun tek yanıtı bu listedir. Eski sürümler silinmez.', kpi: 'Etki oranı, uygun olup öne çıkanlar', terim: ['Yazıyor'], amac: 'Özgeçmişi okumak', yasak: 'Yaş, cinsiyet, okul adı içeren ifade', saklama: 'Bütün sürümler süresiz',
      kolon: [['olcut', 'liste: beş ölçüt', 'İfadenin karşıladığı ölçüt', 'ic', 1], ['guclu', 'metin listesi', 'Tek başına kanıt sayılan ifadeler', 'ic', 1], ['belirsiz', 'metin listesi', 'İnsana sorulan ifadeler', 'ic', 1], ['onaylayan', 'metin', 'Sürümü yayımlayan', 'ic', 1]], satir: function (D) { const s = IZA.sozluk.surumler[D.s.sozluk].ifadeler; return Object.keys(s).reduce(function (t, k) { return t + s[k].guclu.length + s[k].belirsiz.length; }, 0); }, birim: 'ifade', surum: function (D) { return D.s.sozluk; }, taze: function (D) { return IZA.sozluk.surumler[D.s.sozluk].tarih + 'T09:00'; }, kalite: ['uygun-bulunan'], kullanan: ['Okuma', 'Dene sayfası'], onceki: ['ilan.metinleri', 'Haklı bulunan itirazlar'], sonraki: ['okuma.sonuclari'] },
    { id: 'okul.listesi', ad: 'Okul adları', kat: 'islenmis', yer: 'veri/basvurular.js', sahip: SAHIP, alan: 'Ana veri', sinif: 'genel',
      ne: 'Her okulun asıl adı ve görülen yazımları. "ODTÜ", "METU" ve "Orta Doğu Teknik Üniv." aynı okuldur. Yalnız gizlemek için kullanılır.', kpi: 'Tek biçimde yazılan okul adları', terim: [], amac: 'Okul adını tanıyıp kapatmak', yasak: 'Okula göre sıralamak', saklama: 'Süresiz',
      kolon: [['asil_ad', 'metin', 'Listedeki doğru yazım', 'genel', 1], ['yazimlar', 'metin listesi', 'Görülen öteki yazımlar', 'genel', 1]], satir: function () { return IZA.veri.okullar.length; }, birim: 'okul', taze: function () { return IZA.veri.bilgi.uretim + 'T09:00'; }, kalite: ['okul-yazimi'], kullanan: ['Gizleme', 'Kalite ölçümü'], onceki: ['Özgeçmişlerdeki yazımlar'], sonraki: ['ozet.metinleri'] },
    { id: 'okuma.sonuclari', ad: 'Okuma sonuçları', kat: 'islenmis', yer: 'js/okuma.js', sahip: 'Model Sahibi', alan: 'Sonuç', sinif: 'kisisel', kritik: true,
      ne: 'Her başvuruda beş ölçütün durumu, dayandığı satır ve başvurunun grubu. Puan içermez. Sözlük değişince yeniden hesaplanır.', kpi: 'Dört grubun büyüklüğü', terim: ['Öne çıkmak', 'Yazıyor'], amac: 'İşverene önce bakılacakları önermek', yasak: 'Otomatik ret', saklama: 'Özgeçmişle birlikte silinir',
      kolon: [['no', 'metin(6)', 'Adayın takma adı', 'kisisel', 1], ['olcut_durumu', 'liste: var, kısmen, yok, okunamadı', 'Ölçüt özgeçmişte yazıyor mu?', 'kisisel', 1], ['kanit', 'metin', 'Dayandığı satır ve sözcükler', 'kisisel', 0], ['grup', 'liste: dört grup', 'Önce bakılacaklar, emin olamadıklarımız, kanıt bulamadıklarımız, okuyamadıklarımız', 'kisisel', 1], ['surumler', 'metin', 'Kural, sözlük ve veri sürümü', 'ic', 1]], satir: function (D) { return D.aktifler().length; }, surum: function (D) { return IZA.okuma.KURAL + ', ' + D.s.sozluk; }, taze: function (D) { return D.zaman(); }, kalite: ['uygun-bulunan'], kullanan: ['İşveren listesi', 'Aday ekranları', 'Adillik ölçümü'], onceki: ['aday.ozgecmisler', 'sozluk.ifadeler'], sonraki: ['karar.kayitlari', 'olcum.gruplari'] },
    { id: 'ozet.metinleri', ad: 'Beş cümlelik özetler', kat: 'sonuc', yer: 'js/ozet.js', sahip: SAHIP, alan: 'Sonuç', sinif: 'kisisel',
      ne: 'Kimliği gizlenmiş metinden yazılan özet. Bu denemede şablonla yazılır, dil modeli taklittir. Grubu etkilemez, kararın nedeni sayılmaz.', kpi: 'Kapanan kişisel bilgi oranı', terim: [], amac: 'İşverenin hızlı okuması', yasak: 'Karar gerekçesi olarak kullanmak', saklama: 'Tutulmaz, her açılışta yeniden yazılır',
      kolon: [['cumle', 'metin', 'Özetin bir cümlesi', 'kisisel', 1], ['satir', 'sayı', 'Cümlenin dayandığı özgeçmiş satırı', 'ic', 1]], satir: function (D) { return D.izinVar('ozet') ? D.aktifler().filter(function (n) { return D.basvuru(n).okunur; }).length : 0; }, birim: 'özet', taze: function (D) { return D.zaman(); }, kalite: [], kullanan: ['Başvuru sayfası'], onceki: ['aday.ozgecmisler', 'okul.listesi'], sonraki: ['karar.kayitlari'] },
    { id: 'karar.kayitlari', ad: 'Karar kayıtları', kat: 'sonuc', yer: 'tarayıcı kaydı', sahip: 'Model Sahibi', alan: 'Kayıt', sinif: 'gizli', kritik: true,
      ne: 'İşverenin verdiği her karar: kim, ne zaman, hangi ölçüt ve gerekçeyle, hangi sürümlerle. Geri alınan karar da silinmez.', kpi: 'Gerekçesi tam olan kararlar', terim: ['Olumsuz', 'Bakıldı'], amac: 'Hesap vermek, itirazı yanıtlamak', yasak: 'Sistemi bu kararlarla eğitmek', saklama: '2 yıl (varsayım V4)',
      kolon: [['no', 'metin', 'KRR-yıl-sıra', 'ic', 1], ['basvuru', 'metin(6)', 'Adayın takma adı', 'kisisel', 1], ['insan_karari', 'liste: çağrıldı, beklemede, olumsuz', 'İşverenin kararı', 'gizli', 1], ['gerekce', 'metin', 'Olumsuz kararda zorunlu', 'gizli', 0], ['surumler', 'metin', 'Kural, sözlük ve veri sürümü', 'ic', 1], ['itiraz', 'metin', 'İtiraz yolu ve durumu', 'gizli', 1]], satir: function (D) { return (D.s.kayitlar || []).length; }, taze: function (D) { const k = (D.s.kayitlar || []).slice(-1)[0]; return k ? k.zaman : null; }, kalite: [], kullanan: ['Denetim', 'Aday: Ne durumda?'], onceki: ['okuma.sonuclari', 'İşverenin kararı'], sonraki: [] },
    { id: 'olcum.gruplari', ad: 'Cinsiyet ve yaş beyanları', kat: 'ham', yer: 'veri/olcum-gruplari.js', sahip: 'Risk ve Uyum', alan: 'Ölçüm', sinif: 'kisisel',
      ne: 'Adayın kendi isteğiyle yazdığı cinsiyet ve yaş grubu. Özgeçmişten ayrı durur; yalnız iki grubu karşılaştırmak için okunur.', kpi: 'Etki oranı, eşit fırsat farkı', terim: ['Uygun aday'], amac: 'Adilliği ölçmek', yasak: 'Sıralama, işverene göstermek', saklama: 'Ölçümden sonra yalnız toplam sayı kalır (varsayım V13)',
      kolon: [['cinsiyet', 'liste: K, E, boş', 'Adayın beyanı', 'kisisel', 0], ['yas', 'liste: üç aralık, boş', 'Yaş aralığı; doğum tarihi değil', 'kisisel', 0], ['gercek', 'evet/hayır', 'Uygun aday etiketi; sentetik veride biz yazdık', 'gizli', 1]], satir: function () { return Object.keys(IZA.olcumVerisi).length; }, taze: function () { return IZA.veri.bilgi.sonBasvuru + 'T18:00'; }, kalite: [], kullanan: ['Yalnız adillik ölçümü'], onceki: ['Başvuru formundaki isteğe bağlı soru'], sonraki: [] },
    { id: 'isveren.tiklamalari', ad: 'Eski "çağır / ele" tıklamaları', kat: 'yok', yer: 'depoda yok', sahip: SAHIP, alan: 'Kullanılmaz', sinif: 'kisisel',
      ne: 'Altı yıllık, milyonlarca işveren tıklaması. Uygunluğu değil geçmişteki tercihi ölçer. Katalogda durur ki biri yeniden "bunu da ekleyelim" dediğinde neden elendiği görülsün.', kpi: 'yok', terim: ['Uygun aday'], amac: 'Yok: kullanım izni verilmedi (K4)', yasak: 'Etiket ya da özellik yapmak', saklama: 'Bu ürüne kopyalanmaz',
      kolon: [['tiklama', 'liste: çağır, ele', 'İşverenin geçmişteki tıklaması', 'kisisel', 1]], satir: function () { return 0; }, taze: function () { return null; }, kalite: [], kullanan: [], onceki: ['İşveren ekranları (6 yıl)'], sonraki: [] }
  ];
  const SINIF = { genel: 'Genel', ic: 'İç', gizli: 'Gizli', kisisel: 'Kişisel', ozel: 'Özel nitelikli olabilir' }, KAT = { ham: 'Ham veri', islenmis: 'İşlenmiş', sonuc: 'Sonuç', yok: 'Kullanılmıyor' };
  function bul(id) { return KAYIT.find(function (k) { return k.id === id; }) || KAYIT[0]; }
  function aciklama(D, k) { return D.ustveri(k.id) || k.ne; }

  /* Sertifika: açıklaması, sahibi olan ve kalite eşiklerini tutan kayıt güvenilirdir (H4 s.7) */
  function durum(D, k) {
    if (k.kat === 'yok') return { hal: 'yok', ad: 'Kullanılmaz' };
    const q = IZA.kalite.hepsi(D).filter(function (x) { return k.kalite.includes(x.id); }), asan = q.filter(function (x) { return !x.gecti; });
    return asan.length ? { hal: 'kismen', ad: 'Uyarıda', neden: asan.map(function (x) { return x.ad + ' ' + (x.oran === null ? '' : '%' + (100 * x.oran).toFixed(1).replace('.', ',')) + ', eşik ' + x.esik; }).join('; '), olcu: q } : { hal: 'var', ad: 'Sertifikalı', neden: q.length ? 'Bütün kalite ölçüleri eşiğin içinde' : 'Açıklaması ve sahibi var; kalite ölçüsü tanımlı değil', olcu: q };
  }
  function ara(D, metin, kat) {
    const t = IZA.metin.kucuk(String(metin || '').trim());
    return KAYIT.filter(function (k) { return (!kat || kat === 'hepsi' || k.kat === kat) && (!t || IZA.metin.kucuk([k.id, k.ad, aciklama(D, k), k.sahip, k.kpi, k.terim.join(' '), k.kolon.map(function (c) { return c[0] + ' ' + c[2]; }).join(' ')].join(' ')).includes(t)); });
  }

  /* Genişletilmiş veri sözleşmesi: sekiz alan (H4 s.16) */
  function sozlesme(D, k) {
    const q = durum(D, k), z = D.izin('siralama');
    return [
      ['Sahiplik', 'Sahip: ' + k.sahip + '. Gözetmen: ' + GOZ + '. Emanetçi: ' + EMA + '.', 'H5'],
      ['Alan', k.alan + ' (' + KAT[k.kat].toLocaleLowerCase('tr') + ')', 'H4'],
      ['KPI ilişkisi', k.kpi, 'H4'],
      ['Kullanım amacı', k.amac + '. Kullanılamaz: ' + k.yasak.charAt(0).toLocaleLowerCase('tr') + k.yasak.slice(1) + '.', 'H6'],
      ['Erişim seviyesi', SINIF[k.sinif] + '. Role göre açılır; kapalı kayıt amaçla ve tek kayıt için istenir.', 'H6'],
      ['Soyağacı', (k.onceki.join(' + ') || 'dışarıdan') + ' → ' + k.id + (k.sonraki.length ? ' → ' + k.sonraki.join(', ') : ''), 'H4'],
      ['Kalite SLA\'sı', q.olcu && q.olcu.length ? q.olcu.map(function (x) { return x.ad + ' ' + x.esik; }).join('; ') : 'Tanımlı ölçü yok', 'H3'],
      ['YZ kullanım durumu', k.kat === 'yok' ? 'Yasak (K4). Yeniden açmak karar değişikliği ister.' : k.id === 'olcum.gruplari' ? 'Sıralamada yasak; yalnız ölçümde.' : D.izinVar('siralama') ? 'Onaylı: ' + IZA.okuma.KURAL + ' ile ' + D.s.sozluk + '. Geçerlilik ' + IZA.durum.IZIN.siralama.gecerlilik.split('-').reverse().join('.') + '.' : 'Durduruldu: "' + z.neden + '"', 'H8']
    ];
  }
  function yaml(D, k) {
    const q = (durum(D, k).olcu || []), y = [];
    y.push('veri_urunu: ' + k.id, 'surum: ' + (k.surum ? k.surum(D).replace(', ', ' + ') : IZA.veri.bilgi.surum), 'sahip: ' + k.sahip, 'gozetmen: ' + GOZ, 'emanetci: ' + EMA, 'alan: ' + k.alan, 'bagli_kpi: ' + k.kpi, 'kullanim_amaci: ' + k.amac, 'kullanim_disi: ' + k.yasak, 'saklama: ' + k.saklama, 'siniflandirma:');
    k.kolon.forEach(function (c) { y.push('  ' + c[0] + ': ' + { genel: 'genel', ic: 'ic', gizli: 'gizli', kisisel: 'kisisel', ozel: 'ozel_nitelikli_olabilir' }[c[3]]); });
    y.push('erisim:', '  model: RBAC + amacla sinirli istisna', '  kural: "' + (k.sinif === 'genel' ? 'herkes' : 'yalniz_rolun_isine_gereken') + '"');
    if (k.id === 'aday.ozgecmisler') y.push('maskeleme:', '  ad: aday_numarasi', '  telefon: "[telefon]"', '  okul: "[okul adı]"', '  aile_saglik_askerlik: cumlesiyle_kapatilir');
    y.push('kalite_sla:'); q.forEach(function (x) { y.push('  ' + x.id.replace(/-/g, '_') + ': ' + (x.oran === null ? '"<= ' + x.enCokSaat + ' saat"' : '">= ' + x.enAz.toFixed(3).replace(/0$/, '') + '"')); }); if (!q.length) y[y.length - 1] = 'kalite_sla: yok';
    y.push('yz_kullanim_izni:'); if (k.kat === 'yok') y.push('  durum: yasak', '  dayanak: K4');
    else y.push('  siralama: ' + (k.id === 'olcum.gruplari' ? 'yasak' : D.izinVar('siralama') ? 'onayli' : 'durduruldu'), '  dil_modeli: ' + (k.id === 'aday.ozgecmisler' ? (D.izinVar('ozet') ? 'yalniz_gizlenmis_metin' : 'durduruldu') : 'yok'), '  model_egitimi: yasak', '  onaylayan: ' + k.sahip, '  gecerlilik: ' + IZA.durum.IZIN.siralama.gecerlilik);
    return y.join('\n');
  }

  /* Kolon düzeyi soyağacı: "Excel: yazıyor" sonucu tam olarak nasıl hesaplanıyor? */
  const KOLON = [['metin, "Kurs:" ve "Beceriler:" satırları', 'gizleme.basvuru()', 'Kişisel bilgi kapanır'], ['sozluk.excel.guclu + belirsiz', 'metin.bul()', 'Her ifade satırda aranır, ek alabilir'], ['bulunan ifade + aynı cümledeki olumsuz söz', 'okuma.oku()', '"Excel bilmiyorum" kanıt sayılmaz'], ['üç gerekli ölçütün durumu', 'okuma.grupla()', 'Hepsi "yazıyor" ise önce bakılacaklar']];
  // OpenLineage olayı (H4 s.14): hattın son çalışmasından üretilir
  function olay(D) {
    const h = D.s.hat; return JSON.stringify({ eventType: h ? 'COMPLETE' : 'OTHER', eventTime: (h ? h.zaman : D.zaman()) + ':00+03:00', job: { namespace: 'iskoprusu', name: 'on_siralama_hatti' }, inputs: [{ name: 'aday.ozgecmisler@' + IZA.veri.bilgi.surum }, { name: 'sozluk.ifadeler@' + (h ? h.sozluk : D.s.sozluk) }], outputs: [{ name: 'okuma.sonuclari' }], run: { facets: { durum: h ? 'Hat çalıştı, ' + h.ms + ' ms' : 'Bu oturumda henüz çalıştırılmadı' } } }, null, 2);
  }
  /* Aynı kelime, üç tanım (H4 s.9): "Kaç uygun adayımız var?" */
  function uygun(D) {
    const g = D.gruplar(), c = Object.keys(D.s.kararlar).filter(function (n) { return D.s.kararlar[n].sonuc === 'ilerlet'; }).length, u = D.aktifler().filter(function (n) { return IZA.olcumVerisi[n].gercek; }).length;
    return [['Ürün ekibi', g.once.length, 'Önce bakılacaklar grubundaki kişiler', 'Aslında "öne çıkan aday"'], ['Risk ve Uyum', u, 'Üç ölçütü gerçekten karşılayanlar', 'Tanımımız bu: "uygun aday"'], ['İşveren', c, 'Görüşmeye çağırdıkları', 'Aslında "çağrılan aday"']];
  }
  IZA.katalog = { KAYIT: KAYIT, SINIF: SINIF, KAT: KAT, bul: bul, aciklama: aciklama, durum: durum, ara: ara, sozlesme: sozlesme, yaml: yaml, KOLON: KOLON, olay: olay, uygun: uygun, sayi: sayi };
})(globalThis.IZA = globalThis.IZA || {});
