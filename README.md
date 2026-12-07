# Tomorrowland Tayland – Statik Site (GitHub Pages)

WordPress gerektirmeyen, saf HTML + CSS + biraz JavaScript ile yapılmış site.
Veritabanı, eklenti, tema yok → çok hızlı açılır, GitHub Pages'te **ücretsiz** barınır.

## Dosyalar

```
index.html                                        → Ana sayfa
tomorrowland-nerede/index.html                    → Nerede olacak? (eski adresle aynı)
tomorrowland-tayland-2026-biletler/index.html     → Bilet fiyatları (eski adresle aynı)
otel-ve-konaklama-bangkok-mu-pattaya-mi/index.html→ Otel ve konaklama (eski adresle aynı)
404.html                                          → Bulunamayan sayfa
assets/style.css                                  → Tüm tasarım
assets/main.js                                    → Menü, geri sayım, animasyonlar
favicon.svg, robots.txt, sitemap.xml, CNAME
```

Sayfa adresleri WordPress'tekiyle **birebir aynı**, yani Google'daki sıralamanız ve paylaşılmış linkler bozulmaz.

## GitHub Pages'e yükleme (5 dakika)

1. github.com'da yeni bir repo oluşturun (ör. `tomorrowlandtayland`), **Public** seçin.
2. Repo sayfasında **Add file → Upload files** deyin, bu klasörün **içindeki her şeyi**
   (klasörleri dahil) sürükleyip bırakın → **Commit changes**.
3. **Settings → Pages** bölümüne gidin:
   - *Source*: **Deploy from a branch**
   - *Branch*: **main** / **(root)** → **Save**
4. Aynı sayfada *Custom domain* kutusuna `tomorrowlandtayland.com` yazın → **Save**.
   (CNAME dosyası zaten hazır.)

## Alan adını (domain) GitHub'a yönlendirme

Domaini aldığınız firmanın (GoDaddy, Natro, İsimtescil, Cloudflare vb.) DNS panelinde:

| Tür   | Ad / Host | Değer                    |
|-------|-----------|--------------------------|
| A     | @         | 185.199.108.153          |
| A     | @         | 185.199.109.153          |
| A     | @         | 185.199.110.153          |
| A     | @         | 185.199.111.153          |
| CNAME | www       | KULLANICIADINIZ.github.io |

- Eski WordPress hostingine ait `@` A kayıtlarını silin.
- DNS'in yayılması birkaç dakika ile birkaç saat sürebilir.
- Sonra **Settings → Pages → Enforce HTTPS** kutusunu işaretleyin.

## Sık yapılacak değişiklikler

- **WhatsApp linki değişirse:** tüm dosyalarda `https://chat.whatsapp.com/EDTxTs2ARQKDRz2f5dLAsw`
  geçen yerleri yeni linkle değiştirin (VS Code'da *Ctrl+Shift+H* → Tümünü değiştir).
- **Üye sayısı (300+):** `index.html` ve alt sayfalarda "300+" yazan yerler.
- **Geri sayım tarihi:** `index.html` içinde `data-start="2026-12-11T00:00:00+07:00"`
  (Tayland saati). Festival başlayınca otomatik "Festival başladı!" yazısına döner.
- **Metinler:** İlgili `index.html` dosyasını GitHub'da açıp kalem ✏️ simgesiyle düzenleyebilirsiniz;
  kaydettikten 1-2 dakika sonra site güncellenir.
