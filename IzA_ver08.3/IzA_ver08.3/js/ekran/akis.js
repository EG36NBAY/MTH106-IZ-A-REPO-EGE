/* akis.js (ekran): "İş nasıl ilerliyor?" sayfası ve altta duran rehber. Akışı js/akis.js'ten okur, sekans olarak çizer.
   Çizimdeki her adım, işin yapıldığı gerçek ekrana açılır. */
(function (IZA) {
  'use strict';
  const A = IZA.arayuz, Is = IZA.eylemler, K = IZA.akis, Y = IZA.yonetisim, L = IZA.logo, ikon = IZA.ikon, ui = A.ui, KISI = Y.kisiler;
  const DIZI = ['aday', 'gozetmen', 'sahip', 'model', 'risk', 'teknik', 'denetci', 'isveren'];      // köprüdeki gibi: aday solda, işveren sağda
  function de(ad) { return ad + (/Bey$/.test(ad) ? '\'de' : '\'da'); }                             // Tolga Bey'de, Selin Hanım'da

  function sekans(D, id, d, sec) {
    const l = K.AKIS[id].adim, kim = DIZI.filter(function (r) { return l.some(function (x) { return x.rol === r || x.kime === r; }); }), yer = function (r) { return kim.indexOf(r) + 1; };
    return '<div class="sekans" style="--n:' + kim.length + '"><div class="sk-bas">' + kim.map(function (r) { return '<a href="#/' + KISI[r].sayfa[0] + '" data-rol="' + r + '" class="' + KISI[r].katman + (l[d.simdi] && l[d.simdi].rol === r ? ' sirasi' : '') + '">' + L.yuz(r, 48) + '<b>' + KISI[r].rol + '</b><span>' + KISI[r].kisi + '</span></a>'; }).join('') + '</div><ol class="sk-adimlar">' + l.map(function (x, i) {
      const hal = i < d.simdi ? 'bitti' : i === d.simdi ? 'simdi' : 'sonra', a = yer(x.rol), b = x.kime ? yer(x.kime) : a, bas = Math.min(a, b), son = Math.max(a, b), kendi = a === b;
      return '<li class="' + hal + (kendi ? a > kim.length - 2 ? ' kendi sola' : ' kendi' : b > a ? ' sag' : ' sol') + '" style="--a:' + a + ';--bas:' + bas + ';--son:' + (son + 1) + ';--k:' + (son - bas + 1) + '"><button type="button" id="adim-' + i + '" data-is="akisAdim:' + i + '" aria-pressed="' + (i === sec) + '"><span class="sk-kim">' + L.yuz(x.rol, 34) + '</span><span class="sk-etiket"><i>' + (hal === 'bitti' ? ikon('tik', 14) : i + 1) + '</i><span><b>' + x.ad + '</b><small>' + (x.kime && !kendi ? '<span class="sk-yon">' + KISI[x.kime].rol + ' için: </span>' : '') + x.ne + '</small></span></span><span class="sk-ok"></span><span class="gizli">' + (hal === 'bitti' ? '(tamamlandı)' : hal === 'simdi' ? '(sırada)' : '(henüz sırası gelmedi)') + '</span></button></li>'; }).join('') + '</ol></div>';
  }
  function ayrinti(D, id, d, i) {
    const x = K.AKIS[id].adim[i], P = KISI[x.rol], karar = Y.karar(x.karar), simdi = i === d.simdi, bitti = i < d.simdi;
    return '<section class="kagit adim-kart ' + (simdi ? 'simdi' : '') + '"><div class="ak-kim">' + L.yuz(x.rol, 64) + '<div><p class="ipucu">' + (bitti ? 'Tamamlandı' : simdi ? 'Şimdi sıra ' + de(P.kisi) : 'Sırası henüz gelmedi') + ', adım ' + (i + 1) + ' / ' + d.toplam + '</p><h2>' + P.kisi + ', ' + P.rol + ': ' + x.ad.charAt(0).toLocaleLowerCase('tr') + x.ad.slice(1) + '</h2></div></div><p><b>Ekranda:</b> ' + x.nasil + '</p>' +
      '<div class="dugmeler"><a class="dugme" href="#/' + x.yol + '" data-rol="' + x.rol + '">' + ikon(x.rol, 20) + P.rol + ' ekranına geç</a>' + (simdi && d.hazir ? '<button class="dugme ikinci" data-is="akisYap">' + ikon('sihir', 18) + 'Bu adımı benim için yap</button>' : '') + '</div>' + A.kunye([['Dayandığı karar', karar.no + ': ' + karar.karar], ['Hesap veren', karar.a], ['Kaynak', karar.kaynak]]) + '</section>';
  }
  function ciz(D) {
    const k = K.kayit(D), id = K.AKIS[k.secili] ? k.secili : 'itiraz', S = K.AKIS[id], d = K.durum(D, id), n = S.adim.length, bitti = d.simdi >= n, sec = ui.form.akisAdim === undefined ? Math.min(d.simdi, n - 1) : +ui.form.akisAdim, oynar = ui.oynuyor === id;
    return '<h1>İş kimden kime geçiyor?</h1><p class="giris-metin">Dört akış, gerçek ekranlarda. Adımı ilgili kişinin ekranında siz yaparsınız; çizim kayda bakarak kendiliğinden ilerler.</p>' +
      '<div class="akis-secim" role="group" aria-label="Hangi akış?">' + Object.keys(K.AKIS).map(function (x) { const e = K.durum(D, x); return '<button type="button" id="akis-' + x + '" data-is="akisSec:' + x + '" aria-pressed="' + (x === id) + '">' + ikon(K.AKIS[x].simge, 24) + '<span><b>' + K.AKIS[x].ad + '</b><small>' + (e.simdi >= e.toplam ? 'Tamamlandı' : e.simdi ? e.simdi + ' / ' + e.toplam + ' adım' : e.toplam + ' adım') + '</small></span></button>'; }).join('') + '</div>' +
      '<section class="kagit"' + A.bag('sekans') + '><div class="baslik-dugme"><div><h2>' + S.ad + '</h2><p>' + S.ne + '</p></div><div class="dugmeler">' + (bitti ? '<span class="durum-cip">' + ikon('tamam', 16) + 'Akış tamamlandı</span>' : '<button class="dugme" data-is="akisRehber">' + ikon('kullanici', 18) + 'Ben yapayım, bana yol gösterin</button><button class="dugme ikinci" data-is="akisOynat">' + ikon(oynar ? 'dur' : 'oynat', 18) + (oynar ? 'Durdur' : 'Kendiliğinden oynat') + '</button>') + '</div></div>' +
      (d.hazir ? '' : '<div class="not"><p>' + S.on + ' Başlatınca ilan sizin için düzeltilir ve sıralama açılır.</p></div>') + sekans(D, id, d, sec) + '</section>' + ayrinti(D, id, d, sec) +
      A.katman('akis-neden', '<p>Sorumluluk tanımlanmadığında dağılmaz, buharlaşır. Bu yüzden her adımda işi yapan tek bir kişi vardır ve iş, bitince kendiliğinden sıradakinin ekranına düşer. Kenar bölmesindeki kırmızı sayılar bunu gösterir.</p>', A.kunye([['Adım nasıl biter?', 'Durumdan okunur: karar kaydı, itiraz, sürüm, olay dosyası. Elle işaretlenen bir kutu yoktur.'], ['Oklar', 'Düz ok, işin kime geçtiğini gösterir; danışılan kişinin görüşü kararı bağlamaz (H5 s.10)'], ['Görev ayrılığı', 'Hazırlayan yayımlamaz, isteyen onaylamaz (H6 s.7)'], ['Olayın adımları', 'Fark et, durdur, etkiyi ölç, düzelt ve onayla, bildir (H11 s.8)']]), 'Neden iş kendiliğinden geçiyor?');
  }

  Is.akisAc = function (D, id) { K.kayit(D).secili = id; delete ui.form.akisAdim; location.hash = '#/akis'; };
  Is.akisSec = function (D, id) { K.kayit(D).secili = id; delete ui.form.akisAdim; ui.oynuyor = null; };
  Is.akisAdim = function (D, i) { ui.form.akisAdim = +i; };
  function adimYap(D, id) {
    const x = K.AKIS[id].adim[K.durum(D, id).simdi]; if (!x) return null; K.hazirla(D, id);
    return K.yap(D, id) ? KISI[x.rol].kisi + ': ' + x.ne.charAt(0).toLocaleLowerCase('tr') + x.ne.slice(1) + '.' : 'Bu adım şu an yapılamıyor. Baştan başlamayı deneyin.';
  }
  Is.akisYap = function (D) { delete ui.form.akisAdim; return adimYap(D, K.kayit(D).secili); };
  Is.akisOynat = function (D) {
    const id = K.kayit(D).secili; if (ui.oynuyor) { ui.oynuyor = null; return; } ui.oynuyor = id; delete ui.form.akisAdim; K.hazirla(D, id);
    (function sirada() {
      setTimeout(function () {
        if (ui.oynuyor !== id || !/^#\/akis$/.test(location.hash)) { ui.oynuyor = null; return; }
        const m = adimYap(IZA.D, id), d = K.durum(IZA.D, id); if (d.simdi >= d.toplam || /yapılamıyor/.test(m)) ui.oynuyor = null;
        IZA.yenile(ui.oynuyor ? null : 'Akış tamamlandı.'); if (ui.oynuyor) sirada();
      }, 1100);
    })();
  };
  /* Rehber: sayfanın altında durur, sırası gelen kişiyi ve yapılacak işi söyler */
  Is.akisRehber = function (D) { const k = K.kayit(D), id = k.secili; K.hazirla(D, id); k.rehber = true; ui.oynuyor = null; const x = K.AKIS[id].adim[K.durum(D, id).simdi]; if (x) { ui.rol = x.rol; location.hash = '#/' + x.yol; } };
  Is.rehberYap = function (D) { return adimYap(D, K.kayit(D).secili); };
  Is.rehberKapat = function (D) { K.kayit(D).rehber = false; };
  function rehber(D, rol, sayfa) {                          // { html, hedef } ya da null
    const k = D.s.akis; if (!k || !k.rehber || !K.AKIS[k.secili]) return null;
    const S = K.AKIS[k.secili], d = K.durum(D, k.secili), x = S.adim[d.simdi], kapat = '<button type="button" class="rh-kapat" data-is="rehberKapat" aria-label="Rehberi kapat">' + ikon('x', 22) + '</button>';
    // "Bak" adımı sayfa açılınca tamamlanır; yine de kişi o sayfadayken neye bakacağı yazar
    const o = S.adim[d.simdi - 1], ayni = x && x.rol === rol && x.yol.split('/')[0] === sayfa;
    if (o && o.bak && !ayni && rol === o.rol && sayfa === o.yol.split('/')[0]) return { hedef: o.hedef, html: '<div class="rehber-ic">' + L.yuz(o.rol, 44) + '<p><b>' + d.simdi + ' / ' + d.toplam + '. ' + o.ad + '.</b> ' + o.nasil + '</p>' + (x ? '<a class="dugme kucuk" href="#/' + x.yol + '" data-rol="' + x.rol + '">Baktım, sıra ' + de(KISI[x.rol].kisi) + '</a>' : '<a class="dugme kucuk" href="#/akis">Baktım, akışı bitir</a>') + kapat + '</div>' };
    if (!x) return { hedef: null, html: '<div class="rehber-ic">' + ikon('tamam', 34) + '<p><b>' + S.ad + ' tamamlandı.</b> Baştan sona ' + d.toplam + ' adım, hepsi kayıtta.</p><a class="dugme kucuk" href="#/akis">Akışı gör</a>' + kapat + '</div>' };
    const P = KISI[x.rol], burada = rol === x.rol && sayfa === x.yol.split('/')[0];
    return { hedef: burada ? x.hedef : null, html: '<div class="rehber-ic">' + L.yuz(x.rol, 44) + '<p><b>' + (d.simdi + 1) + ' / ' + d.toplam + (burada ? '. ' + x.ad + '.</b> ' + x.nasil : '. Sıra ' + de(P.kisi) + ', ' + P.rol + '.</b> ' + x.ad + '.') + '</p>' + (burada ? '' : '<a class="dugme kucuk" href="#/' + x.yol + '" data-rol="' + x.rol + '">Ekranına geç</a>') + '<button type="button" class="dugme ikinci kucuk" data-is="rehberYap">Benim için yap</button>' + kapat + '</div>' };
  }
  IZA.akisEkrani = { ciz: ciz, rehber: rehber, de: de };
})(globalThis.IZA);
