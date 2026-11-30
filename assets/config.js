/*
 * ============================================================
 *  PENGATURAN WEBSITE — cukup ubah file ini saja.
 *  WEBSITE SETTINGS — this is the only file you need to edit.
 * ============================================================
 *  Tombol yang alamatnya masih 'REPLACE_ME' otomatis tampil "Segera hadir"
 *  (tidak bisa diklik), jadi website aman diunggah walau belum lengkap.
 */
window.SITE = {
  // Link download installer .exe (GitHub Releases). Contoh:
  // 'https://github.com/pasingambar/download/releases/latest/download/PasinGambar-Setup.exe'
  downloadUrl: 'https://github.com/pasingambar/download/releases/latest/download/PasinGambar-Setup.exe',

  // Halaman aplikasi di Microsoft Store (kosongkan '' kalau belum ada → tombolnya disembunyikan).
  storeUrl: '',

  // Nomor WhatsApp resmi, format internasional tanpa + dan spasi. Contoh: '6281234567890'
  whatsapp: '62895639127212',

  // Email dukungan. Contoh: 'pasingambar@gmail.com'
  email: 'pasinphotosoftware@gmail.com',

  // Skema link aktivasi, harus SAMA dengan `protocol` di src/shared/app-config.ts. Contoh: 'pasingambar'
  protocol: 'pasingambar',

  // HARGA (Rupiah): satu-satunya tempat harga. Aplikasi tidak menampilkan harga, jadi cukup ubah di sini.
  // earlyBird: true -> harga early bird Unlimited yang dipakai (harga normal tampil dicoret).
  earlyBird: true,
  products: {
    unlimited: { price: 45000, earlyBird: 26000 },
    bisnis5: { price: 144000 },
    bisnis10: { price: 240000 },
  },

  // CARA BAYAR di halaman beli (beli.html). Kosongkan '' untuk menyembunyikan salah satunya.
  // Pembeli membayar harga + kode pesanan 3 angka (101-999), lalu konfirmasi lewat WhatsApp.
  payment: {
    // Gambar QRIS (DANA Bisnis). Kalau QRIS berganti, timpa file assets/img/qris.webp.
    qris: { image: 'assets/img/qris.webp' },
    // Nomor DANA (format 08...). name = nama pemilik akun DANA (opsional, tampil "Atas nama: ...").
    // logo = file logo DANA resmi, misalnya 'assets/img/dana-logo.svg' ('' -> tulisan DANA biru).
    dana: { number: '089637499734', name: '', logo: 'assets/img/dana-logo.png' },
  },

  // Versi terbaru yang ditampilkan di website.
  version: '1.0.1',
}
