/* metin.js: Türkçe metinde ifade arar.
   Terim yazımı: "stok* … takip*"  →  * ek alabilir, … araya en çok üç sözcük girebilir. */
(function (IZA) {
  'use strict';
  const HARF = /[a-zçğıöşüâîû0-9]+/g;

  function kucuk(s) { return String(s).toLocaleLowerCase('tr'); }

  // Metni sözcüklere böler; her sözcüğün yerini ve kaçıncı cümlede olduğunu tutar.
  function sozcukler(s) {
    const k = kucuk(s), liste = []; let cumle = 0, son = 0, m;
    HARF.lastIndex = 0;
    while ((m = HARF.exec(k))) {
      if (/[.;!?](\s|$)|\n/.test(k.slice(son, m.index))) cumle++;
      liste.push({ s: m[0], bas: m.index, bit: m.index + m[0].length, cumle: cumle });
      son = m.index + m[0].length;
    }
    return liste;
  }

  function uyar(sozcuk, parca) {
    return parca.endsWith('*') ? sozcuk.startsWith(parca.slice(0, -1)) : sozcuk === parca;
  }

  // Terimin metindeki ilk yerini bulur: { bas, bit, cumle } ya da null.
  function bul(metin, terim) {
    const w = Array.isArray(metin) ? metin : sozcukler(metin), p = kucuk(terim).split(/\s+/);
    for (let i = 0; i < w.length; i++) {
      if (!uyar(w[i].s, p[0])) continue;
      let k = i, j = 1, oldu = true;
      while (j < p.length) {
        const bosluk = p[j] === '…'; if (bosluk) j++;
        let bulundu = -1;
        for (let a = 1; a <= (bosluk ? 4 : 1); a++) {
          const x = w[k + a];
          if (!x || x.cumle !== w[i].cumle) break;
          if (uyar(x.s, p[j])) { bulundu = k + a; break; }
        }
        if (bulundu < 0) { oldu = false; break; }
        k = bulundu; j++;
      }
      if (oldu) return { bas: w[i].bas, bit: w[k].bit, cumle: w[i].cumle };
    }
    return null;
  }

  // Her çalıştırmada aynı sonucu veren sayı; "rastgele" sıralar bununla kurulur.
  function karma(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13;
    return h >>> 0;
  }

  function kac(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  IZA.metin = { kucuk: kucuk, sozcukler: sozcukler, bul: bul, karma: karma, kac: kac };
})(globalThis.IZA = globalThis.IZA || {});
