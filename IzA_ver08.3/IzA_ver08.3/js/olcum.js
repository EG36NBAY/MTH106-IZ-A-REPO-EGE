/* olcum.js: adillik, kayma ve veri kalitesi ölçümleri. Ölçüm gruplarını okuyan tek dosya budur. */
(function (IZA) {
  'use strict';
  const EN_AZ_GRUP = 20;                                  // daha küçük grubun oranı gösterilmez: hem yanıltır hem kişiyi ele verir

  function karsilastir(a, b) {                            // a: karşılaştırılan grup, b: ölçülen grup (H9 s.11)
    const oran = function (m) { const t = m.DP + m.YN + m.YP + m.DN; return { toplam: t, one: m.DP + m.YP, oneOran: (m.DP + m.YP) / t, uygun: m.DP + m.YN, yakalama: m.DP / (m.DP + m.YN), uygunOran: (m.DP + m.YN) / t }; };
    const x = oran(a), y = oran(b);
    return { a: x, b: y, etkiOrani: y.oneOran / x.oneOran, esitFirsat: y.yakalama - x.yakalama };
  }
  // grupOf(no) → 'once' | ...  ;  alan: 'cinsiyet' ya da 'yas'
  function tablo(nolar, grupOf, alan) {
    const t = {};
    nolar.forEach(function (no) {
      const o = IZA.olcumVerisi[no], d = o[alan]; if (!d) return;
      t[d] = t[d] || { DP: 0, YN: 0, YP: 0, DN: 0 };
      const one = grupOf(no) === 'once';
      t[d][o.gercek ? (one ? 'DP' : 'YN') : (one ? 'YP' : 'DN')]++;
    });
    return t;
  }
  function adillik(nolar, grupOf) {
    const c = tablo(nolar, grupOf, 'cinsiyet'), y = tablo(nolar, grupOf, 'yas');
    const beyan = nolar.filter(function (n) { return IZA.olcumVerisi[n].cinsiyet; }).length;
    return { cinsiyet: c, yas: y, kadinErkek: karsilastir(c.E, c.K), yas45: karsilastir(y['30–44'], y['45+']), beyan: beyan, toplam: nolar.length };
  }
  // Kayma: iki dağılımın farkı (H11 s.7). Oranlar sıfıra düşmesin diye alt sınır konur.
  function psi(ref, simdi) {
    const tr = ref.reduce(function (a, b) { return a + b; }, 0), ts = simdi.reduce(function (a, b) { return a + b; }, 0);
    return ref.reduce(function (t, r, i) { const p = Math.max(r / tr, 1e-4), q = Math.max(simdi[i] / ts, 1e-4); return t + (q - p) * Math.log(q / p); }, 0);
  }
  function turKaymasi(basvurular) {
    const ref = IZA.veri.bilgi.referans.tur, turler = Object.keys(ref), simdi = turler.map(function (t) { return basvurular.filter(function (b) { return b.tur === t; }).length; });
    return { turler: turler, ref: turler.map(function (t) { return ref[t]; }), simdi: simdi, psi: psi(turler.map(function (t) { return ref[t]; }), simdi) };
  }
  // Gizleme başarısı: üreticinin metne koyduğu izlerden kaçı kapandı?
  function gizlemeOlc(izler) {
    let toplam = 0; const kacan = [];
    IZA.veri.basvurular.forEach(function (b) {
      const iz = izler[b.no]; if (!iz) return;
      const m = IZA.gizleme.basvuru(b).satirlar.join('\n');
      iz.forEach(function (i) { toplam++; if (m.includes(i)) kacan.push({ no: b.no, iz: i }); });
    });
    return { toplam: toplam, kacan: kacan, oran: toplam ? 1 - kacan.length / toplam : 0 };
  }
  IZA.olcum = { karsilastir: karsilastir, adillik: adillik, psi: psi, turKaymasi: turKaymasi, gizlemeOlc: gizlemeOlc, EN_AZ_GRUP: EN_AZ_GRUP };
})(globalThis.IZA = globalThis.IZA || {});
