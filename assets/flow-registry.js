/* Daftar flow operasional. Tambahkan entri baru di sini agar otomatis muncul di dropdown. */
window.FLOW_REGISTRY = [
  {
    id:'main', short:'Utama', label:'Flow Utama', path:'main/',
    tone:'blue', badge:'Lengkap',
    description:'Alur penjualan lengkap: order, invoice, pengiriman, piutang, penagihan, return, dan akuntansi.'
  },
  {
    id:'penjualan', short:'Penjualan', label:'Return Penjualan', path:'penjualan/',
    tone:'rose', badge:'Return',
    description:'Invoice dan Cek Pengiriman sampai approval, penjemputan, inspeksi, credit, replace, dan laporan harian.'
  },
  {
    id:'pembelian', short:'Pembelian', label:'Return Pembelian', path:'pembelian/',
    tone:'cyan', badge:'Return',
    description:'PO dan penerimaan barang sampai approval, posting stok, utang supplier, ganti barang, dan jurnal.'
  }
];
