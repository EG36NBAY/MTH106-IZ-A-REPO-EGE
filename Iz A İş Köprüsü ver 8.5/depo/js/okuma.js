/* okuma.js: bir özgeçmişi ölçüt ölçüt okur ve başvuruyu bir gruba koyar.
   Bu "model" eğitilmemiştir; sabit kuraldır. Kişinin kim olduğuna bakmaz, yalnız metin satırlarını ve sözlüğü kullanır. */
(function (IZA) {
  'use strict';
  const M = IZA.metin, S = IZA.sozluk;
  const KURAL = 'kural-1', BUGUN = { yil: 2026, ay: 12 };

  const GRUPLAR = [
    { id: 'once', ad: 'Önce bakılacaklar', kural: 'Gerekli üç ölçütün hepsi özgeçmişte yazıyor.' },
    { id: 'emin', ad: 'Emin olamadıklarımız', kural: 'Hiçbir gerekli ölçüt eksik görünmüyor ama en az biri belirsiz.' },
    { id: 'kanit', ad: 'Kanıt bulamadıklarımız', kural: 'En az bir gerekli ölçüt için özgeçmişte bir şey bulamadık.' },
    { id: 'okunamadi', ad: 'Okuyamadıklarımız', kural: 'Dosya okunamadı; sistem hiçbir şey söyleyemiyor.' }
  ];

  // "04.2008 – 08.2014" → ay sayısı aralığı; "sürüyor" bugündür
  function aralik(satir) {
    const m = /^(\d{2})\.(\d{4})\s*[–-]\s*(?:(\d{2})\.(\d{4})|sürüyor)/.exec(satir);
    if (!m) return null;
    const bas = +m[2] * 12 + +m[1], bit = m[4] ? +m[4] * 12 + +m[3] : BUGUN.yil * 12 + BUGUN.ay;
    return bit >= bas ? [bas, bit] : null;
  }
  // Üst üste binen işler bir kez sayılır
  function toplamAy(araliklar) {
    const l = araliklar.slice().sort(function (a, b) { return a[0] - b[0]; }); let t = 0, son = -1;
    l.forEach(function (a) { const bas = Math.max(a[0], son + 1); if (a[1] >= bas) { t += a[1] - bas + 1; son = a[1]; } });
    return t;
  }
  function olumsuzMu(satir, yer) {
    return S.olumsuz.some(function (o) { const y = M.bul(satir, o); return y && y.cumle === yer.cumle; });
  }

  function olcutOku(o, satirlar, ifadeler) {
    const kanit = [], belirsiz = []; let reddetti = false;
    satirlar.forEach(function (x) {
      const ara = function (liste, hedef) {
        for (const terim of liste) {
          const y = M.bul(x.metin, terim);
          if (!y) continue;
          if (olumsuzMu(x.metin, y)) { reddetti = true; continue; }
          hedef.push({ satir: x.no, ek: x.ek, terim: terim, alinti: x.metin.slice(y.bas, y.bit), bas: y.bas, bit: y.bit, aralik: x.ek ? null : aralik(x.metin), is: !x.ek && /·/.test(x.metin) });
          return true;
        }
        return false;
      };
      ara(ifadeler.guclu, kanit) || ara(ifadeler.belirsiz, belirsiz);
    });
    const sonuc = { id: o.id, ad: o.ad, kisa: o.kisa, ek: o.ek, gerekli: o.gerekli, durum: 'yok', kanit: kanit };
    if (kanit.length && o.enAzAy) {
      sonuc.ay = toplamAy(kanit.map(function (k) { return k.aralik; }).filter(Boolean));
      const tarihsiz = kanit.some(function (k) { return !k.aralik; });
      if (sonuc.ay >= o.enAzAy) { sonuc.durum = 'var'; sonuc.neden = 'Toplam ' + sure(sonuc.ay) + '.'; }
      else if (tarihsiz) { sonuc.durum = 'kismen'; sonuc.neden = 'Bu işi yaptığı yazıyor ama ne kadar sürdüğü belli değil.'; }
      else { sonuc.durum = 'kismen'; sonuc.neden = 'Toplam ' + sure(sonuc.ay) + '; ilan en az ' + sure(o.enAzAy) + ' istiyor.'; }
    } else if (kanit.length) { sonuc.durum = 'var'; sonuc.neden = 'Özgeçmişte açıkça yazıyor.'; }
    else if (belirsiz.length) { sonuc.durum = 'kismen'; sonuc.kanit = belirsiz; sonuc.neden = 'İlgili bir söz var ama bu işi yaptığını açıkça söylemiyor.'; }
    else sonuc.neden = reddetti ? 'Aday bunu bilmediğini ya da yapmadığını yazmış.' : 'Bildiğimiz ifadelerden hiçbirini bulamadık.';
    return sonuc;
  }
  function sure(ay) {
    const y = Math.floor(ay / 12), a = ay % 12;
    return (y ? y + ' yıl' : '') + (y && a ? ' ' : '') + (a || !y ? a + ' ay' : '');
  }

  function grupla(olcutler) {
    const g = olcutler.filter(function (o) { return o.gerekli; });
    if (g.some(function (o) { return o.durum === 'okunamadi'; })) return 'okunamadi';
    if (g.some(function (o) { return o.durum === 'yok'; })) return 'kanit';
    if (g.some(function (o) { return o.durum === 'kismen'; })) return 'emin';
    return 'once';
  }

  /* b.ekler: adayın sonradan eklediği bilgiler. Her ek yalnız eklendiği ölçütte sayılır.
     paket: başka bir ilanın ölçütleri ve ifadeleri ("Kendi ilanınız"); verilmezse Karaçam ilanınınkiler kullanılır. */
  function oku(b, sozluk, paket) {
    const P = paket || { olcutler: S.olcutler, ifadeler: S.surumler[sozluk].ifadeler }, ifadeler = P.ifadeler, ekler = b.ekler || [];
    const satirlar = b.okunur ? b.metin.map(function (m, i) { return { no: i, metin: m }; }).filter(function (x) { return !IZA.gizleme || !IZA.gizleme.talimatMi(x.metin); }) : [];
    const olcutler = P.olcutler.map(function (o) {
      const kendi = ekler.filter(function (e) { return e.olcut === o.id; }).map(function (e) { return { no: null, ek: true, metin: e.metin }; });
      if (!b.okunur && !kendi.length) return { id: o.id, ad: o.ad, kisa: o.kisa, ek: o.ek, gerekli: o.gerekli, durum: 'okunamadi', kanit: [], neden: 'Dosya okunamadı; bu konuda bir şey söyleyemiyoruz.' };
      const s = olcutOku(o, satirlar.concat(kendi), ifadeler[o.id]);
      // Aday bir şey eklemiş ama sistem tanımıyorsa "yok" demeyiz; insana sorulur.
      if (kendi.length && s.durum === 'yok' && !/bilmediğini/.test(s.neden)) { s.durum = 'kismen'; s.neden = 'Aday bilgi ekledi; sistem ifadeyi tanımıyor, bir insan bakmalı.'; s.kanit = [{ satir: null, ek: true, terim: null, alinti: kendi[0].metin, bas: 0, bit: kendi[0].metin.length }]; }
      // Bir insan (itirazı inceleyen Model Sahibi) doğruladıysa sistemin sözü geçmez
      const d = (b.dogrulama || {})[o.id]; if (d && s.durum !== 'var') { s.durum = 'var'; s.dogrulayan = d.kim; s.neden = 'Sistem bulamamıştı; ' + d.kim + ' özgeçmişe bakıp doğruladı.'; }
      return s;
    });
    return { no: b.no, grup: grupla(olcutler), olcutler: olcutler, kural: KURAL, sozluk: sozluk, veri: IZA.veri ? IZA.veri.bilgi.surum : null,
      talimat: b.okunur && !!IZA.gizleme && b.metin.some(IZA.gizleme.talimatMi) };
  }
  IZA.okuma = { oku: oku, grupla: grupla, GRUPLAR: GRUPLAR, KURAL: KURAL, sure: sure, aralik: aralik, toplamAy: toplamAy,
    grup: function (id) { return GRUPLAR.find(function (g) { return g.id === id; }); } };
})(globalThis.IZA = globalThis.IZA || {});
