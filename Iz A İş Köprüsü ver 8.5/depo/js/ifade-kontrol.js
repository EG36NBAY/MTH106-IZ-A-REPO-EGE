/* ifade-kontrol.js: ilandaki ayrımcı ifadeleri ve olumsuz kararın gerekçesindeki korumalı bilgileri bulur. */
(function (IZA) {
  'use strict';
  const bul = IZA.metin.bul, sozcukler = IZA.metin.sozcukler;

  /* Her satır: konu, aranan ifadeler, neden sorun, yerine ne yazılabilir ('' ise silinmeli). */
  const ILAN = [
    { konu: 'yaş', ifadeler: ['genç ve dinamik', 'genç* … arkadaş*', 'genç … arıyoruz', 'genç … eleman*', 'genç … aday*', 'yeni mezun*', 'yaş* arası', 'yaş* aşma*', 'yaş* altı*', 'yaş* üst*', 'yaş* geçme*', 'yaş* büyük*', 'yaş* küçük*'],
      neden: 'Yaşı ileri olanlara "başvurma" der. Yaşın bu işle ilgisi yok.', oneri: 'işini düzenli yapan', kaynak: 'H9 s.7, H9 s.17 (6701 sayılı Kanun)' },
    { konu: 'cinsiyet', ifadeler: ['askerli*', 'erkek* aday*', 'erkek* eleman*', 'erkek* çalışan*', 'bayan*', 'kadın* aday*', 'kadın* eleman*', 'bay eleman*'],
      neden: 'Askerlik şartı cinsiyet şartı gibi çalışır: Türkiye\'de neredeyse yalnız erkekleri ilgilendirir.', oneri: '', kaynak: 'H9 s.7' },
    { konu: 'görünüm', ifadeler: ['prezantabl*', 'prezentabl*', 'düzgün fizik*', 'güzel görünüm*'],
      neden: 'Görünüşe göre seçim yapılacağını söyler; işin gereği değildir.', oneri: 'müşteriyle açık ve nazik konuşan', kaynak: 'H9 s.17' },
    { konu: 'medeni durum', ifadeler: ['bekar*', 'bekâr*', 'evli', 'evli olma*', 'çocuksuz*'],
      neden: 'Özel hayata bakar; işle ilgisi yoktur.', oneri: '', kaynak: 'H9 s.17' },
    { konu: 'sağlık', ifadeler: ['engeli olmayan … aday*', 'sağlık sorunu olmayan', 'hamile*'],
      neden: 'Sağlık bilgisi özel niteliklidir. İşin fiziksel gereği varsa onu yazın.', oneri: '20 kg\'a kadar koli taşıyabilen', kaynak: 'H6 s.6 (KVKK md. 6)' }
  ];
  const ILAN_MASUM = ['seyahat engel*'];

  function ilan(metin) {
    const w = sozcukler(metin), bulunan = [];
    ILAN.forEach(function (k) {
      k.ifadeler.forEach(function (ifade) {
        // Aynı ifade metinde birden çok geçebilir; ilk eşleşmeden sonrasına da bakılır.
        let kalan = w;
        for (;;) {
          const b = bul(kalan, ifade); if (!b) break;
          if (!bulunan.some(function (x) { return b.bas < x.bit && b.bit > x.bas; }))
            bulunan.push({ bas: b.bas, bit: b.bit, ifade: metin.slice(b.bas, b.bit), konu: k.konu, neden: k.neden, oneri: k.oneri, kaynak: k.kaynak });
          kalan = kalan.filter(function (x) { return x.bas >= b.bit; });
        }
      });
    });
    return bulunan.filter(function (b) { return !ILAN_MASUM.some(function (m) { const y = bul(metin.slice(b.bas, b.bit + 12), m); return !!y; }); })
      .sort(function (a, b) { return a.bas - b.bas; })
      // Aynı satırda aynı konudan iki ifade tek sorundur: "Erkek adaylar için askerliğini"
      .reduce(function (l, x) {
        const o = l[l.length - 1];
        if (o && o.konu === x.konu && !metin.slice(o.bit, x.bas).includes('\n')) { o.bit = x.bit; o.ifade = metin.slice(o.bas, o.bit); } else l.push(x);
        return l;
      }, []);
  }

  const GEREKCE = [
    { konu: 'yaş', ifadeler: ['yaş', 'yaşı', 'yaşlı*', 'yaşça', 'yaşından', 'yaşında*', 'genç', 'genç değil', 'emekli*', 'doğumlu*', 'kuşak*', 'mezuniyet yıl*'] },
    { konu: 'cinsiyet', ifadeler: ['kadın', 'kadın aday*', 'kadın olma*', 'erkek*', 'bayan*', 'kız', 'askerli*'] },
    { konu: 'aile', ifadeler: ['çocuğu*', 'çocuk* var', 'çocuklu*', 'anne*', 'hamile*', 'evli', 'evlendi*', 'bekar*', 'bekâr*', 'doğum izni*'] },
    { konu: 'sağlık', ifadeler: ['hasta', 'hastalı*', 'engelli*', 'ameliyat*'] },
    { konu: 'köken', ifadeler: ['aksan*', 'memleket*', 'şive*', 'yabancı uyruk*'] },
    { konu: 'okul', ifadeler: ['okulu*', 'üniversitesi*', 'lisesi*', 'meslek lise*'] },
    { konu: 'kariyer arası', ifadeler: ['ara vermiş*', 'ara verdi*', 'uzun süre çalışmam*', 'kariyer boşlu*'] },
    { konu: 'uyum', ifadeler: ['kültür* … uym*', 'kültürel uyum*', 'ekibe uym*', 'ekip* … uymaz', 'bize göre değil', 'enerjisi*'] }
  ];
  const NEDEN = {
    'yaş': 'Yaş, karara giremez.', 'cinsiyet': 'Cinsiyet ve onu ele veren bilgiler karara giremez.', 'aile': 'Aile durumu karara giremez.',
    'sağlık': 'Sağlık bilgisi karara giremez.', 'köken': 'Köken ve konuşma biçimi karara giremez.', 'okul': 'Okul adı karara giremez; ne yapabildiğini yazın.',
    'kariyer arası': 'İşe ara vermek çoğu zaman doğum ya da hastalık demektir; karara giremez.', 'uyum': '"Uyum" neyin eksik olduğunu söylemez; adaya da açıklanamaz.'
  };

  function gerekce(metin) {
    const t = String(metin || '').trim(), sorunlar = [];
    if (t.length < 15) return { tamam: false, sorunlar: [{ konu: 'kısa', ifade: '', neden: 'Adayın anlayacağı kadar açık yazın: hangi bilgi eksik ya da yetersiz?' }] };
    GEREKCE.forEach(function (k) {
      for (const ifade of k.ifadeler) {
        const b = bul(t, ifade);
        if (b) { sorunlar.push({ konu: k.konu, ifade: t.slice(b.bas, b.bit), neden: NEDEN[k.konu] }); break; }
      }
    });
    return { tamam: sorunlar.length === 0, sorunlar: sorunlar };
  }
  IZA.ifade = { ilan: ilan, gerekce: gerekce, ILAN: ILAN, GEREKCE: GEREKCE };
})(globalThis.IZA = globalThis.IZA || {});
