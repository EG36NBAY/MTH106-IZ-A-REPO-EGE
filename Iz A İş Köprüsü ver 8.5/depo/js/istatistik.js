/* istatistik.js: kişilerin panellerindeki sayılar. Hepsi başvurulardan ve olay kaydından o anda hesaplanır;
   burada elle yazılmış hiçbir sonuç yoktur (karar U8). */
(function (IZA) {
  'use strict';
  const M = IZA.metin, TUR = ['PDF', 'Word', 'Form', 'Taranmış'], GEREKLI = IZA.sozluk.olcutler.filter(function (o) { return o.gerekli; }), GRUP = ['once', 'emin', 'kanit', 'okunamadi'];

  function gunler() {                                     // gelen bütün başvurular, gün gün (mükerrerler dahil)
    const l = {}, bas = new Date(IZA.veri.bilgi.ilkBasvuru + 'T12:00:00Z'), son = IZA.veri.bilgi.sonBasvuru;
    for (let t = bas; t.toISOString().slice(0, 10) <= son; t = new Date(+t + 864e5)) l[t.toISOString().slice(0, 10)] = 0;
    IZA.veri.basvurular.forEach(function (b) { l[b.tarih.slice(0, 10)]++; });
    return Object.keys(l).map(function (g) { return { gun: g, n: l[g] }; });
  }
  function turler() { return TUR.map(function (t) { return { tur: t, n: IZA.veri.basvurular.filter(function (b) { return b.tur === t; }).length }; }); }
  function olcutler(D, sozluk) {                          // her gerekli ölçüt kaç başvuruda hangi durumda?
    return GEREKLI.map(function (o) {
      const s = { id: o.id, ad: o.kisa, var: 0, kismen: 0, yok: 0, okunamadi: 0 };
      D.aktifler().forEach(function (n) { s[D.okuma(n, sozluk).olcutler.find(function (x) { return x.id === o.id; }).durum]++; });
      return s;
    });
  }
  function gruplar(D) {                                   // dört grup ve her gruptan kaçına bakıldığı
    const g = D.gruplar();
    return GRUP.map(function (id) { return { id: id, ad: IZA.okuma.grup(id).ad, n: g[id].length, bakilan: g[id].filter(function (n) { return D.s.goruldu[n]; }).length, karar: g[id].filter(function (n) { return D.karar(n); }).length }; });
  }
  function isveren(D) {
    const k = Object.keys(D.s.kararlar), say = function (s) { return k.filter(function (n) { return D.s.kararlar[n].sonuc === s; }).length; };
    return { toplam: D.aktifler().length, bakilan: Object.keys(D.s.goruldu).length, karar: k.length, ilerlet: say('ilerlet'), beklet: say('beklet'), olumsuz: say('olumsuz') };
  }

  /* Adillik (H9 s.9 ve s.11). b: ölçülen grup, a: karşılaştırılan grup */
  const ALAN = { cinsiyet: { a: ['E', 'Erkek adaylar', 'erkek adayların'], b: ['K', 'Kadın adaylar'] }, yas: { a: ['30–44', '30–44 yaş', '30–44 yaştakilerin'], b: ['45+', '45 yaş ve üstü'] } };
  function oranlar(m) {
    const t = m.DP + m.YN + m.YP + m.DN;
    return { toplam: t, one: (m.DP + m.YP) / t, yakalama: m.DP / (m.DP + m.YN), yanlisOne: m.YP / (m.YP + m.DN), dogruluk: (m.DP + m.DN) / t, uygun: (m.DP + m.YN) / t };
  }
  function adillik(D, alan, sozluk) {
    const t = D.adillik(sozluk)[alan], A = ALAN[alan], a = { ad: A.a[1], nin: A.a[2], m: t[A.a[0]] }, b = { ad: A.b[1], m: t[A.b[0]] };
    a.o = oranlar(a.m); b.o = oranlar(b.m);
    return { a: a, b: b, esitlik: b.o.one - a.o.one, etki: b.o.one / a.o.one, firsat: b.o.yakalama - a.o.yakalama };
  }
  // Her günün sonunda o ana kadar gelen başvurularla etki oranı
  function oranGunleri(D, sozluk) {
    const k = { K: [0, 0], E: [0, 0] }, l = D.aktifler().map(function (n) { return [D.basvuru(n).tarih.slice(0, 10), n]; }).sort();
    return gunler().map(function (g) {
      while (l.length && l[0][0] <= g.gun) { const n = l.shift()[1], c = IZA.olcumVerisi[n].cinsiyet; if (c) { k[c][1]++; if (D.okuma(n, sozluk).grup === 'once') k[c][0]++; } }
      return { gun: g.gun, kadin: k.K[1], erkek: k.E[1], oran: k.E[0] && k.K[1] ? (k.K[0] / k.K[1]) / (k.E[0] / k.E[1]) : null };
    });
  }
  // Farkın kaynağı: uygun olduğu hâlde öne çıkmayanlarda hangi ölçüt "yazıyor" değil?
  function kaynak(D, alan, sozluk) {
    const A = ALAN[alan], say = function (deger) {
      const u = D.aktifler().filter(function (n) { return IZA.olcumVerisi[n][alan] === deger && IZA.olcumVerisi[n].gercek; }), k = u.map(function (n) { return D.okuma(n, sozluk); }).filter(function (o) { return o.grup !== 'once'; }), dosya = k.filter(function (o) { return o.grup === 'okunamadi'; }).length;
      return { uygun: u.length, kacan: k.length, dosya: dosya, olcut: GEREKLI.map(function (g) { return k.filter(function (o) { return o.grup !== 'okunamadi' && o.olcutler.find(function (x) { return x.id === g.id; }).durum !== 'var'; }).length; }) };
    };
    const a = say(A.a[0]), b = say(A.b[0]);
    const satir = GEREKLI.map(function (g, i) { return { id: g.id, ad: g.kisa, a: a.olcut[i], b: b.olcut[i] }; }).concat({ id: 'dosya', ad: 'Dosya okunamadı', a: a.dosya, b: b.dosya });
    return { a: a, b: b, satir: satir, enBuyuk: satir.slice().sort(function (x, y) { return (y.b / b.uygun - y.a / a.uygun) - (x.b / b.uygun - x.a / a.uygun); })[0] };
  }

  /* Tanınmayan ifadeler: ölçütü bulamadığımız özgeçmişlerin kurs ve beceri satırlarında sık geçen, sözlükte olmayan ikililer.
     Kimliği gizlenmiş metinle çalışır; kimin yazdığını döndürmez. */
  function radar(D, olcut, sozluk) {
    const say = {}; let bakilan = 0;
    D.aktifler().forEach(function (n) {
      const b = D.basvuru(n); if (!b.okunur) return;
      const o = D.okuma(n, sozluk); if (o.olcutler.find(function (x) { return x.id === olcut; }).durum !== 'yok') return;
      bakilan++; const bu = new Set();
      IZA.gizleme.basvuru(b).satirlar.forEach(function (s, i) {
        if (!/^(Kurs|Beceriler):/.test(s) || o.olcutler.some(function (x) { return x.kanit.some(function (k) { return k.satir === i; }); })) return;
        const w = M.sozcukler(s.replace(/^[^:]+:/, '')).filter(function (x) { return !/^\d+$/.test(x.s) && !/^(kurs|bitir|sertifika|saat|eğitim$|merkez)/.test(x.s); });
        for (let j = 0; j + 1 < w.length; j++) if (w[j].cumle === w[j + 1].cumle && w[j].s.length > 3 && w[j + 1].s.length > 3 && w[j + 1].bas - w[j].bit === 1) bu.add(w[j].s + ' ' + w[j + 1].s);
      });
      bu.forEach(function (t) { say[t] = (say[t] || 0) + 1; });
    });
    return { bakilan: bakilan, liste: Object.keys(say).filter(function (t) { return say[t] > 2; }).map(function (t) { return { ifade: t, n: say[t] }; }).sort(function (x, y) { return y.n - x.n || (x.ifade < y.ifade ? -1 : 1); }).slice(0, 6) };
  }
  function kapatilan() {                                  // gizleme hangi türden bilgiyi kaç başvuruda kapattı?
    const t = {}; let talimat = 0;
    IZA.veri.basvurular.forEach(function (b) { IZA.gizleme.basvuru(b).turler.forEach(function (x) { t[x] = (t[x] || 0) + 1; }); if (b.metin.some(IZA.gizleme.talimatMi)) talimat++; });
    return { tur: Object.keys(t).map(function (x) { return { ad: x, n: t[x] }; }).sort(function (x, y) { return y.n - x.n; }), talimat: talimat };
  }
  // İnsanın kararı ile sistemin grubu yan yana
  function uyum(D) {
    const t = {}; GRUP.forEach(function (g) { t[g] = { ilerlet: 0, beklet: 0, olumsuz: 0 }; });
    Object.keys(D.s.kararlar).forEach(function (n) { const k = D.s.kararlar[n]; t[k.kayit.grup][k.sonuc]++; });
    return t;
  }

  /* Örneklem ne kadar güçlü? Geride kalan N kişinin u tanesi uygunsa k kişiye bakınca en az birine rastlama olasılığı */
  function orneklemGucu(D) {
    const geri = D.aktifler().filter(function (n) { return D.okuma(n).grup !== 'once'; }), u = geri.filter(function (n) { return IZA.olcumVerisi[n].gercek; }).length, N = geri.length;
    const olasilik = function (k) { let p = 1; for (let i = 0; i < k; i++) p *= (N - u - i) / (N - i); return 1 - p; };
    return { N: N, u: u, olasilik: olasilik, gereken: function (h) { let n = 1; while (olasilik(n) < h) n++; return n; } };
  }

  /* Veri hattı: her adım gerçekten çalışır, süresi ölçülür. adimda(i, sonuc) her adımdan sonra çağrılır. */
  const HAT = [
    { id: 'alim', ad: 'Alım', ne: 'Başvurular gelir, sürüm verilir', dosya: 'veri/basvurular.js' },
    { id: 'tekil', ad: 'Tekilleştirme', ne: 'Aynı kişinin eski başvurusu birleşir', dosya: 'js/durum.js' },
    { id: 'dosya', ad: 'Dosya okuma', ne: 'Okunamayan dosya ayrılır, elenmez', dosya: 'js/okuma.js' },
    { id: 'gizle', ad: 'Gizleme', ne: 'Kişisel bilgi kapanır', dosya: 'js/gizleme.js' },
    { id: 'oku', ad: 'Okuma', ne: 'Ölçütler sözlükle aranır', dosya: 'js/okuma.js' },
    { id: 'grupla', ad: 'Gruplama', ne: 'Dört gruptan birine girer', dosya: 'js/okuma.js' },
    { id: 'yayin', ad: 'Yayın kapısı', ne: 'İzinler ve durum denetlenir', dosya: 'js/durum.js' }
  ];
  function saat() { return typeof performance !== 'undefined' ? performance.now() : Date.now(); }
  function hatAdimi(D, id, ara) {                         // ara: önceki adımın bıraktığı
    const hepsi = IZA.veri.basvurular, aktif = D.aktifler(), t = saat(); let r;
    if (id === 'alim') r = { giren: hepsi.length, cikan: hepsi.length, not: turler().map(function (x) { return x.n + ' ' + x.tur; }).join(', ') };
    else if (id === 'tekil') r = { giren: hepsi.length, cikan: aktif.length, not: D.birlestirilen().length + ' eski başvuru, aynı ad ve telefonla gelen yenisiyle birleşti', kisa: D.birlestirilen().length + ' eski başvuru birleşti' };
    else if (id === 'dosya') { const o = aktif.filter(function (n) { return D.basvuru(n).okunur; }).length; r = { giren: aktif.length, cikan: aktif.length, not: (aktif.length - o) + ' dosya okunamadı; ayrı grupta insanı bekliyor', kisa: (aktif.length - o) + ' dosya okunamadı, insana', uyari: true }; }
    else if (id === 'gizle') { let n = 0; aktif.forEach(function (x) { n += IZA.gizleme.basvuru(D.basvuru(x)).turler.length; }); r = { giren: aktif.length, cikan: aktif.length, not: n + ' yerde kişisel bilgi kapandı' }; }
    else if (id === 'oku') { ara.okuma = aktif.map(function (x) { return IZA.okuma.oku(D.basvuru(x), D.s.sozluk); }); r = { giren: aktif.length, cikan: aktif.length, not: IZA.okuma.KURAL + ' ve ' + D.s.sozluk + ' ile okundu' }; }
    else if (id === 'grupla') { ara.grup = {}; (ara.okuma || aktif.map(function (x) { return D.okuma(x); })).forEach(function (o) { ara.grup[o.grup] = (ara.grup[o.grup] || 0) + 1; }); r = { giren: aktif.length, cikan: aktif.length, not: GRUP.map(function (g) { return ara.grup[g] + ' ' + IZA.okuma.grup(g).ad.toLocaleLowerCase('tr'); }).join(', '), kisa: GRUP.map(function (g) { return g + ' ' + ara.grup[g]; }).join(', ') }; }
    else { const k = kapi(D); r = { giren: aktif.length, cikan: k.length ? 0 : aktif.length, not: k.length ? k.join(' ') : 'Sıralama işverenin ekranında', dur: !!k.length }; }
    r.ms = saat() - t; r.id = id; return r;
  }
  function kapi(D) {                                      // yayını tutan nedenler; boşsa kapı açık
    const s = D.s, l = [], n = D.ilanSorunlari().length;
    if (!D.izinVar('siralama')) l.push('Veri Sahibi izni kaldırdı.');
    if (n) l.push('İlanda ' + n + ' ayrımcı ifade var.');
    if (!s.acik && !n) l.push('İşveren sıralamayı henüz açmadı.');
    if (D.durduMu()) l.push('Model Sahibi sıralamayı durdurdu.');
    if (s.kapandi) l.push('İlan kapandı.');
    return l;
  }
  function hat(D) { const ara = {}; return HAT.map(function (x) { return hatAdimi(D, x.id, ara); }); }

  /* Denetim: kayıtların kendisi üzerinde çalışan sorular. sonuc: tamam | sorun | bos (henüz denetlenecek kayıt yok) */
  function denetim(D) {
    const s = D.s, ks = s.kayitlar || [], ol = s.olaylar, say = function (tur, r) { return ol.filter(function (o) { return o.tur === tur && (!r || r.test(o.metin)); }); };
    const sor = function (soru, l, iyi, dayanak, yok) { const n = l.filter(iyi).length; return { soru: soru, toplam: l.length, tamam: n, sonuc: !l.length ? 'bos' : n === l.length ? 'tamam' : 'sorun', dayanak: dayanak, yok: yok }; };
    const surum = say('surum').map(function (o) { return [say('sozluk', /hazırladı/).filter(function (h) { return h.sira < o.sira; }).slice(-1)[0], o]; }), acma = say('acma').map(function (o) { return [say('olay', /yeniden açılmasını istedi/).filter(function (h) { return h.sira < o.sira; }).slice(-1)[0], o]; });
    return [
      sor('Her kararda kişi, zaman, kural, sözlük ve veri sürümü yazıyor mu?', ks, function (k) { return k.kim && k.zaman && k.kural && k.sozluk && k.veri; }, 'H10 s.8', 'Henüz karar yok'),
      sor('Her olumsuz kararın ölçütü ve gerekçesi var mı?', ks.filter(function (k) { return k.insanKarari === 'Olumsuz'; }), function (k) { return k.olcut && k.gerekce; }, 'K9', 'Henüz olumsuz karar yok'),
      sor('Karardan önce başvuru gerçekten açılmış mı?', ks, function (k) { return s.goruldu[k.basvuru] && s.goruldu[k.basvuru] <= k.zaman; }, 'K1', 'Henüz karar yok'),
      sor('Eski kararlar o günkü sürümle aynı sonucu veriyor mu?', ks, function (k) { return D.yenidenKur(k).grup === k.grup; }, 'H8 s.17', 'Henüz karar yok'),
      sor('Sözlüğü hazırlayan ile yayımlayan ayrı kişi mi?', surum, function (x) { return x[0] && x[0].kim !== x[1].kim; }, 'H6 s.7', 'Yeni sürüm yayımlanmadı'),
      sor('Yayımdan önce Risk ve Uyum\'a danışılmış mı?', surum, function (x) { return say('sozluk', /görüş yazdı/).some(function (g) { return x[0] && g.sira > x[0].sira && g.sira < x[1].sira; }); }, 'H5 s.10', 'Yeni sürüm yayımlanmadı'),
      sor('Açmayı isteyen ile onaylayan ayrı kişi mi?', acma, function (x) { return x[0] && x[0].kim !== x[1].kim; }, 'K12', 'Sistem hiç durdurulmadı'),
      sor('İtirazların hepsi süresinde mi?', D.itirazlar(), function (i) { return i.durum !== 'bekliyor' || D.GUN <= i.sonTarih; }, 'K10', 'Henüz itiraz yok'),
      sor('Olay kaydında silinmiş satır var mı?', ol, function (o, i) { return o.sira === i + 1; }, 'H6 s.8', 'Henüz olay yok')
    ];
  }

  IZA.istatistik = { gunler: gunler, turler: turler, olcutler: olcutler, gruplar: gruplar, isveren: isveren, adillik: adillik, oranGunleri: oranGunleri, kaynak: kaynak, radar: radar, kapatilan: kapatilan, uyum: uyum, HAT: HAT, hatAdimi: hatAdimi, orneklemGucu: orneklemGucu, kapi: kapi, hat: hat, denetim: denetim, GRUP: GRUP };
})(globalThis.IZA = globalThis.IZA || {});
