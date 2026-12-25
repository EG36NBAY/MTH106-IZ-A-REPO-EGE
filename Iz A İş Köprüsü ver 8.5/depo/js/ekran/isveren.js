/* isveren.js: işverenin dört ekranı (ilan, başvurular, başvuru sayfası, ilanı kapat) ve oradaki düğmelerin işi. */
(function (IZA) {
  'use strict';
  const A = IZA.arayuz, E = IZA.ekranlar, Is = IZA.eylemler, L = IZA.logo, ikon = IZA.ikon, kac = A.kac, ui = A.ui;
  const SAYFA = 50;

  /* ---------- İlan ---------- */
  E['isveren-ilan'] = function (D) {
    const metin = D.s.ilan, sorun = D.ilanSorunlari(); let h = '', son = 0;
    sorun.forEach(function (x) { h += kac(metin.slice(son, x.bas)) + '<mark class="sorun">' + kac(metin.slice(x.bas, x.bit)) + '</mark>'; son = x.bit; });
    h += kac(metin.slice(son));
    const duzenle = ui.form.ilanDuzenle;
    return '<h1>Sipariş ve Stok Sorumlusu ilanı</h1>' +
      '<p class="giris-metin">İlan 8 Aralık\'tan beri yayında, ' + A.sayi(D.aktifler().length) + ' kişi başvurdu. ' +
      (D.s.acik ? 'Sıralama açık; <a href="#/isveren-liste">başvurulara gidin</a>.' : sorun.length ? 'Sıralamayı açmadan önce ' + (sorun.length === 1 ? 'bir ifadenin' : sorun.length + ' ifadenin') + ' düzelmesi gerekiyor.' : 'Sorunlu bir ifade kalmadı, sıralamayı açabilirsiniz.') + '</p>' +
      '<div class="ikili"><section class="kagit sayfa" aria-label="İlan metni"><div class="antet">' + L.karacam(44) + '<div><b>Karaçam Mobilya</b><span>Sipariş ve Stok Sorumlusu</span></div></div>' +
      (duzenle !== undefined ? '<label class="alan" for="ilan-metni">İlan metni</label><textarea id="ilan-metni" rows="17" data-form="ilanDuzenle">' + kac(duzenle) + '</textarea><div class="dugmeler" style="margin-top:12px"><button class="dugme" data-is="ilanKaydet">Metni kaydet</button><button class="dugme ikinci" data-is="ilanVazgec">Vazgeç</button></div>'
        : '<div class="belge">' + h + '</div><p style="margin-top:16px"><button class="metin-dugme" data-is="ilanDuzenle">' + ikon('kalem', 18) + 'Metni kendim düzenleyeyim</button></p>') + '</section>' +
      '<aside class="yan">' + (sorun.length ? '<section class="kagit"' + A.bag('ilan-kontrol') + '>' + A.sistem('Bu ifadeler bazı insanlara "başvurma" der.') +
        sorun.map(function (x, i) {
          return '<div class="kenar-not"><h2>"' + kac(x.ifade) + '"</h2><p>' + x.neden + '</p><div class="dugmeler">' +
            (x.oneri ? '<button class="dugme kucuk" data-is="ilanOneri:' + i + '">' + ikon('kalem', 18) + '"' + kac(x.oneri) + '" yaz</button>' : '<button class="dugme kucuk" data-is="ilanSil:' + i + '">' + ikon('cop', 18) + 'Bu maddeyi sil</button>') + '</div></div>';
        }).join('') + '</section>'
        : '<section class="kagit"' + A.bag('siralama-ac') + '>' + A.sistem('Bildiğim sorunlu ifadelerden hiçbiri kalmadı.') + '<p>Bu, ilanın kusursuz olduğu anlamına gelmez. Sistem yalnız listesindeki ifadeleri tanır.</p>' + (D.s.acik ? '<a class="dugme" href="#/isveren-liste">Başvurulara git</a>' : '<button class="dugme" data-is="siralamaAc">' + ikon('oynat', 18) + 'Sıralamayı aç</button>') + '</section>') +
      A.katman('ilan-neden', '<p>Sıralama, ilandaki ölçütlere bakar. Ölçüt yanlışsa en dikkatli sistem de yanlış kişiyi öne çıkarır. Bu yüzden sorunu sonunda değil, burada düzeltiyoruz.</p><p>İlan iki haftadır bu ifadelerle yayındaydı. Bu yüzden hiç başvurmayanlar olabilir; onları bu ekranda göremiyoruz.</p>',
        '<h3>Neye bakılıyor?</h3><ul>' + IZA.ifade.ILAN.map(function (k) { return '<li><b>' + k.konu[0].toLocaleUpperCase('tr') + k.konu.slice(1) + ':</b> ' + k.ifadeler.length + ' ifade. Dayanak: ' + k.kaynak + '</li>'; }).join('') + '</ul><h3>Kim hesap veriyor?</h3><p>Listeden İlan Verisi Sahibi hesap verir. Sıralama, ifade düzelmeden açılmaz (karar K6).</p>', 'Neden sıralama açılmıyor?') + '</aside></div>';
  };
  Is.ilanDuzenle = function (D) { ui.form.ilanDuzenle = D.s.ilan; };
  Is.ilanVazgec = function () { delete ui.form.ilanDuzenle; };
  Is.ilanKaydet = function (D) { D.ilanDuzelt(ui.form.ilanDuzenle); delete ui.form.ilanDuzenle; return 'İlan metni kaydedildi.'; };
  Is.ilanOneri = function (D, i) { const x = D.ilanSorunlari()[i]; D.ilanDuzelt(D.s.ilan.slice(0, x.bas) + x.oneri + D.s.ilan.slice(x.bit)); return '"' + x.ifade + '" değiştirildi.'; };
  Is.ilanSil = function (D, i) {
    const x = D.ilanSorunlari()[i], m = D.s.ilan, bas = m.lastIndexOf('\n', x.bas), bit = m.indexOf('\n', x.bit);
    D.ilanDuzelt(m.slice(0, bas < 0 ? 0 : bas) + (bit < 0 ? '' : m.slice(bit))); return 'Madde silindi.';
  };
  Is.siralamaAc = function (D) { const r = D.siralamayiAc(); if (!r.tamam) return r.neden; location.hash = '#/isveren-liste'; return 'Sıralama açıldı.'; };

  /* ---------- Başvurular ---------- */
  const ACIKLAMA = {
    once: 'Üç gerekli ölçüt de özgeçmişlerinde yazıyor.',
    emin: 'Ölçütlerden en az biri belirsiz: süre yazmamış ya da yalnız "ofis programları" demiş olabilir. Bir insanın bakması gerekiyor.',
    kanit: 'En az bir gerekli ölçütü özgeçmişte bulamadık. Bu, kişinin yapamadığı anlamına gelmez; başka bir sözle yazmış olabilir.',
    okunamadi: 'Dosyaları taranmış görüntü, sistem okuyamadı. Haklarında hiçbir şey söylemiyoruz.'
  };
  const KARAR_SIMGE = { ilerlet: 'cagir', beklet: 'beklet', olumsuz: 'olumsuz' };
  function hal(D, no) { const k = D.karar(no); const ek = D.itiraz(no) ? '<br>İtirazı var' : (D.s.ekler[no] || []).length ? '<br>Bilgi ekledi' : !D.sirasiz() && (D.s.degisenler || []).includes(no) ? '<br>Grubu değişti' : ''; return '<span>' + (k ? '<b>' + IZA.durum.SONUC[k.sonuc] + '</b>' : D.s.goruldu[no] ? 'Baktınız' : 'Bakılmadı') + ek + '</span>' + ikon(k ? KARAR_SIMGE[k.sonuc] : D.s.goruldu[no] ? 'acik' : 'kapali', 18); }
  function satir(D, no) {
    if (D.sirasiz()) return '<li><a href="#/isveren-aday/' + no + '">' + L.dosya(D.basvuru(no).tur, 26) + '<span class="no">' + A.adayAdi(no) + '</span><span class="ozet-satir">' + A.tarih(D.basvuru(no).tarih) + '</span><span class="isaretler"></span><span class="hal">' + hal(D, no) + '</span></a></li>';
    const b = D.basvuru(no), o = D.okuma(no), isler = b.okunur ? b.metin.filter(function (s) { return /·/.test(s); }) : [];
    const son = isler.length ? isler[isler.length - 1].split('·')[1].split(',')[0].trim() : 'Dosya okunamadı';
    return '<li><a href="#/isveren-aday/' + no + '">' + L.dosya(b.tur, 26) + '<span class="no">' + A.adayAdi(no) + '</span><span class="ozet-satir">' + (isler.length ? 'Son görevi: ' : '') + kac(son.toLocaleLowerCase('tr').replace(/^dosya/, 'Dosya')) + '</span><span class="isaretler">' +
      (o.grup === 'okunamadi' ? 'Elle bakılmalı' : o.grup === 'once' ? 'Üç ölçüt de yazıyor' : o.olcutler.filter(function (x) { return x.gerekli && x.durum !== 'var'; }).map(function (x) { return A.isaret(x.durum, IZA.sozluk.olcut(x.id).kisa); }).join('')) + '</span><span class="hal">' + hal(D, no) + '</span></a></li>';
  }
  function durmusListe(D) {
    const l = D.tarihSirasi(), kt = ui.form.kacTane || SAYFA;
    return '<h1>' + A.sayi(l.length) + ' başvuru, geliş sırasıyla</h1><div class="not"' + A.bag('durdu-isveren') + '><p><b>Sıralama şu an kapalı.</b> ' + (D.sirasiz().tur === 'izin' ? 'Aday Verisi Sahibi, verinin sıralamada kullanılma iznini kaldırdı: ' : 'İşKöprüsü bir sorunu inceliyor: ') + kac(D.sirasiz().neden) + '. Başvurulara bakmaya ve karar vermeye devam edebilirsiniz.</p></div><section class="kagit"><ul class="liste">' +
      l.slice(0, kt).map(function (n) { const b = D.basvuru(n); return '<li><a href="#/isveren-aday/' + n + '">' + L.dosya(b.tur, 26) + '<span class="no">' + A.adayAdi(n) + '</span><span class="ozet-satir">' + A.tarih(b.tarih) + '</span><span class="isaretler"></span><span class="hal">' + hal(D, n) + '</span></a></li>'; }).join('') + '</ul><button class="dugme ikinci" data-is="dahaGoster" id="daha">' + SAYFA + ' başvuru daha göster</button></section>';
  }
  E['isveren-liste'] = function (D) {
    if (!D.s.acik) return '<h1>Başvurular</h1><div class="not"><p><b>Sıralama henüz açılmadı.</b> İlanda düzeltilmesi gereken ifadeler var.</p></div><a class="dugme" href="#/isveren-ilan">İlana git</a>';
    if (D.sirasiz()) return durmusListe(D);
    const g = D.gruplar(), sec = ui.form.grup || 'once', G = IZA.okuma.GRUPLAR, l = g[sec], kac1 = ui.form.kacTane || SAYFA;
    const bakilan = Object.keys(D.s.goruldu).length;
    return '<h1>' + A.sayi(D.aktifler().length) + ' başvuru, dört grup</h1>' +
      '<p class="giris-metin">' + '<span class="ses sistem"' + A.bag('liste-bildirim') + '><span class="kim">Sistem</span>Kime önce bakmanızı önerdiğimi gösteriyorum. Kimseyi elemedim, kararı siz vereceksiniz.</span></p>' +
      (D.s.degisenler && D.s.degisenler.length ? '<div class="not"' + A.bag('grubu-degisen') + '><p><b>Sistemdeki bir hata düzeltildi, ' + D.s.degisenler.length + ' başvurunun grubu değişti.</b> ' + (function () { const k = D.s.degisenler.concat(D.itirazlar().filter(function (i) { return i.durum === 'hakli'; }).map(function (i) { return i.basvuru; })).filter(function (n) { return D.karar(n) && D.karar(n).sonuc !== 'ilerlet'; }); return k.length ? 'Bunlardan ' + k.length + ' tanesinde karar vermiştiniz: ' + k.slice(0, 5).map(function (n) { return '<a href="#/isveren-aday/' + n + '">' + A.adayAdi(n) + '</a>'; }).join(', ') + '. Yeniden bakmanızı öneririz.' : 'Listede "grubu değişti" diye işaretli.'; })() + '</p></div>' : '') +
      '<div class="gruplar" role="group" aria-label="Gruplar"' + A.bag('gruplar') + '>' + G.map(function (x) {
        return '<button type="button" id="sekme-' + x.id + '" aria-pressed="' + (x.id === sec) + '" data-is="grupSec:' + x.id + '"><span class="sayi"><i class="oz ' + x.id + '"></i>' + A.sayi(g[x.id].length) + '</span>' + x.ad + '</button>'; }).join('') + '</div>' +
      '<section class="kagit panel" id="grup-panel" aria-label="' + IZA.okuma.grup(sec).ad + '"><p' + A.bag('grup-aciklama') + '>' + ACIKLAMA[sec] + ' <span class="ipucu">Bu gruptakilerin sırası rastgele; üstte olmak daha iyi demek değil.</span></p>' +
      '<div class="arac"><form data-form-is="adayBul"><div><label class="alan" for="aday-no">Aday numarası</label><input type="search" inputmode="numeric" id="aday-no" data-form="adayNo" value="' + kac(ui.form.adayNo || '') + '"></div><button class="dugme ikinci">' + ikon('ara', 18) + 'Bul</button></form>' + '</div>' +
      (ui.hata.adayBul ? '<div class="hata" role="alert"><p>' + ui.hata.adayBul + '</p></div>' : '') +
      (l.length ? '<ul class="liste">' + l.slice(0, kac1).map(function (n) { return satir(D, n); }).join('') + '</ul>' : '<p class="bos">Bu grupta başvuru yok.</p>') +
      '<div class="dugmeler">' + (l.length > kac1 ? '<button class="dugme ikinci" data-is="dahaGoster" id="daha">' + Math.min(SAYFA, l.length - kac1) + ' başvuru daha göster</button><span class="ipucu" style="align-self:center">' + A.sayi(kac1) + ' / ' + A.sayi(l.length) + '</span>' : '<span class="ipucu">Bu grubun tamamını görüyorsunuz.</span>') + '</div></section>' +
      A.katman('liste-neden', '<p>Sistem yalnız ilandaki üç gerekli ölçütü arar ve her birinin özgeçmişte yazıp yazmadığına bakar. Puan vermez, çünkü 50. ile 51. kişi arasındaki fark çoğu zaman gerçek değildir.</p><p>"Olursa iyi" denen iki ölçüt grubu değiştirmez; başvuru sayfasında bilgi olarak görünür.</p>',
        '<h3>Kural</h3><ul>' + G.map(function (x) { return '<li><b>' + x.ad + ':</b> ' + x.kural + '</li>'; }).join('') + '</ul>' + A.kunye([['Kural sürümü', IZA.okuma.KURAL + ', ' + D.s.sozluk], ['Veri', IZA.veri.bilgi.surum + ', başvurular 8–23 Aralık 2026'], ['Birleştirilen', D.birlestirilen().length + ' kişi iki kez başvurmuş; son başvuruları geçerli'], ['Bakılmayan bilgiler', 'Yaş, cinsiyet, askerlik, medeni durum, fotoğraf, mezuniyet yılı, okul adı, sitedeki davranış, eski işveren tıklamaları'], ['Sıra', 'Her gün yeniden karıştırılır (karar U2)'], ['Hesap veren', 'Model Sahibi']]), 'Gruplar neye göre ayrıldı?') +
      '<p' + A.bag('kapat-yolu') + '>' + (bakilan ? bakilan + ' başvuruya baktınız. ' : '') + '<a href="#/isveren-kapat">İlanı kapatmaya hazır mısınız?</a></p>';
  };
  Is.grubaGit = function (D, g) { ui.form.grup = g; ui.form.kacTane = SAYFA; location.hash = '#/isveren-liste'; };
  Is.grupSec = function (D, g) { ui.form.grup = g; ui.form.kacTane = SAYFA; delete ui.hata.adayBul; };
  Is.dahaGoster = function () { ui.form.kacTane = (ui.form.kacTane || SAYFA) + SAYFA; };
  Is.adayBul = function (D) {
    const no = 'B-' + String(ui.form.adayNo || '').replace(/\D/g, '').padStart(4, '0');
    if (!D.basvuru(no)) { ui.hata.adayBul = 'Bu numarada bir aday yok. Dört haneli numarayı yazın, örneğin 0417.'; return; }
    delete ui.hata.adayBul; location.hash = '#/isveren-aday/' + no;
  };

  /* ---------- Başvuru sayfası ---------- */
  function kararPaneli(D, b, o) {
    const k = D.karar(b.no), f = ui.form['karar-' + b.no] = ui.form['karar-' + b.no] || {};
    if (k) {
      const fark = (o.grup === 'once' && k.sonuc === 'olumsuz') || (o.grup === 'kanit' && k.sonuc === 'ilerlet');
      return '<section class="kagit"' + A.bag('karar') + '><h2>Kararınız</h2><div class="imza"><p class="buyuk">' + IZA.durum.SONUC[k.sonuc] + '</p><p>' + A.tarih(k.kayit.zaman) + ', ' + kac(k.kayit.kim) + '</p>' + (k.kayit.gerekce ? '<p>"' + kac(k.kayit.gerekce) + '"</p>' : '') + '</div>' +
        (fark ? '<p>Sistemin önerisinden farklı bir karar verdiniz. Bu sizin hakkınız; kayda öyle geçti.</p>' : '') +
        (k.sonuc === 'ilerlet' ? '<div class="iletisim"' + A.bag('kimlik-ac') + '><p>' + ikon('kisi', 18) + '<b>' + kac(b.kimlik.ad) + '</b></p><p>' + ikon('telefon', 18) + kac(b.kimlik.telefon) + '</p><p>' + ikon('posta', 18) + kac(b.kimlik.eposta) + '</p></div>' : k.sonuc === 'olumsuz' ? '<p class="ipucu">Aday bu gerekçeyi olduğu gibi okuyacak ve itiraz edebilecek.</p>' : '') +
        '<button class="metin-dugme" data-is="kararGeriAl:' + b.no + '">' + ikon('geriAl', 18) + 'Kararı geri al</button></section>';
    }
    const sec = function (d, ad, ac) { return '<label class="secenek"><input type="radio" name="karar" value="' + d + '" data-karar="' + b.no + '"' + (f.sonuc === d ? ' checked' : '') + '><span><b>' + ad + '</b><br>' + ac + '</span>' + ikon(KARAR_SIMGE[d], 20) + '</label>'; };
    return '<section class="kagit"' + A.bag('karar') + '><form data-form-is="kararVer:' + b.no + '"><fieldset><legend><h2>Kararınız</h2></legend>' +
      sec('ilerlet', 'Görüşmeye çağır', 'Adı ve iletişim bilgileri açılır.') + sec('beklet', 'Beklet', 'Aday "bir insan baktı, karar bekliyor" görür.') + sec('olumsuz', 'Olumsuz', 'Gerekçe yazmanız gerekir.') + '</fieldset>' +
      (f.sonuc === 'olumsuz' ? '<div class="alan-grup"' + A.bag('gerekce') + '><label class="alan" for="olcut">Hangi ölçüte dayanıyor?</label><select id="olcut" data-form="karar-' + b.no + '.olcut"><option value="">Seçin</option>' + IZA.sozluk.olcutler.filter(function (x) { return x.gerekli; }).map(function (x) { return '<option value="' + x.id + '"' + (f.olcut === x.id ? ' selected' : '') + '>' + x.ad + '</option>'; }).join('') + '</select></div>' +
        '<div class="alan-grup"><label class="alan" for="gerekce">Gerekçe</label><textarea id="gerekce" rows="3" data-form="karar-' + b.no + '.gerekce" aria-describedby="gerekce-ip">' + kac(f.gerekce || '') + '</textarea><p class="ipucu" id="gerekce-ip">Aday bunu okuyacak. Yalnız işle ilgili olanı yazın.</p></div>' : '') +
      A.hata(ui.hata['karar-' + b.no]) + '<button class="dugme">' + ikon('imza', 20) + 'Kararı kaydet</button></form></section>';
  }
  function itirazNotu(D, no) {
    const i = D.itiraz(no); if (!i) return '';
    return (i.konu === 'insan' && i.durum !== 'haksiz' ? '<div class="not"' + A.bag('isveren-itiraz') + '><p><b>Bu aday, başvurusuna bir insanın bakmanızı istedi.</b> Kararınızı sistemin önerisine bakmadan da verebilirsiniz.</p></div>' : '<div class="not"' + A.bag('isveren-itiraz') + '><p><b>' + (i.durum === 'bekliyor' ? 'Bu aday itiraz etti.' : 'Bu adayın itirazı yanıtlandı.') + '</b> ' + IZA.durum.KONU[i.konu] + (i.olcut ? ' (' + IZA.sozluk.olcut(i.olcut).kisa + ')' : '') + '. ' +
      (i.durum === 'bekliyor' ? 'İşKöprüsü\'nde Model Sahibi inceliyor. Kararınızı vermeden önce sonucu bekleyebilirsiniz.' : i.durum === 'hakli' ? (i.olcut ? 'Hata sistemdeydi, okuma düzeldi. ' : 'Aday haklı bulundu. ') + 'Kararınızı yeniden düşünmek isteyebilirsiniz.' : 'Okuma değişmedi.') + '</p></div>');
  }
  function baslik(D, no, b, ad) {   // aday, görüşmeye çağrılana kadar yüzsüz ve adsızdır (U3)
    return '<p><a class="geri" href="#/isveren-liste">' + ikon('geri', 18) + 'Başvurulara dön</a></p><div class="baslik-satir">' + L.kimliksiz(60) + '<div><h1>' + (ad ? kac(b.kimlik.ad) : A.adayAdi(no)) + '</h1><p>' + (ad ? 'Kimliği açık, çünkü görüşmeye çağırdınız' : 'Adı, yaşı, okulu ve fotoğrafı size kapalı') + '</p></div>' + L.dosya(b.tur, 34) + '</div>';
  }
  E['isveren-aday'] = function (D, no) {
    no = no || (D.s.acik ? D.gruplar()[ui.form.grup || 'once'][0] : null);
    const b = no && D.basvuru(no);
    if (!D.s.acik) return E['isveren-liste'](D);
    if (!b) return '<h1>Bu numarada bir başvuru yok</h1><p>Numara yanlış yazılmış olabilir.</p><a class="dugme" href="#/isveren-liste">Başvurulara dön</a>';
    if (D.birlestirilen().includes(no)) return '<h1>' + A.adayAdi(no) + ' yeniden başvurmuş</h1><p>Bu kişinin daha yeni bir başvurusu var; eskisi onunla birleştirildi.</p><a class="dugme" href="#/isveren-liste">Başvurulara dön</a>';
    if (D.sirasiz()) {
      const k = D.karar(no), ac = k && k.sonuc === 'ilerlet', bos = { olcutler: [], grup: 'okunamadi' };
      return baslik(D, no, b, ac) + '<div class="not"><p>Sıralama kapalı olduğu için sistemin okuması gösterilmiyor. Özgeçmişi kendiniz değerlendirin.</p></div><div class="ikili"><section class="kagit sayfa"><h2>Özgeçmişi</h2>' + (b.okunur ? A.ozgecmis(b, bos, ac) : '<p>Dosya taranmış bir görüntü.</p>') + '</section><div class="yan">' + kararPaneli(D, b, D.okuma(no)) + '</div></div>';
    }
    const o = D.okuma(no), z = D.izinVar('ozet') ? IZA.ozet.yaz(b, o) : { cumleler: [], not: '<b>Özet kapalı.</b> Aday Verisi Sahibi, metnin dil modeline gitme iznini kaldırdı. Okuma ve grup bundan etkilenmez.' }, giz = b.okunur ? IZA.gizleme.basvuru(b) : { turler: [] }, k = D.karar(no), acikKimlik = k && k.sonuc === 'ilerlet';
    const gr = o.olcutler.filter(function (x) { return x.gerekli; }), ad = function (d) { return gr.filter(function (x) { return x.durum === d; }).map(function (x) { return IZA.sozluk.olcut(x.id).kisa; }); };
    const v = ad('var'), km = ad('kismen'), y = ad('yok');
    const cumle = o.grup === 'okunamadi' ? 'Dosyayı okuyamadım. Bu aday hakkında bir şey söyleyemem, siz bakmalısınız.'
      : [v.length ? '<b>' + v.join(', ') + '</b> özgeçmişinde yazıyor.' : '', km.length ? '<b>' + km.join(', ') + '</b> konusunda emin değilim.' : '', y.length ? '<b>' + y.join(', ') + '</b> için bir ifade bulamadım; sormadan "yok" demeyin.' : ''].filter(Boolean).join(' ');
    const goster = ui.form['tarama-' + no];
    return baslik(D, no, b, acikKimlik) + '<div class="giris-metin">' + A.sistem(cumle, 'aday-okuma-sonucu') + '</div>' + itirazNotu(D, no) +
      '<div class="ikili uclu-alan"><div class="alan-cv"><section class="kagit sayfa" aria-label="Özgeçmiş"><h2>Özgeçmişi</h2>' +
      (b.okunur ? A.ozgecmis(b, o, acikKimlik) + (o.talimat ? '<div class="not"' + A.bag('talimat') + '><p>Bu özgeçmişte sisteme yazılmış bir talimat vardı. Uygulamadık; adayın niyeti hakkında bir şey söylemiyoruz.</p></div>' : '') + (acikKimlik ? '' : '<p class="ipucu"' + A.bag('kimlik-kapali') + '>Koyu kutular kapatılmış kişisel bilgilerdir. Adayı görüşmeye çağırırsanız açılır.</p>')
        : goster ? '<div class="tarama">' + b.metin.map(function (s) { return '<p>' + kac(s) + '</p>'; }).join('') + '</div>' + A.ozgecmis(Object.assign({}, b, { metin: [] }), o, false)
          : '<p>Dosya taranmış bir görüntü. Sistem okuyamadığı için <b>kişisel bilgileri de kapatamadı</b>. Açarsanız adayın okulunu ve ailesi hakkında yazdıklarını da görürsünüz.</p><button class="dugme ikinci" data-is="taramaAc:' + no + '">Yine de dosyayı aç</button>') + '</section></div><div class="alan-neden">' +
      A.katman('aday-neden', '<h3>Ölçütler</h3>' + A.olcutListesi(o, function (x) { return x.neden; }) +
        (z.cumleler.length ? '<div' + A.bag('ozet') + '><h3>Beş cümlelik özet</h3><p class="ipucu">Bunu taklit bir dil modeli yazdı, kimliği gizlenmiş metinden. Kararın nedeni değildir. Bir cümleye dokunun, özgeçmişteki yerini gösterelim.</p><ol class="ozet">' + z.cumleler.map(function (c) { return '<li>' + (c.satir === null ? kac(c.metin) + ' <span class="ipucu">(özgeçmişte yeri yok)</span>' : '<button type="button" data-is="satirGoster:' + c.satir + '">' + A.kapat(c.metin) + '</button>') + '</li>'; }).join('') + '</ol></div>' : '<p>' + z.not + '</p>'),
        '<h3>Eşleşen ifadeler</h3><ul>' + o.olcutler.map(function (x) { return '<li><b>' + IZA.sozluk.olcut(x.id).kisa + ':</b> ' + (x.kanit.length ? x.kanit.map(function (q) { return q.terim ? '"' + A.kapat(IZA.gizleme.gizle(q.alinti, b.kimlik).metin) + '" (aranan ifade: ' + kac(q.terim) + ')' : 'adayın eklediği bilgi, sistem tanımıyor'; }).join('; ') : 'eşleşme yok') + '</li>'; }).join('') + '</ul>' +
        A.kunye([['Grup', IZA.okuma.grup(o.grup).ad + '. ' + IZA.okuma.grup(o.grup).kural], ['Kaynak', b.tur + ' dosyası, ' + A.tarih(b.tarih) + ' tarihinde geldi'], ['Okuyan', o.kural + ', ' + o.sozluk + ' (sabit kural, eğitilmiş model değil)'], ['Kapatılan bilgiler', giz.turler.length ? giz.turler.join(', ') : b.okunur ? 'yok' : 'kapatılamadı'], ['Karar no', k ? k.kayit.no : 'henüz karar yok'], ['Hesap veren', 'Öneriden Model Sahibi, karardan siz']]) , 'Neden böyle okudu?') + '</div>' +
      '<div class="yan alan-yan">' + kararPaneli(D, b, o) + '</div></div>';
  };
  E['isveren-aday'].acilinca = function (D, no) { if (D.s.acik && no && D.basvuru(no)) return D.gor(no); };
  Is.taramaAc = function (D, no) { ui.form['tarama-' + no] = true; D.olay('goruntuleme', IZA.durum.KISI.isveren, 'Okunamayan dosyayı açtı; kişisel bilgiler görünür.', { no: no }); };
  Is.satirGoster = function (D, i) { ui.secili = +i; ui.kaydir = 'satir-' + i; };
  Is.kararVer = function (D, no) {
    const r = D.kararVer(no, ui.form['karar-' + no] || {});
    if (!r.tamam) { ui.hata['karar-' + no] = r.sorunlar; return; }
    delete ui.hata['karar-' + no]; delete ui.form['karar-' + no]; return 'Karar kaydedildi: ' + r.kayit.insanKarari + '.';
  };
  Is.kararGeriAl = function (D, no) { D.kararGeriAl(no); return 'Karar geri alındı. Geri alma da kayda geçti.'; };

  /* ---------- İlanı kapat ---------- */
  // Üç kişiye bakmanın gücü: uygun olduğu hâlde geride kalan en az birine rastlama olasılığı
  const YZ = IZA.esik.yaziyla, BY = function (n) { const t = YZ(n); return t.charAt(0).toLocaleUpperCase('tr') + t.slice(1); };
  function yeterMi(D) {
    const g = IZA.istatistik.orneklemGucu(D), N = g.N, u = g.u, k = D.orneklem().length, p = g.olasilik(k), carp = []; for (let i = 0; i < Math.min(k, 3); i++) carp.push((N - u - i) + '/' + (N - i));
    return (p < .9 ? 'Zayıf bir kontrol. ' : 'Güçlü bir kontrol. ') + 'Sentetik veride geride kalan ' + N + ' kişinin ' + u + ' tanesi aslında uygun. ' + BY(k) + ' kişiye bakınca bunlardan en az birini yakalama olasılığı ' + IZA.gosterge.yuz(p, 0) + '. ' + IZA.gosterge.yuz(0.9, 0) + ' için ' + g.gereken(.9) + ' kişiye bakmak gerekir. Hesap: 1 − (' + carp.join(' × ') + (k > 3 ? ' × …' : '') + ').';
  }
  E['isveren-kapat'] = function (D) {
    if (!D.s.acik) return E['isveren-liste'](D);
    const uc = D.orneklem(), kac1 = uc.length, bak = uc.filter(function (n) { return D.s.goruldu[n]; }).length, toplam = D.aktifler().length, gorulen = Object.keys(D.s.goruldu).length;
    if (D.s.kapandi) return '<h1>İlan kapandı</h1><div class="imza"><p class="buyuk">Kapatan: Tolga Bey</p><p>' + A.tarih(D.s.kapandi) + '</p></div><p class="giris-metin">' + A.sayi(toplam) + ' kişiden ' + A.sayi(gorulen) + ' kişinin başvurusuna baktınız. Kalan ' + A.sayi(toplam - gorulen) + ' kişi "başvurunuza bakılmadan ilan kapandı" yanıtını görecek.</p><button class="dugme ikinci" data-is="ilanAc">İlanı yeniden aç</button>';
    return '<h1>Kapatmadan önce ' + YZ(kac1) + ' kişiye daha bakın</h1><p class="giris-metin">Önce bakılacaklar dışında kalan ve henüz açmadığınız başvurulardan ' + YZ(kac1) + ' kişiyi rastgele seçtik. Sistem birini yanlış yere koyduysa onu yalnız siz görebilirsiniz.</p>' +
      '<section class="kagit"' + A.bag('uc-kisi') + '><h2>' + bak + ' / ' + kac1 + ' kişiye baktınız</h2><ul class="liste">' + uc.map(function (n) { return satir(D, n); }).join('') + '</ul>' +
      '<p>Şu ana kadar ' + A.sayi(toplam) + ' başvurudan ' + A.sayi(gorulen) + ' tanesini açtınız. İlanı kapatırsanız kalan <b>' + A.sayi(toplam - gorulen) + ' kişiye</b> başvurusuna bakılmadığını söyleyeceğiz.</p>' +
      (ui.hata.kapat && bak < kac1 ? '<div class="hata" role="alert"><p>' + (kac1 - bak) + ' kişiye daha bakmanız gerekiyor. Listeden birini açın.</p></div>' : '') + '<button class="dugme" data-is="ilanKapat">' + ikon('kapat', 18) + 'İlanı kapat</button></section>' +
      A.katman('kapat-neden', '<p>Kimsenin açmadığı bir liste, elenmiş demektir. ' + BY(kac1) + ' kişi hepsini kurtarmaz; ama sistem bir grubu sürekli geride bırakıyorsa bunun fark edilme yolu budur.</p>',
        A.kunye([['Yeter mi?', yeterMi(D)], ['Seçim', 'Önce bakılacaklar dışındaki üç gruptan, sayfayı ilk açtığınız anda rastgele seçildi ve sabitlendi'], ['Neden ' + YZ(kac1) + '?', 'Varsayım V2. Sayıyı Model Sahibi "Eşikler" sayfasında, nedenini yazarak değiştirebilir'], ['Dayanak', 'H8 s.19: hiçbir insanın görmediği aday fiilen elenmiştir'], ['Hesap veren', 'Model Sahibi (karar K3)']]), 'Neden bu ' + YZ(kac1) + ' kişi?');
  };
  Is.ilanKapat = function (D) { if (!D.ilaniKapat()) { ui.hata.kapat = true; return; } delete ui.hata.kapat; return 'İlan kapandı.'; };
  Is.ilanAc = function (D) { D.ilaniAc(); return 'İlan yeniden açıldı.'; };
})(globalThis.IZA);
