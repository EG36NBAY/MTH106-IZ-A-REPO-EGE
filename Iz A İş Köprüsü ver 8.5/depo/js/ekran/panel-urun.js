/* panel-urun.js: ürünü kullanan iki kişinin panelleri. İşveren ilanının gidişini, aday kendi verisinin nereye gittiğini görür.
   İşveren panelinde yalnız başvuru sayıları vardır: ölçüm, yüzde ya da adaya dair bir bilgi çıkmaz. */
(function (IZA) {
  'use strict';
  const A = IZA.arayuz, E = IZA.ekranlar, Is = IZA.eylemler, IS = IZA.istatistik, G = IZA.grafik, L = IZA.logo, ikon = IZA.ikon, kac = A.kac, ui = A.ui, sayi = A.sayi, BEN = 'B-0417';
  const gunAdi = function (g) { return A.tarih(g, false).replace(/ \d{4}$/, ''); };

  /* ---------- İşveren ---------- */
  E['isveren-panel'] = function (D) {
    const s = IS.isveren(D), dur = D.sirasiz(), acik = D.s.acik && !dur, gun = IS.gunler(), sorun = D.ilanSorunlari().length, itiraz = D.itirazlar().length;
    const bas = D.s.kapandi ? 'İlanınız kapandı' : dur ? 'Sıralama şu an kapalı, siz devam edebilirsiniz' : !D.s.acik ? sayi(s.toplam) + ' başvuru geldi, sıralama henüz kapalı' : s.bakilan ? sayi(s.toplam) + ' başvurudan ' + s.bakilan + ' tanesine baktınız' : sayi(s.toplam) + ' başvuru sizi bekliyor';
    const g = acik ? IS.gruplar(D) : null, geride = g ? g.slice(1) : [], gerideBakilan = geride.reduce(function (t, x) { return t + x.bakilan; }, 0);
    const son = D.olaylar().filter(function (o) { return /İşveren|^Aday$|^Sistem$/.test(o.kim) && o.tur !== 'goruntuleme'; }).slice(-5).reverse();
    return '<h1>' + bas + '</h1><p class="giris-metin">Sipariş ve Stok Sorumlusu. ' + (sorun ? 'İlanda ' + sorun + ' ifade düzelmeden sistem başvuruları okumaz.' : acik ? 'Sistem başvuruları okudu ve dört gruba ayırdı. Kararı siz veriyorsunuz.' : 'Başvurular geliş sırasıyla önünüzde.') + '</p>' +
      A.siradaki(D, 'isveren') +
      '<section' + A.bag('panel-sayilar') + '>' + G.serit([
        { sayi: sayi(s.toplam), ad: 'Başvuru', alt: D.birlestirilen().length + ' kişi iki kez başvurmuş, birleştirildi' },
        { sayi: s.bakilan, ad: 'Baktığınız', alt: s.bakilan ? 'Sayfasını açtıklarınız' : 'Listede görmek sayılmaz', ses: 'insan' },
        { sayi: s.karar, ad: 'Karar verdiğiniz', alt: s.karar ? [[s.ilerlet, 'çağrıldı'], [s.beklet, 'beklemede'], [s.olumsuz, 'olumsuz']].filter(function (x) { return x[0]; }).map(function (x) { return x.join(' '); }).join(', ') : 'Henüz karar yok', ses: 'insan' },
        { sayi: itiraz, ad: 'İtiraz', alt: itiraz ? D.itirazlar().filter(function (i) { return i.durum === 'bekliyor'; }).length + ' tanesi inceleniyor' : 'İtiraz eden aday yok' }]) + '</section>' +
      '<div class="pano"><section class="kagit p7"><h2>Başvurular hangi gün geldi?</h2>' + G.sutun(gun.map(function (x) { return { kisa: +x.gun.slice(8), n: x.n, ipucu: gunAdi(x.gun) + ': ' + x.n + ' başvuru' }; }), 'Günlere göre başvuru sayısı, 8–23 Aralık') + G.tabloAc(['Gün', 'Başvuru'], gun.map(function (x) { return [gunAdi(x.gun), x.n]; })) + '</section>' +
      '<section class="kagit p5"' + A.bag('panel-gruplar') + '><h2>Hangi gruba ne kadar baktınız?</h2>' + (g ? '<ul class="grup-ilerleme">' + g.map(function (x) {
        return '<li><button type="button" data-is="grubaGit:' + x.id + '"><i class="oz ' + x.id + '"></i><span class="gi-ad">' + x.ad + '</span><span class="gi-sayi">' + x.bakilan + ' / ' + sayi(x.n) + '</span><span class="gi-yol"><i style="width:' + (x.bakilan ? Math.max(1.5, 100 * x.bakilan / x.n) : 0) + '%"></i></span></button></li>'; }).join('') + '</ul><p class="ipucu">' + (gerideBakilan ? 'Öne çıkmayanlardan ' + gerideBakilan + ' kişiye baktınız.' : 'Öne çıkmayan ' + sayi(geride.reduce(function (t, x) { return t + x.n; }, 0)) + ' kişiden hiçbirine bakmadınız. İlanı kapatmadan önce üçüne bakmanızı isteyeceğiz.') + '</p>'
        : '<p class="bos">' + (dur ? 'Sıralama kapalıyken gruplar görünmez.' : 'Sistem henüz hiçbir başvuruyu okumadı. Sıralama açılınca gruplar burada görünür.') + '</p>') + '</section>' +
      (g ? '<section class="kagit p7"><h2>İlandaki ölçütler özgeçmişlerde yazıyor mu?</h2>' + G.yigin(IS.olcutler(D)) + '</section>' : '') +
      '<section class="kagit ' + (g ? 'p5' : 'p12') + '"><h2>İlanda son olanlar</h2>' + (son.length ? '<ul class="akis-liste">' + son.map(function (o) { return '<li><time>' + o.zaman.slice(11) + '</time><span><b>' + kac(o.kim.replace(/^.*\((.*)\)$/, '$1')) + '.</b> ' + kac(o.metin) + '</span></li>'; }).join('') + '</ul>' : '<p class="bos">Henüz bir işlem yok.</p>') + '</section></div>' +
      A.katman('ip-neden', '<p>Yalnız üst gruba bakmak, geridekileri fiilen elemek olur. Bu yüzden her grubun yanında kaçına baktığınız yazar.</p>', A.kunye([['Kaynak', 'Başvuru kaydı ve bu tarayıcıdaki işlemler; ekran açılınca sayılır'], ['Başvurular', IZA.veri.bilgi.surum + ', 8–23 Aralık 2026, tamamı sentetik'], ['Baktığınız', 'Yalnız başvuru sayfasını açtıklarınız sayılır'], ['Okuyan sürüm', D.s.acik ? IZA.okuma.KURAL + ', ' + D.s.sozluk : 'henüz okunmadı'], ['Hesap veren', 'Öneriden Model Sahibi, karardan siz']]), 'Bu sayılar neden önemli?');
  };

  /* ---------- Aday: verilerim ---------- */
  function kopya(D) {
    const b = D.basvuru(BEN), o = D.okuma(BEN), k = D.karar(BEN);
    return JSON.stringify({ basvuru_no: BEN, ilan: 'Sipariş ve Stok Sorumlusu, Karaçam Mobilya', basvuru_tarihi: b.tarih, dosya_turu: b.tur, kimlik: { ad: b.kimlik.ad, telefon: b.kimlik.telefon, eposta: b.kimlik.eposta }, ozgecmis: b.metin, sonradan_eklediginiz: b.ekler.map(function (e) { return { olcut: IZA.sozluk.olcut(e.olcut).ad, metin: e.metin, zaman: e.zaman }; }),
      sistemin_okumasi: { grup: IZA.okuma.grup(o.grup).ad, olcutler: o.olcutler.map(function (x) { return { olcut: x.ad, durum: A.DURUM[x.durum], neden: x.neden }; }), surum: [o.kural, o.sozluk, o.veri] },
      karar: k ? { no: k.kayit.no, sonuc: k.kayit.insanKarari, gerekce: k.kayit.gerekce, zaman: k.kayit.zaman } : null, itirazlar: D.itirazlar().filter(function (i) { return i.basvuru === BEN; }).map(function (i) { return { no: i.no, konu: IZA.durum.KONU[i.konu], durum: i.durum, yanit: i.yanit }; }),
      kim_bakti: bakanlar(D) }, null, 2);
  }
  function bakanlar(D) { return D.olaylar(BEN).filter(function (o) { return o.tur === 'goruntuleme'; }).map(function (o) { return { kim: o.kim.replace(/^.*\((.*)\)$/, '$1'), zaman: o.zaman }; }); }
  E['aday-veri'] = function (D) {
    const b = D.basvuru(BEN), o = D.okuma(BEN), goz = ui.form.goz || 'isveren', k = D.karar(BEN), cagrildi = k && k.sonuc === 'ilerlet', l = bakanlar(D), ozet = D.izinVar('ozet'), isv = goz === 'isveren' && !cagrildi;
    const v = function (acik, metin) { return '<span class="' + (acik ? 'acik-hak' : 'kapali-hak') + '">' + ikon(acik ? 'acik' : 'kapali', 18) + metin + '</span>'; };
    const SATIR = [
      ['Adınız, telefonunuz, e-postanız', cagrildi ? v(1, 'Görüyor, sizi çağırdı') : v(0, 'Çağırırsa açılır'), v(0, 'Bakmaz'), v(0, 'Gitmez')],
      ['İş geçmişiniz, kurslarınız, becerileriniz', v(1, 'Görüyor'), v(1, 'Ölçüt arar'), ozet ? v(1, 'Kimliksiz gider') : v(0, 'İzin kapalı')],
      ['Okulunuz ve mezuniyet yılınız', cagrildi ? v(1, 'Görüyor') : v(0, 'Kapalı'), v(0, 'Bakmaz'), v(0, 'Gitmez')],
      ['Ailenizle ilgili yazdığınız not', cagrildi ? v(1, 'Görüyor') : v(0, 'Kapalı'), v(0, 'Bakmaz'), v(0, 'Gitmez')],
      ['Siteye ne sıklıkta girdiğiniz', v(0, 'Kapalı'), v(0, 'Bakmaz'), v(0, 'Gitmez')]];
    return '<h1>' + (cagrildi ? 'Karaçam Mobilya artık kim olduğunuzu biliyor' : 'İşveren özgeçmişinizi böyle görüyor') + '</h1><p class="giris-metin">' + (cagrildi ? 'Sizi görüşmeye çağırdığı için adınız ve iletişim bilgileriniz açıldı.' : 'Sizi görüşmeye çağırana kadar adınız, okulunuz ve kişisel bilgileriniz kapalı kalır.') + '</p>' +
      '<div class="ikili"><section class="kagit sayfa"' + A.bag('aday-gozler') + '><div class="secmeli" role="group" aria-label="Kimin gözüyle?">' + [['isveren', 'İşverenin gözüyle'], ['ben', 'Kendi gözünüzle']].map(function (x) { return '<button type="button" id="goz-' + x[0] + '" data-is="gozDegis:' + x[0] + '" aria-pressed="' + (goz === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<div class="baslik-satir">' + (isv ? L.kimliksiz(56) : L.yuz('aday', 56)) + '<div><h2>' + (isv ? A.adayAdi(BEN) : kac(b.kimlik.ad)) + '</h2><p>' + (isv ? 'Adı ve fotoğrafı yok' : kac(b.kimlik.telefon) + ', ' + kac(b.kimlik.eposta)) + '</p></div></div>' + A.ozgecmis(b, o, !isv) + (isv ? '<p class="ipucu">Koyu kutuların altında ne olduğunu işveren göremez.</p>' : '') + '</section>' +
      '<div class="yan"><section class="kagit"' + A.bag('aday-bakanlar') + '><h2>Başvurunuza kim baktı?</h2>' + (l.length ? '<ul class="akis-liste">' + l.map(function (x) { return '<li><time>' + x.zaman.slice(11) + '</time><span><b>' + kac(x.kim) + '</b>, ' + A.tarih(x.zaman, false) + '</span></li>'; }).join('') + '</ul>' : '<p>Henüz kimse bakmadı. Sistem okudu, ama sistem bir insan değil.</p>') + '</section>' +
      '<section class="kagit"><h2>Verinizle ne yapabilirsiniz?</h2><div class="dugmeler dikey"><button class="dugme ikinci" data-is="kopyaGoster" aria-expanded="' + !!ui.form.kopya + '">' + ikon('kopya', 18) + (ui.form.kopya ? 'Kopyayı kapat' : 'Kopyasını alın') + '</button><a class="dugme ikinci" href="#/aday-okuma">' + ikon('kalem', 18) + 'Eksiği düzeltin</a><a class="dugme ikinci" href="#/aday-itiraz">' + ikon('itiraz', 18) + 'İtiraz edin</a></div></section></div></div>' +
      (ui.form.kopya ? '<section class="kagit"><h2>Verinizin kopyası</h2><p>Hakkınızda tuttuğumuz her şey. Başka hiçbir yerde başka bir bilgi yok.</p><textarea id="veri-kopya" class="kod" rows="14" readonly aria-label="Verinizin kopyası">' + kac(kopya(D)) + '</textarea><div class="dugmeler" style="margin-top:12px">' + A.kopyala('veri-kopya', 'Metni kopyala') + '</div></section>' : '') +
      '<section class="kagit"><h2>Bilgi bilgi bakın</h2>' + IZA.gosterge.tablo(['Bilginiz', 'İşveren', 'Sıralama', 'Özet yazan dil modeli'], SATIR) + '</section>' +
      A.katman('veri-neden', '<p>Ad cinsiyeti, mezuniyet yılı yaşı, okul adı bazen ikisini birden ele verir. İşe uygunluk için gerekmedikleri için hiçbirine bakmayız ve işverene kapatırız.</p>', A.kunye([['Veri sorumlusu', 'İşKöprüsü (kurgusal)'], ['Amaç', 'Yalnız bu ilandaki başvurular'], ['Kapatılmış metin', 'Hâlâ kişisel veridir: başvuru numaranız bizde size geri bağlanabilir (takma ad)'], ['Saklama', 'Özgeçmiş ilan kapandıktan 6 ay sonra silinir (varsayım V13), karar kaydı 2 yıl durur (varsayım V4)'], ['Haklarınız', 'Bilginizi öğrenmek, düzeltmek, silinmesini istemek, otomatik değerlendirmeye itiraz etmek (KVKK md. 11)'], ['İzni veren', 'Aday Verisi Sahibi; hangi amaçla kullanılacağına o karar verir']]), 'Neden bazıları kapalı?');
  };
  Is.gozDegis = function (D, g) { ui.form.goz = g; };
  Is.kopyaGoster = function () { ui.form.kopya = !ui.form.kopya; };
})(globalThis.IZA);
