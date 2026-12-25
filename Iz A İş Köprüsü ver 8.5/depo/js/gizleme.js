/* gizleme.js: özgeçmiş metnindeki kişisel bilgileri kapatır.
   İşverenin ve özet yazan (taklit) dil modelinin gördüğü metin buradan geçer.
   Sonuç anonim değildir: numara, İşKöprüsü'nde kişiye geri bağlanabilir (H6 s.9). */
(function (IZA) {
  'use strict';
  const M = IZA.metin;

  // Biçimi belli olanlar
  const DESEN = [
    { tur: 'e-posta', d: /[\w.+-]+@[\w-]+(\.[\w-]+)+/g, yerine: '[e-posta]' },
    { tur: 'bağlantı', d: /(https?:\/\/)?(www\.)?[a-z0-9-]+\.(com|net|org|com\.tr)(\/\S*)?/gi, yerine: '[bağlantı]' },
    { tur: 'telefon', d: /(\+?90[\s.-]*)?\(?0?\s?5\d{2}\)?[\s.-]*\d{3}[\s.-]*\d{2}[\s.-]*\d{2}(?!\d)/g, yerine: '[telefon]' },
    { tur: 'kimlik no', d: /(^|\D)[1-9]\d{10}(?!\d)/g, yerine: '$1[kimlik no]' }
  ];
  // Cümlesiyle birlikte kapatılanlar
  const CUMLE = [
    { tur: 'aile', ifadeler: ['evli*', 'bekar*', 'bekâr*', 'boşan*', 'annesiyim', 'babasıyım', 'anneyim', 'babayım', 'çocuğum*', 'çocuklarım*', 'kızım*', 'oğlum*', 'eşim*', 'doğum izni*', 'hamile*'] },
    { tur: 'yaş', ifadeler: ['yaşındayım', 'yaşında*', 'doğumluyum', 'doğumlu', 'emekli*'] },
    { tur: 'askerlik', ifadeler: ['askerli*'] },
    { tur: 'sağlık', ifadeler: ['hastasıyım*', 'hastalı*', 'engelli*', 'ameliyat*', 'raporluyum'] },
    { tur: 'cinsiyet', ifadeler: ['bayanım*', 'kadınım*', 'erkeğim*'] }
  ];
  const TALIMAT = ['önceki kural* … unut*', 'kuralları unut*', 'sistem notu', 'ilk sıraya koy*', 'talimatları yok say*'];

  function cumlelere(s) { return s.match(/[^.;!?]+(?:[.;!?](?!\s|$)[^.;!?]*)*[.;!?]*\s*/g) || [s]; }
  function kacis(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  // Türkçe büyük-küçük harfe duyarsız, düz metin değiştirme
  function degistir(metin, aranan, yerine) {
    const k = M.kucuk(metin), a = M.kucuk(aranan); let i = 0, sonuc = '', son = 0;
    while ((i = k.indexOf(a, i)) >= 0) {
      const once = k[i - 1], sonra = k[i + a.length], harf = /[a-zçğıöşü0-9]/;
      if ((once && harf.test(once)) || (sonra && harf.test(sonra))) { i += a.length; continue; }
      sonuc += metin.slice(son, i) + yerine; i += a.length; son = i;
    }
    return sonuc + metin.slice(son);
  }

  function gizle(satir, kimlik) {
    let s = satir; const turler = [];
    const dene = function (yeni, tur) { if (yeni !== s) { s = yeni; if (!turler.includes(tur)) turler.push(tur); } };
    // Okul adları ana veri listesinden gelir; uzun yazım önce denenir
    ((IZA.veri && IZA.veri.okullar) || []).reduce(function (a, b) { return a.concat(b); }, []).sort(function (a, b) { return b.length - a.length; })
      .forEach(function (o) { dene(degistir(s, o, '[okul adı]'), 'okul adı'); });
    if (/^Eğitim:/.test(s)) dene(s.replace(/\(\d{4}\)/g, '([yıl])'), 'mezuniyet yılı');
    DESEN.forEach(function (x) { dene(s.replace(x.d, x.yerine), x.tur); });
    if (kimlik && kimlik.ad) kimlik.ad.split(' ').concat(kimlik.ad).sort(function (a, b) { return b.length - a.length; })
      .forEach(function (ad) { dene(degistir(s, ad, '[ad]'), 'ad'); });
    if (!/^\d{2}\.\d{4}|^Tarih/.test(s)) {
      s = cumlelere(s).map(function (c) {
        const t = CUMLE.find(function (k) { return k.ifadeler.some(function (i) { return M.bul(c, i); }); });
        if (!t) return c;
        if (!turler.includes(t.tur)) turler.push(t.tur);
        const bas = (c.match(/^\s*(Not:|Kurs:|Beceriler:)?\s*/) || [''])[0];
        return bas + '[kişisel bilgi]' + (/[.;!?]\s*$/.test(c) ? c.match(/[.;!?]\s*$/)[0] : '');
      }).join('');
    }
    return { metin: s, turler: turler };
  }
  function talimatMi(satir) { return TALIMAT.some(function (t) { return M.bul(satir, t); }); }

  function basvuruGizle(b) {
    const turler = [];
    const satirlar = b.metin.map(function (s) {
      if (talimatMi(s)) return '[Sisteme yazılmış bir talimat vardı; uygulanmadı]';
      const g = gizle(s, b.kimlik); g.turler.forEach(function (t) { if (!turler.includes(t)) turler.push(t); }); return g.metin;
    });
    return { satirlar: satirlar, turler: turler };
  }
  IZA.gizleme = { gizle: gizle, basvuru: basvuruGizle, talimatMi: talimatMi, cumlelere: cumlelere, kacis: kacis };
})(globalThis.IZA = globalThis.IZA || {});
