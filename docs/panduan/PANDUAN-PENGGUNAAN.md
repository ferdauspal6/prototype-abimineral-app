# PANDUAN PENGGUNAAN APLIKASI ABI MINERAL

**Sistem Distributor — CV Tou Masagena Mineral**

| Informasi | Keterangan |
|---|---|
| Nama dokumen | Panduan Penggunaan Aplikasi ABI Mineral |
| Versi | 1.0 |
| Tanggal | 21 Desember 2026 |
| Perusahaan | CV Tou Masagena Mineral |
| Aplikasi | ABI Mineral System |
| Isi panduan | Bab 1 Persiapan Master Data, Bab 2 Pembelian, Bab 3 Stock & Produksi, Bab 4 Penjualan, Bab 5 Kepegawaian (HR), Bab 6 Keuangan Operasional, Bab 7 Laporan |

## Tujuan Panduan

Panduan ini menjelaskan cara menyiapkan master data, menjalankan transaksi operasional, dan membaca laporan di aplikasi ABI Mineral.

<div style="page-break-after: always;"></div>

---

# DAFTAR ISI

| Hal. | Bagian | Peran |
|---:|---|---|
| 3 | Akses Sistem & Peran | Semua |
| 4 | **Bab 1 — Persiapan Master Data** |  |
| 4 | 1.1 Master Barang | Admin, Manager |
| 4 | 1.2 Master Produk & Resep | Admin, Manager |
| 5 | 1.3 Master Supplier | Admin, Manager |
| 5 | 1.4 Master Pelanggan & Promo | Admin, Manager, Sales |
| 6 | 1.5 Master Gudang, Pengguna & Role | Admin |
| 6 | 1.6 Bagan Akun (CoA), Rekening, Pajak & Saldo Awal | Admin, Manager |
| 6 | 1.7 Data Pegawai & PIN | Admin, Manager |
| 8 | **Bab 2 — Pembelian** |  |
| 8 | 2.1 Purchase Request | Admin, Manager, Supervisor |
| 8 | 2.2 Purchase Order | Admin, Manager |
| 9 | 2.3 Penerimaan Barang & Jasa | Admin, Manager, Supervisor |
| 9 | 2.4 Utang, DP & Pembayaran Supplier | Admin, Manager, Supervisor |
| 10 | 2.5 Return Pembelian | Admin, Manager, Supervisor |
| 11 | **Bab 3 — Stock & Produksi** |  |
| 11 | 3.1 Produksi | Admin, Manager, Supervisor |
| 11 | 3.2 Stock Opname, Reject & Selisih | Admin, Manager, Supervisor |
| 11 | 3.3 Overhead Alat | Admin, Manager, Supervisor |
| 12 | **Bab 4 — Penjualan** |  |
| 12 | 4.1 Order & Invoice | Sales, Admin, Manager, Supervisor |
| 12 | 4.2 Surat Jalan, Pembayaran, Piutang & Penagihan | Admin, Manager, Supervisor |
| 13 | 4.3 Return Penjualan | Sales, Admin, Manager, Supervisor |
| 14 | **Bab 5 — Kepegawaian (HR)** |  |
| 14 | 5.1 Absensi, Perizinan & Lembur | Admin, Manager |
| 14 | 5.2 Payroll | Admin, Manager |
| 16 | **Bab 6 — Keuangan Operasional** |  |
| 16 | 6.1 Pendapatan & Pengeluaran Lainnya + Jurnal Umum | Admin, Manager |
| 17 | **Bab 7 — Laporan** |  |
| 17 | 7.1 HPP Harian | Admin, Manager |
| 17 | 7.2 HPP Bulanan per Produk | Admin, Manager |
| 18 | 7.3 Tutup Buku | Admin, Manager, Supervisor |
| 18 | 7.4 Kas & Bank | Admin, Manager, Supervisor |
| 19 | 7.5 Laba Rugi, Neraca & Neraca Saldo | Admin, Manager |
| 19 | 7.6 Dana Harian & Laporan Harian Penjualan | Admin, Manager, Supervisor |

<div style="page-break-after: always;"></div>

---

# AKSES SISTEM & PERAN

## Alamat Aplikasi

| Lingkungan | Alamat |
|---|---|
| Pengujian (Beta) | `https://demo.abimineral.com/` |
| Produksi | `https://app.abimineral.com/` |

## Login

**Langkah Penggunaan:**

1. Buka alamat aplikasi sesuai lingkungan yang digunakan.
2. Masukkan username dan kata sandi yang diberikan Admin.
3. Klik **Masuk ke Dashboard**.

**Catatan:** Setelah login, Dashboard menampilkan ringkasan penjualan, piutang, pembelian, stok, dan keuangan. Gunakan shortcut di Dashboard untuk membuka modul terkait.

![Dashboard Aplikasi](screenshots/02-dashboard.png)

*Gambar 1 — Tampilan Dashboard setelah login.*

## Peran Pengguna

| Peran | Akses Utama |
|---|---|
| Admin | Mengelola master data, pengguna, role, dan seluruh transaksi |
| Manager | Approval transaksi, finalisasi HPP, dan laporan |
| Sales | Membuat order dan return penjualan untuk pelanggannya |
| Supervisor | Operasional penjualan, pembelian, stok, piutang, utang, dan laporan |

<div style="page-break-after: always;"></div>

---

# Bab 1 — Persiapan Master Data

Master data diisi sebelum transaksi operasional dijalankan. Pastikan data berikut sudah lengkap agar alur order, pembelian, stok, HR, dan laporan berjalan benar.

## 1.1 Master Barang

**Menu:** Stok & Produksi → Master Barang

**Peran:** Admin, Manager

**Langkah Penggunaan:**

1. Buka tab **Barang**, lalu gunakan filter **Jenis** untuk memilih **Bahan Baku**, **Alat**, atau **Jasa / Non-Stok**.
2. Klik **Tambah Barang**.
3. Isi nama barang, kategori, satuan, harga beli awal, stok, dan stok minimum.
4. Untuk **Jasa / Non-Stok**, pilih **Akun Beban / Aset Tujuan** dan kosongkan stok.
5. Klik **Simpan**.
6. Gunakan tab **Kategori Barang** untuk mengelola kategori barang.

**Catatan:** Barang yang dipakai di resep tidak dapat dihapus; nonaktifkan barang bila tidak digunakan.

![Master Barang](screenshots/03-master-barang.png)

*Gambar 2 — Master Barang dengan filter Bahan Baku.*

## 1.2 Master Produk & Resep

**Menu:** Stok & Produksi → Master Produk

**Peran:** Admin, Manager

**Langkah Penggunaan:**

1. Buka tab **Produk**, lalu klik **Tambah Produk**.
2. Isi kode produk, nama, kategori, satuan, stok minimum, dan status.
3. Isi harga jual untuk setiap tipe harga.
4. Tambahkan komposisi bahan baku (resep) beserta qty per produk.
5. Klik **Simpan**.
6. Gunakan tab **Kategori Produk** dan **Tipe Harga** untuk mengelola data pendukung.

![Master Produk](screenshots/05-master-produk.png)

*Gambar 3 — Master Produk beserta harga jual.*

## 1.3 Master Supplier

**Menu:** Pembelian → Supplier

**Peran:** Admin, Manager

**Langkah Penggunaan:**

1. Klik **Tambah Supplier**.
2. Isi nama supplier, kontak, telepon, email, alamat, dan catatan.
3. Pilih **Skema Pembayaran Default**: Tempo, DP, atau Lunas di Awal.
4. Isi termin atau nominal DP default sesuai skema.
5. Klik **Simpan**.

![Master Supplier](screenshots/06-master-supplier.png)

*Gambar 4 — Daftar Master Supplier.*

## 1.4 Master Pelanggan & Promo

**Menu:** Penjualan → Master Pelanggan / Master Promo

**Peran:** Admin, Manager, Sales

**Langkah Penggunaan:**

1. Buka **Master Pelanggan**, lalu klik **Tambah Pelanggan**.
2. Isi nama, alamat, channel, sales, jadwal kunjungan (pekan/hari), jenis harga, dan kontak.
3. Tandai **Kena PPN** bila pelanggan dikenakan PPN.
4. Klik **Simpan**.
5. Buka **Master Promo**, lalu klik **Buat Promo** untuk mengatur diskon harga atau bonus produk.
6. Isi syarat promo, produk, dan periode promo, lalu simpan.

**Catatan:** Sales hanya melihat pelanggan yang terhubung dengan dirinya.

## 1.5 Master Gudang, Pengguna & Role

**Menu:** Stok & Produksi → Master Gudang; Pengguna → Kelola Pengguna / Kelola Role

**Peran:** Admin

**Langkah Penggunaan:**

1. Buka **Master Gudang**, klik **Tambah Gudang**, isi nama dan alamat gudang, lalu simpan.
2. Buka **Kelola Pengguna**, klik **Tambah Pengguna**.
3. Isi nama, username, email, kata sandi, dan pilih role pengguna.
4. Jika memberi role **Sales**, pilih **Tipe Sales**: Sales Lapangan atau Sales Kantor.
5. Klik **Simpan**.
6. Buka **Kelola Role** untuk membuat role baru dan memilih izin aksesnya.
7. Klik **Tambah Role**, isi nama role, centang izin yang dibutuhkan, lalu simpan.

## 1.6 Bagan Akun (CoA), Rekening, Pajak & Saldo Awal

**Menu:** Keuangan → Bagan Akun (CoA), Daftar Rekening, Pengaturan Pajak, Saldo Awal

**Peran:** Admin, Manager

**Langkah Penggunaan:**

1. Buka **Bagan Akun (CoA)** untuk melihat dan menambah akun.
2. Klik **Tambah Akun**, pilih tipe dan saldo normal, isi nama akun, lalu pilih **Akun Induk** bila akun merupakan sub-akun.
3. Kode akun dibuat otomatis dari tipe akun dan tetap dapat diedit.
4. Untuk akun listrik baru, pilih **Akun Induk: 5-1590 — Beban Listrik** agar tersedia di form HPP.
5. Buka **Daftar Rekening** untuk menambah rekening kas/bank dan melakukan **Mutasi Antar Rekening**.
6. Buka **Pengaturan Pajak** untuk mengaktifkan PPN dan mengatur rate PPN.
7. Buka **Saldo Awal** untuk mencatat saldo awal akun neraca.

**Catatan:** Akun sistem dan akun yang sudah dipakai jurnal tidak dapat dihapus.

![Bagan Akun (CoA) — Beban Listrik](screenshots/19-coa-beban-listrik.png)

*Gambar 5 — Hierarki akun Beban Listrik.*

## 1.7 Data Pegawai & PIN

**Menu:** Kepegawaian (HR) → Data Pegawai

**Peran:** Admin, Manager

**Langkah Penggunaan:**

1. Klik **Tambah Pegawai**.
2. Isi NIP, nama, kelompok, posisi, tanggal masuk, jenis kontrak, gaji pokok, dan uang makan per hari.
3. Isi **PIN Mesin** bila pegawai memiliki PIN absensi. PIN boleh dikosongkan dan harus unik.
4. Isi data bank, nomor rekening, BPJS Ketenagakerjaan, dan BPJS Kesehatan bila ada.
5. Pilih status **Aktif** atau **Nonaktif**. Jika nonaktif, isi tanggal resign.
6. Klik **Simpan Pegawai**.
7. Gunakan tombol **Export** untuk mengunduh data pegawai.

**Catatan:** Saat import absensi, PIN yang cocok dengan NIP akan tersimpan otomatis ke data pegawai.

![Data Pegawai](screenshots/22-data-pegawai.png)

*Gambar 6 — Daftar Data Pegawai.*

<div style="page-break-after: always;"></div>

---

# Bab 2 — Pembelian

Alur pembelian: **Purchase Request → Purchase Order → Penerimaan → Utang/Pembayaran → Return Pembelian**.

## 2.1 Purchase Request

**Menu:** Pembelian → Purchase Request

**Peran:** Admin, Manager, Supervisor

**Langkah Penggunaan:**

1. Klik **Buat PR**.
2. Isi tanggal dan keperluan.
3. Pilih barang, isi qty, dan catatan pada tabel item. Gunakan **Tambah Baris** untuk item lain.
4. Klik **Simpan Draft** untuk menyimpan sementara, atau **Submit** untuk mengajukan PR.
5. Admin/Manager dapat menyetujui PR berstatus **Belum disetujui**.
6. PR yang sudah disetujui dapat diproses menjadi PO.

![Form Purchase Request](screenshots/08-form-pr.png)

*Gambar 7 — Form Purchase Request.*

## 2.2 Purchase Order

**Menu:** Pembelian → Purchase Order

**Peran:** Admin, Manager

**Langkah Penggunaan:**

1. Klik **Buat PO**.
2. Isi tanggal, supplier, skema pembayaran, termin, dan catatan.
3. Pilih **Referensi PR** bila PO dibuat dari PR, lalu centang item yang dipesan.
4. Isi qty, harga, dan catatan pada rincian item.
5. Klik **Tambah Biaya** untuk menambahkan biaya tambahan.
6. Klik **Simpan Draft** atau **Submit**.
7. Manager membuka PO berstatus **Belum disetujui**, lalu klik **Setujui** atau **Tolak**.
8. Untuk skema DP/Lunas di Awal, klik **Bayar DP** atau **Bayar Lunas di Awal** setelah PO disetujui.
9. Gunakan **Preview A4** untuk mencetak atau mengekspor PDF PO.

![Form Purchase Order](screenshots/10-form-po.png)

*Gambar 8 — Form Purchase Order.*

## 2.3 Penerimaan Barang & Jasa

**Menu:** Pembelian → Penerimaan Barang

**Peran:** Admin, Manager, Supervisor

**Langkah Penggunaan:**

1. Klik **Buat Penerimaan**.
2. Pilih PO sumber, gudang, dan isi nomor dokumen supplier.
3. Isi qty diterima per barang atau jasa.
4. Klik **Simpan** untuk menyimpan sebagai draft.
5. Buka aksi penerimaan, lalu klik **Posting** untuk memposting penerimaan.
6. Buka **Preview A4** untuk mencetak dokumen penerimaan.

**Catatan:** Untuk PO jasa/non-stok, pilihan gudang diganti informasi **Jasa / Non-Stok** dan label dokumen menjadi **BAST / Dokumen Supplier**. Stok tidak bertambah untuk item jasa.

![Penerimaan Barang](screenshots/11-penerimaan-barang.png)

*Gambar 9 — Daftar Penerimaan Barang.*

## 2.4 Utang, DP & Pembayaran Supplier

**Menu:** Keuangan → Utang

**Peran:** Admin, Manager, Supervisor

**Langkah Penggunaan:**

1. Buka tab **Utang Usaha**.
2. Gunakan filter status, supplier, dan rentang tanggal untuk mencari utang.
3. Klik **Bayar** pada utang yang akan dibayar.
4. Isi tanggal, nominal, akun kas/bank, keterangan, dan bukti pembayaran.
5. Klik **Simpan**. Status berubah menjadi **Dibayar sebagian** atau **Lunas**.
6. Buka tab **Uang Muka** untuk melihat pembayaran DP/Lunas di Awal dan sisa uang muka.

![Utang Supplier](screenshots/21-utang-supplier.png)

*Gambar 10 — Halaman Utang Supplier.*

## 2.5 Return Pembelian

**Menu:** Pembelian → Return Pembelian

**Peran:** Admin, Manager, Supervisor

**Langkah Penggunaan:**

1. Klik **Buat Return**.
2. Pilih PO yang sudah memiliki penerimaan berstatus **Diposting**.
3. Pilih gudang asal dan isi tanggal return.
4. Isi qty return, kondisi barang, tindakan (**Ganti Barang** atau **Ganti Biaya**), dan keterangan.
5. Klik **Ajukan Return**.
6. Manager membuka detail return, lalu klik **Setujui & Posting** atau **Tolak**.
7. Untuk **Ganti Barang**, gunakan aksi **Terima Ganti Barang** saat barang pengganti diterima.

![Return Pembelian](screenshots/16-return-pembelian.png)

*Gambar 11 — Daftar Return Pembelian.*

<div style="page-break-after: always;"></div>

---

# Bab 3 — Stock & Produksi

Alur stok dan produksi: **Produksi → Stock Opname/Reject/Selisih → Overhead Alat**.

## 3.1 Produksi

**Menu:** Stok & Produksi → Stock Produk

**Peran:** Admin, Manager, Supervisor

**Langkah Penggunaan:**

1. Buka **Stock Produk**, lalu klik **Buat Produksi**.
2. Pilih gudang, produk, tanggal, dan isi hasil produksi.
3. Isi **Selisih** pemakaian bahan bila ada; selisih positif menjadi reject.
4. Klik **Simpan Produksi**.

## 3.2 Stock Opname, Reject & Selisih

**Menu:** Stok & Produksi → Stock Barang → tab Opname / Selisih

**Peran:** Admin, Manager, Supervisor

**Langkah Penggunaan:**

1. Buka **Stock Barang**, tab **Opname**, lalu klik **Buat Opname**.
2. Pilih gudang dan barang, isi qty penyesuaian, lalu isi keterangan.
3. Untuk qty negatif, centang **Set sebagai barang reject**.
4. Klik **Simpan**.
5. Buka tab **Selisih** untuk melihat ringkasan dan detail selisih bahan.

![Stock Barang](screenshots/17-stock-barang.png)

*Gambar 12 — Halaman Stock Barang.*

![Stock Opname Reject](screenshots/18-stock-opname-reject.png)

*Gambar 13 — Form Stock Opname dengan opsi Set sebagai barang reject.*

## 3.3 Overhead Alat

**Menu:** Stok & Produksi → Stock Barang → tab Overhead

**Peran:** Admin, Manager, Supervisor

**Langkah Penggunaan:**

1. Buka tab **Overhead**, lalu klik **Tambah Overhead**.
2. Pilih tanggal, alat, gudang, qty pemakaian, dan kategori.
3. Isi keterangan, lalu klik **Simpan Overhead**.

<div style="page-break-after: always;"></div>

---

# Bab 4 — Penjualan

Alur penjualan: **Order → Surat Jalan → Pembayaran/Piutang/Penagihan → Return Penjualan**.

## 4.1 Order & Invoice

**Menu:** Penjualan → Order

**Peran:** Sales, Admin, Manager, Supervisor

**Langkah Penggunaan:**

1. Klik **Buat Order**.
2. Pilih pelanggan. Jenis harga mengikuti data pelanggan.
3. Pilih produk dan isi qty.
4. Pilih **Metode Pembayaran**: Tunai, Kredit, Transfer, atau Sample gratis (Sales Kantor).
5. Isi diskon khusus bila diperlukan.
6. Klik **Preview Order**, periksa data, lalu submit.
7. Admin/Manager diarahkan ke halaman **Invoice**; Sales diarahkan ke halaman **Order Sukses**.
8. Order yang memerlukan approval dapat disetujui atau ditolak oleh Manager.
9. Buka order dan klik **Print** untuk mencetak invoice.

![Daftar Order](screenshots/12-order-list.png)

*Gambar 14 — Daftar Order.*

## 4.2 Surat Jalan, Pembayaran, Piutang & Penagihan

**Menu:** Penjualan → Order → Surat Jalan; Keuangan → Piutang

**Peran:** Admin, Manager, Supervisor

**Langkah Penggunaan:**

1. Buka tab **Surat Jalan**, lalu klik **Buat Surat Jalan**.
2. Isi periode pengiriman, driver, armada, dan gudang.
3. Centang order yang akan dikirim, klik **Preview**, lalu submit.
4. Buka surat jalan dan klik **Konfirmasi**.
5. Isi pembayaran **Tunai** dan/atau **Transfer** beserta akun bank, lalu klik **Submit**. Sisa pembayaran otomatis menjadi piutang.
6. Buka **Keuangan → Piutang** untuk memantau piutang aktif.
7. Buka tab **Penagihan**, klik **Buat Penagihan**, pilih sales dan piutang, lalu klik **Preview**.
8. Buka penagihan dan klik **Konfirmasi**, isi pembayaran tunai/transfer, lalu simpan.

![Surat Jalan](screenshots/14-surat-jalan.png)

*Gambar 15 — Daftar Surat Jalan.*

## 4.3 Return Penjualan

**Menu:** Penjualan → Return Penjualan

**Peran:** Sales, Admin, Manager, Supervisor

**Langkah Penggunaan:**

1. Klik **Buat Return**.
2. Pilih order yang sudah dikirim.
3. Isi tanggal, alasan return, dan keterangan.
4. Isi qty return per produk dan pilih penyelesaian: **Ganti Biaya** atau **Ganti Barang**.
5. Tambahkan foto kondisi barang bila perlu, lalu ajukan return.
6. Manager membuka detail return, memeriksa qty disetujui, lalu klik **Setujui Return** atau **Tolak**.
7. Setelah disetujui, lanjutkan proses penerimaan, inspeksi, dan penyelesaian return.

![Return Penjualan](screenshots/15-return-penjualan.png)

*Gambar 16 — Daftar Return Penjualan.*

<div style="page-break-after: always;"></div>

---

# Bab 5 — Kepegawaian (HR)

Modul kepegawaian mencakup rekap absensi, perizinan, lembur, dan payroll.

## 5.1 Absensi, Perizinan & Lembur

**Menu:** Kepegawaian (HR) → Rekap Absensi, Perizinan, Lembur

**Peran:** Admin, Manager

**Langkah Penggunaan — Rekap Absensi:**

1. Buka **Rekap Absensi**, lalu klik **Buat Rekap**.
2. Pilih periode dan buka rekap tersebut.
3. Klik **Import** untuk mengunggah file absensi.
4. Periksa hasil pencocokan **PIN → NIP → Nama**, lalu klik **Simpan**.
5. Gunakan ikon pengaturan untuk mengatur jam masuk, toleransi, libur, dan aturan potong HK.

**Langkah Penggunaan — Perizinan & Lembur:**

1. Buka **Perizinan**, lalu tambah data izin/sakit/cuti/alfa beserta jenis potongan.
2. Buka **Lembur**, lalu tambah data lembur dan pilih tipe nominal.
3. Isi nominal atau catatan, lalu simpan.

![Rekap Absensi](screenshots/23-rekap-absensi.png)

*Gambar 17 — Daftar Rekap Absensi.*

## 5.2 Payroll

**Menu:** Kepegawaian (HR) → Payroll

**Peran:** Admin, Manager

**Langkah Penggunaan:**

1. Klik **Buat Payroll**.
2. Pilih periode payroll dan periode absensi, lalu buat draft.
3. Buka payroll draft dan periksa gaji, uang makan, lembur, perizinan, dan BPJS.
4. Klik **Ajukan** untuk submit.
5. Manager membuka payroll berstatus **Belum disetujui**, lalu klik **Setujui** atau **Tolak**.
6. Payroll yang sudah diposting dapat direvisi dengan membuat versi draft baru.
7. Klik **Export**, lalu pilih **Jenis**: **Detail** untuk export biasa, atau **Detail & Banking** untuk format banking **Nomor Rek, Nama, Total Akhir Gaji** (CSV atau Excel; Excel menambahkan sheet **Banking**).

![Payroll](screenshots/25-payroll.png)

*Gambar 18 — Daftar Payroll.*

<div style="page-break-after: always;"></div>

---

# Bab 6 — Keuangan Operasional

Pencatatan pendapatan/pengeluaran lain dan jurnal manual.

## 6.1 Pendapatan & Pengeluaran Lainnya + Jurnal Umum

**Menu:** Keuangan → Pendapatan Lainnya, Pengeluaran Lainnya, Jurnal Umum, Buku Besar

**Peran:** Admin, Manager

**Langkah Penggunaan — Pendapatan/Pengeluaran Lainnya:**

1. Buka **Pengeluaran Lainnya**, lalu klik **Buat Transaksi Pengeluaran**.
2. Isi tanggal, nominal, akun beban, akun kas/bank, kategori tutup buku, keterangan, dan bukti.
3. Klik **Simpan**.
4. Lakukan langkah yang sama di **Pendapatan Lainnya** untuk mencatat pendapatan di luar penjualan utama.

**Langkah Penggunaan — Jurnal Umum:**

1. Buka **Jurnal Umum**, lalu klik **Buat Jurnal**.
2. Isi tanggal dan keterangan.
3. Tambahkan baris jurnal: pilih akun, isi debit atau kredit, dan memo.
4. Pastikan total debit sama dengan total kredit.
5. Klik **Simpan Draft** atau **Posting**.

**Catatan:** Transaksi pendapatan/pengeluaran otomatis membuat jurnal posted. Buka **Buku Besar** untuk melihat mutasi per akun.

![Pengeluaran Lainnya](screenshots/20-pengeluaran-lainnya.png)

*Gambar 19 — Halaman Pengeluaran Lainnya.*

<div style="page-break-after: always;"></div>

---

# Bab 7 — Laporan

Laporan menggunakan data transaksi yang sudah diposting pada modul sebelumnya. Pastikan transaksi penjualan, pembelian, stok, HR, dan keuangan sudah selesai diproses.

## 7.1 HPP Harian

**Menu:** Keuangan → HPP → tab Harian

**Peran:** Admin, Manager

**Langkah Penggunaan:**

1. Buka tab **Harian**, lalu klik **Buat HPP**.
2. Pilih tanggal dan produk. Hasil produksi diambil dari dokumen produksi.
3. Periksa bahan baku dan harga rata-rata yang tampil.
4. Isi biaya produksi: gaji, uang makan, BPJS, listrik, air, overhead, penyusutan, dan penyesuaian HPP per Krt.
5. Klik **Simpan Draft** atau **Finalisasi**.
6. Setelah finalisasi, harga modal produk diperbarui otomatis.
7. Buka detail HPP untuk melihat rincian perhitungan.

![HPP Harian](screenshots/26-hpp-harian.png)

*Gambar 20 — Daftar HPP Harian.*

## 7.2 HPP Bulanan per Produk

**Menu:** Keuangan → HPP → tab Bulanan

**Peran:** Admin, Manager

**Langkah Penggunaan:**

1. Buka tab **Bulanan**, lalu klik **Buat HPP Bulanan**.
2. Pilih produk dan periode.
3. Isi pool biaya bulanan: gaji, uang makan, BPJS, bonusan, reject, air, listrik, dan overhead.
4. Periksa qty Krt, tarif per Krt, HPP per Krt, dan COGS.
5. Klik **Simpan Draft** atau **Finalisasi**.
6. Buka detail HPP Bulanan untuk melihat rincian bonus dan reject.

![HPP Bulanan per Produk](screenshots/27-hpp-bulanan.png)

*Gambar 21 — Daftar HPP Bulanan per Produk.*

## 7.3 Tutup Buku

**Menu:** Keuangan → Laporan → tab Tutup Buku

**Peran:** Admin, Manager, Supervisor

**Langkah Penggunaan:**

1. Buka tab **Tutup Buku**, lalu klik **Buat Tutup Buku**.
2. Pilih periode dan simpan sebagai draft.
3. Buka laporan draft dan periksa seluruh section laporan.
4. Tambahkan koreksi manual bila diperlukan.
5. Klik **Finalisasi** untuk mengunci laporan.
6. Gunakan **Preview / Print** untuk mencetak A4 atau mengekspor Excel.
7. Untuk revisi, buat versi baru dari laporan final.

![Tutup Buku](screenshots/28-tutup-buku.png)

*Gambar 22 — Tab Tutup Buku.*

## 7.4 Kas & Bank

**Menu:** Keuangan → Laporan → tab Kas & Bank

**Peran:** Admin, Manager, Supervisor

**Langkah Penggunaan:**

1. Buka tab **Kas & Bank**.
2. Pilih rekening kas/bank dan periode bulan.
3. Periksa saldo awal, total masuk, total keluar, dan saldo akhir.
4. Klik **Preview & Print** untuk mencetak laporan.

![Kas & Bank](screenshots/29-kas-bank.png)

*Gambar 23 — Laporan Kas & Bank.*

## 7.5 Laba Rugi, Neraca & Neraca Saldo

**Menu:** Keuangan → Laporan

**Peran:** Admin, Manager

**Langkah Penggunaan:**

1. Buka tab **Laba Rugi**, isi rentang tanggal, lalu periksa laporan.
2. Buka tab **Neraca**, isi posisi per tanggal, lalu periksa laporan.
3. Buka tab **Neraca Saldo**, isi posisi per tanggal, dan centang **Tampilkan akun saldo 0** bila diperlukan.
4. Klik nama akun untuk membuka Buku Besar akun tersebut.
5. Klik **Export CSV** atau **Cetak** untuk mengunduh laporan.

## 7.6 Dana Harian & Laporan Harian Penjualan

**Menu:** Keuangan → Laporan → tab Dana Harian; Penjualan → Laporan Harian

**Peran:** Admin, Manager, Supervisor

**Langkah Penggunaan — Dana Harian:**

1. Buka tab **Dana Harian**.
2. Gunakan filter tanggal dan status untuk mencari laporan.
3. Klik **Buat Laporan** untuk membuat laporan dana harian.
4. Buka laporan untuk mencetak preview A4.

**Langkah Penggunaan — Laporan Harian Penjualan:**

1. Buka **Penjualan → Laporan Harian**.
2. Klik laporan yang akan dibuka atau buat laporan baru.
3. Periksa data penjualan dan pengeluaran harian.
4. Klik **Preview / Print** untuk mencetak laporan.


*Panduan Penggunaan Aplikasi ABI Mineral — CV Tou Masagena Mineral.*
