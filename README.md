# SPORTIVA — Inventory & Sales Management

Project Ujian Akhir Semester (UAS) Pemrograman Web 1 — Paket D.

## Identitas
- Nama: Sapitri Lestari
- NIM: 241091700753
- Nomor absen: 21
- Tema: Inventory & Sales Management
- Studi kasus: Toko perlengkapan olahraga

## Deskripsi
SPORTIVA adalah aplikasi website front-end untuk membantu pengelolaan toko perlengkapan olahraga. Aplikasi mencakup dashboard, pengelolaan produk dan stok, transaksi penjualan, serta laporan.

## Cara menjalankan
1. Ekstrak folder project.
2. Buka `index.html` menggunakan browser, atau gunakan ekstensi Live Server di Visual Studio Code.
3. Pastikan koneksi internet tersedia untuk memuat Google Fonts dan jQuery CDN.
4. Data disimpan pada LocalStorage browser yang digunakan.

## Halaman
- `index.html` — Dashboard ringkasan toko.
- `products.html` — Tambah, edit, hapus, cari, dan filter produk.
- `sales.html` — Keranjang, validasi transaksi, pencatatan penjualan, dan pengurangan stok otomatis.
- `reports.html` — Ringkasan omzet, jumlah unit, produk terlaris, dan rincian transaksi.

## Fitur dan implementasi ketentuan
- HTML5 semantic elements: `header`, `nav`, `main`, `section`, `article`, `footer`.
- CSS responsif untuk desktop, tablet, dan ponsel.
- JavaScript function: fungsi untuk membaca/menyimpan data, render halaman, transaksi, dan laporan.
- Selection: `find`, `filter`, `querySelector`, `getElementById`.
- Looping: `map`, `forEach`, `reduce`, `filter`.
- Object dan array: data produk, keranjang, serta transaksi.
- DOM dan EventListener: tombol, form, modal, keranjang, dan navigasi.
- jQuery: pencarian produk real-time dan filter kategori pada halaman Data Produk.
- Validasi form: nama, kategori, harga, stok, jumlah pesanan, dan ketersediaan stok.
- LocalStorage: data produk dan transaksi tersimpan di browser.

## Catatan
Aplikasi ini merupakan simulasi front-end tanpa backend/database server. Data LocalStorage hanya tersedia pada browser dan perangkat yang sama. Produk contoh disediakan agar fitur dapat langsung diuji. Hapus atau ubah data contoh sesuai kebutuhan demonstrasi.
