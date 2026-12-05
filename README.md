# Filizadım web sitesi

## Açmak
1. ZIP dosyasını klasöre çıkar.
2. VS Code > File > Open Folder > `filizadim-site`.
3. `index.html` dosyasına çift tıkla (veya VS Code "Live Server" eklentisiyle "Open with Live Server").
Kurulum gerekmez. Yazı tipleri için internet gerekir.

## Hangi dosya ne işe yarar?
- `*.html` : sayfalar (index = ana sayfa)
- `js/sayfalar/` : sayfa içerikleri (yazılar, butonlar) ve davranışları
- `js/bilesenler/` : menü (Navbar), alt bilgi (Footer), kronometre (Takip), bahçe (Magaza)
- `css/` : her bölümün stilleri. Renk ve boyutların çoğu şablonlardaki `style="..."` içindedir.
- `js/ayarlar.js` : site adresi
- `js/runtime.js` : şablonları ekrana çizen küçük motor (değiştirmen gerekmez)

## Yayınlamadan önce
- [E-POSTA ADRESİ] gibi köşeli parantezli alanları doldur.
- Geçmiş etkinlik yazıları örnektir; gerçek bilgilerle değiştir.
- Mesaj formu henüz mesaj göndermiyor.
- Puan, borç ve bahçe yalnızca ziyaretçinin kendi tarayıcısında saklanır.
