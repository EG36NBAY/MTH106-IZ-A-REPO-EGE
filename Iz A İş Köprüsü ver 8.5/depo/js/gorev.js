/* gorev.js: her kişinin önünde bekleyen işleri durumdan çıkarır. Kenar bölmesindeki sayılar ve "sıradaki iş" listeleri buradan gelir.
   Ayrı bir görev tablosu tutulmaz: iş, durum değişince kendiliğinden kapanır ve sahibi belirsiz iş oluşmaz. */
(function (IZA) {
  'use strict';
  const kisa = function (id) { return IZA.sozluk.olcut(id).kisa; }, no4 = function (no) { return no.slice(2); };

  // bilgi: okununca biten haber; değilse yapılana kadar durur
  function is(anahtar, baslik, alt, yol, bilgi) { return { anahtar: anahtar, baslik: baslik, alt: alt, yol: yol, bilgi: !!bilgi }; }

  // Açık bir ihlal kaydında bu role düşen adımlar
  function ihlalIsi(D, rol, adim) { const i = D.s.ihlal; return !i || i.bitti ? [] : Object.keys(adim).filter(function (a) { return !i.adim[a]; }).map(function (a) { return is(i.no + a, 'İhlal: ' + adim[a].toLocaleLowerCase('tr'), i.no + ', kurula en geç ' + i.son.slice(8, 10) + '.' + i.son.slice(5, 7) + ' ' + i.son.slice(11), 'sahip-gizlilik/ihlal'); }); }

  const KIM = {
    isveren: function (D) {
      const s = D.s, l = [], sorun = D.ilanSorunlari().length;
      if (s.kapandi) return l;
      if (sorun) l.push(is('ilan', 'İlanda ' + sorun + ' ifade düzelmeli', 'Düzelmeden sıralama açılmaz.', 'isveren-ilan'));
      else if (!s.acik) l.push(is('ac', 'Sıralamayı açabilirsiniz', 'İlanda sorunlu ifade kalmadı.', 'isveren-ilan'));
      else if (!Object.keys(s.goruldu).length) l.push(is('basla', 'Başvurulara bakmaya başlayın', D.aktifler().length.toLocaleString('tr') + ' başvuru sizi bekliyor.', 'isveren-liste'));
      D.itirazlar().forEach(function (i) {
        const k = D.karar(i.basvuru); if (i.durum !== 'hakli') return;
        if (k && k.sonuc !== 'ilerlet' && k.kayit.zaman < i.yanitZamani) l.push(is('yeniden-' + i.no, 'Aday ' + no4(i.basvuru) + ' için kararınıza yeniden bakın', i.olcut ? 'İtirazı haklı bulundu, okuma düzeldi.' : 'İtirazı haklı bulundu.', 'isveren-aday/' + i.basvuru));
        else if (!k && i.konu === 'insan') l.push(is('insan-' + i.no, 'Aday ' + no4(i.basvuru) + ' bir insanın bakmasını istiyor', 'Kararınızı önerimize bakmadan da verebilirsiniz.', 'isveren-aday/' + i.basvuru));
      });
      return l;
    },
    aday: function (D) {
      const no = 'B-0417', l = [], k = D.karar(no), i = D.itiraz(no), o = D.s.acik || k ? D.okuma(no) : null;
      if (k) l.push(is('karar-' + k.kayit.no, k.sonuc === 'ilerlet' ? 'Görüşmeye çağrıldınız' : k.sonuc === 'olumsuz' ? 'İşveren karar verdi, nedenini okuyun' : 'Bir insan baktı, kararı bekletiyor', 'Karaçam Mobilya', 'aday-durum', true));
      if (i && i.durum !== 'bekliyor') l.push(is('yanit-' + i.no, 'İtirazınız yanıtlandı', i.no, 'aday-itiraz', true));
      const eksik = o ? o.olcutler.filter(function (x) { return x.gerekli && x.durum !== 'var'; }) : [];
      if (eksik.length && !i && !(D.s.ekler[no] || []).length) l.push(is('eksik', 'Sistem bir bilginizi bulamadı', kisa(eksik[0].id) + ' için bakın: yazmış olabilirsiniz.', 'aday-okuma'));
      return l;
    },
    model: function (D) {
      const l = [], d = D.olayDosyasi(), s = D.s;
      D.itirazlar().forEach(function (i) { if (i.durum === 'bekliyor') l.push(is(i.no, 'Aday ' + no4(i.basvuru) + ' itiraz etti', IZA.durum.KONU[i.konu] + (i.olcut ? ' (' + kisa(i.olcut) + ')' : ''), 'ekip-itiraz')); });
      if (s.bekleyen) l.push(is('surum-' + s.bekleyen.ad, s.bekleyen.ad + ' yayımlanmayı bekliyor', 'Önce adillik ölçümüne bakın.', 'ekip-itiraz'));
      if (d && d.adim === 2) l.push(is('olay-2', 'Durdurma: etkiyi ölçün', d.no, 'ekip-durdur'));
      if (d && d.adim === 3 && !d.istek) l.push(is('olay-3', 'Durdurma: neyin düzeldiğini yazın', d.no, 'ekip-durdur'));
      if (d && d.adim === 4) l.push(is('olay-4', 'Durdurma: olayı bildirip kapatın', d.no, 'ekip-durdur'));
      return l;
    },
    sahip: function (D) {
      return D.erisimler().filter(function (x) { return x.durum === 'bekliyor'; }).map(function (x) { return is(x.no, 'Erişim isteği: ' + IZA.yonetisim.ekip[x.rol].ad, 'Aday ' + no4(x.basvuru) + ' için', 'sahip-panel'); })
        .concat(D.ustveriBekleyen().map(function (x) { return is(x.no, 'Yeni bir tanım onayınızı bekliyor', x.id, 'gozetmen-katalog'); }), ihlalIsi(D, 'sahip', { kurul: 'Kurula bildirin', aday: 'Etkilenen adaylara yazın' }));
    },
    teknik: function (D) {
      const s = D.s, h = s.hat, izin = Object.keys(s.izin || {}).map(function (k) { return s.izin[k].zaman; }).sort().slice(-1)[0], l = ihlalIsi(D, 'teknik', { durdur: 'Sızan yolu kapatın' });
      if (s.sozluk !== 'sözlük-1' && (!h || h.sozluk !== s.sozluk)) l.push(is('hat-' + s.sozluk, s.sozluk + ' yayında: hattı çalıştırıp doğrulayın', 'Kararı Model Sahibi verdi, uygulamak sizde.', 'teknik-panel'));
      else if (izin && (!h || h.zaman < izin)) l.push(is('hat-izin', 'Veri izni değişti: hattı çalıştırıp doğrulayın', 'Kararı Veri Sahibi verdi, uygulamak sizde.', 'teknik-panel'));
      return l;
    },
    risk: function (D) {
      const d = D.olayDosyasi(), b = D.s.bekleyen, l = ihlalIsi(D, 'risk', { kok: 'Kök nedeni yazın' });
      if (d && d.adim === 3 && d.istek) l.push(is('onay', 'Yeniden açma onayınızı bekliyor', d.no, 'ekip-durdur'));
      if (b && !b.gorus) l.push(is('gorus-' + b.ad, b.ad + ' için görüşünüz isteniyor', 'Yayımlanmadan önce adillik etkisine bakın.', 'ekip-itiraz'));
      return l;
    },
    gozetmen: function (D) { const o = D.s.oneri; return o && o.durum === 'gozetmende' ? [is('sozluk-' + o.itiraz, 'Sözlüğe yeni bir ifade hazırlayın', kisa(o.olcut) + ' için, ' + o.itiraz, 'ekip-itiraz')] : []; },
    denetci: function (D) { const k = (D.s.kayitlar || []).slice(-1)[0]; return k ? [is('kayit-' + k.no, 'Yeni karar kaydı: ' + k.no, 'Aday ' + no4(k.basvuru) + ', ' + k.insanKarari.toLocaleLowerCase('tr'), 'ekip-kayit', true)] : []; },
    // Kendi ilanınız: iş, seçili ilanın durumundan çıkar
    kendi: function (D) {
      const T = IZA.atolye, il = T.secili(D), l = []; if (!il) return l; const o = il.oneriler.filter(function (x) { return x.durum === 'bekliyor'; }).length;
      if (il.durum === 'taslak') { const e = T.engeller(il).length; l.push(e ? is('k-engel' + il.id, 'İlanda ' + e + ' şey düzelmeli', il.firma + ', ' + il.baslik, 'kendi-ilan') : is('k-yayin' + il.id, 'İlanı yayımlayabilirsiniz', il.firma + ', ' + il.baslik, 'kendi-ilan')); }
      if (o) l.push(is('k-oneri' + il.id + o, o + ' ifade onayınızı bekliyor', 'Derya Hanım önerdi', 'kendi-sonuc/onay')); return l;
    },
    ik: function (D) {
      const T = IZA.atolye, il = T.secili(D), l = []; if (!il || il.durum !== 'acik') return l; const i = il.itirazlar.filter(function (x) { return x.durum === 'bekliyor' && !il.oneriler.some(function (o) { return o.itiraz === x.id && o.durum === 'bekliyor'; }); }).length, y = il.basvurular.filter(function (b) { return !il.goruldu[b.no]; }).length;
      if (i) l.push(is('k-itiraz' + il.id + i, i + ' itiraz yanıt bekliyor', il.firma, 'ik-sozluk/itiraz')); if (y) l.push(is('k-yeni' + il.id + y, y + ' yeni başvuru geldi', il.firma, 'ik-masa')); else if (!Object.keys(il.goruldu).length) l.push(is('k-basla' + il.id, 'Başvurulara bakmaya başlayın', il.firma + ', ' + il.baslik, 'ik-masa')); return l;
    },
    basvuran: function (D) {
      const il = IZA.atolye.secili(D), l = []; if (!il) return l;
      il.basvurular.forEach(function (b) { const k = il.kararlar[b.no]; if (k) l.push(is('k-karar' + il.id + b.no + k.zaman, 'Başvurunuza karar verildi', b.no + ', ' + il.firma, 'basvuran-durum/' + b.no, true)); });
      il.itirazlar.forEach(function (t) { if (t.durum !== 'bekliyor') l.push(is('k-yanit' + il.id + t.id, 'İtirazınız yanıtlandı', t.no + ', ' + il.firma, 'basvuran-durum/' + t.no, true)); }); return l;
    }
  };
  const KENDI = ['kendi', 'ik', 'basvuran'];

  // Erişim isteğinin yanıtı, isteyen kişiye haber olarak döner
  function yanitlar(D, rol) { return D.erisimler().filter(function (x) { return x.rol === rol && x.durum !== 'bekliyor'; }).map(function (x) { return is('erisim-' + x.no, 'Erişim isteğiniz ' + (x.durum === 'verildi' ? 'onaylandı' : 'reddedildi'), 'Aday ' + no4(x.basvuru) + ', ' + x.no, x.durum === 'verildi' ? 'ekip-kayit/' + x.basvuru : 'ekip-kayit', true); }); }
  function liste(D, rol) { const o = D.s.okunan || {}; return (KIM[rol] ? KIM[rol](D) : []).concat(yanitlar(D, rol)).filter(function (x) { return !x.bilgi || !o[rol + ':' + x.anahtar]; }); }
  // Kişi ilgili sayfayı açınca haber türündeki işler okundu sayılır
  function okundu(D, rol, sayfa) {
    liste(D, rol).forEach(function (x) { if (x.bilgi && x.yol.split('/')[0] === sayfa) { D.s.okunan = D.s.okunan || {}; D.s.okunan[rol + ':' + x.anahtar] = true; } });
  }
  // Önünde yapılacak iş duran kişiler; haberler sayılmaz
  function sirada(D) { return Object.keys(KIM).filter(function (r) { return !KENDI.includes(r) && liste(D, r).some(function (x) { return !x.bilgi; }); }); }
  // Bir işlemden önce ve sonra kimin önünde ne vardı? Aradaki fark, işin kime geçtiğini söyler
  function anahtarlar(D) { const a = {}; Object.keys(KIM).forEach(function (r) { a[r] = liste(D, r).map(function (x) { return x.anahtar; }); }); return a; }
  function devir(D, once, kendisi) { const y = anahtarlar(D); return Object.keys(y).filter(function (r) { return r !== kendisi && y[r].some(function (k) { return !once[r].includes(k); }); }); }
  IZA.gorev = { anahtarlar: anahtarlar, devir: devir, sirada: sirada, liste: liste, okundu: okundu };
})(globalThis.IZA = globalThis.IZA || {});
