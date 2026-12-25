/* arayuz.js: ekranların ortak parçaları. İki ses (sistem / insan), üç katman, ölçüt işaretleri ve özgeçmiş sayfası. */
(function (IZA) {
  'use strict';
  const kac = IZA.metin.kac;
  const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const DURUM = { var: 'yazıyor', kismen: 'emin değiliz', yok: 'bulamadık', okunamadi: 'okunamadı' };

  // Ekranda açık olan katmanlar ve yarım kalan formlar burada durur; sayfa yeniden çizilince kaybolmaz
  const ui = { acik: {}, hepsiAcik: false, form: {}, hata: {}, secili: null };

  function tarih(t, saat) { const d = /^(\d+)-(\d+)-(\d+)(?:T(\d+:\d+))?/.exec(t); return +d[3] + ' ' + AYLAR[d[2] - 1] + ' ' + d[1] + (saat !== false && d[4] ? ', ' + d[4] : ''); }
  function sayi(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function adayAdi(no) { return 'Aday ' + no.slice(2); }

  // y: yönetişim öğesinin kimliği (js/yonetisim.js içindeki "baglar")
  function bag(y) { return y ? ' data-y="' + y + '"' : ''; }
  function sistem(html, y) { return '<p class="ses sistem"' + bag(y) + '><span class="kim">Sistem</span>' + html + '</p>'; }
  function insan(kim, html, y) { return '<p class="ses insan"' + bag(y) + '><span class="kim">' + kac(kim) + '</span>' + html + '</p>'; }
  function isaret(durum, ad) { return '<span class="isaret ' + durum + '">' + (ad ? kac(ad) + ': ' : '') + DURUM[durum] + '</span>'; }

  /* Üç katman. Bakış zaten ekrandadır; bu parça "Neden?" ve onun içindeki "Derine in"i çizer. */
  function katman(id, neden, derin, baslik) {
    const acik = function (k) { return ui.hepsiAcik ? ui.acik[k] !== false : !!ui.acik[k]; };
    const dugme = function (k, ad, ic) {
      const a = acik(k);
      return '<button type="button" class="ac" id="ac-' + k + '" data-ac="' + k + '" aria-expanded="' + a + '" aria-controls="ic-' + k + '">' + ad + '</button><div id="ic-' + k + '"' + (a ? '' : ' hidden') + '>' + ic + '</div>';
    };
    const h2 = function (x) { return x && x.replace(/<(\/?)h3/g, '<$1h2'); }; neden = h2(neden); derin = h2(derin);
    const d = derin ? dugme(id + '-derin', 'Derine in', '<div class="derin-ic">' + derin + '</div>') : '';
    return '<div class="katman">' + (neden ? dugme(id, baslik || 'Neden?', '<div class="neden-ic">' + neden + d + '</div>') : d) + '</div>';
  }
  const CIP = { iyi: ['tamam', 'Sınırın içinde'], incele: ['dikkat', 'İncele'], alarm: ['alarm', 'Alarm'], olculmedi: ['bos', 'Ölçülmedi'] };
  function durumCip(d) { return '<span class="durum-cip ' + d + '">' + IZA.ikon(CIP[d][0], 16) + CIP[d][1] + '</span>'; }
  function kunye(satirlar) { return '<dl class="kunye">' + satirlar.filter(Boolean).map(function (s) { return '<dt>' + s[0] + '</dt><dd>' + s[1] + '</dd>'; }).join('') + '</dl>'; }

  function kapat(gizli) { return kac(gizli).replace(/\[([^\]]+)\]/g, '<span class="kapali">$1</span>'); }

  /* Özgeçmiş: kanıt cümlesi fosforlu, yanında hangi ölçüt olduğu yazar.
     tam: true ise kişisel bilgiler açık (yalnız adayın kendisi ve görüşmeye çağrılan aday için) */
  function ozgecmis(b, okuma, tam) {
    const satirlar = tam ? b.metin : IZA.gizleme.basvuru(b).satirlar;
    return '<ol class="cv">' + satirlar.map(function (s, i) {
      const kanit = [];
      okuma.olcutler.forEach(function (o) { o.kanit.forEach(function (k) { if (k.satir === i && k.alinti && s.includes(k.alinti)) kanit.push({ o: o, k: k, yer: s.indexOf(k.alinti) }); }); });
      kanit.sort(function (a, b) { return a.yer - b.yer; });
      let h = '', son = 0;
      kanit.forEach(function (x) { if (x.yer < son) return; h += kapat(s.slice(son, x.yer)) + '<mark class="' + (x.o.durum === 'kismen' ? 'kismen' : 'var') + '">' + kac(x.k.alinti) + '</mark>'; son = x.yer + x.k.alinti.length; });
      h += kapat(s.slice(son));
      const adlar = []; kanit.forEach(function (x) { const a = IZA.sozluk.olcut(x.o.id).kisa; if (!adlar.includes(a)) adlar.push(a); });
      return '<li id="satir-' + i + '"' + (ui.secili === i ? ' class="secili"' : '') + '><div class="kenar">' + adlar.map(function (a) { return '<span>' + a + '</span>'; }).join('') + '</div><div>' + h + '</div></li>';
    }).concat((b.ekler || []).map(function (e) {
      return '<li><div class="kenar"><span>' + IZA.sozluk.olcut(e.olcut).kisa + '</span></div><div><b>Adayın sonradan eklediği bilgi, ' + tarih(e.zaman, false) + ':</b> ' + kapat(tam ? e.metin : IZA.gizleme.gizle(e.metin, b.kimlik).metin) + '</div></li>';
    })).join('') + '</ol>';
  }
  function olcutListesi(okuma, aciklama, yalnizGerekli) {
    return '<ul class="olcutler">' + okuma.olcutler.filter(function (o) { return !yalnizGerekli || o.gerekli; }).map(function (o) {
      const t = IZA.sozluk.olcut(o.id);
      return '<li><span>' + kac(t.ad) + (t.ek ? ' (' + t.ek + ')' : '') + (o.gerekli ? '' : ' <span class="ipucu">olursa iyi</span>') + '</span>' + isaret(o.durum) + (aciklama ? '<p class="aciklama">' + kac(aciklama(o)) + '</p>' : '') + '</li>';
    }).join('') + '</ul>';
  }
  function hata(liste) { return liste && liste.length ? '<div class="hata" role="alert">' + liste.map(function (x) { return '<p>' + (x.ifade ? '<b>"' + kac(x.ifade) + '"</b> kabul edilmiyor. ' : '') + x.neden + '</p>'; }).join('') + '</div>' : ''; }

  /* "Sırada ne var?" Her panelin başında durur: önce kişinin kendi işi, yoksa şu an sıranın kimde olduğu */
  function siradaki(D, r) {
    const l = IZA.gorev.liste(D, r), K = IZA.yonetisim.kisiler, baska = IZA.gorev.sirada(D).filter(function (x) { return x !== r; });
    return '<section class="sirada' + (l.length ? '' : ' bosta') + '"' + bag('sirada') + '><h2>' + (l.length ? 'Sizi bekleyen ' + (l.length > 1 ? l.length + ' iş' : 'iş') : 'Sizi bekleyen iş yok') + '</h2>' +
      (l.length ? '<ul>' + l.map(function (x) { return '<li><a href="#/' + x.yol + '"><span><b>' + x.baslik + '</b><small>' + x.alt + '</small></span>' + IZA.ikon('sag', 22) + '</a></li>'; }).join('') + '</ul>'
        : baska.length ? '<p>Şu an sırası gelen: ' + baska.map(function (x) { return '<a href="#/' + K[x].sayfa[0] + '" data-rol="' + x + '">' + (x === 'aday' ? 'Aday' : K[x].kisi + ', ' + K[x].rol) + '</a>'; }).join('; ') + '.</p>' : '') + '</section>';
  }
  function kopyala(id, ad) { return '<button type="button" class="dugme ikinci kucuk" data-is="kopyala:' + id + '">' + IZA.ikon('kopya', 18) + (ad || 'Kopyala') + '</button>'; }

  /* Ekip ekranı: önce seçili role bakar; rolün göremeyeceği bilgi hiç çizilmez.
     Kapalı kayıt, amacı yazılarak Aday Verisi Sahibi'nden istenebilir (K8). */
  function rol() { return ui.form.rol || 'model'; }
  function kapaliSayfa(D, id, r) {
    const Y = IZA.yonetisim, f = ui.form.erisim = ui.form.erisim || {}, benim = D.erisimler().filter(function (x) { return x.rol === r; }).slice().reverse();
    const gorenler = Object.keys(Y.ekip).filter(function (x) { return !(Y.ekip[x].kapali || []).includes(id); }).map(function (x) { return Y.ekip[x].ad; });
    return '<section class="kagit kapali-sayfa"' + bag('kapali-ekran') + '>' + IZA.ikon('kilit', 40) + '<h1>Bu sayfa rolünüze kapalı</h1><p>' + Y.ekran(id).ad + ' sayfasında adayların başvuruları tek tek görünür. ' + Y.ekip[r].ad + ' işini bu bilgi olmadan yapabilir.</p><p>Görebilenler: ' + gorenler.join(', ') + '. Bir başvuruyu görmeniz gerekiyorsa onlardan isteyin; açtıkları kayda geçer.</p></section>' +
      (r === 'sahip' ? '' : '<section class="kagit"' + bag('erisim-istek') + '><h2>Tek bir kayıt için erişim isteyin</h2><p>İsteğiniz Aday Verisi Sahibi Gülay Hanım\'a gider. İzin verirse yalnız o kayıt, bugün boyunca açılır.</p><form data-form-is="erisimIste"><div class="form-satir"><div class="alan-grup"><label class="alan" for="erisim-no">Aday numarası</label><input type="text" inputmode="numeric" id="erisim-no" data-form="erisim.no" value="' + kac(f.no || '') + '"></div><div class="alan-grup"><label class="alan" for="erisim-amac">Neden görmeniz gerekiyor?</label><input type="text" id="erisim-amac" data-form="erisim.amac" value="' + kac(f.amac || '') + '"></div></div>' + hata(ui.hata.erisim) + '<button class="dugme ikinci">' + IZA.ikon('sahip', 18) + 'Erişim iste</button></form>' +
        (benim.length ? '<ul class="isler">' + benim.map(function (x) { return '<li>' + (x.durum === 'verildi' ? '<a href="#/ekip-kayit/' + x.basvuru + '">' + x.no + '</a>' : '<b>' + x.no + '</b>') + ', ' + adayAdi(x.basvuru) + ': ' + (x.durum === 'bekliyor' ? 'Gülay Hanım\'ın yanıtı bekleniyor' : x.durum === 'verildi' ? 'izin verildi, kaydı açabilirsiniz' : 'reddedildi. "' + kac(x.yanit) + '"') + '</li>'; }).join('') + '</ul>' : '') + '</section>');
  }
  function ekipEkrani(id, ciz) {
    IZA.ekranlar[id] = function (D, no) {
      const r = rol(), kapali = (IZA.yonetisim.ekip[r].kapali || []).includes(id), gecici = kapali && no && D.erisimVar(r, no);
      if (kapali && !gecici) return kapaliSayfa(D, id, r);
      return (gecici ? '<div class="not"' + bag('erisim-istek') + '><p><b>Geçici erişim.</b> Aday Verisi Sahibi yalnız bu kaydı, bugün için açtı. Baktığınız kayda geçti.</p></div>' : '') + ciz(D, no);
    };
  }

  IZA.arayuz = { siradaki: siradaki, kopyala: kopyala, rol: rol, ekipEkrani: ekipEkrani, ui: ui, kac: kac, tarih: tarih, sayi: sayi, adayAdi: adayAdi, bag: bag, sistem: sistem, insan: insan, isaret: isaret, katman: katman, kunye: kunye, kapat: kapat, ozgecmis: ozgecmis, olcutListesi: olcutListesi, hata: hata, durumCip: durumCip, DURUM: DURUM };
  IZA.ekranlar = {}; IZA.eylemler = {};
  IZA.eylemler.kopyala = function (D, id) {
    const e = document.getElementById(id), sec = function () { if (e.select) { e.focus(); e.select(); } };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(e.value || e.textContent).catch(sec); else sec();
    return 'Metin kopyalandı.';
  };
  IZA.eylemler.erisimIste = function (D) {
    const f = ui.form.erisim || {}, r = D.erisimIste(rol(), 'B-' + String(f.no || '').replace(/\D/g, '').slice(-4).padStart(4, '0'), f.amac);
    if (!r.tamam) { ui.hata.erisim = r.sorunlar; return; } delete ui.hata.erisim; ui.form.erisim = {}; return 'İsteğiniz Gülay Hanım\'a gitti.';
  };
})(globalThis.IZA = globalThis.IZA || {});
