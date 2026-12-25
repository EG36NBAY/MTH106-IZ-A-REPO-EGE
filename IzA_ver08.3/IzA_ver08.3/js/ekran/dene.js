/* dene.js: kuralları elle denemek için sayfa. Bir metin yazın, sistemin ne yaptığını görün. */
(function (IZA) {
  'use strict';
  const kac = IZA.metin.kac;
  const ORNEK = '03.2019 – 06.2023 · Depo görevlisi, Örnek Gıda. Günlük stok takibi yaptım. Müşterilerle telefonda görüştüm.\nBeceriler: MS Office. Excel öğrenmek istiyorum.\nEğitim: İşletme, METU (2016)\nNot: Bekârım. 0500 000 12 34';
  function ciz(D) {
    const g = D.gruplar();
    return '<h1>Kuralları dene</h1><p>Sistem eğitilmiş bir model değil, sabit kurallardır. Bütün başvurular uydurmadır.</p>' +
      '<section class="kagit"><h2>' + D.aktifler().length + ' başvuru nasıl gruplandı?</h2><ul>' + IZA.okuma.GRUPLAR.map(function (x) { return '<li><b>' + x.ad + ': ' + g[x.id].length + '</b>. ' + x.kural + '</li>'; }).join('') + '</ul></section>' +
      '<section class="kagit"><h2><label for="d-ozgecmis">Bir özgeçmiş yazın</label></h2><p class="ipucu">Her satır ayrı okunur. Gerçek başvurular burada açılmaz; onları yalnız yetkili roller görür ve her açılış kayda geçer.</p><textarea id="d-ozgecmis" rows="5">' + kac(ORNEK) + '</textarea> <button class="dugme kucuk" style="margin-top:8px" data-dene="oku">Oku</button><div id="d-oku"></div></section>' +
      '<section class="kagit"><h2><label for="d-ilan">İlan ifadesi</label></h2><textarea id="d-ilan" rows="3">' + kac('Genç ve dinamik ekibimize, askerliğini tamamlamış, SQL raporlaması bilen arkadaş arıyoruz.') + '</textarea><button class="dugme kucuk" style="margin-top:8px" data-dene="ilan">Kontrol et</button><div id="d-ilan-s"></div></section>' +
      '<section class="kagit"><h2><label for="d-ger">Olumsuz karar gerekçesi</label></h2><textarea id="d-ger" rows="2">Yaşı bu tempo için büyük</textarea><button class="dugme kucuk" style="margin-top:8px" data-dene="ger">Kontrol et</button><div id="d-ger-s"></div></section>' +
      '<section class="kagit"><h2><label for="d-giz">Kişisel bilgi gizleme</label></h2><textarea id="d-giz" rows="2">43 yaşındayım. Bana 0500 000 12 34 numarasından ulaşın. Sağlık sektöründe çalıştım.</textarea><button class="dugme kucuk" style="margin-top:8px" data-dene="giz">Gizle</button><div id="d-giz-s"></div></section>';
  }
  function bagla(kok, D) {
    const al = function (i) { return kok.querySelector('#' + i); }, liste = function (l) { return l.length ? '<ul><li>' + l.join('</li><li>') + '</li></ul>' : '<p>Sorun bulunamadı.</p>'; };
    kok.addEventListener('click', function (o) {
      const ne = o.target.dataset && o.target.dataset.dene; if (!ne) return;
      if (ne === 'ilan') al('d-ilan-s').innerHTML = liste(IZA.ifade.ilan(al('d-ilan').value).map(function (x) { return '<b>' + kac(x.ifade) + '</b> (' + x.konu + '): ' + x.neden; }));
      if (ne === 'ger') al('d-ger-s').innerHTML = liste(IZA.ifade.gerekce(al('d-ger').value).sorunlar.map(function (x) { return '<b>' + kac(x.ifade || x.konu) + '</b>: ' + x.neden; }));
      if (ne === 'giz') al('d-giz-s').innerHTML = '<p>' + IZA.arayuz.kapat(IZA.gizleme.gizle(al('d-giz').value, null).metin) + '</p>';
      if (ne === 'oku') {
        const satirlar = al('d-ozgecmis').value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
        if (!satirlar.length) { al('d-oku').innerHTML = '<p>Önce en az bir satır yazın.</p>'; return; }
        const b = { no: 'deneme', okunur: true, tur: 'Form', metin: satirlar, kimlik: { ad: '' } }, s = IZA.okuma.oku(b, D.s.sozluk), z = IZA.ozet.yaz(b, s);
        al('d-oku').innerHTML = '<p><b>' + IZA.okuma.grup(s.grup).ad + '</b> · ' + s.kural + ', ' + s.sozluk + ', ' + s.veri + '</p>' +
          liste(s.olcutler.map(function (x) { return '<b>' + x.ad + ': ' + { var: 'yazıyor', kismen: 'emin değiliz', yok: 'bulamadık', okunamadi: 'okunamadı' }[x.durum] + '</b>. ' + x.neden + (x.kanit[0] ? ' "' + kac(x.kanit[0].alinti) + '"' : ''); })) +
          '<h3>Kimliği gizlenmiş metin</h3><p class="belge">' + (b.okunur ? IZA.arayuz.kapat(IZA.gizleme.basvuru(b).satirlar.join('\n')) : 'Okunamadı') + '</p><h3>Özet (taklit dil modeli)</h3><p>' + kac(z.cumleler.map(function (c) { return c.metin; }).join(' ') || z.not) + '</p>';
      }
    });
  }
  IZA.ekranDene = { ciz: ciz, bagla: bagla };
})(globalThis.IZA = globalThis.IZA || {});
