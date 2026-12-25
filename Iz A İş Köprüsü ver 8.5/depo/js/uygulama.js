/* uygulama.js: adres çubuğundaki yola göre kişiyi ve ekranı çizer, tıklamaları ilgili işleve iletir, yapılanları tarayıcıda saklar. */
(function (IZA) {
  'use strict';
  const Y = IZA.yonetisim, A = IZA.arayuz, KB = IZA.kabuk, ui = A.ui, kac = A.kac, ANAHTAR = 'iskoprusu-iza-08';   // ver8'in kaydından ayrı durur
  let saklanabilir = true, okundu = false;
  const EKIP_AGIR = ['ekip-bugun', 'ekip-itiraz', 'ekip-durdur', 'ekip-kart', 'gozetmen-panel', 'model-panel', 'risk-panel', 'teknik-panel', 'ekip-esik', 'gozetmen-katalog', 'gozetmen-hazirlik', 'model-kapilar', 'model-aciklama', 'model-izleme', 'risk-uyum', 'risk-kayit', 'teknik-guvenlik', 'teknik-test'], ATOLYE = ['kendi-plan', 'kendi-sonuc', 'basvuran-ilan', 'basvuran-durum', 'ik-masa', 'ik-gorusme', 'ik-sozluk'];

  function oku() { try { const s = JSON.parse(localStorage.getItem(ANAHTAR)); return s && s.olaylar ? s : null; } catch (e) { saklanabilir = false; return null; } }
  function sakla() { try { localStorage.setItem(ANAHTAR, JSON.stringify(D.s)); localStorage.setItem(ANAHTAR + '-kisi', ui.rol || ''); } catch (e) { saklanabilir = false; } }
  let D = IZA.durum.yeni(oku());
  try { ui.rol = localStorage.getItem(ANAHTAR + '-kisi') || null; } catch (e) { ui.rol = null; }

  const kok = document.getElementById('uygulama'), duyuru = document.getElementById('duyuru');
  function yol() { const p = location.hash.replace(/^#\/?/, '').split('/'); return { ad: p[0], no: p[1] }; }

  /* Yönetişim görünümü: data-y taşıyan her öğenin yanına hangi karara dayandığını yazar */
  function yonetisimCiz() {
    kok.querySelectorAll('[data-y]').forEach(function (el, i) {
      const b = Y.baglar[el.dataset.y], k = Y.karar(b.karar), n = document.createElement('details'); n.className = 'y-not';
      n.innerHTML = '<summary>' + k.no + ': ' + kac(k.soru) + '</summary><p>' + kac(b.ne) + '</p><dl class="kunye"><dt>Karar</dt><dd>' + kac(k.karar) + '</dd><dt>Neden</dt><dd>' + kac(k.neden) + '</dd><dt>Hesap veren</dt><dd>' + k.a + '</dd><dt>Kaynak</dt><dd>' + kac(k.kaynak) + '</dd><dt>Yönetişim öğesi</dt><dd>' + b.oge.map(function (o) { return o + '. ' + kac(Y.ogeler[o]); }).join('; ') + '</dd></dl>';
      if (el.classList.contains('deneme')) { el.appendChild(n); return; }
      const kutu = /^(SECTION|ASIDE)$/.test(el.tagName), dis = el.closest('.giris-metin') && !kutu ? el.closest('.giris-metin') : el;
      if (kutu) el.insertBefore(n, el.firstChild); else dis.insertAdjacentElement('afterend', n);
    });
  }

  // Yetki kişiye bağlıdır: ekip ekranları hangi rolle çizileceğini ui.form.rol'den okur
  function kisiSec(sayfa) { const r = Y.kimin(sayfa, ui.rol); if (r) { ui.rol = r; if (Y.ekip[r]) ui.form.rol = r; } return r; }
  function sayfaYap(rol, sayfa, ic) {
    const yan = document.getElementById('yanlik'), kayma = yan ? yan.scrollTop : 0;
    kok.innerHTML = '<a class="atla" href="#icerik" data-is="icerige">İçeriğe geç</a>' + KB.yanlik(D, rol, sayfa) + '<div class="sahne">' + KB.ustCubuk(D, rol) + (rol ? KB.masa(D, rol, sayfa) : '') + '<main id="icerik" tabindex="-1">' + ic + '</main></div>';
    document.getElementById('yanlik').scrollTop = kayma;
    kok.querySelectorAll('.sekmeler [aria-current], .giris-sekme [aria-current], .bolumler [aria-current], .haftalar [aria-current]').forEach(function (sekme) { const s = sekme.parentNode; if (s.scrollWidth > s.clientWidth) s.scrollLeft = sekme.offsetLeft - 40; });
  }

  function ciz(yeniSayfa) {
    const y = yol(), e = Y.ekran(y.ad), rol = e ? kisiSec(y.ad) : null; let ic;
    const odak = document.activeElement && document.activeElement.id, ad = document.activeElement && document.activeElement.name, deger = document.activeElement && document.activeElement.value, kay = window.scrollY;
    if (e && !okundu && ((['isveren-panel', 'isveren-liste', 'isveren-kapat'].includes(e.id) && D.s.acik) || EKIP_AGIR.includes(e.id))) {   // ilk açılışta 1.200 başvuru gerçekten okunur
      sayfaYap(rol, y.ad, '<p class="bekle" role="status">' + IZA.ikon('okuma', 28) + A.sayi(D.aktifler().length) + ' başvuru okunuyor…</p>');
      setTimeout(function () { D.gruplar(); okundu = true; ciz(true); }, 60); return;
    }
    const il = e && ATOLYE.includes(e.id) && IZA.atolye.secili(D);
    if (il && !IZA.atolye.hazirMi(il) && IZA.atolye.mod(il) === 'sirali' && !IZA.atolye.engeller(il).length) {   // bin başvurulu bir ilan ilk kez açılıyor
      sayfaYap(rol, y.ad, '<p class="bekle" role="status">' + IZA.ikon('okuma', 28) + A.sayi(IZA.atolye.sayi(il)) + ' uydurma başvuru kuruluyor ve okunuyor…</p>');
      setTimeout(function () { IZA.atolye.gruplar(il); ciz(true); }, 60); return;
    }
    if (!y.ad) ic = IZA.giris.ciz(D);
    else if (y.ad === 'anlat') ic = IZA.giris.anlat(D);
    else if (y.ad === 'size') ic = IZA.giris.size(D);
    else if (y.ad === 'akis') ic = IZA.akisEkrani.ciz(D);
    else if (y.ad === 'harita') ic = IZA.haritaEkrani.ciz(D, y.no);
    else if (y.ad === 'test') ic = IZA.test.ciz();
    else if (y.ad === 'dene') ic = '<div id="dene">' + IZA.ekranDene.ciz(D) + '</div>';
    else if (!e) ic = '<h1>Böyle bir sayfa yok</h1><p>Bağlantı eski ya da eksik olabilir.</p><a class="dugme" href="#/">Başlangıca dön</a>';
    else {
      const f = IZA.ekranlar[y.ad];
      if (yeniSayfa) { if (f.acilinca) f.acilinca(D, y.no); IZA.gorev.okundu(D, rol, y.ad); IZA.akis.sayfaAcildi(D, rol, y.ad); sakla(); }
      try { ic = f(D, y.no); }
      catch (h) { console.error(h); ic = '<h1>Bu sayfa açılamadı</h1><div class="hata"><p>Kayıtlı bilgiler bozulmuş olabilir. Baştan başlarsanız düzelir; yaptığınız denemeler silinir.</p></div><button class="dugme" data-is="bastan">Baştan başla</button>'; }
    }
    sayfaYap(rol, y.ad, (['anlat', 'size', ''].includes(y.ad) ? '' : IZA.giris.rotaSeridi(D)) + (saklanabilir ? '' : '<div class="not"><p>Tarayıcınız kayıt tutmaya izin vermiyor. Sayfayı kapatırsanız yaptıklarınız silinir.</p></div>') + ic);
    if (ui.yonetisim) yonetisimCiz();
    const rh = IZA.test.serit() ? null : IZA.akisEkrani.rehber(D, rol, y.ad), rk = document.getElementById('rehber'); rk.innerHTML = rh ? rh.html : ''; rk.hidden = !rh; document.body.classList.toggle('rehberde', !!rh);
    const hedef = rh && rh.hedef && kok.querySelector('main [data-y="' + rh.hedef + '"]'); if (hedef) hedef.classList.add('rehber-hedef');
    if (y.ad === 'dene') IZA.ekranDene.bagla(document.getElementById('dene'), D);
    const serit = document.getElementById('test-serit'), st = IZA.test.serit(); serit.innerHTML = st; serit.hidden = !st; document.body.classList.toggle('testte', !!st); if (yeniSayfa) IZA.test.sayfa(e ? e.ad : 'Başlangıç');
    document.title = (e ? e.ad : y.ad === 'test' ? 'Kullanıcı testi' : y.ad === 'dene' ? 'Kuralları dene' : y.ad === 'akis' ? 'İş nasıl ilerliyor?' : y.ad === 'harita' ? 'Ders haritası' : y.ad === 'anlat' ? 'Ne anlatıyor?' : y.ad === 'size' ? 'Size göre' : 'Başlangıç') + ' | İşKöprüsü';
    if (yeniSayfa) { window.scrollTo(0, y.ad === 'isveren-liste' ? listeYeri : 0); if (!ilk) document.getElementById('icerik').focus({ preventScroll: true }); }
    else {
      window.scrollTo(0, kay);
      const o = odak ? document.getElementById(odak) : ad ? kok.querySelector('[name="' + ad + '"][value="' + deger + '"]') : null; if (o) o.focus({ preventScroll: true });
    }
    const hataKutu = !yeniSayfa && kok.querySelector('.hata[role=alert]'); if (hataKutu) hataKutu.scrollIntoView({ block: 'nearest' });
    if (ui.kaydir) { const s = document.getElementById(ui.kaydir); ui.kaydir = null; if (s) s.scrollIntoView({ block: 'center' }); }
    if (ui.odak) { const s = document.getElementById(ui.odak); ui.odak = null; if (s) s.focus(); }
    ilk = false;
  }
  let ilk = true, zamanlayici, listeYeri = 0;
  // Listeden bir başvuru açılınca dönüşte aynı yere gelinir
  document.addEventListener('click', function (o) { const a = o.target.closest('.liste a'); if (a && yol().ad === 'isveren-liste') listeYeri = window.scrollY; else if (o.target.closest('.gruplar, .yanlik, .sekmeler')) listeYeri = 0; }, true);
  // Kısa bildirim. kime: iş başka birine geçtiyse onun ekranına giden bağlantı da çıkar
  function duyur(m, kime) {
    clearTimeout(zamanlayici); duyuru.textContent = m || ''; if (!m) return;
    if (kime) { const P = Y.kisiler[kime], a = document.createElement('a'); a.href = '#/' + IZA.gorev.liste(D, kime)[0].yol; a.dataset.rol = kime; a.textContent = kime === 'kendi' ? 'Sıra sizde, işveren ekranına geç' : kime === 'basvuran' ? 'Sıra başvuranda, ekranına geç' : 'Sıra ' + IZA.akisEkrani.de(P.kisi) + ', ekranına geç'; duyuru.appendChild(document.createTextNode(' ')); duyuru.appendChild(a); const s = document.querySelector('#kisi-' + kime + ' .sayac'); if (s) s.classList.add('yeni'); }
    zamanlayici = setTimeout(function () { duyuru.textContent = ''; }, kime ? 9000 : 4500);
  }

  IZA.eylemler.bastan = function () { try { localStorage.removeItem(ANAHTAR); } catch (e) { /* kayıt yok */ } D = IZA.durum.yeni(); IZA.D = D; Object.assign(ui, { acik: {}, form: {}, hata: {}, secili: null, silSor: false, rol: null }); okundu = false; if (location.hash.length > 2) location.hash = '#/'; return 'Her şey silindi, baştan başlıyorsunuz.'; };
  /* Kullanıcı testi */
  IZA.eylemler.testBasla = function () { IZA.eylemler.bastan(); IZA.test.basla(Date.now()); ui.hepsiAcik = ui.yonetisim = false; location.hash = '#/' + IZA.test.GOREV[0].yol; };
  IZA.eylemler.testBitir = function (d, sonuc) { const h = IZA.test.bitir(sonuc, Date.now()); if (!d.s.acik) { d.ilanDuzelt(IZA.durum.ILAN_TEMIZ); d.siralamayiAc(); }   // ilk görevde takılan kişi de ikinciye geçebilsin
    if (h) location.hash = '#/' + h; };
  IZA.eylemler.testVazgec = function () { IZA.test.vazgec(); location.hash = '#/test'; };
  IZA.eylemler.testSil = function () { IZA.test.sil(); return 'Test kayıtları silindi.'; };
  IZA.eylemler.silSor = function () { ui.silSor = true; }; IZA.eylemler.silVazgec = function () { ui.silSor = false; };
  /* Telefonda kenar bölmesi üstten açılan bir perdedir */
  function menu(ac) { ui.menu = ac; document.body.classList.toggle('menu-acik', ac); const m = document.getElementById('menu-ac'); if (m) m.setAttribute('aria-expanded', ac); const h = ac ? document.querySelector('.yanlik [aria-current], .kisi-tus') : m; if (h) h.focus(); }
  IZA.eylemler.menuAc = function () { menu(!ui.menu); return false; }; IZA.eylemler.menuKapat = function () { menu(false); return false; };
  IZA.eylemler.icerige = function () { document.getElementById('icerik').focus(); return false; };

  function calistir(kod) {
    const i = kod.indexOf(':'), ad = i < 0 ? kod : kod.slice(0, i), f = IZA.eylemler[ad]; if (!f) { console.error('Eylem yok: ' + ad); return; }
    const once = location.hash, isler = IZA.gorev.anahtarlar(D), m = f(D, i < 0 ? undefined : kod.slice(i + 1));
    if (m === false) return;
    const kime = /^(bastan|test|akis|rehber)/.test(ad) || (D.s.akis || {}).rehber ? null : IZA.gorev.devir(D, isler, ui.rol)[0];
    sakla(); if (location.hash === once) ciz(false); duyur(m, kime);
  }
  IZA.yenile = function (m) { sakla(); ciz(false); duyur(m); };   // kendi zamanında biten işler (veri hattı) için
  function formYaz(anahtar, deger) { const p = anahtar.split('.'); if (p.length === 1) ui.form[p[0]] = deger; else (ui.form[p[0]] = ui.form[p[0]] || {})[p[1]] = deger; }

  document.addEventListener('click', function (o) {
    const k = o.target.closest('a[data-rol]');   // kişi değişimi: önce kim olduğu, sonra hangi sayfa
    if (k) { ui.rol = k.dataset.rol || null; ui.menu = false; document.body.classList.remove('menu-acik'); if (k.getAttribute('href') === (location.hash || '#/')) { o.preventDefault(); ciz(true); } return; }
    const d = o.target.closest('[data-is]'); if (d) { o.preventDefault(); calistir(d.dataset.is); return; }
    const a = o.target.closest('[data-ac]'); if (a) { const k = a.dataset.ac, acikti = a.getAttribute('aria-expanded') === 'true'; ui.acik[k] = !acikti; a.setAttribute('aria-expanded', !acikti); document.getElementById('ic-' + k).hidden = acikti; if (!acikti) IZA.test.katman(a.textContent); }
  });
  document.addEventListener('submit', function (o) { const f = o.target.closest('[data-form-is]'); if (f) { o.preventDefault(); calistir(f.dataset.formIs); } });
  document.addEventListener('input', function (o) { const f = o.target.dataset && o.target.dataset.form; if (f) formYaz(f, o.target.value); const n = o.target.dataset && o.target.dataset.testNot; if (n) { const p = n.split('.'); IZA.test.notYaz(+p[0], p[1], o.target.value); document.getElementById('dokum-' + p[0]).value = IZA.test.dokum(IZA.test.veri().kisiler[+p[0]]); } });
  document.addEventListener('change', function (o) {
    const d = o.target.dataset || {};
    if (d.karar) { formYaz('karar-' + d.karar + '.sonuc', o.target.value); delete ui.hata['karar-' + d.karar]; ciz(false); }
    if (d.secim) { formYaz(d.secim, o.target.type === 'checkbox' ? o.target.checked : o.target.value); delete ui.hata[d.secim.split('.')[0]]; ciz(false); }
    if (d.secimIs) calistir(d.secimIs + ':' + o.target.value);
    if (d.itiraz) { formYaz('itiraz.' + d.itiraz, o.target.value); delete ui.hata.itiraz; ciz(false); }
    if (d.ayar) { ui[d.ayar] = o.target.checked; if (d.ayar === 'hepsiAcik') ui.acik = {}; ciz(false); }
  });
  document.addEventListener('keydown', function (o) { if (o.key === 'Escape' && ui.menu) menu(false); });
  // Köprüde bir parçanın üzerine gelince altındaki satır o kişinin ne yaptığını söyler
  function anlat(o) { const p = o.target.closest && o.target.closest('[data-anlat]'), y = document.querySelector('.yol-durum'); if (!y) return; if (p) { const P = Y.kisiler[p.dataset.anlat]; y.innerHTML = '<b>' + P.kisi + ', ' + P.rol + '.</b> ' + P.is; } else if (o.type !== 'focusin') { const d = IZA.giris.yolDurumu(D); y.innerHTML = '<b>' + d[0] + '.</b> ' + d[1]; } }
  document.addEventListener('pointerover', anlat); document.addEventListener('focusin', anlat);
  // Çizimdeki bir parçanın sayısı, üzerine gelince ya da dokununca balonda okunur
  const balon = document.createElement('div'); balon.id = 'ipucu'; balon.hidden = true; document.body.appendChild(balon);
  document.addEventListener('pointerover', function (o) {
    const h = o.target.closest && o.target.closest('[data-ipucu]'); if (!h) { balon.hidden = true; return; }
    balon.textContent = h.dataset.ipucu; balon.hidden = false; const k = h.getBoundingClientRect(), g = balon.offsetWidth;
    balon.style.left = Math.max(8, Math.min(innerWidth - g - 8, k.left + k.width / 2 - g / 2)) + 'px'; balon.style.top = Math.max(8, k.top - balon.offsetHeight - 8) + 'px';
  });
  window.addEventListener('scroll', function () { balon.hidden = true; }, { passive: true });
  // Aynı sayfada yalnız bölüm değiştiyse okur olduğu yerde kalır; başka sayfaya geçince başa dönülür
  let oncekiAd = yol().ad;
  window.addEventListener('hashchange', function () { const ad = yol().ad, ayni = ad === oncekiAd && !!document.querySelector('.bolumler'); oncekiAd = ad; ui.secili = null; ui.hata = {}; ui.menu = false; document.body.classList.remove('menu-acik'); ciz(!ayni); });
  IZA.D = D;
  ciz(true);
})(globalThis.IZA);
