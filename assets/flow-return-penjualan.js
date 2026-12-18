/* Flow canvas — alur return penjualan ABI Mineral. */
window.FLOW_DATA = {
  meta: {
    title: 'Flow Return Penjualan',
    eyebrow: 'ABI Mineral System',
    subtitle: 'Invoice → return → approval → penjemputan → inspeksi → penyelesaian → jurnal',
    version: '2026.12',
    defaultView: 'ringkas',
    ringkas: [
      'delivery-check',
      'return-create',
      'return-approval',
      'return-pickup',
      'return-receive',
      'return-inspect',
      'settle-restock',
      'settle-credit',
      'settle-replace',
      'settle-done',
    ]
  },
  views: [
    { id: 'ringkas', label: 'Alur Utama' },
    { id: 'all', label: 'Semua Alur' },
    { id: 'return', label: 'Alur Return', lanes: ['delivery', 'returns', 'settlement', 'reporting'] },
    { id: 'finance', label: 'Keuangan', lanes: ['returns', 'settlement', 'accounting'] },
    { id: 'report', label: 'Laporan', lanes: ['returns', 'settlement', 'reporting'] }
  ],
  lanes: [
    { id: 'sales', title: 'Order & Invoice', hint: 'Dokumen sumber return', x: 40, width: 360, tone: 'blue' },
    { id: 'delivery', title: 'Pengiriman', hint: 'Surat jalan dan cek pengiriman', x: 440, width: 360, tone: 'cyan' },
    { id: 'returns', title: 'Return Penjualan', hint: 'Pengajuan sampai inspeksi', x: 840, width: 400, tone: 'rose' },
    { id: 'settlement', title: 'Penyelesaian', hint: 'Restock, reject, credit, replace', x: 1280, width: 400, tone: 'amber' },
    { id: 'accounting', title: 'Akuntansi', hint: 'Piutang, kredit, jurnal', x: 1720, width: 400, tone: 'violet' },
    { id: 'reporting', title: 'Laporan', hint: 'Dampak ke laporan harian', x: 2160, width: 360, tone: 'green' }
  ],
  nodes: [
    {
      id: 'sales-invoice', lane: 'sales', x: 70, y: 100, w: 300, type: 'entity', icon: 'receipt',
      title: 'Invoice / Order', kicker: 'Dokumen penjualan', role: 'Sales / Admin',
      summary: 'Sumber data pelanggan, produk, qty, harga, PPN, dan status pengiriman.',
      tags: ['Invoice', 'Pelanggan', 'Qty terjual'],
      formulas: [], coa: [],
      detail: {
        fields: ['Kode invoice', 'Pelanggan', 'Produk', 'Qty', 'Harga', 'PPN', 'Total'],
        notes: ['Return hanya dapat dibuat dari order yang sudah dikirim.', 'Nilai return mengikuti harga setelah diskon dan PPN.']
      }
    },
    {
      id: 'sales-order', lane: 'sales', x: 70, y: 320, w: 300, type: 'entity', icon: 'cart',
      title: 'Order', kicker: 'Dokumen sumber', role: 'Sales',
      summary: 'Menyimpan pelanggan, sales, metode pembayaran, dan rincian produk.',
      tags: ['Sales', 'Metode bayar', 'Diskon'],
      formulas: [], coa: [],
      detail: { fields: ['Order ID', 'Pelanggan', 'Sales', 'Pembayaran', 'Total'], notes: ['Order cancel tidak bisa diretur.'] }
    },
    {
      id: 'sales-delivery', lane: 'sales', x: 70, y: 540, w: 300, type: 'entity', icon: 'truck',
      title: 'Surat Jalan', kicker: 'Pengiriman', role: 'Admin / Logistik',
      summary: 'Menghubungkan order dengan armada, driver, dan periode pengiriman.',
      tags: ['Armada', 'Driver', 'Tanggal kirim'],
      formulas: [], coa: [],
      detail: { fields: ['No. surat jalan', 'Armada', 'Driver', 'Order'], notes: ['Return Cek Pengiriman terhubung ke surat jalan ini.'] }
    },
    {
      id: 'delivery-check', lane: 'delivery', x: 470, y: 100, w: 300, type: 'entity', icon: 'eye',
      title: 'Cek Pengiriman', kicker: 'Serah terima', role: 'Logistik',
      summary: 'Mencatat barang diterima pelanggan, pembayaran, dan temuan di lapangan.',
      tags: ['Diterima', 'Tunai / transfer', 'Temuan'],
      formulas: [], coa: [],
      detail: { fields: ['Order', 'Qty diterima', 'Pembayaran', 'Catatan'], notes: ['Return bisa dibuat langsung dari halaman Cek Pengiriman.'] }
    },
    {
      id: 'delivery-return-source', lane: 'delivery', x: 470, y: 320, w: 300, type: 'entity', icon: 'refresh',
      title: 'Return dari Cek Pengiriman', kicker: 'Sumber return', role: 'Logistik',
      summary: 'Return yang dicatat saat barang diperiksa di pelanggan atau saat pengiriman.',
      tags: ['Same day', 'Armada', 'Customer'],
      formulas: [], coa: [],
      detail: { notes: ['Data carry dan reject masuk ke Laporan Harian.', 'Qty mengikuti item yang dikembalikan.'] }
    },
    {
      id: 'delivery-proof', lane: 'delivery', x: 470, y: 540, w: 300, type: 'entity', icon: 'file',
      title: 'Bukti & Foto', kicker: 'Dokumentasi', role: 'Logistik',
      summary: 'Foto barang, kondisi kemasan, dan bukti pendukung return.',
      tags: ['Foto', 'Kondisi barang'],
      formulas: [], coa: [],
      detail: { notes: ['Foto membantu Manager saat review.', 'Boleh kosong untuk return demo.'] }
    },
    {
      id: 'return-create', lane: 'returns', x: 870, y: 100, w: 340, type: 'entity', icon: 'file',
      title: 'Buat Return Penjualan', kicker: 'Langkah 1', role: 'Sales / Admin',
      summary: 'Pilih order, item, qty, alasan, dan penyelesaian: credit atau replace.',
      tags: ['Credit', 'Replace', 'Alasan'],
      formulas: [], coa: [],
      detail: {
        fields: ['Order', 'Item', 'Qty', 'Alasan', 'Penyelesaian', 'Catatan'],
        notes: ['Qty tidak boleh melebihi sisa yang sudah dikirim.', 'Return sample memakai penyelesaian stock_only.', 'Sample gratis hanya untuk Admin, Manager, Supervisor, dan Sales Kantor (salesType kantor).']
      }
    },
    {
      id: 'return-approval', lane: 'returns', x: 870, y: 300, w: 340, type: 'decision', icon: 'check',
      title: 'Approval Manager', kicker: 'Langkah 2', role: 'Manager',
      summary: 'Manager memeriksa qty dan penyelesaian sebelum return diproses.',
      tags: ['Review', 'Setujui', 'Tolak'],
      formulas: [], coa: [],
      detail: { fields: ['Qty disetujui', 'Penyelesaian', 'Catatan review'], notes: ['Hanya Manager yang dapat menyetujui.', 'Setelah disetujui, surat jalan penjemputan dibuat.'] }
    },
    {
      id: 'return-rejected', lane: 'returns', x: 870, y: 500, w: 340, type: 'decision', icon: 'x',
      title: 'Ditolak / Dibatalkan', kicker: 'Cabang', role: 'Manager',
      summary: 'Return ditolak atau dibatalkan sebelum barang diproses.',
      tags: ['Ditolak', 'Dibatalkan'],
      formulas: [], coa: [],
      detail: { notes: ['Return berhenti di sini.', 'Tidak membuat jurnal atau perubahan stok.'] }
    },
    {
      id: 'return-pickup', lane: 'returns', x: 870, y: 700, w: 340, type: 'entity', icon: 'truck',
      title: 'Surat Jalan Penjemputan', kicker: 'Langkah 3', role: 'Logistik',
      summary: 'Armada menjemput barang return dari pelanggan.',
      tags: ['Driver', 'Armada', 'Penjemputan'],
      formulas: [], coa: [],
      detail: { fields: ['No. surat jalan', 'Driver', 'Armada', 'Tanggal'], notes: ['Status return menjadi Perlu Dijemput.'] }
    },
    {
      id: 'return-receive', lane: 'returns', x: 870, y: 900, w: 340, type: 'entity', icon: 'box',
      title: 'Penerimaan Barang', kicker: 'Langkah 4', role: 'Logistik',
      summary: 'Barang return diterima di gudang dan dicocokkan dengan qty disetujui.',
      tags: ['Qty diterima', 'Gudang'],
      formulas: [], coa: [],
      detail: { fields: ['Gudang', 'Qty diterima', 'Selisih', 'Catatan'], notes: ['Qty diterima tidak boleh melebihi qty disetujui.'] }
    },
    {
      id: 'return-inspect', lane: 'returns', x: 870, y: 1100, w: 340, type: 'decision', icon: 'eye',
      title: 'Inspeksi', kicker: 'Langkah 5', role: 'Logistik',
      summary: 'Barang diperiksa: bisa diperbaiki, reject, atau hanya kembali ke stok.',
      tags: ['Restock', 'Reject', 'Penyebab'],
      formulas: [{ label: 'Qty diterima', expr: 'restock + reject' }],
      coa: [],
      simulation: 'sales-return',
      detail: {
        fields: ['Qty restock', 'Penyebab restock', 'Qty reject', 'Penyebab reject'],
        notes: ['Total restock + reject harus sama dengan qty diterima.', 'Hasil inspeksi masuk ke Laporan Harian.']
      }
    },
    {
      id: 'settle-restock', lane: 'settlement', x: 1310, y: 100, w: 340, type: 'entity', icon: 'boxes',
      title: 'Kembali ke Stok', kicker: 'Penyelesaian', role: 'Sistem',
      summary: 'Barang yang bisa digunakan kembali menambah stok produk.',
      tags: ['Restock', 'Stok bertambah'],
      formulas: [{ label: 'Stok akhir', expr: 'stok + qty restock' }],
      coa: [{ side: 'Dr', code: '1-1400', name: 'Persediaan' }],
      detail: { notes: ['Movement return-restock dibuat otomatis.', 'Masuk ke carry dan bisa diperbaiki di Laporan Harian.'] }
    },
    {
      id: 'settle-reject', lane: 'settlement', x: 1310, y: 300, w: 340, type: 'entity', icon: 'trash',
      title: 'Reject / Tidak Bisa Diperbaiki', kicker: 'Penyelesaian', role: 'Sistem',
      summary: 'Barang rusak dicatat sebagai kerugian dan tidak menambah stok.',
      tags: ['Reject', 'Kerugian'],
      formulas: [{ label: 'Nilai kerugian', expr: 'qty reject × HPP' }],
      coa: [{ side: 'Dr', code: '5-1000', name: 'HPP / Kerugian' }],
      detail: { notes: ['Qty reject masuk ke Laporan Harian.', 'Tidak ada movement stok masuk.'] }
    },
    {
      id: 'settle-credit', lane: 'settlement', x: 1310, y: 500, w: 340, type: 'entity', icon: 'wallet',
      title: 'Potong Tagihan / Credit', kicker: 'Penyelesaian', role: 'Sistem',
      summary: 'Nilai return mengurangi piutang, lalu sisanya menjadi saldo kredit pelanggan.',
      tags: ['Piutang', 'Saldo kredit'],
      formulas: [{ label: 'Nilai return', expr: 'harga setelah diskon × (1 + PPN)' }],
      coa: [{ side: 'Dr', code: '4-2100', name: 'Retur Penjualan' }],
      detail: { notes: ['Piutang dipotong lebih dahulu.', 'Sisa nilai menjadi saldo kredit pelanggan.'] }
    },
    {
      id: 'settle-replace', lane: 'settlement', x: 1310, y: 700, w: 340, type: 'entity', icon: 'refresh',
      title: 'Ganti Barang / SJRB', kicker: 'Penyelesaian', role: 'Logistik',
      summary: 'Barang pengganti dikirim ke pelanggan dengan surat jalan pengembalian.',
      tags: ['SJRB', 'Stok pengganti'],
      formulas: [], coa: [{ side: 'Cr', code: '1-1400', name: 'Persediaan' }],
      detail: { notes: ['Stok pengganti berkurang.', 'Return selesai setelah SJRB diterbitkan.'] }
    },
    {
      id: 'settle-done', lane: 'settlement', x: 1310, y: 900, w: 340, type: 'entity', icon: 'check',
      title: 'Return Selesai', kicker: 'Status akhir', role: 'Sistem',
      summary: 'Semua penyelesaian selesai dan return ditutup.',
      tags: ['Done', 'Audit history'],
      formulas: [], coa: [],
      detail: { notes: ['Riwayat proses tersimpan di dokumen return.'] }
    },
    {
      id: 'accounting-ar', lane: 'accounting', x: 1750, y: 100, w: 340, type: 'entity', icon: 'receipt',
      title: 'Piutang Usaha', kicker: 'Akuntansi', role: 'Sistem',
      summary: 'Nilai return credit mengurangi saldo piutang order.',
      tags: ['Piutang', 'Credit'],
      formulas: [], coa: [{ side: 'Cr', code: '1-1300', name: 'Piutang Usaha' }],
      detail: { notes: ['Jika piutang sudah lunas, nilai menjadi saldo kredit pelanggan.'] }
    },
    {
      id: 'accounting-credit', lane: 'accounting', x: 1750, y: 300, w: 340, type: 'entity', icon: 'coins',
      title: 'Saldo Kredit Pelanggan', kicker: 'Akuntansi', role: 'Sistem',
      summary: 'Sisa nilai return yang tidak terpakai menjadi kredit pelanggan.',
      tags: ['Saldo kredit', 'Pelanggan'],
      formulas: [], coa: [{ side: 'Cr', code: '2-1300', name: 'Saldo Kredit Pelanggan' }],
      detail: { notes: ['Bisa dipakai pada order berikutnya.'] }
    },
    {
      id: 'accounting-journal', lane: 'accounting', x: 1750, y: 500, w: 340, type: 'entity', icon: 'file',
      title: 'Jurnal Return', kicker: 'Akuntansi', role: 'Sistem',
      summary: 'Jurnal otomatis retur penjualan dan penyelesaiannya.',
      tags: ['Jurnal', 'Retur'],
      formulas: [], coa: [{ side: 'Dr', code: '4-2100', name: 'Retur Penjualan' }],
      detail: { notes: ['Dibuat saat inspeksi dan penyelesaian disimpan.'] }
    },
    {
      id: 'accounting-inventory', lane: 'accounting', x: 1750, y: 700, w: 340, type: 'entity', icon: 'box',
      title: 'Persediaan / HPP', kicker: 'Akuntansi', role: 'Sistem',
      summary: 'Restock menambah persediaan; reject mencatat kerugian.',
      tags: ['Persediaan', 'HPP'],
      formulas: [], coa: [{ side: 'Dr', code: '1-1400', name: 'Persediaan' }],
      detail: { notes: ['Nilai mengikuti HPP produk saat inspeksi.'] }
    },
    {
      id: 'report-carry', lane: 'reporting', x: 2190, y: 100, w: 300, type: 'entity', icon: 'truck',
      title: 'Carry', kicker: 'Laporan Harian', role: 'Sistem',
      summary: 'Qty return per armada yang masih dibawa hari itu.',
      tags: ['Armada', 'Return hari ini'],
      formulas: [], coa: [],
      detail: { notes: ['Diambil dari return Cek Pengiriman pada tanggal laporan.'] }
    },
    {
      id: 'report-reject', lane: 'reporting', x: 2190, y: 300, w: 300, type: 'entity', icon: 'alert',
      title: 'Reject', kicker: 'Laporan Harian', role: 'Sistem',
      summary: 'Jumlah barang reject yang tidak bisa diperbaiki.',
      tags: ['Reject', 'Kerugian'],
      formulas: [], coa: [],
      detail: { notes: ['Berasal dari qtyReject hasil inspeksi.'] }
    },
    {
      id: 'report-repair', lane: 'reporting', x: 2190, y: 500, w: 300, type: 'entity', icon: 'refresh',
      title: 'Bisa Diperbaiki', kicker: 'Laporan Harian', role: 'Sistem',
      summary: 'Barang restock yang masih bisa dipakai kembali.',
      tags: ['Restock', 'Penyebab'],
      formulas: [], coa: [],
      detail: { notes: ['Berasal dari qtyRestock dan penyebabnya.'] }
    },
    {
      id: 'report-daily', lane: 'reporting', x: 2190, y: 700, w: 300, type: 'entity', icon: 'receipt',
      title: 'Laporan Harian', kicker: 'Output', role: 'Admin / Manager',
      summary: 'Ringkasan carry, reject, barang bisa diperbaiki, dan stok armada.',
      tags: ['Posted', 'Print A4', 'Salin teks'],
      formulas: [], coa: [],
      detail: { notes: ['Laporan Posted menyimpan snapshot angka return.'] }
    }
  ],
  edges: [
    { from: 'sales-order', to: 'sales-invoice', type: 'reference', label: 'menjadi' },
    { from: 'sales-invoice', to: 'return-create', type: 'flow', label: 'retur' },
    { from: 'sales-delivery', to: 'delivery-check', type: 'flow', label: 'dikirim' },
    { from: 'delivery-check', to: 'delivery-return-source', type: 'flow', label: 'temuan' },
    { from: 'delivery-return-source', to: 'return-create', type: 'flow', label: 'input return' },
    { from: 'delivery-proof', to: 'return-create', type: 'reference', label: 'foto' },
    { from: 'return-create', to: 'return-approval', type: 'flow', label: 'ajukan' },
    { from: 'return-approval', to: 'return-rejected', type: 'flow', label: 'tolak' },
    { from: 'return-approval', to: 'return-pickup', type: 'flow', label: 'setujui' },
    { from: 'return-pickup', to: 'return-receive', type: 'flow', label: 'jemput' },
    { from: 'return-receive', to: 'return-inspect', type: 'flow', label: 'inspeksi' },
    { from: 'return-inspect', to: 'settle-restock', type: 'flow', label: 'restock' },
    { from: 'return-inspect', to: 'settle-reject', type: 'flow', label: 'reject' },
    { from: 'return-inspect', to: 'settle-credit', type: 'flow', label: 'credit' },
    { from: 'return-inspect', to: 'settle-replace', type: 'flow', label: 'replace' },
    { from: 'settle-replace', to: 'settle-done', type: 'flow', label: 'SJRB' },
    { from: 'settle-restock', to: 'accounting-inventory', type: 'flow', label: 'stok' },
    { from: 'settle-reject', to: 'accounting-inventory', type: 'flow', label: 'kerugian' },
    { from: 'settle-credit', to: 'accounting-ar', type: 'flow', label: 'potong' },
    { from: 'settle-credit', to: 'accounting-credit', type: 'flow', label: 'sisa' },
    { from: 'return-inspect', to: 'accounting-journal', type: 'journal', label: 'jurnal' },
    { from: 'accounting-journal', to: 'accounting-ar', type: 'journal', label: 'Cr' },
    { from: 'accounting-journal', to: 'accounting-credit', type: 'journal', label: 'Cr' },
    { from: 'accounting-journal', to: 'accounting-inventory', type: 'journal', label: 'Dr' },
    { from: 'return-inspect', to: 'report-carry', type: 'reference', label: 'carry' },
    { from: 'return-inspect', to: 'report-reject', type: 'reference', label: 'reject' },
    { from: 'return-inspect', to: 'report-repair', type: 'reference', label: 'repair' },
    { from: 'return-inspect', to: 'report-daily', type: 'reference', label: 'laporan' }
  ],
  simulations: {
    'sales-return': {
      title: 'Simulasi Return Penjualan',
      subtitle: 'Qty diterima dipecah menjadi restock dan reject',
      steps: [
        { label: 'Qty disetujui', value: '10 Krt' },
        { label: 'Qty diterima', value: '10 Krt' },
        { label: 'Bisa diperbaiki', value: '7 Krt', note: 'Stok bertambah' },
        { label: 'Reject', value: '3 Krt', note: 'Tidak menambah stok' },
        { label: 'Total inspeksi', value: '10 Krt', strong: true }
      ],
      formula: 'Qty diterima = qty restock + qty reject'
    }
  }
};
