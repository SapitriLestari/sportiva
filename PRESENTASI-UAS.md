# Panduan Demonstrasi UAS — SPORTIVA

## Urutan video (disarankan 7–12 menit)
1. Perkenalan: nama, NIM, nomor absen, tema project.
2. Jelaskan tujuan SPORTIVA sebagai aplikasi pengelolaan inventaris dan penjualan toko perlengkapan olahraga.
3. Dashboard: tunjukkan ringkasan produk, stok, transaksi, omzet, dan stok menipis.
4. Data Produk: cari produk, filter kategori, tambah produk, edit produk, hapus produk. Tunjukkan validasi form.
5. Transaksi: masukkan nama pelanggan, pilih produk, masukkan jumlah, tambahkan ke keranjang, simpan transaksi. Tunjukkan stok berkurang otomatis.
6. Laporan: tunjukkan omzet, jumlah transaksi, unit terjual, produk terlaris, dan tombol cetak.
7. Penjelasan kode: buka `js/app.js`, jelaskan fungsi `getProducts`, `saveData`, `renderProducts`, `addCartItem`, `saveSale`, dan `renderReports`.
8. Tunjukkan penggunaan jQuery pada event pencarian `$("#productSearch").on("input", ...)`.
9. Tutup dengan kesimpulan dan keterbatasan: data disimpan di LocalStorage, belum memakai backend/database.

## Contoh pembukaan
“Assalamu’alaikum warahmatullahi wabarakatuh. Perkenalkan, nama saya Sapitri Lestari, NIM 241091700753, nomor absen 21. Pada Ujian Akhir Semester mata kuliah Pemrograman Web 1, saya membuat aplikasi bernama SPORTIVA, yaitu Inventory & Sales Management untuk studi kasus toko perlengkapan olahraga.”

## Skenario pengujian
- Tambahkan produk dengan data valid: produk muncul di tabel.
- Coba simpan produk tanpa nama atau harga nol: sistem menolak dan menampilkan validasi.
- Cari nama produk: tabel terfilter secara langsung.
- Buat transaksi dengan stok mencukupi: transaksi tersimpan dan stok berkurang.
- Coba jumlah melebihi stok: sistem menolak transaksi.
- Buka laporan: ringkasan berubah mengikuti transaksi yang disimpan.
