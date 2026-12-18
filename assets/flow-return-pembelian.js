/* Flow canvas — alur return pembelian ABI Mineral. */
window.FLOW_DATA = {
  meta: {
    title: 'Flow Return Pembelian',
    eyebrow: 'ABI Mineral System',
    subtitle: 'PO → penerimaan → return pembelian → approval → stok → utang supplier / clearing → jurnal',
    version: '2026.12',
    defaultView: 'ringkas',
    ringkas: [
      'purchase-order',
      'receipt',
      'return-create',
      'approval-review',
      'approval-post',
      'stock-out',
      'ap',
      'supplier-clearing',
      'supplier-receivable',
      'stock-replacement-pending',
      'stock-replacement-received',
      'journal-purchase-return',
    ]
  },
  views: [
    { id: 'ringkas', label: 'Alur Utama' },
    { id: 'all', label: 'Semua Alur' },
    { id: 'return', label: 'Alur Return', lanes: ['purchasing', 'returns', 'approval', 'stock'] },
    { id: 'finance', label: 'Keuangan', lanes: ['returns', 'approval', 'stock', 'accounting'] },
    { id: 'report', label: 'Laporan', lanes: ['stock', 'reporting'] }
  ],
  lanes: [
    { id: 'purchasing', title: 'Pembelian', hint: 'PO dan penerimaan barang', x: 40, width: 380, tone: 'blue' },
    { id: 'returns', title: 'Return Pembelian', hint: 'Pengajuan dan rincian return', x: 460, width: 400, tone: 'rose' },
    { id: 'approval', title: 'Approval', hint: 'Setujui, tolak, posting', x: 900, width: 380, tone: 'amber' },
    { id: 'stock', title: 'Stok & Penyelesaian', hint: 'Stok keluar, ganti barang bertahap', x: 1320, width: 400, tone: 'cyan' },
    { id: 'accounting', title: 'Akuntansi', hint: 'Utang, clearing, piutang, jurnal', x: 1760, width: 440, tone: 'violet' },
    { id: 'reporting', title: 'Laporan', hint: 'Riwayat stok, HPP, dan utang', x: 2240, width: 360, tone: 'green' }
  ],
  nodes: [
    {
      id: 'supplier', lane: 'purchasing', x: 70, y: 100, w: 300, type: 'entity', icon: 'user',
      title: 'Supplier', kicker: 'Master', role: 'Admin',
      summary: 'Data supplier, termin pembayaran, skema default, dan rekening untuk utang pembelian.',
      tags: ['Supplier', 'Termin', 'Kontak'],
      formulas: [], coa: [],
      detail: { fields: ['Kode', 'Nama', 'Kontak', 'Termin', 'Skema pembayaran', 'Status'], notes: ['Supplier nonaktif tidak bisa dipakai untuk PO baru.'] }
    },
    {
      id: 'purchase-order', lane: 'purchasing', x: 70, y: 320, w: 300, type: 'entity', icon: 'file',
      title: 'Purchase Order', kicker: 'Dokumen pembelian', role: 'Purchasing',
      summary: 'Daftar barang, alat, atau jasa; qty, harga, dan syarat pembayaran ke supplier.',
      tags: ['PO', 'Item', 'DP / Tempo'],
      formulas: [], coa: [],
      detail: { fields: ['No. PO', 'Supplier', 'Item', 'Qty', 'Harga', 'Total', 'Skema bayar'], notes: ['Return hanya bisa dibuat dari PO yang sudah memiliki penerimaan posted.', 'Jasa / non-stok tidak dapat diretur.'] }
    },
    {
      id: 'receipt', lane: 'purchasing', x: 70, y: 540, w: 300, type: 'entity', icon: 'truck',
      title: 'Penerimaan Barang', kicker: 'Receipt', role: 'Gudang',
      summary: 'Barang masuk ke gudang, stok bertambah, dan utang supplier terbentuk.',
      tags: ['Posted', 'Stok masuk', 'Utang'],
      formulas: [], coa: [],
      detail: { fields: ['No. penerimaan', 'PO', 'Gudang', 'Qty diterima', 'Nilai'], notes: ['Hanya penerimaan posted yang bisa diretur.', 'Penerimaan jasa / non-stok tidak memiliki stock movement.'] }
    },
    {
      id: 'return-create', lane: 'returns', x: 490, y: 100, w: 340, type: 'entity', icon: 'refresh',
      title: 'Buat Return Pembelian', kicker: 'Langkah 1', role: 'Purchasing',
      summary: 'Pilih PO, penerimaan, barang, qty, kondisi, dan tindakan return.',
      tags: ['Ganti Barang', 'Ganti Biaya'],
      formulas: [], coa: [],
      detail: { fields: ['PO', 'Barang', 'Qty', 'Kondisi', 'Tindakan', 'Catatan'], notes: ['Qty maksimal adalah sisa yang sudah diterima dan belum diretur.', 'Harga return mengikuti harga item PO dan tidak dapat diedit.'] }
    },
    {
      id: 'return-source', lane: 'returns', x: 490, y: 300, w: 340, type: 'entity', icon: 'receipt',
      title: 'Sumber PO / Penerimaan', kicker: 'Referensi', role: 'Sistem',
      summary: 'Menampilkan penerimaan posted dan sisa qty yang dapat diretur.',
      tags: ['Receipt posted', 'Sisa qty'],
      formulas: [{ label: 'Sisa return', expr: 'receivedQty − returnedQty' }],
      coa: [],
      detail: { notes: ['Jika semua qty sudah diretur, baris tidak bisa dipilih lagi.'] }
    },
    {
      id: 'return-items', lane: 'returns', x: 490, y: 500, w: 340, type: 'entity', icon: 'boxes',
      title: 'Item & Qty Return', kicker: 'Rincian', role: 'Purchasing',
      summary: 'Barang, qty, harga, kondisi, dan tindakan per baris return.',
      tags: ['Barang', 'Qty', 'Harga'],
      formulas: [{ label: 'Subtotal', expr: 'qty × harga' }],
      coa: [],
      detail: { fields: ['Barang', 'Qty', 'Harga', 'Kondisi', 'Tindakan'], notes: ['Kondisi bagus/rusak memengaruhi catatan retur.', 'Tindakan Ganti Barang dan Ganti Biaya dapat dicampur dalam satu dokumen.'] }
    },
    {
      id: 'return-submit', lane: 'returns', x: 490, y: 720, w: 340, type: 'decision', icon: 'send',
      title: 'Ajukan Return', kicker: 'Submit', role: 'Purchasing',
      summary: 'Return dikirim ke Manager untuk persetujuan.',
      tags: ['Menunggu persetujuan'],
      formulas: [], coa: [],
      detail: { notes: ['Draft masih bisa diedit.', 'Setelah diajukan, angka terkunci untuk review.'] }
    },
    {
      id: 'approval-review', lane: 'approval', x: 930, y: 100, w: 320, type: 'decision', icon: 'check',
      title: 'Approval Manager', kicker: 'Langkah 2', role: 'Manager',
      summary: 'Manager memeriksa supplier, barang, qty, dan tindakan return.',
      tags: ['Setujui', 'Tolak'],
      formulas: [], coa: [],
      detail: { notes: ['Hanya Manager yang dapat menyetujui. Return buatan Manager otomatis disetujui.', 'Return yang ditolak tidak mengubah stok atau utang.'] }
    },
    {
      id: 'approval-rejected', lane: 'approval', x: 930, y: 320, w: 320, type: 'decision', icon: 'x',
      title: 'Ditolak', kicker: 'Cabang', role: 'Manager',
      summary: 'Return ditolak dengan alasan yang wajib diisi.',
      tags: ['Rejected'],
      formulas: [], coa: [],
      detail: { notes: ['Alasan penolakan tersimpan di riwayat return.'] }
    },
    {
      id: 'approval-post', lane: 'approval', x: 930, y: 540, w: 320, type: 'entity', icon: 'check',
      title: 'Setujui & Posting', kicker: 'Langkah 3', role: 'Manager',
      summary: 'Return diposting: stok bahan berkurang; Ganti Barang memakai clearing, Ganti Biaya memotong utang.',
      tags: ['Posted', 'Stok keluar', 'Jurnal'],
      formulas: [], coa: [],
      detail: { notes: ['Ganti Barang: Dr Barang Ganti Supplier (1-1550) / Cr Persediaan.', 'Ganti Biaya: Dr Utang Usaha / Cr Persediaan; jika utang kurang, sisanya menjadi Piutang Supplier.', 'Posting membuat jurnal otomatis dengan source purchase-return.'] }
    },
    {
      id: 'approval-void', lane: 'approval', x: 930, y: 760, w: 320, type: 'entity', icon: 'trash',
      title: 'Void Return', kicker: 'Pembatalan', role: 'Manager',
      summary: 'Membatalkan return posted selama barang pengganti belum diterima.',
      tags: ['Void', 'Stok kembali'],
      formulas: [], coa: [],
      detail: { notes: ['Stok, utang, dan jurnal dikembalikan.', 'Tidak bisa void jika replacement sudah partial/received.'] }
    },
    {
      id: 'stock-out', lane: 'stock', x: 1360, y: 100, w: 340, type: 'entity', icon: 'boxes',
      title: 'Stok Bahan Berkurang', kicker: 'Dampak stok', role: 'Sistem',
      summary: 'Qty return keluar dari stok gudang dan nilai persediaan berkurang.',
      tags: ['Stock keluar', 'Moving average'],
      formulas: [{ label: 'Nilai keluar', expr: 'qty × harga' }],
      coa: [{ side: 'Cr', code: '1-1400', name: 'Persediaan' }],
      detail: { notes: ['Harga memakai harga pada dokumen return.'] }
    },
    {
      id: 'stock-replacement-pending', lane: 'stock', x: 1360, y: 320, w: 340, type: 'entity', icon: 'clock',
      title: 'Menunggu Ganti Barang', kicker: 'Tindakan replace', role: 'Sistem',
      summary: 'Supplier masih harus mengirim barang pengganti; saldo dicatat di clearing Barang Ganti Supplier.',
      tags: ['Pending', 'Partial', '1-1550'],
      formulas: [], coa: [{ side: 'Dr', code: '1-1550', name: 'Barang Ganti Supplier' }],
      detail: { notes: ['Status replacement pending / partial / received.', 'Ganti Barang tidak membuat record Piutang Supplier.', 'Void masih diperbolehkan selama belum ada penerimaan pengganti.'] }
    },
    {
      id: 'stock-replacement-received', lane: 'stock', x: 1360, y: 540, w: 340, type: 'entity', icon: 'check',
      title: 'Terima Ganti Barang', kicker: 'Penyelesaian bertahap', role: 'Gudang',
      summary: 'Barang pengganti masuk bertahap ke stok dan mengurangi saldo clearing Barang Ganti Supplier.',
      tags: ['Partial', 'Received', 'Stok masuk'],
      formulas: [{ label: 'Stok akhir', expr: 'stok + qty pengganti' }],
      coa: [{ side: 'Dr', code: '1-1400', name: 'Persediaan' }, { side: 'Cr', code: '1-1550', name: 'Barang Ganti Supplier' }],
      detail: { notes: ['Qty penerimaan tidak boleh melebihi sisa qty return.', 'Moving average dihitung ulang setelah stok bertambah.', 'Jurnal Dr Persediaan / Cr Barang Ganti Supplier dibuat otomatis.'] }
    },
    {
      id: 'stock-restore', lane: 'stock', x: 1360, y: 760, w: 340, type: 'entity', icon: 'refresh',
      title: 'Stok Dikembalikan', kicker: 'Void', role: 'Sistem',
      summary: 'Void return mengembalikan stok dan nilai persediaan.',
      tags: ['Void', 'Restore'],
      formulas: [], coa: [],
      detail: { notes: ['Movement purchase-return-void dibuat.'] }
    },
    {
      id: 'ap', lane: 'accounting', x: 1800, y: 100, w: 340, type: 'entity', icon: 'receipt',
      title: 'Utang Supplier', kicker: 'Akuntansi', role: 'Sistem',
      summary: 'Ganti Biaya mengurangi utang supplier yang masih terbuka sesuai nilai return.',
      tags: ['Utang', 'Ganti Biaya'],
      formulas: [], coa: [{ side: 'Dr', code: '2-1100', name: 'Utang Usaha' }],
      detail: { notes: ['Payable dipotong berdasarkan nilai return Ganti Biaya.', 'Jika utang sudah lunas atau nilai return lebih besar, sisanya menjadi Piutang Supplier.'] }
    },
    {
      id: 'supplier-clearing', lane: 'accounting', x: 1800, y: 320, w: 340, type: 'entity', icon: 'boxes',
      title: 'Barang Ganti Supplier', kicker: 'Clearing replace', role: 'Sistem',
      summary: 'Akun clearing 1-1550 untuk klaim barang pengganti dari supplier.',
      tags: ['Clearing', '1-1550', 'Ganti Barang'],
      formulas: [], coa: [{ side: 'Dr', code: '1-1550', name: 'Barang Ganti Supplier' }],
      detail: { notes: ['Bertambah saat return Ganti Barang diposting.', 'Berkurang saat penerimaan barang pengganti diposting.', 'Bukan Piutang Supplier.'] }
    },
    {
      id: 'supplier-receivable', lane: 'accounting', x: 1800, y: 540, w: 340, type: 'entity', icon: 'wallet',
      title: 'Piutang Supplier', kicker: 'Khusus Ganti Biaya', role: 'Sistem',
      summary: 'Hanya lahir dari Ganti Biaya ketika utang sudah lunas atau nilai return melebihi sisa utang.',
      tags: ['Piutang supplier', 'Ganti Biaya'],
      formulas: [], coa: [{ side: 'Cr', code: '1-1500', name: 'Piutang Supplier' }],
      detail: { notes: ['Berkurang saat supplier membayar secara bertahap.', 'Pembayaran membuat jurnal Dr Kas/Bank / Cr Piutang Supplier.', 'Tidak dibuat oleh tindakan Ganti Barang.'] }
    },
    {
      id: 'journal-purchase-return', lane: 'accounting', x: 1800, y: 760, w: 340, type: 'entity', icon: 'file',
      title: 'Jurnal Return Pembelian', kicker: 'Akuntansi', role: 'Sistem',
      summary: 'Jurnal otomatis saat return pembelian diposting.',
      tags: ['Jurnal', 'Persediaan'],
      formulas: [], coa: [{ side: 'Dr', code: '1-1550', name: 'Barang Ganti Supplier' }],
      detail: { notes: ['Ganti Barang: Dr 1-1550 / Cr 1-1400.', 'Ganti Biaya: Dr 2-1100 / Cr 1-1400; kelebihan ke Cr 1-1500.', 'Jurnal dibuat dari dokumen return, bukan manual.'] }
    },
    {
      id: 'journal-replacement', lane: 'accounting', x: 1800, y: 980, w: 340, type: 'entity', icon: 'file',
      title: 'Jurnal Ganti Barang', kicker: 'Akuntansi', role: 'Sistem',
      summary: 'Jurnal saat barang pengganti diterima.',
      tags: ['Jurnal', 'Replacement'],
      formulas: [], coa: [{ side: 'Dr', code: '1-1400', name: 'Persediaan' }, { side: 'Cr', code: '1-1550', name: 'Barang Ganti Supplier' }],
      detail: { notes: ['Persediaan bertambah, Barang Ganti Supplier (1-1550) berkurang.'] }
    },
    {
      id: 'report-stock', lane: 'reporting', x: 2280, y: 100, w: 300, type: 'entity', icon: 'file',
      title: 'Riwayat Stok', kicker: 'Laporan', role: 'Sistem',
      summary: 'Menampilkan movement return pembelian dan replacement.',
      tags: ['Stock history'],
      formulas: [], coa: [],
      detail: { notes: ['Tipe movement purchase-return, purchase-return-replacement, dan purchase-return-void.'] }
    },
    {
      id: 'report-hpp', lane: 'reporting', x: 2280, y: 320, w: 300, type: 'entity', icon: 'calculator',
      title: 'HPP & Persediaan', kicker: 'Laporan', role: 'Sistem',
      summary: 'Nilai persediaan dan harga rata-rata bahan ikut berubah.',
      tags: ['HPP', 'Moving average'],
      formulas: [], coa: [],
      detail: { notes: ['Return pembelian dapat memengaruhi nilai bahan untuk HPP berikutnya.'] }
    },
    {
      id: 'report-payable', lane: 'reporting', x: 2280, y: 540, w: 300, type: 'entity', icon: 'banknote',
      title: 'Laporan Utang', kicker: 'Laporan', role: 'Keuangan',
      summary: 'Utang supplier, clearing Barang Ganti Supplier, dan Piutang Supplier tampil di laporan keuangan.',
      tags: ['Utang', 'Clearing', 'Piutang supplier'],
      formulas: [], coa: [],
      detail: { notes: ['Saldo mengikuti jurnal posted.', 'Piutang Supplier hanya berasal dari Ganti Biaya.'] }
    }
  ],
  edges: [
    { from: 'supplier', to: 'purchase-order', type: 'reference', label: 'supplier' },
    { from: 'purchase-order', to: 'receipt', type: 'flow', label: 'terima' },
    { from: 'receipt', to: 'return-create', type: 'flow', label: 'retur' },
    { from: 'return-create', to: 'return-source', type: 'reference', label: 'pilih PO' },
    { from: 'return-source', to: 'return-items', type: 'flow', label: 'item' },
    { from: 'return-items', to: 'return-submit', type: 'flow', label: 'ajukan' },
    { from: 'return-submit', to: 'approval-review', type: 'flow', label: 'review' },
    { from: 'approval-review', to: 'approval-rejected', type: 'flow', label: 'tolak' },
    { from: 'approval-review', to: 'approval-post', type: 'flow', label: 'setujui' },
    { from: 'approval-post', to: 'stock-out', type: 'flow', label: 'posting' },
    { from: 'approval-post', to: 'ap', type: 'flow', label: 'ganti biaya' },
    { from: 'approval-post', to: 'supplier-receivable', type: 'flow', label: 'kelebihan' },
    { from: 'approval-post', to: 'supplier-clearing', type: 'journal', label: 'Dr 1-1550' },
    { from: 'stock-out', to: 'journal-purchase-return', type: 'journal', label: 'jurnal' },
    { from: 'approval-post', to: 'stock-replacement-pending', type: 'flow', label: 'ganti barang' },
    { from: 'stock-replacement-pending', to: 'stock-replacement-received', type: 'flow', label: 'terima bertahap' },
    { from: 'stock-replacement-received', to: 'supplier-clearing', type: 'journal', label: 'kurangi clearing' },
    { from: 'stock-replacement-received', to: 'journal-replacement', type: 'journal', label: 'jurnal' },
    { from: 'approval-post', to: 'approval-void', type: 'flow', label: 'void' },
    { from: 'approval-void', to: 'stock-restore', type: 'flow', label: 'kembali' },
    { from: 'approval-void', to: 'ap', type: 'reference', label: 'koreksi' },
    { from: 'journal-purchase-return', to: 'ap', type: 'journal', label: 'Dr 2-1100' },
    { from: 'journal-purchase-return', to: 'stock-out', type: 'journal', label: 'Cr 1-1400' },
    { from: 'journal-purchase-return', to: 'supplier-clearing', type: 'journal', label: 'Dr 1-1550' },
    { from: 'journal-replacement', to: 'supplier-clearing', type: 'journal', label: 'Cr 1-1550' },
    { from: 'stock-out', to: 'report-stock', type: 'reference', label: 'riwayat' },
    { from: 'stock-replacement-received', to: 'report-hpp', type: 'reference', label: 'nilai' },
    { from: 'ap', to: 'report-payable', type: 'reference', label: 'laporan' },
    { from: 'supplier-clearing', to: 'report-payable', type: 'reference', label: 'saldo' },
    { from: 'supplier-receivable', to: 'report-payable', type: 'reference', label: 'saldo' }
  ],
  simulations: {
    'purchase-return': {
      title: 'Simulasi Return Pembelian',
      subtitle: 'Ganti Barang vs Ganti Biaya',
      steps: [
        { label: 'Qty diterima', value: '100 pcs' },
        { label: 'Qty return', value: '10 pcs' },
        { label: 'Harga', value: 'Rp 10.000' },
        { label: 'Nilai return', value: 'Rp 100.000', strong: true },
        { label: 'Ganti Barang', value: 'Dr 1-1550 / Cr 1-1400', note: 'Clearing, bukan Piutang Supplier' },
        { label: 'Ganti Biaya', value: 'Dr 2-1100 / Cr 1-1400', note: 'Kelebihan menjadi Piutang Supplier 1-1500' },
        { label: 'Terima ganti barang', value: 'Dr 1-1400 / Cr 1-1550', note: 'Bisa bertahap pending → partial → received' }
      ],
      formula: 'Nilai return = qty return × harga PO'
    }
  }
};
