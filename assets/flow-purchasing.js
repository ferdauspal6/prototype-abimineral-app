/* Flow canvas — alur pembelian / purchasing ABI Mineral. */
window.FLOW_DATA = {
  meta: {
    title: 'Flow Pembelian',
    eyebrow: 'ABI Mineral System',
    subtitle: 'Master item → PR → PO (Tempo / DP / Lunas) → penerimaan barang & jasa → utang → pembayaran',
    version: '2026.12',
    defaultView: 'ringkas',
    ringkas: [
      'pr',
      'po',
      'scheme',
      'dp-payment',
      'po-logistics',
      'receipt-barang',
      'receipt-jasa',
      'payable',
      'advance',
      'pay-payable',
    ]
  },
  views: [
    { id: 'ringkas', label: 'Alur Utama' },
    { id: 'all', label: 'Semua Alur' },
    { id: 'request', label: 'PR & PO', lanes: ['master', 'request', 'payment'] },
    { id: 'receiving', label: 'Penerimaan', lanes: ['payment', 'receiving', 'payable'] },
    { id: 'payable', label: 'Utang & Bayar', lanes: ['receiving', 'payable'] },
    { id: 'accounting', label: 'Akuntansi', lanes: ['payable', 'accounting'] }
  ],
  lanes: [
    { id: 'master', title: 'Master Item', hint: 'Barang, alat, jasa, dan supplier', x: 40, width: 360, tone: 'slate' },
    { id: 'request', title: 'PR & PO', hint: 'Permintaan dan pesanan pembelian', x: 440, width: 400, tone: 'blue' },
    { id: 'payment', title: 'Skema Pembayaran', hint: 'Tempo, DP, Lunas di Awal', x: 880, width: 400, tone: 'amber' },
    { id: 'receiving', title: 'Penerimaan', hint: 'Barang / jasa dan BAST', x: 1320, width: 400, tone: 'cyan' },
    { id: 'payable', title: 'Utang & Pembayaran', hint: 'AP, uang muka, pelunasan', x: 1760, width: 400, tone: 'rose' },
    { id: 'accounting', title: 'Akuntansi', hint: 'Jurnal otomatis dan COA', x: 2200, width: 760, tone: 'violet' }
  ],
  nodes: [
    {
      id: 'item-master', lane: 'master', x: 70, y: 100, w: 300, type: 'entity', icon: 'box',
      title: 'Master Barang / Jasa', kicker: 'Master item', role: 'Admin',
      summary: 'Bahan baku, alat, dan jasa / non-stok. Jasa memiliki akun tujuan beban atau aset dan tidak memiliki stok.',
      tags: ['Bahan Baku', 'Alat', 'Jasa / Non-Stok'],
      formulas: [{ label: 'Kode akun jasa', expr: 'Dr beban/aset tujuan saat penerimaan' }],
      coa: [],
      detail: {
        fields: ['Kode', 'Nama', 'Jenis item', 'Kategori', 'Satuan', 'Harga default', 'Stok', 'Akun beban / aset jasa'],
        notes: [
          'Jenis item: Bahan Baku (material), Alat (tool), Jasa / Non-Stok (service).',
          'Jasa tidak muncul di resep produksi, produksi, stock opname, peringatan stok minimum, atau return pembelian.',
          'Akun jasa dipilih dari akun beban tidak terkunci atau akun aset (misal 5-1500, 5-1100, 1-1600, 1-2000, 1-2100).',
          'Item baru dapat ditambahkan dari dropdown item di form PR/PO melalui aksi Tambah Barang.'
        ]
      }
    },
    {
      id: 'supplier', lane: 'master', x: 70, y: 420, w: 300, type: 'entity', icon: 'user',
      title: 'Supplier', kicker: 'Master pemasok', role: 'Admin',
      summary: 'Data supplier, kontak, termin, skema pembayaran default, dan nominal DP default.',
      tags: ['Termin', 'Skema default', 'DP default'],
      formulas: [], coa: [],
      detail: {
        fields: ['Kode', 'Nama', 'Kontak', 'Alamat', 'Skema pembayaran', 'Termin (hari)', 'DP default', 'Status'],
        notes: ['Skema dan DP supplier hanya prefill; tetap bisa diubah di PO.', 'Supplier nonaktif tidak muncul di pilihan PO baru.']
      }
    },
    {
      id: 'pr', lane: 'request', x: 480, y: 100, w: 320, type: 'entity', icon: 'file',
      title: 'Purchase Request', kicker: 'Permintaan pembelian', role: 'Requester',
      summary: 'Draft PR berisi item, qty, keperluan, dan requester. Tidak membuat jurnal, utang, atau perubahan stok.',
      tags: ['Draft', 'Submitted', 'Approved'],
      formulas: [], coa: [],
      detail: {
        fields: ['No. PR', 'Tanggal', 'Keperluan', 'Requester', 'Item', 'Qty', 'Catatan'],
        notes: [
          'Status: draft → submitted → approved → processing → completed (+ rejected / cancelled).',
          'Admin dan Manager yang membuat PR langsung auto approve saat submit.',
          'Satu PR dapat dipecah menjadi beberapa PO untuk supplier berbeda.'
        ]
      }
    },
    {
      id: 'pr-approval', lane: 'request', x: 480, y: 320, w: 320, type: 'decision', icon: 'check',
      title: 'Approval PR', kicker: 'Persetujuan', role: 'Admin / Manager',
      summary: 'PR disetujui atau ditolak; PR approved/processing dapat dibuatkan PO.',
      tags: ['Setujui', 'Tolak', 'Sisa qty'],
      formulas: [{ label: 'Sisa PR', expr: 'qty PR − orderedQty' }], coa: [],
      detail: {
        notes: [
          'Approve/reject oleh Admin atau Manager.',
          'Qty PO dibatasi sisa qty PR yang belum dialokasikan.',
          'Jika semua PO terkait dibatalkan, PR kembali ke approved.'
        ]
      }
    },
    {
      id: 'po', lane: 'request', x: 480, y: 540, w: 320, type: 'entity', icon: 'receipt',
      title: 'Purchase Order', kicker: 'Pesanan pembelian', role: 'Purchasing',
      summary: 'PO manual atau dari PR berisi barang, alat, atau jasa; harga, qty, catatan, biaya tambahan, dan skema bayar.',
      tags: ['Item', 'Biaya tambahan', 'Approval Manager'],
      formulas: [{ label: 'Total PO', expr: 'subtotal item + biaya tambahan' }], coa: [],
      detail: {
        fields: ['No. PO', 'Supplier', 'Referensi PR', 'Item', 'Qty', 'Harga', 'Catatan', 'Biaya tambahan', 'Skema bayar', 'Termin'],
        notes: [
          'Kolom item di form PO berlabel Item. Dropdown item memiliki aksi Tambah Barang (disembunyikan jika PO dari PR).',
          'Harga awal mengikuti harga beli rata-rata master dan dapat diubah di PO.',
          'Semua PO memerlukan approval Manager; Manager yang membuat PO langsung auto approve.',
          'Harga PO terkunci setelah ada penerimaan.'
        ]
      }
    },
    {
      id: 'po-approval', lane: 'request', x: 480, y: 820, w: 320, type: 'decision', icon: 'check',
      title: 'Approval PO', kicker: 'Persetujuan', role: 'Manager',
      summary: 'PO disetujui Manager lalu siap dibayar (jika DP/Lunas) dan dikirim ke supplier.',
      tags: ['Approved', 'Rejected', 'Reserve PR'],
      formulas: [], coa: [],
      detail: {
        notes: [
          'Admin/Developer tidak approve; Manager tidak approve PO sendiri.',
          'Approve menambah orderedQty PR dan status PR menjadi processing/completed.',
          'PO Tempo dapat langsung Tandai Terkirim; DP/Lunas di Awal menunggu pembayaran awal lunas.'
        ]
      }
    },
    {
      id: 'scheme', lane: 'payment', x: 920, y: 100, w: 320, type: 'decision', icon: 'wallet',
      title: 'Skema Pembayaran PO', kicker: 'Tempo / DP / Lunas', role: 'Purchasing / Keuangan',
      summary: 'Tempo: utang penuh saat penerimaan. DP: bayar sebagian di awal. Lunas di Awal: bayar 100% sebelum penerimaan.',
      tags: ['Tempo', 'Uang Muka (DP)', 'Lunas di Awal'],
      formulas: [{ label: 'Sisa setelah DP', expr: 'total PO − nominal DP' }], coa: [],
      detail: {
        fields: ['Skema pembayaran', 'Termin (hari)', 'Nominal DP', 'Target pembayaran awal'],
        notes: [
          'DP harus lebih dari 0 dan kurang dari total PO.',
          'Lunas di Awal harus dibayar penuh sebesar total PO.',
          'Skema Tempo tidak memiliki pembayaran awal.'
        ]
      }
    },
    {
      id: 'dp-payment', lane: 'payment', x: 920, y: 340, w: 320, type: 'entity', icon: 'banknote',
      title: 'Bayar DP / Lunas di Awal', kicker: 'Pembayaran awal', role: 'Keuangan',
      summary: 'Pembayaran sebelum penerimaan membuat dokumen DP dan jurnal Uang Muka Pembelian.',
      tags: ['DP/YYYY/MM/xxxx', 'Uang Muka Pembelian', 'Refund'],
      formulas: [], coa: [
        { side: 'Dr', code: '1-1700', name: 'Uang Muka Pembelian' },
        { side: 'Cr', code: '1-1100', name: 'Kas / Bank' }
      ],
      detail: {
        fields: ['Tanggal', 'Akun Kas/Bank', 'Nominal', 'Catatan', 'Bukti'],
        notes: [
          'Hanya dapat dibayar setelah PO approved dan sebelum ada penerimaan.',
          'Jurnal: Dr Uang Muka Pembelian (1-1700) / Cr Kas/Bank.',
          'Jika PO dibatalkan, DP dapat direfund sebagian; sisa tetap menjadi uang muka supplier.'
        ]
      }
    },
    {
      id: 'po-logistics', lane: 'payment', x: 920, y: 600, w: 320, type: 'decision', icon: 'truck',
      title: 'PO Siap Dikirim', kicker: 'Syarat penerimaan', role: 'Purchasing / Logistik',
      summary: 'Tandai Terkirim dan Terima Barang/Jasa tersedia setelah approved; DP/Lunas harus sudah lunas.',
      tags: ['Tandai Terkirim', 'Terima', 'Gate pembayaran'],
      formulas: [], coa: [],
      detail: {
        notes: [
          'Skema Tempo tidak menunggu pembayaran awal.',
          'Skema DP/Lunas di Awal: tombol kirim dan terima baru aktif setelah pembayaran awal lunas.',
          'Pembatalan PO dapat dilakukan sebelum ada penerimaan.'
        ]
      }
    },
    {
      id: 'cancel-refund', lane: 'payment', x: 920, y: 840, w: 320, type: 'entity', icon: 'refresh',
      title: 'Batal PO & Refund DP', kicker: 'Pembatalan', role: 'Admin / Manager',
      summary: 'PO draft/approved/sent dapat dibatalkan sebelum penerimaan; DP dikembalikan sebagian atau penuh.',
      tags: ['Refund', 'RF/...', 'Uang muka tersisa'],
      formulas: [], coa: [{ side: 'Dr', code: '1-1100', name: 'Kas / Bank' }, { side: 'Cr', code: '1-1700', name: 'Uang Muka Pembelian' }],
      detail: {
        notes: [
          'Refund membuat jurnal Dr Kas/Bank / Cr Uang Muka Pembelian.',
          'Nominal refund bisa diisi sebagian.',
          'Sisa yang tidak direfund tetap tercatat sebagai uang muka supplier di Utang → Uang Muka.'
        ]
      }
    },
    {
      id: 'receipt-barang', lane: 'receiving', x: 1360, y: 100, w: 340, type: 'entity', icon: 'boxes',
      title: 'Penerimaan Barang', kicker: 'Receipt barang / alat', role: 'Gudang',
      summary: 'Barang/alat diterima bertahap; stok bertambah, moving average dihitung ulang, dan utang supplier terbentuk.',
      tags: ['Partial', 'Stok masuk', 'Moving average'],
      formulas: [{ label: 'Rata-rata baru', expr: '(nilai lama + nilai terima) ÷ (qty lama + qty terima)' }],
      coa: [{ side: 'Dr', code: '1-1400', name: 'Persediaan' }, { side: 'Dr', code: '1-1600', name: 'Peralatan' }, { side: 'Cr', code: '2-1100', name: 'Utang Usaha' }],
      detail: {
        fields: ['No. penerimaan (GR)', 'PO', 'Tanggal', 'Gudang', 'Surat jalan', 'Qty diterima', 'Harga', 'Nilai'],
        notes: [
          'Qty tidak boleh melebihi sisa PO; status PO menjadi partially_received / fully_received.',
          'Barang: Dr Persediaan / Cr Utang Usaha. Alat: Dr Peralatan / Cr Utang Usaha.',
          'Stock movement dicatat per gudang.'
        ]
      }
    },
    {
      id: 'receipt-jasa', lane: 'receiving', x: 1360, y: 420, w: 340, type: 'entity', icon: 'file',
      title: 'Penerimaan Jasa / BAST', kicker: 'Jasa / non-stok', role: 'Gudang / PIC',
      summary: 'Penerimaan jasa tidak menambah stok; nilai jasa dijurnal ke akun beban atau aset tujuan item.',
      tags: ['Tanpa stok', 'BAST', 'Beban / Aset'],
      formulas: [{ label: 'Nilai jasa', expr: 'qty × harga PO' }],
      coa: [{ side: 'Dr', code: '5-1500', name: 'Beban Pemeliharaan' }, { side: 'Dr', code: '1-2000', name: 'Aset Software' }, { side: 'Cr', code: '2-1100', name: 'Utang Usaha' }],
      detail: {
        fields: ['No. penerimaan', 'PO', 'Tanggal', 'BAST / dokumen supplier', 'Item jasa', 'Qty', 'Harga'],
        notes: [
          'Tanpa stock movement dan tanpa perubahan stok.',
          'Label form berubah menjadi Jenis Penerimaan: Jasa / Non-Stok; judul cetak PENERIMAAN JASA.',
          'Perbaikan/pemeliharaan biasanya ke beban (5-1500 / 5-1100).',
          'Software (1-2000) dan renovasi (1-2100) dapat dikapitalisasi sebagai aset.',
          'Tetap membentuk utang supplier dan memotong DP seperti penerimaan barang.'
        ]
      }
    },
    {
      id: 'receipt-additional', lane: 'receiving', x: 1360, y: 740, w: 340, type: 'entity', icon: 'calculator',
      title: 'Biaya Tambahan PO', kicker: 'Alokasi ke AP', role: 'Sistem',
      summary: 'Biaya tambahan dialokasikan proporsional ke nilai penerimaan dan menambah utang supplier.',
      tags: ['Proporsional', 'Beban operasional'],
      formulas: [{ label: 'Alokasi', expr: 'biaya total × nilai terima ÷ subtotal PO' }],
      coa: [{ side: 'Dr', code: '5-1100', name: 'Beban Operasional' }],
      detail: {
        notes: [
          'Biaya tambahan dicatat sebagai beban operasional pada jurnal penerimaan.',
          'Nilai AP = nilai diterima + biaya tambahan alokasi.'
        ]
      }
    },
    {
      id: 'payable', lane: 'payable', x: 1800, y: 100, w: 340, type: 'entity', icon: 'receipt',
      title: 'Utang Supplier (AP)', kicker: 'Payable otomatis', role: 'Keuangan',
      summary: 'AP terbentuk saat penerimaan diposting. DP yang tersedia otomatis memotong utang.',
      tags: ['Unpaid', 'Partial', 'Paid'],
      formulas: [{ label: 'Sisa utang', expr: 'AP total − DP diterapkan − pembayaran' }],
      coa: [{ side: 'Cr', code: '2-1100', name: 'Utang Usaha' }],
      detail: {
        fields: ['No. AP', 'Supplier', 'PO', 'Penerimaan', 'Tanggal', 'Jatuh tempo', 'Total', 'DP diterapkan', 'Dibayar', 'Sisa', 'Status'],
        notes: [
          'Jatuh tempo dihitung dari termin PO + tanggal penerimaan.',
          'Jika DP/Lunas: Dr Utang Usaha / Cr Uang Muka Pembelian sebesar DP diterapkan.',
          'Seluruh DP dipakai pada penerimaan pertama; sisa dipakai pada penerimaan berikutnya.'
        ]
      }
    },
    {
      id: 'advance', lane: 'payable', x: 1800, y: 420, w: 340, type: 'entity', icon: 'coins',
      title: 'Uang Muka Pembelian', kicker: 'DP & Lunas di Awal', role: 'Keuangan',
      summary: 'Dokumen pembayaran awal per PO disimpan di tab Utang → Uang Muka beserta sisa yang belum terpakai.',
      tags: ['Terpakai', 'Sisa', 'Refund'],
      formulas: [{ label: 'Sisa DP', expr: 'nominal − terpakai − refund' }],
      coa: [{ side: 'Dr', code: '1-1700', name: 'Uang Muka Pembelian' }],
      detail: {
        notes: [
          'Status: open → applied / refunded.',
          'Riwayat penerapan dan refund tersimpan pada dokumen DP.',
          'Sisa DP yang belum terpakai tetap menjadi hak atas supplier.'
        ]
      }
    },
    {
      id: 'pay-payable', lane: 'payable', x: 1800, y: 740, w: 340, type: 'entity', icon: 'banknote',
      title: 'Pembayaran Utang', kicker: 'Pelunasan AP', role: 'Keuangan',
      summary: 'Pembayaran utang sebagian atau penuh melalui Kas/Bank; jurnal dan riwayat otomatis.',
      tags: ['Bayar', 'Partial', 'Lunas'],
      formulas: [{ label: 'Jurnal', expr: 'Dr Utang Usaha / Cr Kas/Bank' }],
      coa: [{ side: 'Dr', code: '2-1100', name: 'Utang Usaha' }, { side: 'Cr', code: '1-1100', name: 'Kas / Bank' }],
      detail: {
        fields: ['Tanggal', 'Nominal', 'Akun Kas/Bank', 'Keterangan', 'Bukti'],
        notes: [
          'Nominal maksimal sebesar sisa utang.',
          'Pembayaran memperbarui paid, unpaid, status, dan riwayat transaksi AP.',
          'Sisa utang dapat dibayar bertahap.'
        ]
      }
    },
    {
      id: 'payable-history', lane: 'payable', x: 1800, y: 1040, w: 340, type: 'entity', icon: 'file',
      title: 'Riwayat Transaksi Utang', kicker: 'Jejak audit', role: 'Sistem',
      summary: 'Detail utang menampilkan pembayaran kas/bank dan potongan return pembelian.',
      tags: ['Riwayat', 'Jurnal', 'Input by'],
      formulas: [], coa: [],
      detail: {
        fields: ['Tipe', 'Nomor', 'Tanggal', 'Nominal', 'Kas/Bank', 'Jurnal', 'Input by'],
        notes: [
          'Mencatat pembayaran utang dan potongan Ganti Biaya.',
          'Tabel compact di dalam expand/collapse.'
        ]
      }
    },
    {
      id: 'journal-dp', lane: 'accounting', x: 2240, y: 100, w: 300, type: 'journal', icon: 'file',
      title: 'Jurnal Pembayaran Awal', kicker: 'DP / Lunas di Awal', role: 'Sistem',
      summary: 'Pembayaran awal mencatat uang muka pembelian dan pengurangan kas/bank.',
      tags: ['Dr Uang Muka', 'Cr Kas/Bank'],
      formulas: [], coa: [
        { side: 'Dr', code: '1-1700', name: 'Uang Muka Pembelian' },
        { side: 'Cr', code: '1-1100', name: 'Kas / Bank' }
      ],
      detail: { lines: [
        { side: 'Dr', code: '1-1700', name: 'Uang Muka Pembelian' },
        { side: 'Cr', code: '1-1100', name: 'Kas / Bank' }
      ], notes: ['Sumber jurnal: po-advance.'] }
    },
    {
      id: 'journal-receipt', lane: 'accounting', x: 2240, y: 340, w: 300, type: 'journal', icon: 'file',
      title: 'Jurnal Penerimaan', kicker: 'Saat posting penerimaan', role: 'Sistem',
      summary: 'Barang/alat masuk persediaan/peralatan; jasa masuk beban/aset tujuan; lawannya utang usaha.',
      tags: ['Persediaan', 'Jasa / Aset', 'Utang'],
      formulas: [], coa: [
        { side: 'Dr', code: '1-1400', name: 'Persediaan / Aset / Beban' },
        { side: 'Cr', code: '2-1100', name: 'Utang Usaha' }
      ],
      detail: { lines: [
        { side: 'Dr', code: '1-1400', name: 'Persediaan / 1-1600 Peralatan / 5-1500 Beban / 1-2000 Aset' },
        { side: 'Cr', code: '2-1100', name: 'Utang Usaha' },
        { side: 'Dr', code: '2-1100', name: 'Utang Usaha (potong DP)' },
        { side: 'Cr', code: '1-1700', name: 'Uang Muka Pembelian' }
      ], notes: ['Sumber jurnal: receipt.'] }
    },
    {
      id: 'journal-payment', lane: 'accounting', x: 2580, y: 100, w: 300, type: 'journal', icon: 'file',
      title: 'Jurnal Pembayaran Utang', kicker: 'Saat bayar AP', role: 'Sistem',
      summary: 'Pembayaran utang mengurangi utang usaha dan kas/bank.',
      tags: ['Dr Utang', 'Cr Kas/Bank'],
      formulas: [], coa: [
        { side: 'Dr', code: '2-1100', name: 'Utang Usaha' },
        { side: 'Cr', code: '1-1100', name: 'Kas / Bank' }
      ],
      detail: { lines: [
        { side: 'Dr', code: '2-1100', name: 'Utang Usaha' },
        { side: 'Cr', code: '1-1100', name: 'Kas / Bank' }
      ], notes: ['Sumber jurnal: payable-payment.'] }
    },
    {
      id: 'journal-refund', lane: 'accounting', x: 2580, y: 340, w: 300, type: 'journal', icon: 'file',
      title: 'Jurnal Refund DP', kicker: 'Saat PO dibatalkan', role: 'Sistem',
      summary: 'Refund DP mengembalikan kas/bank dan mengurangi uang muka pembelian.',
      tags: ['Dr Kas/Bank', 'Cr Uang Muka'],
      formulas: [], coa: [
        { side: 'Dr', code: '1-1100', name: 'Kas / Bank' },
        { side: 'Cr', code: '1-1700', name: 'Uang Muka Pembelian' }
      ],
      detail: { lines: [
        { side: 'Dr', code: '1-1100', name: 'Kas / Bank' },
        { side: 'Cr', code: '1-1700', name: 'Uang Muka Pembelian' }
      ], notes: ['Sumber jurnal: po-advance-refund.'] }
    }
  ],
  edges: [
    { from: 'item-master', to: 'po', type: 'reference', label: 'item / jasa' },
    { from: 'supplier', to: 'po', type: 'reference', label: 'supplier' },
    { from: 'pr', to: 'pr-approval', type: 'flow', label: 'submit' },
    { from: 'pr-approval', to: 'po', type: 'flow', label: 'buat PO' },
    { from: 'po', to: 'po-approval', type: 'flow', label: 'submit' },
    { from: 'po-approval', to: 'scheme', type: 'flow', label: 'approved' },
    { from: 'scheme', to: 'dp-payment', type: 'flow', label: 'DP / Lunas' },
    { from: 'scheme', to: 'po-logistics', type: 'flow', label: 'Tempo' },
    { from: 'dp-payment', to: 'po-logistics', type: 'flow', label: 'lunas awal' },
    { from: 'dp-payment', to: 'advance', type: 'flow', label: 'catat uang muka' },
    { from: 'po-logistics', to: 'receipt-barang', type: 'flow', label: 'terima barang' },
    { from: 'po-logistics', to: 'receipt-jasa', type: 'flow', label: 'terima jasa' },
    { from: 'po', to: 'cancel-refund', type: 'flow', label: 'batal' },
    { from: 'cancel-refund', to: 'advance', type: 'reference', label: 'refund / sisa' },
    { from: 'receipt-barang', to: 'payable', type: 'flow', label: 'AP barang' },
    { from: 'receipt-jasa', to: 'payable', type: 'flow', label: 'AP jasa' },
    { from: 'receipt-additional', to: 'payable', type: 'reference', label: 'biaya tambahan' },
    { from: 'advance', to: 'payable', type: 'reference', label: 'potong DP' },
    { from: 'payable', to: 'pay-payable', type: 'flow', label: 'bayar' },
    { from: 'payable', to: 'payable-history', type: 'reference', label: 'riwayat' },
    { from: 'pay-payable', to: 'payable-history', type: 'reference', label: 'pembayaran' },
    { from: 'dp-payment', to: 'journal-dp', type: 'journal', label: 'jurnal' },
    { from: 'receipt-barang', to: 'journal-receipt', type: 'journal', label: 'jurnal' },
    { from: 'receipt-jasa', to: 'journal-receipt', type: 'journal', label: 'jurnal' },
    { from: 'pay-payable', to: 'journal-payment', type: 'journal', label: 'jurnal' },
    { from: 'cancel-refund', to: 'journal-refund', type: 'journal', label: 'jurnal' },
    { from: 'journal-dp', to: 'advance', type: 'journal', label: 'Dr 1-1700' },
    { from: 'journal-receipt', to: 'payable', type: 'journal', label: 'Cr 2-1100' }
  ],
  simulations: {
    'po-dp': {
      title: 'Simulasi PO Jasa dengan DP',
      subtitle: 'Software 12 juta, DP 4 juta, sisa tempo',
      steps: [
        { label: 'Total PO', value: 'Rp 12.000.000' },
        { label: 'DP dibayar', value: 'Rp 4.000.000' },
        { label: 'Jurnal DP', value: 'Dr 1-1700 / Cr Kas-Bank', note: 'Rp 4.000.000' },
        { label: 'Penerimaan jasa', value: 'Dr 1-2000 / Cr 2-1100', note: 'Rp 12.000.000' },
        { label: 'Potong DP', value: 'Dr 2-1100 / Cr 1-1700', note: 'Rp 4.000.000' },
        { label: 'Sisa utang AP', value: 'Rp 8.000.000', strong: true },
        { label: 'Stok bertambah', value: '0', strong: true }
      ],
      formula: 'Sisa utang = nilai diterima − DP diterapkan'
    },
    'service-receipt': {
      title: 'Simulasi Penerimaan Jasa',
      subtitle: 'Perbaikan kantor dengan skema Tempo',
      steps: [
        { label: 'Item', value: 'Jasa Perbaikan Kantor' },
        { label: 'Nilai jasa', value: 'Rp 2.500.000' },
        { label: 'Akun tujuan', value: '5-1500 Beban Pemeliharaan' },
        { label: 'Jurnal', value: 'Dr 5-1500 / Cr 2-1100', strong: true },
        { label: 'Stok', value: 'Tidak berubah', note: 'Tanpa stock movement' },
        { label: 'AP', value: 'Rp 2.500.000 unpaid', strong: true }
      ],
      formula: 'Jurnal jasa = Dr akun beban/aset tujuan / Cr Utang Usaha'
    }
  }
};
