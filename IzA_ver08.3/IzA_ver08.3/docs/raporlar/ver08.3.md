# ver08.3 raporu · İş kimden kime geçiyor?

**25.12.2026** · ver8 olduğu gibi duruyor.

## Ne değişti?

- **"İş nasıl ilerliyor?" sayfası:** dört yönetişim akışı sekans olarak çiziliyor. Üstte kişiler, altta kimden kime ne geçtiği.
  - Bir itirazın yolculuğu (12 adım, 7 kişi)
  - Acil durdurma (7 adım)
  - Kapalı bir kayda erişim (4 adım)
  - Veri izninin geri çekilmesi (5 adım)
- **Üç kullanım yolu:** "Bana yol gösterin" deyince rehber altta eşlik ediyor, yapılacak yer sarı çerçeveyle görünüyor. "Kendiliğinden oynat" sunum için. İsteyen kenar bölmesinden kendisi geziyor.
- **İş devri:** bir işlem başka birine iş düşürünce bildirimde "Sıra Selin Hanım'da, ekranına geç" çıkıyor.
- **Danışılan görüşü:** yeni sürüm yayımlanmadan Risk ve Uyum görüş yazıyor. Görüş kararı bağlamıyor; danışmadan yayımlanırsa denetimde kırmızı çıkıyor.

## Hangi hoca kuralı?

- H5 s.3 ve s.10: sahibi belirsiz iş kalmıyor; hesap veren ile danışılan ayrı.
- H6 s.7: hazırlayan yayımlamıyor, isteyen onaylamıyor.
- H11 s.8: olayın beş adımı sırayla.

## Test

131 test geçti (11'i yeni). Dört akış, arayüzdeki gerçek düğmelerle iki ekran boyutunda sonuna kadar oynatıldı.

## Ne eksik?

- RACI, katalog, veri sözleşmesi, AB Yasası ve yönerge haritası ekranları 08.4'te geliyor.
- Kullanıcı testi yapılmadı.

## Nerede yanıldım?

- Rehber, "bak" adımını sayfa açılır açılmaz bitmiş sayıyordu; kullanıcı neye bakacağını okuyamadan sıradakine geçiyordu.
- Bir adım, o sayfada bulunmayan bir yeri gösteriyordu. Artık test her adımın hedefini ekranda arıyor.

**Commit mesajı:** `feat: yönetişim akışları, rehber ve iş devri`
