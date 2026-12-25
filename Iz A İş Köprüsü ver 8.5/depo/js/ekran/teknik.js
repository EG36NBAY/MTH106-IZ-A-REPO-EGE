/* teknik.js: Teknik Ekip'in ekranları. Hattı işletir, verilen kararı uygular; karar vermez (karar U7).
   Hattaki her adım gerçekten çalışır ve süresi ölçülür. */
(function (IZA) {
  'use strict';
  const A = IZA.arayuz, Is = IZA.eylemler, IS = IZA.istatistik, GO = IZA.gosterge, ikon = IZA.ikon, kac = A.kac, ui = A.ui, sayi = A.sayi, ekran = A.ekipEkrani, rol = A.rol;
  const NE = {
    alim: ['Başvurular tek bir yerde toplanır ve veri sürümü verilir. Hangi kararın hangi veriyle verildiği bu sürümden bulunur.', 'Hangi verinin alınacağına Aday Verisi Sahibi karar verir.'],
    tekil: ['Aynı ad ve telefonla gelen başvurulardan yalnız sonuncusu okunur. Tek doğru kayıt budur.', 'Eşleştirme kuralını Aday Verisi Sahibi onaylar.'],
    dosya: ['Taranmış görüntü okunamaz. Bu başvurular "karşılamıyor" sayılmaz, kendi grubunda insanı bekler.', 'Eşiği (%5) Aday Verisi Sahibi koyar; aşılınca Kalite ekranında uyarı çıkar.'],
    gizle: ['Ad, okul, yaş, aile, sağlık gibi bilgiler sıralamadan ve özetten önce kapanır. Kapanan metin hâlâ kişisel veridir.', 'Neyin kapanacağını Aday Verisi Sahibi söyler.'],
    oku: ['Üç gerekli ölçüt için sözlükteki ifadeler aranır. Bulunan her ifade satırıyla birlikte saklanır.', 'Sözlüğü Veri Gözetmeni hazırlar, Model Sahibi yayımlar.'],
    grupla: ['Puan verilmez. Dört basit kural başvuruyu bir gruba koyar.', 'Kural değişikliği yeni sürüm ve yeni onay ister.'],
    yayin: ['İlan temiz mi, veri izni var mı, sistem durduruldu mu? Biri tutmazsa sonuç işverene gitmez.', 'İlanı düzelten İşveren, izni veren Veri Sahibi, durduran Model Sahibi. Elle açan bir düğme yoktur.']
  };
  function sure(ms) { return ms === undefined ? '' : ms < 10 ? GO.vir(ms, 1) + ' ms' : sayi(Math.round(ms)) + ' ms'; }
  function adimKutusu(x, i, r, sec) {
    return '<li class="hat-adim' + (r && r.dur ? ' dur' : r && r.uyari ? ' uyarili' : '') + '" id="hat-' + x.id + '"><button type="button" data-is="hatSec:' + x.id + '" aria-pressed="' + (sec === x.id) + '"><span class="ha-no">' + (i + 1) + '</span><b>' + x.ad + '</b><span class="ha-sayi">' + (r ? r.dur ? 'kapalı' : sayi(r.cikan) : '…') + '</span><small>' + (r && r.ms !== undefined && ui.form.hatSon ? sure(r.ms) : 'ölçülmedi') + '</small></button></li>';
  }
  ekran('teknik-panel', function (D) {
    const son = ui.form.hatSon, l = son || IS.hat(D), sec = ui.form.hatSec || (l[6].dur ? 'yayin' : 'dosya'), i = l.findIndex(function (x) { return x.id === sec; }), H = IS.HAT[i], x = l[i], kapi = IS.kapi(D), kap = IS.kapatilan(), ust = kap.tur[0].n, toplam = son ? son.reduce(function (t, a) { return t + a.ms; }, 0) : 0;
    return '<h1>' + (kapi.length ? 'Hat çalışıyor, yayın kapısı kapalı' : 'Hat çalışıyor, sıralama yayında') + '</h1><p class="giris-metin">' + (kapi.length ? kapi.join(' ') + ' Kapıyı siz açamazsınız.' : 'Bütün izinler yerinde. Bir şey değişince önce burada görünür.') + '</p>' + A.siradaki(D, rol()) +
      '<section class="kagit"' + A.bag('hat') + '><div class="baslik-dugme"><h2>Başvurunun geçtiği yedi adım</h2>' + (rol() === 'teknik' ? '<button class="dugme teknik" id="hat-dugme" data-is="hatCalistir">' + ikon('oynat', 18) + (son ? 'Yeniden çalıştır' : 'Hattı baştan çalıştır') + '</button>' : '') + '</div>' +
      '<ol class="hat">' + IS.HAT.map(function (h, j) { return adimKutusu(h, j, l[j], sec); }).join('') + '</ol>' +
      '<div class="hat-ayrinti"><h3>' + (i + 1) + '. ' + H.ad + ': ' + H.ne.charAt(0).toLocaleLowerCase('tr') + H.ne.slice(1) + '</h3><p>' + NE[sec][0] + '</p><p><b>' + (x.dur ? 'Şu an kapalı.' : 'Şu an:') + '</b> ' + x.not + '.</p>' + A.kunye([['Giren ve çıkan', sayi(x.giren) + ' → ' + sayi(x.cikan)], ['Kararı kim verir?', NE[sec][1]], ['Kod', '<code>' + H.dosya + '</code>']]) + '</div></section>' +
      '<div class="pano"><section class="kagit p8"' + A.bag('hat-gunluk') + '><h2>Günlük</h2><pre class="konsol" tabindex="0" aria-label="Hat günlüğü">' + (son ? son.map(function (a) { return '<span class="' + (a.dur ? 'k-dur' : a.uyari ? 'k-uyari' : '') + '">' + (a.id + '        ').slice(0, 8) + (sayi(a.giren) + ' → ' + sayi(a.cikan) + '             ').slice(0, 15) + (sure(a.ms) + '          ').slice(0, 9) + kac(a.kisa || a.not) + '</span>'; }).join('\n') + '\n<span class="k-son">toplam  ' + sure(toplam) + ', ' + IZA.okuma.KURAL + ', ' + D.s.sozluk + ', ' + IZA.veri.bilgi.surum + '</span>' : 'Bu oturumda henüz çalıştırılmadı.\nSüreler çalıştırınca bu cihazda ölçülür.') + '</pre>' + (D.s.hat ? '<p class="ipucu">Son çalıştırma ' + A.tarih(D.s.hat.zaman) + ', ' + D.s.hat.sozluk + '. Olay kaydına yazıldı.</p>' : '') + '</section>' +
      '<section class="kagit p4"><h2>Gizleme neyi kapattı?</h2><div class="cubuklar genis">' + kap.tur.slice(0, 7).map(function (t) { return '<div class="cb-ad">' + t.ad + '</div><div class="cb-yol koyu"><span style="width:' + Math.max(1, 100 * t.n / ust).toFixed(1) + '%"></span></div><div class="cb-sayi">' + sayi(t.n) + '</div>'; }).join('') + '</div><p>' + (kap.talimat ? kap.talimat + ' özgeçmişte sisteme yazılmış bir talimat bulundu; uygulanmadı, işverene söylendi.' : '') + '</p></section></div>' +
      A.katman('hat-neden', '<p>"Veri BT\'nin" cümlesi sık duyulur ama yanlıştır: teknik ekip veriyi saklar ve taşır, ne anlama geldiğine karar vermez. Eşiği, sözlüğü ya da izni siz değiştiremezsiniz; değişince hattı çalıştırıp doğru uygulandığını doğrularsınız.</p>', A.kunye([['Rol', 'Veri emanetçisi (H5 s.6, s.7)'], ['İzin kuralı', 'Sözleşmede izin yoksa ya da süresi dolmuşsa hat çalışmaz (H5 s.16)'], ['Mimari', 'Özgeçmişler ham hâliyle gölde, okuma sonuçları tabloda; aday ve ilan ana veridir (H2). Bu denemede hepsi tarayıcıda.'], ['Dış bağlantı', 'Yok. Sayfa internete istek göndermez.'], ['Süreler', 'Bu cihazda, düğmeye basınca ölçülür; hedef değer değildir']]), 'Teknik ekip neden karar vermez?');
  });
  Is.hatSec = function (D, x) { ui.form.hatSec = x; };
  /* Adımlar sırayla ve gerçekten çalışır; her adım bitince kutusu güncellenir */
  Is.hatCalistir = function (D) {
    const ara = {}, sonuc = [], dugme = document.getElementById('hat-dugme'); let i = 0; if (dugme) dugme.disabled = true;
    IS.HAT.forEach(function (h) { const k = document.getElementById('hat-' + h.id); if (k) { k.classList.add('bekler'); k.querySelector('small').textContent = ''; } });
    (function adim() {
      const h = IS.HAT[i], k = document.getElementById('hat-' + h.id); if (!k) return;   // sayfadan çıkıldı
      k.classList.remove('bekler'); k.classList.add('calisir');
      setTimeout(function () {
        const r = IS.hatAdimi(D, h.id, ara); sonuc.push(r); const k2 = document.getElementById('hat-' + h.id); if (!k2) return;
        k2.classList.remove('calisir'); k2.classList.add('bitti'); k2.querySelector('.ha-sayi').textContent = r.dur ? 'kapalı' : sayi(r.cikan); k2.querySelector('small').textContent = sure(r.ms);
        if (++i < IS.HAT.length) { setTimeout(adim, 140); return; }
        ui.form.hatSon = sonuc; D.hatKaydet(rol(), Math.round(sonuc.reduce(function (t, a) { return t + a.ms; }, 0))); IZA.yenile('Hat çalıştı, sonuç kayda geçti.');
      }, 60);
    })();
    return false;
  };
})(globalThis.IZA);
