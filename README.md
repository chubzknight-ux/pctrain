# pctrain

Web app latihan harian dasar panggul (kegel), adduktor dan hip flexor dengan panduan interaktif (animasi, hitung mundur, bunyi dan suara pemandu). Program berganti tiap hari, beban naik otomatis tiap 6 sesi. Bisa dipasang di layar utama HP (PWA) dan jalan tanpa internet.

## Struktur
Tanpa build step, semua di `public/`:
- `index.html` kerangka halaman dan isi Panduan · `style.css` tampilan
- `js/data.js` daftar gerakan, program harian, takaran · `js/figure.js` gambar gerakan · `js/app.js` halaman dan pemutar sesi
- `sw.js` mode offline (selalu ambil versi terbaru saat ada internet) · `manifest.webmanifest` dan ikon

Nomor versi cukup diubah di satu tempat: `VERSION` di `js/app.js`.

## Fitur
- **Lanjutkan sesi**: sesi yang ditinggal di tengah bisa diteruskan di hari yang sama.
- **Versi singkat**: 1 set dan gerakan lebih sedikit (±8-19 menit). Mengisi kalender, tapi tahap hanya naik dari sesi penuh.
- **Pengingat harian** lewat kalender HP, **cadangan** riwayat (.json).
- Sesi tercatat hanya kalau minimal separuh waktunya dijalani.

## Deploy
Cloudflare → Workers & Pages → Create → Pages → Import an existing Git repository → pilih repo ini. Build command dikosongkan, build output directory: `public`. Setiap push ke `main` otomatis ter-deploy ke pctrain.pages.dev.

Riwayat latihan tersimpan di browser HP masing-masing (localStorage).
