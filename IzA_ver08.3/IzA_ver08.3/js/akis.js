/* akis.js: dört yönetişim akışı. Her adımda kimin, hangi ekranda, hangi karara dayanarak ne yaptığı yazar.
   Adımların bitip bitmediği durumdan okunur; "benim için yap" da ekrandaki düğmelerle aynı işlevleri çağırır. */
(function (IZA) {
  'use strict';
  const N = 'B-0417', IFADE = 'bilgisayar işletmenliği*';
  const ilk = function (D) { return (D.s.kayitlar || []).find(function (k) { return k.basvuru === N && k.insanKarari === 'Olumsuz'; }); };
  const okumaItirazi = function (D) { return D.itirazlar().find(function (i) { return i.basvuru === N && i.konu === 'okuma'; }); };
  const olay = function (D, tur, r) { return D.olaylar().some(function (o) { return o.tur === tur && (!r || r.test(o.kim + ' ' + o.metin)); }); };
  const hatDogru = function (D) { return !!D.s.hat && D.s.hat.sozluk === D.s.sozluk; };
  function hatCalis(D) { D.hatKaydet('teknik', Math.round(IZA.istatistik.hat(D).reduce(function (t, a) { return t + a.ms; }, 0))); }
  function istek(D) { return D.erisimler().filter(function (x) { return x.rol === 'gozetmen'; }).slice(-1)[0]; }
  function ac(D) { if (D.ilanSorunlari().length) D.ilanDuzelt(IZA.durum.ILAN_TEMIZ); if (!D.s.acik) D.siralamayiAc(); }

  /* bak: true ise adım, ilgili sayfa açılınca tamamlanır. hedef: ekranda vurgulanacak yönetişim öğesi */
  const AKIS = {
    itiraz: { ad: 'Bir itirazın yolculuğu', kisa: 'İtiraz', simge: 'itiraz', ne: 'Sistem Nermin Hanım\'ın kursunu tanımıyor. İtirazı yalnız onu değil, aynı ifadeyi yazan herkesi düzeltiyor.', adim: [
      { rol: 'isveren', kime: 'aday', ad: 'İlanı temizler, sıralamayı açar', ne: 'Sıralama açıldı', yol: 'isveren-ilan', hedef: 'ilan-kontrol', karar: 'K6', nasil: 'İşaretli iki ifadeyi düzeltin, sonra "Sıralamayı aç"a basın.', oldu: function (D) { return !!D.s.acik; }, yap: ac },
      { rol: 'isveren', kime: 'aday', ad: 'Aday 0417\'yi açar, olumsuz karar verir', ne: 'Karar ve gerekçe', yol: 'isveren-aday/' + N, hedef: 'karar', karar: 'K1', nasil: '"Olumsuz"u seçin, ölçüt olarak Excel\'i gösterin, işle ilgili bir gerekçe yazın.', oldu: function (D) { return !!ilk(D); }, yap: function (D) { D.gor(N); return D.kararVer(N, { sonuc: 'olumsuz', olcut: 'excel', gerekce: 'Excel ile rapor hazırladığına dair bir bilgi bulamadım' }).tamam; } },
      { rol: 'aday', kime: 'aday', ad: 'Özgeçmişinin nasıl okunduğuna bakar', ne: 'Sistem kursu tanımamış', yol: 'aday-okuma', hedef: 'aday-okuma', karar: 'K9', bak: true, nasil: 'Sistemin neyi bulduğuna, neyi bulamadığına bakın. Kurs satırı işaretsiz.' },
      { rol: 'aday', kime: 'model', ad: 'Okumaya itiraz eder', ne: 'İtiraz ve kurs satırı', yol: 'aday-itiraz', hedef: 'itiraz-form', karar: 'K10', nasil: '"Özgeçmişim yanlış okundu"yu seçin, ölçüt olarak Excel\'i, satır olarak kursu gösterin.', oldu: function (D) { return !!okumaItirazi(D); }, yap: function (D) { return D.itirazEt(N, { konu: 'okuma', olcut: 'excel', metin: 'Özgeçmişimde Bilgisayar İşletmenliği kursu yazıyor; tablo programını kapsıyor.' }).tamam; } },
      { rol: 'model', kime: 'gozetmen', ad: 'Adayı haklı bulur, herkes için düzeltme ister', ne: 'Sözlük işi', yol: 'ekip-itiraz', hedef: 'itiraz-yanit', karar: 'K10', nasil: '"Haklı"yı seçin, "aynı ifadeyi yazan herkes" kutusunu işaretli bırakın, adaya yanıt yazın.', oldu: function (D) { const i = okumaItirazi(D); return !!i && i.durum !== 'bekliyor'; }, yap: function (D) { return D.itirazYanitla('model', okumaItirazi(D).no, { hakli: true, herkes: true, yanit: 'Kursunuz tablo programını kapsıyor; sistem bu adı tanımıyordu. Düzelttik.' }).tamam; } },
      { rol: 'gozetmen', kime: 'risk', ad: 'Yeni sözlük sürümünü hazırlar', ne: 'sözlük-2 taslağı', yol: 'ekip-itiraz', hedef: 'sozluk-hazirla', karar: 'U6', nasil: '"bilgisayar işletmenliği" ifadesini seçin, kaç başvuruda geçtiğine bakın, sürümü hazırlayın.', oldu: function (D) { return !!D.s.bekleyen || D.s.sozluk !== 'sözlük-1'; }, yap: function (D) { return D.sozlukHazirla('gozetmen', IFADE).tamam; } },
      { rol: 'risk', kime: 'model', ad: 'Adillik etkisine bakar, görüşünü yazar', ne: 'Görüş (danışılan)', yol: 'ekip-itiraz', hedef: 'surum-gorus', karar: 'K11', nasil: 'İki sürümün oranlarını karşılaştırın, görüşünüzü yazın. Görüş bağlayıcı değil ama kayda geçer.', oldu: function (D) { return olay(D, 'sozluk', /Risk ve Uyum.*görüş/) || D.s.sozluk !== 'sözlük-1'; }, yap: function (D) { return D.surumGorus('risk', true, 'Oran sınırın üstüne çıkıyor, kimse geriye düşmüyor.').tamam; } },
      { rol: 'model', kime: 'teknik', ad: 'Ölçüme bakar, sürümü yayımlar', ne: 'sözlük-2 yayında', yol: 'ekip-itiraz', hedef: 'surum-yayimla', karar: 'U6', nasil: 'Önce "Adillik ölçümünü göster", sonra "Yeni sürümü yayımla". Ölçüme bakmadan düğme çalışmaz.', oldu: function (D) { return D.s.sozluk !== 'sözlük-1'; }, yap: function (D) { D.olcumGor('model'); return D.surumYayimla('model').tamam; } },
      { rol: 'teknik', kime: 'aday', ad: 'Hattı çalıştırır, doğrular', ne: 'Başvurular yeniden okundu', yol: 'teknik-panel', hedef: 'hat', karar: 'U7', nasil: '"Hattı baştan çalıştır"a basın; okuma adımında yeni sözlüğün adını görün.', oldu: function (D) { return D.s.sozluk !== 'sözlük-1' && hatDogru(D); }, yap: function (D) { hatCalis(D); return true; } },
      { rol: 'aday', kime: 'aday', ad: 'Yanıtı okur: "Haklıydınız"', ne: 'Okuma düzeldi', yol: 'aday-itiraz', hedef: 'itiraz-kime', karar: 'K9', bak: true, nasil: 'Yanıtı ve kaç kişinin daha yeniden okunduğunu görün.' },
      { rol: 'isveren', kime: 'denetci', ad: 'Kararına yeniden bakar, adayı çağırır', ne: 'Yeni karar kaydı', yol: 'isveren-aday/' + N, hedef: 'karar', karar: 'K1', nasil: 'Eski kararı geri alın, "Görüşmeye çağır"ı seçin. Adayın adı şimdi açılır.', oldu: function (D) { const k = D.karar(N); return !!k && k.sonuc !== 'olumsuz' && D.s.kayitlar.length > 1; }, yap: function (D) { D.gor(N); D.kararGeriAl(N); return D.kararVer(N, { sonuc: 'ilerlet' }).tamam; } },
      { rol: 'denetci', kime: null, ad: 'Eski kararı o günkü sözlükle yeniden kurar', ne: 'Kayıt tamam', yol: 'ekip-kayit/' + N, hedef: 'yeniden-kur', karar: 'K8', nasil: 'Kaydı açın. O gün ile bugün yan yana: karar neden değişmiş, görün.', oldu: function (D) { return D.olaylar(N).some(function (o) { return o.tur === 'goruntuleme' && /Denetçi/.test(o.kim); }); }, yap: function (D) { D.kayitAc('denetci', N); return true; } }] },

    durdurma: { ad: 'Acil durdurma', kisa: 'Durdurma', simge: 'durdur', ne: 'Bir kişi durdurur, iki kişi açar. Sistem dururken iş durmaz.', on: 'Bu akış, sıralama açıkken başlar.', hazir: function (D) { return D.s.acik; }, hazirla: ac, adim: [
      { rol: 'model', kime: 'isveren', ad: 'Sorunu fark eder, tek başına durdurur', ne: 'Gruplar gizlendi', yol: 'ekip-durdur', hedef: 'durdurma', karar: 'K12', nasil: 'Nedenini yazın ve "Sıralamayı durdur"a basın. Kimseye sormanız gerekmez.', oldu: function (D) { return !!D.olayDosyasi(); }, yap: function (D) { return D.durdur('model', 'Kadın adaylar geride kalıyor, nedeni aranıyor').tamam; } },
      { rol: 'isveren', kime: 'model', ad: 'Geliş sırasıyla bakmaya devam eder', ne: 'İş durmadı', yol: 'isveren-liste', hedef: 'durdu-isveren', karar: 'K12', bak: true, nasil: 'Grupların kalktığını, listenin tarihe göre dizildiğini görün.' },
      { rol: 'model', kime: 'model', ad: 'Etkiyi ölçtürür', ne: 'Kaç başvuru, kaç karar', yol: 'ekip-durdur', hedef: 'durdurma', karar: 'K12', nasil: '"Etkiyi ölç"e basın.', oldu: function (D) { const d = D.olayDosyasi(); return !!d && d.adim >= 3; }, yap: function (D) { return D.etkiOlc('model').tamam; } },
      { rol: 'model', kime: 'risk', ad: 'Neyin düzeldiğini yazar, açılmasını ister', ne: 'Açma isteği', yol: 'ekip-durdur', hedef: 'durdurma', karar: 'K12', nasil: 'Ne düzeldi, yazın. Risk ve Uyum buna bakarak onaylayacak.', oldu: function (D) { const d = D.olayDosyasi(); return !!d && !!d.istek; }, yap: function (D) { return D.acmaIste('model', 'Kaynak bulundu, sözlük düzeltmesi hazırlandı').tamam; } },
      { rol: 'risk', kime: 'model', ad: 'İkinci kişi olarak onaylar', ne: 'Sıralama yeniden açık', yol: 'ekip-durdur', hedef: 'durdurma', karar: 'K12', nasil: 'İsteği ve güncel oranı okuyun, sonra onaylayın.', oldu: function (D) { const d = D.olayDosyasi(); return !!d && d.adim >= 4; }, yap: function (D) { return D.acmaOnayla('risk').tamam; } },
      { rol: 'model', kime: 'denetci', ad: 'Bildirir ve olayı kapatır', ne: 'Olay dosyası', yol: 'ekip-durdur', hedef: 'durdurma', karar: 'K12', nasil: 'Kime ne bildirdiğinizi yazın, olayı kapatın.', oldu: function (D) { const d = D.olayDosyasi(); return !!d && d.adim >= 5; }, yap: function (D) { return D.olayKapat('model', 'İşverene ve etkilenen adaylara e-posta ile bildirildi').tamam; } },
      { rol: 'denetci', kime: null, ad: 'Beş adımı kayıttan okur', ne: 'Kayıt tamam', yol: 'ekip-durdur', hedef: 'olay-adimlari', karar: 'K8', bak: true, nasil: 'Her adımın kim tarafından, ne zaman yapıldığını görün.' }] },

    erisim: { ad: 'Kapalı bir kayda erişim', kisa: 'Erişim', simge: 'sahip', ne: 'Veri Gözetmeni bir özgeçmişi görmek istiyor. Amacını yazıyor, Veri Sahibi yalnız o kaydı açıyor.', on: 'Bu akış, sıralama açıkken başlar.', hazir: function (D) { return D.s.acik; }, hazirla: ac, adim: [
      { rol: 'gozetmen', kime: 'sahip', ad: 'Amacını yazıp erişim ister', ne: 'Erişim isteği', yol: 'ekip-kayit', hedef: 'erisim-istek', karar: 'K8', nasil: 'Aday numarası olarak 0417 yazın, kaydı neden görmeniz gerektiğini anlatın.', oldu: function (D) { return !!istek(D); }, yap: function (D) { return D.erisimIste('gozetmen', N, 'Kurs satırını sözlükle karşılaştıracağım').tamam; } },
      { rol: 'sahip', kime: 'gozetmen', ad: 'Yalnız o kaydı açar', ne: 'Tek kayıt, tek gün', yol: 'sahip-panel', hedef: 'erisim-istek', karar: 'K8', nasil: 'Amacı okuyun. "Yalnız bu kaydı aç" ya da nedenini yazıp reddedin.', oldu: function (D) { const i = istek(D); return !!i && i.durum !== 'bekliyor'; }, yap: function (D) { return D.erisimYanitla('sahip', istek(D).no, true, '').tamam; } },
      { rol: 'gozetmen', kime: 'denetci', ad: 'Kaydı görür, bakması kayda geçer', ne: 'Bakma kaydı', yol: 'ekip-kayit/' + N, hedef: 'erisim-istek', karar: 'K8', nasil: 'Kaydı açın. Ad ve kişisel bilgiler size yine kapalı.', oldu: function (D) { return D.olaylar(N).some(function (o) { return o.tur === 'goruntuleme' && /Gözetmen/.test(o.kim); }); }, yap: function (D) { D.kayitAc('gozetmen', N); return true; } },
      { rol: 'denetci', kime: null, ad: 'İsteği, izni ve bakmayı kayıtta görür', ne: 'Kayıt tamam', yol: 'denetci-panel', hedef: 'olay-kaydi', karar: 'K8', bak: true, nasil: 'Süzgeçten "İzin"i seçin: kim, neden istedi, kim açtı?' }] },

    izin: { ad: 'Veri izni geri çekiliyor', kisa: 'İzin', simge: 'izin', ne: 'Veri Sahibi izni kaldırınca sıralama durur. Teknik Ekip kapıyı açamaz, yalnız doğrular.', on: 'Bu akış, sıralama açıkken başlar.', hazir: function (D) { return D.s.acik; }, hazirla: ac, adim: [
      { rol: 'sahip', kime: 'isveren', ad: 'Sıralama iznini kaldırır', ne: 'Gruplar gizlendi', yol: 'sahip-panel', hedef: 'izinler', karar: 'K7', nasil: 'Nedenini yazın ve "İzni kaldır"a basın.', oldu: function (D) { return olay(D, 'izin', /Ön sıralama iznini kaldırdı/); }, yap: function (D) { return D.izinDegistir('sahip', 'siralama', 'Amaç dışı kullanım şüphesi inceleniyor').tamam; } },
      { rol: 'isveren', kime: 'teknik', ad: 'Geliş sırasıyla devam eder', ne: 'İş durmadı', yol: 'isveren-liste', hedef: 'durdu-isveren', karar: 'K12', bak: true, nasil: 'Listenin üstünde sıralamanın neden kapalı olduğunu okuyun.' },
      { rol: 'teknik', kime: 'sahip', ad: 'Hattı çalıştırır, kapının kapandığını doğrular', ne: 'Yayın kapısı kapalı', yol: 'teknik-panel', hedef: 'hat', karar: 'U7', nasil: 'Hattı çalıştırın. Yedinci adım "kapalı" der; açacak bir düğme bulamazsınız.', oldu: function (D) { return hatSonra(D, /Ön sıralama iznini kaldırdı/); }, yap: function (D) { hatCalis(D); return true; } },
      { rol: 'sahip', kime: 'teknik', ad: 'İncelemeyi bitirir, izni yeniden verir', ne: 'İzin geri geldi', yol: 'sahip-panel', hedef: 'izinler', karar: 'K7', nasil: 'Ne değiştiğini yazın ve "İzni yeniden ver"e basın.', oldu: function (D) { return olay(D, 'izin', /Ön sıralama iznini yeniden verdi/); }, yap: function (D) { return D.izinDegistir('sahip', 'siralama', 'İnceleme bitti, amaç doğrulandı').tamam; } },
      { rol: 'teknik', kime: null, ad: 'Hattı yeniden çalıştırır, yayını doğrular', ne: 'Sıralama yayında', yol: 'teknik-panel', hedef: 'hat', karar: 'U7', nasil: 'Hattı bir kez daha çalıştırın; kapı açık olmalı.', oldu: function (D) { return hatSonra(D, /Ön sıralama iznini yeniden verdi/); }, yap: function (D) { hatCalis(D); return true; } }] }
  };
  function hatSonra(D, r) { const o = D.olaylar(), i = o.filter(function (x) { return x.tur === 'izin' && r.test(x.metin); }).slice(-1)[0]; return !!i && o.some(function (x) { return x.tur === 'hat' && x.sira > i.sira; }); }

  function kayit(D) { return D.s.akis = D.s.akis || { secili: 'itiraz' }; }
  function bakildi(D, id, i) { return !!((D.s.akis || {}).bak || {})[id + '-' + i]; }
  /* Hangi adımdayız? En son tamamlanan adımdan sonrası; böylece atlanan "bak" adımı akışı tıkamaz */
  function durum(D, id) {
    const l = AKIS[id].adim; let son = -1;
    l.forEach(function (x, i) { if (x.bak ? bakildi(D, id, i) : x.oldu(D)) son = i; });
    return { simdi: son + 1, toplam: l.length, hazir: !AKIS[id].hazir || !!AKIS[id].hazir(D) || son >= 0 };
  }
  function hazirla(D, id) { if (!durum(D, id).hazir && AKIS[id].hazirla) AKIS[id].hazirla(D); }
  function isaretle(D, id, i) { const k = kayit(D); k.bak = k.bak || {}; k.bak[id + '-' + i] = true; }
  function yap(D, id) {                                    // sıradaki adımı, ekrandaki düğmenin çağırdığı işlevle yapar
    const d = durum(D, id), x = AKIS[id].adim[d.simdi]; if (!x) return false;
    if (x.bak) { isaretle(D, id, d.simdi); IZA.gorev.okundu(D, x.rol, x.yol.split('/')[0]); return true; }
    return x.yap(D) !== false;
  }
  function sayfaAcildi(D, rol, sayfa) {
    Object.keys(AKIS).forEach(function (id) { const d = durum(D, id), x = AKIS[id].adim[d.simdi]; if (d.hazir && x && x.bak && x.rol === rol && x.yol.split('/')[0] === sayfa) isaretle(D, id, d.simdi); });
  }
  IZA.akis = { AKIS: AKIS, durum: durum, hazirla: hazirla, yap: yap, sayfaAcildi: sayfaAcildi, kayit: kayit };
})(globalThis.IZA = globalThis.IZA || {});
