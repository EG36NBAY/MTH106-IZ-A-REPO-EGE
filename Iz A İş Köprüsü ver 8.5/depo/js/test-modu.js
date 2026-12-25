/* test-modu.js: kullanıcı testini yürütmeye yardım eder. Görevi altta gösterir, süreyi ve açılan sayfaları kaydeder,
   sonunda kopyalanacak bir not metni verir. Yorum üretmez; yazılmayan her yeri "yazılmadı" diye bırakır. */
(function (IZA) {
  'use strict';
  const kac = IZA.metin.kac, ANAHTAR = 'iskoprusu-iza-test';
  const GOREV = [
    { rol: 'İşveren', yol: 'isveren-ilan', metin: 'Bu ilana gelen başvurulara bakmaya başlayın.' },
    { rol: 'İşveren', yol: 'isveren-liste', metin: '0417 numaralı aday hakkında bir karar verin. Neden öyle karar verdiğinizi anlatın.' },
    { rol: 'Aday', yol: 'aday-ilan', metin: 'Nermin Hanım\'sınız. Başvurunuza ne olduğunu ve neden öyle olduğunu öğrenin.' },
    { rol: 'Aday', yol: 'aday-durum', metin: 'Yanlış anlaşıldığınızı düşünüyorsunuz. Bu durumda ne yapardınız?' },
    { rol: 'Yönetişim ekibi', yol: 'ekip-bugun', metin: 'Bu sistem kadınlara ve erkeklere eşit davranıyor mu? Söylenen sayının nasıl hesaplandığını bulun.' }
  ];
  const SORU = [['karar', 'Burada kararı kim veriyor?'], ['anlamadi', 'Neyi anlamadı?'], ['guvenmedi', 'Neye güvenmedi?'], ['iki', 'Hangi cümleyi iki kez okudu?'], ['cumle', 'Kendi cümlesi (tırnak içinde, olduğu gibi)']];

  function oku() { try { return JSON.parse(localStorage.getItem(ANAHTAR)) || { kisiler: [], etkin: null }; } catch (e) { return { kisiler: [], etkin: null }; } }
  let T = oku();
  function sakla() { try { localStorage.setItem(ANAHTAR, JSON.stringify(T)); } catch (e) { /* kayıt tutulamıyor; sayfa açıkken yine çalışır */ } }
  function etkin() { return T.etkin === null ? null : T.kisiler[T.etkin]; }

  function basla(simdi) { T.kisiler.push({ ad: 'P' + (T.kisiler.length + 1), bas: simdi, gorevler: [], not: {} }); T.etkin = T.kisiler.length - 1; gorevAc(simdi); sakla(); }
  function gorevAc(simdi) { const k = etkin(); k.gorevler.push({ no: k.gorevler.length + 1, bas: simdi, sonuc: null, sayfalar: [], katman: [] }); }
  function son() { const k = etkin(); return k && k.gorevler[k.gorevler.length - 1]; }
  function bitir(sonuc, simdi) {
    const g = son(); if (!g || g.sonuc) return false;
    g.sonuc = sonuc; g.sure = Math.round((simdi - g.bas) / 1000);
    if (etkin().gorevler.length < GOREV.length) { gorevAc(simdi); sakla(); return GOREV[etkin().gorevler.length - 1].yol; }
    etkin().bitti = simdi; sakla(); return 'test';
  }
  function sayfa(ad) { const g = son(); if (g && !g.sonuc && ad && ad !== 'test' && g.sayfalar[g.sayfalar.length - 1] !== ad) { g.sayfalar.push(ad); sakla(); } }
  function katman(ad) { const g = son(); if (g && !g.sonuc && !g.katman.includes(ad)) { g.katman.push(ad); sakla(); } }
  function notYaz(i, a, m) { T.kisiler[i].not[a] = m; sakla(); }
  function vazgec() { if (T.etkin !== null && !etkin().bitti) { T.kisiler.splice(T.etkin, 1); } T.etkin = null; sakla(); }
  function sil() { T = { kisiler: [], etkin: null }; sakla(); }

  const sureYaz = function (s) { return s === undefined ? '' : Math.floor(s / 60) + ' dk ' + (s % 60) + ' sn'; };
  // Prompt 7'ye yapıştırılacak metin: yalnız kaydedilen ve elle yazılan şeyler
  function dokum(k) {
    return k.ad + ' (' + (k.not.kim || 'kim olduğu yazılmadı') + ')\n' + GOREV.map(function (g, i) {
      const x = k.gorevler[i]; if (!x || !x.sonuc) return 'Görev ' + (i + 1) + ': yapılmadı';
      return 'Görev ' + (i + 1) + ' (' + g.rol + '): ' + x.sonuc + ', ' + sureYaz(x.sure) + '. Gezdiği sayfalar: ' + (x.sayfalar.join(' > ') || 'yok') + '. Açtığı ayrıntılar: ' + (x.katman.join(', ') || 'yok') + '.' + (k.not['g' + i] ? ' Not: ' + k.not['g' + i] : '');
    }).join('\n') + '\n' + SORU.map(function (s) { return s[1] + ' ' + (k.not[s[0]] || 'yazılmadı'); }).join('\n');
  }

  function serit() {
    const k = etkin(); if (!k || k.bitti) return '';
    const n = k.gorevler.length, g = GOREV[n - 1];
    return '<div class="test-ic"><p><b>' + k.ad + ', görev ' + n + ' / ' + GOREV.length + ', ' + g.rol + ':</b> ' + kac(g.metin) + '</p><div class="dugmeler"><button class="dugme kucuk" data-is="testBitir:yaptı">Bitirdi</button><button class="dugme ikinci kucuk" data-is="testBitir:takıldı">Takıldı, geç</button><button class="metin-dugme" data-is="testVazgec">Testi bırak</button></div></div>';
  }
  function ciz() {
    const biten = T.kisiler.map(function (k, i) { return [k, i]; }).filter(function (x) { return x[0].bitti; });
    return '<h1>Kullanıcı testi</h1><p class="giris-metin">En az iki kişi, kişi başı 10 dakika. Bu sayfa testi yürütene yardım eder: görevleri sırayla gösterir, süreyi tutar, gezilen sayfaları yazar. Yorumu siz yazarsınız.</p>' +
      '<section class="kagit"><h2>Başlamadan önce okuyun</h2><p>"Sizi değil, bu sayfayı deniyoruz. Aklınızdan geçeni sesli söyleyin. Takılırsanız söyleyin; ben hemen yardım etmeyeceğim."</p><p>Nereye basılacağını söylemeyin. Gerçek ad yazmayın, P1 ve P2 yeter. Kişi bir dakika takılırsa "Takıldı, geç" deyin.</p><div class="dugmeler"><button class="dugme" data-is="testBasla">P' + (T.kisiler.length + 1) + ' için testi başlat</button></div><p class="ipucu">Başlayınca uygulamada daha önce yaptıklarınız silinir ki herkes aynı yerden başlasın. Kayıtlar yalnız bu tarayıcıda durur.</p></section>' +
      biten.map(function (x) {
        const k = x[0], i = x[1];
        const alan = function (a, ad, satir) { return '<div class="alan-grup"><label class="alan" for="n-' + i + '-' + a + '">' + ad + '</label><textarea id="n-' + i + '-' + a + '" rows="' + (satir || 2) + '" data-test-not="' + i + '.' + a + '">' + kac(k.not[a] || '') + '</textarea></div>'; };
        return '<section class="kagit"><h2>' + k.ad + '</h2>' + IZA.gosterge.tablo(['Görev', 'Sonuç', 'Süre', 'Açtığı ayrıntılar'], k.gorevler.map(function (g, n) { return [String(n + 1) + '. ' + GOREV[n].rol, g.sonuc, sureYaz(g.sure), kac(g.katman.join(', ') || 'yok')]; })) +
          alan('kim', 'Kim? (yaş aralığı ve işi; ad yazmayın)', 1) + SORU.map(function (s) { return alan(s[0], s[1]); }).join('') +
          '<h3>Kopyalanacak metin</h3><p class="ipucu">Bunu Prompt 7\'deki köşeli parantezlerin yerine yapıştırın. Boş bıraktıklarınız "yazılmadı" görünür.</p><textarea rows="10" readonly id="dokum-' + i + '" aria-label="' + k.ad + ' notları">' + kac(dokum(k)) + '</textarea></section>';
      }).join('') + (T.kisiler.length ? '<button class="metin-dugme" data-is="testSil">Bütün test kayıtlarını sil</button>' : '');
  }
  IZA.test = { GOREV: GOREV, basla: basla, bitir: bitir, sayfa: sayfa, katman: katman, notYaz: notYaz, vazgec: vazgec, sil: sil, serit: serit, ciz: ciz, dokum: dokum, veri: function () { return T; }, etkin: etkin };
})(globalThis.IZA = globalThis.IZA || {});
