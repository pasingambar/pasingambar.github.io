# Website Pasin Gambar (siap untuk GitHub Pages)

Folder ini adalah website statis lengkap: beranda, halaman aktivasi lisensi, dan kebijakan privasi.
Dwibahasa Indonesia/Inggris (tombol **ID | EN** di kanan atas). Tidak butuh server atau database.

## Isi folder
| File | Fungsi |
|---|---|
| `index.html` | Beranda: fitur, harga, cara beli, panduan SmartScreen, FAQ |
| `activate.html` | Halaman link aktivasi: `https://<website>/activate.html#k=<KODE>` |
| `privacy.html` | Kebijakan privasi (wajib untuk Microsoft Store) |
| `assets/config.js` | **Satu-satunya file yang perlu Anda ubah**: link download, WA, email, harga, cara bayar (QRIS/DANA) |
| `assets/site.css`, `assets/site.js` | Tampilan dan teks dua bahasa |
| `assets/img/` | Gambar (dibuat dari `docs/brand/marketing/`) |

## Hosting (sejak 7 Des 2026)
- **Utama:** `https://pasinphoto.web.id`, di VPS Tencent Lighthouse (nginx + HTTPS Let's Encrypt), file di
  `/var/www/pasinphoto.web.id`. DNS di DomaiNesia: record A `@` dan `www` ke IP VPS.
- **Cadangan wajib:** `https://pasingambar.github.io` (repo `pasingambar/pasingambar.github.io`) tetap diperbarui, karena
  aplikasi 1.0.0–1.0.2 membaca `feed.json` dan `api.json` dari sana. Jangan pasang custom domain di repo itu
  (GitHub akan mengalihkan ke domain lain dan feed di aplikasi lama berhenti).
- **Deploy keduanya sekaligus:** `bash tools/deploy-website.sh` (butuh akses SSH ke VPS dan `gh`/git ke GitHub).

## Sebelum/sesudah upload: isi `assets/config.js`
Tombol yang alamatnya masih `REPLACE_ME` otomatis tampil **"Segera hadir"** dan tidak bisa diklik,
jadi website aman diunggah walau belum lengkap. Isi satu per satu begitu datanya ada:

- `downloadUrl`: link installer di GitHub Releases, misalnya
  `https://github.com/pasingambar/download/releases/latest/download/PasinGambar-Setup.exe`
- `storeUrl`: link Microsoft Store (biarkan `''` kalau belum ada, tombolnya disembunyikan)
- `whatsapp`: nomor WA resmi, format `6281234567890`
- `email`: email dukungan
- `protocol`: skema link aktivasi, **harus sama** dengan `protocol` di `src/shared/app-config.ts`
- `products` dan `earlyBird`: **satu-satunya tempat harga**. Aplikasi tidak menampilkan harga; tombol Beli di aplikasi
  membuka `beli.html`, jadi harga baru langsung berlaku untuk semua pembeli
- `payment.qris.image`: gambar QRIS (timpa `assets/img/qris.webp` kalau QRIS berganti); `payment.dana.number`: nomor DANA.
  Kosongkan `''` untuk menyembunyikan salah satunya. Pembeli membayar harga + kode pesanan 3 angka, lalu konfirmasi via WA

Setelah mengubah `config.js`, unggah ulang file itu saja (Add file → Upload files → timpa).

## Pakai domain sendiri (opsional)
Kalau nanti membeli domain (misalnya `pasingambar.my.id`): **Settings → Pages → Custom domain**,
lalu ikuti petunjuk DNS dari GitHub. Ingat untuk mengganti alamat website juga di `src/shared/app-config.ts`.
