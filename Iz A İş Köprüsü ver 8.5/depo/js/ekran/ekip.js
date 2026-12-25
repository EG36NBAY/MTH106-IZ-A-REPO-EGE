/* ekip.js: yönetişim ekibinin altı ekranı. Her ekran önce seçili role bakar; rolün göremeyeceği bilgi hiç çizilmez. */
(function (IZA) {
  'use strict';
  const A = IZA.arayuz, E = IZA.ekranlar, Is = IZA.eylemler, ikon = IZA.ikon, kac = A.kac, ui = A.ui, Y = IZA.yonetisim, G = IZA.gosterge;
  const rol = A.rol;
  const kisa = function (id) { return IZA.sozluk.olcut(id).kisa; };

  const ekran = A.ekipEkrani;

  /* ---------- Göstergeler ---------- */
  function gostergeKutusu(g, kucuk) {
    const benim = g.a === Y.ekip[rol()].ad;
    return '<article class="gosterge ' + g.durum + '"><h3>' + A.durumCip(g.durum) + g.ad + '</h3><p class="' + (kucuk ? '' : 'giris-metin') + '">' + g.cumle + '</p><p class="ipucu">Sınır: ' + g.esik + '. ' + (benim ? '<b>Hesabını siz veriyorsunuz.</b>' : 'Hesabını ' + g.a + ' verir.') + '</p>' +
      A.katman('g-' + g.id, (g.gorsel || '') + '<p>' + g.anlam + '</p><p><b>Sınır aşılırsa:</b> ' + g.eylem + '</p>', g.nasil + A.kunye([['Ölçüm zamanı', A.tarih(g.zaman)], ['Kullanılan sürüm', IZA.okuma.KURAL + ', ' + ui.surumAdi], ['Kaynak', g.kaynak], ['Hesap veren', g.a]]), 'Bu ne demek?') + '</article>';
  }
  ekran('ekip-bugun', function (D) {
    ui.surumAdi = D.s.sozluk;
    const l = G.hepsi(D), uyari = l.filter(function (g) { return g.durum === 'incele' || g.durum === 'alarm'; }).sort(function (a) { return a.durum === 'alarm' ? -1 : 0; }), iyi = l.filter(function (g) { return g.durum === 'iyi'; }), yok = l.filter(function (g) { return g.durum === 'olculmedi'; });
    const is = [], r = rol();
    if (D.durduMu()) is.push(['Sıralama durduruldu: ' + kac(D.olayDosyasi().neden), D.olayDosyasi().istek ? 'Yeniden açma isteği Risk ve Uyum onayı bekliyor.' : 'Olay dosyası ' + D.olayDosyasi().no + ' açık.', 'ekip-durdur']);
    D.itirazlar().filter(function (i) { return i.durum === 'bekliyor'; }).forEach(function (i) { is.push(['Bir aday itiraz etti: ' + IZA.durum.KONU[i.konu] + (i.olcut ? ' (' + kisa(i.olcut) + ')' : ''), 'En geç ' + A.tarih(i.sonTarih) + '. ' + (r === 'model' ? 'Yanıtlamak sizde.' : 'Model Sahibi yanıtlayacak.'), 'ekip-itiraz']); });
    if (D.s.oneri && D.s.oneri.durum === 'gozetmende') is.push(['Sözlüğe yeni bir ifade eklenecek', r === 'gozetmen' ? 'Hazırlamak sizde.' : 'Veri Gözetmeni hazırlayacak.', 'ekip-itiraz']);
    if (D.s.bekleyen) is.push([D.s.bekleyen.ad + ' yayımlanmayı bekliyor', r === 'model' ? 'Ölçüme bakıp yayımlamak sizde.' : 'Model Sahibi yayımlayacak.', 'ekip-itiraz']);
    const n = is.length + uyari.length;
    return '<h1>' + (n ? 'Bugün bakılacak ' + n + ' şey var' : 'Bugün bekleyen bir şey yok') + '</h1>' +
      (is.length ? '<section class="kagit"' + A.bag('bekleyen-is') + '><h2>Bekleyen işler</h2><ul class="isler">' + is.map(function (x) { return '<li><a href="#/' + x[2] + '">' + x[0] + '</a><br>' + x[1] + '</li>'; }).join('') + '</ul></section>' : '') +
      '<section class="kagit"' + A.bag('gosterge-uyari') + '><h2>Sınırı aşanlar</h2>' + (uyari.length ? uyari.map(function (g) { return gostergeKutusu(g); }).join('') : '<p>Hiçbir gösterge sınırını aşmıyor.</p>') + '</section>' +
      '<section class="kagit"' + A.bag('gosterge-iyi') + '><h2>Sınırın içinde olanlar</h2>' + iyi.map(function (g) { return gostergeKutusu(g, true); }).join('') + (yok.length ? '<h2 style="margin-top:1.4em">Ölçemediklerimiz</h2>' + yok.map(function (g) { return gostergeKutusu(g, true); }).join('') : '') + '</section>' +
      '<p class="ipucu">Bütün sayılar 1.209 sentetik başvurudan, bu sayfa açılırken hesaplandı.</p>';
  });

  /* ---------- İtirazlar ---------- */
  function itirazKutusu(D, i) {
    const r = rol(), b = D.basvuru(i.basvuru), f = ui.form['y-' + i.no] = ui.form['y-' + i.no] || { herkes: true }, bekliyor = i.durum === 'bekliyor';
    const ozet = '<h2>' + IZA.durum.KONU[i.konu] + (i.olcut ? ': ' + kisa(i.olcut) : '') + '</h2><p class="ipucu">' + A.adayAdi(i.basvuru) + ', ' + i.no + ', ' + A.tarih(i.zaman) + (bekliyor ? '. En geç ' + A.tarih(i.sonTarih) + ' gününe kadar yanıtlanmalı.' : '') + '</p>';
    if (r === 'gozetmen' || r === 'risk') return '<section class="kagit"' + A.bag('kapali-ekran') + '>' + ozet + '<p>' + (bekliyor ? 'Model Sahibi inceliyor.' : 'Yanıtlandı.') + ' Rolünüz adayın yazdıklarını görmeyi gerektirmiyor.</p></section>';
    const metin = i.metin ? '<div class="imza"><p>' + A.kapat(IZA.gizleme.gizle(i.metin, b.kimlik).metin) + '</p><p>Aday</p></div>' : '';
    const oku = D.okuma(i.basvuru), sol = '<section class="kagit">' + ozet + metin + A.ozgecmis(b, oku, false) + '<p class="ipucu">Sarı yerler sistemin tanıdığı ifadeler. Adayın adı ve kişisel bilgileri size de kapalı.</p></section>';
    if (!bekliyor || r !== 'model') return sol + '<section class="kagit"' + A.bag('itiraz-yanit') + '>' + (bekliyor ? '<p>Model Sahibi\'nin yanıtı bekleniyor.</p>' : '<div class="imza"><p class="buyuk">' + (i.durum === 'hakli' ? 'Aday haklı bulundu' : 'Aday haklı bulunmadı') + '</p><p>"' + kac(i.yanit) + '"</p><p>' + A.tarih(i.yanitZamani) + ', ' + IZA.durum.KISI.model + '</p></div>' + (i.ek ? '<p>' + i.ek + '</p>' : '')) + '<p><a href="#/ekip-kayit/' + i.basvuru + '">Bu başvurunun kaydı</a></p></section>';
    const sec = function (d, ad, ac) { return '<label class="secenek"><input type="radio" name="hakli-' + i.no + '" value="' + d + '" data-secim="y-' + i.no + '.hakli"' + (f.hakli === d ? ' checked' : '') + '><span><b>' + ad + '</b><br>' + ac + '</span></label>'; };
    if (i.konu === 'insan') f.hakli = 'evet';
    return '<div class="ikili"><div>' + sol + '</div><section class="kagit yan"' + A.bag('itiraz-yanit') + '><form data-form-is="itirazYanitla:' + i.no + '">' + (i.konu === 'insan' ? '<h2>İsteği işverene iletin</h2><p>Aday bir hata bildirmiyor, yalnız bir insanın bakmasını istiyor. Bu istek reddedilmez.</p>' : '<fieldset><legend><h2>Aday haklı mı?</h2></legend>' + sec('evet', 'Haklı', i.olcut ? kisa(i.olcut) + ' onun için hemen düzelir.' : 'İşverenden yeniden bakması istenir.') + sec('hayir', 'Haklı değil', 'Nedenini adaya yazarsınız.') + '</fieldset>') +
      (f.hakli === 'evet' && i.olcut ? '<label class="secenek" style="margin-bottom:1em"><input type="checkbox" data-secim="y-' + i.no + '.herkes"' + (f.herkes ? ' checked' : '') + '><span><b>Aynı ifadeyi yazan herkes için de düzeltilsin</b><br>Veri Gözetmeni\'ne iş açılır.</span></label>' : '') +
      '<div class="alan-grup"><label class="alan" for="yanit-' + i.no + '">Adaya yanıtınız</label><textarea id="yanit-' + i.no + '" rows="4" data-form="y-' + i.no + '.yanit">' + kac(f.yanit || '') + '</textarea></div>' + A.hata(ui.hata['y-' + i.no]) + '<button class="dugme">Yanıtı gönder</button></form></section></div>';
  }
  function sozlukIsi(D) {
    const o = D.s.oneri; if (!o || o.durum !== 'gozetmende') return '';
    if (rol() !== 'gozetmen') return '<section class="kagit"><h2>Sözlük işi Veri Gözetmeni\'nde</h2><p>Yeni ifadeyi Aylin Hanım hazırlayacak. Hazırlayan ile yayımlayan ayrı kişidir.</p></section>';
    const b = D.basvuru(o.basvuru), giz = IZA.gizleme.basvuru(b).satirlar, okunan = IZA.okuma.oku(Object.assign({}, b, { dogrulama: null }), D.s.sozluk);
    const satir = giz.find(function (m, i) { return !/^(Eğitim|Not):/.test(m) && !okunan.olcutler.some(function (x) { return x.kanit.some(function (q) { return q.satir === i; }); }); }) || giz[0];
    const w = IZA.metin.sozcukler(satir).filter(function (x) { return !/^\d+$/.test(x.s); }), aday = [];
    for (let i = 0; i + 1 < w.length; i++) if (w[i].cumle === w[i + 1].cumle && w[i].s.length > 3 && w[i + 1].s.length > 3) { const t = w[i].s + ' ' + w[i + 1].s + '*', e = D.ifadeEtkisi(o.olcut, t).gecen.length; if (e > 1) aday.push([t, e]); }
    aday.sort(function (x, y) { return y[1] - x[1]; });
    const f = ui.form.sozlukIfade || '', et = f.trim().length > 4 ? D.ifadeEtkisi(o.olcut, f.trim()) : null;
    const ornek = et ? et.gecen.filter(function (n) { return n !== o.basvuru; }).slice(0, 3).map(function (n) { const x = D.basvuru(n), m = IZA.gizleme.basvuru(x).satirlar.find(function (s) { return IZA.metin.bul(s, f.trim()); }); return m || '(kapatılmış satır)'; }) : [];
    return '<section class="kagit"' + A.bag('sozluk-hazirla') + '><h2>Sözlüğe hangi ifade eklensin?</h2><p>Model Sahibi şu satırın <b>' + kisa(o.olcut) + '</b> için kanıt olduğunu doğruladı:</p><p class="belge kagit" style="padding:12px 16px">' + A.kapat(satir) + '</p>' +
      (aday.length ? '<p>Bu satırdaki sözler kaç başvuruda geçiyor?</p><div class="dugmeler">' + aday.slice(0, 5).map(function (x) { return '<button class="dugme ikinci kucuk" data-is="ifadeSec:' + x[0] + '">' + x[0].replace('*', '') + ' (' + x[1] + ')</button>'; }).join('') + '</div>' : '') +
      '<form data-form-is="sozlukHazirla"><div class="alan-grup"><label class="alan" for="ifade">Eklenecek ifade</label><input type="text" id="ifade" data-form="sozlukIfade" value="' + kac(f) + '"><p class="ipucu">Sondaki yıldız ek alabileceğini gösterir. Çok geniş bir ifade ilgisiz kişileri de öne çıkarır.</p></div>' +
      (et ? '<p><b>' + et.gecen.length + ' başvuruda geçiyor.</b>' + (ornek.length ? ' Örnekler (kimliksiz):</p><ul>' + ornek.map(function (x) { return '<li>' + A.kapat(x) + '</li>'; }).join('') + '</ul>' : '</p>') : '') +
      A.hata(ui.hata.sozluk) + '<button class="dugme">Yeni sürümü hazırla</button></form></section>';
  }
  function surumKutusu(D) {
    const b = D.s.bekleyen; if (!b) return '';
    const r = rol(), goster = b.goruldu || r === 'risk' || r === 'denetci'; let olcum = '';
    if (r === 'gozetmen') return '<section class="kagit"><h2>' + b.ad + ' hazır</h2><p>"' + kac(b.ifade) + '" eklendi. Yayımlamak Model Sahibi\'nde.</p></section>';
    if (goster) {
      const e = D.adillik().kadinErkek, y = D.adillik(b.ad).kadinErkek, eg = D.gruplar(), yg = D.gruplar(b.ad), sira = ['once', 'emin', 'kanit', 'okunamadi'], degisen = D.aktifler().filter(function (n) { return D.okuma(n).grup !== D.okuma(n, b.ad).grup; }).length,
        kotu = D.aktifler().filter(function (n) { return sira.indexOf(D.okuma(n, b.ad).grup) > sira.indexOf(D.okuma(n).grup); }).length;
      olcum = '<div' + A.bag('surum-olcum') + '>' + G.tablo(['', 'Şimdi', b.ad + ' ile'], [['Kadınların erkeklere oranı (sınır ' + G.vir(D.esik('etki')) + ')', G.vir(e.etkiOrani), '<b>' + G.vir(y.etkiOrani) + '</b>'], ['Öne çıkan uygun kadın adaylar', G.yuz(e.b.yakalama, 0), G.yuz(y.b.yakalama, 0)], ['Öne çıkan uygun erkek adaylar', G.yuz(e.a.yakalama, 0), G.yuz(y.a.yakalama, 0)], ['Önce bakılacaklar', eg.once.length, yg.once.length], ['Kanıt bulamadıklarımız', eg.kanit.length, yg.kanit.length]]) +
        '<p>' + degisen + ' başvurunun grubu değişecek. ' + (kotu ? '<b>' + kotu + ' kişi daha geri bir gruba düşüyor.</b>' : 'Hiç kimse daha geri bir gruba düşmüyor.') + '</p></div>';
    }
    const go = b.gorus, gf = ui.form.gorus = ui.form.gorus || {}, gorus = '<div class="gorus"' + A.bag('surum-gorus') + '>' + (go ? '<div class="imza"><p class="buyuk">' + (go.uygun ? 'Risk ve Uyum: uygun' : 'Risk ve Uyum: çekincesi var') + '</p><p>"' + kac(go.metin) + '"</p><p>' + A.tarih(go.zaman) + ', ' + IZA.durum.KISI.risk + '</p></div>'
      : r === 'risk' ? '<form data-form-is="surumGorus"><fieldset><legend><h3>Görüşünüz</h3></legend><div class="yan-yana">' + [['evet', 'Uygun'], ['hayir', 'Çekincem var']].map(function (x) { return '<label class="secenek"><input type="radio" name="gorus" value="' + x[0] + '" data-secim="gorus.uygun"' + (gf.uygun === x[0] ? ' checked' : '') + '><span><b>' + x[1] + '</b></span></label>'; }).join('') + '</div></fieldset><div class="alan-grup"><label class="alan" for="gorus-metin">Neye baktınız?</label><textarea id="gorus-metin" rows="2" data-form="gorus.metin">' + kac(gf.metin || '') + '</textarea></div>' + A.hata(ui.hata.gorus) + '<button class="dugme">Görüşü ilet</button><p class="ipucu">Danışılansınız: görüşünüz bağlayıcı değil ama kayda geçer. Kararı Selin Hanım verir.</p></form>'
        : '<p class="ipucu">Risk ve Uyum\'un görüşü henüz yok. Danışmadan yayımlanırsa denetimde görünür.</p>') + '</div>';
    return '<section class="kagit"><h2>' + b.ad + ' yayımlanmayı bekliyor</h2><p>Eklenen ifade: "' + kac(b.ifade) + '" artık <b>' + kisa(b.olcut) + '</b> sayılacak. ' + b.gecen + ' başvuruda geçiyor.</p>' + olcum + gorus +
      (r === 'model' ? '<div' + A.bag('surum-yayimla') + '>' + A.hata(ui.hata.surum) + '<div class="dugmeler">' + (goster ? '' : '<button class="dugme" data-is="olcumGor">Adillik ölçümünü göster</button>') + '<button class="dugme' + (goster ? '' : ' ikinci') + '" data-is="surumYayimla">Yeni sürümü yayımla</button></div></div>' : '<p class="ipucu">Yayımlama kararı Model Sahibi\'nde.</p>') +
      A.katman('surum-neden', '<p>Bir grubu düzeltirken başka bir grubu bozmak kolaydır. Bu yüzden sayılar önce yan yana görülür, sonra yayımlanır. Oran sınırın (' + G.vir(D.esik('etki')) + ') altında kalırsa düğme çalışmaz.</p>', A.kunye([['Hazırlayan', IZA.durum.KISI.gozetmen], ['Yayımlayan', IZA.durum.KISI.model], ['Eski sürüm', D.s.sozluk + ' silinmez; eski kararlar onunla yeniden kurulabilir'], ['Dayanak', 'H11 s.7: yeni sürüm yeni onay ister; H6 s.7: görev ayrılığı'], ['Karar', 'U6']]), 'Neden önce ölçüm?') + '</section>';
  }
  ekran('ekip-itiraz', function (D) {
    const l = D.itirazlar().slice().reverse(), b = l.filter(function (i) { return i.durum === 'bekliyor'; }).length;
    return '<h1>' + (b ? 'Yanıt bekleyen ' + b + ' itiraz var' : D.s.bekleyen ? 'Yeni sözlük sürümü yayımlanmayı bekliyor' : D.s.oneri && D.s.oneri.durum === 'gozetmende' ? 'Sözlüğe bir ifade eklenecek' : l.length ? 'Bekleyen itiraz yok' : 'Henüz itiraz yok') + '</h1>' + (l.length ? '' : '<p class="giris-metin">Bir aday okumaya ya da karara itiraz ettiğinde burada görünür. Denemek için aday olarak <a href="#/aday-itiraz">itiraz edin</a>.</p>') +
      surumKutusu(D) + sozlukIsi(D) + (D.s.oneri && D.s.oneri.durum === 'yayinda' ? '<div class="not"><p><b>' + D.s.sozluk + ' yayında.</b> ' + D.s.degisenler.length + ' başvurunun grubu değişti; işveren listesinde işaretli.</p></div>' : '') + l.map(function (i) { return itirazKutusu(D, i); }).join('');
  });
  Is.itirazYanitla = function (D, no) {
    const f = ui.form['y-' + no] || {}, r = D.itirazYanitla(rol(), no, { hakli: f.hakli === undefined ? undefined : f.hakli === 'evet', yanit: f.yanit, herkes: !!f.herkes });
    if (!r.tamam) { ui.hata['y-' + no] = r.sorunlar; return; } delete ui.hata['y-' + no]; return 'Yanıt adaya gönderildi.';
  };
  Is.ifadeSec = function (D, t) { ui.form.sozlukIfade = t; ui.odak = 'ifade'; };
  Is.sozlukHazirla = function (D) { const r = D.sozlukHazirla(rol(), ui.form.sozlukIfade); if (!r.tamam) { ui.hata.sozluk = r.sorunlar; return; } delete ui.hata.sozluk; return D.s.bekleyen.ad + ' hazırlandı. Yayımlamak Model Sahibi\'nde.'; };
  Is.surumGorus = function (D) { const f = ui.form.gorus || {}, r = D.surumGorus(rol(), f.uygun === undefined ? undefined : f.uygun === 'evet', f.metin); if (!r.tamam) { ui.hata.gorus = r.sorunlar; return; } delete ui.hata.gorus; ui.form.gorus = {}; return 'Görüşünüz Model Sahibi\'ne iletildi.'; };
  Is.olcumGor = function (D) { D.olcumGor(rol()); delete ui.hata.surum; };
  Is.surumYayimla = function (D) { const r = D.surumYayimla(rol()); if (!r.tamam) { ui.hata.surum = r.sorunlar; return; } delete ui.hata.surum; return D.s.sozluk + ' yayımlandı.'; };

  /* ---------- Durdur ve aç ---------- */
  const ADIM = ['Fark et', 'Durdur, işi insana yönlendir', 'Etkiyi ölç', 'Düzelt ve yeniden onayla', 'Bildir ve kayda geçir'];
  function metinForm(eylem, id, etiket, dugme, bag, simge) { return '<form data-form-is="' + eylem + '"' + (bag || '') + '><div class="alan-grup"><label class="alan" for="' + id + '">' + etiket + '</label><textarea id="' + id + '" rows="3" data-form="' + id + '">' + kac(ui.form[id] || '') + '</textarea></div>' + A.hata(ui.hata.olay) + '<button class="dugme' + (simge ? ' tehlike' : '') + '">' + (simge ? ikon(simge, 20) : '') + dugme + '</button></form>'; }
  ekran('ekip-durdur', function (D) {
    const d = D.olayDosyasi(), r = rol(), acikDosya = d && d.adim < 5;
    const neOlur = '<p><b>Durunca:</b> işveren grupları görmez, başvurular geliş sırasıyla önüne gelir. Aday, sıralamanın kapalı olduğunu okur. Verilmiş kararlar silinmez.</p>';
    let ust, is = '';
    if (!acikDosya) {
      if (!D.s.acik) return '<h1>Bu ilanda sıralama henüz açılmadı</h1><p class="giris-metin">Durduracak bir şey yok. İşveren ilanı düzeltip sıralamayı açınca bu sayfadan durdurulabilir.</p>';
      ust = '<h1>Sıralama çalışıyor</h1><p class="giris-metin">Bir şey ters giderse Model Sahibi tek başına durdurabilir. Yeniden açmak için iki kişi gerekir.</p>';
      is = '<section class="kagit"' + A.bag('durdurma') + '><h2>Sıralamayı durdur</h2>' + neOlur + (r === 'model' ? metinForm('durdur', 'durdurNeden', 'Neden durduruyorsunuz?', 'Sıralamayı durdur', null, 'durdur') : '<p>Bu yetki <b>Selin Hanım\'da</b> (Model Sahibi). Acil bir şey gördüyseniz onu arayın.</p>') + '</section>';
    } else {
      ust = '<h1>' + (d.durdu ? 'Sıralama durduruldu' : 'Sıralama yeniden açıldı, olay kapanmadı') + '</h1><p class="giris-metin">' + (d.durdu ? 'Başvurular geliş sırasıyla insanlara gidiyor.' : 'Son adım: kime ne bildirildiğini yazmak.') + '</p>';
      let form = '';
      if (d.adim === 2) form = r === 'model' ? A.hata(ui.hata.olay) + '<p>Bu kurallarla kaç başvuru okundu, kaçında karar verildi?</p><button class="dugme" data-is="etkiOlc">Etkiyi ölç</button>' : '<p>Model Sahibi etkiyi ölçtürecek.</p>';
      else if (d.adim === 3 && !d.istek) form = r === 'model' ? metinForm('acmaIste', 'acmaGerekce', 'Ne düzeldi? Risk ve Uyum buna bakarak onaylayacak.', 'Yeniden açılmasını iste') : '<p>Model Sahibi\'nin düzeltip açma isteği yazması bekleniyor.</p>';
      else if (d.adim === 3) { const g = G.hepsi(D)[0]; form = '<div class="imza"><p>"' + kac(d.istek.metin) + '"</p><p>' + d.istek.kim + ', ' + A.tarih(d.istek.zaman) + '</p></div><p>Şu anki ölçüm: ' + g.cumle + ' Sınır: ' + g.esik + '.</p>' + A.hata(ui.hata.olay) + (r === 'risk' ? '<button class="dugme" data-is="acmaOnayla">Onayla ve sıralamayı aç</button>' : '<p>Onay <b>Kerem Bey\'de</b> (Risk ve Uyum). İsteyen ile onaylayan aynı kişi olamaz.</p>'); }
      else if (d.adim === 4) form = r === 'model' ? metinForm('olayKapat', 'olayBildirim', 'Kime, ne bildirdiniz?', 'Olayı kapat') : '<p>Model Sahibi bildirimi yazıp olayı kapatacak.</p>';
      is = '<section class="kagit"' + A.bag('durdurma') + '><h2>Şimdi sırada: ' + ADIM[d.adim].toLocaleLowerCase('tr') + '</h2>' + form + '</section>';
    }
    return ust + '<div class="' + (d ? 'ikili' : '') + '">' + is + (d ? '<section class="kagit"' + A.bag('olay-adimlari') + '><h2>' + d.no + '</h2><ol class="yol">' + ADIM.map(function (a, i) { const k = d.kayit.find(function (x) { return x.adim === i + 1; }); return '<li' + (k ? '' : ' class="olmadi"') + '><b>' + a + '</b><br>' + (k ? kac(k.not) + '<br><span class="ipucu">' + k.kim + ', ' + A.tarih(k.zaman) + '</span>' : 'Bekliyor') + '</li>'; }).join('') + '</ol></section>' : '') + '</div>' +
      A.katman('durdur-neden', '<p>Hata cuma akşamı fark edilirse kurulun pazartesi toplanmasını beklemek, hafta sonu boyunca herkese aynı hatayı yapmak demektir. Durdurmak ucuzdur, bu yüzden bir kişi yeter. Açmak risklidir, bu yüzden ikinci bir göz ister.</p>',
        A.kunye([['Kendiliğinden durur mu?', 'Hayır. 0,70\'in altında Model Sahibi\'ne uyarı gider, kararı o verir. 17 Aralık listesinde otomatik durdurma vardı; K12 ile çeliştiği için kaldırıldı.'], ['Durdurma', 'Model Sahibi (H5 s.8, H8 s.9)'], ['Yeniden açma', 'Model Sahibi ister, Risk ve Uyum onaylar (H6 s.7, görev ayrılığı)'], ['Beş adım', 'H11 s.8'], ['Gerçekte ek olarak', 'Ciddi olay yetkili kuruma bildirilir (AB Yapay Zeka Yasası md. 73; H11 s.8)']]), 'Neden bir kişi durdurur, iki kişi açar?');
  });
  function olay(ad, alan, mesaj) { Is[ad] = function (D) { const r = D[ad](rol(), alan ? ui.form[alan] : undefined); if (!r.tamam) { ui.hata.olay = r.sorunlar; return; } delete ui.hata.olay; if (alan) delete ui.form[alan]; return mesaj; }; }
  olay('durdur', 'durdurNeden', 'Sıralama durduruldu.'); olay('etkiOlc', null, 'Etki ölçüldü.'); olay('acmaIste', 'acmaGerekce', 'İstek Risk ve Uyum\'a gitti.'); olay('acmaOnayla', null, 'Sıralama yeniden açıldı.'); olay('olayKapat', 'olayBildirim', 'Olay kapandı.');

  /* ---------- Karar kaydı ---------- */
  ekran('ekip-kayit', function (D, no) {
    const l = (D.s.kayitlar || []).slice().reverse();
    if (!no) {
      return '<h1>Karar kaydı</h1><p class="giris-metin">Her kararın neye dayandığı, kimin verdiği ve kimin baktığı burada durur. Bir kaydı açmanız da kaydedilir.</p><section class="kagit"' + A.bag('kayit-ara') + '><form data-form-is="kayitBul" class="arac"><div><label class="alan" for="kayit-no">Aday ya da karar numarası</label><input type="search" id="kayit-no" data-form="kayitNo" value="' + kac(ui.form.kayitNo || '') + '"></div><button class="dugme ikinci">Kaydı aç</button></form>' + (ui.hata.kayit ? '<div class="hata" role="alert"><p>' + ui.hata.kayit + '</p></div>' : '') +
        (l.length ? '<ul class="isler">' + l.slice(0, 30).map(function (k) { return '<li><a href="#/ekip-kayit/' + k.basvuru + '">' + k.no + '</a>: ' + A.adayAdi(k.basvuru) + ', ' + k.insanKarari.toLocaleLowerCase('tr') + '<br>' + A.tarih(k.zaman) + ', ' + k.kim + '</li>'; }).join('') + '</ul>' : '<p class="bos">Henüz verilmiş bir karar yok. Denemek için işveren olarak bir karar verin ya da <a href="#/ekip-kayit/B-0417">Aday 0417\'nin kaydını açın</a>.</p>') + '</section>';
    }
    const b = D.basvuru(no); if (!b) return '<h1>Bu numarada bir kayıt yok</h1><a class="dugme" href="#/ekip-kayit">Karar kaydına dön</a>';
    const ks = l.filter(function (k) { return k.basvuru === no; }), k = ks[0], simdi = D.okuma(no), i = D.itiraz(no);
    const bakan = D.olaylar(no).filter(function (o) { return o.tur === 'goruntuleme'; });
    let gov = '';
    if (k) {
      const o = D.yenidenKur(k), fark = o.grup !== simdi.grup, geri = D.karar(no) ? '' : ' Bu karar sonradan geri alındı.';
      gov = '<section class="kagit"><h2>' + k.no + '</h2><div class="imza"><p class="buyuk">' + k.insanKarari + '</p>' + (k.gerekce ? '<p>"' + kac(k.gerekce) + '"</p>' : '') + '<p>' + k.kim + ', ' + A.tarih(k.zaman) + '.' + geri + '</p></div>' + A.sistem('O gün bu başvuruyu "' + IZA.okuma.grup(k.grup).ad + '" grubuna koymuştum.') +
        A.kunye([['Kural', kac(k.kuralMetni)], ['Sürümler', k.kural + ', ' + k.sozluk + ', ' + k.veri], ['Dayanılan ölçüt', k.olcut ? IZA.sozluk.olcut(k.olcut).ad : 'belirtilmedi'], ['İtiraz', k.itiraz]]) + '</section>' +
        '<section class="kagit"' + A.bag('yeniden-kur') + '><h2>O günü yeniden kur</h2><p>' + (fark ? '<b>Bugün aynı başvuru farklı okunuyor.</b> Karar, o günkü sözlükle verilmişti.' : 'Bugün de aynı okunuyor.') + '</p><div class="iki-gun"><div><h3>O gün, ' + o.sozluk + '</h3>' + A.olcutListesi(o, function (x) { return x.neden; }, true) + '</div><div><h3>Bugün, ' + simdi.sozluk + '</h3>' + A.olcutListesi(simdi, function (x) { return x.neden; }, true) + '</div></div>' +
        A.katman('uc-okur', '<p>Aynı kararı üç kişi farklı bir soruyla okur.</p>' + A.kunye([['Aday: "Neden ve ne yapabilirim?"', k.gerekce ? '"' + kac(k.gerekce) + '" Eksik bilgiyi ekleyebilir ya da itiraz edebilir.' : 'Kararı ve sıradaki adımı okur.'], ['İşveren: "Bu öneriye güvenebilir miyim?"', 'Özgeçmişteki işaretli cümleleri ve sistemin emin olmadığı yeri görür.'], ['Denetçi: "Neye dayanıyor?"', 'Bu sayfayı görür: sürümler, gerekçe, kimin baktığı.']]), A.kunye([['Yerel açıklama', 'Bu sayfa: tek bir kararın nedeni'], ['Genel açıklama', 'AI kartı ve "Açıklama" sayfası: sistemin bütünü neye bakıyor (H10 s.4)'], ['Dayanak', 'H8 s.14, H10 s.8 ve s.9'], ['Saatler', 'Demo saatidir: 24 Aralık 2026 09:00\'da başlar, her işlem 3 dakika ilerletir'], ['Saklama', '2 yıl (varsayım V4); alt sınır 6 ay (H11 s.8)']]), 'Aynı karar, üç okur') + '</section>';
    }
    return '<p><a href="#/ekip-kayit">Karar kaydına dön</a></p><h1>' + A.adayAdi(no) + '</h1>' + (k ? '' : '<p class="giris-metin">Bu başvuruda henüz karar yok. Sistemin okuması: "' + IZA.okuma.grup(simdi.grup).ad + '".</p>') + gov +
      '<div class="ikili"><section class="kagit"><h2>Başvurunun geçmişi</h2><ol class="yol"><li><b>Başvuru geldi</b><br>' + A.tarih(b.tarih) + ', ' + b.tur + '</li>' + D.olaylar(no).filter(function (o) { return o.tur !== 'goruntuleme'; }).map(function (o) { return '<li><b>' + kac(o.kim) + '</b><br>' + kac(IZA.gizleme.gizle(o.metin, b.kimlik).metin) + '<br><span class="ipucu">' + A.tarih(o.zaman) + '</span></li>'; }).join('') + '</ol></section>' +
      '<section class="kagit yan"><h2>Kim baktı?</h2><ul class="isler">' + bakan.map(function (o) { return '<li>' + kac(o.kim) + '<br><span class="ipucu">' + A.tarih(o.zaman) + '. ' + kac(o.metin) + '</span></li>'; }).join('') + '</ul></section></div>';
  });
  E['ekip-kayit'].acilinca = function (D, no) { if (no && D.basvuru(no) && (!(Y.ekip[rol()].kapali || []).includes('ekip-kayit') || D.erisimVar(rol(), no))) D.kayitAc(rol(), no); };
  Is.kayitBul = function (D) {
    const t = String(ui.form.kayitNo || '').toUpperCase().trim(), k = (D.s.kayitlar || []).find(function (x) { return x.no === t || x.no.endsWith('-' + t.replace(/\D/g, '').padStart(4, '0')) && /KRR/.test(t); }), no = k ? k.basvuru : 'B-' + t.replace(/\D/g, '').slice(-4).padStart(4, '0');
    if (!D.basvuru(no)) { ui.hata.kayit = 'Bu numarada bir kayıt yok. Aday numarasını (0417) ya da karar numarasını (KRR-2026-0001) yazın.'; return; }
    delete ui.hata.kayit; location.hash = '#/ekip-kayit/' + no;
  };

  /* ---------- AI kartı (sistem kartı) ---------- */
  const SIRA = [['ilan', 'ozgecmis'], ['sozluk', 'gizleme'], ['okuma', 'ozet'], ['grup'], ['karar', 'olcum'], ['kayit']];
  ekran('ekip-kart', function (D, no) {
    const K = IZA.kart, h = ui.form.halka || 'sozluk', il = K.ileri(h), ge = K.geri(h), H = K.halkalar, a = D.adillik(), ad = function (l) { return l.map(function (x) { return H[x].ad; }).join(', '); };
    const govde = function (b) { return b[1] || G.tablo(['Grup', 'Öne çıkma', 'Uygun olup öne çıkan'], [['Kadın', G.yuz(a.kadinErkek.b.oneOran), G.yuz(a.kadinErkek.b.yakalama, 0)], ['Erkek', G.yuz(a.kadinErkek.a.oneOran), G.yuz(a.kadinErkek.a.yakalama, 0)], ['45 yaş ve üstü', G.yuz(a.yas45.b.oneOran), G.yuz(a.yas45.b.yakalama, 0)], ['30–44 yaş', G.yuz(a.yas45.a.oneOran), G.yuz(a.yas45.a.yakalama, 0)]]) + '<p>Sentetik veriyle, ' + D.s.sozluk + ' ile ölçüldü.</p>'; };
    const sira = function () { return '<section class="kagit"' + A.bag('soyagaci') + '><h2>Verinin yolu</h2><p>Bir halkaya dokunun: bozulursa nereleri etkiler, bilgisi nereden gelir?</p><div class="soy">' + SIRA.map(function (s) { return '<div class="soy-sira">' + s.map(function (x) { return '<button type="button" id="soy-' + x + '" data-is="halkaSec:' + x + '" aria-pressed="' + (x === h) + '" class="' + (x === h ? 'secili' : il.includes(x) ? 'etkilenir' : ge.includes(x) ? 'kaynak' : '') + '"><b>' + H[x].ad + '</b><span>' + H[x].ne + '</span>' + (il.includes(x) ? '<i>etkilenir</i>' : ge.includes(x) ? '<i>kaynağı</i>' : '') + '</button>'; }).join('') + '</div>'; }).join('') + '</div><p role="status"><b>' + H[h].ad + ' bozulursa</b> ' + (il.length ? ad(il).toLocaleLowerCase('tr') + ' etkilenir.' : 'başka bir şey etkilenmez.') + (ge.length ? ' Bilgisi şuradan gelir: ' + ad(ge).toLocaleLowerCase('tr') + '.' : ' Bilgisi dışarıdan gelir.') + '</p><p><b>Bu yola hiç girmeyenler:</b> yaş, cinsiyet, askerlik, medeni durum, fotoğraf, okul adı, sitedeki davranış, eski işveren tıklamaları.</p></section>'; };
    const ozet = function () { return '<div class="ikili esit"' + A.bag('kart-sinir') + '><section class="kagit"><h2>Nerede yanılır?</h2><ul>' + K.sinirlar.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></section><section class="kagit"><h2>Kullanılamayacağı yerler</h2><ul>' + K.disi.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></section></div>' +
      '<section class="kagit"><h2>Kimin için ne kadar iyi çalışıyor?</h2>' + govde([null, null]) + A.katman('kart-neden', '<p>Sınırlarını yazmayan kart, sınırı olmayan bir sistem değil, sınırı bilinmeyen bir sistem anlatır. Genel doğruluğa bakan biri iki grup arasındaki farkı göremez.</p>', A.kunye([['Kart biçimi', 'H8 s.10'], ['Gruplar', 'Cinsiyet ve yaş beyanı veren adaylar'], ['Ayrıntısı', 'Risk ve Uyum\'un "Adillik" sayfası']]), 'Neden önce sınırlar yazıyor?') + '</section>'; };
    const sekiz = function () { return '<section class="kagit"' + A.bag('kart-sekiz') + '><h2>Sekiz bölümlü kart</h2><div class="sozlesme kart8">' + K.bolumler.map(function (b, i) { return '<div><h3>' + (i + 1) + '. ' + b[0] + '</h3>' + (b[1] ? '<p>' + b[1] + '</p>' : govde(b)) + '</div>'; }).join('') + '</div></section>' +
      '<section class="kagit"><h2>Üç belge birbirine bağlı</h2><ol class="basamak"><li><b><a href="#/gozetmen-hazirlik/kart">Veri seti kartı</a></b><p>Veri nereden geldi, kim eksik, etiketi kim verdi?</p></li><li><b>AI kartı</b><p>Ne için yapıldı, kimin için ne kadar iyi, nerede kullanılamaz?</p></li><li><b><a href="#/model-kapilar/sozlesme">Sistem sözleşmesi</a></b><p>Kim gözetiyor, ne izleniyor, kim durduruyor?</p></li></ol>' + A.katman('kart-belge', '<p>Belgelenmemişse yoktur: "gösterin" denildiğinde gösterilecek şey bu üçüdür. Biri eksik kalırsa ötekiler de havada durur.</p>', A.kunye([['Teknik dokümantasyon', 'AB Yapay Zeka Yasası md. 11 (H8 s.13)'], ['Onay', 'Grup onayı bekliyor']]), 'Belge olmazsa ne olur?') + '</section>'; };
    const soru5 = function () { return '<section class="kagit"' + A.bag('bes-soru') + '><h2>Beş soru, beş dakika</h2><p class="ipucu">Bu sorulara hemen yanıt veremeyen bir ekip, sistemini yönetemiyor demektir (H4 s.17).</p>' + A.kunye(K.sorular(D)) + '</section><section class="kagit"><h2>İş sözlüğü</h2><p>Aynı kelimeden herkes aynı şeyi anlasın diye.</p>' + G.tablo(['Terim', 'Ne demek?', 'Sahibi', 'Nerede?'], K.terimler) + '</section>'; };
    return '<h1>AI kartı: bu sistem ne yapar, nerede yanılır?</h1><section class="kart-kimlik"' + A.bag('kart-kimlik') + '>' + ikon('kart', 34) + '<div><b>İşKöprüsü ön sıralama</b><span>Başvuruları okuyup bir sıra önerir. Eğitilmiş bir model değil; sabit kurallar ve bir sözlük.</span></div>' + A.kunye([['Sürüm', IZA.okuma.KURAL + ', ' + D.s.sozluk], ['Sahibi', 'Selin Hanım, Model Sahibi'], ['Risk sınıfı', 'Yüksek: işe alım (Ek III)'], ['Envanter', 'on_siralama, yüksek kademe'], ['Durum', D.s.kurul ? 'Kurul: ' + D.s.kurul.ad : 'Deneme; canlıya alma kararı yok'], ['Son bakış', '24 Aralık 2026; sonraki 31 Mart 2027']]) + '</section>' +
      A.bolumler('ekip-kart', no, [['ozet', 'Özet ve sınırlar', ozet], ['kart', 'Kartın tamamı', sekiz], ['sorular', 'Beş soru ve sözlük', soru5], ['soyagaci', 'Verinin yolu', sira]]) + '<p><a href="#/dene">Kuralları kendi cümlelerinizle deneyin</a></p>';
  });
  Is.halkaSec = function (D, x) { ui.form.halka = x; };

  /* ---------- Kararlarımız ---------- */
  ekran('ekip-kararlar', function () {
    const kutu = function (k) {
      const e = Y.ekranlar.filter(function (x) { return x.id !== 'ekip-kararlar' && x.karar.includes(k.no); });
      return '<article class="karar-satiri"><h3>' + k.soru + '</h3><p><b>' + k.karar + '</b></p><p>Elediğimiz: ' + k.elenen.charAt(0).toLocaleLowerCase('tr') + k.elenen.slice(1) + '.</p>' + A.katman('kr-' + k.no, '<p>' + k.neden + '</p>', A.kunye([['Karar', k.no + ', grup onayı bekliyor'], ['Hesap veren', k.a], ['Kaynak', k.kaynak], ['Dosya bölümü', k.bolum.map(function (b) { return b + '. ' + Y.dosya[b]; }).join('; ')], ['Göründüğü ekranlar', e.map(function (x) { return x.id === 'isveren-aday' ? x.ad : '<a href="#/' + x.id + '">' + x.ad + '</a>'; }).join(', ')]]), 'Neden?') + '</article>'; };
    const l = Y.kararlar;
    return '<h1>Neyi neden böyle yaptık?</h1><p class="giris-metin">' + l.length + ' karar. Her birinde neyi seçmediğimiz de yazıyor, çünkü yapmadıklarımız da bir karar.</p><section class="kagit"' + A.bag('karar-listesi') + '><h2>Yönetişim Dosyası\'ndan gelenler</h2>' + l.filter(function (k) { return k.no[0] === 'K'; }).map(kutu).join('') + '</section><section class="kagit"><h2>Bu ürünü yaparken aldıklarımız</h2>' + l.filter(function (k) { return k.no[0] === 'U'; }).map(kutu).join('') + '</section>';
  });
})(globalThis.IZA);
