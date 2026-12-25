/* durum.js: uygulamada olan biten her şey. Ekranlar veriyi buradan okur, değişikliği buradaki işlevlerle yapar.
   Her işlem olay kaydına yazılır; olaylar silinmez, yalnız yenisi eklenir. */
(function (IZA) {
  'use strict';
  const M = IZA.metin, ES = IZA.esik;
  const ILAN_ILK = 'Karaçam Mobilya\'nın genç ve dinamik ekibine katılacak bir Sipariş ve Stok Sorumlusu arıyoruz.\n\nSiparişleri girecek, stoğu izleyecek, eksikleri zamanında bildireceksiniz.\n\nGerekli olanlar:\n• Sipariş ya da stok takibinde en az 2 yıl deneyim\n• Excel\'de tablo ve haftalık rapor hazırlayabilmek\n• Müşteri ve tedarikçilerle telefonda ve yazılı görüşebilmek\n• Erkek adaylar için askerliğini tamamlamış olmak\n\nOlursa iyi olur:\n• Stok ya da ön muhasebe programı kullanmış olmak\n• Temel İngilizce yazışma';
  const ILAN_TEMIZ = ILAN_ILK.replace('genç ve dinamik ekibine', 'ekibine').replace('\n• Erkek adaylar için askerliğini tamamlamış olmak', '');
  const KISI = { isveren: 'Tolga Bey (İşveren)', aday: 'Aday', sistem: 'Sistem', model: 'Selin Hanım (Model Sahibi)', risk: 'Kerem Bey (Risk ve Uyum)', gozetmen: 'Aylin Hanım (Veri Gözetmeni)', denetci: 'Murat Bey (Denetçi)', sahip: 'Gülay Hanım (Aday Verisi Sahibi)', teknik: 'Barış Bey (Teknik Ekip)' };
  // Verinin yapay zekada kullanım izinleri (H5 s.16): süresi ve sahibi vardır, izin yoksa hat çalışmaz
  const IZIN = { siralama: { ad: 'Ön sıralama', veri: 'İş geçmişi, kurs ve beceri satırları', gecerlilik: '2027-03-31' }, ozet: { ad: 'Özet yazan dil modeli', veri: 'Kimliği gizlenmiş özgeçmiş metni', gecerlilik: '2027-03-31' } };
  const SONUC = { ilerlet: 'Görüşmeye çağrıldı', beklet: 'Beklemede', olumsuz: 'Olumsuz' };
  const GUN = '2026-12-24';

  const basvuruHaritasi = {};
  IZA.veri.basvurular.forEach(function (b) { basvuruHaritasi[b.no] = b; });

  // Aynı ad ve telefonla yapılan başvurulardan sonuncusu geçerlidir (tek doğru kayıt, H2 s.11)
  const birlesen = {}, aktif = [];
  (function () {
    const son = {};
    IZA.veri.basvurular.forEach(function (b) { const a = M.kucuk(b.kimlik.ad) + '|' + b.kimlik.telefon; if (son[a]) birlesen[son[a]] = b.no; son[a] = b.no; });
    IZA.veri.basvurular.forEach(function (b) { if (!birlesen[b.no]) aktif.push(b.no); });
  })();

  // Resmî tatil listesi demo için yılbaşıyla sınırlıdır
  function isGunuEkle(gun, n) {
    const t = new Date(gun + 'T12:00:00Z');
    while (n > 0) { t.setUTCDate(t.getUTCDate() + 1); const g = t.getUTCDay(), iso = t.toISOString().slice(0, 10); if (g !== 0 && g !== 6 && iso !== '2027-01-01') n--; }
    return t.toISOString().slice(0, 10);
  }
  const KONU = { okuma: 'Özgeçmişim yanlış okundu', karar: 'İşverenin kararına katılmıyorum', insan: 'Başvuruma bir insan baksın' };

  function red(neden) { return { tamam: false, sorunlar: [{ neden: neden }] }; }
  function A3(g) { return aktif.length.toLocaleString('tr') + ' başvuru bu kurallarla okundu; ' + g.kanit.length + ' kişi "kanıt bulamadıklarımız" grubundaydı.'; }

  function yeni(kayitli) {
    const s = kayitli || { adim: 0, ilan: ILAN_ILK, acik: false, sozluk: 'sözlük-1', ekler: {}, kararlar: {}, goruldu: {}, olaylar: [], kayitNo: 0, kapandi: null, orneklem: null };
    let bellek = {};
    // Sözlük sürümleri kayıttan yeniden kurulur; ilk sürüm hep dosyadadır
    const SZ = IZA.sozluk; Object.keys(SZ.surumler).slice(1).forEach(function (k) { delete SZ.surumler[k]; });
    (s.sozlukler || []).forEach(function (x) { SZ.yeniSurum(x.eski, x.ekler, x.bilgi); });

    function zaman() { const t = 9 * 60 + s.adim * 3; return GUN + 'T' + String(Math.floor(t / 60) % 24).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); }
    function olay(tur, kim, metin, ek) { s.adim++; const o = Object.assign({ sira: s.olaylar.length + 1, zaman: zaman(), tur: tur, kim: kim, metin: metin }, ek || {}); s.olaylar.push(o); return o; }

    function basvuru(no) { const b = basvuruHaritasi[no]; return b ? Object.assign({}, b, { ekler: s.ekler[no] || [], dogrulama: (s.dogrulama || {})[no] }) : null; }
    function okuma(no, sozluk) {
      const sz = sozluk || s.sozluk, a = sz + '|' + no + '|' + JSON.stringify([s.ekler[no], (s.dogrulama || {})[no]]);
      return bellek[a] || (bellek[a] = IZA.okuma.oku(basvuru(no), sz));
    }
    function gruplar(sozluk) {
      const g = { once: [], emin: [], kanit: [], okunamadi: [] };
      aktif.forEach(function (no) { g[okuma(no, sozluk).grup].push(no); });
      // Grup içi sıra bir üstünlük değildir: her gün yeniden karıştırılır (U2)
      Object.keys(g).forEach(function (k) { g[k].sort(function (a, b) { return M.karma(a + GUN) - M.karma(b + GUN); }); });
      return g;
    }

    const D = {
      s: s, GUN: GUN, zaman: zaman, olay: olay, basvuru: basvuru, okuma: okuma, gruplar: gruplar, aktifler: function () { return aktif; },
      birlestirilen: function () { return Object.keys(birlesen); },
      olaylar: function (no) { return s.olaylar.filter(function (o) { return !no || o.no === no; }); },

      /* İlan */
      ilanSorunlari: function () { return IZA.ifade.ilan(s.ilan); },
      ilanDuzelt: function (metin) {
        s.ilan = metin; olay('ilan', KISI.isveren, 'İlan metnini değiştirdi.');
        if (s.acik && D.ilanSorunlari().length) { s.acik = false; olay('siralama', KISI.sistem, 'İlana sorunlu bir ifade eklendiği için sıralama kapandı.'); }
      },
      siralamayiAc: function () {
        const p = D.ilanSorunlari();
        if (p.length) return { tamam: false, neden: 'İlanda düzeltilmesi gereken ' + p.length + ' ifade var.' };
        if (!D.izinVar('siralama')) return { tamam: false, neden: 'Aday Verisi Sahibi bu verinin sıralamada kullanılmasına şu an izin vermiyor.' };
        s.acik = true; olay('siralama', KISI.isveren, 'Sıralamayı açtı.'); return { tamam: true };
      },

      /* Sınırlar: değeri yalnız sonucundan hesap veren değiştirir, nedeni ve eski değeri kayda geçer (U10) */
      esik: function (id) { const x = (s.esik || {})[id]; return x === undefined ? ES.bul(id).deger : x; },
      esikDegistir: function (rol, id, deger, gerekce) {
        const E = ES.bul(id), t = String(gerekce || '').trim(), v = Math.round(+deger / E.adim) * E.adim, y = +v.toFixed(2), eski = D.esik(id);
        if (rol !== E.a) return red('Bu sınırı yalnız ' + KISI[E.a] + ' değiştirir; sonucundan o hesap verir.');
        if (!(y >= E.alt && y <= E.ust)) return red('Bu sınır ' + E.bicim(E.alt) + ' ile ' + E.bicim(E.ust) + ' arasında olabilir.');
        if (y === eski) return red('Yeni değer eskisiyle aynı.');
        if (t.length < 15) return red('Neden değiştirdiğinizi bir cümleyle yazın; denetçi bunu okuyacak.');
        const o = olay('esik', KISI[rol], E.ad + ' sınırını değiştirdi: ' + E.bicim(eski) + ' → ' + E.bicim(y) + '. "' + t + '"');
        s.esik = s.esik || {}; s.esik[id] = y; s.esikGecmisi = (s.esikGecmisi || []).concat({ id: id, eski: eski, yeni: y, neden: t, kim: KISI[rol], zaman: o.zaman });
        if (id === 'orneklem' && !s.kapandi) s.orneklem = null;                    // işveren sayfayı açınca yeni sayıyla seçilir
        return { tamam: true, eski: eski, yeni: y };
      },

      /* Metadata: iş açıklamasını Veri Gözetmeni yazar, Veri Sahibi onaylayınca katalogda görünür (U11) */
      ustveri: function (id) { return ((s.ustveri || {})[id] || {}).metin || null; },
      ustveriBekleyen: function () { return (s.ustveriOneri || []).filter(function (x) { return x.durum === 'bekliyor'; }); },
      ustveriOner: function (rol, id, metin) {
        const t = String(metin || '').trim();
        if (rol !== 'gozetmen') return red('Açıklamayı Veri Gözetmeni yazar.');
        if (t.length < 20) return red('Açıklama çok kısa: her satır neyi anlatıyor, nereden geliyor?');
        if (D.ustveriBekleyen().some(function (x) { return x.id === id; })) return red('Bu kayıt için onay bekleyen bir öneriniz var.');
        const o = olay('ustveri', KISI.gozetmen, id + ' için yeni açıklama önerdi: "' + t + '"'); s.ustveriOneri = (s.ustveriOneri || []).concat({ no: 'UST-' + ((s.ustveriOneri || []).length + 1), id: id, metin: t, zaman: o.zaman, durum: 'bekliyor' }); return { tamam: true };
      },
      ustveriYanitla: function (rol, no, uygun, neden) {
        const x = D.ustveriBekleyen().find(function (y) { return y.no === no; }), t = String(neden || '').trim();
        if (rol !== 'sahip') return red('Tanımı yalnız Aday Verisi Sahibi onaylar.'); if (!x) return red('Bekleyen bir öneri yok.');
        if (!uygun && t.length < 10) return red('Neden onaylamadığınızı yazın; Veri Gözetmeni buna göre düzeltecek.');
        const o = olay('ustveri', KISI.sahip, x.id + ' açıklamasını ' + (uygun ? 'onayladı.' : 'geri çevirdi: "' + t + '"')); x.durum = uygun ? 'onaylandi' : 'reddedildi'; x.yanit = t;
        if (uygun) { s.ustveri = s.ustveri || {}; s.ustveri[x.id] = { metin: x.metin, zaman: o.zaman }; } return { tamam: true };
      },

      /* Canlıya alma kurulu: kararı Model Sahibi verir, koşulları yazılır (H13 s.9) */
      kurulKarari: function (rol, karar, kosul) {
        const t = String(kosul || '').trim(), AD = { evet: 'canlıya alınsın', kosullu: 'koşullu', hayir: 'canlıya alınmasın' };
        if (rol !== 'model') return red('Canlıya alma kararını Model Sahibi verir.'); if (!AD[karar]) return red('Bir karar seçin.');
        if (karar === 'evet' && IZA.model.kurul(D).some(function (x) { return x.hal === 'yok'; })) return red('Eksik (✗) maddeler varken "evet" denemez. "Koşullu" ya da "hayır" seçin.');
        if (karar !== 'evet' && t.length < 15) return red(karar === 'kosullu' ? 'Koşulları yazın: neler tamamlanınca canlıya alınır?' : 'Nedenini yazın.');
        const o = olay('kurul', KISI.model, 'Canlıya alma kararı: ' + AD[karar] + '.' + (t ? ' "' + t + '"' : '')); s.kurul = { karar: karar, ad: AD[karar], kosul: t, zaman: o.zaman }; return { tamam: true };
      },

      /* Kişisel veri ihlali: 72 saatlik süre, fark edildiği andan başlar (H6 s.12, s.19) */
      ihlalAc: function (rol, f) {
        if (rol !== 'sahip') return red('İhlal kaydını Aday Verisi Sahibi açar.'); if (s.ihlal && !s.ihlal.bitti) return red('Açık bir ihlal kaydı var (' + s.ihlal.no + ').');
        if (String((f || {}).ne || '').trim().length < 15) return red('Ne olduğunu bir cümleyle yazın.'); if (!(+f.kisi > 0)) return red('Yaklaşık kaç kişinin etkilendiğini yazın.');
        const o = olay('ihlal', KISI.sahip, 'Kişisel veri ihlali kaydı açtı: "' + f.ne.trim() + '", yaklaşık ' + (+f.kisi) + ' kişi.'), son = new Date(o.zaman + ':00Z'); son.setUTCHours(son.getUTCHours() + 72);
        s.ihlal = { no: 'IHL-2026-' + String(s.ihlalSayisi = (s.ihlalSayisi || 0) + 1).padStart(3, '0'), ne: f.ne.trim(), kisi: +f.kisi, ozel: !!f.ozel, zaman: o.zaman, son: son.toISOString().slice(0, 16), adim: {}, bitti: false }; return { tamam: true };
      },
      ihlalAdimi: function (rol, id) {
        const i = s.ihlal, S = { durdur: ['teknik', 'Sızan yolu kapattı.'], kurul: ['sahip', 'Kişisel Verileri Koruma Kuruluna bildirdi.'], aday: ['sahip', 'Etkilenen adaylara sade dille yazdı.'], kok: ['risk', 'Kök nedeni üç başlıkta yazdı: teknik, süreç, yönetişim.'] }[id];
        if (!i || i.bitti) return red('Açık bir ihlal kaydı yok.'); if (!S) return red('Böyle bir adım yok.'); if (rol !== S[0]) return red('Bu adım ' + KISI[S[0]] + ' tarafından yapılır.'); if (i.adim[id]) return red('Bu adım zaten yapıldı.');
        i.adim[id] = { kim: KISI[rol], zaman: olay('ihlal', KISI[rol], i.no + ': ' + S[1]).zaman }; if (Object.keys(i.adim).length === 4) i.bitti = true; return { tamam: true };
      },

      /* İşveren */
      gor: function (no) { if (!s.goruldu[no]) { const o = olay('goruntuleme', KISI.isveren, 'Başvuruyu açtı.', { no: no }); s.goruldu[no] = o.zaman; return true; } return false; },
      karar: function (no) { return s.kararlar[no] || null; },
      kararVer: function (no, k) {
        const o = okuma(no);
        if (!SONUC[k.sonuc]) return { tamam: false, sorunlar: [{ neden: 'Bir karar seçin.' }] };
        if (!s.goruldu[no]) return { tamam: false, sorunlar: [{ neden: 'Önce başvuruyu açın. Bakılmamış başvuruya karar verilemez.' }] };   // K1
        if (k.sonuc === 'olumsuz') {
          if (!k.olcut) return { tamam: false, sorunlar: [{ konu: 'ölçüt', neden: 'Kararın hangi ölçüte dayandığını seçin.' }] };
          const g = IZA.ifade.gerekce(k.gerekce); if (!g.tamam) return g;
        }
        const olayi = olay('karar', KISI.isveren, SONUC[k.sonuc] + (k.gerekce ? ': "' + k.gerekce + '"' : '.'), { no: no });
        s.kayitNo++;
        const kayit = { no: 'KRR-2026-' + String(s.kayitNo).padStart(4, '0'), basvuru: no, zaman: olayi.zaman, kural: o.kural, sozluk: o.sozluk, veri: o.veri,
          grup: o.grup, kuralMetni: IZA.okuma.grup(o.grup).kural,
          nedenler: o.olcutler.filter(function (x) { return x.gerekli; }).map(function (x) { return { olcut: x.id, durum: x.durum, neden: x.neden }; }),
          ekSayisi: (s.ekler[no] || []).length, insanKarari: SONUC[k.sonuc], olcut: k.olcut || null, gerekce: k.gerekce || '', kim: KISI.isveren, itiraz: 'yol açık' };
        olayi.kayit = kayit.no;
        s.kararlar[no] = { sonuc: k.sonuc, kayit: kayit };
        s.kayitlar = (s.kayitlar || []).concat(kayit);
        return { tamam: true, kayit: kayit };
      },
      kararGeriAl: function (no) { if (!s.kararlar[no]) return; const k = s.kararlar[no].kayit; delete s.kararlar[no]; olay('geri-alma', KISI.isveren, k.insanKarari + ' kararını geri aldı (' + k.no + ').', { no: no }); },

      /* Aday */
      ekle: function (no, olcut, metin) {
        const t = String(metin || '').trim();
        if (t.length < 10) return { tamam: false, sorunlar: [{ neden: 'Bir iki cümle yazın: nerede, ne yaptınız?' }] };
        const once = okuma(no), o = olay('duzeltme', KISI.aday, IZA.sozluk.olcut(olcut).kisa + ' için bilgi ekledi.', { no: no });
        s.ekler[no] = (s.ekler[no] || []).concat({ olcut: olcut, metin: t, zaman: o.zaman });
        const yeniOkuma = okuma(no); o.metin += ' Okuma yenilendi: ' + IZA.okuma.grup(once.grup).ad + ' → ' + IZA.okuma.grup(yeniOkuma.grup).ad + '.';
        return { tamam: true, durum: yeniOkuma.olcutler.find(function (x) { return x.id === olcut; }).durum };
      },
      ekSil: function (no, i) { const e = s.ekler[no][i]; s.ekler[no] = s.ekler[no].filter(function (x) { return x !== e; }); olay('duzeltme', KISI.aday, IZA.sozluk.olcut(e.olcut).kisa + ' için eklediği bilgiyi geri çekti.', { no: no }); },
      itiraz: function (no) { return (s.itirazlar || []).filter(function (x) { return x.basvuru === no; }).slice(-1)[0] || null; },
      itirazlar: function () { return s.itirazlar || []; },
      itirazEt: function (no, f) {
        const var1 = D.itiraz(no), k = s.kararlar[no], t = String(f.metin || '').trim();
        if (var1 && var1.durum === 'bekliyor') return { tamam: false, sorunlar: [{ neden: 'Bekleyen bir itirazınız var (' + var1.no + '). Yanıtlanınca yenisini açabilirsiniz.' }] };
        if (!KONU[f.konu]) return { tamam: false, sorunlar: [{ neden: 'Neye itiraz ettiğinizi seçin.' }] };
        if (f.konu === 'karar' && !(k && k.sonuc === 'olumsuz')) return { tamam: false, sorunlar: [{ neden: 'İtiraz edebileceğiniz olumsuz bir karar yok.' }] };
        if (f.konu === 'okuma' && !f.olcut) return { tamam: false, sorunlar: [{ neden: 'Hangi bilginin yanlış okunduğunu seçin.' }] };
        if (f.konu !== 'insan' && t.length < 10) return { tamam: false, sorunlar: [{ neden: 'Bir cümle de olsa yazın: özgeçmişinizin hangi satırına bakılsın?' }] };
        const oku = okuma(no), o = olay('itiraz', KISI.aday, 'İtiraz etti: ' + KONU[f.konu] + '.', { no: no });
        const i = { no: 'ITR-2026-' + String((s.itirazlar || []).length + 1).padStart(4, '0'), basvuru: no, konu: f.konu, olcut: f.konu === 'okuma' ? f.olcut : null, metin: t, zaman: o.zaman, sonTarih: isGunuEkle(GUN, D.esik('itiraz')), kime: 'model', durum: 'bekliyor', yanit: null,
          ogun: { sozluk: s.sozluk, grup: oku.grup }, kayit: k ? k.kayit.no : null };
        o.itiraz = i.no; s.itirazlar = (s.itirazlar || []).concat(i); if (k) k.kayit.itiraz = i.no + ' inceleniyor';
        return { tamam: true, itiraz: i };
      },

      /* İlanı kapatmadan önce bakılacak üç kişi: öne çıkmayan ve açılmamış başvurulardan */
      orneklem: function () {
        if (!s.orneklem) {
          const g = gruplar(), l = g.emin.concat(g.kanit, g.okunamadi).filter(function (n) { return !s.goruldu[n]; });
          l.sort(function (a, b) { return M.karma('uc-kisi' + a + s.olaylar.length) - M.karma('uc-kisi' + b + s.olaylar.length); });
          s.orneklem = l.slice(0, D.esik('orneklem')); olay('orneklem', KISI.sistem, 'Kapatmadan önce bakılacak ' + ES.yaziyla(s.orneklem.length) + ' kişiyi seçti: ' + s.orneklem.join(', ') + '.');
        }
        return s.orneklem;
      },
      ilaniKapat: function () { if (!s.orneklem || s.orneklem.some(function (n) { return !s.goruldu[n]; })) return false; s.kapandi = olay('ilan-kapandi', KISI.isveren, 'İlanı kapattı.').zaman; return true; },
      ilaniAc: function () { s.kapandi = null; olay('ilan-acildi', KISI.isveren, 'İlanı yeniden açtı.'); },

      /* ---------- Yönetişim ekibi: her işlev önce rolü denetler ---------- */
      kayitAc: function (rol, no) { olay('goruntuleme', KISI[rol], 'Başvurunun kaydını açtı.', { no: no }); },
      izinVar: function (hangi) { return !((s.izin || {})[hangi] || {}).kapali; },
      izin: function (hangi) { return (s.izin || {})[hangi] || null; },
      izinDegistir: function (rol, hangi, gerekce) {
        const t = String(gerekce || '').trim();
        if (rol !== 'sahip') return red('Bu izni yalnız Aday Verisi Sahibi verir ya da kaldırır.');
        if (!IZIN[hangi]) return red('Böyle bir izin yok.');
        if (t.length < 10) return red('Nedenini yazın; denetçi ve teknik ekip bunu okuyacak.');
        const kapali = D.izinVar(hangi), o = olay('izin', KISI.sahip, IZIN[hangi].ad + ' iznini ' + (kapali ? 'kaldırdı' : 'yeniden verdi') + ': "' + t + '"');
        s.izin = s.izin || {}; s.izin[hangi] = { kapali: kapali, neden: t, zaman: o.zaman };
        if (hangi === 'siralama' && s.acik) olay('siralama', KISI.sistem, kapali ? 'Veri izni kalktığı için gruplar gizlendi; başvurular geliş sırasıyla insana gidiyor.' : 'İzin geri geldi, gruplar yeniden görünüyor.');
        return { tamam: true, kapali: kapali };
      },
      erisimler: function () { return s.erisim || []; },
      erisimVar: function (rol, no) { return D.erisimler().some(function (x) { return x.rol === rol && x.basvuru === no && x.durum === 'verildi'; }); },
      erisimIste: function (rol, no, amac) {
        const t = String(amac || '').trim();
        if (!KISI[rol] || ['isveren', 'aday', 'sistem', 'sahip'].includes(rol)) return red('Bu rol erişim isteyemez.');
        if (!basvuruHaritasi[no]) return red('Bu numarada bir aday yok. Dört haneli numarayı yazın, örneğin 0417.');
        if (t.length < 15) return red('Amacınızı bir cümleyle yazın: bu kaydı neden görmeniz gerekiyor?');
        if (D.erisimler().some(function (x) { return x.rol === rol && x.basvuru === no && x.durum !== 'reddedildi'; })) return red('Bu kayıt için bir isteğiniz zaten var.');
        const o = olay('erisim', KISI[rol], 'Kaydı görmek istedi: "' + t + '"', { no: no }), i = { no: 'ERS-2026-' + String(D.erisimler().length + 1).padStart(4, '0'), rol: rol, kim: KISI[rol], basvuru: no, amac: t, zaman: o.zaman, durum: 'bekliyor' };
        s.erisim = D.erisimler().concat(i); return { tamam: true, istek: i };
      },
      erisimYanitla: function (rol, no, ver, neden) {
        const i = D.erisimler().find(function (x) { return x.no === no; }), t = String(neden || '').trim();
        if (rol !== 'sahip') return red('Erişimi yalnız Aday Verisi Sahibi açar.');
        if (!i || i.durum !== 'bekliyor') return red('Bekleyen bir istek yok.');
        if (!ver && t.length < 10) return red('Neden vermediğinizi yazın; isteyen kişi bunu okuyacak.');
        const o = olay('erisim', KISI.sahip, i.no + ' isteğini ' + (ver ? 'onayladı: yalnız bu kayıt, bugün boyunca.' : 'reddetti: "' + t + '"'), { no: i.basvuru });
        i.durum = ver ? 'verildi' : 'reddedildi'; i.yanit = t; i.yanitZamani = o.zaman; return { tamam: true };
      },
      hatKaydet: function (rol, ms) { if (rol !== 'teknik') return red('Hattı Teknik Ekip çalıştırır.'); s.hat = { ms: ms, sozluk: s.sozluk }; s.hat.zaman = olay('hat', KISI.teknik, 'Hattı baştan çalıştırdı: ' + aktif.length.toLocaleString('tr') + ' başvuru, ' + s.sozluk + ', ' + ms + ' ms.').zaman; return { tamam: true }; },
      yenidenKur: function (k) {                          // eski kararı, o günkü sözlük ve o günkü bilgilerle okur
        const dg = {}, x = (s.dogrulama || {})[k.basvuru] || {}; Object.keys(x).forEach(function (o) { if (x[o].zaman <= k.zaman) dg[o] = x[o]; });
        return IZA.okuma.oku(Object.assign({}, basvuruHaritasi[k.basvuru], { ekler: (s.ekler[k.basvuru] || []).filter(function (e) { return e.zaman <= k.zaman; }), dogrulama: dg }), k.sozluk);
      },
      itirazYanitla: function (rol, no, f) {
        const i = D.itirazlar().find(function (x) { return x.no === no; });
        if (rol !== 'model') return red('İtirazı yalnız Model Sahibi yanıtlayabilir.');
        if (!i || i.durum !== 'bekliyor') return red('Bu itiraz zaten yanıtlanmış.');
        if (f.hakli === undefined) return red('Adayın haklı olup olmadığını seçin.');
        if (String(f.yanit || '').trim().length < 15) return red('Adaya bir iki cümlelik yanıt yazın: neye baktınız, ne gördünüz?');
        const o = olay('itiraz-yaniti', KISI.model, (f.hakli ? 'İtirazı haklı buldu: "' : 'İtirazı haklı bulmadı: "') + f.yanit.trim() + '"', { no: i.basvuru, itiraz: i.no });
        i.durum = f.hakli ? 'hakli' : 'haksiz'; i.yanit = f.yanit.trim(); i.yanitZamani = o.zaman;
        (s.kayitlar || []).forEach(function (k) { if (k.no === i.kayit) k.itiraz = i.no + (f.hakli ? ' haklı bulundu' : ' haklı bulunmadı'); });
        if (f.hakli && i.olcut) {
          s.dogrulama = s.dogrulama || {}; (s.dogrulama[i.basvuru] = s.dogrulama[i.basvuru] || {})[i.olcut] = { kim: KISI.model, zaman: o.zaman };
          i.ek = 'Başvurunuz yeniden okundu ve ' + IZA.sozluk.olcut(i.olcut).kisa + ' artık "yazıyor" görünüyor.';
          if (f.herkes) { s.oneri = { itiraz: i.no, basvuru: i.basvuru, olcut: i.olcut, durum: 'gozetmende' }; olay('sozluk', KISI.model, 'Aynı ifadeyi yazan herkes için sözlüğün düzeltilmesini istedi.', { itiraz: i.no }); }
        }
        else if (f.hakli) i.ek = i.konu === 'insan' ? 'İsteğiniz işverenin ekranında görünüyor. Baktığında "Ne durumda?" sayfanızda yazacak.' : 'İşverenden başvurunuza yeniden bakması istendi.';
        return { tamam: true };
      },
      ifadeEtkisi: function (olcut, ifade) {              // ileriye doğru iz sürme: bu ifade kimleri etkiler?
        const l = aktif.filter(function (n) { const b = basvuruHaritasi[n]; return b.okunur && b.metin.some(function (m) { return !!M.bul(m, ifade); }); });
        return { gecen: l, oran: l.length / aktif.length };
      },
      sozlukHazirla: function (rol, ifade) {
        const t = String(ifade || '').trim(), o = s.oneri;
        if (rol !== 'gozetmen') return red('Sözlüğü Veri Gözetmeni hazırlar.');
        if (!o || o.durum === 'yayinda') return red('Bekleyen bir sözlük işi yok.');
        if (t.replace(/[*\s…]/g, '').length < 5) return red('İfade çok kısa; ilgisiz başvuruları da yakalar.');
        const e = D.ifadeEtkisi(o.olcut, t);
        if (!e.gecen.includes(o.basvuru)) return red('Bu ifade, itiraz edilen özgeçmişte geçmiyor.');
        if (e.oran > 0.4) return red('Bu ifade başvuruların %' + Math.round(100 * e.oran) + '\'inde geçiyor. Ayırt edici değil, daha belirli yazın.');
        if (s.bekleyen) { delete SZ.surumler[s.bekleyen.ad]; s.sozlukler.pop(); }
        const x = { eski: s.sozluk, ekler: [{ olcut: o.olcut, ifade: t }], bilgi: { tarih: GUN, onaylayan: KISI.model, not: o.itiraz + ' itirazı üzerine' } };
        s.sozlukler = (s.sozlukler || []).concat(x);
        s.bekleyen = { ad: SZ.yeniSurum(x.eski, x.ekler, x.bilgi), ifade: t, olcut: o.olcut, gecen: e.gecen.length, goruldu: false }; o.durum = 'modelde';
        olay('sozluk', KISI.gozetmen, s.bekleyen.ad + ' hazırladı: "' + t + '" artık ' + IZA.sozluk.olcut(o.olcut).kisa + ' sayılacak. ' + e.gecen.length + ' başvuruda geçiyor.', { itiraz: o.itiraz });
        return { tamam: true };
      },
      adillik: function (sozluk) { return IZA.olcum.adillik(aktif, function (n) { return okuma(n, sozluk).grup; }); },
      olcumGor: function (rol) { if (rol === 'model' && s.bekleyen && !s.bekleyen.goruldu) { s.bekleyen.goruldu = true; olay('sozluk', KISI.model, s.bekleyen.ad + ' için adillik ölçümüne baktı.'); } },
      surumGorus: function (rol, uygun, metin) {          // danışılan (C) görüş yazar; kararı yine hesap veren (A) verir (H5 s.10)
        const b = s.bekleyen, t = String(metin || '').trim();
        if (rol !== 'risk') return red('Yeni sürüm için görüşü Risk ve Uyum yazar.');
        if (!b) return red('Görüş bekleyen bir sürüm yok.'); if (uygun === undefined) return red('Uygun olup olmadığını seçin.'); if (t.length < 10) return red('Neye baktığınızı bir cümleyle yazın.');
        const o = olay('sozluk', KISI.risk, b.ad + ' için görüş yazdı (' + (uygun ? 'uygun' : 'çekincesi var') + '): "' + t + '"'); b.gorus = { uygun: !!uygun, metin: t, zaman: o.zaman }; return { tamam: true };
      },
      surumYayimla: function (rol) {
        const b = s.bekleyen;
        if (rol !== 'model') return red('Yeni sürümü yalnız Model Sahibi yayımlar.');
        if (!b) return red('Yayımlanacak bir sürüm yok.');
        if (!b.goruldu) return red('Önce adillik ölçümüne bakın.');
        const y = D.adillik(b.ad).kadinErkek.etkiOrani, alt = D.esik('etki'); if (y < alt || y > 1 / alt) return red('Yeni sürümde etki oranı ' + y.toFixed(2).replace('.', ',') + '. Sınırın dışında olduğu için yayımlanamaz.');
        const eski = s.sozluk; s.degisenler = aktif.filter(function (n) { return okuma(n, eski).grup !== okuma(n, b.ad).grup; });
        s.sozluk = b.ad; s.bekleyen = null; if (s.oneri) s.oneri.durum = 'yayinda';
        const i = s.oneri && D.itirazlar().find(function (x) { return x.no === s.oneri.itiraz; });
        if (i) i.ek += ' İtirazınız sayesinde aynı ifadeyi yazan ' + (b.gecen - 1) + ' kişinin başvurusu da yeniden okundu.';
        olay('surum', KISI.model, b.ad + ' yayımlandı (önceki: ' + eski + '). ' + s.degisenler.length + ' başvurunun grubu değişti.');
        return { tamam: true };
      },

      /* Durdurma ve olay: beş adım sırayla ilerler (H11 s.8). Bir kişi durdurur, iki kişi açar (K12). */
      durduMu: function () { return !!(s.dosya && s.dosya.durdu); },
      // Sıralama açılmıştı ama şu an gösterilmiyor: durduruldu ya da veri izni kalktı. İş durmaz, insan devam eder.
      sirasiz: function () { return D.durduMu() ? { tur: 'durdurma', neden: s.dosya.neden } : s.acik && !D.izinVar('siralama') ? { tur: 'izin', neden: s.izin.siralama.neden } : null; },
      olayDosyasi: function () { return s.dosya || null; },
      durdur: function (rol, neden) {
        if (rol !== 'model') return red('Durdurma yetkisi Model Sahibinde. Acil bir şey gördüyseniz Selin Hanım\'ı arayın.');
        if (D.durduMu()) return red('Sıralama zaten durdurulmuş.');
        if (String(neden || '').trim().length < 10) return red('Neden durdurduğunuzu yazın; işveren ve denetçi bunu okuyacak.');
        const o = olay('durdurma', KISI.model, 'Sıralamayı durdurdu: "' + neden.trim() + '"');
        s.dosya = { no: 'OLY-2026-' + String((s.dosyaSayisi = (s.dosyaSayisi || 0) + 1)).padStart(3, '0'), neden: neden.trim(), durdu: true, adim: 2, istek: null, kayit: [{ adim: 1, kim: KISI.model, zaman: o.zaman, not: neden.trim() }, { adim: 2, kim: KISI.model, zaman: o.zaman, not: 'Sıralama kapandı; başvurular tarih sırasıyla insana gidiyor.' }] };
        return { tamam: true };
      },
      etkiOlc: function (rol) {
        const d = s.dosya; if (rol !== 'model') return red('Etkiyi Model Sahibi ölçtürür.'); if (!d || d.adim !== 2) return red('Önce sıralamanın durdurulması gerekir.');
        const g = gruplar(), k = Object.keys(s.kararlar).length, not = A3(g) + ' ' + (k ? k + ' başvuruda karar verilmişti; bunlara yeniden bakılmalı.' : 'Henüz karar verilmiş başvuru yok.');
        const o = olay('olay', KISI.model, d.no + ' etkisini ölçtü.'); d.kayit.push({ adim: 3, kim: KISI.model, zaman: o.zaman, not: not }); d.adim = 3; return { tamam: true };
      },
      acmaIste: function (rol, gerekce) {
        const d = s.dosya; if (rol !== 'model') return red('Açma isteğini Model Sahibi yazar.'); if (!d || d.adim !== 3) return red('Önce etkinin ölçülmesi gerekir.');
        if (String(gerekce || '').trim().length < 15) return red('Neyin düzeldiğini yazın; Risk ve Uyum buna bakarak onaylayacak.');
        const o = olay('olay', KISI.model, 'Sıralamanın yeniden açılmasını istedi: "' + gerekce.trim() + '"'); d.istek = { metin: gerekce.trim(), kim: KISI.model, zaman: o.zaman }; return { tamam: true };
      },
      acmaOnayla: function (rol) {
        const d = s.dosya; if (!d || !d.istek) return red('Bekleyen bir açma isteği yok.'); if (rol !== 'risk') return red('Açmayı ikinci bir kişi, Risk ve Uyum onaylar.');
        const o = olay('acma', KISI.risk, 'Yeniden açmayı onayladı; sıralama açıldı.'); d.kayit.push({ adim: 4, kim: KISI.risk, zaman: o.zaman, not: d.istek.metin }); d.durdu = false; d.adim = 4; return { tamam: true };
      },
      olayKapat: function (rol, bildirim) {
        const d = s.dosya; if (rol !== 'model') return red('Olayı Model Sahibi kapatır.'); if (!d || d.adim !== 4) return red('Olay, sıralama yeniden açılmadan kapanmaz.');
        if (String(bildirim || '').trim().length < 10) return red('Kime, ne bildirdiğinizi yazın.');
        const o = olay('olay', KISI.model, d.no + ' kapandı: ' + bildirim.trim()); d.kayit.push({ adim: 5, kim: KISI.model, zaman: o.zaman, not: bildirim.trim() }); d.adim = 5; return { tamam: true };
      },
      tarihSirasi: function () { return aktif.slice().sort(function (a, b) { return basvuruHaritasi[a].tarih < basvuruHaritasi[b].tarih ? -1 : 1; }); },

      temizle: function () { bellek = {}; }
    };
    return D;
  }
  IZA.durum = { yeni: yeni, KONU: KONU, ILAN_ILK: ILAN_ILK, ILAN_TEMIZ: ILAN_TEMIZ, KISI: KISI, SONUC: SONUC, GUN: GUN, IZIN: IZIN };
})(globalThis.IZA = globalThis.IZA || {});
