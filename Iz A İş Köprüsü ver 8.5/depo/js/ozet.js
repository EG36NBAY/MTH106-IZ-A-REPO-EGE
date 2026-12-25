/* ozet.js: beş cümlelik özet yazan TAKLİT dil modeli. Gerçek ürünün yerine şablon kullanır.
   Girdisi yalnız kimliği gizlenmiş metin ve okuma sonucudur; çıktısı grubu değiştirmez. */
(function (IZA) {
  'use strict';
  // Kanıtın geçtiği cümleyi, kimliği gizlenmiş metinden alır
  function cumlesi(b, gizli, k) {
    const c = IZA.gizleme.cumlelere(b.metin[k.satir]).find(function (x) { return x.includes(k.alinti); }) || k.alinti;
    const t = IZA.gizleme.gizle(c, b.kimlik).metin.trim().replace(/^(Beceriler|Not|Kurs): /, '').replace(/[.;]+$/, '');
    return t;
  }

  function yaz(b, okuma) {
    if (okuma.grup === 'okunamadi') return { cumleler: [], not: 'Dosya okunamadığı için özet yazılmadı.' };
    const g = IZA.gizleme.basvuru(b).satirlar, bul = function (id) { return okuma.olcutler.find(function (o) { return o.id === id; }); };
    const isler = g.map(function (s, i) { return { i: i, s: s, a: IZA.okuma.aralik(s) }; }).filter(function (x) { return /·/.test(x.s); });
    const son = isler[isler.length - 1], ay = IZA.okuma.toplamAy(isler.map(function (x) { return x.a; }).filter(Boolean));
    const c = [];
    if (son) c.push({ metin: 'Yaklaşık ' + (ay >= 12 ? Math.round(ay / 12) + ' yıl' : ay + ' ay') + ' iş geçmişi yazmış; son görevi ' + son.s.split('·')[1].split(',')[0].trim().toLocaleLowerCase('tr') + '.', satir: son.i });
    else c.push({ metin: 'İş geçmişi yazmamış.', satir: null });
    [['stok', 'Sipariş ya da stok takibi'], ['excel', 'Tablo ve rapor hazırlama'], ['iletisim', 'Müşteri ya da tedarikçiyle görüşme']].forEach(function (x) {
      const o = bul(x[0]), k = o.kanit[0];
      if (!k && o.dogrulayan) { c.push({ metin: x[1] + ': sistem bulamadı, ' + o.dogrulayan + ' özgeçmişe bakıp doğruladı.', satir: null }); return; }   // itiraz haklı bulundu, sözlük henüz değişmedi
      c.push({ metin: !k ? x[1] + ' hakkında bir ifade bulunamadı.'
        : x[1] + (o.durum === 'kismen' ? ' belirsiz' : '') + ': "' + (k.ek ? IZA.gizleme.gizle(k.alinti, b.kimlik).metin : cumlesi(b, g, k)) + '"' + (k.ek ? ' (adayın eklediği bilgi)' : o.ay ? ' (toplam ' + IZA.okuma.sure(o.ay) + ')' : '') + '.', satir: k && !k.ek ? k.satir : null });
    });
    const eksik = okuma.olcutler.filter(function (o) { return o.gerekli && o.durum !== 'var'; }).map(function (o) { return IZA.sozluk.olcut(o.id).kisa; });
    c.push({ metin: eksik.length ? 'Görüşmede sorulabilir: ' + eksik.join(', ') + '.' : 'Gerekli ölçütlerde açık soru görünmüyor.', satir: null });
    return { cumleler: c, not: null };
  }
  IZA.ozet = { yaz: yaz };
})(globalThis.IZA = globalThis.IZA || {});
