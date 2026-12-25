/* gosterge.js: yönetişim ekibinin izlediği göstergeler. Her birinin sınırı, aşılınca yapılacak iş ve tek hesap vereni vardır (H3 s.14). */
(function (IZA) {
  'use strict';
  const vir = function (n, k) { return n.toFixed(k === undefined ? 2 : k).replace('.', ','); }, yuz = function (n, k) { return '%' + vir(100 * n, k === undefined ? 1 : k); };

  // "%52'si", "%74'ü": iyelik eki sayının okunuşuna göre değişir
  function ek(s) {
    const r = String(s).replace(/\D+$/, ''), son = r.slice(-1), BIR = { 1: 'i', 2: 'si', 3: 'ü', 4: 'ü', 5: 'i', 6: 'sı', 7: 'si', 8: 'i', 9: 'u' }, ON = { 1: 'u', 2: 'si', 3: 'u', 4: 'ı', 5: 'si', 6: 'ı', 7: 'i', 8: 'i', 9: 'ı' };
    return son !== '0' ? BIR[son] : /,/.test(r) || r === '0' ? 'ı' : /00$/.test(r) ? 'ü' : ON[r.slice(-2, -1)];
  }
  const yuzEk = function (n, k) { const t = yuz(n, k); return t + '\'' + ek(t.slice(1)); };

  function cubuk(satirlar, enBuyuk, birim) {
    return '<div class="cubuklar">' + satirlar.map(function (s) { return '<div class="cb-ad">' + s[0] + '</div><div class="cb-yol"><span style="width:' + Math.max(1, 100 * s[1] / enBuyuk).toFixed(1) + '%"></span></div><div class="cb-sayi">' + (birim ? birim(s[1]) : s[1]) + '</div>'; }).join('') + '</div>';
  }
  function matris(ad, m) { return [ad, m.DP + m.YN + m.YP + m.DN, m.DP + m.YP, m.DP + m.YN, m.DP]; }
  // Dört ve daha çok sütunlu tablolar telefonda satır satır karta döner (css/yonetim.css); data-b sütunun adını taşır
  function tablo(basliklar, satirlar, kart) {
    const genis = kart || basliklar.length > 3, ad = basliklar.map(function (b) { return String(b).replace(/<[^>]+>/g, '').replace(/"/g, '&quot;'); }), R = function (r) { return genis ? ' role="' + r + '"' : ''; };
    return '<div class="tablo-kutu' + (genis ? ' genis' : '') + '" tabindex="0" role="group" aria-label="Tablo"><table' + R('table') + '><thead' + R('rowgroup') + '><tr' + R('row') + '>' + basliklar.map(function (b) { return b ? '<th scope="col"' + R('columnheader') + '>' + b + '</th>' : '<td' + R('cell') + '></td>'; }).join('') + '</tr></thead><tbody' + R('rowgroup') + '>' +
      satirlar.map(function (s) { return '<tr' + R('row') + '>' + s.map(function (h, i) { return i ? '<td' + R('cell') + (genis ? ' data-b="' + ad[i] + '"' : '') + '>' + h + '</td>' : '<th scope="row"' + R('rowheader') + '>' + h + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }

  function hepsi(D, sozluk) {
    const alt = D.esik('etki'), ust = 1 / alt, frk = D.esik('firsat'), okuEsik = 1 - D.esik('okunabilen') / 100, psiS = D.esik('psi');
    const n = D.aktifler(), a = D.adillik(sozluk), ke = a.kadinErkek, yy = a.yas45, k = IZA.olcum.turKaymasi(IZA.veri.basvurular), zaman = D.zaman(), l = [];
    const okunmayan = n.filter(function (x) { return !D.basvuru(x).okunur; }), yasOlcum = {};
    n.forEach(function (x) { const y = IZA.olcumVerisi[x].yas; if (!y) return; yasOlcum[y] = yasOlcum[y] || [0, 0]; yasOlcum[y][1]++; if (!D.basvuru(x).okunur) yasOlcum[y][0]++; });
    const karar = Object.keys(D.s.kararlar), beyanNotu = 'Cinsiyetini kendi isteğiyle yazan ' + a.beyan.toLocaleString('tr') + ' kişiyle ölçüldü (' + a.toplam.toLocaleString('tr') + ' kişiden). Yazmayanlar için bir şey söyleyemiyoruz.';

    l.push({ id: 'etki-cinsiyet', ad: 'Kadın ve erkek adaylar', durum: ke.etkiOrani < 0.7 ? 'alarm' : ke.etkiOrani < alt || ke.etkiOrani > ust ? 'incele' : 'iyi',
      cumle: ke.etkiOrani < alt ? 'Kadın adaylar, erkeklerin ' + vir(ke.etkiOrani) + ' katı oranında öne çıkıyor.' : 'Kadın ve erkek adaylar yakın oranlarda öne çıkıyor (' + vir(ke.etkiOrani) + ').', esik: 'En az ' + vir(alt),
      eylem: 'İncelemeyi başlat: hangi ölçütte fark var? 0,70\'in altına inerse durdurmayı değerlendir.', a: 'Risk ve Uyum', zaman: zaman, kaynak: 'H9 s.11 ve s.13',
      anlam: 'Sistem cinsiyete hiç bakmıyor. Fark yine de çıkıyorsa başka bir şey cinsiyetin izini taşıyordur. Bu sınır bir suçlama değil, incelemeyi başlatan bir alarmdır.',
      gorsel: cubuk([['Kadın', ke.b.oneOran], ['Erkek', ke.a.oneOran]], Math.max(ke.a.oneOran, ke.b.oneOran), yuz),
      nasil: '<p>Öne çıkma oranı = "önce bakılacaklar" grubuna giren ÷ o gruptaki herkes. Etki oranı = kadınların oranı ÷ erkeklerin oranı.</p><p>' + yuz(ke.b.oneOran) + ' ÷ ' + yuz(ke.a.oneOran) + ' = <b>' + vir(ke.etkiOrani) + '</b></p>' + tablo(['Grup', 'Başvuru', 'Öne çıkan'], [['Kadın', ke.b.toplam, ke.b.one], ['Erkek', ke.a.toplam, ke.a.one]]) + '<p>' + beyanNotu + '</p>' });
    l.push({ id: 'esit-firsat', ad: 'Uygun adayı bulma farkı', durum: Math.abs(ke.esitFirsat) > frk / 100 ? 'incele' : 'iyi',
      cumle: 'Uygun kadın adayların ' + yuzEk(ke.b.yakalama, 0) + ', uygun erkeklerin ' + yuzEk(ke.a.yakalama, 0) + ' öne çıkıyor.', esik: 'Fark en çok ' + frk + ' puan (varsayım)',
      eylem: 'Kaçırılan uygun adayların özgeçmişlerini örnekle oku, ortak ifadeyi bul.', a: 'Risk ve Uyum', zaman: zaman, kaynak: 'H9 s.11 ve s.13',
      anlam: 'Bu sayı yalnız sentetik veride hesaplanabildi, çünkü kimin gerçekten uygun olduğunu veriyi üretirken biz yazdık. Gerçek üründe iki kişinin birbirinden habersiz değerlendirdiği bir örneklem gerekir; o olmadan burada "ölçülmedi" yazar.',
      gorsel: cubuk([['Kadın', ke.b.yakalama], ['Erkek', ke.a.yakalama]], 1, function (x) { return yuz(x, 0); }),
      nasil: '<p>Yakalama oranı = öne çıkan uygun adaylar ÷ bütün uygun adaylar. Eşit fırsat farkı = kadınlarınki − erkeklerinki = <b>' + vir(100 * ke.esitFirsat, 1) + ' puan</b>.</p>' + tablo(['Grup', 'Başvuru', 'Öne çıkan', 'Gerçekten uygun', 'Uygun olup öne çıkan'], [matris('Kadın', a.cinsiyet.K), matris('Erkek', a.cinsiyet.E)]) + '<p>Uygun aday oranı iki grupta neredeyse aynı (' + yuz(ke.b.uygunOran) + ' ve ' + yuz(ke.a.uygunOran) + '). Yani fark adaylardan değil, sistemden geliyor.</p>' });
    l.push({ id: 'etki-yas', ad: '45 yaş ve üstü adaylar', durum: yy.etkiOrani < 0.7 ? 'alarm' : yy.etkiOrani < alt ? 'incele' : 'iyi', cumle: '45 yaş ve üstü adaylar, 30–44 yaştakilerin ' + vir(yy.etkiOrani) + ' katı oranında öne çıkıyor.', esik: 'En az ' + vir(alt),
      eylem: 'İncelemeyi başlat.', a: 'Risk ve Uyum', zaman: zaman, kaynak: 'H9 s.11', anlam: 'Oran iyi görünüyor, ama 45 yaş üstünün dosyaları daha sık okunamıyor. Okunamayan dosya göstergesine de bakın.',
      nasil: tablo(['Grup', 'Başvuru', 'Öne çıkan'], [['45 yaş ve üstü', yy.b.toplam, yy.b.one], ['30–44 yaş', yy.a.toplam, yy.a.one]]) + '<p>20 kişiden küçük gruplar gösterilmez; hem yanıltır hem kişiyi ele verir.</p>' });
    const oo = okunmayan.length / n.length;
    l.push({ id: 'okunamayan', ad: 'Okunamayan dosyalar', durum: oo > okuEsik ? 'incele' : 'iyi', cumle: 'Dosyaların ' + yuzEk(oo) + ' okunamadı. 45 yaş üstünde bu oran ' + yuz(yasOlcum['45+'][0] / yasOlcum['45+'][1]) + '.', esik: 'En çok ' + yuz(okuEsik, 0) + ' (varsayım)',
      eylem: 'Başvuru sayfasına "dosyanız okunamadı, form doldurun" uyarısı koy; o güne kadar hepsine insan baksın.', a: 'Aday Verisi Sahibi', zaman: zaman, kaynak: 'H3 s.8 ve s.14',
      anlam: 'Asıl soru "kaç dosya eksik?" değil, "kimin dosyası eksik?" Bu başvurular elenmiş sayılmıyor, ayrı bir grupta insanı bekliyor.',
      gorsel: cubuk(['18–29', '30–44', '45+'].map(function (y) { return [y + ' yaş', yasOlcum[y][0] / yasOlcum[y][1]]; }), 0.15, yuz),
      nasil: tablo(['Yaş grubu', 'Başvuru', 'Okunamayan'], ['18–29', '30–44', '45+'].map(function (y) { return [y, yasOlcum[y][1], yasOlcum[y][0]]; })) });
    l.push({ id: 'psi', ad: 'Başvuru biçimi değişti mi?', durum: k.psi > 0.25 ? 'alarm' : k.psi > psiS ? 'incele' : 'iyi', cumle: k.psi > psiS ? 'Kurallar yazıldığından beri form dolduranların payı arttı, PDF azaldı.' : 'Başvuru biçimleri, kurallar yazıldığındaki gibi.', esik: 'PSI en çok ' + vir(psiS) + '; şu an ' + vir(k.psi),
      eylem: '0,10–0,25: nedenini bul. 0,25 üstü: kuralları yeni başvurularla yeniden sına.', a: 'Model Sahibi', zaman: zaman, kaynak: 'H11 s.6 ve s.7',
      anlam: 'Buna veri kayması denir: sistem değişmese de gelen başvurular değişir. Kurallar PDF özgeçmişlere bakılarak yazıldıysa, kısa form yanıtlarında daha çok yanılabilir.',
      gorsel: cubuk(k.turler.map(function (t, i) { return [t, k.simdi[i] / k.simdi.reduce(function (x, y) { return x + y; }, 0)]; }), 0.7, yuz),
      nasil: '<p>PSI (popülasyon kararlılık endeksi) = her tür için (şimdiki pay − eski pay) × ln(şimdiki pay ÷ eski pay), toplamı.</p>' + tablo(['Dosya türü', 'Kurallar yazılırken', 'Şimdi', 'Katkı'], k.turler.map(function (t, i) { const p = k.ref[i] / k.ref.reduce(function (x, y) { return x + y; }, 0), q = k.simdi[i] / k.simdi.reduce(function (x, y) { return x + y; }, 0); return [t, yuz(p), yuz(q), vir((q - p) * Math.log(q / p), 3)]; })) + '<p>Toplam: <b>' + vir(k.psi, 3) + '</b>. Karşılaştırılan örnek: ' + IZA.veri.bilgi.referans.ad + '.</p>' });
    const go = IZA.gizlemeOlcumu;
    l.push({ id: 'gizleme', ad: 'Kişisel bilgiler kapanıyor mu?', durum: 1 - go.kacan / go.toplam >= 0.99 ? 'iyi' : 'alarm', cumle: 'Özgeçmişlerdeki ' + go.toplam.toLocaleString('tr') + ' kişisel bilgiden ' + (go.toplam - go.kacan).toLocaleString('tr') + ' tanesi kapandı.', esik: 'En az %99 (varsayım)',
      eylem: 'Özet üretimini durdur, kaçan biçimi kurala ekle.', a: 'Aday Verisi Sahibi', zaman: IZA.gizlemeOlcumu.tarih, kaynak: 'H6 s.9 ve s.14', anlam: 'Bu ölçüm kendi ürettiğimiz veriyle yapıldı, bu yüzden fazla iyimser. Yazıyla yazılmış telefon ve işyeri adları hâlâ kaçabilir.', nasil: '<p>Veriyi üretirken hangi satıra hangi kişisel bilgiyi koyduğumuzu kaydettik, sonra gizlenmiş metinde aynı bilgiyi aradık.</p>' });
    const uyum = karar.filter(function (x) { const g = D.s.kararlar[x].kayit.grup, c = D.s.kararlar[x].sonuc; return (g === 'once' && c === 'ilerlet') || (g === 'kanit' && c === 'olumsuz'); }).length;
    l.push({ id: 'oneriye-uyma', ad: 'İşveren öneriye körü körüne uyuyor mu?', durum: karar.length < 20 ? 'olculmedi' : uyum / karar.length > 0.95 ? 'incele' : 'iyi', cumle: karar.length < 20 ? 'Ölçülmedi: ' + karar.length + ' karar var, en az 20 karar gerekiyor.' : 'Kararların ' + yuzEk(uyum / karar.length, 0) + ' öneriyle aynı.', esik: '%95\'in altında (varsayım)',
      eylem: 'İşverene örnek başvurularla nasıl baktığını sor.', a: 'Model Sahibi', zaman: zaman, kaynak: 'H12 s.5 (md. 14)', anlam: 'Herkes öneriye uyuyorsa insan onayı kâğıt üstünde kalmış demektir.', nasil: '<p>Öneriyle aynı yöndeki karar sayısı ÷ bütün kararlar.</p>' });
    const son = IZA.veri.bilgi.sonBasvuru;
    l.push({ id: 'tazelik', ad: 'Veri güncel mi?', durum: 'iyi', cumle: 'Son başvuru 23 Aralık\'ta geldi, hepsi okundu.', esik: 'En çok 24 saat', eylem: 'Listeye "eski veri" uyarısı koy.', a: 'Aday Verisi Sahibi', zaman: zaman, kaynak: 'H3 s.13 ve s.14', anlam: 'Dokuz kişi iki kez başvurmuş; yalnız son başvuruları okunuyor.', nasil: '<p>Veri sürümü ' + IZA.veri.bilgi.surum + ', son kayıt ' + son + '. Mükerrer: ' + D.birlestirilen().length + ' ÷ ' + IZA.veri.bilgi.sayi + ' = ' + yuz(D.birlestirilen().length / IZA.veri.bilgi.sayi, 2) + '. Aynı ad ve telefon eşleştirilip birleştirilir.</p>' });
    return l;
  }
  IZA.gosterge = { hepsi: hepsi, cubuk: cubuk, tablo: tablo, vir: vir, yuz: yuz, ek: ek, yuzEk: yuzEk };
})(globalThis.IZA = globalThis.IZA || {});
