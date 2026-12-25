/* aday.js: adayın dört ekranı (başvurmadan önce, okuma, durum, itiraz) ve oradaki düğmelerin işi.
   Bu ekranlar yalnız adayın kendi başvurusunu okur; başka adaya dair hiçbir şey göstermez. */
(function (IZA) {
  'use strict';
  const A = IZA.arayuz, E = IZA.ekranlar, Is = IZA.eylemler, ikon = IZA.ikon, kac = A.kac, ui = A.ui, BEN = 'B-0417';
  const kisa = function (id) { return IZA.sozluk.olcut(id).kisa; };
  function ve(l) { return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' ve ' + l[l.length - 1]; }

  /* ---------- Başvurmadan önce ---------- */
  E['aday-ilan'] = function (D) {
    return '<h1>Başvurunuza ne olacak?</h1><p class="giris-metin"' + A.bag('aday-bildirim') + '><b>Başvurunuzu önce bir yapay zeka sistemi okur, kararı bir insan verir.</b> İlan: Sipariş ve Stok Sorumlusu, Karaçam Mobilya.</p>' +
      '<section class="kagit uc-soru"><div>' + ikon('okuma', 28) + '<h2>Sistem ne yapar?</h2><p>Özgeçmişinizde ilandaki üç gerekli ölçütü arar. Bulduklarına göre işverene hangi başvuruya önce bakacağını önerir.</p></div>' +
      '<div>' + ikon('olumsuz', 28) + '<h2>Ne yapmaz?</h2><p>Sizi elemez, puan vermez. Olumsuz kararı yalnız işveren verebilir; gerekçesini de size yazmak zorundadır.</p></div>' +
      '<div>' + ikon('soru', 28) + '<h2>Yanılabilir mi?</h2><p>Evet, yanılabilir. Bir bilgiyi beklemediği bir sözle yazdıysanız bulamayabilir. Nasıl okuduğunu size gösteririz; düzeltebilir ya da itiraz edebilirsiniz.</p></div></section>' +
      '<p>Siz 14 Aralık\'ta başvurmuşsunuz.</p><div class="dugmeler"><a class="dugme" href="#/aday-okuma">Özgeçmişim nasıl okundu?</a><a class="dugme ikinci" href="#/aday-durum">Başvurum ne durumda?</a></div>' +
      A.katman('aydinlatma', '<h3>Kullandıklarımız</h3>' + A.kunye([['İş geçmişi, kurs, beceri', 'Üç ölçütü aramak için. İşveren bunları görür.'], ['Ad, telefon, e-posta', 'Yalnız işveren sizi görüşmeye çağırırsa ona açılır.'], ['Özgeçmiş metni', 'Kimliğiniz gizlendikten sonra, beş cümlelik özet yazması için bir dil modeline gider. Özet sonucunuzu etkilemez.']]) +
        '<h3>Bakmadıklarımız</h3><p>Yaş, cinsiyet, medeni durum, çocuk, askerlik, sağlık, fotoğraf, okul adı, mezuniyet yılı ve siteye ne sıklıkta girdiğiniz. Özgeçmişinize yazdıysanız işverene kapalı gösteririz.</p><p>Yine de bir grubu geride bırakıyor olabiliriz. Bu yüzden sonuçları düzenli ölçeriz.</p>',
        '<p><b>Aydınlatma metni.</b> Bu bir taslaktır; yayımlanmadan önce hukuk biriminin onaylaması gerekir.</p>' +
        A.kunye([['Veri sorumlusu', 'İşKöprüsü (kurgusal). İşveren, kendi verdiği karardan ayrıca sorumludur.'], ['Amaç', 'Yalnız bu ilandaki başvuruları sıralamak. Başka ilan, reklam ya da model eğitimi için kullanılmaz.'], ['Kime gider?', 'İşverene ve dil modeli hizmetini veren firmaya. Firma yalnız bizim adımıza işler, metni saklayamaz ve kendi modelini eğitemez.'], ['Gizlenmiş metin anonim midir?', 'Hayır. Başvuru numarası bizde kişiye geri bağlanabildiği için hâlâ kişisel veridir.'], ['Ne kadar saklanır?', 'Özgeçmişiniz ilan kapandıktan 6 ay sonra silinir, karar kaydı 2 yıl durur. Süreler bizim varsayımımızdır (V13, V4), hukuk birimi kesinleştirir.'], ['Haklarınız', 'Bilginizi öğrenmek, düzeltmek, silinmesini istemek; yalnız otomatik sistemle çıkan aleyhinize bir sonuca itiraz etmek (KVKK md. 11).'], ['Dayanak', 'H6 s.9 ve s.11, H12 s.6 ve s.7'], ['Hesap veren', 'Aday Verisi Sahibi (karar K5, K7)']]), 'Hangi bilgim ne için kullanılıyor?');
  };

  /* ---------- Özgeçmişim nasıl okundu? ---------- */
  function okumaCumlesi(o) {
    const g = o.olcutler.filter(function (x) { return x.gerekli; }), s = function (d) { return g.filter(function (x) { return x.durum === d; }).map(function (x) { return kisa(x.id); }); };
    const v = s('var'), k = s('kismen'), y = s('yok');
    return [v.length ? '<b>' + ve(v) + '</b> için yazdıklarınızı buldum.' : '', k.length ? '<b>' + ve(k) + '</b> konusunda emin olamadım.' : '', y.length ? '<b>' + ve(y) + '</b> için bir ifade bulamadım.' : ''].filter(Boolean).join(' ');
  }
  const SORU = { stok: 'Siparişleri ya da stoğu nerede, ne kadar süre izlediniz?', excel: 'Excel ya da benzeri bir programda ne hazırladınız?', iletisim: 'Müşteri ya da tedarikçiyle hangi işte görüştünüz?', program: 'Hangi programı, ne için kullandınız?', ingilizce: 'İngilizceyi işte nasıl kullandınız?' };
  E['aday-okuma'] = function (D) {
    const b = D.basvuru(BEN), o = D.okuma(BEN), eksik = o.olcutler.filter(function (x) { return x.durum !== 'var'; }), once = eksik.filter(function (x) { return x.gerekli; }), ekler = D.s.ekler[BEN] || [];
    const form = function (x) {
      const f = 'ek-' + x.id;
      return '<form data-form-is="ekle:' + x.id + '" class="alan-grup"><label class="alan" for="' + f + '">' + SORU[x.id] + '</label><textarea id="' + f + '" rows="2" data-form="' + f + '">' + kac(ui.form[f] || '') + '</textarea>' + A.hata(ui.hata[f]) + '<p style="margin-top:8px"><button class="dugme kucuk">' + ikon('arti', 18) + 'Başvuruma ekle</button></p></form>';
    };
    return '<h1>Özgeçmişiniz böyle okundu</h1><div class="giris-metin">' + A.sistem(okumaCumlesi(o), 'aday-okuma') + '</div>' +
      '<div class="ikili"><div><section class="kagit sayfa"><h2>Özgeçmişiniz</h2><p class="ipucu">Sarı yerler sistemin tanıdığı ifadeler. İşaretsiz bir satırda önemli bir şey yazıyorsa sistem onu kaçırmış demektir.</p>' + A.ozgecmis(b, o, true) + '</section></div>' +
      '<div class="yan"><section class="kagit"' + A.bag('aday-duzeltme') + '>' +
      (ekler.length ? '<h2>Ekledikleriniz</h2>' + ekler.map(function (e, i) { const d = o.olcutler.find(function (x) { return x.id === e.olcut; }).durum; return '<div class="imza"><p><b>' + kisa(e.olcut) + '</b><br>"' + kac(e.metin) + '"</p><p>' + (d === 'var' ? 'Sistem artık bu ölçütü yazıyor sayıyor.' : d === 'kismen' ? 'Sistem bu ifadeyi tanımadı ama "yok" da saymadı. İşveren sizin cümlenizi okuyacak.' : 'Bu cümle ölçütü karşıladığınızı söylemiyor.') + '</p><button class="metin-dugme" data-is="ekSil:' + i + '">Geri çek</button></div>'; }).join('') : '') +
      (once.length ? '<h2>Eksik bir şey mi var?</h2>' + once.map(form).join('') + '<p class="ipucu">Yazdığınız işverene de gider. Kişisel bilgiler kapatılır.</p>' : '<h2>Eksik görünmüyor</h2><p>Üç gerekli ölçüt de bulundu.</p>') +
      '</section><section class="kagit"><h2>Aslında yazmıştınız ama görmedi mi?</h2><p>Eklemek yalnız sizin başvurunuzu düzeltir. İtiraz ederseniz bir insan bakar; hata sistemdeyse aynı durumdaki herkes için düzelir.</p><a class="dugme ikinci" href="#/aday-itiraz">İtiraz et</a></section></div></div>' +
      A.katman('okuma-neden', '<h3>Ölçüt ölçüt</h3>' + A.olcutListesi(o, function (x) { return x.neden; }) + (eksik.some(function (x) { return !x.gerekli; }) ? '<p>"Olursa iyi" denenler sonucunuzu değiştirmez.</p>' : ''),
        '<p>Sistem bir model gibi "anlamaz"; elindeki listede yazan ifadeleri arar. Listede olmayan bir söz, doğru olsa bile bulunmaz.</p><h3>Bulunamayan ölçütlerde aranan ifadeler</h3><ul>' + eksik.map(function (x) { const l = IZA.sozluk.surumler[o.sozluk].ifadeler[x.id]; return '<li><b>' + kisa(x.id) + ':</b> ' + l.guclu.concat(l.belirsiz).map(kac).join(', ') + '</li>'; }).join('') + '</ul><p class="ipucu">Yıldız, sözcüğün ek alabileceği yeri gösterir; üç nokta araya birkaç sözcük girebileceğini.</p>' +
        A.kunye([['Okuma tarihi', A.tarih(b.tarih) + (ekler.length ? '; son yenileme ' + A.tarih(ekler[ekler.length - 1].zaman) : '')], ['Sürüm', o.kural + ', ' + o.sozluk], ['İşverene kapalı bilgiler', IZA.gizleme.basvuru(b).turler.join(', ')], ['Hesap veren', 'Model Sahibi']]), 'Neden böyle okundu?');
  };
  Is.ekle = function (D, olcut) {
    const f = 'ek-' + olcut, r = D.ekle(BEN, olcut, ui.form[f]);
    if (!r.tamam) { ui.hata[f] = r.sorunlar; return; }
    delete ui.form[f]; delete ui.hata[f]; return 'Başvurunuza eklendi, özgeçmişiniz yeniden okundu.';
  };
  Is.ekSil = function (D, i) { D.ekSil(BEN, +i); return 'Eklediğiniz bilgi geri çekildi.'; };

  /* ---------- Başvurum ne durumda? ---------- */
  E['aday-durum'] = function (D) {
    const b = D.basvuru(BEN), o = D.okuma(BEN), k = D.karar(BEN), g = D.s.goruldu[BEN], i = D.itiraz(BEN), kap = D.s.kapandi;
    let bas, alt, neden;
    const eksik = o.olcutler.filter(function (x) { return x.gerekli && x.durum !== 'var'; });
    if (k && k.sonuc === 'ilerlet') { bas = 'Görüşmeye çağrıldınız'; alt = 'Karaçam Mobilya adınızı ve telefonunuzu gördü; sizi arayacak.'; }
    else if (k && k.sonuc === 'olumsuz') { bas = 'İşveren olumsuz karar verdi'; alt = 'Kararı sistem değil, başvurunuzu açan bir insan verdi. Gerekçesi aşağıda.'; }
    else if (k) { bas = 'Bir insan baktı, kararını henüz vermedi'; alt = 'İşveren başvurunuzu beklemeye aldı.'; }
    else if (kap && !g) { bas = 'İlan kapandı, başvurunuza bir insan bakmadı'; alt = 'Elenmiş değilsiniz; başvurunuz açılmadan ilan kapandı. Bir insanın bakmasını isteyebilirsiniz.'; }
    else if (g) { bas = 'Bir insan başvurunuzu açtı'; alt = 'Henüz bir karar yok.'; }
    else { bas = 'Başvurunuza henüz bir insan bakmadı'; alt = 'Sistem okudu, ama hakkınızda kimse karar vermedi.'; }
    neden = k && k.sonuc === 'olumsuz'
      ? A.insan('İşveren', '"' + kac(k.kayit.gerekce) + '"', 'aday-gerekce') + '<p>İşverenin dayandığı ölçüt: ' + IZA.sozluk.olcut(k.kayit.olcut).ad + '.</p>' + A.sistem(okumaCumlesi(o)) + (eksik.length ? '<p>Sorun yapamamanız değil, özgeçmişinizde yazanı sistemin tanımaması olabilir.</p>' : '')
      : A.sistem(okumaCumlesi(o)) + (D.sirasiz() ? '<p><b>Sıralama şu an kapalı.</b> Bir sorun inceleniyor; başvuruları insanlar geliş sırasıyla okuyor.</p>' : D.s.acik ? '<p>Bu yüzden işveren başvurunuzu "' + IZA.okuma.grup(o.grup).ad + '" grubunda görüyor. Gruplarda sıra yoktur; işveren istediği başvuruyu açabilir.</p>' : '<p>İşveren bu ilanda sıralamayı henüz açmadı.</p>');
    const adim = function (oldu, ad, ac) { return '<li' + (oldu ? '' : ' class="olmadi"') + '><b>' + ad + '</b><br>' + ac + '</li>'; };
    return '<h1' + A.bag('aday-insan-bakti') + '>' + bas + '</h1><p class="giris-metin">' + alt + '</p>' + (k && k.sonuc === 'olumsuz' ? '<section class="kagit"><h2>Gerekçe</h2>' + neden + '</section>' : '') + '<div class="ikili"><section class="kagit"><h2>Neler oldu?</h2><ol class="yol">' +
      adim(true, 'Başvurunuz ulaştı', A.tarih(b.tarih)) + adim(true, 'Sistem okudu', eksik.length ? [['yok', ' için bir ifade bulamadı'], ['kismen', ' konusunda emin olamadı']].map(function (t) { const l = eksik.filter(function (x) { return x.durum === t[0]; }).map(function (x) { return kisa(x.id); }); return l.length ? ve(l) + t[1] : ''; }).filter(Boolean).join('; ') : 'Üç gerekli ölçütü de buldu') +
      adim(!!g, g ? 'Bir insan baktı' : 'Bir insan bakmadı', g ? 'İşveren, ' + A.tarih(g) : kap ? 'İlan ' + A.tarih(kap) + ' tarihinde kapandı' : 'İşveren başvurunuzu henüz açmadı') +
      adim(!!k, k ? 'Karar: ' + IZA.durum.SONUC[k.sonuc].toLocaleLowerCase('tr') : 'Karar yok', k ? 'İşveren, ' + A.tarih(k.kayit.zaman) : 'Karar verilince burada yazacak') +
      (i ? adim(true, i.durum === 'bekliyor' ? 'İtirazınız inceleniyor' : 'İtirazınız yanıtlandı', '<a href="#/aday-itiraz">' + i.no + '</a>') : '') + '</ol></section>' +
      '<section class="kagit yan"><h2>Ne yapabilirsiniz?</h2>' + (i && i.durum === 'bekliyor' ? '<p>İtirazınız en geç ' + A.tarih(i.sonTarih) + ' gününe kadar yanıtlanacak.</p>' : '') +
      '<div class="dugmeler">' + (eksik.length ? '<a class="dugme" href="#/aday-okuma">Eksik bilgiyi ekleyin</a>' : '') + (i && i.durum === 'bekliyor' ? '' : '<a class="dugme ikinci" href="#/aday-itiraz">' + (k && k.sonuc === 'olumsuz' ? 'Karara itiraz edin' : 'İtiraz edin') + '</a>') + '</div></section></div>' +
      A.katman('durum-neden', k && k.sonuc === 'olumsuz' ? '<p>Olumsuz kararda işveren bir ölçüt seçmek ve gerekçe yazmak zorundadır. Yaş, aile, sağlık gibi konular gerekçe olamaz; sistem böyle bir gerekçeyi kabul etmez.</p>' : neden,
        '<h3>Başvurunuzun kaydı</h3><ul>' + D.olaylar(BEN).map(function (x) { return '<li>' + A.tarih(x.zaman) + ', ' + kac(x.kim) + ': ' + kac(x.metin) + '</li>'; }).join('') + (D.olaylar(BEN).length ? '' : '<li>Başvurunuz okundu; henüz başka bir işlem yok.</li>') + '</ul>' +
        A.kunye([['Başvuru no', BEN], ['Karar no', k ? k.kayit.no : 'henüz karar yok'], ['Okuyan sürüm', o.kural + ', ' + o.sozluk], ['Karardan hesap veren', 'İşveren'], ['Öneriden hesap veren', 'Model Sahibi']]), k && k.sonuc === 'olumsuz' ? 'İşveren neyi yazmak zorunda?' : 'Sistem neden böyle okudu?');
  };

  /* ---------- İtiraz ---------- */
  E['aday-itiraz'] = function (D) {
    const i = D.itiraz(BEN), o = D.okuma(BEN), b = D.basvuru(BEN), k = D.karar(BEN), f = ui.form.itiraz = ui.form.itiraz || {};
    const kime = '<p' + A.bag('itiraz-kime') + '>İtirazınızı <b>Selin Hanım</b> okuyacak. Sistemden hesap veren kişi, yani Model Sahibi odur. İtirazlara yapay zeka yanıt vermez.</p>';
    const derin = A.katman('itiraz-neden', '<p>Sistem yalnız listesindeki ifadeleri tanır. Özgeçmişinizdeki satırı göstermeniz, insanın neyin kaçırıldığını hemen anlamasını sağlar.</p><p>Hata sistemdeyse yalnız sizin değil, aynı şeyi yazan herkesin başvurusu yeniden okunur.</p>',
      '<h3>İtirazın yolu</h3><ol><li>Model Sahibi özgeçmişinizi ve sistemin okumasını yan yana görür.</li><li>Haklıysanız başvurunuz hemen düzelir, işveren haber alır.</li><li>Hata listedeyse Veri Gözetmeni yeni ifadeyi hazırlar.</li><li>Adillik yeniden ölçülür, Model Sahibi yeni sürümü yayımlar.</li></ol>' +
      A.kunye([['Yanıt süresi', D.esik('itiraz') + ' iş günü. Bu süre bizim varsayımımızdır (V3); hukuk birimi kesinleştirir'], ['Yasal dayanak', 'Yalnız otomatik sistemle çıkan aleyhe sonuca itiraz hakkı (KVKK md. 11; H12 s.7)'], ['Karar', 'K10, hesap veren Model Sahibi'], ['Kayıt', 'İtirazınız ve yanıtı karar kaydına yazılır']]), 'Ne yazmak işe yarar?');
    if (i && !ui.form.yeniItiraz) {
      return '<h1>' + (i.durum === 'bekliyor' ? 'İtirazınız ulaştı' : i.durum === 'hakli' ? (i.konu === 'insan' ? 'İsteğiniz işverene iletildi' : i.olcut ? 'Haklıydınız, düzelttik' : 'İtirazınız haklı bulundu') : 'İtirazınız yanıtlandı') + '</h1>' +
        '<section class="kagit"' + A.bag('itiraz-kime') + '><div class="imza"><p class="buyuk">' + IZA.durum.KONU[i.konu] + (i.olcut ? ': ' + kisa(i.olcut) : '') + '</p>' + (i.metin ? '<p>"' + kac(i.metin) + '"</p>' : '') + '<p>' + A.tarih(i.zaman) + ', ' + i.no + '</p></div>' +
        (i.durum === 'bekliyor' ? kime + '<p>En geç <b>' + A.tarih(i.sonTarih) + '</b> gününe kadar yanıtlanacak.</p>' : A.insan('Selin Hanım, Model Sahibi', '"' + kac(i.yanit) + '"') + '<p>' + A.tarih(i.yanitZamani) + '</p>' + (i.ek ? '<p>' + i.ek + '</p>' : '')) + '</section>' +
        '<div class="dugmeler"><a class="dugme" href="#/aday-durum">Başvurum ne durumda?</a>' + (i.durum !== 'bekliyor' ? '<button class="dugme ikinci" data-is="yeniItiraz">Yeni bir itiraz yaz</button>' : '') + '</div>' + derin;
    }
    const sec = function (d, ac) { return '<label class="secenek"><input type="radio" name="konu" value="' + d + '" data-itiraz="konu"' + (f.konu === d ? ' checked' : '') + '><span><b>' + IZA.durum.KONU[d] + '</b><br>' + ac + '</span></label>'; };
    const isaretsiz = b.metin.filter(function (m, n) { return !/^(Eğitim|Not):/.test(m) && !o.olcutler.some(function (x) { return x.kanit.some(function (q) { return q.satir === n; }); }); });
    return '<h1>Neye itiraz ediyorsunuz?</h1><div class="giris-metin">' + kime + '</div><div class="ikili"><section class="kagit"' + A.bag('itiraz-form') + '><form data-form-is="itirazGonder"><fieldset><legend class="gizli">İtiraz konusu</legend>' +
      sec('okuma', 'Bir bilgiyi yazmıştım ama sistem görmedi ya da yanlış anladı.') + (k && k.sonuc === 'olumsuz' ? sec('karar', 'Gerekçe doğru değil ya da işle ilgili değil.') : '') + sec('insan', 'Bir açıklama yazmanız gerekmez.') + '</fieldset>' +
      (f.konu === 'okuma' ? '<div class="alan-grup"><label class="alan" for="itiraz-olcut">Hangi bilgi?</label><select id="itiraz-olcut" data-form="itiraz.olcut"><option value="">Seçin</option>' + o.olcutler.filter(function (x) { return x.gerekli; }).map(function (x) { return '<option value="' + x.id + '"' + (f.olcut === x.id ? ' selected' : '') + '>' + kisa(x.id) + ': ' + A.DURUM[x.durum] + '</option>'; }).join('') + '</select></div>' : '') +
      (f.konu && f.konu !== 'insan' ? (isaretsiz.length && f.konu === 'okuma' ? '<p style="margin-bottom:.3em"><b>Sistemin işaretlemediği satır bu mu?</b></p>' + isaretsiz.map(function (m) { return '<p><button type="button" class="dugme ikinci kucuk" data-is="satirAl:' + b.metin.indexOf(m) + '">' + kac(m) + '</button></p>'; }).join('') : '') +
        '<div class="alan-grup"><label class="alan" for="itiraz-metin">Kendi sözlerinizle</label><textarea id="itiraz-metin" rows="4" data-form="itiraz.metin">' + kac(f.metin || '') + '</textarea></div>' : '') +
      A.hata(ui.hata.itiraz) + '<button class="dugme">' + ikon('gonder', 18) + 'İtirazı gönder</button></form></section><aside class="yan">' + derin + '</aside></div>';
  };
  Is.satirAl = function (D, n) { const f = ui.form.itiraz; f.metin = 'Özgeçmişimde şu satır var: "' + D.basvuru(BEN).metin[n] + '" ' + (f.metin && !/^Özgeçmişimde/.test(f.metin) ? f.metin : ''); ui.odak = 'itiraz-metin'; };
  Is.itirazGonder = function (D) { const r = D.itirazEt(BEN, ui.form.itiraz || {}); if (!r.tamam) { ui.hata.itiraz = r.sorunlar; return; } delete ui.form.itiraz; delete ui.form.yeniItiraz; delete ui.hata.itiraz; return 'İtirazınız gönderildi. Numarası ' + r.itiraz.no + '.'; };
  Is.yeniItiraz = function () { ui.form.yeniItiraz = true; };
})(globalThis.IZA);
