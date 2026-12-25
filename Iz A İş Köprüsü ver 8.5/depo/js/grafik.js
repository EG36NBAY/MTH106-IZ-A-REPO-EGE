/* grafik.js: panellerdeki çizimler. Hepsi HTML ya da SVG metnidir; dışarıdan kütüphane yüklenmez.
   Sarı sistemin sonucu, mavi insanın kararı, gri ham sayıdır. Her çizimin yanında aynı sayıların tablosu durur. */
(function (IZA) {
  'use strict';
  const kac = IZA.metin.kac, sayi = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  const ip = function (m) { return ' data-ipucu="' + kac(m) + '"'; };

  // Büyük sayılar şeridi: [{sayi, ad, alt, ses}]  ses: sistem | insan | uyari
  function serit(l) { return '<ul class="serit">' + l.map(function (x) { return '<li' + (x.ses ? ' class="' + x.ses + '"' : '') + '><b>' + x.sayi + '</b><span>' + x.ad + '</span>' + (x.alt ? '<small>' + x.alt + '</small>' : '') + '</li>'; }).join('') + '</ul>'; }

  function tabloAc(basliklar, satirlar) { return '<details class="tablo-ac"><summary>Sayıları tablo olarak göster</summary>' + IZA.gosterge.tablo(basliklar, satirlar) + '</details>'; }

  // Gün sütunları: [{ad, kisa, n, ipucu}]
  function sutun(l, ad) {
    const ust = Math.max.apply(null, l.map(function (x) { return x.n; }).concat(1)), enUst = l.findIndex(function (x) { return x.n === ust; });
    return '<div class="sutunlar" role="img" aria-label="' + kac(ad) + '">' + l.map(function (x, i) { return '<div class="st"' + ip(x.ipucu) + '><div class="st-yol"><i style="height:' + (100 * x.n / ust).toFixed(1) + '%">' + (i === enUst ? '<b>' + x.n + '</b>' : '') + '</i></div><span>' + x.kisa + '</span></div>'; }).join('') + '</div>';
  }

  /* Çizgi: seriler [{ad, deger:[], sinif}], o: {x:[], alt, ust, sinir:[{deger, ad}], ad, bicim} */
  function cizgi(seriler, o) {
    const n = o.x.length, y = function (v) { return 100 - 100 * (Math.max(o.alt, Math.min(o.ust, v)) - o.alt) / (o.ust - o.alt); }, x = function (i) { return 100 * (i + .5) / n; };
    return '<div class="cizgi" role="img" aria-label="' + kac(o.ad) + '"><div class="cz-alan">' +
      (o.sinir || []).map(function (s) { return '<div class="cz-sinir ' + (s.sinif || '') + '" style="top:' + y(s.deger).toFixed(1) + '%"><span>' + s.ad + '</span></div>'; }).join('') +
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none">' + seriler.map(function (s) { const d = s.deger.map(function (v, i) { return v === null ? null : x(i).toFixed(2) + ' ' + y(v).toFixed(2); }).filter(Boolean); return '<polyline class="' + s.sinif + '" points="' + d.join(' ') + '"/>'; }).join('') + '</svg>' +
      seriler.map(function (s) { const son = s.deger[n - 1]; return '<div class="cz-uc ' + s.sinif + '" style="left:' + x(n - 1).toFixed(2) + '%;top:' + y(son).toFixed(1) + '%"><b>' + o.bicim(son) + '</b></div>'; }).join('') +
      '<div class="cz-seritler">' + o.x.map(function (g, i) { return '<div' + ip(g.uzun + ': ' + seriler.map(function (s) { return (seriler.length > 1 ? s.ad + ' ' : '') + o.bicim(s.deger[i]); }).join(', ')) + '>' + seriler.map(function (s) { return s.deger[i] === null ? '' : '<i class="' + s.sinif + '" style="top:' + y(s.deger[i]).toFixed(1) + '%"></i>'; }).join('') + '</div>'; }).join('') + '</div></div>' +
      '<div class="cz-x">' + o.x.map(function (g) { return '<span>' + g.kisa + '</span>'; }).join('') + '</div>' +
      (seriler.length > 1 ? '<p class="acar">' + seriler.map(function (s) { return '<span><i class="cz-ornek ' + s.sinif + '"></i>' + s.ad + ' (' + o.bicim(s.deger[n - 1]) + ')</span>'; }).join('') + '</p>' : '') + '</div>';
  }

  // Dört durumlu yığın: satırlar [{ad, var, kismen, yok, okunamadi}]
  const DURUM = [['var', 'yazıyor'], ['kismen', 'emin değiliz'], ['yok', 'bulamadık'], ['okunamadi', 'okunamadı']];
  function yigin(satirlar) {
    return '<div class="yigin">' + satirlar.map(function (s) { const t = DURUM.reduce(function (a, d) { return a + s[d[0]]; }, 0); return '<div class="yg-ad">' + s.ad + '</div><div class="yg-cubuk">' + DURUM.map(function (d) { return s[d[0]] ? '<div class="' + d[0] + (s[d[0]] / t < .1 ? ' dar' : '') + '" style="flex-grow:' + s[d[0]] + '"' + ip(s.ad + ', ' + d[1] + ': ' + sayi(s[d[0]]) + ' başvuru') + '><span>' + sayi(s[d[0]]) + '</span></div>' : ''; }).join('') + '</div>'; }).join('') + '</div><p class="acar">' + DURUM.map(function (d) { return '<span><i class="oz ' + { var: 'once', kismen: 'emin', yok: 'kanit', okunamadi: 'okunamadi' }[d[0]] + '"></i>' + d[1] + '</span>'; }).join('') + '</p>';
  }

  // İki grubun yan yana çubukları: satırlar [{ad, a, b}], adlar {a, b}, toplam {a, b}
  function ikili(satirlar, adlar, toplam) {
    const ust = Math.max.apply(null, satirlar.map(function (s) { return Math.max(s.a / toplam.a, s.b / toplam.b); }).concat(.01));
    const cb = function (k, s) { return '<div class="ik-satir"' + ip(adlar[k] + ', ' + s.ad + ': ' + toplam[k] + ' uygun adayın ' + s[k] + ' tanesi') + '><i class="' + k + '" style="width:' + (100 * s[k] / toplam[k] / ust).toFixed(1) + '%"></i><span>' + s[k] + '</span></div>'; };
    return '<div class="ikili-cubuk">' + satirlar.map(function (s) { return '<div class="yg-ad">' + s.ad + '</div><div>' + cb('b', s) + cb('a', s) + '</div>'; }).join('') + '</div><p class="acar"><span><i class="ik-ornek b"></i>' + adlar.b + ' (' + toplam.b + ' uygun)</span><span><i class="ik-ornek a"></i>' + adlar.a + ' (' + toplam.a + ' uygun)</span></p>';
  }

  // Karışıklık matrisi (H9 s.9)
  function matris(g) {
    const h = function (kod, ad, sinif) { return '<td class="' + (sinif || '') + '"><b>' + g.m[kod] + '</b><span>' + ad + '</span><small>' + kod + '</small></td>'; };
    return '<table class="matris"><caption>' + g.ad + ', ' + sayi(g.o.toplam) + ' kişi</caption><thead><tr><td></td><th scope="col">Öne çıktı</th><th scope="col">Öne çıkmadı</th></tr></thead><tbody><tr><th scope="row">Uygun</th>' + h('DP', 'doğru bulundu', 'bulundu') + h('YN', 'kaçırıldı', 'kacti') + '</tr><tr><th scope="row">Uygun değil</th>' + h('YP', 'boşuna öne çıktı') + h('DN', 'doğru ayrıldı') + '</tr></tbody></table>';
  }
  IZA.grafik = { serit: serit, tabloAc: tabloAc, sutun: sutun, cizgi: cizgi, yigin: yigin, ikili: ikili, matris: matris, sayi: sayi };
})(globalThis.IZA = globalThis.IZA || {});
