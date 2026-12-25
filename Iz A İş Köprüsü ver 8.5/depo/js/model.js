/* model.js: sistemin yönetişimi. Yaşam döngüsü kapıları, yapay zeka envanteri, canlıya alma kurulu, model sözleşmesi,
   ölçütlerin katkısı (Shapley değeri) ve kayma benzetimi. Durumlar elle yazılmaz, kayıttan okunur. */
(function (IZA) {
  'use strict';
  const vir = function (n, k) { return IZA.gosterge.vir(n, k); }, GER = IZA.sozluk.olcutler.filter(function (o) { return o.gerekli; }).map(function (o) { return o.id; });
  const adilMi = function (D) { const o = D.adillik().kadinErkek.etkiOrani, s = D.esik('etki'); return { oran: o, sinir: s, tamam: o >= s && o <= 1 / s }; };

  /* Altı kapı (H8 s.9). Her maddenin durumu: var | kismen | yok */
  function kapilar(D) {
    const a = adilMi(D), as = IZA.kalite.hepsi(D).filter(function (x) { return !x.gecti; }).length, hat = D.s.hat && D.s.hat.sozluk === D.s.sozluk;
    const l = [
      { ad: 'Tasarım', a: 'Model Sahibi', soru: 'Amaç, kullanım dışı alanlar ve kademe yazılı mı?', yol: 'ekip-kart', m: [['var', 'Amaç ve dört kullanım dışı alan yazılı'], ['var', 'Kademe: yüksek (işe alım)']] },
      { ad: 'Veri seçimi', a: 'Veri Sahibi', soru: 'Veri seti kartı ve kullanım izni var mı?', yol: 'gozetmen-hazirlik/kart', m: [['var', 'Veri seti kartı yazılı'], D.izinVar('siralama') ? ['var', 'Kullanım izni geçerli'] : ['yok', 'Veri Sahibi izni kaldırdı'], as ? ['kismen', as + ' kalite ölçüsü eşiğini aşıyor'] : ['var', 'Kalite ölçüleri eşiğin içinde']] },
      { ad: 'Kural yazımı', a: 'Model Sahibi', soru: 'Hangi sürüm, hangi veriyle hazırlandı, kayıtlı mı?', yol: 'model-panel', m: [['var', IZA.okuma.KURAL + ', ' + D.s.sozluk + ', ' + IZA.veri.bilgi.surum + ' kayıtlı'], ['var', 'Eğitilmiş model yok; kurallar okunabilir']] },
      { ad: 'Test', a: 'Risk ve Uyum', soru: 'Gruplara göre sonuç ve adillik ölçüldü mü?', yol: 'risk-panel', m: [[a.tamam ? 'var' : 'yok', 'Etki oranı ' + vir(a.oran) + ', sınır ' + vir(a.sinir)], ['yok', 'Gerçek başvurularla sınanmadı'], ['yok', 'Kullanıcı testi yapılmadı']] },
      { ad: 'Canlıya alma', a: 'Model Sahibi', soru: 'Kart onaylı mı, kim durdurabilir?', yol: 'model-kapilar/kurul', m: [[D.s.kurul ? 'var' : 'yok', D.s.kurul ? 'Kurul kararı: ' + D.s.kurul.ad : 'Kurul kararı yok'], ['kismen', 'Durduran belli (Selin Hanım), vekili belli değil']] },
      { ad: 'İzleme', a: 'Model Sahibi', soru: 'Kayma, olay ve itiraz izleniyor mu?', yol: 'model-izleme', m: [['kismen', 'Sekiz gösterge var, ama yalnız bu denemede çalışıyor'], ['var', 'İtiraz ve olay kaydı çalışıyor'], [hat || D.s.sozluk === 'sözlük-1' ? 'var' : 'kismen', hat || D.s.sozluk === 'sözlük-1' ? 'Hat, yayındaki sürümle doğrulandı' : 'Yeni sürümden sonra hat çalıştırılmadı']] }
    ];
    l.forEach(function (k) { k.hal = k.m.some(function (x) { return x[0] === 'yok'; }) ? 'yok' : k.m.some(function (x) { return x[0] === 'kismen'; }) ? 'kismen' : 'var'; });
    return l;
  }
  /* Canlıya alma kurulu (H13 s.9) */
  function kurul(D) {
    const a = adilMi(D);
    return [
      { ad: 'Hedef tanımı onaylı', hal: 'var', not: '"Uygun aday" ve "öne çıkmak" iş sözlüğünde', yol: 'gozetmen-katalog/sozluk' },
      { ad: 'Veri sahipleri atanmış', hal: 'var', not: IZA.katalog.KAYIT.length + ' kaydın hepsinde sahip yazıyor', yol: 'gozetmen-katalog' },
      { ad: 'Kişisel veri kapalı', hal: 'kismen', not: 'Ad, telefon, okul kapanıyor; işyeri adı cinsiyeti ele verebilir', yol: 'teknik-istek' },
      { ad: 'Sızıntı sınaması', hal: 'kismen', not: 'Kişi ve zaman tamam; sözlük-2 aynı başvurulara bakılarak yazıldı', yol: 'gozetmen-hazirlik/sinama' },
      { ad: 'Adillik analizi', hal: a.tamam ? 'kismen' : 'yok', not: 'Etki oranı ' + vir(a.oran) + (a.tamam ? '; yalnız sentetik veriyle' : ', sınırın altında'), yol: 'risk-panel' },
      { ad: 'AI kartı', hal: 'var', not: 'Sekiz bölüm yazılı; grup onayı bekliyor', yol: 'ekip-kart' },
      { ad: 'İzleme ve durdurma', hal: 'kismen', not: 'Göstergeler çalışıyor; durduranın vekili yok', yol: 'model-izleme' },
      { ad: 'Kullanıcı testi', hal: 'yok', not: 'İki gerçek kişi henüz denemedi', yol: 'ekip-kart' }
    ];
  }

  /* Yapay zeka envanteri (H8 s.8). Son satırdaki araçlar vakada olabilecek gölge kullanımlardır (varsayım V15) */
  function envanter(D) {
    return [
      { ad: 'on_siralama', ne: 'Başvuruları okuyup dört gruba ayırır', sahip: 'Selin Hanım', kademe: 'Yüksek', kaynak: 'Kurum içi, sabit kural', tarih: '24.12.2026', hal: 'var' },
      { ad: 'ozet_yazici', ne: 'Beş cümlelik özet yazar', sahip: 'Selin Hanım', kademe: 'Yüksek (aynı kararın parçası)', kaynak: 'Bulut dil modeli; bu denemede taklit', tarih: '24.12.2026', hal: D.izinVar('ozet') ? 'var' : 'kismen' },
      { ad: 'ifade_kontrolu', ne: 'İlandaki ayrımcı ifadeyi bulur', sahip: 'Selin Hanım', kademe: 'Düşük', kaynak: 'Kurum içi, ifade listesi', tarih: '24.12.2026', hal: 'var' },
      { ad: 'kisisel_bilgi_gizleme', ne: 'Özgeçmişteki kişisel bilgiyi kapatır', sahip: 'Gülay Hanım', kademe: 'Orta', kaynak: 'Kurum içi, kural ve liste', tarih: '24.12.2026', hal: 'var' },
      { ad: 'cv_ozet_eklentisi', ne: 'İşverenin tarayıcısına kurduğu özetleyici', sahip: '?', kademe: '?', kaynak: 'Hazır SaaS ürünü', tarih: 'hiç bakılmadı', hal: 'yok' }
    ];
  }
  const KADEME = [['Düşük', 'AI kartı; yılda bir gözden geçirme'], ['Orta', 'Kart ve test raporu; kayma izleme; altı ayda bir'], ['Yüksek', 'Bağımsız doğrulama; gruplara göre sonuç; insan gözetimi ve itiraz; sürekli izleme']];

  function yaml(D) {
    const e = D.esik; return ['model: on_siralama', 'surum: ' + IZA.okuma.KURAL + ' + ' + D.s.sozluk, 'alan: ise_alim', 'model_sahibi: Selin Hanim', 'onaylayan: ' + (D.s.kurul ? 'kurul, ' + D.s.kurul.ad : 'bekliyor'), 'risk_kademesi: yuksek', 'ai_act_sinifi: yuksek_risk        # Ek III, istihdam', 'kullanilan_veri:', '  - aday.ozgecmisler@' + IZA.veri.bilgi.surum, '  - sozluk.ifadeler@' + D.s.sozluk, 'bagli_kpi: onune_gelen_uygun_aday_orani', 'kullanim_amaci: basvurulari_okuma_sirasi_onerme', 'kullanim_disi: [otomatik_ret, terfi_ve_maas, baska_ilan, tarafsizlik_iddiasi]', 'insan_gozetimi: her_karari_isveren_verir', 'esikler:', '  etki_orani: ' + e('etki').toFixed(2), '  esit_firsat_puan: ' + e('firsat'), '  psi_inceleme: ' + e('psi').toFixed(2), '  psi_yeniden_sinama: 0.25', 'izleme:', '  veri_kalitesi: her_hat_calismasinda', '  kayma: haftalik', '  grup_basarimi: her_surumde_ve_aylik', 'yeni_surum:', '  hazirlayan: Veri Gozetmeni', '  danisilan: Risk ve Uyum', '  onaylayan: Model Sahibi', '  sart: adillik_olcumu_gorulmeli', 'kayit: { karar_logu: acik, saklama: 2_yil }', 'sonraki_gozden_gecirme: 2027-03-31'].join('\n');
  }
  // Sistemin altı katmanı ve onları saran uyum (H13 s.4)
  function katmanlar(D) {
    const k = kapilar(D), as = IZA.kalite.hepsi(D).filter(function (x) { return !x.gecti; }).length;
    return [['Veri', 'Kaynaklar güvenilir ve güncel mi?', as ? 'kismen' : 'var', 'teknik-mimari'], ['Veri yönetişimi', 'Tanım, sahip, soyağacı var mı?', 'var', 'gozetmen-katalog'], ['Veri hazırlama', 'Temiz, etiketli, temsil edici mi?', 'kismen', 'gozetmen-hazirlik'], ['Sistem', 'Doğru ölçüyle sınandı mı?', k[3].hal === 'yok' ? 'yok' : 'kismen', 'model-kapilar'], ['Yapay zeka yönetişimi', 'Açıklanabilir, adil, belgeli mi?', adilMi(D).tamam ? 'var' : 'kismen', 'ekip-kart'], ['Canlı ve izleme', 'İzleniyor, düzeltiliyor mu?', 'kismen', 'model-izleme']];
  }

  /* ---------- Açıklama: her ölçütün katkısı ----------
     Üç gerekli ölçüt birer oyuncu. v(S): S'deki ölçütler bu adaydaki hâliyle, ötekiler rastgele bir başvurudan alınınca "önce bakılacaklar"a girme payı.
     Üç oyuncuda sekiz birleşim vardır; Shapley değeri tahmin edilmez, tam hesaplanır. Katkıların toplamı = sonuç − ortalama (H10 s.5). */
  let bellek = {};
  function dagilim(D) {                                    // her başvuruda üç ölçütün "yazıyor" olup olmadığı, 0–7 arası bir sayı
    const a = D.s.sozluk + '|' + D.s.olaylar.length; if (bellek.a === a) return bellek;
    const say = new Array(8).fill(0), kod = {}; D.aktifler().forEach(function (n) { const o = D.okuma(n).olcutler; let k = 0; GER.forEach(function (g, i) { if (o.find(function (x) { return x.id === g; }).durum === 'var') k |= 1 << i; }); say[k]++; kod[n] = k; });
    const N = D.aktifler().length, geri = []; for (let m = 0; m < 8; m++) { let t = 0; for (let k = 0; k < 8; k++) if ((k & m) === m) t += say[k]; geri.push(t / N); }   // geri[m]: m'deki ölçütlerin hepsi yazan pay
    return (bellek = { a: a, say: say, kod: kod, pay: geri });
  }
  function katki(d, x) {                                   // x: adayın kodu
    const v = function (S) { return (x & S) === S ? d.pay[7 & ~S] : 0; }, w = { 0: 1 / 3, 1: 1 / 6, 2: 1 / 3 };
    return GER.map(function (g, i) { let f = 0; for (let S = 0; S < 8; S++) if (!(S & 1 << i)) { const n = (S & 1) + (S >> 1 & 1) + (S >> 2 & 1); f += w[n] * (v(S | 1 << i) - v(S)); } return f; });
  }
  function acikla(D, no) {
    const d = dagilim(D), x = d.kod[no], f = katki(d, x), o = D.okuma(no);
    return { ortalama: d.pay[7], sonuc: x === 7 ? 1 : 0, grup: o.grup, ne: GER.map(function (g, i) { return { id: g, ad: IZA.sozluk.olcut(g).kisa, durum: o.olcutler.find(function (y) { return y.id === g; }).durum, katki: f[i] }; }), eksik: GER.filter(function (g, i) { return !(x >> i & 1); }).map(function (g) { return IZA.sozluk.olcut(g).kisa; }) };
  }
  function genel(D) {                                      // küresel açıklama: ortalama mutlak katkı (H10 s.4)
    const d = dagilim(D), t = [0, 0, 0], N = D.aktifler().length; for (let k = 0; k < 8; k++) katki(d, k).forEach(function (f, i) { t[i] += Math.abs(f) * d.say[k] / N; });
    return GER.map(function (g, i) { return { id: g, ad: IZA.sozluk.olcut(g).kisa, katki: t[i] }; }).sort(function (a, b) { return b.katki - a.katki; });
  }

  /* ---------- Kayma benzetimi: Excel yazanların bir kısmı sözlükte olmayan bir sözcük kullansa ne olur? ---------- */
  function kayma(D, pay) {
    const g = { once: 0, emin: 0, kanit: 0, okunamadi: 0 }, s = { once: 0, emin: 0, kanit: 0, okunamadi: 0 }; let u = 0, b = 0, b0 = 0;
    D.aktifler().forEach(function (n) {
      const o = D.okuma(n), ex = o.olcutler.find(function (x) { return x.id === 'excel'; }).durum, yeni = ex === 'var' && IZA.metin.karma('kayma' + n) % 100 < pay ? 'kanit' : o.grup;
      g[o.grup]++; s[yeni]++; if (IZA.olcumVerisi[n].gercek) { u++; if (o.grup === 'once') b0++; if (yeni === 'once') b++; }
    });
    const k = Object.keys(g), dz = function (x) { return k.map(function (y) { return x[y]; }); };
    return { once: g, sonra: s, psi: IZA.olcum.psi(dz(g), dz(s)), yakalama: b / u, ilkYakalama: b0 / u };
  }
  /* İzleme planı (Yönerge 4, Bölüm 8; H11 s.5): ne, ne sıklıkla, kim, hangi sınırda, ne zaman bilinir */
  function plan(D) {
    const g = IZA.gosterge.hepsi(D), al = function (id) { return g.find(function (x) { return x.id === id; }); }, gr = D.gruplar(), as = IZA.kalite.hepsi(D).filter(function (x) { return !x.gecti; }).length, H = { iyi: 'var', incele: 'kismen', alarm: 'yok', olculmedi: 'yok' };
    const y = function (id, ne, sik, kim, bilinir, simdi) { const x = al(id); return [ne, simdi || x.cumle, sik, kim, x.esik, bilinir, H[x.durum], x.durum]; };
    return [
      ['Öne çıkanların payı', '%' + vir(100 * gr.once.length / D.aktifler().length, 1), 'Her gün', 'Model Sahibi', 'Bir günde 5 puan oynama (varsayım V16)', 'Anında', 'var', 'iyi'],
      y('psi', 'Başvuru biçimindeki kayma', 'Her hafta', 'Model Sahibi', 'Anında', 'PSI ' + vir(IZA.olcum.turKaymasi(IZA.veri.basvurular).psi)),
      ['Veri kalitesi', as + ' ölçü eşiğini aşıyor', 'Hat her çalıştığında', 'Veri Gözetmeni', '"Eşikler" sayfasında', 'Anında', as ? 'kismen' : 'var', as ? 'incele' : 'iyi'],
      y('etki-cinsiyet', 'Gruplara göre öne çıkma', 'Her sürümde ve her ay', 'Risk ve Uyum', 'Anında', 'Etki oranı ' + vir(D.adillik().kadinErkek.etkiOrani)),
      y('esit-firsat', 'Uygun adayı bulma', 'Üç ayda bir', 'Risk ve Uyum', 'Aylar sonra: iki uzmanın baktığı örneklem gerekir', 'Fark ' + vir(Math.abs(100 * D.adillik().kadinErkek.esitFirsat), 1) + ' puan'),
      y('oneriye-uyma', 'İnsanın öneriye uyması', 'Her ay', 'Model Sahibi', '20 karardan sonra', Object.keys(D.s.kararlar).length + ' karar var'),
      ['Gecikme', D.s.hat ? 'Hat ' + D.s.hat.ms + ' ms sürdü' : 'Hat bu oturumda çalıştırılmadı', 'Hat her çalıştığında', 'Teknik Ekip', '5 saniye (varsayım V16)', 'Anında', D.s.hat ? (D.s.hat.ms > 5000 ? 'kismen' : 'var') : 'yok', D.s.hat ? 'iyi' : 'olculmedi']
    ];
  }
  function kararYaml(D, k) {                               // karar kaydının alanları (H10 s.8)
    const y = ['karar_id: ' + k.no, 'tarih: ' + k.zaman, 'basvuru: ' + k.basvuru, 'kural: ' + k.kural, 'sozluk: ' + k.sozluk, 'veri: ' + k.veri, 'grup: ' + IZA.okuma.grup(k.grup).ad, 'aciklama:']; k.nedenler.forEach(function (n) { y.push('  ' + n.olcut + ': ' + n.durum); });
    return y.concat('insan_karari: ' + k.insanKarari, 'karari_veren: ' + k.kim, 'gerekce: ' + (k.gerekce ? '"' + k.gerekce + '"' : 'yok'), 'itiraz_kanali: ' + k.itiraz).join('\n');
  }
  IZA.model = { kapilar: kapilar, kurul: kurul, envanter: envanter, KADEME: KADEME, yaml: yaml, katmanlar: katmanlar, acikla: acikla, genel: genel, kayma: kayma, plan: plan, kararYaml: kararYaml, adilMi: adilMi };
})(globalThis.IZA = globalThis.IZA || {});
