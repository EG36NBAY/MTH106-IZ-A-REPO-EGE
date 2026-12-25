/* ikon.js: simgeler, logolar ve kişi çizimleri. Hepsi metin içine gömülü SVG'dir; dışarıdan dosya yüklenmez.
   Simgeler Lucide setindendir (css/IKON-LISANS.txt). Köprü logosu, Karaçam logosu ve yüzler bu ürün için çizildi. */
(function (IZA) {
  'use strict';
  const YOL = {
    isveren: '<path d="M12 12h.01"/><path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M22 13a18.15 18.15 0 0 1-20 0"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    aday: '<path d="M13 19a4 4 0 0 0-8 0"/><path d="M16 10h2"/><path d="M16 14h2"/><circle cx="9" cy="12" r="3"/><rect x="2" y="5" width="20" height="14" rx="2"/>',
    model: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    risk: '<path d="M12 3v18"/><path d="m19 8 3 8a5 5 0 0 1-6 0zV7"/><path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"/><path d="m5 8 3 8a5 5 0 0 1-6 0zV7"/><path d="M7 21h10"/>',
    sahip: '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
    izin: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M6.376 18.91a6 6 0 0 1 11.249.003"/><circle cx="12" cy="11" r="4"/>',
    radar: '<path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/><path d="M4 6h.01"/><path d="M2.29 9.62a10 10 0 1 0 19.02-1.27"/><path d="M16.24 7.76a6 6 0 1 0-8.01 8.91"/><path d="M12 18h.01"/><path d="M17.99 11.66a6 6 0 0 1-2.22 5.01"/><circle cx="12" cy="12" r="2"/><path d="m13.41 10.59 5.66-5.66"/>',
    suz: '<path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"/>',
    uygula: '<path d="m10.852 14.772-.383.923"/><path d="M13.148 14.772a3 3 0 1 0-2.296-5.544l-.383-.923"/><path d="m13.148 9.228.383-.923"/><path d="m13.53 15.696-.382-.924a3 3 0 1 1-2.296-5.544"/><path d="m14.772 10.852.923-.383"/><path d="m14.772 13.148.923.383"/><path d="M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5"/><path d="M4.5 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-.5"/><path d="M6 18h.01"/><path d="M6 6h.01"/><path d="m9.228 10.852-.923-.383"/><path d="m9.228 13.148-.923.383"/>',
    gunluk: '<path d="m7 11 2-2-2-2"/><path d="M11 13h4"/><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>',
    envanter: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    gozetmen: '<path d="M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2"/><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
    denetci: '<path d="m8 11 2 2 4-4"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    teknik: '<path d="m10.852 14.772-.383.923"/><path d="M13.148 14.772a3 3 0 1 0-2.296-5.544l-.383-.923"/><path d="m13.148 9.228.383-.923"/><path d="m13.53 15.696-.382-.924a3 3 0 1 1-2.296-5.544"/><path d="m14.772 10.852.923-.383"/><path d="m14.772 13.148.923.383"/><path d="M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5"/><path d="M4.5 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-.5"/><path d="M6 18h.01"/><path d="M6 6h.01"/><path d="m9.228 10.852-.923-.383"/><path d="m9.228 13.148-.923.383"/>',
    panel: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    ilan: '<path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"/><path d="M8 6v8"/>',
    basvurular: '<path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"/><path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z"/><path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1"/>',
    kapat: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
    bilgi: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    okuma: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8h8"/><path d="M7 12h10"/><path d="M7 16h6"/>',
    durum: '<path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="5" r="3"/>',
    itiraz: '<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M12 15h.01"/><path d="M12 7v4"/>',
    veri: '<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
    gosterge: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
    gelen: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11"/>',
    durdur: '<path d="M10 15V9"/><path d="M14 15V9"/><path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"/>',
    kayit: '<path d="M15 12h-5"/><path d="M15 8h-5"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/><path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"/>',
    kart: '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/>',
    kararlar: '<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',
    uyum: '<path d="M10 18v-7"/><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>',
    esik: '<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',
    katalog: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    sozluk: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><path d="m8 13 4-7 4 7"/><path d="M9.1 11h5.7"/>',
    raci: '<path d="M15 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M21 9H3"/><path d="M21 15H3"/>',
    hat: '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
    test: '<path d="M21 7 6.82 21.18a2.83 2.83 0 0 1-3.99-.01 2.83 2.83 0 0 1 0-4L17 3"/><path d="m16 2 6 6"/><path d="M12 16H4"/>',
    surum: '<path d="M12 22V12"/><path d="m16 17 2 2 4-4"/><path d="M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753"/><path d="M3.29 7 12 12l8.71-5"/><path d="m7.5 4.27 8.997 5.148"/>',
    istek: '<path d="M12 13v8"/><path d="M5 16.75A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742"/><path d="m9 16 3-3 3 3"/>',
    akis: '<path d="m10.586 5.414-5.172 5.172"/><path d="m18.586 13.414-5.172 5.172"/><path d="M6 12h12"/><circle cx="12" cy="20" r="2"/><circle cx="12" cy="4" r="2"/><circle cx="20" cy="12" r="2"/><circle cx="4" cy="12" r="2"/>',
    harita: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
    dene: '<path d="M13 21h8"/><path d="m15 5 4 4"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
    kullanici: '<path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M21.34 15.664a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/><path d="M8 22H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
    ara: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
    bastan: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    menu: '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
    sihir: '<path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/>',
    tik: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    ok: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    geri: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    sag: '<path d="m9 18 6-6-6-6"/>',
    asagi: '<path d="m6 9 6 6 6-6"/>',
    tamam: '<circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/>',
    dikkat: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    alarm: '<path d="M7 18v-6a5 5 0 1 1 10 0v6"/><path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"/><path d="M21 12h1"/><path d="M18.5 4.5 18 5"/><path d="M2 12h1"/><path d="M12 2v1"/><path d="m4.929 4.929.707.707"/><path d="M12 12v6"/>',
    soru: '<circle cx="12" cy="12" r="10"/><path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"/><path d="M12 17h.01"/>',
    bos: '<path d="M10.1 2.182a10 10 0 0 1 3.8 0"/><path d="M13.9 21.818a10 10 0 0 1-3.8 0"/><path d="M17.609 3.721a10 10 0 0 1 2.69 2.7"/><path d="M2.182 13.9a10 10 0 0 1 0-3.8"/><path d="M20.279 17.609a10 10 0 0 1-2.7 2.69"/><path d="M21.818 10.1a10 10 0 0 1 0 3.8"/><path d="M3.721 6.391a10 10 0 0 1 2.7-2.69"/><path d="M6.391 20.279a10 10 0 0 1-2.69-2.7"/>',
    kilit: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    acik: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    kapali: '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
    saat: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    takvim: '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',
    geriAl: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"/>',
    oynat: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
    dur: '<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',
    kopya: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    telefon: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
    posta: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
    ev: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    deneme: '<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"/><path d="M6.453 15h11.094"/><path d="M8.5 2h7"/>',
    imza: '<path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284"/><path d="M3 21h18"/>',
    fosfor: '<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>',
    kalem: '<path d="M13 21h8"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
    damga: '<path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13"/><path d="M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z"/><path d="M5 22h14"/>',
    kisi: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    kisiler: '<path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/>',
    arti: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    eksi: '<path d="M5 12h14"/>',
    cop: '<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    disari: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    zincir: '<path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13"/><path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11"/><path d="m9 15 6-6"/>',
    kod: '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',
    bina: '<path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/>',
    yukari: '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
    asagiEgim: '<path d="M16 17h6v-6"/><path d="m22 17-8.5-8.5-5 5L2 7"/>',
    cagir: '<path d="m16 8 6-6"/><path d="M22 8V2h-6"/><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
    beklet: '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
    olumsuz: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    goz: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="1"/><path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"/>',
    kalkan: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    hedef: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    liste: '<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',
    gonder: '<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"/><path d="M20.7 3.3 9.34 14.66"/>',
    kendi: '<path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"/><path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"/><path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"/>',
    ik: '<circle cx="10" cy="8" r="5"/><path d="M2 21a8 8 0 0 1 10.434-7.62"/><circle cx="18" cy="18" r="3"/><path d="m22 22-1.9-1.9"/>',
    basvuran: '<path d="M2 21a8 8 0 0 1 13.292-6"/><circle cx="10" cy="8" r="5"/><path d="M19 16v6"/><path d="M22 19h-6"/>',
    fincan: '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
    forklift: '<path d="M12 12H5a2 2 0 0 0-2 2v5"/><path d="M15 19h7"/><path d="M16 19V2"/><path d="M6 12V7a2 2 0 0 1 2-2h2.172a2 2 0 0 1 1.414.586l3.828 3.828A2 2 0 0 1 16 10.828"/><path d="M7 19h4"/><circle cx="13" cy="19" r="2"/><circle cx="5" cy="19" r="2"/>',
    hastane: '<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
    karsilastir: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="M15 3v18"/>',
    gorusme: '<path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/><path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"/>',
    rota: '<path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="5" r="3"/>',
    yaz: '<path d="M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z"/><path d="M14.487 7.858A1 1 0 0 1 14 7V2"/><path d="M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516"/><path d="M8 18h1"/>',
    plan: '<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',
    sunum: '<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>'
  };

  // Simge süs değilse yanında yazısı vardır; bu yüzden ekran okuyucudan gizlenir
  function ikon(ad, boy) {
    const b = boy || 20;
    return '<svg class="ikon" width="' + b + '" height="' + b + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + YOL[ad] + '</svg>';
  }

  /* Logo: sarı yol sistemin işi, mavi ayaklar ve halatlar ondan hesap veren insanlar */
  function logo(boy) {
    const b = boy || 40;
    return '<svg class="logo" width="' + b + '" height="' + b + '" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#fff"/><path d="M2.5 21.6 37.5 20.4v6.2L2.5 27.8z" fill="#FBE64A"/><path d="M12.5 10.5v23M27.5 10.5v23" stroke="#1F3FA6" stroke-width="3" stroke-linecap="round"/><path d="M3 21.5c4.200-1.200 7.600-4.800 9.500-10.500 3 7.800 12 7.800 15 0 1.900 5.700 5.300 9.300 9.500 10.500" fill="none" stroke="#1F3FA6" stroke-width="2.200" stroke-linecap="round"/><path d="M20 17.500v5" stroke="#1F3FA6" stroke-width="1.800" stroke-linecap="round"/></svg>';
  }
  function karacam(boy) {
    const b = boy || 40;
    return '<svg class="logo" width="' + b + '" height="' + b + '" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#234B38"/><path d="M20 6 11.500 17h4.200L9 25.500h8.800V31h4.400v-5.500H31L24.300 17h4.200z" fill="#fff"/><path d="M11 34.500h18" stroke="#D9B98A" stroke-width="2.600" stroke-linecap="round"/></svg>';
  }
  // Rol amblemi: kenar bölmesinde ve sekans çiziminde kullanılan kare rozet
  function amblem(rol, boy) {
    const b = boy || 40, k = { isveren: 'urun', aday: 'urun', teknik: 'teknik', kendi: 'urun', ik: 'urun', basvuran: 'urun' }[rol] || 'yonetisim';
    return '<span class="amblem ' + k + '" style="width:' + b + 'px;height:' + b + 'px">' + ikon(rol, Math.round(b * .55)) + '</span>';
  }

  /* Kişiler. Ten, saç, giysi ve ayırt edici tek ayrıntı; hepsi uydurma kişilerdir. */
  const YUZ = {
    ik: { ten: '#EDC4A0', sac: '#3B2417', giysi: '#8A3E63', zemin: '#DCE5FA', arka: '<path d="M17.500 33c-2-14 4-22 14.500-22S48.500 19 46.500 33c-.5 4-2 6.500-4.500 8H22c-2.500-1.500-4-4-4.500-8z"/>', ust: '<path d="M20.500 28.500c-1-9.500 4-15.500 11.500-15.500s12.500 6 11.500 15.500c-1.400-3-2.200-5.400-2.600-8-4.900 2.600-13 2.600-17.800 0-.4 2.600-1.200 5-2.600 8z"/>', ek: '<path d="M24 47.500c3 5 13 5 16 0" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>' },
    isveren: { ten: '#E8B991', sac: '#3A2A20', giysi: '#3E5C9A', zemin: '#DCE5FA', ust: '<path d="M20.500 27c-.8-9 4-14.500 11.800-14.500S44.200 17.500 43.500 27c-1.600-1-2.300-3.300-2.700-5.600-4.400.9-10.700.6-14.800-1.900-.9 3.200-2.600 6-5.500 7.500z"/><path d="M21 30c.3 8 4.500 13.200 11 13.200S42.700 38 43 30c-1.500 3.200-3.400 5.200-5.500 5.800-1.500-1.200-9.500-1.200-11 0-2.100-.6-4-2.600-5.500-5.800z"/>', ek: '<path d="m27 47 5 5 5-5" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>' },
    aday: { ten: '#EFC7A2', sac: '#6B3F26', giysi: '#A4533F', zemin: '#DCE5FA', arka: '<path d="M18 30c-1.500-12 5-18.500 14-18.500S47.500 18 46 30c-.5 6 1 11 3 14.500-9.500 3.500-24.500 3.500-34 0 2-3.500 3.500-8.500 3-14.500z"/>', ust: '<path d="M20.500 27.500C20 18 25 13 32 13s12 5 11.500 14.500c-2.500-1.600-4.600-4.500-5.600-7.500-3.700 4-10.900 6.700-17.400 7.500z"/>' },
    model: { ten: '#F1CDAE', sac: '#1E1A1C', giysi: '#23303F', zemin: '#E1E5E8', arka: '<path d="M17.500 36c-2-15 4-24.500 14.500-24.500S48.500 21 46.500 36c-1.500 2-6 3-6 3h-17s-4.500-1-6-3z"/>', ust: '<path d="M20.500 28C19.500 18.500 24.500 13 32 13s12.500 5.500 11.500 15c-.8-3-1.300-5-2-6.300-6 .8-14 .6-19-.2-.7 1.500-1.300 3.500-2 6.500z"/>', ek: '<path d="m25 45.500 7 8.500 7-8.500" fill="#fff"/><path d="M32 54v8" stroke="#fff" stroke-width="1.500"/>' },
    risk: { ten: '#D9A47A', sac: '#22201F', giysi: '#6D7F73', zemin: '#E1E5E8', ust: '<path d="M20.500 26.500c-1.200-8.500 3.500-14.500 12-14.500 7.500 0 12 5.500 11 14.500-1-1.200-1.700-3-2-5.300-3.500-2.200-6-2.700-9.200-2.700-3.500 0-7 .8-9.700 2.800-.4 2.200-1 4-2.100 5.200z"/>', ek: '<g fill="none" stroke="#22201F" stroke-width="1.500"><circle cx="27" cy="28" r="4"/><circle cx="37" cy="28" r="4"/><path d="M31 27.500h2"/></g>' },
    gozetmen: { ten: '#F0C9A6', sac: '#8C4A24', giysi: '#4F6D8F', zemin: '#E1E5E8', arka: '<circle cx="32" cy="11.500" r="6.500"/>', ust: '<path d="M20.500 28C19.500 18.500 24.500 13.500 32 13.500S44.500 18.500 43.500 28c-1.500-2-2.300-4.300-2.500-6.500-5.500-3.500-12.500-3.500-18 0-.2 2.200-1 4.500-2.500 6.500z"/>', ek: '<g fill="#fff"><circle cx="21" cy="34" r="1.300"/><circle cx="43" cy="34" r="1.300"/></g>' },
    denetci: { ten: '#E3B592', sac: '#8F959B', giysi: '#5A4638', zemin: '#E1E5E8', ust: '<path d="M20.800 28.500c-1.600-3-1.600-8 .9-11 .4 3 .8 4.500 1.700 6-1 1.500-1.900 3-2.600 5zM43.200 28.500c1.600-3 1.600-8-.9-11-.4 3-.8 4.500-1.700 6 1 1.500 1.900 3 2.600 5z"/><path d="M26 35.300c1.800-2 4.200-2.300 6-1.300 1.800-1 4.200-.7 6 1.300-2 1.200-4.300 1.300-6 .4-1.700.9-4 .8-6-.4z"/>', ek: '<path d="m28.500 46 3.500 4 3.500-4" fill="#fff"/>' },
    sahip: { ten: '#E6BC97', sac: '#5C5350', giysi: '#7B3F50', zemin: '#E1E5E8', arka: '<path d="M17 31c-1.500-13 4.500-20 15-20s16.500 7 15 20c-.4 3.500-2.500 6-5 6.500H22c-2.500-.5-4.600-3-5-6.500z"/>', ust: '<path d="M20.500 28c-1-9 3.500-15 11.500-15s12.500 6 11.500 15c-1.200-1.400-1.800-3.200-2-5.200-5.500-.6-10.500-2.300-14-5.300-1.400 3.800-3.800 7.500-7 10.500z"/>', ek: '<path d="M23 45.500 32 57l9-11.500" fill="none" stroke="#F3D9A4" stroke-width="2" stroke-linejoin="round"/><circle cx="32" cy="57.500" r="2" fill="#F3D9A4"/>' },
    teknik: { ten: '#CF9A70', sac: '#2A211C', giysi: '#0B6B5D', zemin: '#DCEFEA', ust: '<path d="M20 25.500c-.5-8.500 4.500-13 12-13s12.500 4.500 12 13c-2-.8-3-2.200-3.500-4-1.500 1-3 1-4.500-.2-1.500 1.200-3.500 1.200-5 0-1.500 1.200-3 1.200-4.500.2-1 .9-2.500 1-3 .3-.5 1.700-1.500 3-3.500 3.700z"/>', ek: '<path d="M24 47c1.500 5 14.500 5 16 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M28.500 51.500v5M35.500 51.500v5" stroke="#fff" stroke-width="1.500" stroke-linecap="round"/>' }
  };
  let sira = 0;
  function yuz(rol, boy) {
    if (rol === 'kendi' || rol === 'basvuran') return siz(rol, boy);
    const y = YUZ[rol], b = boy || 48, no = 'yk' + (++sira);
    return '<svg class="yuz" width="' + b + '" height="' + b + '" viewBox="0 0 64 64" aria-hidden="true"><clipPath id="' + no + '"><circle cx="32" cy="32" r="32"/></clipPath><g clip-path="url(#' + no + ')"><rect width="64" height="64" fill="' + y.zemin + '"/>' +
      '<g fill="' + y.sac + '">' + (y.arka || '') + '</g><path d="M9 68c0-15 10-22 23-22s23 7 23 22z" fill="' + y.giysi + '"/><path d="M27 37h10v9c0 6-10 6-10 0z" fill="' + y.ten + '"/><path d="M27 40.500c3 2.500 7 2.500 10 0v3c-3 2-7 2-10 0z" fill="#000" opacity=".12"/>' +
      '<path d="M21 25c0-8 4.500-12 11-12s11 4 11 12v4c0 8-5 13.500-11 13.500S21 37 21 29z" fill="' + y.ten + '"/><g fill="' + y.sac + '">' + y.ust + '</g><circle cx="27" cy="28.500" r="1.400" fill="#1D1A19"/><circle cx="37" cy="28.500" r="1.400" fill="#1D1A19"/>' + (rol === 'isveren' ? '<path d="M29 37.200c1.800 1.200 4.200 1.200 6 0" fill="none" stroke="#fff" stroke-width="1.500" stroke-linecap="round"/>' : rol === 'denetci' ? '' : '<path d="M28.500 35c2 1.800 5 1.800 7 0" fill="none" stroke="#1D1A19" stroke-width="1.400" stroke-linecap="round"/>') + (y.ek || '') + '</g></svg>';
  }
  // "Siz" olduğunuz ekranlarda çizilmiş bir yüz yoktur; yalnız elinizdeki iş görünür
  function siz(rol, boy) { const b = boy || 48; return '<svg class="yuz" width="' + b + '" height="' + b + '" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#DCE5FA"/><g transform="translate(14 14) scale(1.500)" fill="none" stroke="#1F3FA6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + YOL[rol] + '</g></svg>'; }
  // İşverenin gördüğü aday yüzsüzdür: ad, fotoğraf ve cinsiyet kapalıdır (U3)
  function kimliksiz(boy) {
    const b = boy || 48;
    return '<svg class="yuz" width="' + b + '" height="' + b + '" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#39434D"/><circle cx="32" cy="25" r="10" fill="#fff"/><path d="M14 54c0-11 8-16 18-16s18 5 18 16c-5 5-11 7-18 7s-13-2-18-7z" fill="#fff"/><path d="M18 22.500h28v6H18z" fill="#39434D"/></svg>';
  }
  /* Dosya türü rozeti: başvurunun hangi biçimde geldiği */
  const DOSYA = { PDF: ['#A8322B', 'PDF'], Word: ['#2B579A', 'W'], Form: ['#1F3FA6', ''], 'Taranmış': ['#55616D', ''] };
  function dosya(tur, boy) {
    const b = boy || 26, d = DOSYA[tur], ic = tur === 'Form' ? '<path d="M8 11h8M8 15h8M8 19h5" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/>' : tur === 'Taranmış' ? '<path d="M7.500 12h9M7.500 15.500h9M7.500 19h9" stroke="#fff" stroke-width="1.200" stroke-dasharray="1.500 1.500"/><path d="M5.500 9h13" stroke="#fff" stroke-width="2"/>'
      : '<text x="12" y="18.500" text-anchor="middle" font-size="' + (tur === 'PDF' ? 7 : 10) + '" font-weight="800" fill="#fff" font-family="Atkinson,sans-serif">' + d[1] + '</text>';
    return '<svg class="dosya" width="' + Math.round(b * .86) + '" height="' + b + '" viewBox="0 0 24 28" role="img" aria-label="' + tur + ' dosyası"><path d="M4 1h11l7 7v17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2z" fill="' + d[0] + '"/><path d="M15 1v5a2 2 0 0 0 2 2h5z" fill="#fff" opacity=".35"/>' + ic + '</svg>';
  }

  IZA.ikon = ikon; IZA.ikon.YOL = YOL;
  IZA.logo = { marka: logo, karacam: karacam, amblem: amblem, yuz: yuz, kimliksiz: kimliksiz, dosya: dosya };
})(globalThis.IZA = globalThis.IZA || {});
