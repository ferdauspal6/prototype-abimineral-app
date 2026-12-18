/* Flow canvas — alur keuangan dan laporan ABI Mineral. */
window.FLOW_DATA = {
  meta: {
    title: 'Flow Keuangan & Laporan',
    eyebrow: 'ABI Mineral System',
    subtitle: 'CoA → transaksi → jurnal → buku besar → laporan → Tutup Buku & Kas/Bank',
    version: '2026.12',
    defaultView: 'ringkas',
    ringkas: [
      'coa',
      'finance-income',
      'finance-expense',
      'journal',
      'ledger',
      'report-profit',
      'report-balance',
      'closing-cash',
      'closing-report',
      'closing-export',
    ]
  },
  views: [
    { id: 'ringkas', label: 'Alur Utama' },
    { id: 'all', label: 'Semua Keuangan' },
    { id: 'coa', label: 'CoA & Jurnal', lanes: ['master', 'transactions', 'journals'] },
    { id: 'reports', label: 'Laporan', lanes: ['journals', 'reports'] },
    { id: 'closing', label: 'Tutup Buku & Kas', lanes: ['master', 'journals', 'reports', 'closing'] }
  ],
  lanes: [
    { id: 'master', title: 'Master & CoA', hint: 'Akun dan aturan kategori', x: 40, width: 360, tone: 'slate' },
    { id: 'transactions', title: 'Transaksi', hint: 'Pendapatan, pengeluaran, otomatis', x: 440, width: 400, tone: 'blue' },
    { id: 'journals', title: 'Jurnal & Buku Besar', hint: 'Double-entry dan saldo akun', x: 880, width: 400, tone: 'violet' },
    { id: 'reports', title: 'Laporan', hint: 'Laba rugi, neraca, dana harian', x: 1320, width: 400, tone: 'amber' },
    { id: 'closing', title: 'Tutup Buku & Kas/Bank', hint: 'Laporan periodik dan preview A4', x: 1760, width: 420, tone: 'green' },
    { id: 'accounting', title: 'Mapping COA', hint: 'Akun utama yang dipakai', x: 2220, width: 1020, tone: 'violet' }
  ],
  nodes: [
    {
      id: 'coa', lane: 'master', x: 70, y: 100, w: 300, type: 'entity', icon: 'file',
      title: 'Chart of Accounts', kicker: 'Master akun', role: 'Admin / Keuangan',
      summary: 'Akun Aset, Kewajiban, Ekuitas, Pendapatan, dan Beban dengan saldo normal, akun induk, dan penanda Kas/Bank.',
      tags: ['Auto kode akun', 'Akun sistem', 'Kas / Bank'],
      formulas: [{ label: 'Kode akun', expr: 'prefix tipe (1-5) + nomor urut berikutnya' }],
      coa: [],
      detail: {
        fields: ['Tipe', 'Kode Akun', 'Nama Akun', 'Saldo Normal', 'Akun Induk', 'Status', 'Kas/Bank', 'Deskripsi'],
        notes: [
          'Field Tipe diletakkan paling awal di form Tambah/Edit Akun.',
          'Kode Akun otomatis dibuat saat form dibuka dan saat tipe dipilih/diubah.',
          'Prefix tipe: 1- Aset, 2- Kewajiban, 3- Ekuitas, 4- Pendapatan, 5- Beban.',
          'Kode tetap dapat diedit manual; duplikat ditolak.',
          'Akun sistem terkunci dari edit/hapus; akun yang dipakai jurnal tidak dapat dihapus.'
        ]
      }
    },
    {
      id: 'closing-category', lane: 'master', x: 70, y: 420, w: 300, type: 'entity', icon: 'percent',
      title: 'Kategori Beban Tutup Buku', kicker: 'Klasifikasi laporan', role: 'Keuangan',
      summary: 'Setiap Pengeluaran Lainnya memiliki kategori untuk menyusun laporan Tutup Buku.',
      tags: ['Rutin', 'Operasional', 'Produksi', 'Lainnya'],
      formulas: [], coa: [],
      detail: {
        fields: ['Rutin', 'Operasional', 'Produksi', 'BM & Sales', 'Gudang', 'Mobil', 'Parkir', 'Solar & BBM', 'Lainnya'],
        notes: ['Kategori dipilih di form Pengeluaran Lainnya.', 'Transaksi lama dimigrasikan otomatis berdasarkan akun beban.']
      }
    },
    {
      id: 'permissions', lane: 'master', x: 70, y: 640, w: 300, type: 'entity', icon: 'user',
      title: 'Peran & Permission', kicker: 'Akses laporan', role: 'Admin',
      summary: 'Akses laporan mengikuti role: Supervisor hanya lihat/print/export untuk Tutup Buku dan lihat/print untuk Kas & Bank.',
      tags: ['Admin', 'Manager', 'Supervisor', 'Developer'],
      formulas: [], coa: [],
      detail: {
        notes: [
          'Tutup Buku: Admin, Manager, Supervisor, Developer dapat melihat dan print; export Excel untuk role yang berhak.',
          'Kas & Bank: lihat dan print preview A4.',
          'Tombol Salin Teks tidak digunakan di Tutup Buku maupun Kas & Bank.'
        ]
      }
    },
    {
      id: 'finance-income', lane: 'transactions', x: 480, y: 100, w: 320, type: 'entity', icon: 'trending-up',
      title: 'Pendapatan Lainnya', kicker: 'Transaksi manual', role: 'Keuangan',
      summary: 'Pendapatan di luar penjualan utama: nominal, tanggal, akun pendapatan, kas/bank, keterangan, dan bukti.',
      tags: ['IC/...', 'Auto jurnal', 'Bukti'],
      formulas: [{ label: 'Jurnal', expr: 'Dr Kas/Bank / Cr Akun Pendapatan' }],
      coa: [{ side: 'Dr', code: '1-1100', name: 'Kas / Bank' }, { side: 'Cr', code: '4-9000', name: 'Pendapatan Lain-lain' }],
      detail: {
        fields: ['Tanggal', 'Akun Pendapatan', 'Kas/Bank', 'Nominal', 'Keterangan', 'Bukti'],
        notes: ['Edit transaksi mem-void jurnal lama dan membuat jurnal baru.', 'Hapus transaksi mem-void jurnal terkait.']
      }
    },
    {
      id: 'finance-expense', lane: 'transactions', x: 480, y: 340, w: 320, type: 'entity', icon: 'banknote',
      title: 'Pengeluaran Lainnya', kicker: 'Transaksi manual', role: 'Keuangan',
      summary: 'Beban operasional, listrik, perbaikan, dan pengeluaran lain dengan kategori Tutup Buku.',
      tags: ['OC/...', 'Kategori tutup buku', 'Auto jurnal'],
      formulas: [{ label: 'Jurnal', expr: 'Dr Akun Beban / Cr Kas/Bank' }],
      coa: [{ side: 'Dr', code: '5-1100', name: 'Beban Operasional' }, { side: 'Cr', code: '1-1100', name: 'Kas / Bank' }],
      detail: {
        fields: ['Tanggal', 'Akun Beban', 'Kas/Bank', 'Nominal', 'Kategori Tutup Buku', 'Keterangan', 'Bukti'],
        notes: [
          'Sumber data listrik untuk HPP Harian/Bulanan.',
          'Kategori Tutup Buku dipakai pada laporan Tutup Buku.',
          'Pendapatan/pengeluaran langsung memengaruhi jurnal posted.'
        ]
      }
    },
    {
      id: 'auto-journals', lane: 'transactions', x: 480, y: 580, w: 320, type: 'entity', icon: 'refresh',
      title: 'Jurnal Otomatis Modul Lain', kicker: 'Integrasi transaksi', role: 'Sistem',
      summary: 'Penjualan, HPP, pembelian, DP, penerimaan, pembayaran utang, return, payroll, dan HPP membuat jurnal otomatis.',
      tags: ['Sales', 'Purchasing', 'HPP', 'Payroll'],
      formulas: [], coa: [],
      detail: {
        notes: [
          'Order/pengiriman: Dr Kas/Bank/Piutang / Cr Pendapatan & PPN; HPP Dr 5-1000 / Cr Persediaan.',
          'Pembelian: DP ke 1-1700; penerimaan ke Persediaan/Peralatan/Beban atau Aset jasa; AP ke 2-1100.',
          'Return pembelian Ganti Barang memakai clearing 1-1550; Ganti Biaya memotong 2-1100.',
          'Return penjualan memakai 4-2100 Retur Penjualan dan saldo kredit pelanggan 2-1300.',
          'Payroll dan HPP terhubung ke laporan HPP periode.'
        ]
      }
    },
    {
      id: 'journal', lane: 'journals', x: 920, y: 100, w: 320, type: 'entity', icon: 'file',
      title: 'Jurnal Umum', kicker: 'Double-entry', role: 'Keuangan',
      summary: 'Semua transaksi masuk sebagai jurnal debit-kredit; draft dapat diedit, posted immutable, void wajib alasan.',
      tags: ['Dr = Cr', 'Draft', 'Posted', 'Void'],
      formulas: [{ label: 'Keseimbangan', expr: 'Σ debit = Σ kredit' }],
      coa: [{ side: 'Dr', code: '4-9000', name: 'Contoh akun' }],
      detail: {
        fields: ['No. jurnal (JU/...)', 'Tanggal', 'Deskripsi', 'Source', 'Status', 'Baris debit/kredit', 'Riwayat'],
        notes: [
          'Minimal 2 baris; satu baris hanya debit atau kredit.',
          'Akun nonaktif atau terkunci tidak bisa dipakai di jurnal manual.',
          'Void jurnal manual wajib alasan.'
        ]
      }
    },
    {
      id: 'ledger', lane: 'journals', x: 920, y: 360, w: 320, type: 'entity', icon: 'boxes',
      title: 'Buku Besar & Saldo Akun', kicker: 'Mutasi per akun', role: 'Sistem',
      summary: 'Saldo akun dihitung dari jurnal posted; jurnal void diabaikan dan dapat di-drill-down dari laporan.',
      tags: ['Ledger', 'Saldo normal', 'Drill-down'],
      formulas: [{ label: 'Saldo', expr: 'Σ debit − Σ kredit (debit normal)' }],
      coa: [], detail: {
        notes: [
          'Klik akun di laporan membuka buku besar mutasi akun.',
          'Saldo normal kredit membalik rumus debit − kredit.'
        ]
      }
    },
    {
      id: 'trial-balance', lane: 'journals', x: 920, y: 600, w: 320, type: 'entity', icon: 'calculator',
      title: 'Neraca Saldo', kicker: 'Uji keseimbangan', role: 'Keuangan',
      summary: 'Daftar saldo seluruh akun per tanggal untuk memastikan total debit sama dengan total kredit.',
      tags: ['Per tanggal', 'Seimbang', 'Selisih'],
      formulas: [{ label: 'Selisih', expr: 'total debit − total kredit' }],
      coa: [],
      detail: { notes: ['Menampilkan badge seimbang/selisih.', 'Posisi mengikuti jurnal posted sampai tanggal laporan.'] }
    },
    {
      id: 'report-profit', lane: 'reports', x: 1360, y: 100, w: 320, type: 'entity', icon: 'trending-up',
      title: 'Laba Rugi', kicker: 'Laporan periode', role: 'Keuangan',
      summary: 'Pendapatan, HPP, beban operasional, dan laba bersih untuk rentang tanggal.',
      tags: ['Pendapatan neto', 'HPP', 'Opex'],
      formulas: [{ label: 'Laba bersih', expr: 'pendapatan − HPP − opex' }],
      coa: [], detail: { notes: ['Pendapatan memakai nilai neto (DPP).', 'Filter rentang tanggal dengan dual-calendar.'] }
    },
    {
      id: 'report-balance', lane: 'reports', x: 1360, y: 340, w: 320, type: 'entity', icon: 'file',
      title: 'Neraca', kicker: 'Posisi keuangan', role: 'Keuangan',
      summary: 'Aset lancar/tetap, kewajiban jangka pendek/panjang, ekuitas, dan laba berjalan per tanggal.',
      tags: ['Aset', 'Kewajiban', 'Ekuitas', 'Seimbang'],
      formulas: [{ label: 'Kekayaan', expr: 'Total aset = kewajiban + ekuitas' }],
      coa: [],
      detail: {
        notes: [
          'Akun aset diawali 1-1 masuk aset lancar; kode lain (misal 1-1600, 1-2000, 1-2100) masuk aset tetap.',
          'Akun jasa/aset baru: 1-2000 Aset Tak Berwujud – Software dan 1-2100 Renovasi Bangunan.'
        ]
      }
    },
    {
      id: 'report-fund', lane: 'reports', x: 1360, y: 580, w: 320, type: 'entity', icon: 'wallet',
      title: 'Dana Harian', kicker: 'Kas masuk / keluar', role: 'Keuangan',
      summary: 'Ringkasan dana harian per kas/bank dan tanggal dengan saldo berjalan serta preview A4.',
      tags: ['Harian', 'Saldo', 'Preview A4'],
      formulas: [{ label: 'Saldo akhir', expr: 'saldo awal + masuk − keluar' }],
      coa: [], detail: { notes: ['Header preview memakai pola dr-head yang sama dengan laporan lain.'] }
    },
    {
      id: 'closing-cash', lane: 'closing', x: 1800, y: 100, w: 340, type: 'entity', icon: 'banknote',
      title: 'Laporan Kas & Bank', kicker: 'Tab Laporan', role: 'Keuangan / Supervisor',
      summary: 'Ledger per rekening kas/bank dengan SISA KAS saldo awal, uang masuk, uang keluar, dan saldo berjalan.',
      tags: ['SISA KAS', 'Selisih COA', 'Print A4'],
      formulas: [{ label: 'Saldo akhir', expr: 'SISA KAS + masuk − keluar' }, { label: 'Selisih', expr: 'saldo akhir laporan − saldo COA' }],
      coa: [{ side: 'Dr', code: '1-1100', name: 'Kas Perusahaan' }, { side: 'Dr', code: '1-1200', name: 'Bank BCA' }],
      detail: {
        fields: ['Nomor', 'Tanggal', 'Deskripsi', 'Uang Masuk', 'Uang Keluar', 'Saldo Akhir'],
        notes: [
          'Sumber: jurnal posted pada akun kas/bank terpilih.',
          'Baris pertama SISA KAS adalah saldo sebelum periode.',
          'Menampilkan peringatan selisih jika berbeda dengan saldo COA.',
          'Preview A4 portrait + Print; tanpa Export Excel dan tanpa Salin Teks.'
        ]
      }
    },
    {
      id: 'closing-report', lane: 'closing', x: 1800, y: 440, w: 340, type: 'entity', icon: 'calculator',
      title: 'Laporan Tutup Buku', kicker: 'Tab Laporan', role: 'Keuangan / Supervisor',
      summary: 'Laporan bulanan lengkap semua section Excel: aset, liabilitas, ekuitas, laba rugi, HPP, beban per kategori, dan checklist.',
      tags: ['Draft / Final / Revisi', 'Koreksi manual', 'Modal = Aset − Liabilitas'],
      formulas: [
        { label: 'Modal', expr: 'Total Aset − Total Liabilitas' },
        { label: 'Laba berjalan', expr: 'Pendapatan − HPP − Beban' }
      ],
      coa: [],
      detail: {
        fields: ['Periode', 'Status draft/final/revisi', 'Checklist', 'Snapshot data', 'Koreksi manual per kategori', 'Riwayat revisi'],
        notes: [
          'Data otomatis dari order periode, HPP costAtOrder, payroll posted, jurnal, payables, dan stok.',
          'Semua section Excel dihadirkan; koreksi manual per kategori disimpan di snapshot.',
          'Preview A4 portrait; dari preview tersedia Print A4 dan Export Excel 13 sheet.',
          'Tombol Salin Teks tidak dipakai.'
        ]
      }
    },
    {
      id: 'closing-export', lane: 'closing', x: 1800, y: 820, w: 340, type: 'entity', icon: 'file',
      title: 'Export & Cetak', kicker: 'Output laporan', role: 'Keuangan / Supervisor',
      summary: 'Tutup Buku: preview A4 portrait, Print A4, dan Export Excel multi-sheet. Kas & Bank: preview A4 portrait dan Print.',
      tags: ['A4 Portrait', 'Excel 13 sheet', 'Tanpa Salin Teks'],
      formulas: [], coa: [],
      detail: {
        notes: [
          'Export Excel Tutup Buku memakai SheetJS lokal (assets/vendor/xlsx.full.min.js).',
          'Kas & Bank tidak memiliki export Excel dan tidak memiliki Salin Teks.',
          'Tombol print selalu membuka preview A4 terlebih dahulu.'
        ]
      }
    },
    {
      id: 'acc-kas', lane: 'accounting', x: 2260, y: 100, w: 280, type: 'account', icon: 'coins', title: 'Kas Perusahaan', code: '1-1100', side: 'Debit', summary: 'Kas tunai perusahaan.', tags: [], formulas: [], coa: [] },
    {
      id: 'acc-bank', lane: 'accounting', x: 2260, y: 220, w: 280, type: 'account', icon: 'banknote', title: 'Bank BCA', code: '1-1200', side: 'Debit', summary: 'Rekening bank.', tags: [], formulas: [], coa: [] },
    {
      id: 'acc-inventory', lane: 'accounting', x: 2260, y: 340, w: 280, type: 'account', icon: 'boxes', title: 'Persediaan', code: '1-1400', side: 'Debit', summary: 'Nilai stok barang.', tags: [], formulas: [], coa: [] },
    {
      id: 'acc-clearing', lane: 'accounting', x: 2260, y: 460, w: 280, type: 'account', icon: 'boxes', title: 'Barang Ganti Supplier', code: '1-1550', side: 'Debit', summary: 'Clearing pengganti barang supplier.', tags: [], formulas: [], coa: [] },
    {
      id: 'acc-advance', lane: 'accounting', x: 2260, y: 580, w: 280, type: 'account', icon: 'coins', title: 'Uang Muka Pembelian', code: '1-1700', side: 'Debit', summary: 'DP dan pembayaran awal supplier.', tags: [], formulas: [], coa: [] },
    {
      id: 'acc-software', lane: 'accounting', x: 2260, y: 700, w: 280, type: 'account', icon: 'file', title: 'Aset Tak Berwujud – Software', code: '1-2000', side: 'Debit', summary: 'Software dan lisensi jangka panjang.', tags: [], formulas: [], coa: [] },
    {
      id: 'acc-renovation', lane: 'accounting', x: 2260, y: 820, w: 280, type: 'account', icon: 'file', title: 'Renovasi Bangunan', code: '1-2100', side: 'Debit', summary: 'Renovasi yang dikapitalisasi.', tags: [], formulas: [], coa: [] },
    {
      id: 'acc-ap', lane: 'accounting', x: 2580, y: 100, w: 280, type: 'account', icon: 'receipt', title: 'Utang Usaha', code: '2-1100', side: 'Kredit', summary: 'Utang supplier dari penerimaan.', tags: [], formulas: [], coa: [] },
    {
      id: 'acc-ppn', lane: 'accounting', x: 2580, y: 220, w: 280, type: 'account', icon: 'percent', title: 'PPN Keluaran', code: '2-1200', side: 'Kredit', summary: 'Kewajiban PPN penjualan.', tags: [], formulas: [], coa: [] },
    {
      id: 'acc-credit', lane: 'accounting', x: 2580, y: 340, w: 280, type: 'account', icon: 'wallet', title: 'Saldo Kredit Pelanggan', code: '2-1300', side: 'Kredit', summary: 'Kredit pelanggan dari return.', tags: [], formulas: [], coa: [] },
    {
      id: 'acc-equity', lane: 'accounting', x: 2580, y: 460, w: 280, type: 'account', icon: 'file', title: 'Modal', code: '3-1000', side: 'Kredit', summary: 'Modal pemilik.', tags: [], formulas: [], coa: [] },
    {
      id: 'acc-revenue', lane: 'accounting', x: 2580, y: 580, w: 280, type: 'account', icon: 'trending-up', title: 'Pendapatan Penjualan', code: '4-1000', side: 'Kredit', summary: 'Pendapatan neto (DPP).', tags: [], formulas: [], coa: [] },
    {
      id: 'acc-hpp', lane: 'accounting', x: 2580, y: 700, w: 280, type: 'account', icon: 'calculator', title: 'HPP', code: '5-1000', side: 'Debit', summary: 'Harga pokok penjualan.', tags: [], formulas: [], coa: [] },
    {
      id: 'acc-opex', lane: 'accounting', x: 2580, y: 820, w: 280, type: 'account', icon: 'banknote', title: 'Beban Operasional', code: '5-1100', side: 'Debit', summary: 'Beban operasional harian.', tags: [], formulas: [], coa: [] },
    {
      id: 'acc-maintenance', lane: 'accounting', x: 2900, y: 100, w: 280, type: 'account', icon: 'file', title: 'Beban Pemeliharaan', code: '5-1500', side: 'Debit', summary: 'Perbaikan dan pemeliharaan.', tags: [], formulas: [], coa: [] },
    {
      id: 'acc-overhead', lane: 'accounting', x: 2900, y: 220, w: 280, type: 'account', icon: 'calculator', title: 'Beban Overhead Produksi', code: '5-1800', side: 'Debit', summary: 'Overhead produksi.', tags: [], formulas: [], coa: [] }
  ],
  edges: [
    { from: 'coa', to: 'finance-income', type: 'reference', label: 'akun pendapatan' },
    { from: 'coa', to: 'finance-expense', type: 'reference', label: 'akun beban' },
    { from: 'closing-category', to: 'finance-expense', type: 'reference', label: 'kategori' },
    { from: 'finance-income', to: 'journal', type: 'flow', label: 'jurnal' },
    { from: 'finance-expense', to: 'journal', type: 'flow', label: 'jurnal' },
    { from: 'auto-journals', to: 'journal', type: 'flow', label: 'jurnal otomatis' },
    { from: 'journal', to: 'ledger', type: 'flow', label: 'buku besar' },
    { from: 'ledger', to: 'trial-balance', type: 'flow', label: 'neraca saldo' },
    { from: 'ledger', to: 'report-profit', type: 'reference', label: 'saldo akun' },
    { from: 'ledger', to: 'report-balance', type: 'reference', label: 'saldo akun' },
    { from: 'ledger', to: 'report-fund', type: 'reference', label: 'mutasi kas' },
    { from: 'ledger', to: 'closing-cash', type: 'reference', label: 'jurnal posted' },
    { from: 'ledger', to: 'closing-report', type: 'reference', label: 'snapshot' },
    { from: 'closing-category', to: 'closing-report', type: 'reference', label: 'kategori beban' },
    { from: 'report-profit', to: 'closing-report', type: 'reference', label: 'laba rugi' },
    { from: 'report-balance', to: 'closing-report', type: 'reference', label: 'aset / liabilitas' },
    { from: 'closing-report', to: 'closing-export', type: 'flow', label: 'Excel / print' },
    { from: 'closing-cash', to: 'closing-export', type: 'flow', label: 'print' },
    { from: 'journal', to: 'acc-kas', type: 'journal', label: 'Dr / Cr' },
    { from: 'journal', to: 'acc-ap', type: 'journal', label: 'Dr / Cr' },
    { from: 'journal', to: 'acc-software', type: 'journal', label: 'Dr / Cr' }
  ],
  simulations: {
    'coa-code': {
      title: 'Simulasi Auto Kode Akun',
      subtitle: 'Tipe dipilih di awal form, kode dibuat ulang otomatis',
      steps: [
        { label: 'Tipe', value: 'Beban' },
        { label: 'Prefix', value: '5-' },
        { label: 'Kode otomatis', value: '5-1900', strong: true, note: 'Diambil dari kode urut tertinggi + kelipatan 100' },
        { label: 'Edit manual', value: '5-1999', note: 'Tetap bisa diubah sebelum simpan' },
        { label: 'Ganti tipe ke Aset', value: '1-2200', strong: true, note: 'Kode digenerate ulang mengikuti prefix 1-' }
      ],
      formula: 'Kode akun = prefix tipe + nomor urut berikutnya; duplikat dicegah'
    },
    'closing-modal': {
      title: 'Simulasi Modal Tutup Buku',
      subtitle: 'Modal = Total Aset − Total Liabilitas',
      steps: [
        { label: 'Total Aset', value: 'Rp 100.000.000' },
        { label: 'Total Liabilitas', value: 'Rp 40.000.000' },
        { label: 'Modal', value: 'Rp 60.000.000', strong: true }
      ],
      formula: 'Modal = Total Aset − Total Liabilitas'
    },
    'cash-ledger': {
      title: 'Simulasi Kas & Bank',
      subtitle: 'Kas Perusahaan Desember 2026',
      steps: [
        { label: 'SISA KAS', value: 'Rp 10.000.000' },
        { label: 'Uang Masuk', value: '+ Rp 4.100.000' },
        { label: 'Uang Keluar', value: '− Rp 1.186.000' },
        { label: 'Saldo Akhir', value: 'Rp 12.914.000', strong: true },
        { label: 'Selisih vs COA', value: 'Rp 0', strong: true }
      ],
      formula: 'Saldo akhir = SISA KAS + uang masuk − uang keluar'
    },
    'closing-revision': {
      title: 'Simulasi Tutup Buku',
      subtitle: 'Draft → Final → Revisi',
      steps: [
        { label: 'Draft', value: 'Data otomatis dikumpulkan' },
        { label: 'Checklist', value: 'Semua section diperiksa' },
        { label: 'Final', value: 'Snapshot dikunci', strong: true },
        { label: 'Revisi', value: 'Koreksi manual versi baru', note: 'Riwayat revisi tersimpan' }
      ],
      formula: 'Laporan final menyimpan snapshot; revisi membuat versi baru'
    }
  }
};
