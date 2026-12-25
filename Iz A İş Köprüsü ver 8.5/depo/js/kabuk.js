/* kabuk.js: her sayfanın çevresi. Solda "kimin ekranı?" bölmesi, üstte deneme bilgisi, kişinin kartı ve sekmeleri.
   Yalnız HTML metni üretir; tıklamaları js/uygulama.js dinler. */
(function (IZA) {
  'use strict';
  const Y = IZA.yonetisim, A = IZA.arayuz, L = IZA.logo, ikon = IZA.ikon, ui = A.ui;

  // Sekme simgeleri
  const SIMGE = {
    'isveren-ilan': 'ilan', 'isveren-liste': 'basvurular', 'isveren-kapat': 'kapat', 'aday-durum': 'durum', 'aday-okuma': 'okuma', 'aday-itiraz': 'itiraz', 'aday-ilan': 'bilgi',
    'isveren-panel': 'panel', 'aday-veri': 'veri', 'sahip-panel': 'izin', 'gozetmen-panel': 'katalog', 'model-panel': 'panel', 'risk-panel': 'esik', 'denetci-panel': 'denetci', 'teknik-panel': 'hat',
    'ekip-bugun': 'gosterge', 'ekip-itiraz': 'gelen', 'ekip-durdur': 'durdur', 'ekip-kayit': 'kayit', 'ekip-kart': 'kart', 'ekip-kararlar': 'kararlar',
    'ekip-raci': 'raci', 'ekip-esik': 'esik', 'gozetmen-katalog': 'katalog', 'gozetmen-hazirlik': 'suz', 'sahip-gizlilik': 'kalkan', 'model-kapilar': 'uygula', 'model-aciklama': 'soru', 'model-izleme': 'radar', 'risk-uyum': 'uyum', 'risk-kayit': 'alarm', 'teknik-guvenlik': 'kilit', 'teknik-mimari': 'veri', 'teknik-test': 'test', 'teknik-istek': 'istek',
    'kendi-ilan': 'yaz', 'kendi-plan': 'plan', 'kendi-sonuc': 'panel', 'basvuran-ilan': 'gonder', 'basvuran-durum': 'durum', 'ik-masa': 'basvurular', 'ik-gorusme': 'gorusme', 'ik-sozluk': 'sozluk'
  };
  const ORTAK = [['akis', 'akis', 'İş nasıl ilerliyor?'], ['harita', 'harita', 'Ders haritası'], ['dene', 'dene', 'Kuralları dene'], ['test', 'kullanici', 'Kullanıcı testi']];

  function kapaliMi(rol, sayfa) { return ((Y.ekip[rol] || {}).kapali || []).includes(sayfa); }
  function sayac(n) { return n ? '<span class="sayac"><span class="gizli">, bekleyen iş: </span>' + n + '</span>' : ''; }

  /* Kenar bölmesi: üç katman, her katmanda kişiler. Tuşa basınca o kişinin ilk ekranı açılır. */
  function yanlik(D, rol, sayfa) {
    return '<aside class="yanlik" id="yanlik"><div class="yanlik-ust"><a class="marka" href="#/" data-rol="">' + L.marka(38) + '<span>İşKöprüsü</span></a><button type="button" class="yanlik-kapat" data-is="menuKapat" aria-label="Menüyü kapat">' + ikon('x', 24) + '</button></div>' +
      '<nav aria-label="Kimin ekranı?">' + Object.keys(Y.katmanlar).map(function (k) {
        return '<h2 class="katman-ad">' + Y.katmanlar[k].ad + '</h2><ul>' + Object.keys(Y.kisiler).filter(function (r) { return Y.kisiler[r].katman === k; }).map(function (r) {
          const P = Y.kisiler[r];
          return '<li><a class="kisi-tus" id="kisi-' + r + '" href="#/' + P.sayfa[0] + '" data-rol="' + r + '"' + (r === rol ? ' aria-current="true"' : '') + '>' + L.amblem(r, 40) + '<span class="kisi-yazi"><b>' + P.rol + '</b><span>' + P.kisi + '</span></span>' + sayac(IZA.gorev.liste(D, r).length) + '</a></li>';
        }).join('') + '</ul>';
      }).join('') + '</nav><nav class="ortak" aria-label="Ortak sayfalar"><ul>' + ORTAK.map(function (o) {
        return '<li><a href="#/' + o[0] + '"' + (sayfa === o[0] ? ' aria-current="page"' : '') + '>' + ikon(o[1], 20) + o[2] + '</a></li>'; }).join('') + '</ul></nav></aside><div class="perde" data-is="menuKapat"></div>';
  }

  /* Üst çubuk: ürünün deneme olduğu her sayfada, ilk katmanda yazar (öğe 1) */
  function ustCubuk(D, rol) {
    const P = Y.kisiler[rol], bekleyen = Object.keys(Y.kisiler).reduce(function (t, r) { return t + (r === rol ? 0 : IZA.gorev.liste(D, r).length); }, 0);
    return '<div class="ust"><button type="button" class="menu-dugme" id="menu-ac" data-is="menuAc" aria-controls="yanlik" aria-expanded="' + !!ui.menu + '">' + (P ? L.amblem(rol, 34) + '<span><b>' + P.rol + '</b><span>' + P.kisi + '</span></span>' : L.marka(34) + '<span><b>İşKöprüsü</b><span>Kimin ekranı?</span></span>') + sayac(bekleyen) + ikon('asagi', 20) + '</button>' +
      '<div class="deneme" role="region" aria-label="Deneme bilgisi"' + A.bag('deneme-serit') + '><p>' + ikon('deneme', 18) + '<span>Deneme sürümü. Kişiler ve veriler uydurma, önerileri sabit kurallar veriyor.</span></p><div class="ayarlar">' +
      '<label class="anahtar"><input type="checkbox" id="hepsi-acik" data-ayar="hepsiAcik"' + (ui.hepsiAcik ? ' checked' : '') + '><i></i><span class="uzun">Ayrıntıları hep açık tut</span><span class="kisa">Ayrıntılar açık</span></label><label class="anahtar"><input type="checkbox" id="yonetisim-ac" data-ayar="yonetisim"' + (ui.yonetisim ? ' checked' : '') + '><i></i>Yönetişim görünümü</label></div></div></div>';
  }

  /* Kişinin masası: yüzü, adı, neyden hesap verdiği ve sekmeleri */
  function masa(D, rol, sayfa) {
    const P = Y.kisiler[rol], ait = sayfa === 'isveren-aday' ? 'isveren-liste' : sayfa, isler = IZA.gorev.liste(D, rol);
    return '<header class="masa ' + (P.katman === 'kendi' ? 'urun' : P.katman) + '"><div class="masa-ic"><div class="masa-kisi">' + L.yuz(rol, 60) + '<div><p class="masa-ad"><b>' + P.kisi + '</b> <span>' + P.rol + '</span></p><p class="masa-is">' + P.is + '</p></div>' + (rol === 'isveren' ? '<div class="firma">' + L.karacam(38) + '<span>Karaçam Mobilya</span></div>' : '') + '</div>' +
      [[P.sayfa.filter(function (id) { return !Y.ortakMi(rol, id); }), P.rol + ' sayfaları', ''], [P.sayfa.filter(function (id) { return Y.ortakMi(rol, id); }), 'Ekiple ortak sayfalar', ' ortaklar']].filter(function (g) { return g[0].length; }).map(function (g) { return '<nav class="sekmeler' + g[2] + '" aria-label="' + g[1] + '">' + (g[2] ? '<span class="sekme-ad">Ekiple ortak</span>' : '') + g[0].map(function (id) {
        const e = Y.ekran(id), n = isler.filter(function (x) { const y = x.yol.split('/')[0]; return (y === 'isveren-aday' ? 'isveren-liste' : y) === id; }).length, kap = kapaliMi(rol, id);
        return '<a href="#/' + id + '" data-rol="' + rol + '"' + (id === ait ? ' aria-current="page"' : '') + (kap ? ' class="kapali-sekme"' : '') + '>' + ikon(kap ? 'kilit' : SIMGE[id], 18) + '<span>' + (e.menu || e.ad) + (kap ? '<span class="gizli"> (bu role kapalı)</span>' : '') + '</span>' + sayac(n) + '</a>';
      }).join('') + '</nav>'; }).join('') + '</div></header>';
  }
  IZA.kabuk = { yanlik: yanlik, ustCubuk: ustCubuk, masa: masa, SIMGE: SIMGE };
})(globalThis.IZA);
