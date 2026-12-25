/* sozluk.js: ilan ölçütleri ve onları karşılayan ifadeler (iş sözlüğü).
   Sistemin "bildiği" her şey burada yazılıdır; başka yerde gizli bilgi yoktur. */
(function (IZA) {
  'use strict';

  const olcutler = [
    { id: 'stok', ad: 'Sipariş ya da stok takibi', kisa: 'Stok takibi', gerekli: true, enAzAy: 24, ek: 'en az 2 yıl',
      tanim: 'Bir işte siparişleri ya da stoğu izlemiş, girmiş ya da saymış olmak. Süre, bu işin geçtiği görevlerin toplamıdır.' },
    { id: 'excel', ad: 'Excel\'de tablo ve rapor hazırlama', kisa: 'Excel', gerekli: true,
      tanim: 'Bir tablolama programıyla liste, tablo ya da rapor hazırlayabilmek. Programın adı önemli değildir.' },
    { id: 'iletisim', ad: 'Müşteri ya da tedarikçiyle görüşme', kisa: 'Müşteri iletişimi', gerekli: true,
      tanim: 'İş gereği müşteri ya da tedarikçiyle telefonda, yüz yüze ya da yazılı görüşmüş olmak.' },
    { id: 'program', ad: 'Stok ya da ön muhasebe programı', kisa: 'Stok programı', gerekli: false,
      tanim: 'Stok, sipariş ya da ön muhasebe için bir program kullanmış olmak.' },
    { id: 'ingilizce', ad: 'Temel İngilizce yazışma', kisa: 'İngilizce', gerekli: false,
      tanim: 'Kısa iş yazışmalarını okuyup yanıtlayabilmek.' }
  ];

  /* Sürümler silinmez: eski bir karar, verildiği günkü sözlükle yeniden kurulabilir.
     guclu: tek başına kanıt sayılır. belirsiz: insana sorulur. */
  const surumler = {
    'sözlük-1': {
      tarih: '2026-12-01', onaylayan: 'Model Sahibi', not: 'İlk sürüm',
      ifadeler: {
        stok: { guclu: ['stok* … takip*', 'stok* … takib*', 'sipariş* … takip*', 'sipariş* … takib*', 'sipariş* … girdim', 'sipariş* … hazırladım', 'stok say*', 'stok kontrol*', 'envanter say*'],
          belirsiz: ['depo* … çalış*', 'depo görevli*', 'depo eleman*', 'mal kabul*', 'reyon*'] },
        excel: { guclu: ['excel*', 'tablolama program*', 'hesap tablosu*'],
          belirsiz: ['ms office', 'ofis program*', 'office program*', 'bilgisayar bilgi*'] },
        iletisim: { guclu: ['müşteri* … görüş*', 'müşteri* … yazış*', 'tedarikçi* … görüş*', 'tedarikçi* … yazış*', 'müşteri hizmet*', 'müşteri temsilci*', 'çağrı merkezi*', 'müşteri* … arayıp*', 'tedarikçi* … arayıp*'],
          belirsiz: ['iletişim* güçlü', 'insan ilişki*', 'satış danışman*'] },
        program: { guclu: ['stok program*', 'ön muhasebe program*', 'erp*', 'barkod program*'], belirsiz: ['muhasebe program*'] },
        ingilizce: { guclu: ['ingilizce … yazış*', 'ingilizce orta', 'ingilizce iyi', 'ingilizce ileri'], belirsiz: ['ingilizce*'] }
      }
    }
  };

  // Bu sözler aynı cümledeyse ifade kanıt sayılmaz: "Excel bilmiyorum".
  const olumsuz = ['bilmiyorum', 'deneyimim yok', 'bilgim yok', 'kullanmadım', 'öğrenmek istiyorum', 'hiç çalışmadım'];

  /* Yeni sürüm, öncekinin kopyasına ifade ekler; önceki sürüm değişmeden kalır. */
  function yeniSurum(eski, ekler, bilgi) {
    const no = Object.keys(surumler).length + 1, ad = 'sözlük-' + no;
    const kopya = JSON.parse(JSON.stringify(surumler[eski].ifadeler));
    ekler.forEach(function (e) { kopya[e.olcut].guclu.push(e.ifade); });
    surumler[ad] = { tarih: bilgi.tarih, onaylayan: bilgi.onaylayan, not: bilgi.not, onceki: eski, ekler: ekler, ifadeler: kopya };
    return ad;
  }

  IZA.sozluk = {
    olcutler: olcutler, surumler: surumler, olumsuz: olumsuz, yeniSurum: yeniSurum,
    olcut: function (id) { return olcutler.find(function (o) { return o.id === id; }); }
  };
})(globalThis.IZA = globalThis.IZA || {});
