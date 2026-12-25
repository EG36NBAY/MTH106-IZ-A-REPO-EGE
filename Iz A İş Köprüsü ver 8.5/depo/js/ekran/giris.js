/* giris.js: ilk sayfa ve sekmeleri. "Kimin ekranı?" köprüyü ve kişileri, "Ne anlatıyor?" hikâyeyi ve neyin neden çalıştığını,
   "Size göre" ise bakan kişinin sorusuna göre kurulan gezintiyi gösterir. */
(function (IZA) {
  'use strict';
  const Y = IZA.yonetisim, A = IZA.arayuz, L = IZA.logo, ikon = IZA.ikon, ui = A.ui;

  function parca(rol, ic) {
    const P = Y.kisiler[rol];
    return '<a class="k-parca" href="#/' + P.sayfa[0] + '" data-rol="' + rol + '" data-anlat="' + rol + '" aria-label="' + P.rol + ', ' + P.kisi + '. Ekranını aç">' + ic + '</a>';
  }
  function yer(svg, x, y) { return svg.replace('<svg ', '<svg x="' + x + '" y="' + y + '" '); }

  /* Köprü: sarı yol sistemin işi, mavi ayaklar insan. Yolun ucundaki bariyer sıralamanın gerçek durumunu gösterir. */
  function kopru(D) {
    const acik = D.s.acik && !D.sirasiz() && !D.s.kapandi, X = { sahip: 236, gozetmen: 398, model: 560, risk: 722, denetci: 884 }, R = Object.keys(X);
    // Halat: her aralık bir eğri. Askıların başladığı yükseklik aynı eğriden hesaplanır.
    const egriler = [[[118, 176], [170, 166], [214, 116], [X.sahip, 62]]].concat(R.slice(1).map(function (r, i) { const a = X[R[i]], b = X[r]; return [[a, 62], [a + 34, 172], [b - 34, 172], [b, 62]]; }), [[[X.denetci, 62], [906, 116], [950, 166], [1002, 176]]]);
    const nokta = function (e, t, k) { const u = 1 - t; return u * u * u * e[0][k] + 3 * u * u * t * e[1][k] + 3 * u * t * t * e[2][k] + t * t * t * e[3][k]; };
    const halat = egriler.map(function (e, i) { return (i ? '' : 'M' + e[0].join(' ')) + 'C' + e.slice(1).map(function (n) { return n.join(' '); }).join(' '); }).join('');
    const aski = []; egriler.forEach(function (e) { for (let x = e[0][0] + 24; x < e[3][0] - 16; x += 24) { let a = 0, b = 1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (nokta(e, m, 0) < x) a = m; else b = m; } const yy = nokta(e, a, 1); if (yy < 172) aski.push('<path d="M' + x.toFixed(1) + ' ' + yy.toFixed(1) + 'V184"/>'); } });
    const kagit = [0, 1, 2, 3, 4].map(function (i) { return '<g class="yolcu y' + i + '"><path d="M0 0h13l5 5v19H0z" fill="#fff" stroke="#17202B" stroke-width="1.8" stroke-linejoin="round"/><path d="M4 11h10M4 15.500h10M4 20h6" stroke="#17202B" stroke-width="1.400"/></g>'; }).join('');
    return '<svg class="kopru" viewBox="0 0 1120 416" role="group" aria-label="İşKöprüsü\'nün katmanları">' +
      '<path class="su" d="M0 312q20-9 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0V416H0z"/>' +
      '<path class="yaka" d="M0 188h142c6 0 9 3 10 8l24 220H0z"/><path class="yaka" d="M1120 188H978c-6 0-9 3-10 8l-24 220h176z"/>' +
      '<g class="aski">' + aski.join('') + '</g><path class="halat" d="' + halat + '"/>' +
      '<path class="yol-sari" d="M112 184.500 1006 181l2 25-896 3.500z"/><path class="yol-sari ikinci-kat" d="M130 199 990 194.500l1 9-861 3z"/><g class="yolcular">' + kagit + '</g>' +
      '<g class="bariyer' + (acik ? ' kalkik' : '') + '"><path d="M962 184V148" stroke="#17202B" stroke-width="7" stroke-linecap="round"/><g class="kol"><path d="M962 152H890" stroke="#17202B" stroke-width="12" stroke-linecap="round"/><path d="M958 152h-10M936 152h-10M914 152h-10" stroke="#fff" stroke-width="6"/></g></g>' +
      R.map(function (r) {
        const x = X[r], P = Y.kisiler[r];
        return parca(r, '<rect class="alan" x="' + (x - 80) + '" y="0" width="160" height="322" fill="transparent"/><path class="ayak" d="M' + (x - 11) + ' 62a11 11 0 0 1 22 0V330h-22z"/><circle class="halka" cx="' + x + '" cy="256" r="36"/>' + yer(ikon(r, 34).replace('class="ikon"', 'class="ikon k-ikon"'), x - 17, 239) +
          '<text class="k-ad" x="' + x + '" y="22">' + P.rol + '</text><text class="k-kisi" x="' + x + '" y="43">' + P.kisi + '</text>');
      }).join('') +
      parca('teknik', '<rect class="alan" x="150" y="336" width="820" height="76" fill="transparent"/><path class="boru" d="M168 372H952"/><path class="boru-akis" d="M168 372H952"/><circle class="halka" cx="318" cy="372" r="30"/>' + yer(ikon('teknik', 28).replace('class="ikon"', 'class="ikon k-ikon"'), 304, 358) + '<g class="k-etiket"><rect x="436" y="354" width="248" height="36" rx="18"/><text class="k-ad" x="560" y="379">Teknik Ekip, Barış Bey</text></g>') +
      parca('aday', '<rect class="alan" x="0" y="80" width="150" height="240" fill="transparent"/>' + yer(L.yuz('aday', 92), 26, 98) + '<text class="k-ad" x="72" y="232">Aday</text><text class="k-kisi" x="72" y="254">Nermin Hanım</text>') +
      parca('isveren', '<rect class="alan" x="970" y="80" width="150" height="240" fill="transparent"/>' + yer(L.yuz('isveren', 92), 1003, 98) + '<text class="k-ad" x="1048" y="232">İşveren</text><text class="k-kisi" x="1048" y="254">Tolga Bey</text>') + '</svg>';
  }
  function yolDurumu(D) {
    const s = D.s, n = D.ilanSorunlari().length;
    if (s.kapandi) return ['Yol kapandı', 'İşveren ilanı kapattı.'];
    if (D.durduMu()) return ['Yol durduruldu', 'Model Sahibi sıralamayı durdurdu; başvurular geliş sırasıyla insana gidiyor.'];
    if (D.sirasiz()) return ['Yol kapatıldı', 'Veri Sahibi izni kaldırdı; başvurular geliş sırasıyla insana gidiyor.'];
    if (s.acik) return ['Yol açık', 'Sistem başvuruları okuyor, kararı işveren veriyor.'];
    return ['Yol henüz kapalı', n ? 'İlanda ' + n + ' ayrımcı ifade var. Düzelmeden sıralama açılmaz.' : 'İlan temiz. İşveren sıralamayı açabilir.'];
  }
  function ilkIs(D, r) {
    const l = IZA.gorev.liste(D, r); if (!l.length) return '<span class="sakin">Bekleyen işi yok</span>';
    return '<b>' + l[0].baslik + '</b>' + (l.length > 1 ? ' <span class="sakin">ve ' + (l.length - 1) + ' iş daha</span>' : '');
  }

  /* Sekmeler */
  const SEKME = [['', 'kisiler', 'Kimin ekranı?'], ['anlat', 'sunum', 'Ne anlatıyor<span class="uzun">, neden çalışıyor</span>?'], ['size', 'rota', 'Size göre']];
  function sekmeler(ad) { return '<nav class="giris-sekme" aria-label="Giriş sekmeleri">' + SEKME.map(function (s) { return '<a href="#/' + s[0] + '" data-rol=""' + (s[0] === ad ? ' aria-current="page"' : '') + '>' + ikon(s[1], 20) + '<span>' + s[2] + '</span></a>'; }).join('') + '</nav>'; }
  const AN = IZA.anlatim, kac = A.kac;

  /* ---------- Ne anlatıyor, neden çalışıyor? ---------- */
  function anlat(D) {
    const c = ui.form.canli || {};
    return sekmeler('anlat') + '<section class="giris"><h1>Yapay zeka yanılırsa bunu kim fark eder?</h1><p class="giris-metin">Bu sunum bir sıralama sisteminden çok, onun çevresindeki insanları anlatır. Sistem kime önce bakılacağını önerir. Asıl ürün; yanlışın görülmesi, düzelmesi ve birinin bundan hesap vermesidir.</p></section>' +
      '<section class="kagit"><h2>Altı adımda ne oluyor?</h2><ol class="hikaye">' + AN.hikaye(D).map(function (h) { return '<li><a href="#/' + h[2] + '" data-rol="' + h[3] + '"><b>' + h[0] + '</b><span>' + h[1] + '</span></a></li>'; }).join('') + '</ol></section>' +
      '<section class="kagit"' + A.bag('anlat-neden') + '><h2>Ne çalışıyor, neden böyle çalışıyor?</h2><p>Birini açın. "Şimdi dene" yazanlar o an gerçekten çalıştırılır.</p><div class="calisan">' + AN.CALISAN.map(function (x, i) {
        const r = c[i] ? x.canli(D) : null, a = ui.hepsiAcik || ui.form['cl-' + i];
        return '<article><h3><button type="button" id="cl-' + i + '" aria-expanded="' + !!a + '" data-is="canliAc:' + i + '">' + x.ad + '</button></h3>' + (a ? '<div class="cl-ic"><p>' + x.nasil + '</p>' + A.kunye([['Neden böyle?', x.neden], ['Öyle olmasaydı', x.olmasa], ['Kanıtı', '<code>' + x.kanit + '</code>']]) + (r ? '<div class="cl-deney" role="status"><p><b>' + kac(r.soz) + '</b></p><p>' + (r.bilgi ? '' : A.hal(r.tamam ? 'var' : 'yok', '') + ' ') + kac(r.yanit) + '</p></div>' : '') + '<div class="dugmeler">' + (x.canli ? '<button type="button" class="dugme kucuk" id="cd-' + i + '" data-is="canliDene:' + i + '">' + ikon('oynat', 18) + 'Şimdi dene</button>' : '') + '<a class="dugme ikinci kucuk" href="#/' + x.yol + '">Yerinde gör</a></div></div>' : '') + '</article>'; }).join('') + '</div></section>' +
      '<div class="ikili esit"><section class="kagit"><h2>Ne gerçek, ne taklit?</h2><ul class="hal-liste">' + AN.GERCEK.map(function (x) { return '<li>' + A.hal(x[0], { var: 'Gerçek', kismen: 'Taklit', yok: 'Yok' }[x[0]]) + '<div><b>' + x[1] + '</b><br>' + x[2] + '</div></li>'; }).join('') + '</ul></section>' +
      '<section class="kagit"><h2>Neye göre uyarlandı?</h2><p>Ana hikâye tek bir ilana göre kuruldu: Karaçam Mobilya, Sipariş ve Stok Sorumlusu, ' + IZA.sozluk.olcutler.length + ' ölçüt, ' + A.sayi(D.aktifler().length) + ' başvuru. Başka bir işveren gelince bazı şeyler değişir, bazıları hiç değişmez.</p><h3>İşverene göre değişir</h3><ul class="kisa-liste">' + AN.DEGISEN.map(function (x) { return '<li><b>' + x[0] + '.</b> ' + x[1] + '</li>'; }).join('') + '</ul><h3>Kimin ilanı olursa olsun değişmez</h3><ul class="kisa-liste">' + AN.DEGISMEYEN.map(function (x) { return '<li><b>' + x[0] + '.</b> ' + x[1] + '</li>'; }).join('') + '</ul><a class="dugme" href="#/kendi-ilan" data-rol="kendi">' + ikon('kendi', 20) + 'Kendi ilanınızla deneyin</a></section></div>';
  }
  IZA.eylemler.canliAc = function (D, i) { ui.form['cl-' + i] = !ui.form['cl-' + i]; };
  IZA.eylemler.canliDene = function (D, i) { (ui.form.canli = ui.form.canli || {})[i] = true; };

  /* ---------- Size göre ---------- */
  function size(D) {
    const id = (D.s.rota || {}).id, R = AN.ROTA[id];
    return sekmeler('size') + '<section class="giris"><h1>Bu ürüne neden bakıyorsunuz?</h1><p class="giris-metin">Yanıtınıza göre kısa bir gezinti kuralım. Yalnız işinize yarayacak ekranlar gelsin.</p></section>' +
      '<div class="ikili esit"><section class="kagit"' + A.bag('size-sor') + '><fieldset><legend><h2>Size en yakın olan hangisi?</h2></legend>' + Object.keys(AN.ROTA).map(function (k) { return '<label class="secenek"><input type="radio" name="rota" value="' + k + '" data-secim-is="rotaSec"' + (k === id ? ' checked' : '') + '><span><b>' + AN.ROTA[k].ad + '</b></span>' + ikon(AN.ROTA[k].simge, 20) + '</label>'; }).join('') + '</fieldset></section>' +
      '<section class="kagit"' + A.bag('size-sor') + '>' + (R ? '<h2>Size göre ' + R.durak.length + ' durak</h2><ol class="hikaye">' + R.durak.map(function (d, i) { return '<li><a href="#/' + d[0] + '" data-rol="' + d[1] + '"><b>' + d[2] + '</b><span>' + d[3] + '</span></a></li>'; }).join('') + '</ol><button class="dugme" data-is="rotaBasla">' + ikon('oynat', 18) + 'Gezintiyi başlat</button><h3>Ne kadar ayrıntı istersiniz?</h3><div class="haplar"><button type="button" id="ay-oz" class="hap-dugme' + (ui.hepsiAcik ? '' : ' acik') + '" aria-pressed="' + !ui.hepsiAcik + '" data-is="ayrinti:oz">Yalnız özü</button><button type="button" id="ay-hep" class="hap-dugme' + (ui.hepsiAcik ? ' acik' : '') + '" aria-pressed="' + !!ui.hepsiAcik + '" data-is="ayrinti:hepsi">Her şey açık olsun</button><button type="button" id="ay-yon" class="hap-dugme' + (ui.yonetisim ? ' acik' : '') + '" aria-pressed="' + !!ui.yonetisim + '" data-is="ayrinti:yonetisim">Her öğenin kararını da göster</button></div>' : '<h2>Durağınız burada çıkacak</h2><p class="bos">Soldaki soruya yanıt verin.</p>') + '</section></div>' +
      '<p>Kendi ilanınızı kurarsanız aynı şey ürünün kendisinde de olur: sistem sorularınıza göre başka davranır. <a href="#/kendi-ilan" data-rol="kendi">İlanımı kurayım</a>.</p>';
  }
  IZA.eylemler.rotaSec = function (D, id) { D.s.rota = { id: id, i: -1 }; };
  IZA.eylemler.ayrinti = function (D, x) { if (x === 'yonetisim') ui.yonetisim = !ui.yonetisim; else ui.hepsiAcik = x === 'hepsi'; ui.acik = {}; };
  function rotayaGit(D, i) { const d = AN.ROTA[D.s.rota.id].durak[i]; D.s.rota.i = i; ui.rol = d[1] || null; if (location.hash === '#/' + d[0]) IZA.yenile(); else location.hash = '#/' + d[0]; }
  IZA.eylemler.rotaBasla = function (D) { rotayaGit(D, 0); };
  IZA.eylemler.rotaIleri = function (D) { const r = D.s.rota; if (r.i + 1 < AN.ROTA[r.id].durak.length) rotayaGit(D, r.i + 1); else { r.i = -1; location.hash = '#/size'; return 'Gezinti bitti.'; } };
  IZA.eylemler.rotaBitir = function (D) { D.s.rota.i = -1; };
  // Gezinti sürerken her sayfanın başında kaçıncı durak olduğu yazar
  function rotaSeridi(D) {
    const r = D.s.rota; if (!r || r.i < 0 || !AN.ROTA[r.id]) return ''; const l = AN.ROTA[r.id].durak, s = l[r.i + 1];
    return '<div class="rota-serit"' + A.bag('size-sor') + '><p><b>' + l[r.i][2] + '</b> <span>' + (r.i + 1) + ' / ' + l.length + '. ' + l[r.i][3] + '</span></p><div><button type="button" class="dugme kucuk" id="rota-ileri" data-is="rotaIleri">' + (s ? 'Sıradaki: ' + s[2] : 'Gezintiyi bitir') + '</button>' + (s ? '<button type="button" class="simge-dugme" data-is="rotaBitir" aria-label="Gezintiden çık">' + ikon('x', 20) + '</button>' : '') + '</div></div>';
  }

  /* ---------- Kimin ekranı? ---------- */
  function ciz(D) {
    const y = yolDurumu(D);
    return sekmeler('') + '<section class="giris"><h1>Kimin ekranına geçmek istersiniz?</h1><p class="giris-metin">İşKöprüsü başvuruları okur ve işverene önce kime bakacağını önerir. Sarı yol sistemin işi. Mavi ayaklar ondan hesap veren insanlar, yeşil hat veriyi taşıyan teknik ekip.</p>' + kopru(D) +
      '<p class="yol-durum"><b>' + y[0] + '.</b> ' + y[1] + '</p></section>' +
      '<section class="giris-akis"><h2>Bir işi baştan sona izleyin</h2><ul>' + Object.keys(IZA.akis.AKIS).map(function (id) { const S = IZA.akis.AKIS[id]; return '<li><button type="button" data-is="akisAc:' + id + '">' + ikon(S.simge, 26) + '<span><b>' + S.ad + '</b><small>' + S.ne + '</small></span></button></li>'; }).join('') + '</ul></section>' +
      '<section class="kimler" aria-label="Kişiler">' + Object.keys(Y.katmanlar).map(function (k) {
        return '<div class="kimler-katman ' + k + '"><h2>' + Y.katmanlar[k].ad + '</h2><p class="ipucu">' + Y.katmanlar[k].ne + '</p><ul>' + Object.keys(Y.kisiler).filter(function (r) { return Y.kisiler[r].katman === k; }).map(function (r) {
          const P = Y.kisiler[r]; return '<li>' + L.yuz(r, 52) + '<div class="kim-bilgi"><h3>' + P.kisi + ', ' + P.rol + '</h3><p>' + P.is + '</p><p class="kim-is">' + ilkIs(D, r) + '</p></div><a class="dugme ikinci kucuk" href="#/' + P.sayfa[0] + '" data-rol="' + r + '">Ekranına geç' + '<span class="gizli">: ' + P.rol + '</span></a></li>'; }).join('') + '</ul></div>';
      }).join('') + '</section>' +
      '<section class="giris-alt"><p>Sistemin nasıl okuduğunu kendi cümlelerinizle sınamak isterseniz: <a href="#/dene">Kuralları deneyin</a>. Testi yürütenler için: <a href="#/test">Kullanıcı testi</a>.</p>' +
      (ui.silSor ? '<div class="not"><p>Verdiğiniz kararlar, itirazlar ve kayıtlar silinecek.</p><div class="dugmeler"><button class="dugme" data-is="bastan">Evet, sil ve baştan başla</button><button class="dugme ikinci" data-is="silVazgec">Vazgeç</button></div></div>' : '<button class="metin-dugme" data-is="silSor">' + ikon('bastan', 18) + 'Yaptıklarımı sil, baştan başla</button>') + '</section>';
  }
  IZA.giris = { ciz: ciz, anlat: anlat, size: size, rotaSeridi: rotaSeridi, kopru: kopru, yolDurumu: yolDurumu };
})(globalThis.IZA);
