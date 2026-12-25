/* ekran/harita.js: "Ders haritası". Bir hafta seçilir, o haftanın her konusu uygulamada nerede yaşıyorsa oraya götürür.
   Herkesin açabildiği ortak bir sayfadır; kişisel bilgi içermez. */
(function (IZA) {
  'use strict';
  const A = IZA.arayuz, Y = IZA.yonetisim, H = IZA.harita, ui = A.ui;
  const kisi = function (yol) { const e = yol.split('/')[0], r = Y.kimin(e, null); return r ? Y.kisiler[r] : null; }, kimde = function (yol) { return Y.kimin(yol.split('/')[0], null); };
  function tablo(l) {
    return '<ul class="harita-liste">' + l.map(function (x) {
      const P = x.yol && kisi(x.yol), e = x.yol && Y.ekran(x.yol.split('/')[0]);
      const ic = '<span class="hr-konu"><b>' + x.konu + '</b><small>' + x.kaynak + (x.not ? '. ' + x.not : '') + '</small></span><span class="hr-yer">' + (P ? e.ad + '<small>' + P.kisi + ', ' + P.rol + '</small>' : '<small>' + x.kanit + '</small>') + '</span>' + A.hal(x.hal);
      return '<li>' + (x.yol ? '<a href="#/' + x.yol + '" data-rol="' + kimde(x.yol) + '">' + ic + '</a>' : '<div>' + ic + '</div>') + '</li>'; }).join('') + '</ul>';
  }
  function ciz(D, no) {
    const s = H.say(H.hafta), ys = H.say(H.yonerge), sec = /^H\d+$/.test(no || '') || no === 'yonerge' || no === 'eksik' ? no : 'H1', h = H.hafta.find(function (x) { return x.id === sec; });
    const sekme = function (id, ad, alt, l) { const n = l ? H.say(l) : null; return '<a id="hf-' + id + '" href="#/harita/' + id + '"' + (id === sec ? ' aria-current="true"' : '') + '><b>' + ad + '</b><small>' + alt + '</small>' + (n ? '<i>' + (n.kismen + n.yok ? A.hal(n.yok ? 'yok' : 'kismen', String(n.kismen + n.yok)) : A.hal('var', '')) + '</i>' : '') + '</a>'; };
    const eksik = H.hafta.concat(H.yonerge).map(function (g) { return { ad: (g.id ? g.id + ' · ' : '') + g.ad, l: g.l.filter(function (x) { return x.hal !== 'var'; }) }; }).filter(function (g) { return g.l.length; });
    return '<h1>Dersteki ' + s.toplam + ' konu bu üründe nerede?</h1><p class="giris-metin">Bir hafta seçin, konuya dokunun; o işi yapan kişinin ekranına gidersiniz. ' + s.var + ' konu tam, ' + s.kismen + ' konu kısmen karşılanıyor. Yönergenin ' + ys.toplam + ' isteğinden ' + ys.var + ' tanesi tamam, ' + ys.kismen + ' kısmen, ' + ys.yok + ' eksik.</p>' +
      '<div class="harita"><nav class="haftalar bolumler-dikey" aria-label="Haftalar">' + H.hafta.map(function (x) { return sekme(x.id, 'Hafta ' + x.id.slice(1), x.ad, [x]); }).join('') + sekme('yonerge', 'Yönerge', 'Dosya ve İz A', H.yonerge) + sekme('eksik', 'Eksikler', 'Tam olmayanların hepsi') + '</nav><div class="harita-ic">' +
      (h ? '<section class="kagit"><h2>Hafta ' + h.id.slice(1) + ': ' + h.ad.toLocaleLowerCase('tr').replace('ab yapay', 'AB Yapay').replace('zeka yasası', 'Zeka Yasası').replace('raci', 'RACI').replace('mlops ve dataops', 'MLOps ve DataOps') + '</h2>' + tablo(h.l) + '</section>'
        : (sec === 'yonerge' ? H.yonerge : eksik).map(function (g) { return '<section class="kagit"><h2>' + g.ad + '</h2>' + tablo(g.l) + '</section>'; }).join('')) +
      '<p class="ipucu">✓ işareti yalnız kanıtı ekranda bulunan konuya verilir; otomatik testler her satırın sözünü o ekranda arar.</p></div></div>';
  }
  IZA.haritaEkrani = { ciz: ciz };
})(globalThis.IZA);
