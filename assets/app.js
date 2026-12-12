const rupiahFmt = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 });
const numberFmt = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });
const rupiah2Fmt = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const number2Fmt = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const STORE_KEY = 'abi-mineral-demo';
const STORE_VERSION = 22;
const DEMO_PASSWORD = 'rahasia123';

const DOMAIN_KEYS = [
  'customers', 'products', 'promos', 'orders', 'deliveries', 'returns', 'returnShipments', 'warehouses', 'priceTypes', 'stockLedgerMigrated',
  'stockHistory', 'opnames', 'incomes', 'expenses', 'receivables',
  'collections', 'payments', 'users', 'roles', 'monthlyHistory',
  'categories', 'materials', 'suppliers', 'purchaseRequests', 'units', 'purchaseOrders',
  'receipts', 'purchaseReturns', 'stockMovements', 'payables', 'supplierReceivables', 'supplierReceivablePayments', 'poAdvances', 'accounts', 'journals', 'taxSettings',
  'recipes', 'productions', 'productionLogs', 'toolSpendings',
  'hppSettings', 'biayaProduksiBulanan', 'hppHarian', 'hppLog', 'hppBulanan',
  'employees', 'attendanceScans', 'attendanceNotes', 'attendanceBatches', 'payrolls', 'hrSettings',
  'dailyReportNotes', 'dailyReportSettings', 'dailyReports', 'dailyFunds'
];

const PAGE_PERMISSION = {
  dashboard: 'Dashboard',
  customers: 'Master Pelanggan',
  promos: 'Master Promo',
  'order-customer': 'Order',
  'order-create': 'Order',
  'order-success': 'Order',
  orders: 'Order',
  'order-detail': 'Order',
  invoice: 'Order',
  'bulk-invoice': 'Order',
  deliveries: 'Order',
  'delivery-create': 'Order',
  'delivery-check': 'Order',
  'delivery-detail': 'Order',
  'delivery-invoice': 'Order',
  returns: 'Order',
  'sales-return-create': 'Order',
  'sales-return-detail': 'Order',
  'sales-return-review': 'Order',
  'return-shipment': 'Order',
  warehouses: 'Master Gudang',
  products: 'Master Produk',
  'product-create': 'Master Produk',
  materials: 'Master Barang',
  suppliers: 'Master Supplier',
  'purchase-requests': 'Purchase Request',
  'purchase-request-create': 'Purchase Request',
  'purchase-request-preview': 'Purchase Request',
  'purchase-orders': 'Purchase Order',
  'purchase-order-create': 'Purchase Order',
  'purchase-order-preview': 'Purchase Order',
  receipts: 'Penerimaan Barang',
  'receipt-create': 'Penerimaan Barang',
  'receipt-preview': 'Penerimaan Barang',
  'purchase-returns': 'Return Pembelian',
  'purchase-return-create': 'Return Pembelian',
  coa: 'Chart of Accounts',
  'opening-balance': 'Laporan Keuangan',
  hpp: 'Laporan Keuangan',
  'hpp-create': 'Laporan Keuangan',
  'hpp-detail': 'Laporan Keuangan',
  'employees': 'Data Pegawai',
  'attendance': 'Rekap Absensi',
  'perizinan': 'Rekap Absensi',
  'lembur': 'Rekap Absensi',
  'payroll': 'Payroll',
  'hpp-bulanan-create': 'Laporan Keuangan',
  'hpp-bulanan-detail': 'Laporan Keuangan',
  'hpp-print': 'Laporan Keuangan',
  journals: 'Jurnal Umum',
  'journal-create': 'Jurnal Umum',
  ledger: 'Laporan Keuangan',
  'trial-balance': 'Laporan Keuangan',
  reports: 'Laporan Keuangan',
  'daily-report': 'Laporan Keuangan',
  'daily-report-create': 'Laporan Keuangan',
  'daily-report-preview': 'Laporan Keuangan',
  'daily-report-detail': 'Laporan Keuangan',
  'daily-fund-create': 'Laporan Keuangan',
  'daily-fund-preview': 'Laporan Keuangan',
  'daily-fund-detail': 'Laporan Keuangan',
  stock: 'Stock',
  'stock-product': 'Stock',
  'stock-material': 'Stock',
  'production-create': 'Stock',
  'tax-settings': 'Laporan Keuangan',
  receivables: 'Piutang',
  payables: 'Utang',
  'collection-create': 'Piutang',
  'collection-confirm': 'Piutang',
  'finance-income': 'Pendapatan Lainnya',
  'finance-expense': 'Pengeluaran Lainnya',
  'finance-accounts': 'Chart of Accounts',
  users: 'Kelola Role & Pengguna',
  roles: 'Kelola Role & Pengguna',
  settings: null
};

const PAGES = Object.keys(PAGE_PERMISSION).concat(['login']);

const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const MONTH_LONG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
function previousMonthKey(period) {
  const parts = String(period || todayISO().slice(0, 7)).split('-');
  let year = Number(parts[0]) || new Date().getFullYear();
  let month = Number(parts[1]) || (new Date().getMonth() + 1);
  month -= 1;
  if (month < 1) { month = 12; year -= 1; }
  return year + '-' + pad2(month);
}
function monthLongLabel(period) {
  const parts = String(period || '').split('-');
  return (MONTH_LONG[Number(parts[1]) - 1] || '') + ' ' + (parts[0] || '');
}
function periodEndDate(period) {
  const parts = String(period || todayISO().slice(0, 7)).split('-');
  const year = Number(parts[0]) || new Date().getFullYear();
  const month = Number(parts[1]) || (new Date().getMonth() + 1);
  return isoLocal(new Date(year, month, 0));
}

/* ---------- DATE & CODE HELPERS ---------- */
function pad2(n) { return String(n).padStart(2, '0'); }
function isoLocal(date) {
  return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate());
}
function todayISO() { return isoLocal(new Date()); }
function shiftISO(iso, days) {
  const d = new Date((iso || todayISO()) + 'T12:00:00');
  d.setDate(d.getDate() + (Number(days) || 0));
  return isoLocal(d);
}
function round2(value) {
  const number = Number(value) || 0;
  return Math.round((number + Number.EPSILON) * 100) / 100;
}
function monthKeyOffset(months) {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() + Number(months || 0));
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1);
}
function monthShortOf(key) {
  const parts = String(key || '').split('-');
  return MONTH_SHORT[Number(parts[1]) - 1] || '';
}
function docCode(prefix, iso, seq) {
  const parts = String(iso || todayISO()).split('-');
  return prefix + '/' + parts[0] + '/' + parts[1] + '/' + String(seq).padStart(4, '0');
}
function nextDocSeq(list, prefix, iso) {
  const parts = String(iso || todayISO()).split('-');
  const re = new RegExp('^' + prefix + '/' + parts[0] + '/' + parts[1] + '/(\\d+)$');
  return (list || []).reduce((max, item) => {
    const match = re.exec((item && item.code) || '');
    return Math.max(max, match ? Number(match[1]) : 0);
  }, 0) + 1;
}
function nextSimpleCode(list, prefix, digits) {
  const pad = digits || 4;
  const max = (list || []).reduce((m, item) => {
    const raw = String((item && item.code) || '');
    if (!raw.startsWith(prefix)) return m;
    const n = Number(raw.slice(prefix.length).replace(/\D/g, ''));
    return Number.isFinite(n) ? Math.max(m, n) : m;
  }, 0);
  return prefix + String(max + 1).padStart(pad, '0');
}
function niceMax(value) {
  const v = Number(value) || 0;
  if (v <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / pow;
  const steps = [1, 1.5, 2, 2.5, 3, 4, 5, 7.5, 10];
  const factor = steps.find(step => n <= step) || 10;
  return factor * pow;
}

/* ---------- SEED DATA (relative to today) ---------- */
function seedData() {
  const T = todayISO();
  const d = (n) => shiftISO(T, n);
  const code = (prefix, date, seq) => docCode(prefix, date, seq);

  const priceTypes = [
    { id:'pt1', code:'HRG-0001', name:'Dalam Kota', description:'Harga jual dalam kota', status:true, isDefault:true, sortOrder:1 },
    { id:'pt2', code:'HRG-0002', name:'Luar Kota 1', description:'Harga jual luar kota wilayah 1', status:true, isDefault:false, sortOrder:2 },
    { id:'pt3', code:'HRG-0003', name:'Luar Kota 2', description:'Harga jual luar kota wilayah 2', status:true, isDefault:false, sortOrder:3 },
    { id:'pt4', code:'HRG-0004', name:'Harga Khusus', description:'Harga kesepakatan khusus', status:true, isDefault:false, sortOrder:4 }
  ];

  const customers = [
    { id:'c1', code:'C-0001', name:'Toko Sumber Rejeki', address:'Jl. Merdeka No. 12, Kersik Putih', channel:'Grosir', week:'Genap', day:'Senin', priceType:'in', phone:'081234567890', sales:'Fahri', lastOrder:null, orderedToday:false, description:'Pelanggan rutin pekan genap' },
    { id:'c2', code:'C-0002', name:'Aneka Jaya', address:'Jl. Pahlawan No. 88, Balikpapan', channel:'Retail', week:'Ganjil', day:'Selasa', priceType:'out', phone:'081298765432', sales:'Zainudin', lastOrder:null, orderedToday:false, description:'' },
    { id:'c3', code:'C-0003', name:'Berkah Mineral', address:'Kawasan Industri Blok C-4', channel:'Grosir', week:'Genap', day:'Senin', priceType:'in', phone:'081355667788', sales:'Fahri', lastOrder:null, orderedToday:false, description:'Pembayaran tempo 14 hari' },
    { id:'c4', code:'C-0004', name:'Sinar Abadi', address:'Jl. Soekarno Hatta No. 45', channel:'Modern Market', week:'Ganjil', day:'Rabu', priceType:'in', phone:'081377889900', sales:'Zainudin', lastOrder:null, orderedToday:false, description:'' },
    { id:'c5', code:'C-0005', name:'Mitra Bangunan', address:'Jl. Ahmad Yani No. 21', channel:'Grosir', week:'Genap', day:'Kamis', priceType:'in', phone:'081255667799', sales:'Fahri', lastOrder:null, orderedToday:false, description:'' },
    { id:'c6', code:'C-0006', name:'Cahaya Putih', address:'Jl. Sudirman No. 9', channel:'Apotik', week:'Ganjil', day:'Jumat', priceType:'in', phone:'081399887766', sales:'Zainudin', lastOrder:null, orderedToday:false, description:'' },
    { id:'c7', code:'C-0007', name:'Toko Sejahtera', address:'Jl. Gatot Subroto No. 3', channel:'Retail', week:'Genap', day:'Sabtu', priceType:'out', phone:'081211223344', sales:'Fahri', lastOrder:null, orderedToday:false, description:'' },
    { id:'c8', code:'C-0008', name:'Grosir Makmur', address:'Jl. Mulawarman No. 17', channel:'Star Outlet', week:'Ganjil', day:'Senin', priceType:'in', phone:'081322334455', sales:'Zainudin', lastOrder:null, orderedToday:false, description:'' },
    { id:'c9', code:'C-0009', name:'Toko Bintang Jaya', address:'Jl. Wiluyan No. 8, Balikpapan', channel:'Retail', week:'Ganjil', day:'Rabu', priceType:'in', phone:'081344556677', sales:'Zainudin', lastOrder:null, orderedToday:false, description:'Demo pelanggan dengan tagihan belum lunas' }
  ];

  const customerPriceTypeMap = { c1:'pt1', c2:'pt2', c3:'pt1', c4:'pt3', c5:'pt1', c6:'pt4', c7:'pt2', c8:'pt1', c9:'pt1' };
  customers.forEach(customer => { customer.priceTypeId = customerPriceTypeMap[customer.id] || 'pt1'; });

  const units = ['Pcs', 'Krt', 'Box', 'Sak', 'Kg', 'Roll', 'Liter', 'Set'];

  const categories = [
    { id:'cat1', code:'KAT-0001', name:'Cup', type:'product', description:'Produk kemasan cup', status:true },
    { id:'cat2', code:'KAT-0002', name:'Botol', type:'product', description:'Produk kemasan botol', status:true },
    { id:'cat3', code:'KAT-0003', name:'Botol', type:'material', description:'Bahan botol kosong', status:true },
    { id:'cat4', code:'KAT-0004', name:'Cup', type:'material', description:'Bahan cup kosong', status:true },
    { id:'cat5', code:'KAT-0005', name:'Label', type:'material', description:'Label dan stiker', status:true },
    { id:'cat6', code:'KAT-0006', name:'Kemasan', type:'material', description:'Karton dan kemasan', status:true },
    { id:'cat7', code:'KAT-0007', name:'Aksesoris', type:'material', description:'Lid, straw, dan lakban', status:true }
  ];

  const products = [
    { id:'p1', code:'ABI-0001', name:'Abi Mineral 220ml - (CUP)', categoryId:'cat1', minStock:20, unit:'Krt', cost:10000, inSale:22000, outSale:24000, stock:100, status:true },
    { id:'p2', code:'ABI-0002', name:'ABI MINERAL 330 ML(BOTOL)', categoryId:'cat2', minStock:20, unit:'Krt', cost:16000, inSale:39000, outSale:40000, stock:100, status:true },
    { id:'p3', code:'ABI-0003', name:'ABI MINERAL 600 ML(BOTOL)', categoryId:'cat2', minStock:20, unit:'Krt', cost:17600, inSale:42000, outSale:43000, stock:100, status:true }
  ];

  const productPriceSeed = {
    p1:{ pt1:22000, pt2:24000, pt3:25000, pt4:21000 },
    p2:{ pt1:39000, pt2:40000, pt3:41000, pt4:38000 },
    p3:{ pt1:42000, pt2:43000, pt3:44000, pt4:41000 }
  };
  products.forEach(product => {
    product.prices = { ...(productPriceSeed[product.id] || { pt1:Number(product.inSale) || 0, pt2:Number(product.outSale) || 0 }) };
    product.inSale = Number(product.prices.pt1) || 0;
    product.outSale = Number(product.prices.pt2) || 0;
  });

  const materials = [
    { id:'mat1', code:'BRG-0001', name:'Botol PET 600 ml', categoryId:'cat3', unit:'Pcs', purchasePrice:800, minStock:1000, stock:0, status:true, description:'Botol kosong 600 ml' },
    { id:'mat2', code:'BRG-0002', name:'Cup 220 ml', categoryId:'cat4', unit:'Pcs', purchasePrice:132, minStock:2000, stock:0, status:true, description:'Cup kosong 220 ml' },
    { id:'mat3', code:'BRG-0003', name:'Label 330 ml', categoryId:'cat5', unit:'Pcs', purchasePrice:100, minStock:3000, stock:0, status:true, description:'Label botol 330 ml' },
    { id:'mat4', code:'BRG-0004', name:'Karton Box', categoryId:'cat6', unit:'Pcs', purchasePrice:3309, minStock:300, stock:0, status:true, description:'Karton kemasan produk' },
    { id:'mat5', code:'BRG-0005', name:'LID 220 ml', categoryId:'cat4', unit:'Pcs', purchasePrice:39, minStock:1000, stock:0, status:true, description:'Tutup cup 220 ml' },
    { id:'mat6', code:'BRG-0006', name:'Straw', categoryId:'cat7', unit:'Pcs', purchasePrice:15, minStock:1000, stock:0, status:true, description:'Sedotan produk cup' },
    { id:'mat7', code:'BRG-0007', name:'Lakban', categoryId:'cat7', unit:'Pcs', purchasePrice:31, minStock:20, stock:0, status:true, description:'Lakban kemasan' },
    { id:'mat8', code:'BRG-0008', name:'Botol PET 330 ml', categoryId:'cat3', unit:'Pcs', purchasePrice:836, minStock:1000, stock:0, status:true, description:'Botol kosong 330 ml' },
    { id:'mat9', code:'BRG-0009', name:'Tutup Botol', categoryId:'cat7', unit:'Pcs', purchasePrice:122, minStock:1000, stock:0, status:true, description:'Tutup botol 330/600 ml' },
    { id:'mat10', code:'BRG-0010', name:'Shiring', categoryId:'cat7', unit:'Pcs', purchasePrice:46, minStock:1000, stock:0, status:true, description:'Shiring botol' },
    { id:'mat11', code:'BRG-0011', name:'Box 600 ml', categoryId:'cat6', unit:'Pcs', purchasePrice:4667, minStock:100, stock:0, status:true, description:'Karton box botol 600 ml' },
    { id:'mat12', code:'BRG-0012', name:'Box 330 ml', categoryId:'cat6', unit:'Pcs', purchasePrice:3314, minStock:100, stock:0, status:true, description:'Karton box botol 330 ml' },
    { id:'mat13', code:'BRG-0013', name:'Lakban 600 ml', categoryId:'cat7', unit:'Pcs', purchasePrice:32, minStock:20, stock:0, status:true, description:'Lakban khusus kemasan 600 ml' },
    { id:'mat14', code:'BRG-0014', name:'Mesin Filling', categoryId:'cat7', unit:'Unit', purchasePrice:15000000, minStock:1, stock:2, itemType:'tool', status:true, description:'Mesin filling produksi' },
    { id:'mat15', code:'BRG-0015', name:'Hand Pallet', categoryId:'cat7', unit:'Unit', purchasePrice:3500000, minStock:1, stock:3, itemType:'tool', status:true, description:'Hand pallet gudang' },
    { id:'mat16', code:'BRG-0016', name:'Kompresor', categoryId:'cat7', unit:'Unit', purchasePrice:8000000, minStock:1, stock:1, itemType:'tool', status:true, description:'Kompresor angin produksi' }
  ];

  materials.forEach(material => {
    material.stockValue = Number(material.stock || 0) * Number(material.purchasePrice || 0);
    material.avgCost = Number(material.purchasePrice) || 0;
  });

  const suppliers = [
    { id:'sup1', code:'SUP-0001', name:'PT Sumber Kemasan', contact:'Budi Hartono', phone:'081122334455', email:'sales@sumberkemasan.co.id', address:'Kawasan Industri Blok A-12, Balikpapan', paymentTerms:'30 hari', paymentScheme:'credit', paymentDays:30, defaultDpAmount:0, status:true, notes:'Supplier botol dan cup' },
    { id:'sup2', code:'SUP-0002', name:'CV Aneka Botol', contact:'Siti Rahma', phone:'081255667788', email:'order@anekabotol.co.id', address:'Jl. Soekarno Hatta No. 77, Balikpapan', paymentTerms:'14 hari', paymentScheme:'credit', paymentDays:14, defaultDpAmount:0, status:true, notes:'' },
    { id:'sup3', code:'SUP-0003', name:'PT Cetak Label Nusantara', contact:'Andi Wijaya', phone:'081399887766', email:'produksi@cetaklabel.co.id', address:'Jl. Mulawarman No. 45, Samarinda', paymentTerms:'Cash', paymentScheme:'full', paymentDays:0, defaultDpAmount:0, status:true, notes:'Supplier label dan stiker' }
  ];

  const recipes = [
    { id:'rec1', productId:'p1', materialId:'mat2', qtyPerUnit:48 },
    { id:'rec2', productId:'p1', materialId:'mat5', qtyPerUnit:48 },
    { id:'rec3', productId:'p1', materialId:'mat6', qtyPerUnit:48 },
    { id:'rec4', productId:'p1', materialId:'mat4', qtyPerUnit:1 },
    { id:'rec5', productId:'p1', materialId:'mat7', qtyPerUnit:2 },
    { id:'rec6', productId:'p2', materialId:'mat8', qtyPerUnit:24 },
    { id:'rec7', productId:'p2', materialId:'mat9', qtyPerUnit:24 },
    { id:'rec8', productId:'p2', materialId:'mat10', qtyPerUnit:24 },
    { id:'rec9', productId:'p2', materialId:'mat12', qtyPerUnit:1 },
    { id:'rec10', productId:'p2', materialId:'mat7', qtyPerUnit:2 },
    { id:'rec11', productId:'p3', materialId:'mat1', qtyPerUnit:24 },
    { id:'rec12', productId:'p3', materialId:'mat9', qtyPerUnit:24 },
    { id:'rec13', productId:'p3', materialId:'mat10', qtyPerUnit:24 },
    { id:'rec14', productId:'p3', materialId:'mat11', qtyPerUnit:1 },
    { id:'rec15', productId:'p3', materialId:'mat13', qtyPerUnit:2 }
  ];
  const productions = [];
  const productionLogs = [];

  const purchaseRequests = [];
  const purchaseOrders = [];
  const receipts = [];
  const purchaseReturns = [];
  const stockMovements = [];
  const payables = [];
  const poAdvances = [];
  const taxSettings = { ppnEnabled:true, ppnRate:11 };

  const accounts = [
    { id:'acc1', code:'1-1100', name:'Kas Perusahaan', type:'asset', normalBalance:'debit', parentId:null, isCashBank:true, isSystem:false, isLocked:false, cashType:'cash', bankName:'', accountNumber:'', accountHolder:'', branch:'', status:true, description:'Kas tunai perusahaan' },
    { id:'accKasKecil', code:'1-1110', name:'Kas Kecil', type:'asset', normalBalance:'debit', parentId:null, isCashBank:true, isSystem:false, isLocked:false, cashType:'cash', bankName:'', accountNumber:'', accountHolder:'', branch:'', status:true, description:'Kas kecil yang disisihkan dari kas perusahaan' },
    { id:'acc2', code:'1-1200', name:'Bank BCA', type:'asset', normalBalance:'debit', parentId:null, isCashBank:true, isSystem:false, isLocked:false, cashType:'bank', bankName:'BCA', accountNumber:'1234567890', accountHolder:'CV Tou Masagena Mineral', branch:'Balikpapan', status:true, description:'Rekening bank BCA' },
    { id:'acc3', code:'1-1300', name:'Piutang Usaha', type:'asset', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true, description:'Akun kontrol piutang pelanggan' },
    { id:'acc4', code:'1-1400', name:'Persediaan', type:'asset', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true, description:'Akun kontrol persediaan' },
    { id:'acc5', code:'1-1500', name:'Piutang Supplier', type:'asset', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true, description:'Kelebihan bayar / retur supplier' },
    { id:'acc33', code:'1-1550', name:'Barang Ganti Supplier', type:'asset', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true, description:'Clearing stok barang ganti supplier (bukan piutang)' },
    { id:'acc6', code:'1-1600', name:'Peralatan', type:'asset', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:false, isLocked:false, status:true, description:'Peralatan operasional' },
    { id:'acc7', code:'2-1100', name:'Utang Usaha', type:'liability', normalBalance:'credit', parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true, description:'Akun kontrol utang supplier' },
    { id:'acc8', code:'3-1000', name:'Modal', type:'equity', normalBalance:'credit', parentId:null, isCashBank:false, isSystem:false, isLocked:false, status:true, description:'Modal pemilik' },
    { id:'acc10', code:'3-3000', name:'Laba Ditahan', type:'equity', normalBalance:'credit', parentId:null, isCashBank:false, isSystem:false, isLocked:false, status:true, description:'Akumulasi laba' },
    { id:'acc11', code:'4-1000', name:'Pendapatan Penjualan', type:'revenue', normalBalance:'credit', parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true, description:'Pendapatan penjualan' },
    { id:'acc12', code:'4-2000', name:'Diskon Penjualan', type:'revenue', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true, description:'Kontra pendapatan penjualan' },
    { id:'acc32', code:'4-2100', name:'Retur Penjualan', type:'revenue', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true, description:'Kontra pendapatan retur penjualan' },
    { id:'acc18', code:'4-9000', name:'Pendapatan Lain-lain', type:'revenue', normalBalance:'credit', parentId:null, isCashBank:false, isSystem:false, isLocked:false, status:true, description:'Pendapatan di luar penjualan utama' },
    { id:'acc19', code:'4-9100', name:'Pendapatan Jasa Pengiriman', type:'revenue', normalBalance:'credit', parentId:null, isCashBank:false, isSystem:false, isLocked:false, status:true, description:'Pendapatan jasa antar barang' },
    { id:'acc20', code:'4-9200', name:'Pendapatan Komisi', type:'revenue', normalBalance:'credit', parentId:null, isCashBank:false, isSystem:false, isLocked:false, status:true, description:'Komisi dari mitra' },
    { id:'acc13', code:'5-1000', name:'Harga Pokok Penjualan', type:'expense', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true, description:'HPP penjualan' },
    { id:'acc14', code:'5-1100', name:'Beban Operasional', type:'expense', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:false, isLocked:false, status:true, description:'Beban operasional harian' },
    { id:'acc15', code:'5-1200', name:'Beban Gaji', type:'expense', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:false, isLocked:false, status:true, description:'Beban gaji karyawan' },
    { id:'acc16', code:'5-1300', name:'Beban Transportasi', type:'expense', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:false, isLocked:false, status:true, description:'BBM dan transportasi' },
    { id:'acc17', code:'5-1400', name:'Beban Selisih Persediaan', type:'expense', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:false, isLocked:false, status:true, description:'Selisih stock opname' },
    { id:'acc21', code:'5-1500', name:'Beban Pemeliharaan', type:'expense', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:false, isLocked:false, status:true, description:'Perawatan gudang dan kendaraan' },
    { id:'acc22', code:'3-1100', name:'Saldo Awal', type:'equity', normalBalance:'credit', parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true, description:'Akun penyeimbang saldo awal' },
    { id:'acc25', code:'5-1600', name:'Beban Listrik Produksi', type:'expense', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:false, isLocked:false, status:true, description:'Listrik untuk kegiatan produksi' },
    { id:'acc26', code:'5-1610', name:'Beban Listrik Kantor', type:'expense', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:false, isLocked:false, status:true, description:'Listrik untuk kegiatan kantor' },
    { id:'acc27', code:'5-1700', name:'Beban Leasing', type:'expense', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:false, isLocked:false, status:true, description:'Biaya leasing kendaraan dan peralatan' },
    { id:'acc30', code:'5-1800', name:'Beban Overhead Produksi', type:'expense', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:false, isLocked:false, status:true, description:'Beban pemakaian alat dan overhead produksi' },
    { id:'acc28', code:'1-1700', name:'Uang Muka Pembelian', type:'asset', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true, description:'DP dan pembayaran di awal ke supplier' },
    { id:'acc29', code:'2-1200', name:'PPN Keluaran', type:'liability', normalBalance:'credit', parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true, description:'PPN keluaran atas penjualan' },
    { id:'acc31', code:'2-1300', name:'Saldo Kredit Pelanggan', type:'liability', normalBalance:'credit', parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true, description:'Saldo kredit pelanggan dari retur penjualan' }
  ];

  const journals = [];

  const promos = [
    { id:'pr1', code:code('PR', d(-2), 1), name:'Promo Grosir 220 ml', productId:'p1', minAmount:24, early:d(-2), final:d(+30), bonusType:'price', discountPrice:5, multiple:false, bonusProductId:null, bonusAmount:0, description:'Potongan 5% untuk pembelian minimal 24 karton ABI Mineral 220 ml.' },
    { id:'pr2', code:code('PR', d(-2), 2), name:'Bonus 600 ml', productId:'p2', minAmount:12, early:d(-2), final:d(+30), bonusType:'product', discountPrice:0, multiple:true, bonusProductId:'p3', bonusAmount:1, description:'Setiap kelipatan 12 karton ABI Mineral 330 ml mendapat 1 karton ABI Mineral 600 ml.' }
  ];

  const orders = [];

  const deliveries = [];
  const returns = [];

  const warehouses = [
    { id:'wh1', code:'ST-0001', name:'Gudang Utama', address:'Jl. Dharma Praja, Kersik Putih' },
    { id:'wh2', code:'ST-0002', name:'Gudang Cabang', address:'Jl. Soekarno Hatta No. 88' },
    { id:'wh3', code:'ST-0003', name:'Gudang Transit', address:'Kawasan Pelabuhan KM 12' }
  ];

  const stockHistory = [];
  const opnames = [];

  const incomes = [];
  const expenses = [];
  const toolSpendings = [];

  const receivables = [];
  const collections = [];
  const payments = [];

  const users = [
    { id:'u1', code:'U-0001', name:'Admin', username:'admin', email:'admin@abimineral.com', password:DEMO_PASSWORD, roles:['Admin'] },
    { id:'u2', code:'U-0002', name:'Fahri', username:'fahri', email:'fahri@abimineral.com', password:DEMO_PASSWORD, roles:['Sales'], salesType:'lapangan' },
    { id:'u3', code:'U-0003', name:'Zainudin', username:'zainudin', email:'zainudin@abimineral.com', password:DEMO_PASSWORD, roles:['Sales'], salesType:'lapangan' },
    { id:'u4', code:'U-0004', name:'Sari', username:'sari', email:'sari@abimineral.com', password:DEMO_PASSWORD, roles:['Supervisor'] },
    { id:'u5', code:'U-0005', name:'Yanto', username:'yanto', email:'yanto@abimineral.com', password:DEMO_PASSWORD, roles:['Manager'] },
    { id:'u6', code:'U-0006', name:'Developer', username:'developer', email:'developer@abimineral.com', password:DEMO_PASSWORD, roles:['Developer'] }
  ];

  const permissions = ['Dashboard','Master Pelanggan','Master Promo','Order','Order Admin','Master Gudang','Master Produk','Master Barang','Master Supplier','Purchase Request','Approval PR','Purchase Order','Approval PO','Penerimaan Barang','Return Pembelian','Stock','Stock Opname','Piutang','Utang','Pendapatan Lainnya','Pengeluaran Lainnya','Chart of Accounts','Jurnal Umum','Laporan Keuangan','Data Pegawai','Rekap Absensi','Payroll','Kelola Role & Pengguna','Diskon Khusus'];

  const roles = [
    { id:'role1', name:'Admin', guard:'web', members:1, permissions:[...permissions] },
    { id:'role2', name:'Sales', guard:'web', members:2, permissions:['Dashboard','Master Pelanggan','Order'] },
    { id:'role3', name:'Manager', guard:'web', members:1, permissions:['Dashboard','Master Pelanggan','Master Promo','Order','Order Admin','Master Gudang','Master Produk','Master Barang','Master Supplier','Purchase Request','Approval PR','Purchase Order','Approval PO','Penerimaan Barang','Return Pembelian','Stock','Stock Opname','Piutang','Utang','Pendapatan Lainnya','Pengeluaran Lainnya','Chart of Accounts','Jurnal Umum','Laporan Keuangan','Data Pegawai','Rekap Absensi','Payroll'] },
    { id:'role4', name:'Supervisor', guard:'web', members:1, permissions:['Dashboard','Order','Order Admin','Purchase Request','Purchase Order','Penerimaan Barang','Return Pembelian','Stock','Piutang','Utang'] },
    { id:'role5', name:'Developer', guard:'web', members:0, permissions:[...permissions] },
    { id:'role6', name:'Logistik', guard:'web', members:0, permissions:['Dashboard','Master Gudang','Master Produk','Master Barang','Stock','Stock Opname','Purchase Request','Penerimaan Barang'] }
  ];

  const monthlyHistory = [];
  const hppSettings = {
    workingDays: 26,
    waterLitersPerKrt: 10.5,
    waterPricePerM3: 7000,
    electricityFormula: 'allocation',
    roundingMode: 'none',
    updatedBy: '',
    updatedAt: '',
    history: []
  };
  const biayaProduksiBulanan = [];
  const hppHarian = [];
  const hppLog = [];
  const hppBulanan = [];

  const employees = [
    { id:'emp1', nip:'EMP-0001', pin:'1001', name:'Rizky Pratama', group:'Produksi', position:'Operator Mesin', joinDate:'2024-02-01', status:true, resignDate:'', basicSalary:3200000, mealPerDay:20000, bank:'BCA', accountNumber:'', note:'' },
    { id:'emp2', nip:'EMP-0002', pin:'1002', name:'Dedi Kurniawan', group:'Produksi', position:'Helper Mesin', joinDate:'2024-05-10', status:true, resignDate:'', basicSalary:2800000, mealPerDay:20000, bank:'BCA', accountNumber:'', note:'' },
    { id:'emp3', nip:'EMP-0003', pin:'1003', name:'Siti Aminah', group:'Produksi', position:'Pengemasan', joinDate:'2023-08-15', status:true, resignDate:'', basicSalary:3000000, mealPerDay:20000, bank:'Mandiri', accountNumber:'', note:'' },
    { id:'emp4', nip:'EMP-0004', pin:'1004', name:'Bayu Saputra', group:'Produksi', position:'Operator Mesin', joinDate:'2025-01-06', status:true, resignDate:'', basicSalary:3100000, mealPerDay:20000, bank:'BCA', accountNumber:'', note:'' },
    { id:'emp5', nip:'EMP-0005', pin:'1005', name:'Nadia Putri', group:'Operasional', position:'Admin', joinDate:'2023-03-01', status:true, resignDate:'', basicSalary:3000000, mealPerDay:20000, bank:'BCA', accountNumber:'', note:'' },
    { id:'emp6', nip:'EMP-0006', pin:'1006', name:'Fajar Hidayat', group:'Operasional', position:'Akunting', joinDate:'2022-11-14', status:true, resignDate:'', basicSalary:3300000, mealPerDay:20000, bank:'BRI', accountNumber:'', note:'' },
    { id:'emp7', nip:'EMP-0007', pin:'1007', name:'Yoga Maulana', group:'Operasional', position:'Logistik', joinDate:'2024-07-01', status:true, resignDate:'', basicSalary:2900000, mealPerDay:20000, bank:'BCA', accountNumber:'', note:'' },
    { id:'emp8', nip:'EMP-0008', pin:'1008', name:'Intan Permata', group:'Operasional', position:'Sales', joinDate:'2024-09-02', status:true, resignDate:'', basicSalary:3100000, mealPerDay:20000, bank:'Mandiri', accountNumber:'', note:'' },
    { id:'emp9', nip:'EMP-0009', pin:'1009', name:'Hendra Wijaya', group:'Manager', position:'Manager Operasional', joinDate:'2021-01-04', status:true, resignDate:'', basicSalary:6000000, mealPerDay:20000, bank:'BCA', accountNumber:'', note:'' },
    { id:'emp10', nip:'EMP-0010', pin:'1010', name:'Lestari Wulandari', group:'Supervisor', position:'Supervisor Produksi', joinDate:'2022-04-11', status:true, resignDate:'', basicSalary:4500000, mealPerDay:20000, bank:'BRI', accountNumber:'', note:'' }
  ];

  const hrSettings = {
    hkStandar:26,
    mealDefault:20000,
    hppGroups:['Produksi'],
    hppSalaryBasis:'before',
    weeklyOff:[0],
    holidays:[],
    groups:{
      Produksi:{ start:'08:00', tolerance:15, lateNoMeal:true },
      Operasional:{ start:'08:00', tolerance:10, lateNoMeal:false },
      Manager:{ start:'08:00', tolerance:15, lateNoMeal:false },
      Supervisor:{ start:'08:00', tolerance:15, lateNoMeal:false }
    },
    hkRules:{ alfa:true, izin:true, sakit:false, cuti:false },
    history:[]
  };

  const attendanceScans = [];
  const attendanceNotes = [];
  const attendanceBatches = [];
  const payrolls = [];

  const seedMonth = '2026-10';
  const seedNoteMap = {
    emp3:{ 7:'izin', 22:'cuti' },
    emp5:{ 14:'sakit' },
    emp8:{ 9:'izin' },
    emp10:{ 19:'sakit' }
  };
  const seedLateDays = { emp1:[6,20], emp2:[13], emp5:[8], emp6:[15], emp7:[21] };
  const seedAlfaDays = { emp2:[21], emp6:[27], emp9:[9] };
  const dayCount = Number(periodEndDate(seedMonth).slice(-2));
  employees.forEach((employee, employeeIndex) => {
    for (let day = 1; day <= dayCount; day += 1) {
      const date = seedMonth + '-' + pad2(day);
      const weekday = new Date(date + 'T12:00:00').getDay();
      const noteType = seedNoteMap[employee.id] && seedNoteMap[employee.id][day];
      if (weekday === 0) {
        if (employeeIndex === 0 && day === 4) {
          attendanceScans.push({ id:'scan' + employee.id + date, employeeId:employee.id, pin:employee.pin, nip:employee.nip, name:employee.name, date, scan1:'08:05:00', scan2:'15:05:00', batchId:'' });
          attendanceNotes.push({ id:'note' + employee.id + date, employeeId:employee.id, date, type:'lembur', note:'Produksi lembur Minggu', by:'Admin', createdAt:date });
        }
        continue;
      }
      if (noteType) {
        attendanceNotes.push({ id:'note' + employee.id + date, employeeId:employee.id, date, type:noteType, note:noteType === 'izin' ? 'Izin keperluan keluarga' : noteType === 'cuti' ? 'Cuti tahunan' : 'Sakit dengan surat', by:'Admin', createdAt:date });
        continue;
      }
      if ((seedAlfaDays[employee.id] || []).includes(day)) continue;
      const late = (seedLateDays[employee.id] || []).includes(day);
      const scan1 = late ? '08:' + pad2(20 + (employeeIndex % 5)) + ':00' : '07:' + pad2(40 + ((employeeIndex + day) % 15)) + ':00';
      const scan2 = (employeeIndex + day) % 7 === 0 ? '17:' + pad2((5 + employeeIndex) % 60) + ':00' : '';
      attendanceScans.push({ id:'scan' + employee.id + date, employeeId:employee.id, pin:employee.pin, nip:employee.nip, name:employee.name, date, scan1, scan2, batchId:'' });
    }
  });
  attendanceNotes.push({ id:'notedisp1', employeeId:'emp1', date:'2026-10-06', type:'dispensasi', note:'Dispensasi telat dari admin', by:'Admin', createdAt:'2026-10-06' });

  return {
    priceTypes, customers, products, promos, orders, deliveries, returns, returnShipments: [], stockLedgerMigrated:false, warehouses,
    stockHistory, opnames, incomes, expenses, receivables,
    collections, payments, users, roles, monthlyHistory,
    categories, materials, suppliers, purchaseRequests, units, purchaseOrders,
    receipts, purchaseReturns, stockMovements, payables, poAdvances, accounts, journals, taxSettings, permissions,
    recipes, productions, productionLogs, toolSpendings,
    hppSettings, biayaProduksiBulanan, hppHarian, hppLog, hppBulanan,
    employees, attendanceScans, attendanceNotes, attendanceBatches, payrolls, hrSettings,
    dailyReportNotes: [], dailyReportSettings: null, dailyReports: [], dailyFunds: []
  };
}

function app() {
  const seed = seedData();

  return {
    /* ---------- SESSION / STORE ---------- */
    page: 'login',
    role: 'Admin',
    collapsed: false,
    mobileMenu: false,
    userMenu: false,
    currentUserId: null,
    sessionPage: null,
    loginError: '',
    storeError: '',
    canvasMode: false, canvasScreenId: null, canvasDefinition: null,
    savedAt: null,
    persistTimer: null,
    pendingImport: null,
    syncing: false,
    toast: { show: false, message: '', type: 'success' },
    toastTimer: null,
    confirm: { open: false, title: '', message: '', action: '', id: null, danger: true, confirmLabel: 'Lanjutkan', cancelLabel: 'Kembali' },
    actionMenu: { open: false, kind: '', id: null, top: 0, left: 0, items: [] },

    /* ---------- DATA ---------- */
    priceTypes: seed.priceTypes,
    customers: seed.customers,
    products: seed.products,
    promos: seed.promos,
    orders: seed.orders,
    deliveries: seed.deliveries,
    returns: seed.returns,
    returnShipments: [],
    stockLedgerMigrated: false,
    warehouses: seed.warehouses,
    stockHistory: seed.stockHistory,
    opnames: seed.opnames,
    incomes: seed.incomes,
    expenses: seed.expenses,
    receivables: seed.receivables,
    collections: seed.collections,
    payments: seed.payments,
    users: seed.users,
    roles: seed.roles,
    permissions: seed.permissions,
    monthlyHistory: seed.monthlyHistory,
    categories: seed.categories,
    materials: seed.materials,
    suppliers: seed.suppliers,
    purchaseRequests: seed.purchaseRequests,
    purchaseOrders: seed.purchaseOrders,
    receipts: seed.receipts,
    purchaseReturns: seed.purchaseReturns,
    stockMovements: seed.stockMovements,
    payables: seed.payables,
    supplierReceivables: seed.supplierReceivables || [],
    poAdvances: seed.poAdvances,
    taxSettings: seed.taxSettings,
    recipes: seed.recipes,
    productions: seed.productions,
    productionLogs: seed.productionLogs,
    toolSpendings: seed.toolSpendings,
    hppSettings: seed.hppSettings,
    biayaProduksiBulanan: seed.biayaProduksiBulanan,
    hppHarian: seed.hppHarian,
    hppLog: seed.hppLog,
    hppBulanan: seed.hppBulanan,
    employees: seed.employees,
    attendanceScans: seed.attendanceScans,
    attendanceNotes: seed.attendanceNotes,
    attendanceBatches: seed.attendanceBatches,
    payrolls: seed.payrolls,
    hrSettings: seed.hrSettings,
    units: seed.units,
    accounts: seed.accounts,
    journals: seed.journals,

    /* ---------- STORE ---------- */
    snapshot() {
      const out = {};
      DOMAIN_KEYS.forEach(key => { out[key] = this[key]; });
      return out;
    },
    seedDefaults() {
      const fresh = seedData();
      DOMAIN_KEYS.forEach(key => { this[key] = fresh[key]; });
      this.permissions = fresh.permissions;
      this.ensureDailyReportData();
      this.ensureProductStockLedger();
    },
    saveStore() {
      if (this.canvasMode) return;
      this.ensureOrderSchedules();
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify({
          version: STORE_VERSION,
          savedAt: Date.now(),
          data: this.snapshot(),
          session: { userId: this.currentUserId, role: this.role },
          ui: {
            page: this.currentUserId ? this.page : null,
            collapsed: this.collapsed,
            selectedOrderId: this.selectedOrderId,
            selectedDeliveryId: this.selectedDeliveryId,
            selectedCollectionId: this.selectedCollectionId
          }
        }));
        this.savedAt = Date.now();
        this.storeError = '';
      } catch (e) {
        this.storeError = 'Penyimpanan browser penuh atau tidak tersedia.';
        if (!this.syncing) this.notify(this.storeError, 'error');
      }
    },
    persist() {
      if (this.canvasMode) return;
      clearTimeout(this.persistTimer);
      this.persistTimer = setTimeout(() => this.saveStore(), 180);
    },
    loadStore() {
      let raw = null;
      try {
        raw = localStorage.getItem(STORE_KEY);
      } catch (e) {
        this.storeError = 'Browser menonaktifkan localStorage. Data tidak akan tersimpan.';
        return;
      }
      if (!raw) { this.saveStore(); return; }
      let parsed = null;
      try { parsed = JSON.parse(raw); } catch (e) { parsed = null; }
      if (parsed && parsed.version === 2 && parsed.data) {
        this.migrateFromV2(parsed);
        this.saveStore();
        return;
      }
      if (parsed && parsed.version === 3 && parsed.data) {
        this.migrateFromV3(parsed);
        this.saveStore();
        return;
      }
      if (parsed && parsed.version === 4 && parsed.data) {
        this.migrateFromV4(parsed);
        this.saveStore();
        return;
      }
      if (parsed && parsed.version === 5 && parsed.data) {
        this.migrateFromV5(parsed);
        this.saveStore();
        return;
      }
      if (parsed && parsed.version === 6 && parsed.data) {
        this.migrateFromV6(parsed);
        this.saveStore();
        return;
      }
      if (parsed && parsed.version === 7 && parsed.data) {
        this.migrateFromV7(parsed);
        this.saveStore();
        return;
      }
      if (parsed && parsed.version === 8 && parsed.data) {
        this.migrateFromV8(parsed);
        this.saveStore();
        return;
      }
      if (parsed && parsed.version === 9 && parsed.data) {
        this.migrateFromV9(parsed);
        this.saveStore();
        return;
      }
      if (parsed && parsed.version === 10 && parsed.data) {
        this.migrateFromV10(parsed);
        this.saveStore();
        return;
      }
      if (parsed && parsed.version === 11 && parsed.data) {
        this.migrateFromV11(parsed);
        this.saveStore();
        return;
      }
      if (parsed && parsed.version === 12 && parsed.data) {
        this.migrateFromV12(parsed);
        this.saveStore();
        return;
      }
      if (parsed && parsed.version === 13 && parsed.data) {
        this.migrateFromV13(parsed);
        this.saveStore();
        return;
      }
      if (parsed && (parsed.version === 14 || parsed.version === 15) && parsed.data) {
        this.migrateFromV20(parsed);
        this.saveStore();
        return;
      }
      if (parsed && parsed.version === 16 && parsed.data) {
        this.migrateFromV20(parsed);
        this.saveStore();
        return;
      }
      if (parsed && parsed.version === 17 && parsed.data) {
        this.migrateFromV20(parsed);
        this.saveStore();
        return;
      }
      if (parsed && parsed.version === 18 && parsed.data) {
        this.migrateFromV20(parsed);
        this.saveStore();
        return;
      }
      if (parsed && parsed.version === 19 && parsed.data) {
        this.migrateFromV20(parsed);
        this.saveStore();
        return;
      }
      if (parsed && parsed.version === 20 && parsed.data) {
        this.migrateFromV20(parsed);
        this.saveStore();
        return;
      }
      if (!parsed || parsed.version !== STORE_VERSION || !parsed.data) {
        this.seedDefaults();
        this.saveStore();
        return;
      }
      DOMAIN_KEYS.forEach(key => {
        if (parsed.data[key] !== undefined) this[key] = parsed.data[key];
      });
      this.ensureOrderSchedules();
      this.ensureMaterialOpeningBalances();
      this.rebuildAllMaterialCosts();
      this.ensureAttendanceRecaps();
      this.ensurePurchasePaymentData();
      this.ensureToolOverheadAccount();
      this.ensureSalesReturnData();
      this.savedAt = parsed.savedAt || null;
      const session = parsed.session || {};
      if (session.userId) {
        const user = this.users.find(u => u.id === session.userId);
        if (user) {
          this.currentUserId = user.id;
          this.role = (user.roles || [])[0] || session.role || 'Sales';
        }
      }
      if (parsed.ui) {
        this.collapsed = !!parsed.ui.collapsed;
        if (parsed.ui.page) this.sessionPage = parsed.ui.page;
        if (parsed.ui.selectedOrderId && this.orders.some(o => o.id === parsed.ui.selectedOrderId)) {
          this.selectedOrderId = parsed.ui.selectedOrderId;
        }
        if (parsed.ui.selectedDeliveryId && this.deliveries.some(d => d.id === parsed.ui.selectedDeliveryId)) {
          this.selectedDeliveryId = parsed.ui.selectedDeliveryId;
        }
        if (parsed.ui.selectedCollectionId && this.collections.some(c => c.id === parsed.ui.selectedCollectionId)) {
          this.selectedCollectionId = parsed.ui.selectedCollectionId;
        }
      }
    },
    migrateFromV16(parsed) {
      this.migrateFromV14(parsed);
    },
    migrateFromV20(parsed) {
      this.migrateFromV19(parsed);
      const fresh = seedData();
      if (!Array.isArray(this.priceTypes) || !this.priceTypes.length) this.priceTypes = fresh.priceTypes.map(type => ({ ...type }));
      if (!this.priceTypes.some(type => type.isDefault)) this.priceTypes[0].isDefault = true;
      const defaultId = (this.priceTypes.find(type => type.isDefault) || this.priceTypes[0] || {}).id;
      (this.products || []).forEach(product => {
        const prices = product.prices && typeof product.prices === 'object' ? { ...product.prices } : {};
        if (!(Number(prices[defaultId]) > 0)) prices[defaultId] = Number(product.inSale) || 0;
        if (!(Number(prices.pt2) > 0)) prices.pt2 = Number(product.outSale) || Number(prices[defaultId]) || 0;
        this.priceTypes.forEach(type => {
          if (!(Number(prices[type.id]) > 0)) prices[type.id] = Number(product.outSale) || Number(prices[defaultId]) || 0;
        });
        product.prices = prices;
        product.inSale = Number(prices[defaultId]) || 0;
        product.outSale = Number(prices.pt2) || 0;
      });
      (this.customers || []).forEach(customer => {
        if (!customer.priceTypeId || !this.priceTypes.some(type => type.id === customer.priceTypeId)) {
          customer.priceTypeId = customer.priceType === 'out' ? 'pt2' : (defaultId || 'pt1');
        }
      });
      this.ensureOrderSchedules();
      this.ensureMaterialOpeningBalances();
      this.rebuildAllMaterialCosts();
      this.ensureAttendanceRecaps();
      this.ensurePurchasePaymentData();
    },
    migrateFromV19(parsed) {
      this.migrateFromV18(parsed);
      const removedTax = new Map();
      (this.orders || []).forEach(order => {
        const tax = Number(order.tax) || 0;
        if (tax > 0) {
          order.total = Math.max(0, (Number(order.total) || 0) - tax);
          removedTax.set(order.id, tax);
        }
        order.tax = 0;
      });
      (this.receivables || []).forEach(rec => {
        const tax = removedTax.get(rec.orderId) || 0;
        if (tax > 0) rec.total = Math.max(0, (Number(rec.total) || 0) - tax);
        let excess = (Number(rec.cash) || 0) + (Number(rec.transfer) || 0) - (Number(rec.total) || 0);
        if (excess > 0) {
          const cutTransfer = Math.min(Number(rec.transfer) || 0, excess);
          rec.transfer = Math.max(0, (Number(rec.transfer) || 0) - cutTransfer);
          excess -= cutTransfer;
          const cutCash = Math.min(Number(rec.cash) || 0, excess);
          rec.cash = Math.max(0, (Number(rec.cash) || 0) - cutCash);
        }
        rec.unpaid = Math.max(0, (Number(rec.total) || 0) - (Number(rec.cash) || 0) - (Number(rec.transfer) || 0));
      });
      (this.orders || []).forEach(order => {
        if (!removedTax.has(order.id)) return;
        const rec = (this.receivables || []).find(item => item.orderId === order.id);
        if (!rec) return;
        const target = (Number(rec.cash) || 0) + (Number(rec.transfer) || 0);
        const payments = (this.payments || []).filter(p => p.orderId === order.id)
          .sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.id).localeCompare(String(a.id)));
        let excess = payments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0) - target;
        payments.forEach(p => {
          if (excess <= 0) return;
          const amount = Number(p.amount) || 0;
          const cut = Math.min(amount, excess);
          let cash = Number(p.cash) || 0;
          let transfer = Number(p.transfer) || 0;
          const cutCash = Math.min(cash, cut);
          cash -= cutCash;
          const cutTransfer = Math.min(transfer, cut - cutCash);
          transfer -= cutTransfer;
          p.cash = cash;
          p.transfer = transfer;
          p.amount = Math.max(0, amount - cut);
          excess -= cut;
        });
      });
      (this.deliveries || []).forEach(del => {
        del.total = (del.orderIds || []).reduce((sum, id) => {
          const order = (this.orders || []).find(item => item.id === id);
          return sum + (Number(order && order.total) || 0);
        }, 0);
      });
      (this.collections || []).forEach(col => {
        const rows = (col.itemIds || []).map(id => (this.receivables || []).find(rec => rec.id === id)).filter(Boolean);
        col.total = rows.reduce((sum, rec) => sum + (Number(rec.total) || 0), 0);
        col.paid = rows.reduce((sum, rec) => sum + (Number(rec.cash) || 0) + (Number(rec.transfer) || 0), 0);
        col.unpaid = rows.reduce((sum, rec) => sum + (Number(rec.unpaid) || 0), 0);
      });
      const ppnAccount = (this.accounts || []).find(account => account.code === '2-1200');
      if (ppnAccount) {
        (this.journals || []).forEach(journal => {
          if (!(journal.lines || []).some(line => line.accountId === ppnAccount.id)) return;
          if (journal.source !== 'order') return;
          const tax = removedTax.get(journal.sourceId) || (journal.lines || []).filter(line => line.accountId === ppnAccount.id).reduce((sum, line) => sum + (Number(line.credit) || 0), 0);
          journal.lines = journal.lines.filter(line => line.accountId !== ppnAccount.id);
          const debitLine = journal.lines.find(line => (Number(line.debit) || 0) > 0);
          if (debitLine) debitLine.debit = Math.max(0, (Number(debitLine.debit) || 0) - tax);
        });
        const stillUsed = (this.journals || []).some(journal => (journal.lines || []).some(line => line.accountId === ppnAccount.id));
        if (stillUsed) {
          ppnAccount.status = false;
        } else {
          this.accounts = this.accounts.filter(account => account.id !== ppnAccount.id);
        }
      }
    },
    migrateFromV18(parsed) {
      this.migrateFromV17(parsed);
      const fresh = seedData();
      // Ensure the two electricity accounts exist.
      const requiredAccounts = fresh.accounts.filter(account => ['5-1600','5-1610'].includes(account.code));
      requiredAccounts.forEach(account => {
        if (!(this.accounts || []).some(item => item.code === account.code || item.name === account.name)) {
          this.accounts.push({ ...account });
        }
      });
      // Payroll lifecycle: final -> posted, with approval metadata.
      (this.payrolls || []).forEach(doc => {
        if (doc.status === 'final') {
          doc.status = 'posted';
          doc.approvedBy = doc.approvedBy || doc.finalizedBy || doc.createdBy || '';
          doc.approvedAt = doc.approvedAt || doc.finalizedAt || doc.postedAt || doc.createdAt || todayISO();
          doc.postedBy = doc.postedBy || doc.finalizedBy || doc.createdBy || '';
          doc.postedAt = doc.postedAt || doc.finalizedAt || doc.approvedAt;
        }
        doc.submittedBy = doc.submittedBy || '';
        doc.submittedAt = doc.submittedAt || '';
        doc.rejectedBy = doc.rejectedBy || '';
        doc.rejectedAt = doc.rejectedAt || '';
        doc.rejectReason = doc.rejectReason || '';
        const creator = (this.users || []).find(user => user.name === doc.createdBy || user.id === doc.createdBy);
        if (doc.status === 'submitted' && creator && (creator.roles || []).includes('Manager')) {
          doc.status = 'posted';
          doc.approvedBy = creator.name;
          doc.approvedAt = todayISO();
          doc.postedBy = creator.name;
          doc.postedAt = todayISO();
          doc.history = doc.history || [];
          doc.history.unshift({ action:'approved', by:creator.name, byRole:'Manager', at:todayISO(), note:'Auto approve Manager' });
        }
        delete doc.finalizedBy;
        delete doc.finalizedAt;
        delete doc.hppSentAt;
      });
      // Link legacy payroll-sourced monthly costs when possible.
      (this.biayaProduksiBulanan || []).forEach(row => {
        row.sourcePayrollId = row.sourcePayrollId || '';
        row.sourcePayrollPeriod = row.sourcePayrollPeriod || '';
        row.sourceJournalId = row.sourceJournalId || '';
        if (row.sourceType === 'payroll' && !row.sourcePayrollPeriod) {
          const doc = (this.payrolls || [])
            .filter(item => item.period === row.period && item.status === 'posted')
            .sort((a, b) => (Number(b.version) || 0) - (Number(a.version) || 0))[0];
          if (doc) {
            row.sourcePayrollId = doc.id;
            row.sourcePayrollPeriod = doc.period;
          } else {
            row.sourceType = 'manual';
          }
        }
      });
      // Manager-created PR/PO no longer wait for another Manager.
      const managerRecord = user => (this.users || []).find(item => item.name === user || item.id === user) || null;
      const isManager = user => {
        const record = managerRecord(user);
        return !!(record && (record.roles || []).includes('Manager'));
      };
      (this.purchaseRequests || []).forEach(pr => {
        if (pr.status === 'submitted' && isManager(pr.requesterId || pr.createdBy)) {
          const record = managerRecord(pr.requesterId || pr.createdBy);
          pr.status = 'approved';
          pr.approvedBy = (record && record.name) || pr.requesterId || '';
          pr.approvedAt = todayISO();
          pr.history = pr.history || [];
          pr.history.push({ action:'approved', by:pr.approvedBy, byRole:'Manager', at:todayISO(), note:'Auto approve Manager' });
        }
      });
      (this.purchaseOrders || []).forEach(po => {
        if (po.status === 'pending_approval' && isManager(po.createdById || po.createdBy)) {
          const record = managerRecord(po.createdById || po.createdBy);
          po.status = 'approved';
          po.approvedBy = (record && record.name) || po.createdById || '';
          po.approvedAt = todayISO();
          po.history = po.history || [];
          po.history.push({ action:'approved', by:po.approvedBy, byRole:'Manager', at:todayISO(), note:'Auto approve Manager' });
          this.reservePRQuantities(po);
        }
      });
    },
    migrateFromV17(parsed) {
      this.migrateFromV16(parsed);
      const fresh = seedData();
      this.employees = Array.isArray(this.employees) && this.employees.length ? this.employees : fresh.employees;
      this.attendanceScans = Array.isArray(this.attendanceScans) ? this.attendanceScans : fresh.attendanceScans;
      this.attendanceNotes = Array.isArray(this.attendanceNotes) ? this.attendanceNotes : fresh.attendanceNotes;
      this.attendanceBatches = Array.isArray(this.attendanceBatches) ? this.attendanceBatches : [];
      this.payrolls = Array.isArray(this.payrolls) ? this.payrolls : [];
      this.hrSettings = Object.assign({}, fresh.hrSettings, this.hrSettings || {});
      this.permissions = fresh.permissions;
      this.roles = (this.roles || fresh.roles).map(role => {
        if (['Admin','Manager','Developer'].includes(role.name)) {
          return { ...role, permissions:[...new Set([...(role.permissions || []), 'Data Pegawai','Rekap Absensi','Payroll'])] };
        }
        return role;
      });
    },
    applyLogisticRoleMigration() {
      const fresh = seedData();
      this.permissions = fresh.permissions;
      this.roles = (this.roles || fresh.roles).map(role => {
        if (role.name === 'Admin' || role.name === 'Developer') {
          return { ...role, permissions: [...fresh.permissions] };
        }
        const permissions = (role.permissions || []).filter(permission => permission !== 'Master Keuangan');
        if (['Manager','Supervisor'].includes(role.name)) {
          if (!permissions.includes('Return Pembelian')) permissions.push('Return Pembelian');
          if (!permissions.includes('Utang')) permissions.push('Utang');
        }
        return { ...role, permissions };
      });
      if (!this.roles.some(role => role.name === 'Logistik')) {
        const logistic = fresh.roles.find(role => role.name === 'Logistik');
        if (logistic) this.roles.push({ ...logistic, permissions: [...logistic.permissions] });
      }
    },
    migrateFromV2(parsed) {
      const fresh = seedData();
      ['customers', 'warehouses', 'users', 'roles', 'incomes'].forEach(key => {
        if (parsed.data[key] !== undefined) this[key] = parsed.data[key];
      });
      this.products = fresh.products;
      this.promos = fresh.promos;
      this.categories = fresh.categories;
      this.materials = fresh.materials;
      this.suppliers = fresh.suppliers;
      this.purchaseRequests = [];
      this.purchaseOrders = [];
      this.accounts = fresh.accounts;
      this.journals = [];
      this.units = fresh.units;
      this.permissions = fresh.permissions;
      this.roles = (this.roles || fresh.roles).map(role => {
        if (role.name === 'Admin' || role.name === 'Developer') {
          return { ...role, permissions: [...fresh.permissions] };
        }
        const mapped = (role.permissions || []).map(permission => permission === 'Master Barang' ? 'Master Produk' : permission);
        const additions = ['Manager'].includes(role.name)
          ? ['Master Produk', 'Master Barang', 'Master Supplier', 'Purchase Request', 'Approval PR', 'Purchase Order', 'Approval PO', 'Chart of Accounts', 'Jurnal Umum', 'Laporan Keuangan']
          : role.name === 'Supervisor' ? ['Purchase Request', 'Purchase Order'] : [];
        return { ...role, permissions: [...new Set([...mapped, ...additions])] };
      });
      this.orders = [];
      this.deliveries = [];
      this.returns = [];
      this.returnShipments = [];
      this.receivables = [];
      this.collections = [];
      this.payments = [];
      this.stockHistory = [];
      this.opnames = [];
      this.incomes = [];
      this.expenses = [];
      this.monthlyHistory = [];
      this.customers = (this.customers || []).map(customer => ({
        ...customer,
        lastOrder: null,
        orderedToday: false
      }));
      this.selectedOrderId = null;
      this.selectedDeliveryId = null;
      this.selectedCollectionId = null;
      this.selectedOrderIds = [];
      this.collectionIds = [];
      const session = parsed.session || {};
      this.currentUserId = null;
      if (session.userId && (this.users || []).some(user => user.id === session.userId)) {
        const user = this.users.find(u => u.id === session.userId);
        this.currentUserId = user.id;
        this.role = (user.roles || [])[0] || session.role || 'Admin';
      }
      if (parsed.ui) {
        this.collapsed = !!parsed.ui.collapsed;
        this.sessionPage = parsed.ui.page || null;
      }
      const transactionPages = [
        'order-detail', 'order-create', 'order-success', 'invoice',
        'delivery-create', 'delivery-check', 'delivery-detail', 'delivery-invoice',
        'collection-create', 'collection-confirm'
      ];
      if (transactionPages.includes(this.sessionPage)) this.sessionPage = 'dashboard';
      this.savedAt = parsed.savedAt || null;
    },
    migrateFromV3(parsed) {
      const fresh = seedData();
      const preserved = [
        'customers', 'promos', 'orders', 'deliveries', 'returns', 'warehouses',
        'stockHistory', 'opnames', 'incomes', 'expenses',
        'receivables', 'collections', 'payments', 'users', 'roles', 'monthlyHistory'
      ];
      preserved.forEach(key => {
        if (parsed.data[key] !== undefined) this[key] = parsed.data[key];
      });
      this.products = (parsed.data.products || fresh.products).map(product => {
        let categoryId = product.categoryId || null;
        if (!categoryId) {
          if (product.id === 'p1' || product.code === 'ABI-0001') categoryId = 'cat1';
          else if (product.id === 'p2' || product.id === 'p3' || ['ABI-0002','ABI-0003'].includes(product.code)) categoryId = 'cat2';
        }
        return {
          ...product,
          categoryId,
          minStock: product.minStock !== undefined ? product.minStock : 20
        };
      });
      this.categories = fresh.categories;
      this.materials = fresh.materials;
      this.suppliers = fresh.suppliers;
      this.purchaseRequests = [];
      this.purchaseOrders = [];
      this.accounts = fresh.accounts;
      this.journals = [];
      this.units = fresh.units;
      this.permissions = fresh.permissions;
      const addByRole = {
        Admin: ['Master Produk', 'Master Barang', 'Master Supplier', 'Purchase Request', 'Approval PR', 'Purchase Order', 'Approval PO', 'Chart of Accounts', 'Jurnal Umum', 'Laporan Keuangan'],
        Manager: ['Master Produk', 'Master Barang', 'Master Supplier', 'Purchase Request', 'Approval PR', 'Purchase Order', 'Approval PO', 'Chart of Accounts', 'Jurnal Umum', 'Laporan Keuangan'],
        Developer: ['Master Produk', 'Master Barang', 'Master Supplier', 'Purchase Request', 'Approval PR', 'Purchase Order', 'Approval PO', 'Chart of Accounts', 'Jurnal Umum', 'Laporan Keuangan'],
        Supervisor: ['Purchase Request', 'Purchase Order'],
        Sales: []
      };
      this.roles = (this.roles && this.roles.length ? this.roles : fresh.roles).map(role => {
        if (role.name === 'Admin' || role.name === 'Developer') {
          return { ...role, permissions: [...fresh.permissions] };
        }
        const mapped = (role.permissions || []).map(permission => permission === 'Master Barang' ? 'Master Produk' : permission);
        return { ...role, permissions: [...new Set([...mapped, ...(addByRole[role.name] || [])])] };
      });
      this.selectedOrderId = null;
      this.selectedDeliveryId = null;
      this.selectedCollectionId = null;
      this.selectedOrderIds = [];
      this.collectionIds = [];
      const session = parsed.session || {};
      this.currentUserId = null;
      if (session.userId && (this.users || []).some(user => user.id === session.userId)) {
        const user = this.users.find(u => u.id === session.userId);
        this.currentUserId = user.id;
        this.role = (user.roles || [])[0] || session.role || 'Admin';
      }
      if (parsed.ui) {
        this.collapsed = !!parsed.ui.collapsed;
        this.sessionPage = parsed.ui.page || null;
        if (parsed.ui.selectedOrderId && (this.orders || []).some(order => order.id === parsed.ui.selectedOrderId)) {
          this.selectedOrderId = parsed.ui.selectedOrderId;
        }
        if (parsed.ui.selectedDeliveryId && (this.deliveries || []).some(delivery => delivery.id === parsed.ui.selectedDeliveryId)) {
          this.selectedDeliveryId = parsed.ui.selectedDeliveryId;
        }
        if (parsed.ui.selectedCollectionId && (this.collections || []).some(collection => collection.id === parsed.ui.selectedCollectionId)) {
          this.selectedCollectionId = parsed.ui.selectedCollectionId;
        }
      }
      this.savedAt = parsed.savedAt || null;
    },
    migrateFromV4(parsed) {
      const fresh = seedData();
      DOMAIN_KEYS.forEach(key => {
        if (parsed.data[key] !== undefined) this[key] = parsed.data[key];
      });
      this.purchaseOrders = [];
      this.accounts = fresh.accounts;
      this.journals = [];
      this.units = parsed.data.units || fresh.units;
      this.permissions = fresh.permissions;
      this.roles = (this.roles || fresh.roles).map(role => {
        if (role.name === 'Admin' || role.name === 'Developer') {
          return { ...role, permissions: [...fresh.permissions] };
        }
        const additions = role.name === 'Manager'
          ? ['Purchase Order', 'Approval PO', 'Chart of Accounts', 'Jurnal Umum', 'Laporan Keuangan']
          : role.name === 'Supervisor' ? ['Purchase Order'] : [];
        return { ...role, permissions: [...new Set([...(role.permissions || []), ...additions])] };
      });
      this.savedAt = parsed.savedAt || null;
      const session = parsed.session || {};
      this.currentUserId = null;
      if (session.userId && (this.users || []).some(user => user.id === session.userId)) {
        const user = this.users.find(u => u.id === session.userId);
        this.currentUserId = user.id;
        this.role = (user.roles || [])[0] || session.role || 'Admin';
      }
      if (parsed.ui) {
        this.collapsed = !!parsed.ui.collapsed;
        this.sessionPage = parsed.ui.page || null;
        if (parsed.ui.selectedOrderId && (this.orders || []).some(order => order.id === parsed.ui.selectedOrderId)) {
          this.selectedOrderId = parsed.ui.selectedOrderId;
        }
        if (parsed.ui.selectedDeliveryId && (this.deliveries || []).some(delivery => delivery.id === parsed.ui.selectedDeliveryId)) {
          this.selectedDeliveryId = parsed.ui.selectedDeliveryId;
        }
        if (parsed.ui.selectedCollectionId && (this.collections || []).some(collection => collection.id === parsed.ui.selectedCollectionId)) {
          this.selectedCollectionId = parsed.ui.selectedCollectionId;
        }
      }
    },
    migrateFromV5(parsed) {
      const fresh = seedData();
      DOMAIN_KEYS.forEach(key => {
        if (parsed.data[key] !== undefined) this[key] = parsed.data[key];
      });
      this.purchaseOrders = [];
      this.accounts = fresh.accounts;
      this.journals = [];
      this.permissions = fresh.permissions;
      this.roles = (this.roles || fresh.roles).map(role => {
        if (role.name === 'Admin' || role.name === 'Developer') {
          return { ...role, permissions: [...fresh.permissions] };
        }
        const additions = role.name === 'Manager'
          ? ['Purchase Order', 'Approval PO', 'Chart of Accounts', 'Jurnal Umum', 'Laporan Keuangan']
          : role.name === 'Supervisor' ? ['Purchase Order'] : [];
        return { ...role, permissions: [...new Set([...(role.permissions || []), ...additions])] };
      });
      this.savedAt = parsed.savedAt || null;
      const session = parsed.session || {};
      this.currentUserId = null;
      if (session.userId && (this.users || []).some(user => user.id === session.userId)) {
        const user = this.users.find(u => u.id === session.userId);
        this.currentUserId = user.id;
        this.role = (user.roles || [])[0] || session.role || 'Admin';
      }
      if (parsed.ui) {
        this.collapsed = !!parsed.ui.collapsed;
        this.sessionPage = parsed.ui.page || null;
        if (parsed.ui.selectedOrderId && (this.orders || []).some(order => order.id === parsed.ui.selectedOrderId)) {
          this.selectedOrderId = parsed.ui.selectedOrderId;
        }
        if (parsed.ui.selectedDeliveryId && (this.deliveries || []).some(delivery => delivery.id === parsed.ui.selectedDeliveryId)) {
          this.selectedDeliveryId = parsed.ui.selectedDeliveryId;
        }
        if (parsed.ui.selectedCollectionId && (this.collections || []).some(collection => collection.id === parsed.ui.selectedCollectionId)) {
          this.selectedCollectionId = parsed.ui.selectedCollectionId;
        }
      }
    },
    migrateFromV6(parsed) {
      const fresh = seedData();
      DOMAIN_KEYS.forEach(key => {
        if (parsed.data[key] !== undefined) this[key] = parsed.data[key];
      });
      this.accounts = parsed.data.accounts || fresh.accounts;
      this.journals = parsed.data.journals || [];
      this.permissions = fresh.permissions;
      this.roles = (this.roles || fresh.roles).map(role => {
        if (role.name === 'Admin' || role.name === 'Developer') {
          return { ...role, permissions: [...fresh.permissions] };
        }
        const additions = role.name === 'Manager' ? ['Chart of Accounts', 'Jurnal Umum', 'Laporan Keuangan'] : [];
        return { ...role, permissions: [...new Set([...(role.permissions || []), ...additions])] };
      });
      this.savedAt = parsed.savedAt || null;
      const session = parsed.session || {};
      this.currentUserId = null;
      if (session.userId && (this.users || []).some(user => user.id === session.userId)) {
        const user = this.users.find(u => u.id === session.userId);
        this.currentUserId = user.id;
        this.role = (user.roles || [])[0] || session.role || 'Admin';
      }
      if (parsed.ui) {
        this.collapsed = !!parsed.ui.collapsed;
        this.sessionPage = parsed.ui.page || null;
        if (parsed.ui.selectedOrderId && (this.orders || []).some(order => order.id === parsed.ui.selectedOrderId)) {
          this.selectedOrderId = parsed.ui.selectedOrderId;
        }
        if (parsed.ui.selectedDeliveryId && (this.deliveries || []).some(delivery => delivery.id === parsed.ui.selectedDeliveryId)) {
          this.selectedDeliveryId = parsed.ui.selectedDeliveryId;
        }
        if (parsed.ui.selectedCollectionId && (this.collections || []).some(collection => collection.id === parsed.ui.selectedCollectionId)) {
          this.selectedCollectionId = parsed.ui.selectedCollectionId;
        }
      }
    },
    migrateFromV7(parsed) {
      const fresh = seedData();
      DOMAIN_KEYS.forEach(key => {
        if (parsed.data[key] !== undefined) this[key] = parsed.data[key];
      });
      this.permissions = fresh.permissions;
      this.roles = (this.roles || fresh.roles).map(role => {
        if (role.name === 'Admin' || role.name === 'Developer') {
          return { ...role, permissions: [...fresh.permissions] };
        }
        const additions = role.name === 'Manager' ? ['Laporan Keuangan'] : [];
        return { ...role, permissions: [...new Set([...(role.permissions || []), ...additions])] };
      });
      this.savedAt = parsed.savedAt || null;
      const session = parsed.session || {};
      this.currentUserId = null;
      if (session.userId && (this.users || []).some(user => user.id === session.userId)) {
        const user = this.users.find(u => u.id === session.userId);
        this.currentUserId = user.id;
        this.role = (user.roles || [])[0] || session.role || 'Admin';
      }
      if (parsed.ui) {
        this.collapsed = !!parsed.ui.collapsed;
        this.sessionPage = parsed.ui.page || null;
        if (parsed.ui.selectedOrderId && (this.orders || []).some(order => order.id === parsed.ui.selectedOrderId)) {
          this.selectedOrderId = parsed.ui.selectedOrderId;
        }
        if (parsed.ui.selectedDeliveryId && (this.deliveries || []).some(delivery => delivery.id === parsed.ui.selectedDeliveryId)) {
          this.selectedDeliveryId = parsed.ui.selectedDeliveryId;
        }
        if (parsed.ui.selectedCollectionId && (this.collections || []).some(collection => collection.id === parsed.ui.selectedCollectionId)) {
          this.selectedCollectionId = parsed.ui.selectedCollectionId;
        }
      }
    },
    migrateFromV8(parsed) {
      const fresh = seedData();
      DOMAIN_KEYS.forEach(key => {
        if (parsed.data[key] !== undefined) this[key] = parsed.data[key];
      });
      this.receipts = parsed.data.receipts || [];
      this.purchaseReturns = parsed.data.purchaseReturns || [];
      this.stockMovements = parsed.data.stockMovements || [];
      this.payables = parsed.data.payables || [];
      this.materials = (this.materials || fresh.materials).map(material => ({
        ...material,
        stockValue: material.stockValue !== undefined ? material.stockValue : Number(material.stock || 0) * Number(material.purchasePrice || 0),
        avgCost: material.avgCost !== undefined ? material.avgCost : Number(material.purchasePrice || 0)
      }));
      this.permissions = fresh.permissions;
      this.roles = (this.roles || fresh.roles).map(role => {
        if (role.name === 'Admin' || role.name === 'Developer') {
          return { ...role, permissions: [...fresh.permissions] };
        }
        const additions = ['Manager','Supervisor'].includes(role.name) ? ['Penerimaan Barang'] : [];
        return { ...role, permissions: [...new Set([...(role.permissions || []).filter(permission => permission !== 'Master Keuangan'), ...additions])] };
      });
      this.applyLogisticRoleMigration();
      this.applyFinanceAccountMigration(parsed);
      this.savedAt = parsed.savedAt || null;
      const session = parsed.session || {};
      this.currentUserId = null;
      if (session.userId && (this.users || []).some(user => user.id === session.userId)) {
        const user = this.users.find(u => u.id === session.userId);
        this.currentUserId = user.id;
        this.role = (user.roles || [])[0] || session.role || 'Admin';
      }
      if (parsed.ui) {
        this.collapsed = !!parsed.ui.collapsed;
        this.sessionPage = parsed.ui.page || null;
        if (parsed.ui.selectedOrderId && (this.orders || []).some(order => order.id === parsed.ui.selectedOrderId)) {
          this.selectedOrderId = parsed.ui.selectedOrderId;
        }
        if (parsed.ui.selectedDeliveryId && (this.deliveries || []).some(delivery => delivery.id === parsed.ui.selectedDeliveryId)) {
          this.selectedDeliveryId = parsed.ui.selectedDeliveryId;
        }
        if (parsed.ui.selectedCollectionId && (this.collections || []).some(collection => collection.id === parsed.ui.selectedCollectionId)) {
          this.selectedCollectionId = parsed.ui.selectedCollectionId;
        }
      }
    },
    migrateFromV9(parsed) {
      const fresh = seedData();
      DOMAIN_KEYS.forEach(key => {
        if (parsed.data[key] !== undefined) this[key] = parsed.data[key];
      });
      this.permissions = fresh.permissions;
      this.roles = (this.roles || fresh.roles).map(role => {
        if (role.name === 'Admin' || role.name === 'Developer') {
          return { ...role, permissions: [...fresh.permissions] };
        }
        return { ...role, permissions: (role.permissions || []).filter(permission => permission !== 'Master Keuangan') };
      });
      this.applyLogisticRoleMigration();
      this.applyFinanceAccountMigration(parsed);
      this.savedAt = parsed.savedAt || null;
      const session = parsed.session || {};
      this.currentUserId = null;
      if (session.userId && (this.users || []).some(user => user.id === session.userId)) {
        const user = this.users.find(u => u.id === session.userId);
        this.currentUserId = user.id;
        this.role = (user.roles || [])[0] || session.role || 'Admin';
      }
      if (parsed.ui) {
        this.collapsed = !!parsed.ui.collapsed;
        this.sessionPage = parsed.ui.page || null;
        if (parsed.ui.selectedOrderId && (this.orders || []).some(order => order.id === parsed.ui.selectedOrderId)) {
          this.selectedOrderId = parsed.ui.selectedOrderId;
        }
        if (parsed.ui.selectedDeliveryId && (this.deliveries || []).some(delivery => delivery.id === parsed.ui.selectedDeliveryId)) {
          this.selectedDeliveryId = parsed.ui.selectedDeliveryId;
        }
        if (parsed.ui.selectedCollectionId && (this.collections || []).some(collection => collection.id === parsed.ui.selectedCollectionId)) {
          this.selectedCollectionId = parsed.ui.selectedCollectionId;
        }
      }
    },
    migrateFromV10(parsed) {
      const fresh = seedData();
      DOMAIN_KEYS.forEach(key => {
        if (parsed.data[key] !== undefined) this[key] = parsed.data[key];
      });
      const prive = (this.accounts || []).find(account => account.code === '3-2000');
      const priveUsed = prive && (this.journals || []).some(journal => (journal.lines || []).some(line => line.accountId === prive.id));
      if (prive && !priveUsed) this.accounts = this.accounts.filter(account => account.id !== prive.id);
      this.permissions = fresh.permissions;
      this.roles = (this.roles || fresh.roles).map(role => {
        if (role.name === 'Admin' || role.name === 'Developer') {
          return { ...role, permissions: [...fresh.permissions] };
        }
        return { ...role, permissions: (role.permissions || []).filter(permission => permission !== 'Master Keuangan') };
      });
      this.applyLogisticRoleMigration();
      this.savedAt = parsed.savedAt || null;
      const session = parsed.session || {};
      this.currentUserId = null;
      if (session.userId && (this.users || []).some(user => user.id === session.userId)) {
        const user = this.users.find(u => u.id === session.userId);
        this.currentUserId = user.id;
        this.role = (user.roles || [])[0] || session.role || 'Admin';
      }
      if (parsed.ui) {
        this.collapsed = !!parsed.ui.collapsed;
        this.sessionPage = parsed.ui.page || null;
        if (parsed.ui.selectedOrderId && (this.orders || []).some(order => order.id === parsed.ui.selectedOrderId)) {
          this.selectedOrderId = parsed.ui.selectedOrderId;
        }
        if (parsed.ui.selectedDeliveryId && (this.deliveries || []).some(delivery => delivery.id === parsed.ui.selectedDeliveryId)) {
          this.selectedDeliveryId = parsed.ui.selectedDeliveryId;
        }
        if (parsed.ui.selectedCollectionId && (this.collections || []).some(collection => collection.id === parsed.ui.selectedCollectionId)) {
          this.selectedCollectionId = parsed.ui.selectedCollectionId;
        }
      }
    },
    migrateFromV11(parsed) {
      DOMAIN_KEYS.forEach(key => {
        if (parsed.data[key] !== undefined) this[key] = parsed.data[key];
      });
      this.purchaseReturns = parsed.data.purchaseReturns || [];
      this.applyLogisticRoleMigration();
      this.savedAt = parsed.savedAt || null;
      const session = parsed.session || {};
      this.currentUserId = null;
      if (session.userId && (this.users || []).some(user => user.id === session.userId)) {
        const user = this.users.find(u => u.id === session.userId);
        this.currentUserId = user.id;
        this.role = (user.roles || [])[0] || session.role || 'Admin';
      }
      if (parsed.ui) {
        this.collapsed = !!parsed.ui.collapsed;
        this.sessionPage = parsed.ui.page || null;
        if (parsed.ui.selectedOrderId && (this.orders || []).some(order => order.id === parsed.ui.selectedOrderId)) {
          this.selectedOrderId = parsed.ui.selectedOrderId;
        }
        if (parsed.ui.selectedDeliveryId && (this.deliveries || []).some(delivery => delivery.id === parsed.ui.selectedDeliveryId)) {
          this.selectedDeliveryId = parsed.ui.selectedDeliveryId;
        }
        if (parsed.ui.selectedCollectionId && (this.collections || []).some(collection => collection.id === parsed.ui.selectedCollectionId)) {
          this.selectedCollectionId = parsed.ui.selectedCollectionId;
        }
      }
    },
    migrateFromV12(parsed) {
      DOMAIN_KEYS.forEach(key => {
        if (parsed.data[key] !== undefined) this[key] = parsed.data[key];
      });
      this.payables = (this.payables || []).map(payable => ({ ...payable, payments: payable.payments || [] }));
      this.applyLogisticRoleMigration();
      this.savedAt = parsed.savedAt || null;
      const session = parsed.session || {};
      this.currentUserId = null;
      if (session.userId && (this.users || []).some(user => user.id === session.userId)) {
        const user = this.users.find(u => u.id === session.userId);
        this.currentUserId = user.id;
        this.role = (user.roles || [])[0] || session.role || 'Admin';
      }
      if (parsed.ui) {
        this.collapsed = !!parsed.ui.collapsed;
        this.sessionPage = parsed.ui.page || null;
        if (parsed.ui.selectedOrderId && (this.orders || []).some(order => order.id === parsed.ui.selectedOrderId)) {
          this.selectedOrderId = parsed.ui.selectedOrderId;
        }
        if (parsed.ui.selectedDeliveryId && (this.deliveries || []).some(delivery => delivery.id === parsed.ui.selectedDeliveryId)) {
          this.selectedDeliveryId = parsed.ui.selectedDeliveryId;
        }
        if (parsed.ui.selectedCollectionId && (this.collections || []).some(collection => collection.id === parsed.ui.selectedCollectionId)) {
          this.selectedCollectionId = parsed.ui.selectedCollectionId;
        }
      }
    },
    migrateFromV14(parsed) {
      DOMAIN_KEYS.forEach(key => {
        if (parsed.data[key] !== undefined) this[key] = parsed.data[key];
      });
      const fresh = seedData();
      this.hppSettings = Object.assign({}, fresh.hppSettings, this.hppSettings || {});
      this.hppSettings.history = Array.isArray(this.hppSettings.history) ? this.hppSettings.history : [];
      this.biayaProduksiBulanan = Array.isArray(this.biayaProduksiBulanan) ? this.biayaProduksiBulanan : [];
      this.hppHarian = Array.isArray(this.hppHarian) ? this.hppHarian : [];
      this.hppLog = Array.isArray(this.hppLog) ? this.hppLog : [];
      this.hppBulanan = Array.isArray(this.hppBulanan) ? this.hppBulanan : [];
      this.hppSettings.electricityFormula = 'allocation';
      this.employees = Array.isArray(this.employees) && this.employees.length ? this.employees : fresh.employees;
      this.attendanceScans = Array.isArray(this.attendanceScans) ? this.attendanceScans : fresh.attendanceScans;
      this.attendanceNotes = Array.isArray(this.attendanceNotes) ? this.attendanceNotes : fresh.attendanceNotes;
      this.attendanceBatches = Array.isArray(this.attendanceBatches) ? this.attendanceBatches : [];
      this.payrolls = Array.isArray(this.payrolls) ? this.payrolls : [];
      this.hrSettings = Object.assign({}, fresh.hrSettings, this.hrSettings || {});
      this.permissions = fresh.permissions;
      this.roles = (this.roles || fresh.roles).map(role => {
        if (['Admin','Manager','Developer'].includes(role.name)) {
          return { ...role, permissions:[...new Set([...(role.permissions || []), 'Data Pegawai','Rekap Absensi','Payroll'])] };
        }
        return role;
      });
      this.ensureOpeningBalanceAccount();
      (this.orders || []).forEach(order => {
        if (order.costAtOrder !== undefined) return;
        order.costAtOrder = (order.items || []).reduce((sum, item) => {
          const product = (this.products || []).find(row => row.id === item.productId) || {};
          return sum + (Number(product.cost) || 0) * (Number(item.qty) || 0);
        }, 0);
      });
      this.savedAt = parsed.savedAt || null;
      const session = parsed.session || {};
      this.currentUserId = null;
      if (session.userId && (this.users || []).some(user => user.id === session.userId)) {
        const user = this.users.find(u => u.id === session.userId);
        this.currentUserId = user.id;
        this.role = (user.roles || [])[0] || session.role || 'Admin';
      }
      if (parsed.ui) {
        this.collapsed = !!parsed.ui.collapsed;
        this.sessionPage = parsed.ui.page || null;
        if (parsed.ui.selectedOrderId && (this.orders || []).some(order => order.id === parsed.ui.selectedOrderId)) this.selectedOrderId = parsed.ui.selectedOrderId;
        if (parsed.ui.selectedDeliveryId && (this.deliveries || []).some(delivery => delivery.id === parsed.ui.selectedDeliveryId)) this.selectedDeliveryId = parsed.ui.selectedDeliveryId;
        if (parsed.ui.selectedCollectionId && (this.collections || []).some(collection => collection.id === parsed.ui.selectedCollectionId)) this.selectedCollectionId = parsed.ui.selectedCollectionId;
      }
    },
    migrateFromV13(parsed) {
      const fresh = seedData();
      DOMAIN_KEYS.forEach(key => {
        if (parsed.data[key] !== undefined) this[key] = parsed.data[key];
      });
      fresh.categories.forEach(category => {
        if (!(this.categories || []).some(item => item.code === category.code)) this.categories.push(category);
      });
      fresh.materials.forEach(material => {
        if (!(this.materials || []).some(item => item.code === material.code)) this.materials.push(material);
      });
      if (!Array.isArray(this.recipes)) {
        this.recipes = fresh.recipes.filter(recipe =>
          (this.products || []).some(product => product.id === recipe.productId)
          && (this.materials || []).some(material => material.id === recipe.materialId)
        );
      }
      this.productions = Array.isArray(this.productions) ? this.productions : [];
      this.productionLogs = Array.isArray(this.productionLogs) ? this.productionLogs : [];
      this.savedAt = parsed.savedAt || null;
      const session = parsed.session || {};
      this.currentUserId = null;
      if (session.userId && (this.users || []).some(user => user.id === session.userId)) {
        const user = this.users.find(u => u.id === session.userId);
        this.currentUserId = user.id;
        this.role = (user.roles || [])[0] || session.role || 'Admin';
      }
      if (parsed.ui) {
        this.collapsed = !!parsed.ui.collapsed;
        this.sessionPage = parsed.ui.page || null;
        if (parsed.ui.selectedOrderId && (this.orders || []).some(order => order.id === parsed.ui.selectedOrderId)) {
          this.selectedOrderId = parsed.ui.selectedOrderId;
        }
        if (parsed.ui.selectedDeliveryId && (this.deliveries || []).some(delivery => delivery.id === parsed.ui.selectedDeliveryId)) {
          this.selectedDeliveryId = parsed.ui.selectedDeliveryId;
        }
        if (parsed.ui.selectedCollectionId && (this.collections || []).some(collection => collection.id === parsed.ui.selectedCollectionId)) {
          this.selectedCollectionId = parsed.ui.selectedCollectionId;
        }
      }
    },
    applyFinanceAccountMigration(parsed) {
      const fresh = seedData();
      fresh.accounts.forEach(account => {
        if (!(this.accounts || []).some(item => item.code === account.code)) this.accounts.push(account);
      });
      const typeToCode = {
        ti1:'4-9000', ti2:'4-9100', ti3:'4-9200',
        te1:'5-1100', te2:'5-1200', te3:'5-1300', te4:'5-1500'
      };
      const nameToCode = {
        'Penjualan Lain':'4-9000',
        'Jasa Pengiriman':'4-9100',
        'Komisi':'4-9200',
        'Operasional':'5-1100',
        'Gaji':'5-1200',
        'Transportasi':'5-1300',
        'Maintenance':'5-1500'
      };
      const oldTypes = parsed.data.financeTypes || {};
      [...(oldTypes.income || []), ...(oldTypes.expense || [])].forEach(type => {
        if (type && type.id && nameToCode[type.name]) typeToCode[type.id] = nameToCode[type.name];
      });
      const accountByCode = code => (this.accounts || []).find(account => account.code === code);
      ['4-1000','4-2000','5-1000'].forEach(code => {
        const account = accountByCode(code);
        if (account) {
          account.isSystem = true;
          account.isLocked = true;
        }
      });
      const cashAccount = accountByCode('1-1100') || this.accounts.find(account => account.isCashBank);
      const migrateItem = (item, kind) => {
        if (!item.accountId) {
          const code = typeToCode[item.typeId] || (kind === 'income' ? '4-9000' : '5-1100');
          const account = accountByCode(code) || accountByCode(kind === 'income' ? '4-9000' : '5-1100');
          item.accountId = account ? account.id : '';
        }
        item.cashAccountId = item.cashAccountId || (cashAccount ? cashAccount.id : '');
        delete item.typeId;
        if (!item.journalId && item.accountId && item.amount > 0) {
          item.journalId = this.createFinanceJournal(item, kind);
        }
      };
      this.incomes = (this.incomes || []).map(item => ({ ...item }));
      this.expenses = (this.expenses || []).map(item => ({ ...item }));
      this.incomes.forEach(item => migrateItem(item, 'income'));
      this.expenses.forEach(item => migrateItem(item, 'expense'));
      const prive = (this.accounts || []).find(account => account.code === '3-2000');
      const priveUsed = prive && (this.journals || []).some(journal => (journal.lines || []).some(line => line.accountId === prive.id));
      if (prive && !priveUsed) this.accounts = this.accounts.filter(account => account.id !== prive.id);
    },
    ensureToolOverheadAccount() {
      if (!Array.isArray(this.accounts)) this.accounts = [];
      if (this.accounts.some(account => account.code === '5-1800')) return;
      this.accounts.push({
        id:'acc30', code:'5-1800', name:'Beban Overhead Produksi', type:'expense',
        normalBalance:'debit', parentId:null, isCashBank:false, isSystem:false, isLocked:false,
        status:true, description:'Beban pemakaian alat dan overhead produksi'
      });
    },
    ensureCustomerCreditAccount() {
      if (!Array.isArray(this.accounts)) this.accounts = [];
      if (!this.accounts.some(account => account.code === '2-1300')) {
        this.accounts.push({
          id:'acc31', code:'2-1300', name:'Saldo Kredit Pelanggan', type:'liability',
          normalBalance:'credit', parentId:null, isCashBank:false, isSystem:true, isLocked:true,
          status:true, description:'Saldo kredit pelanggan dari retur penjualan'
        });
      }
      if (!this.accounts.some(account => account.code === '4-2100')) {
        this.accounts.push({
          id:'acc32', code:'4-2100', name:'Retur Penjualan', type:'revenue',
          normalBalance:'debit', parentId:null, isCashBank:false, isSystem:true, isLocked:true,
          status:true, description:'Kontra pendapatan retur penjualan'
        });
      }
    },
    ensureSalesReturnData() {
      if (!Array.isArray(this.customers)) this.customers = [];
      this.customers.forEach(customer => {
        customer.creditBalance = Number(customer.creditBalance) || 0;
      });
      if (!Array.isArray(this.products)) this.products = [];
      this.products.forEach(product => {
      });
      if (!Array.isArray(this.returns)) this.returns = [];
      this.returns.forEach(row => this.migrateSalesReturn(row));
      if (!Array.isArray(this.returnShipments)) this.returnShipments = [];
      this.ensureCustomerCreditAccount();
    },
    migrateSalesReturn(row) {
      if (!row || typeof row !== 'object') return;
      const order = this.order(row.orderId) || {};
      const orderItem = (order.items || []).find(item => item.productId === row.productId) || {};
      if (!Array.isArray(row.items) || !row.items.length) {
        const qty = Number(row.qty) || 0;
        const net = Number(row.netPrice) || Number(row.price) || 0;
        const tax = Number(row.taxAmount) || 0;
        const type = row.type === 'change' ? 'replace' : 'credit';
        row.resolution = row.resolution || type;
        row.reason = row.reason || 'other';
        row.reasonNote = row.reasonNote || row.description || '';
        row.taxable = row.taxable !== undefined ? !!row.taxable : Number(row.taxRate) > 0;
        row.taxRate = Number(row.taxRate) || 0;
        row.dppAmount = Number(row.dppAmount) || net;
        row.taxAmount = Number(row.taxAmount) || tax;
        row.subtotalAmount = Number(row.subtotalAmount) || row.dppAmount;
        row.totalAmount = Number(row.totalAmount) || Number(row.price) || (row.dppAmount + row.taxAmount);
        row.items = [{
          productId:row.productId,
          name:row.name || this.productName(row.productId),
          qty,
          deliveredQty:Number(orderItem.qty) || qty,
          alreadyReturned:0,
          price:Number(orderItem.price) || Number(row.price) || 0,
          discPercent:Number(orderItem.discPercent) || 0,
          netUnitPrice:qty > 0 ? net / qty : Number(row.price) || 0,
          invoiceUnitPrice:qty > 0 ? net / qty : Number(row.price) || 0,
          dppAmount:row.dppAmount,
          subtotalAmount:row.subtotalAmount,
          taxAmount:row.taxAmount,
          amount:row.totalAmount,
          qtySales:qty,
          qtyApproved:qty,
          qtyReceived:qty,
          photos:[],
          resolution:row.resolution,
          condition:row.condition || 'good',
          note:row.description || ''
        }];
      } else {
        const legacyAmount = !Number(row.subtotalAmount) && Number(row.dppAmount) > 0;
        row.taxable = row.taxable !== false;
        row.taxRate = Number(row.taxRate) || 0;
        row.dppAmount = Number(row.dppAmount) || 0;
        row.subtotalAmount = Number(row.subtotalAmount) || row.dppAmount;
        row.taxAmount = Number(row.taxAmount) || 0;
        row.totalAmount = Number(row.totalAmount) || 0;
        row.resolution = row.resolution || ((row.items || []).some(item => item.resolution === 'replace') ? 'replace' : 'credit');
        row.reason = row.reason || 'other';
        row.reasonNote = row.reasonNote || '';
        row.history = Array.isArray(row.history) ? row.history : [];
        row.items.forEach(item => {
          item.resolution = item.resolution || row.resolution;
          item.dppAmount = Number(item.dppAmount) || 0;
          item.subtotalAmount = Number(item.subtotalAmount) || item.dppAmount;
          item.invoiceUnitPrice = Number(item.invoiceUnitPrice) || Number(item.netUnitPrice) || Number(item.price) || 0;
          item.taxAmount = Number(item.taxAmount) || 0;
          item.qtySales = item.qtySales !== undefined ? (Number(item.qtySales) || 0) : (Number(item.qty) || 0);
          item.qtyApproved = item.qtyApproved !== undefined ? (Number(item.qtyApproved) || 0) : (Number(item.qty) || 0);
          item.qtyReceived = item.qtyReceived !== undefined ? (Number(item.qtyReceived) || 0) : 0;
          item.photos = Array.isArray(item.photos) ? item.photos : [];
          item.amount = Number(item.amount) || (legacyAmount ? item.subtotalAmount + item.taxAmount : Math.max(0, item.subtotalAmount - item.taxAmount));
        });
      }
      const itemRows = row.items || [];
      row.biayaAmount = Number(row.biayaAmount) || Number(row.potongTagihanAmount) || 0;
      row.creditAmount = Number(row.creditAmount) || itemRows.filter(item => (item.resolution || 'credit') === 'credit').reduce((sum, item) => sum + (Number(item.subtotalAmount) || 0), 0);
      row.replaceAmount = Number(row.replaceAmount) || itemRows.filter(item => item.resolution === 'replace').reduce((sum, item) => sum + (Number(item.subtotalAmount) || 0), 0);
      row.refundAmount = Number(row.refundAmount) || itemRows.filter(item => item.resolution === 'refund').reduce((sum, item) => sum + (Number(item.subtotalAmount) || 0), 0);
      row.potongTagihanAmount = Number(row.potongTagihanAmount) || Math.max(0, row.creditAmount - (Number(row.taxAmount) || 0));
      row.customerId = row.customerId || order.customerId || '';
      row.deliveryId = row.deliveryId || '';
      row.status = { pending_approval:'pending_approval', pending:'approved', return:'done', discard:'done', rejected:'rejected', cancelled:'cancelled' }[row.status] || row.status || 'pending_approval';
      row.history = Array.isArray(row.history) ? row.history : [];
    },
    applyExternalStore() {
      try {
        const parsed = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
        if (!parsed || parsed.version !== STORE_VERSION || !parsed.data) return;
        this.syncing = true;
        DOMAIN_KEYS.forEach(key => {
          if (parsed.data[key] !== undefined) this[key] = parsed.data[key];
        });
        this.ensureToolOverheadAccount();
        this.ensureSalesReturnData();
        this.savedAt = parsed.savedAt || this.savedAt;
        if (parsed.session) {
          this.currentUserId = parsed.session.userId || null;
          this.role = parsed.session.role || this.role;
        }
        if (!this.currentUserId && this.page !== 'login') {
          this.page = 'login';
          this.sessionPage = null;
          try { history.replaceState(null, '', '#login'); } catch (e) {}
        }
        this.syncRoleCounts();
        this.syncProfileForm();
        this.syncing = false;
        this.notify('Data demo diperbarui dari tab lain');
      } catch (e) {
        this.syncing = false;
      }
    },
    wirePersistence() {
      window.addEventListener('beforeunload', () => this.saveStore());
      window.addEventListener('pagehide', () => this.saveStore());
      window.addEventListener('unhandledrejection', (event) => {
        if (event.reason && event.reason.isFromCancelledTransition) event.preventDefault();
      });
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') this.saveStore();
      });
      window.addEventListener('storage', (event) => {
        if (event.key === STORE_KEY) this.applyExternalStore();
      });
      window.addEventListener('scroll', () => {
        if (this.formPicker.open) this.closeFormPicker();
        if (this.actionMenu.open) this.actionMenu.open = false;
      }, true);
      window.addEventListener('resize', () => {
        if (this.formPicker.open) this.closeFormPicker();
        if (this.actionMenu.open) this.actionMenu.open = false;
      });
    },
    get savedLabel() {
      if (this.storeError) return 'Penyimpanan tidak aktif';
      if (!this.savedAt) return 'Belum disimpan';
      const d = new Date(this.savedAt);
      return 'Tersimpan ' + d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    },

    /* ---------- NAVIGATION ---------- */
    get currentUserRecord() {
      return this.users.find(u => u.id === this.currentUserId) || null;
    },
    ensureUserSalesTypes() {
      (this.users || []).forEach(user => {
        const isSales = (user.roles || []).includes('Sales');
        if (isSales && !['kantor','lapangan'].includes(user.salesType)) user.salesType = 'lapangan';
        if (!isSales) user.salesType = '';
      });
    },
    ensurePayrollBpjsKes() {
      (this.payrolls || []).forEach(doc => {
        (doc.rows || []).forEach(row => {
          if (row.potBpjsKes === undefined || row.potBpjsKes === null) row.potBpjsKes = 0;
        });
      });
    },
    get currentUserSalesType() {
      return (this.currentUserRecord && this.currentUserRecord.salesType) || 'lapangan';
    },
    get canCreateSampleOrder() {
      return ['Admin','Manager','Supervisor'].includes(this.role)
        || (this.role === 'Sales' && this.currentUserSalesType === 'kantor');
    },
    get currentUser() {
      const user = this.currentUserRecord;
      if (user) return user.name;
      const fallback = { Admin:'Admin', Sales:'Fahri', Manager:'Yanto', Supervisor:'Sari', Developer:'Developer' };
      return fallback[this.role] || this.role;
    },
    get availableRoles() {
      const order = ['Admin', 'Manager', 'Sales', 'Supervisor', 'Developer'];
      const names = (this.roles || []).map(r => r.name);
      return order.filter(n => names.includes(n)).concat(names.filter(n => !order.includes(n)));
    },
    get bottomNavItems() {
      const home = { label:'Beranda', icon:'layout-dashboard', page:'dashboard', match:['dashboard'] };
      const orderBaseMatch = ['order-customer','order-create','order-success','orders','order-detail','invoice','bulk-invoice','deliveries','delivery-create','delivery-check','delivery-detail','delivery-invoice'];
      const order = {
        label:'Order', icon:'shopping-cart',
        page: this.role === 'Sales' ? 'order-customer' : 'orders',
        match:[...orderBaseMatch,'returns','sales-return-create','sales-return-detail','sales-return-review','return-shipment']
      };
      const salesOrder = { ...order, page:'order-customer', match:orderBaseMatch };
      const customers = { label:'Pelanggan', icon:'users', page:'customers', match:['customers'] };
      const returns = { label:'Return', icon:'rotate-ccw', page:'returns', match:['returns','sales-return-create','sales-return-detail','sales-return-review','return-shipment'] };
      const stock = { label:'Stock', icon:'boxes', page:'stock', match:['stock'] };
      const receivables = { label:'Piutang', icon:'wallet', page:'receivables', match:['receivables','collection-create','collection-confirm'] };
      const purchasing = {
        label:'Pembelian', icon:'clipboard', page:'purchase-requests',
        match:['purchase-requests','purchase-request-create','purchase-request-preview','purchase-orders','purchase-order-create','purchase-order-preview','receipts','receipt-create','receipt-preview','purchase-returns','purchase-return-create']
      };
      const pr = { label:'PR', icon:'clipboard', page:'purchase-requests', match:['purchase-requests','purchase-request-create','purchase-request-preview'] };
      const receipts = { label:'Penerimaan', icon:'truck', page:'receipts', match:['receipts','receipt-create','receipt-preview'] };
      const users = { label:'Pengguna', icon:'users', page:'users', match:['users','roles'] };
      const account = { label:'Akun', icon:'user', page:'settings', match:['settings'] };
      const layouts = {
        Sales: [home, salesOrder, customers, returns, account],
        Admin: [home, order, stock, receivables, account],
        Manager: [home, order, purchasing, stock, account],
        Supervisor: [home, order, stock, receivables, account],
        Logistik: [home, stock, pr, receipts, account],
        Developer: [home, order, stock, users, account]
      };
      return (layouts[this.role] || [home, order, customers, account])
        .filter(item => this.canAccessPage(item.page));
    },
    get navGroups() {      const groups = [
        { title: '', items: [
          { page: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', match: ['dashboard'] }
        ]},
        { title: 'Penjualan', items: [
          { page: 'customers', label: 'Master Pelanggan', icon: 'users', match: ['customers'] },
          { page: 'promos', label: 'Master Promo', icon: 'tag', match: ['promos'] },
          { page: this.role === 'Sales' ? 'order-customer' : 'orders', label: 'Order', icon: 'shopping-cart', match: ['order-customer','order-create','order-success','orders','order-detail','invoice','bulk-invoice','deliveries','delivery-create','delivery-check','delivery-detail','delivery-invoice','return-shipment'] },
          { page: 'returns', label: 'Return', icon: 'rotate-ccw', match: ['returns','sales-return-create','sales-return-detail','sales-return-review'] },
          { page: 'daily-report', label: 'Laporan Harian', icon: 'receipt', match: ['daily-report','daily-report-create','daily-report-detail'] }
        ]},
        { title: 'Logistik', items: [
          { page: 'warehouses', label: 'Master Gudang', icon: 'warehouse', match: ['warehouses'] },
          { page: 'products', label: 'Master Produk', icon: 'package', match: ['products','product-create'] },
          { page: 'materials', label: 'Master Barang', icon: 'box', match: ['materials'] },
          { page: 'stock-product', label: 'Stock Produk', icon: 'boxes', match: ['stock-product','production-create'] },
          { page: 'stock-material', label: 'Stock Barang', icon: 'box', match: ['stock-material'] }
        ]},
        { title: 'HR', items: [
          { page: 'employees', label: 'Data Pegawai', icon: 'users', match: ['employees'] },
          { page: 'attendance', label: 'Rekap Absensi', icon: 'calendar', match: ['attendance'] },
          { page: 'perizinan', label: 'Perizinan', icon: 'clipboard', match: ['perizinan'] },
          { page: 'lembur', label: 'Lembur', icon: 'clock', match: ['lembur'] },
          { page: 'payroll', label: 'Payroll', icon: 'banknote', match: ['payroll'] }
        ]},
        { title: 'Pembelian', items: [
          { page: 'suppliers', label: 'Supplier', icon: 'store', match: ['suppliers'] },
          { page: 'purchase-requests', label: 'Purchase Request', icon: 'clipboard', match: ['purchase-requests','purchase-request-create','purchase-request-preview'] },
          { page: 'purchase-orders', label: 'Purchase Order', icon: 'file', match: ['purchase-orders','purchase-order-create','purchase-order-preview'] },
          { page: 'receipts', label: 'Penerimaan Barang', icon: 'truck', match: ['receipts','receipt-create','receipt-preview'] },
          { page: 'purchase-returns', label: 'Return', icon: 'refresh-cw', match: ['purchase-returns','purchase-return-create'] }
        ]},
        { title: 'Keuangan', items: [
          { page: 'receivables', label: 'Piutang', icon: 'wallet', match: ['receivables','collection-create','collection-confirm'] },
          { page: 'payables', label: 'Utang', icon: 'coins', match: ['payables'] },
          { page: 'finance-accounts', label: 'Daftar Rekening', icon: 'banknote', match: ['finance-accounts'] },
          { page: 'finance-income', label: 'Pendapatan Lainnya', icon: 'banknote', match: ['finance-income'] },
          { page: 'finance-expense', label: 'Pengeluaran Lainnya', icon: 'banknote', match: ['finance-expense'] },
          { page: 'coa', label: 'Chart of Accounts', icon: 'clipboard', match: ['coa'] },
          { page: 'opening-balance', label: 'Saldo Awal', icon: 'coins', match: ['opening-balance'] },
          { page: 'hpp', label: 'HPP', icon: 'calculator', match: ['hpp','hpp-create','hpp-detail','hpp-bulanan-create','hpp-bulanan-detail','hpp-print'] },
          { page: 'journals', label: 'Jurnal Umum', icon: 'file', match: ['journals','journal-create'] },
          { page: 'ledger', label: 'Buku Besar', icon: 'chart-line', match: ['ledger'] },
          { page: 'reports', label: 'Laporan', icon: 'receipt', match: ['reports'] },
          { page: 'tax-settings', label: 'Pengaturan Pajak', icon: 'percent', match: ['tax-settings'] }
        ]},
        { title: 'Pengguna', items: [
          { page: 'settings', label: 'Akun Saya', icon: 'user', match: ['settings'] },
          { page: 'users', label: 'Kelola Pengguna', icon: 'users', match: ['users'] },
          { page: 'roles', label: 'Kelola Role', icon: 'shield', match: ['roles'] }
        ]}
      ];
      return groups
        .map(group => ({ ...group, items: group.items.filter(item => this.canAccessPage(item.page)) }))
        .filter(group => group.items.length);
    },
    isNavGroupCollapsed(title) {
      return (this.navCollapsedGroups || []).includes(title);
    },
    toggleNavGroup(title) {
      if (!title) return;
      const list = new Set(this.navCollapsedGroups || []);
      if (list.has(title)) list.delete(title); else list.add(title);
      this.navCollapsedGroups = [...list];
      try { localStorage.setItem('abi-nav-collapsed', JSON.stringify(this.navCollapsedGroups)); } catch (e) {}
    },
    ensureNavGroupOpen(page) {
      const group = (this.navGroups || []).find(item => (item.items || []).some(nav => (nav.match || [nav.page]).includes(page) || nav.page === page));
      if (!group || !group.title || !this.isNavGroupCollapsed(group.title)) return;
      this.navCollapsedGroups = (this.navCollapsedGroups || []).filter(title => title !== group.title);
      try { localStorage.setItem('abi-nav-collapsed', JSON.stringify(this.navCollapsedGroups)); } catch (e) {}
    },
    get pageMeta() {
      const map = {
        login: { title: 'Login', crumb: 'Login' },
        dashboard: { title: 'Dashboard', crumb: 'Dashboard' },
        customers: { title: 'Master Pelanggan', crumb: 'Master Pelanggan' },
        promos: { title: 'Master Promo', crumb: 'Master Promo' },
        'order-customer': { title: 'Buat Order', crumb: 'Order / Pilih Pelanggan' },
        'order-create': { title: 'Buat Order', crumb: 'Order / Buat Order' },
        'order-success': { title: 'Order Sukses', crumb: 'Order / Sukses' },
        orders: { title: 'Order', crumb: 'Order' },
        'order-detail': { title: 'Preview Order', crumb: 'Order / Preview Order' },
        invoice: { title: 'Preview Invoice', crumb: 'Order / Invoice' },
        'bulk-invoice': { title: 'Preview Invoice', crumb: 'Order / Preview Invoice' },
        deliveries: { title: 'Surat Jalan', crumb: 'Order / Surat Jalan' },
        'delivery-create': { title: 'Buat Surat Jalan', crumb: 'Order / Surat Jalan / Buat' },
        'delivery-check': { title: 'Konfirmasi Surat Jalan', crumb: 'Order / Surat Jalan / Konfirmasi' },
        'delivery-detail': { title: 'Detail Surat Jalan', crumb: 'Order / Surat Jalan / Detail' },
        'delivery-invoice': { title: 'Preview Delivery', crumb: 'Order / Surat Jalan / Invoice' },
        returns: { title: 'Return Penjualan', crumb: 'Penjualan / Return' },
        'sales-return-create': { title: 'Buat Return', crumb: 'Penjualan / Return / Buat' },
        'sales-return-detail': { title: 'Detail Return', crumb: 'Penjualan / Return / Detail' },
        'sales-return-review': { title: 'Review Return', crumb: 'Penjualan / Return / Review' },
        'return-shipment': { title: 'Surat Jalan Return', crumb: 'Order / Return / Surat Jalan' },
        stock: { title: 'Stock', crumb: 'Stock' },
        'stock-product': { title: 'Stock Produk', crumb: 'Logistik / Stock Produk' },
        'stock-material': { title: 'Stock Barang', crumb: 'Logistik / Stock Barang' },
        'production-create': { title: 'Buat Produksi', crumb: 'Logistik / Stock Produk / Produksi' },
        'tax-settings': { title: 'Pengaturan Pajak', crumb: 'Keuangan / Pengaturan Pajak' },
        warehouses: { title: 'Master Gudang', crumb: 'Master Gudang' },
        products: { title: 'Master Produk', crumb: 'Master Produk' },
        'product-create': { title: 'Form Produk', crumb: 'Master Produk / Form Produk' },
        materials: { title: 'Master Barang', crumb: 'Master Barang' },
        employees: { title: 'Data Pegawai', crumb: 'HR / Data Pegawai' },
        attendance: { title: 'Rekap Absensi', crumb: 'HR / Rekap Absensi' },
        perizinan: { title: 'Perizinan', crumb: 'HR / Perizinan' },
        lembur: { title: 'Lembur', crumb: 'HR / Lembur' },
        payroll: { title: 'Payroll', crumb: 'HR / Payroll' },
        suppliers: { title: 'Supplier', crumb: 'Pembelian / Supplier' },        'purchase-requests': { title: 'Purchase Request', crumb: 'Pembelian / Purchase Request' },
        'purchase-request-create': { title: 'Buat Purchase Request', crumb: 'Pembelian / Purchase Request / Buat' },
        'purchase-request-preview': { title: 'Preview Purchase Request', crumb: 'Pembelian / Purchase Request / Preview' },
        'purchase-orders': { title: 'Purchase Order', crumb: 'Pembelian / Purchase Order' },
        'purchase-order-create': { title: 'Buat Purchase Order', crumb: 'Pembelian / Purchase Order / Buat' },
        'purchase-order-preview': { title: 'Preview Purchase Order', crumb: 'Pembelian / Purchase Order / Preview' },
        receipts: { title: 'Penerimaan Barang', crumb: 'Pembelian / Penerimaan Barang' },
        'receipt-create': { title: 'Buat Penerimaan', crumb: 'Pembelian / Penerimaan Barang / Buat' },
        'receipt-preview': { title: 'Preview Penerimaan', crumb: 'Pembelian / Penerimaan Barang / Preview' },
        'purchase-returns': { title: 'Return Pembelian', crumb: 'Pembelian / Return' },
        'purchase-return-create': { title: 'Buat Return Pembelian', crumb: 'Pembelian / Return / Buat' },
        coa: { title: 'Chart of Accounts', crumb: 'Keuangan / Chart of Accounts' },
        'opening-balance': { title: 'Saldo Awal', crumb: 'Keuangan / Saldo Awal' },
        hpp: { title: 'HPP', crumb: 'Keuangan / HPP' },
        'hpp-create': { title: 'Buat HPP', crumb: 'Keuangan / HPP / Buat' },
        'hpp-detail': { title: 'Detail HPP', crumb: 'Keuangan / HPP / Detail' },
        'hpp-bulanan-create': { title: 'Buat HPP Bulanan', crumb: 'Keuangan / HPP / Bulanan / Buat' },
        'hpp-bulanan-detail': { title: 'Detail HPP Bulanan', crumb: 'Keuangan / HPP / Bulanan / Detail' },
        'hpp-print': { title: 'Print HPP', crumb: 'Keuangan / HPP / Print' },
        journals: { title: 'Jurnal Umum', crumb: 'Keuangan / Jurnal Umum' },
        'journal-create': { title: 'Buat Jurnal', crumb: 'Keuangan / Jurnal Umum / Buat' },
        ledger: { title: 'Buku Besar', crumb: 'Keuangan / Buku Besar' },
        reports: { title: 'Laporan', crumb: 'Keuangan / Laporan' },
        'daily-report': { title: 'Laporan Harian', crumb: 'Penjualan / Laporan Harian' },
        'daily-report-create': { title: 'Buat Laporan Harian', crumb: 'Penjualan / Laporan Harian / Buat' },
        'daily-report-detail': { title: 'Detail Laporan Harian', crumb: 'Penjualan / Laporan Harian / Detail' },
        'daily-report-preview': { title: 'Print Laporan Harian', crumb: 'Penjualan / Laporan Harian / Print' },
        'daily-fund-create': { title: 'Buat Dana Harian', crumb: 'Keuangan / Laporan / Dana Harian / Buat' },
        'daily-fund-detail': { title: 'Detail Dana Harian', crumb: 'Keuangan / Laporan / Dana Harian / Detail' },
        'daily-fund-preview': { title: 'Print Dana Harian', crumb: 'Keuangan / Laporan / Dana Harian / Print' },
        'trial-balance': { title: 'Laporan', crumb: 'Keuangan / Laporan' },
        'finance-income': { title: 'Pendapatan Lainnya', crumb: 'Keuangan / Pendapatan Lainnya' },
        'finance-expense': { title: 'Pengeluaran Lainnya', crumb: 'Keuangan / Pengeluaran Lainnya' },
        'finance-accounts': { title: 'Daftar Rekening', crumb: 'Keuangan / Daftar Rekening' },
        receivables: { title: 'Piutang', crumb: 'Keuangan / Piutang' },
        payables: { title: 'Utang', crumb: 'Keuangan / Utang' },
        'collection-create': { title: 'Buat Penagihan', crumb: 'Keuangan / Piutang / Penagihan / Buat' },
        'collection-confirm': { title: 'Konfirmasi Penagihan', crumb: 'Keuangan / Piutang / Penagihan / Konfirmasi' },
        users: { title: 'Kelola Pengguna', crumb: 'Kelola Pengguna' },
        roles: { title: 'Kelola Role', crumb: 'Kelola Role' },
        settings: { title: 'Akun Saya', crumb: 'Pengaturan' }
      };
      if (this.page === 'reports' && this.reportTab === 'fund') {
        return { title: 'Dana Harian', crumb: 'Keuangan / Laporan / Dana Harian' };
      }
      return map[this.page] || map.dashboard;
    },
    rolePermissions(name) {
      const role = (this.roles || []).find(r => r.name === name);
      if (!role) return ['Dashboard', 'Master Pelanggan', 'Order'];
      return role.permissions || [];
    },
    canAccessPage(page) {
      if (page === 'login') return true;
      if (page === 'daily-report' && this.canViewDailyReport) return true;
      if (page === 'daily-report-detail' && this.canViewDailyReport) return true;
      if (page === 'daily-report-preview' && this.canViewDailyReport) return true;
      if (page === 'daily-report-create' && this.canLockDailyReport) return true;
      if (page === 'daily-fund-detail' && this.canViewFinancialReports) return true;
      if (page === 'daily-fund-preview' && this.canViewFinancialReports) return true;
      if (page === 'daily-fund-create' && this.canLockDailyFund) return true;
      if (!PAGE_PERMISSION[page]) return true;
      const perm = PAGE_PERMISSION[page];
      if (!perm) return true;
      if (!this.currentUserId) return false;
      if (this.role === 'Admin') return true;
      return this.rolePermissions(this.role).includes(perm);
    },
    isNavActive(item) { return item.match.includes(this.page); },
    pageRequiresData(page) {
      if (['order-detail', 'invoice'].includes(page)) return this.orders.length > 0;
      if (['delivery-check', 'delivery-detail', 'delivery-invoice'].includes(page)) return this.deliveries.length > 0;
      if (page === 'collection-confirm') return this.collections.length > 0;
      if (page === 'purchase-request-preview') return this.purchaseRequests.length > 0;
      if (page === 'purchase-order-preview') return this.purchaseOrders.length > 0;
      if (page === 'receipt-preview') return this.receipts.length > 0;
      if (page === 'daily-report-detail') return (this.dailyReports || []).length > 0;
      if (page === 'daily-report-preview') return !!(this.dailyReportPreviewDoc && this.dailyReportPreviewDoc.date);
      if (page === 'daily-fund-detail') return (this.dailyFunds || []).length > 0;
      if (page === 'daily-fund-preview') return !!this.dailyFundPreviewTarget;
      if (page === 'hpp-print') return !!(this.hppPrintDoc && this.hppPrintDoc.id);
      return true;
    },
    applyStockPageView(page) {
      if (page === 'stock-product') this.stockView = 'product';
      if (page === 'stock-material') this.stockView = 'material';
      if (page === 'production-create') { this.stockView = 'product'; this.stockTab = 'production'; }
    },
    go(page) {
      if (page === 'trial-balance') page = 'reports';
      if (page === 'tool-spendings') { page = 'stock-material'; this.materialStockTab = 'overhead'; }
      if (page !== 'login' && !this.currentUserId) {
        this.page = 'login';
        try { history.replaceState(null, '', '#login'); } catch (e) {}
        return;
      }
      if (!this.canAccessPage(page)) {
        this.notify('Role ' + this.role + ' tidak memiliki akses ke halaman ini', 'error');
        return;
      }
      if (!this.pageRequiresData(page)) {
        this.notify('Belum ada data transaksi untuk halaman ini', 'error');
        page = 'dashboard';
      }
      this.page = page;
      this.sessionPage = page;
      this.ensureNavGroupOpen(page);
      if (page === 'finance-income') this.financeTab = 'income';
      if (page === 'finance-expense') this.financeTab = 'expense';
      if (page === 'attendance') this.attendanceView = 'list';
      this.applyStockPageView(page);
      this.mobileMenu = false;
      this.userMenu = false;
      this.closeModals();
      try { history.replaceState(null, '', '#' + page); } catch (e) {}
      this.persist();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    ensureCanvasData() {
      if (!this.canvasMode) return;
      const hasTransactions = this.orders.length || this.purchaseRequests.length || this.purchaseOrders.length;
      if (hasTransactions) return;
      const cacheKey = 'canvas-demo-seed-' + STORE_VERSION + '-j';
      try {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) {
          const data = JSON.parse(cached);
          DOMAIN_KEYS.forEach(key => {
            if (data[key] !== undefined) this[key] = data[key];
          });
          if (data.permissions) this.permissions = data.permissions;
          return;
        }
      } catch (error) {}
      try {
        this.seedDummyData();
        this.toast.show = false;
        sessionStorage.setItem(cacheKey, JSON.stringify(Object.assign({}, this.snapshot(), { permissions:this.permissions })));
      } catch (error) {
        console.warn('Canvas dummy data gagal disiapkan:', error);
      }
    },
    initCanvas() {
      if (!new URLSearchParams(location.search).has('canvas')) return;
      let started = false;
      const start = () => {
        if (started) return;
        started = true;
        setTimeout(() => this.initCanvasScreen(), 80);
      };
      if (document.readyState === 'complete') start();
      else window.addEventListener('load', start, { once:true });
      setTimeout(start, 2500);
    },
    async initCanvasScreen() {
      this.ensureCanvasData();
      try {
        let response = await fetch('canvas-screens.json', { cache:'no-store' });
        if (!response.ok) response = await fetch('canvas-screens.json', { cache:'reload' });
        if (!response.ok) return;
        const data = await response.json();
        const screens = Array.isArray(data) ? data : (data.screens || []);
        const definition = screens.find(item => item.id === this.canvasScreenId);
        if (!definition) return;
        this.canvasDefinition = definition;
        if (definition.role) this.role = definition.role;
        if (definition.state) {
          Object.keys(definition.state).forEach(key => { this[key] = definition.state[key]; });
        }
        if (definition.page) this.page = definition.page;
        this.applyCanvasSetup(definition);
        this.sessionPage = this.page;
      } catch (error) {
        console.warn('Canvas screen setup gagal:', error);
      }
    },
    applyCanvasSetup(definition) {
      const first = list => (list || [])[0] || null;
      const page = definition.page;
      switch (definition.setup) {
        case 'order-detail': {
          const row = first(this.orders);
          if (row) { this.selectedOrderId = row.id; this.page = 'order-detail'; }
          break;
        }
        case 'invoice': {
          const row = first(this.orders);
          if (row) { this.selectedOrderId = row.id; this.page = 'invoice'; }
          break;
        }
        case 'bulk-invoice': {
          this.selectedOrderIds = this.orders.slice(0, 3).map(row => row.id);
          this.bulkOrderIds = [...this.selectedOrderIds];
          this.page = 'bulk-invoice';
          break;
        }
        case 'delivery-check': {
          const row = first(this.deliveries);
          if (row) this.startDeliveryCheck(row, false);
          break;
        }
        case 'delivery-detail': {
          const row = first(this.deliveries);
          if (row) this.startDeliveryCheck(row, true);
          break;
        }
        case 'delivery-invoice': {
          const row = first(this.deliveries);
          if (row) { this.selectedDeliveryId = row.id; this.page = 'delivery-invoice'; }
          break;
        }
        case 'order-create-sample': {
          const customer = first(this.customers);
          const product = this.products.find(item => item.status && (Number(item.stock) || 0) > 10) || first(this.products);
          if (customer) {
            this.startOrder(customer);
            if (product) this.cart = { [product.id]: 10 };
            this.paymentMethod = 'Sample gratis';
            this.sampleNote = 'Sample calon pelanggan toko X';
          }
          break;
        }
        case 'order-create': {
          const customer = first(this.customers);
          const product = this.products.find(item => item.status && (Number(item.stock) || 0) > 5) || first(this.products);
          if (customer) {
            customer.creditBalance = Math.max(Number(customer.creditBalance) || 0, 100000);
            this.startOrder(customer);
            if (product) this.cart = { [product.id]: 2 };
            this.paymentMethod = 'Tunai';
            this.useCreditBalance = true;
          }
          break;
        }
        case 'sales-return-review': {
          this.role = 'Admin'; this.currentUser = 'Admin';
          const order = this.orders.find(item => ['shipping','success','partial'].includes(item.status) && (item.items || []).length);
          if (order) {
            this.startSalesReturnCreate(order);
            const line = (this.salesReturnForm.items || [])[0];
            if (line) { line.qty = Math.min(1, Number(line.maxQty) || 0); line.resolution = 'credit'; }
            this.salesReturnForm.reasonNote = 'Contoh review Manager';
            this.salesReturnForm.taxable = true;
            this.saveSalesReturn();
            const row = (this.returns || []).find(item => item.status === 'pending_approval');
            if (row) {
              this.role = 'Manager';
              const manager = (this.users || []).find(user => (user.roles || []).includes('Manager'));
              if (manager) { this.currentUserId = manager.id; this.currentUser = manager.name; }
              this.openSalesReturnReview(row);
            }
          }
          break;
        }
        case 'return-shipment': {
          this.role = 'Admin'; this.currentUser = 'Admin';
          const order = this.orders.find(item => ['shipping','success','partial'].includes(item.status) && (item.items || []).length);
          if (order) {
            this.startSalesReturnCreate(order);
            const line = (this.salesReturnForm.items || [])[0];
            if (line) { line.qty = Math.min(1, Number(line.maxQty) || 0); line.resolution = 'credit'; }
            this.salesReturnForm.reasonNote = 'Contoh surat jalan return';
            this.salesReturnForm.taxable = true;
            this.saveSalesReturn();
            const row = (this.returns || []).find(item => item.status === 'pending_approval');
            if (row) {
              this.role = 'Manager';
              const manager = (this.users || []).find(user => (user.roles || []).includes('Manager'));
              if (manager) { this.currentUserId = manager.id; this.currentUser = manager.name; }
              this.recalcReturnDoc(row);
              row.status = 'approved';
              this.createReturnPickup(row);
              this.openReturnShipment(row.pickupId);
            }
          }
          break;
        }
        case 'customer-modal': this.openCustomer(first(this.customers)); break;
        case 'promo-modal': this.openPromo(first(this.promos)); break;
        case 'sales-return-create': {
          const row = this.orders.find(item => ['shipping','success','partial'].includes(item.status) && (item.items || []).length);
          if (row) {
            this.openReturn(row);
            const line = (this.salesReturnForm.items || [])[0];
            if (line) line.qty = Math.min(1, Number(line.maxQty) || 0);
            this.salesReturnForm.taxable = true;
            this.salesReturnForm.reasonNote = 'Contoh return barang';
          }
          break;
        }
        case 'sales-return-detail': {
          const row = first(this.returns);
          if (row) { this.salesReturnSelectedId = row.id; this.page = 'sales-return-detail'; }
          break;
        }
        case 'order-preview': {
          const customer = first(this.customers);
          const product = first(this.products);
          if (customer && product) {
            this.selectedCustomerId = customer.id;
            this.cart = { [product.id]: 2 };
            this.paymentMethod = 'Tunai';
            this.page = 'order-create';
            this.orderPreviewOpen = true;
          }
          break;
        }
        case 'order-stock-confirm': {
          const customer = first(this.customers);
          const product = this.products.find(item => (Number(item.stock) || 0) > 0) || first(this.products);
          if (customer && product) {
            this.startOrder(customer);
            this.cart = { [product.id]: (Number(product.stock) || 0) + 5 };
            this.paymentMethod = 'Tunai';
            this.openOrderPreview();
          }
          break;
        }
        case 'order-preview-shortage': {
          const customer = first(this.customers);
          const product = this.products.find(item => (Number(item.stock) || 0) > 0) || first(this.products);
          if (customer && product) {
            this.startOrder(customer);
            this.cart = { [product.id]: (Number(product.stock) || 0) + 5 };
            this.paymentMethod = 'Tunai';
            this.orderStockOverride = true;
            this.orderPreviewOpen = true;
          }
          break;
        }
        case 'delivery-preview': {
          const rows = this.orders.filter(item => ['already','holding','partial'].includes(item.status)).slice(0, 2);
          this.deliveryDraft = {
            orderIds: rows.map(row => row.id),
            driver:'Budi Santoso',
            car:'L300 - DD 1234 AB',
            warehouseId:'wh1',
            start:todayISO(),
            end:shiftISO(todayISO(), 13)
          };
          this.page = 'delivery-create';
          this.deliveryPreviewOpen = true;
          break;
        }
        case 'collection-preview': {
          const rows = this.activeReceivables.slice(0, 2);
          this.collectionSales = rows[0] ? rows[0].sales : 'Fahri';
          this.collectionIds = rows.map(row => row.id);
          this.page = 'collection-create';
          this.collectionPreviewOpen = true;
          break;
        }
        case 'report-modal': this.reportOpen = true; break;
        case 'camera-modal': this.openCamera(first(this.customers)); break;
        case 'confirm-modal': this.askConfirm('canvas-confirm', null, 'Konfirmasi', 'Pastikan data sudah benar.', false); break;
        case 'order-filter-customer': {
          this.page = 'orders';
          this.orderCustomerSearch = '';
          this.orderCustomerOpen = true;
          break;
        }
        case 'action-menu': {
          this.page = 'orders';
          setTimeout(() => {
            const visible = [...document.querySelectorAll('main > section')].find(section => getComputedStyle(section).display !== 'none');
            const trigger = visible && visible.querySelector('tbody td.actions button');
            if (trigger) trigger.click();
          }, 350);
          break;
        }
        case 'warehouse-modal': this.openWarehouse(first(this.warehouses)); break;
        case 'product-form': this.openProduct(first(this.products)); break;
        case 'recipe-preview': this.openRecipePreview(first(this.products)); break;
        case 'product-category-modal': this.openCategory('product', first(this.productCategories)); break;
        case 'material-modal': this.openMaterial(first(this.materials)); break;
        case 'material-category-modal': this.openCategory('material', first(this.materialCategories)); break;
        case 'production-modal': this.openProduction(); break;
        case 'production-detail': {
          const row = first(this.productions);
          if (row) this.viewProduction(row);
          break;
        }
        case 'production-detail-logs': {
          const row = first(this.productions);
          if (row) {
            this.viewProduction(row);
            this.productionDetailTab = 'logs';
          }
          break;
        }
        case 'stock-modal': {
          this.page = 'stock-product';
          this.stockView = 'product';
          this.openStock();
          break;
        }
        case 'opname-modal': {
          this.page = 'stock-product';
          this.stockView = 'product';
          this.openOpname();
          break;
        }
        case 'production-correction': {
          const row = first(this.productions);
          if (row) this.openProductionCorrection(row);
          break;
        }
        case 'supplier-modal': this.openSupplier(first(this.suppliers)); break;
        case 'purchase-request-create': this.startPRCreate(); break;
        case 'purchase-request-preview': {
          const row = first(this.purchaseRequests);
          if (row) { this.selectedPRId = row.id; this.page = 'purchase-request-preview'; }
          break;
        }
        case 'purchase-request-detail': {
          const row = first(this.purchaseRequests);
          if (row) this.viewPR(row);
          break;
        }
        case 'purchase-request-reject': {
          this.role = 'Manager';
          const row = this.purchaseRequests.find(item => item.status === 'submitted' && item.requesterId !== this.currentUserId)
            || this.purchaseRequests.find(item => item.status === 'submitted');
          if (row) {
            if (row.requesterId === this.currentUserId) {
              const manager = this.users.find(user => user.id !== row.requesterId && (user.roles || []).includes('Manager'));
              if (manager) this.currentUserId = manager.id;
            }
            this.openRejectPR(row);
          }
          break;
        }
        case 'employee-detail': {
          const row = first(this.employees);
          if (row) this.openEmployeeDetail(row);
          break;
        }
        case 'attendance-recap': {
          const batch = first(this.attendanceRecapList);
          if (batch) this.openAttendanceRecap(batch);
          break;
        }
        case 'purchase-order-create': {
          let pr = this.purchaseRequests.find(item => ['approved','processing'].includes(item.status) && this.prHasRemaining(item));
          if (!pr) {
            const now = todayISO();
            pr = {
              id:'prcanvas',
              code:this.nextCode('PR', this.purchaseRequests),
              date:now,
              requester:this.currentUser,
              requesterId:this.currentUserId,
              purpose:'Pengadaan bahan kemasan',
              status:'approved',
              items:[
                { materialId:'mat2', qty:100, orderedQty:0, note:'' },
                { materialId:'mat5', qty:100, orderedQty:0, note:'' }
              ],
              history:[]
            };
            this.purchaseRequests.unshift(pr);
          }
          this.openPOCreate(pr);
          if (this.poPrPickerRows[1]) this.poPrPickerRows[1].include = false;
          break;
        }
        case 'purchase-order-preview': {
          const row = first(this.purchaseOrders);
          if (row) { this.selectedPOId = row.id; this.page = 'purchase-order-preview'; }
          break;
        }
        case 'purchase-order-detail': {
          const row = first(this.purchaseOrders);
          if (row) this.viewPO(row);
          break;
        }
        case 'purchase-order-reject': {
          this.role = 'Manager';
          const row = this.purchaseOrders.find(item => item.status === 'pending_approval' && item.createdById !== this.currentUserId)
            || this.purchaseOrders.find(item => item.status === 'pending_approval');
          if (row) {
            if (row.createdById === this.currentUserId) {
              const manager = this.users.find(user => user.id !== row.createdById && (user.roles || []).includes('Manager'));
              if (manager) this.currentUserId = manager.id;
            }
            this.openRejectPO(row);
          }
          break;
        }
        case 'po-payment-modal': {
          const row = this.canvasAdvancePO();
          this.openPOPayment(row);
          break;
        }
        case 'po-cancel-refund': {
          const row = this.canvasAdvancePO();
          this.openPOPayment(row);
          this.savePOPayment(true);
          this.cancelPO(row);
          break;
        }
        case 'payables-advance': {
          const row = this.canvasAdvancePO();
          this.openPOPayment(row);
          this.savePOPayment(true);
          this.payableTab = 'advance';
          this.page = 'payables';
          break;
        }
        case 'receipt-create': this.openReceiptCreate(); break;
        case 'receipt-preview': {
          const row = first(this.receipts);
          if (row) { this.selectedReceiptId = row.id; this.page = 'receipt-preview'; }
          break;
        }
        case 'receipt-detail': {
          const row = first(this.receipts);
          if (row) this.viewReceipt(row);
          break;
        }
        case 'receipt-history': {
          const row = first(this.receipts);
          if (row) this.viewReceiptHistory(row);
          break;
        }
        case 'purchase-return-create': this.openPurchaseReturnCreate(); break;
        case 'purchase-return-detail': {
          const row = first(this.purchaseReturns);
          if (row) this.viewPurchaseReturn(row);
          break;
        }
        case 'account-modal': {
          const row = this.accounts.find(item => !item.isSystem);
          if (row) this.openAccount(row);
          break;
        }
        case 'report-trial': this.reportTab = 'trial'; this.page = 'reports'; break;
        case 'report-profit': this.reportTab = 'profit'; this.page = 'reports'; break;
        case 'report-balance': this.reportTab = 'balance'; this.page = 'reports'; break;
        case 'hpp-bulanan-create': {
          this.startHppBulananCreate();
          this.page = 'hpp-bulanan-create';
          break;
        }
        case 'hpp-create': {
          const production = first(this.productions.filter(item => item.status === 'posted'));
          this.startHppCreate();
          if (production) {
            this.hppForm.date = production.date;
            this.hppForm.productId = production.productId;
          }
          break;
        }
        case 'journal-create': this.startJournalCreate(); break;
        case 'journal-detail': {
          const row = first(this.journals);
          if (row) this.viewJournal(row);
          break;
        }
        case 'journal-void': {
          const row = this.journals.find(item => item.status === 'posted' && item.source === 'manual');
          if (row) { this.page = 'journals'; this.voidJournal(row); }
          break;
        }
        case 'payable-detail': {
          const row = first(this.payables);
          if (row) this.viewPayable(row);
          break;
        }
        case 'payable-payment': {
          const row = this.payables.find(item => Number(item.unpaid) > 0);
          if (row) this.openPayablePayment(row);
          break;
        }
        case 'finance-modal': this.openFinance(definition.page === 'finance-expense' ? 'expense' : 'income'); break;
        case 'collection-create': this.startCollectionCreate(); break;
        case 'receivable-payment-modal': {
          this.page = 'receivables';
          this.receivableTab = 'active';
          const row = this.receivables.find(item => Number(item.unpaid) > 0) || first(this.receivables);
          if (row) this.openPayment(row);
          break;
        }
        case 'collection-confirm': {
          const row = first(this.collections);
          if (row) this.startCollection(row);
          break;
        }
        case 'user-modal': this.openUser(first(this.users)); break;
        case 'role-modal': this.openRole(first(this.roles)); break;
        case 'login': this.page = 'login'; break;
        default:
          if (page) this.page = page;
      }
      this.sessionPage = this.page;
    },
    initLucideIcons() {
      const run = () => {
        if (!window.lucide || typeof window.lucide.createIcons !== 'function') return;
        if (!document.querySelector('i[data-lucide]')) return;
        window.lucide.createIcons({ attrs:{ 'stroke-width':2, 'aria-hidden':'true' } });
      };
      if (!window.lucide) return;
      run();
      if (this._lucideObserver) return;
      this._lucideObserver = new MutationObserver(() => {
        clearTimeout(this._lucideTimer);
        this._lucideTimer = setTimeout(run, 30);
      });
      this._lucideObserver.observe(document.body, { childList:true, subtree:true });
    },
    init() {
      const params = new URLSearchParams(location.search);
      this.canvasMode = params.has('canvas');
      this.canvasScreenId = params.get('canvas');
      this.loadStore();
      try {
        const savedGroups = JSON.parse(localStorage.getItem('abi-nav-collapsed') || '[]');
        this.navCollapsedGroups = Array.isArray(savedGroups) ? savedGroups : [];
      } catch (e) { this.navCollapsedGroups = []; }
      this.ensureOpeningBalanceAccount();
      this.ensureSalesReturnData();
      this.ensureSupplierClearingAccount();
      this.ensureSupplierReceivables();
      this.ensurePurchaseReturnClearing();
      this.ensureProductStockLedger();
      this.ensureDailyReportData();
      this.ensureDailyFundData();
      if (this.ensureCashBankAccounts()) this.saveStore();
      this.syncOrderAudit();
      this.ensureHppBulananPerProduct();
      this.ensureUserSalesTypes();
      this.ensurePayrollBpjsKes();
      this.initHpp();
      if (this.canvasMode && !this.currentUserId) {
        const user = this.users.find(item => (item.roles || []).includes('Admin')) || this.users[0];
        if (user) {
          this.currentUserId = user.id;
          this.role = (user.roles || [])[0] || 'Admin';
        }
      }
      this.purchaseRequests
        .filter(pr => ['approved','processing','completed'].includes(pr.status))
        .forEach(pr => this.updatePRStatus(pr));
      this.syncRoleCounts();
      this.syncProfileForm();
      this.wirePersistence();
      this.initLucideIcons();

      const hash = (location.hash || '').replace('#', '');
      if (!this.currentUserId) {
        this.page = 'login';
        try { history.replaceState(null, '', '#login'); } catch (e) {}
      } else {
        let next = null;
        if (hash && PAGES.includes(hash) && hash !== 'login') next = hash;
        else if (this.sessionPage && PAGES.includes(this.sessionPage)) next = this.sessionPage;
        if (!next || next === 'login') next = 'dashboard';
        if (next === 'trial-balance') next = 'reports';
        if (!this.canAccessPage(next) || !this.pageRequiresData(next)) next = 'dashboard';
        this.page = next;
        this.sessionPage = next;
        this.applyStockPageView(next);
        try { history.replaceState(null, '', '#' + next); } catch (e) {}
      }
      if (['hpp-bulanan-create','hpp-bulanan-detail'].includes(this.page)) this.hppTab = 'bulanan';
      this.ensureNavGroupOpen(this.page);
      if (this.page === 'finance-income') this.financeTab = 'income';
      if (this.page === 'finance-expense') this.financeTab = 'expense';
      if (['delivery-check','delivery-detail'].includes(this.page) && this.deliveries.length) {
        this.startDeliveryCheck(this.deliveries[0], this.page === 'delivery-detail');
      }
      this.saveStore();

      window.addEventListener('hashchange', () => {
        if (this.canvasMode) return;
        const next = (location.hash || '').replace('#', '');
        if (!PAGES.includes(next) || next === 'login') return;
        if (next === 'trial-balance') { this.go('reports'); return; }
        if (!this.currentUserId) { this.page = 'login'; return; }
        if (!this.canAccessPage(next) || !this.pageRequiresData(next)) { this.go('dashboard'); return; }
        this.page = next;
        this.sessionPage = next;
        this.applyStockPageView(next);
        if (next === 'finance-income') this.financeTab = 'income';
        if (next === 'finance-expense') this.financeTab = 'expense';
        if (['delivery-check','delivery-detail'].includes(next) && this.deliveries.length) {
          this.startDeliveryCheck(this.deliveries[0], next === 'delivery-detail');
        }
        this.persist();
      });
    },

    /* ---------- LOGIN ---------- */
    loginRole: 'Admin',
    loginForm: { username: 'admin', password: DEMO_PASSWORD },
    selectLoginRole(role) {
      this.loginRole = role;
      this.loginError = '';
      const user = this.users.find(u => (u.roles || []).includes(role)) || this.users[0];
      if (user) this.loginForm = { username: user.username, password: user.password || DEMO_PASSWORD };
    },
    doLogin() {
      const username = (this.loginForm.username || '').trim().toLowerCase();
      const password = this.loginForm.password || '';
      const user = this.users.find(u => String(u.username || '').toLowerCase() === username);
      if (!user || String(user.password || DEMO_PASSWORD) !== password) {
        this.loginError = 'Username atau kata sandi tidak sesuai.';
        this.notify('Login gagal: periksa username dan kata sandi', 'error');
        return;
      }
      this.currentUserId = user.id;
      this.role = (user.roles || [])[0] || 'Sales';
      this.loginError = '';
      this.syncProfileForm();
      this.loginRole = this.role;
      this.sessionPage = this.sessionPage && this.canAccessPage(this.sessionPage) ? this.sessionPage : 'dashboard';
      this.page = this.sessionPage;
      this.applyStockPageView(this.page);
      this.saveStore();
      try { history.replaceState(null, '', '#' + this.page); } catch (e) {}
      this.notify('Selamat datang, ' + user.name);
    },
    logout() {
      this.userMenu = false;
      this.page = 'login';
      this.sessionPage = null;
      this.currentUserId = null;
      this.role = 'Admin';
      this.loginRole = 'Admin';
      this.loginError = '';
      this.selectLoginRole('Admin');
      try { history.replaceState(null, '', '#login'); } catch (e) {}
      this.saveStore();
    },
    demoSwitch(role) {
      this.role = role;
      this.onRoleChange();
    },
    onRoleChange() {
      const user = this.users.find(u => (u.roles || []).includes(this.role));
      if (user) this.currentUserId = user.id;
      this.syncProfileForm();
      if (this.currentUserId && !this.canAccessPage(this.page) && this.page !== 'login') {
        this.page = 'dashboard';
        this.sessionPage = 'dashboard';
        try { history.replaceState(null, '', '#dashboard'); } catch (e) {}
      }
      this.persist();
      this.notify('Mode demo: ' + this.role);
    },

    /* ---------- HELPERS ---------- */
    fmt(n) { return numberFmt.format(Number(n) || 0); },
    rp(n) { return rupiahFmt.format(Number(n) || 0); },
    fmt2(n) { return number2Fmt.format(Number(n) || 0); },
    rp2(n) { return rupiah2Fmt.format(Number(n) || 0); },
    short(n) {
      const v = Number(n) || 0;
      if (Math.abs(v) >= 1000000000) return (v / 1000000000).toFixed(1).replace('.0', '') + 'm';
      if (Math.abs(v) >= 1000000) return (v / 1000000).toFixed(1).replace('.0', '') + 'jt';
      if (Math.abs(v) >= 1000) return (v / 1000).toFixed(0) + 'rb';
      return String(v);
    },
    signed(n) {
      const v = Number(n) || 0;
      return (v > 0 ? '+' : '') + v;
    },
    dateShort(v) {
      if (!v) return '-';
      const d = new Date(v);
      if (isNaN(d.getTime())) return v;
      return pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + '/' + d.getFullYear();
    },
    dateLong(v) {
      if (!v) return '-';
      const d = new Date(v);
      if (isNaN(d.getTime())) return v;
      return d.toLocaleDateString('id-ID', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
    },
    weekdayName(v) {
      const d = new Date(v);
      if (isNaN(d.getTime())) return 'Senin';
      return ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'][d.getDay()];
    },
    weekParityLabel(v) {
      const day = Number(String(v || '').slice(8, 10)) || 1;
      if (day >= 29) return 'Ganjil';
      return Math.ceil(day / 7) % 2 === 1 ? 'Ganjil' : 'Genap';
    },
    customerScheduledOn(customerId, date) {
      const customer = this.customer(customerId);
      if (!customer.id || !customer.day || !customer.week) return false;
      if (customer.day !== this.weekdayName(date)) return false;
      return customer.week === this.weekParityLabel(date);
    },
    initials(name) { return (name || '').split(' ').filter(Boolean).map(s => s[0]).slice(0, 2).join('').toUpperCase(); },
    userRoleLabel(name, role = '') {
      const actor = String(name || '').trim();
      if (!actor || actor === 'Sistem') return actor || '-';
      const user = this.users.find(item => item.name === actor || item.username === actor);
      const resolvedRole = role || (user && (user.roles || [])[0]) || (actor === this.currentUser ? this.role : '');
      return resolvedRole ? actor + ' (' + resolvedRole + ')' : actor;
    },
    customer(id) { return this.customers.find(c => c.id === id) || {}; },
    product(id) { return this.products.find(p => p.id === id) || {}; },
    customerName(id) { return this.customer(id).name || '-'; },
    productName(id) { return this.product(id).name || '-'; },
    order(id) { return this.orders.find(o => o.id === id) || {}; },
    delivery(id) { return this.deliveries.find(d => d.id === id) || {}; },
    receivable(id) { return this.receivables.find(r => r.id === id) || {}; },
    warehouseName(id) { return (this.warehouses.find(w => w.id === id) || {}).name || '-'; },
    statusBadge(s) {
      return { pending:'badge-yellow', pending_approval:'badge-yellow', rejected:'badge-red', processing:'badge-orange', already:'badge-blue', holding:'badge-cyan', shipping:'badge-amber', success:'badge-green', partial:'badge-green', failed:'badge-red', cancel:'badge-red', return:'badge-blue', discard:'badge-red' }[s] || 'badge-slate';
    },
    statusLabel(s) {
      return { pending:'Belum diproses', pending_approval:'Belum disetujui', rejected:'Ditolak', processing:'Sedang diproses', already:'Siap dikirim', holding:'Ditahan', shipping:'Dikirim', success:'Selesai', partial:'Selesai sebagian', failed:'Gagal', cancel:'Dibatalkan', return:'Masuk stok', discard:'Dihapus' }[s] || s;
    },
    paymentBadge(p) { return p === 'paid' ? 'badge-green' : p === 'partial' ? 'badge-blue' : 'badge-yellow'; },
    paymentLabel(p) { return p === 'paid' ? 'Lunas' : p === 'partial' ? 'Dibayar sebagian' : 'Belum dibayar'; },
    paymentMethodLabel(method) { return method || '-'; },
    paymentMethodBadge(method) { return { Tunai:'badge-green', Transfer:'badge-blue', Kredit:'badge-yellow', 'Sample gratis':'badge-purple' }[method] || 'badge-slate'; },
    printPage() { window.print(); },
    notify(message, type = 'success') {
      this.toast = { show: true, message, type };
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => { this.toast.show = false; }, 3200);
    },
    closeModals() {
      this.cameraOpen = false;
      this.orderDebtOpen = false;
      this.orderRejectOpen = false;
      this.orderPreviewOpen = false;
      this.orderStockOverride = false;
      this.orderCustomerOpen = false;
      this.deliveryPreviewOpen = false;
      this.collectionPreviewOpen = false;
      this.reportOpen = false;
      this.customerModalOpen = false;
      this.promoModalOpen = false;
      this.productModalOpen = false;
      this.priceTypeModalOpen = false;
      this.categoryModalOpen = false;
      this.materialModalOpen = false;
      this.supplierModalOpen = false;
      this.closeFormPicker();
      this.prDetailOpen = false;
      this.prRejectOpen = false;
      this.poDetailOpen = false;
      this.poRejectOpen = false;
      this.poPrPickerOpen = false;
      this.receiptDetailOpen = false;
      this.receiptHistoryOpen = false;
      this.purchaseReturnDetailOpen = false;
      this.salesReturnInspectionOpen = false;
      this.salesReturnReplacementOpen = false;
      this.salesReturnRefundOpen = false;
      this.returnRejectOpen = false;
      this.returnModalOpen = false;
      this.payableDetailOpen = false;
      this.payablePaymentOpen = false;
      this.recipePreviewOpen = false;
      this.productionModalOpen = false;
      this.productionDetailOpen = false;
      this.actionMenu.open = false;
      this.accountModalOpen = false;
      this.journalDetailOpen = false;
      this.journalVoidOpen = false;
      this.warehouseModalOpen = false;
      this.financeModalOpen = false;
      this.bankAccountModalOpen = false;
      this.bankTransferModalOpen = false;
      this.hppBulananRevisionOpen = false;
      this.hppFinalizeOpen = false;
      this.employeeModalOpen = false;
      this.employeeDetailOpen = false;
      this.attendanceImportOpen = false;
      this.attendanceNoteOpen = false;
      this.attendanceRecapModalOpen = false;
      this.overtimeModalOpen = false;
      this.attendanceSettingsOpen = false;
      this.payrollRevisionOpen = false;
      this.payrollSubmitOpen = false;
      this.payrollRejectOpen = false;
      this.payrollSettingsOpen = false;
      this.exportModalOpen = false;
      this.userModalOpen = false;
      this.roleModalOpen = false;
      this.stockModalOpen = false;
      this.opnameModalOpen = false;
      this.returnModalOpen = false;
      this.paymentModalOpen = false;
      this.confirm.open = false;
    },
    askConfirm(action, id, title, message, danger = true, confirmLabel = 'Lanjutkan', cancelLabel = 'Kembali') {
      this.confirm = { open: true, action, id, title, message, danger, confirmLabel, cancelLabel };
    },
    askSave(action, id, message, confirmLabel = 'Simpan') {
      this.askConfirm(action, id, 'Pastikan data sudah benar', message, false, confirmLabel, 'Kembali');
    },
    openActionMenu(event, kind, row) {
      const items = this.actionMenuItems(kind, row).filter(item => item && item.label && item.show !== false);
      if (!items.length) { this.actionMenu.open = false; return; }
      const rect = event.currentTarget.getBoundingClientRect();
      const width = 224;
      const height = Math.min(items.length * 38 + 16, 360);
      const left = Math.max(8, Math.min(window.innerWidth - width - 8, rect.right - width));
      const top = rect.bottom + 6 + height > window.innerHeight - 8
        ? Math.max(8, rect.top - height - 6)
        : rect.bottom + 6;
      this.actionMenu = { open:true, kind, id:row.id, top, left, items };
    },
    runActionMenuItem(item) {
      if (!item || item.disabled) return;
      this.actionMenu.open = false;
      item.run();
    },
    actionMenuItems(kind, row) {
      switch (kind) {
        case 'attendance-cell': return [
          { label:'Izin', icon:'file', run:() => this.openAttendanceNote(row.employeeId, row.date) },
          { label:'Lembur', icon:'clock', run:() => this.openOvertimeEntry(row.employeeId, row.date) }
        ];
        case 'hpp': {
          const items = [{ label:'Lihat Detail', icon:'eye', run:() => this.viewHpp(row) }];
          if (row.status === 'draft') {
            items.push({ label:'Edit Draft', icon:'pencil', run:() => this.editHpp(row) });
            items.push({ label:'Hapus', icon:'trash-2', danger:true, run:() => this.deleteHpp(row) });
          }
          if (row.status === 'final') {
            items.push({ label:'Revisi', icon:'refresh-cw', run:() => this.openHppRevision(row) });
          }
          return items;
        }
        case 'orders': return [
          { label:'Setujui', icon:'check', show:this.canApproveOrder && row.status === 'pending_approval', run:() => this.askApproveOrder(row) },
          { label:'Tolak', icon:'x', danger:true, show:this.canApproveOrder && row.status === 'pending_approval', run:() => this.askRejectOrder(row) },
          { label:'Konfirmasi', icon:'check', show:row.status === 'pending', run:() => this.confirmOrder(row) },
          { label:'Lihat Detail', icon:'eye', run:() => this.viewOrder(row.id) },
          { label:'Lihat Invoice', icon:'printer', run:() => this.viewInvoice(row.id) },
          { label:'Return', icon:'refresh-cw', show:['shipping','success','partial'].includes(row.status), run:() => this.openReturn(row) },
          { label:'Hapus', icon:'trash-2', danger:true, show:['pending','already'].includes(row.status), run:() => this.deleteOrder(row) }
        ];
        case 'orders-bulk': {
          const none = this.selectedOrderIds.length === 0;
          return [
            { label:'Cetak', icon:'printer', disabled:none, run:() => this.startBulkInvoice() },
            { label:'Cetak + Konfirmasi', icon:'check', disabled:none, run:() => this.startBulkInvoice('confirm') },
            { label:'Konfirmasi', icon:'check', disabled:none, run:() => this.bulkConfirm() },
            { label:'Hapus', icon:'trash-2', danger:true, disabled:none, run:() => this.bulkDelete() }
          ];
        }
        case 'deliveries': return [
          { label:'Konfirmasi', icon:'check', show:row.status === 'pending', run:() => this.startDeliveryCheck(row, false) },
          { label:'Lihat', icon:'eye', run:() => this.startDeliveryCheck(row, true) },
          { label:'Cetak', icon:'printer', run:() => this.openDeliveryInvoice(row.id) },
          { label:'Hapus', icon:'trash-2', danger:true, show:row.status !== 'success', run:() => this.deleteDelivery(row) }
        ];
        case 'returns': {
          const items = [{ label:'Detail', icon:'eye', run:() => { this.salesReturnSelectedId = row.id; this.go('sales-return-detail'); } }];
          if (row.status === 'pending_approval' && this.canReviewSalesReturn) {
            items.push({ label:'Review & Setujui', icon:'check', run:() => this.openSalesReturnReview(row) });
            items.push({ label:'Tolak', icon:'x', danger:true, run:() => this.openRejectReturn(row) });
          }
          if (row.pickupId) items.push({ label:'Cetak Surat Jalan Penjemputan', icon:'printer', run:() => this.openReturnShipment(row.pickupId) });
          if (['pickup','received'].includes(row.status)) items.push({ label:row.status === 'pickup' ? 'Terima & Inspeksi' : 'Inspeksi', icon:'box', run:() => this.receiveSalesReturn(row) });
          if (this.canIssueReturnShipment && row.status === 'waiting_replacement' && (row.items || []).some(item => item.resolution === 'replace')) items.push({ label:'Buat Surat Jalan Pengembalian', icon:'truck', run:() => this.openSalesReturnReplacement(row) });
          if (row.replacementShipmentId) items.push({ label:'Cetak Surat Jalan Pengembalian', icon:'printer', run:() => this.openReturnShipment(row.replacementShipmentId) });
          if (this.canRefundCustomerCredit && row.settlement && Number(row.settlement.creditAdded) > 0) items.push({ label:'Refund Saldo Kredit', icon:'banknote', run:() => this.openCustomerCreditRefund(this.customer(row.customerId)) });
          if (['pending_approval','approved','rejected'].includes(row.status)) items.push({ label:'Batalkan', icon:'trash-2', danger:true, run:() => this.deleteReturn(row) });
          return items;
        }
        case 'customers': {
          const items = [
            { label:'Edit', icon:'pencil', run:() => this.openCustomer(row) },
            { label:'Hapus', icon:'trash-2', danger:true, run:() => this.askConfirm('delete-customer', row.id, 'Hapus pelanggan?', 'Pelanggan ' + row.name + ' akan dihapus.') }
          ];
          if (this.canRefundCustomerCredit && this.customerAvailableCredit(row.id) > 0) items.unshift({ label:'Kembalikan Saldo Kredit', icon:'banknote', run:() => this.openCustomerCreditRefund(row) });
          return items;
        }
        case 'promos': return [
          { label:'Edit', icon:'pencil', run:() => this.openPromo(row) },
          { label:'Hapus', icon:'trash-2', danger:true, run:() => this.askConfirm('delete-promo', row.id, 'Hapus promo?', 'Promo ' + row.name + ' akan dihapus.') }
        ];
        case 'warehouses': return [
          { label:'Edit', icon:'pencil', run:() => this.openWarehouse(row) },
          { label:'Hapus', icon:'trash-2', danger:true, run:() => this.askConfirm('delete-warehouse', row.id, 'Hapus gudang?', 'Gudang ' + row.name + ' akan dihapus.') }
        ];
        case 'price-types': return [
          { label:'Edit', icon:'pencil', run:() => this.openPriceType(row) },
          { label:'Jadikan Default', icon:'check', show:!row.isDefault, run:() => this.setDefaultPriceType(row) },
          { label:row.status ? 'Nonaktifkan' : 'Aktifkan', icon:row.status ? 'x' : 'check', show:!row.isDefault, run:() => this.togglePriceTypeStatus(row) },
          { label:'Hapus', icon:'trash-2', danger:true, show:!row.isDefault && this.priceTypeCustomerCount(row.id) === 0, run:() => this.deletePriceType(row) }
        ];
        case 'products': return [
          { label:'Detail', icon:'eye', run:() => this.openRecipePreview(row) },
          { label:'Edit Produk', icon:'pencil', run:() => this.openProduct(row) },
          { label:'Hapus', icon:'trash-2', danger:true, run:() => this.askConfirm('delete-product', row.id, 'Hapus produk?', 'Produk ' + row.name + ' akan dihapus.') }
        ];
        case 'product-categories':
        case 'material-categories': return [
          { label:'Edit', icon:'pencil', run:() => this.openCategory(kind === 'product-categories' ? 'product' : 'material', row) },
          { label:'Hapus', icon:'trash-2', danger:true, run:() => this.deleteCategory(row) }
        ];
        case 'materials': {
          const used = this.productsUsingMaterial(row.id).length > 0;
          return [
            { label:'Edit', icon:'pencil', run:() => this.openMaterial(row) },
            { label:'Hapus', icon:'trash-2', danger:true, disabled:used, run:() => used ? null : this.deleteMaterial(row) }
          ];
        }
        case 'suppliers': return [
          { label:'Edit', icon:'pencil', run:() => this.openSupplier(row) },
          { label:'Hapus', icon:'trash-2', danger:true, run:() => this.deleteSupplier(row) }
        ];
        case 'purchase-requests': return [
          { label:'Lihat Detail', icon:'eye', run:() => this.viewPR(row) },
          { label:'Preview A4', icon:'printer', run:() => this.startPRPreview(row) },
          { label:this.purchaseRequestPOs(row).length ? 'Buat PO Lagi' : 'Buat PO', icon:'file', show:['approved','processing'].includes(row.status) && this.prHasRemaining(row), run:() => this.openPOCreate(row) },
          { label:'Semua item sudah dialokasikan', icon:'check', disabled:true, show:['approved','processing'].includes(row.status) && !this.prHasRemaining(row) },
          { label:'Edit Draft', icon:'pencil', show:row.status === 'draft', run:() => this.startPREdit(row) },
          { label:this.prSubmitLabel(row), icon:'send', show:row.status === 'draft', run:() => this.submitPR(row) },
          { label:'Setujui', icon:'check', show:this.canApprovePR && row.status === 'submitted' && row.requesterId !== this.currentUserId, run:() => this.approvePR(row) },
          { label:'Tolak', icon:'x', danger:true, show:this.canApprovePR && row.status === 'submitted' && row.requesterId !== this.currentUserId, run:() => this.openRejectPR(row) },
          { label:'Batalkan', icon:'trash-2', danger:true, show:['draft','submitted'].includes(row.status) && (row.requesterId === this.currentUserId || ['Admin','Manager'].includes(this.role)), run:() => this.cancelPR(row) }
        ];
        case 'purchase-orders': return [
          { label:'Lihat Detail', icon:'eye', run:() => this.viewPO(row) },
          { label:'Preview A4', icon:'printer', run:() => this.startPOPreview(row) },
          { label:'Edit Draft', icon:'pencil', show:row.status === 'draft', run:() => this.startPOEdit(row) },
          { label:'Ubah Harga', icon:'pencil', show:this.canEditPoPrice && !['draft'].includes(row.status) && this.poPriceEditable(row) && this.poAdvancePaid(row) <= 0, run:() => this.openPoPriceEdit(row) },
          { label:'Submit', icon:'send', show:row.status === 'draft', run:() => this.submitPO(row) },
          { label:'Setujui', icon:'check', show:this.canApprovePO && row.status === 'pending_approval' && row.createdById !== this.currentUserId, run:() => this.approvePO(row) },
          { label:'Tolak', icon:'x', danger:true, show:this.canApprovePO && row.status === 'pending_approval' && row.createdById !== this.currentUserId, run:() => this.openRejectPO(row) },
          { label:'Tandai Terkirim', icon:'send', show:row.status === 'approved' && this.poLogisticsReady(row), run:() => this.sendPO(row) },
          { label:this.poPaymentScheme(row) === 'full' ? 'Bayar Lunas di Awal' : 'Bayar DP', icon:'banknote', show:this.poCanPay(row), run:() => this.openPOPayment(row) },
          { label:'Terima Barang', icon:'truck', show:['approved','sent','partially_received'].includes(row.status) && this.poLogisticsReady(row), run:() => this.openReceiptCreate(row) },
          { label:'Batalkan', icon:'trash-2', danger:true, show:['draft','pending_approval','approved','sent'].includes(row.status), run:() => this.cancelPO(row) }
        ];
        case 'coa': return row.isSystem ? [{ label:'Akun terkunci', icon:'shield', disabled:true }] : [
          { label:'Edit', icon:'pencil', run:() => this.openAccount(row) },
          { label:'Hapus', icon:'trash-2', danger:true, run:() => this.deleteAccount(row) }
        ];
        case 'journals': return [
          { label:'Lihat Detail', icon:'eye', run:() => this.viewJournal(row) },
          { label:'Edit Draft', icon:'pencil', show:row.status === 'draft', run:() => this.startJournalEdit(row) },
          { label:'Posting', icon:'check', show:row.status === 'draft', run:() => this.postJournal(row) },
          { label:'Batalkan', icon:'x', danger:true, show:row.status === 'posted' && this.canVoidJournal && row.source === 'manual', run:() => this.voidJournal(row) },
          { label:'Hapus', icon:'trash-2', danger:true, show:row.status === 'draft', run:() => this.deleteJournal(row) }
        ];
        case 'receipts': return [
          { label:'Lihat Detail', icon:'eye', run:() => this.viewReceipt(row) },
          { label:'Riwayat', icon:'clock', run:() => this.viewReceiptHistory(row) },
          { label:'Preview A4', icon:'printer', run:() => this.startReceiptPreview(row) },
          { label:'Edit Draft', icon:'pencil', show:row.status === 'draft', run:() => this.startReceiptEdit(row) },
          { label:'Posting', icon:'check', show:row.status === 'draft', run:() => this.postReceipt(row) },
          { label:'Hapus', icon:'trash-2', danger:true, show:row.status === 'draft', run:() => this.deleteReceipt(row) }
        ];
        case 'purchase-returns': return [
          { label:'Lihat Detail', icon:'eye', run:() => this.viewPurchaseReturn(row) },
          { label:'Setujui & Posting', icon:'check', show:row.status === 'pending_approval' && this.canApproveReturn, run:() => this.approvePurchaseReturn(row) },
          { label:'Tolak', icon:'x', danger:true, show:row.status === 'pending_approval' && this.canApproveReturn, run:() => this.openRejectPurchaseReturn(row) },
          { label:'Terima Ganti Barang', icon:'box', show:row.status === 'posted' && ['pending','partial'].includes(row.replacementStatus), run:() => this.openPurchaseReturnReplacement(row) },
          { label:'Batalkan', icon:'trash-2', danger:true, show:row.status === 'posted', run:() => this.voidPurchaseReturn(row) }
        ];
        case 'payables': return [
          { label:'Lihat Detail', icon:'eye', run:() => this.viewPayable(row) },
          { label:'Bayar Utang', icon:'banknote', show:Number(row.unpaid) > 0, run:() => this.openPayablePayment(row) }
        ];
        case 'finance': return [
          { label:'Edit', icon:'pencil', run:() => this.openFinance(this.financeTab, row) },
          { label:'Hapus', icon:'trash-2', danger:true, run:() => this.askConfirm('delete-finance', row.id, 'Hapus transaksi?', 'Transaksi ' + row.code + ' akan dihapus dan jurnalnya di-void.') }
        ];
        case 'receivables': return [{ label:'Lihat Invoice', icon:'printer', run:() => this.viewInvoice(row.orderId) }];
        case 'supplier-receivables': return [
          { label:row.sourceType === 'credit' ? 'Terima Pembayaran' : 'Menunggu Ganti Barang', icon:row.sourceType === 'credit' ? 'banknote' : 'box', disabled:row.sourceType !== 'credit' || Number(row.unpaid) <= 0, run:() => this.openSupplierReceivablePayment(row) }
        ];
        case 'collections': return [{ label:row.status === 'success' ? 'Lihat' : 'Konfirmasi', icon:'check', run:() => this.startCollection(row) }];
        case 'users': return [
          { label:'Edit', icon:'pencil', run:() => this.openUser(row) },
          { label:'Hapus', icon:'trash-2', danger:true, run:() => this.askConfirm('delete-user', row.id, 'Hapus pengguna?', 'Akun ' + row.name + ' akan dihapus.') }
        ];
        case 'roles': return [
          { label:'Edit', icon:'pencil', run:() => this.openRole(row) },
          { label:'Hapus', icon:'trash-2', danger:true, run:() => this.askConfirm('delete-role', row.id, 'Hapus role?', 'Role ' + row.name + ' akan dihapus.') }
        ];
        case 'stock-history': return row.refType === 'production'
          ? [{ label:'Lihat Produksi', icon:'eye', run:() => this.openProductionByRef(row.refId) }]
          : (row.refType === 'tool-spending'
            ? [{ label:'Hapus Overhead', icon:'trash-2', danger:true, run:() => this.deleteToolSpendingById(row.refId) }]
            : [{ label:'Hapus', icon:'trash-2', danger:true, run:() => this.deleteStockHistory(row) }]);
        case 'tool-spendings': return [
          { label:'Edit', icon:'pencil', run:() => this.openToolSpending(row) },
          { label:'Hapus', icon:'trash-2', danger:true, run:() => this.deleteToolSpending(row) }
        ];
        case 'opnames': return [{ label:'Hapus', icon:'trash-2', danger:true, run:() => this.deleteOpname(row) }];
        case 'productions': return [
          { label:'Lihat Detail', icon:'eye', run:() => this.viewProduction(row) },
          { label:'Koreksi', icon:'pencil', show:this.canCorrectProduction, run:() => this.openProductionCorrection(row) }
        ];
        case 'employees': return [
          { label:'Detail', icon:'eye', run:() => this.openEmployeeDetail(row) },
          { label:'Edit', icon:'pencil', run:() => this.openEmployee(row) },
          { label:row.status ? 'Nonaktifkan' : 'Aktifkan', icon:row.status ? 'x' : 'check', run:() => this.toggleEmployeeStatus(row) }
        ];
        case 'payroll': return [
          { label:'Lihat Detail', icon:'eye', run:() => this.openPayrollDetail(row) },
          { label:'Edit', icon:'pencil', show:['draft','rejected'].includes(row.status), run:() => this.editPayroll(row) },
          { label:'Ajukan Persetujuan', icon:'send', show:['draft','rejected'].includes(row.status), run:() => { this.openPayrollDetail(row); this.askPayrollSubmit(); } },
          { label:'Setujui', icon:'check', show:this.canApprovePayroll && row.status === 'submitted' && row.createdBy !== this.currentUserId, run:() => { this.openPayrollDetail(row); this.askPayrollApprove(row); } },
          { label:'Tolak', icon:'x', danger:true, show:this.canApprovePayroll && row.status === 'submitted' && row.createdBy !== this.currentUserId, run:() => this.openPayrollReject(row) },
          { label:'Hapus', icon:'trash-2', danger:true, show:['draft','rejected'].includes(row.status), run:() => this.askPayrollDelete(row) }
        ];
        case 'daily-reports': return [
          { label:'Lihat Detail', icon:'eye', run:() => this.openDailyReport(row) },
          { label:'Edit Draft', icon:'pencil', show:this.canLockDailyReport && row.status === 'draft', run:() => this.editDailyReport(row) },
          { label:'Hapus', icon:'trash-2', danger:true, show:this.canLockDailyReport, run:() => this.deleteDailyReport(row) }
        ];
        case 'daily-funds': return [
          { label:'Lihat Detail', icon:'eye', run:() => this.openDailyFund(row) },
          { label:'Edit Draft', icon:'pencil', show:this.canLockDailyFund && row.status === 'draft', run:() => this.editDailyFund(row) },
          { label:'Hapus', icon:'trash-2', danger:true, show:this.canLockDailyFund, run:() => this.deleteDailyFund(row) }
        ];
        case 'hpp-bulanan': return [
          { label:'Lihat Detail', icon:'eye', run:() => this.viewHppBulanan(row) },
          { label:'Revisi', icon:'refresh-cw', show:row.status === 'final', run:() => this.openHppBulananRevision(row) },
          { label:'Terapkan ke Harga Modal', icon:'check', show:row.status === 'final', run:() => this.askHppBulananApply(row) },
          { label:'Hapus Draft', icon:'trash-2', danger:true, show:row.status === 'draft', run:() => this.deleteHppBulanan(row) }
        ];
        case 'bank-accounts': return [
          { label:'Edit', icon:'pencil', run:() => this.openBankAccount(row) },
          { label:row.status ? 'Nonaktifkan' : 'Aktifkan', icon:row.status ? 'x' : 'check', run:() => this.toggleBankAccount(row) },
          { label:'Hapus', icon:'trash-2', danger:true, show:!this.accountUsed(row.id), run:() => this.deleteBankAccount(row) }
        ];
        default: return [];
      }
    },
    nextCode(prefix, list) {
      return docCode(prefix, todayISO(), nextDocSeq(list, prefix, todayISO()));
    },
    syncRoleCounts() {
      this.roles.forEach(role => {
        role.members = this.users.filter(u => (u.roles || []).includes(role.name)).length;
      });
    },
    syncProfileForm() {
      const user = this.currentUserRecord;
      this.settingsForm = user
        ? { name:user.name, username:user.username, email:user.email }
        : { name:this.currentUser, username:'', email:'' };
    },
    recordProductMovement({ productId, date, type, qty, refType = '', refId = '', refNumber = '', stockEffect = true, unitCost = 0, note = '' }) {
      if (!productId || !Number(qty)) return null;
      const movement = {
        id:'mv' + Date.now() + Math.random().toString(16).slice(2),
        date:date || todayISO(),
        productId,
        materialId:'',
        warehouseId:'wh1',
        type,
        qty:Number(qty) || 0,
        value:(Number(qty) || 0) * (Number(unitCost) || 0),
        unitCost:Number(unitCost) || 0,
        refType,
        refId,
        refNumber,
        stockEffect:stockEffect !== false,
        note:note || '',
        createdAt:todayISO()
      };
      this.stockMovements = this.stockMovements || [];
      this.stockMovements.unshift(movement);
      return movement;
    },
    productStockAt(productId, date) {
      const end = date || todayISO();
      return (this.stockMovements || [])
        .filter(movement => movement.productId === productId && movement.stockEffect !== false && String(movement.date || '') <= String(end))
        .reduce((sum, movement) => sum + (Number(movement.qty) || 0), 0);
    },
    ensureProductStockLedger() {
      if (this.stockLedgerMigrated) return;
      const productMovements = [];
      const push = (productId, date, type, qty, refType = '', refId = '', refNumber = '', stockEffect = true, unitCost = 0, note = '') => {
        if (!productId || !Number(qty)) return;
        productMovements.push({
          id:'mv' + Date.now() + Math.random().toString(16).slice(2) + productMovements.length,
          date:date || todayISO(),
          productId,
          materialId:'',
          warehouseId:'wh1',
          type,
          qty:Number(qty) || 0,
          value:(Number(qty) || 0) * (Number(unitCost) || 0),
          unitCost:Number(unitCost) || 0,
          refType,
          refId,
          refNumber,
          stockEffect:stockEffect !== false,
          note:note || '',
          createdAt:todayISO()
        });
      };
      (this.orders || []).forEach(order => {
        if (order.stockApplied === false) return;
        (order.items || []).forEach(item => {
          const product = this.product(item.productId);
          const qty = Number(item.qty) || 0;
          if (!product.id || !qty) return;
          push(product.id, order.date || todayISO(), item.bonus ? 'sale-bonus' : 'sale', -qty, 'order', order.id, order.code, true, Number(product.cost) || 0);
        });
        if (['cancel','cancelled','rejected','failed'].includes(order.status)) {
          (order.items || []).forEach(item => {
            const product = this.product(item.productId);
            const qty = Number(item.qty) || 0;
            if (!product.id || !qty) return;
            push(product.id, order.cancelledAt || order.rejectedAt || order.date || todayISO(), 'order-cancel', qty, 'order', order.id, order.code, true, Number(product.cost) || 0);
          });
        }
      });
      (this.productions || []).filter(production => production.status === 'posted').forEach(production => {
        const product = this.product(production.productId);
        if (!product.id) return;
        push(product.id, production.date, 'production', Number(production.qty) || 0, 'production', production.id, production.code, true, Number(product.cost) || 0);
      });
      (this.opnames || []).filter(row => !row.materialId).forEach(row => {
        const product = this.product(row.productId);
        if (!product.id) return;
        push(product.id, row.date, 'opname', Number(row.qty) || 0, 'opname', row.id, row.code, true, 0, row.description || '');
      });
      (this.stockHistory || []).forEach(entry => {
        if (entry.refType === 'production' || ['production-result','production-usage','production-correction','tool-usage','opname'].includes(entry.type)) return;
        (entry.items || []).forEach(item => {
          if (!item.productId) return;
          push(item.productId, entry.date, 'adjustment', Number(item.qty) || 0, entry.refType || 'stock-history', entry.refId || entry.id, entry.refNumber || entry.code, true, 0, entry.description || '');
        });
      });
      (this.returns || []).forEach(row => {
        const inspection = row.inspection || {};
        (inspection.lines || []).forEach(line => {
          const product = this.product(line.productId);
          if (!product.id) return;
          if (Number(line.qtyRestock) > 0) push(product.id, inspection.at || row.receivedAt || row.date, 'return-restock', Number(line.qtyRestock) || 0, 'sales-return', row.id, row.code, true, Number(product.cost) || 0);
          if (Number(line.qtyReject) > 0) push(product.id, inspection.at || row.receivedAt || row.date, 'return-reject', -(Number(line.qtyReject) || 0), 'sales-return', row.id, row.code, false, Number(product.cost) || 0, line.rejectReason || '');
        });
        const replacement = row.replacementSent;
        (replacement && replacement.lines ? replacement.lines : []).forEach(line => {
          const product = this.product(line.productId);
          if (!product.id) return;
          push(product.id, replacement.at || row.completedAt || row.date, 'return-replacement', -(Number(line.qty) || 0), 'sales-return', row.id, row.code, true, Number(product.cost) || 0);
        });
      });
      const byProduct = {};
      productMovements.forEach(movement => {
        byProduct[movement.productId] = byProduct[movement.productId] || { sum:0, firstDate:movement.date };
        byProduct[movement.productId].sum += Number(movement.qty) || 0;
        if (String(movement.date) < String(byProduct[movement.productId].firstDate)) byProduct[movement.productId].firstDate = movement.date;
      });
      (this.products || []).forEach(product => {
        const entry = byProduct[product.id] || { sum:0, firstDate:'2000-01-01' };
        const diff = (Number(product.stock) || 0) - entry.sum;
        if (Math.abs(diff) > 0.0001) {
          push(product.id, '2000-01-01', 'opening-balance', diff, 'migration', 'opening-balance', 'SALDO-AWAL', true, 0, 'Penyesuaian saldo awal migrasi stok');
        }
      });
      this.stockMovements = (this.stockMovements || []).filter(movement => !movement.productId);
      this.stockMovements.push(...productMovements);
      this.stockLedgerMigrated = true;
      this.stockLedgerLog = { at:todayISO(), movements:productMovements.length };
    },
    orderCogs(order) {
      if (order && order.costAtOrder !== undefined) return Number(order.costAtOrder) || 0;
      return (order.items || []).reduce((sum, item) => {
        const prod = this.product(item.productId);
        return sum + (Number(prod.cost) || 0) * (Number(item.qty) || 0);
      }, 0);
    },
    restoreOrderStock(order) {
      if (!order || !order.stockApplied) return;
      (order.items || []).forEach(item => {
        const prod = this.product(item.productId);
        if (!prod.id) return;
        prod.stock = (Number(prod.stock) || 0) + (Number(item.qty) || 0);
        this.recordProductMovement({
          productId:prod.id,
          date:todayISO(),
          type:'order-cancel',
          qty:Number(item.qty) || 0,
          refType:'order',
          refId:order.id,
          refNumber:order.code,
          unitCost:Number(prod.cost) || 0
        });
      });
      order.stockApplied = false;
    },
    removeOrderReferences(orderId) {
      this.deliveries.forEach(del => {
        if (!(del.orderIds || []).includes(orderId)) return;
        del.orderIds = del.orderIds.filter(id => id !== orderId);
        del.total = del.orderIds.reduce((sum, id) => sum + Number((this.order(id).total) || 0), 0);
      });
      this.deliveries = this.deliveries.filter(del => (del.orderIds || []).length > 0);
      this.receivables = this.receivables.filter(r => r.orderId !== orderId);
      this.collections.forEach(col => {
        col.itemIds = (col.itemIds || []).filter(rid => this.receivables.some(r => r.id === rid));
        col.total = col.itemIds.reduce((sum, rid) => sum + Number((this.receivable(rid).total) || 0), 0);
        col.unpaid = Math.max(0, col.total - Number(col.paid || 0));
      });
      this.payments = this.payments.filter(p => p.orderId !== orderId);
      const removedReturnIds = this.returns.filter(r => r.orderId === orderId).map(r => r.id);
      this.returns = this.returns.filter(r => r.orderId !== orderId);
      this.returnShipments = (this.returnShipments || []).filter(ship => !removedReturnIds.includes(ship.returnId));
    },
    runConfirm() {
      const { action, id } = this.confirm;

      if (action === 'save-pr-form') {
        this.savePR(id === 'submit', true);
      }
      if (action === 'submit-pr') {
        const pr = this.purchaseRequests.find(item => item.id === id);
        if (pr) this.submitPR(pr, true);
      }
      if (action === 'bulk-confirm') {
        this.commitBulkConfirm();
      }
      if (action === 'save-po-form') {
        this.savePO(id === 'submit', true);
      }
      if (action === 'submit-po') {
        const po = this.purchaseOrders.find(item => item.id === id);
        if (po) this.submitPO(po, true);
      }
      if (action === 'save-po-payment') {
        this.savePOPayment(true);
      }
      if (action === 'save-receipt-form') {
        this.saveReceipt(id === 'post', true);
      }
      if (action === 'save-tool-spending') {
        this.saveToolSpending(true);
      }
      if (action === 'delete-tool-spending') {
        this.deleteToolSpendingById(id);
      }
      if (action === 'save-journal-form') {
        this.saveJournal(id === 'post', true);
      }
      if (action === 'post-opening') {
        this.saveOpeningBalance();
      }
      if (action === 'void-opening') {
        const journal = this.journals.find(item => item.id === id && item.source === 'opening');
        if (journal && journal.status === 'posted') {
          journal.status = 'void';
          journal.voidReason = 'Pembatalan saldo awal';
          journal.history = journal.history || [];
          journal.history.push({ action:'void', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Void saldo awal' });
          this.notify('Saldo awal berhasil dibatalkan');
        }
      }
      if (action === 'hpp-copy-monthly') {
        this.applyHppMonthlyCopy(id);
      }
      if (action === 'hpp-delete') {
        const row = this.hppHarian.find(item => item.id === id);
        if (row && row.status === 'draft') {
          this.hppHarian = this.hppHarian.filter(item => item.id !== id);
          this.hppLog.unshift({ id:'hlog' + Date.now(), hppId:id, action:'delete', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Draft dihapus' });
          this.notify('Draft HPP dihapus');
        }
      }
      if (action === 'hpp-bulanan-finalize') {
        this.persistHppBulananFinal();
      }
      if (action === 'daily-report-delete') {
        this.confirmDeleteDailyReport(id);
      }
      if (action === 'daily-fund-delete') {
        this.confirmDeleteDailyFund(id);
      }
      if (action === 'hpp-bulanan-delete') {
        const row = (this.hppBulanan || []).find(item => item.id === id);
        if (row && row.status === 'draft') {
          this.hppBulanan = this.hppBulanan.filter(item => item.id !== id);
          this.notify('Draft HPP Bulanan dihapus');
        }
      }
      if (action === 'hpp-bulanan-apply') {
        this.applyHppBulananCost(id);
      }
      if (action === 'save-purchase-return') {
        this.savePurchaseReturn(true);
      }
      if (action === 'save-payable-payment') {
        this.savePayablePayment(true);
      }
      if (action === 'save-supplier-receivable-payment') {
        this.saveSupplierReceivablePayment(true);
      }
      if (action === 'save-production') {
        this.saveProduction(true);
      }
      if (action === 'save-product') {
        this.saveProduct(true);
      }
      if (action === 'save-profile') {
        this.saveProfile(true);
      }
      if (action === 'save-password') {
        this.savePassword(true);
      }
      if (action === 'order-stock-shortage') {
        this.orderStockOverride = true;
        this.orderPreviewOpen = true;
      }

      if (action === 'approve-order') {
        const order = this.orders.find(item => item.id === id);
        if (!order || order.status !== 'pending_approval' || !this.canApproveOrder) {
          this.notify('Order tidak dapat disetujui', 'error');
          this.confirm.open = false;
          return;
        }
        order.status = 'pending';
        order.approvedBy = this.currentUser;
        order.approvedAt = todayISO();
        order.history = order.history || [];
        order.history.unshift({ action:'approved', by:this.currentUser, byRole:this.role, at:todayISO(), note:'' });
        this.persist();
        this.notify('Order ' + order.code + ' disetujui');
      }
      if (action === 'delete-order') {
        const order = this.order(id);
        const rec = this.receivables.find(r => r.orderId === id);
        if (rec && (Number(rec.cash) || 0) + (Number(rec.transfer) || 0) > 0) {
          this.notify('Order sudah memiliki pembayaran. Hapus pembayaran terlebih dahulu.', 'error');
          this.confirm.open = false;
          return;
        }
        this.restoreOrderStock(order);
        this.removeOrderReferences(id);
        this.orders = this.orders.filter(o => o.id !== id);
        this.notify('Order berhasil dihapus');
      }
      if (action === 'delete-customer') {
        if (this.orders.some(o => o.customerId === id)) {
          this.notify('Pelanggan masih memiliki riwayat order', 'error');
          this.confirm.open = false;
          return;
        }
        this.customers = this.customers.filter(c => c.id !== id);
        this.notify('Pelanggan berhasil dihapus');
      }
      if (action === 'delete-promo') {
        this.promos = this.promos.filter(p => p.id !== id);
        this.notify('Promo berhasil dihapus');
      }
      if (action === 'delete-category') {
        if (this.categoryUsed(id)) {
          this.notify('Kategori masih dipakai produk/barang', 'error');
          this.confirm.open = false;
          return;
        }
        this.categories = this.categories.filter(category => category.id !== id);
        this.notify('Kategori berhasil dihapus');
      }
      if (action === 'delete-material') {
        const used = this.purchaseRequests.some(pr => (pr.items || []).some(item => item.materialId === id))
          || this.purchaseOrders.some(po => (po.items || []).some(item => item.materialId === id))
          || this.recipes.some(recipe => recipe.materialId === id)
          || this.productions.some(production => (production.materials || []).some(item => item.materialId === id));
        if (used) {
          this.notify('Barang masih dipakai pada transaksi pembelian atau resep produk', 'error');
          this.confirm.open = false;
          return;
        }
        this.materials = this.materials.filter(material => material.id !== id);
        this.notify('Barang berhasil dihapus');
      }
      if (action === 'delete-supplier') {
        this.suppliers = this.suppliers.filter(supplier => supplier.id !== id);
        this.notify('Supplier berhasil dihapus');
      }
      if (action === 'approve-pr') {
        const pr = this.purchaseRequests.find(item => item.id === id);
        if (!pr) { this.confirm.open = false; return; }
        if (!this.canApprovePR || pr.requesterId === this.currentUserId || pr.status !== 'submitted') {
          this.notify('PR tidak dapat disetujui', 'error');
          this.confirm.open = false;
          return;
        }
        pr.status = 'approved';
        pr.approvedBy = this.currentUser;
        pr.approvedAt = todayISO();
        pr.history = pr.history || [];
        pr.history.push({ action:'approved', by:this.currentUser, byRole:this.role, at:todayISO(), note:'' });
        this.notify('Purchase Request ' + pr.code + ' disetujui');
      }
      if (action === 'cancel-pr') {
        const pr = this.purchaseRequests.find(item => item.id === id);
        if (!pr || !['draft','submitted'].includes(pr.status)) {
          this.notify('PR tidak dapat dibatalkan', 'error');
          this.confirm.open = false;
          return;
        }
        pr.status = 'cancelled';
        pr.history = pr.history || [];
        pr.history.push({ action:'cancelled', by:this.currentUser, byRole:this.role, at:todayISO(), note:'' });
        this.notify('Purchase Request ' + pr.code + ' dibatalkan');
      }
      if (action === 'approve-purchase-return') {
        const purchaseReturn = this.purchaseReturns.find(item => item.id === id);
        if (!purchaseReturn || purchaseReturn.status !== 'pending_approval' || !this.canApproveReturn) {
          this.notify('Return pembelian tidak dapat disetujui', 'error');
          this.confirm.open = false;
          return;
        }
        purchaseReturn.approvedBy = this.currentUser;
        purchaseReturn.approvedAt = todayISO();
        purchaseReturn.history = purchaseReturn.history || [];
        purchaseReturn.history.push({ action:'approved', by:this.currentUser, byRole:this.role, at:todayISO(), note:'' });
        this.postPurchaseReturnDocument(purchaseReturn);
      }
      if (action === 'void-purchase-return') {
        const purchaseReturn = this.purchaseReturns.find(item => item.id === id);
        if (!purchaseReturn || purchaseReturn.status !== 'posted') {
          this.notify('Return pembelian tidak dapat dibatalkan', 'error');
          this.confirm.open = false;
          return;
        }
        this.voidPurchaseReturnDocument(purchaseReturn);
      }
      if (action === 'post-receipt') {
        const receipt = this.receipts.find(item => item.id === id);
        if (!receipt || receipt.status !== 'draft') {
          this.notify('Penerimaan tidak dapat diposting', 'error');
          this.confirm.open = false;
          return;
        }
        const receiptError = this.receiptValidationError(receipt.poId, receipt.warehouseId, receipt.items);
        if (receiptError) {
          this.notify(receiptError, 'error');
          this.confirm.open = false;
          return;
        }
        this.postReceiptDocument(receipt);
      }
      if (action === 'delete-receipt') {
        const receipt = this.receipts.find(item => item.id === id);
        if (!receipt || receipt.status !== 'draft') {
          this.notify('Hanya draft penerimaan yang dapat dihapus', 'error');
          this.confirm.open = false;
          return;
        }
        this.receipts = this.receipts.filter(item => item.id !== id);
        this.notify('Draft penerimaan dihapus');
      }
      if (action === 'approve-po') {
        const po = this.purchaseOrders.find(item => item.id === id);
        if (!po) { this.confirm.open = false; return; }
        if (!this.canApprovePO || po.createdById === this.currentUserId || po.status !== 'pending_approval') {
          this.notify('PO tidak dapat disetujui', 'error');
          this.confirm.open = false;
          return;
        }
        const poError = this.poApprovalError(po);
        if (poError) {
          this.notify(poError, 'error');
          this.confirm.open = false;
          return;
        }
        po.status = 'approved';
        po.approvedBy = this.currentUser;
        po.approvedAt = todayISO();
        po.history = po.history || [];
        po.history.push({ action:'approved', by:this.currentUser, byRole:this.role, at:todayISO(), note:'' });
        this.reservePRQuantities(po);
        this.notify('Purchase Order ' + po.code + ' disetujui');
      }
      if (action === 'cancel-po') {
        const po = this.purchaseOrders.find(item => item.id === id);
        if (!po || !['draft','pending_approval','approved','sent'].includes(po.status)) {
          this.notify('PO tidak dapat dibatalkan', 'error');
          this.confirm.open = false;
          return;
        }
        if (this.receipts.some(receipt => receipt.poId === po.id)) {
          this.notify('PO sudah memiliki penerimaan. Hapus draft penerimaan atau gunakan return pembelian.', 'error');
          this.confirm.open = false;
          return;
        }
        if (['approved','sent'].includes(po.status)) this.releasePRQuantities(po);
        po.status = 'cancelled';
        po.history = po.history || [];
        po.history.push({ action:'cancelled', by:this.currentUser, byRole:this.role, at:todayISO(), note:'' });
        this.syncPRStatusForPO(po);
        this.poDetailOpen = false;
        this.notify('Purchase Order ' + po.code + ' dibatalkan');
      }
      if (action === 'delete-account') {
        const account = this.accountById(id);
        if (!account.id || account.isSystem || this.accountUsed(id)) {
          this.notify('Akun tidak dapat dihapus', 'error');
          this.confirm.open = false;
          return;
        }
        this.accounts = this.accounts.filter(item => item.id !== id);
        this.notify('Akun berhasil dihapus');
      }
      if (action === 'delete-bank-account') {
        const account = this.accountById(id);
        if (!account.id || this.accountUsed(id)) {
          this.notify('Rekening tidak dapat dihapus', 'error');
          this.confirm.open = false;
          return;
        }
        this.accounts = this.accounts.filter(item => item.id !== id);
        this.notify('Rekening berhasil dihapus');
      }
      if (action === 'bank-transfer') {
        this.saveBankTransfer(true);
      }
      if (action === 'delete-attendance-note') {
        this.attendanceNotes = (this.attendanceNotes || []).filter(note => note.id !== id);
        this.persist();
        this.notify('Keterangan absensi dihapus');
      }
      if (action === 'delete-attendance-note-group') {
        this.attendanceNotes = (this.attendanceNotes || []).filter(note => this.attendanceNoteGroupKey(note) !== id);
        this.persist();
        this.notify('Riwayat perizinan dihapus');
      }
      if (action === 'payroll-approve') {
        this.commitPayrollApprove();
      }
      if (action === 'payroll-delete') {
        this.deletePayroll(id);
      }
      if (action === 'post-journal') {
        const journal = this.journals.find(item => item.id === id);
        if (!journal || journal.status !== 'draft') {
          this.notify('Jurnal tidak dapat diposting', 'error');
          this.confirm.open = false;
          return;
        }
        this.journalForm = { date:journal.date, description:journal.description, lines:(journal.lines || []).map(line => ({ ...line })) };
        const journalError = this.validateJournalLines(journal.lines);
        if (journalError) {
          this.notify(journalError, 'error');
          this.confirm.open = false;
          return;
        }
        journal.status = 'posted';
        journal.postedBy = this.currentUser;
        journal.postedAt = todayISO();
        journal.history = journal.history || [];
        journal.history.push({ action:'posted', by:this.currentUser, byRole:this.role, at:todayISO(), note:'' });
        this.notify('Jurnal ' + journal.code + ' berhasil diposting');
      }
      if (action === 'delete-journal') {
        const journal = this.journals.find(item => item.id === id);
        if (!journal || journal.status !== 'draft') {
          this.notify('Hanya draft yang dapat dihapus', 'error');
          this.confirm.open = false;
          return;
        }
        this.journals = this.journals.filter(item => item.id !== id);
        this.notify('Draft jurnal dihapus');
      }
      if (action === 'delete-product') {
        const usedInOrder = this.orders.some(o => (o.items || []).some(i => i.productId === id));
        const usedInPromo = this.promos.some(p => p.productId === id || p.bonusProductId === id);
        const usedInProduction = this.productions.some(p => p.productId === id);
        if (usedInOrder || usedInPromo || usedInProduction) {
          this.notify('Produk masih dipakai pada order/promo/produksi', 'error');
          this.confirm.open = false;
          return;
        }
        this.products = this.products.filter(p => p.id !== id);
        this.recipes = this.recipes.filter(recipe => recipe.productId !== id);
        this.stockHistory.forEach(sh => { sh.items = (sh.items || []).filter(i => i.productId !== id); });
        this.opnames = this.opnames.filter(o => o.productId !== id);
        this.notify('Barang berhasil dihapus');
      }
      if (action === 'delete-warehouse') {
        const used = this.deliveries.some(d => d.warehouseId === id)
          || this.stockHistory.some(s => s.warehouseId === id)
          || this.opnames.some(o => o.warehouseId === id);
        if (used) {
          this.notify('Gudang masih dipakai pada surat jalan / stock', 'error');
          this.confirm.open = false;
          return;
        }
        this.warehouses = this.warehouses.filter(w => w.id !== id);
        this.notify('Gudang berhasil dihapus');
      }
      if (action === 'delete-user') {
        if (id === this.currentUserId) {
          this.notify('Tidak dapat menghapus akun yang sedang digunakan', 'error');
          this.confirm.open = false;
          return;
        }
        this.users = this.users.filter(u => u.id !== id);
        this.syncRoleCounts();
        this.notify('Pengguna berhasil dihapus');
      }
      if (action === 'delete-role') {
        const role = this.roles.find(r => r.id === id);
        if (role && this.users.some(u => (u.roles || []).includes(role.name))) {
          this.notify('Role masih dipakai oleh pengguna', 'error');
          this.confirm.open = false;
          return;
        }
        this.roles = this.roles.filter(r => r.id !== id);
        this.notify('Role berhasil dihapus');
      }
      if (action === 'delete-finance') {
        const item = [...this.incomes, ...this.expenses].find(row => row.id === id);
        if (item && item.journalId) this.voidFinanceJournal(item.journalId, 'Transaksi dihapus');
        this.incomes = this.incomes.filter(i => i.id !== id);
        this.expenses = this.expenses.filter(i => i.id !== id);
        this.notify('Transaksi berhasil dihapus dan jurnal di-void');
      }
      if (action === 'approve-sales-return') {
        this.commitSalesReturnApproval(id);
      }
      if (action === 'cancel-sales-return') {
        const row = this.returns.find(item => item.id === id);
        if (row && ['pending_approval','approved','rejected'].includes(row.status)) {
          row.status = 'cancelled';
          row.cancelledAt = todayISO();
          row.cancelledBy = this.currentUser;
          row.history = row.history || [];
          row.history.push({ action:'cancelled', by:this.currentUser, byRole:this.role, at:todayISO(), note:'' });
          this.persist();
          this.notify('Return ' + row.code + ' dibatalkan');
        }
      }
      if (action === 'approve-return') {
        const r = this.returns.find(item => item.id === id);
        if (!r || r.status !== 'pending_approval' || !this.canApproveReturn) {
          this.notify('Return tidak dapat disetujui', 'error');
          this.confirm.open = false;
          return;
        }
        r.status = 'pending';
        r.approvedBy = this.currentUser;
        r.approvedAt = todayISO();
        this.notify('Return ' + r.code + ' disetujui dan siap diproses');
      }
      if (action === 'process-return') {
        const r = this.returns.find(x => x.id === id);
        if (r) {
          if (r.status !== 'pending') {
            this.notify('Return ini sudah diproses', 'error');
            this.confirm.open = false;
            return;
          }
          r.status = r.action;
          if (r.action === 'return' && r.productId) {
            const prod = this.product(r.productId);
            if (prod.id) prod.stock = (Number(prod.stock) || 0) + (Number(r.qty) || 0);
          }
          if (r.type === 'cut') {
            const rec = this.receivables.find(x => x.orderId === r.orderId);
            if (rec) {
              const beforeUnpaid = Number(rec.unpaid) || 0;
              const applied = Math.min(beforeUnpaid, Number(r.price) || 0);
              rec.total = Math.max(0, (Number(rec.total) || 0) - (Number(r.price) || 0));
              rec.unpaid = Math.max(0, beforeUnpaid - (Number(r.price) || 0));
              if (applied > 0) {
                const order = this.order(r.orderId);
                const rate = Number(order.taxRate) || 0;
                const taxPart = rate > 0 ? Math.round(applied * rate / (100 + rate)) : 0;
                const netPart = applied - taxPart;
                const revenueAccount = this.accountByCode('4-1000');
                const taxAccount = this.accountByCode('2-1200');
                const receivableAccount = this.accountByCode('1-1300');
                const lines = [];
                if (netPart > 0 && revenueAccount.id) lines.push({ accountId:revenueAccount.id, debit:netPart, credit:0, memo:'Retur penjualan ' + r.code });
                if (taxPart > 0 && taxAccount.id) lines.push({ accountId:taxAccount.id, debit:taxPart, credit:0, memo:'PPN retur ' + r.code });
                if (receivableAccount.id) lines.push({ accountId:receivableAccount.id, debit:0, credit:applied, memo:'Kurangi piutang ' + r.code });
                const journal = this.createSystemJournal({ date:todayISO(), description:'Retur penjualan ' + r.code, source:'sales-return', sourceId:r.id, lines });
                if (journal) r.journalId = journal.id;
              }
            }
          }
          this.notify('Return berhasil diproses');
        }
      }
      if (action === 'delete-return') {
        this.returns = this.returns.filter(r => r.id !== id);
        this.returnShipments = (this.returnShipments || []).filter(ship => ship.returnId !== id);
        this.notify('Return dibatalkan');
      }
      if (action === 'delete-delivery') {
        const del = this.deliveries.find(x => x.id === id);
        if (del) {
          (del.orderIds || []).forEach(oid => {
            const order = this.order(oid);
            if (order && order.status === 'shipping') order.status = 'already';
          });
        }
        this.deliveries = this.deliveries.filter(d => d.id !== id);
        this.notify('Surat jalan berhasil dihapus');
      }
      if (action === 'delete-stock') {
        this.stockHistory = this.stockHistory.filter(s => s.id !== id);
        this.notify('Riwayat stock dihapus');
      }
      if (action === 'delete-opname') {
        const opname = this.opnames.find(o => o.id === id);
        if (opname) {
          if (opname.materialId) {
            this.stockMovements = this.stockMovements.filter(movement => !(movement.refType === 'opname' && movement.refId === opname.id));
            this.rebuildMaterialCost(opname.materialId);
          } else {
            const product = this.product(opname.productId);
            if (product.id) {
              product.stock = Math.max(0, (Number(product.stock) || 0) - opname.qty);
              this.recordProductMovement({ productId:product.id, date:todayISO(), type:'opname', qty:-(Number(opname.qty) || 0), refType:'opname', refId:opname.id, refNumber:opname.code, unitCost:Number(product.cost) || 0, note:'Hapus opname' });
            }
          }
          this.opnames = this.opnames.filter(o => o.id !== id);
          this.notify('Opname dihapus dan stok dikembalikan');
        }
      }
      if (action === 'seed-dummy') {
        this.closeModals();
        this.seedDummyData();
      }
      if (action === 'clear-transactions') {
        this.closeModals();
        this.orders = [];
        this.deliveries = [];
        this.returns = [];
        this.receivables = [];
        this.collections = [];
        this.payments = [];
        this.stockHistory = [];
        this.opnames = [];
        this.incomes = [];
        this.expenses = [];
        this.monthlyHistory = [];
        this.purchaseRequests = [];
        this.purchaseOrders = [];
        this.receipts = [];
        this.purchaseReturns = [];
        this.stockMovements = [];
        this.productions = [];
        this.productionLogs = [];
        this.attendanceScans = [];
        this.attendanceNotes = [];
        this.attendanceBatches = [];
        this.payrolls = [];
        this.payables = [];
        this.poAdvances = [];
        this.materials = this.materials.map(material => ({
          ...material,
          stock:0,
          stockValue:0,
          avgCost:Number(material.purchasePrice) || 0
        }));
        this.journals = [];
        this.dailyFunds = [];
        this.dailyReports = [];
        this.dailyReportNotes = [];
        this.customers = this.customers.map(customer => ({
          ...customer,
          lastOrder: null,
          orderedToday: false
        }));
        this.selectedOrderId = null;
        this.selectedDeliveryId = null;
        this.selectedCollectionId = null;
        this.selectedOrderIds = [];
        this.collectionIds = [];
        this.prEditId = null;
        this.prEditRequester = '';
        this.prForm = { date:todayISO(), purpose:'', items:[{ materialId:'', qty:1, note:'' }] };
        this.purchaseReturnForm = { date:todayISO(), poId:'', warehouseId:'', notes:'', items:[] };
        this.purchaseReturnDetailOpen = false;
        this.purchaseReturnSelectedId = null;
        this.page = 'dashboard';
        this.sessionPage = 'dashboard';
        try { history.replaceState(null, '', '#dashboard'); } catch (e) {}
        this.notify('Semua data transaksi berhasil dihapus');
      }
      if (action === 'reset-data') {
        this.closeModals();
        this.seedDefaults();
        this.syncRoleCounts();
        this.currentUserId = null;
        this.role = 'Admin';
        this.sessionPage = null;
        this.page = 'login';
        this.prEditId = null;
        this.prEditRequester = '';
        this.prForm = { date:todayISO(), purpose:'', items:[{ materialId:'', qty:1, note:'' }] };
        this.loginError = '';
        this.selectLoginRole('Admin');
        this.savedAt = null;
        try { history.replaceState(null, '', '#login'); } catch (e) {}
        this.saveStore();
        this.notify('Data demo berhasil direset');
      }
      if (action === 'import-data' && this.pendingImport) {
        const data = this.pendingImport;
        this.pendingImport = null;
        DOMAIN_KEYS.forEach(key => { if (data[key] !== undefined) this[key] = data[key]; });
        this.ensureOrderSchedules();
        this.ensureMaterialOpeningBalances();
        this.rebuildAllMaterialCosts();
        this.ensureAttendanceRecaps();
        this.ensurePurchasePaymentData();
        this.syncRoleCounts();
        if (!this.users.some(u => u.id === this.currentUserId)) {
          this.currentUserId = null;
          this.role = 'Admin';
          this.page = 'login';
          try { history.replaceState(null, '', '#login'); } catch (e) {}
        } else {
          this.syncProfileForm();
          this.sessionPage = 'dashboard';
          this.page = 'dashboard';
          try { history.replaceState(null, '', '#dashboard'); } catch (e) {}
        }
        this.saveStore();
        this.notify('Data demo berhasil diimpor');
      }

      this.confirm.open = false;
      this.persist();
    },

    /* ---------- DASHBOARD ---------- */
    dashRecapTab: 'income',
    dashStockTab: 'active',
    dashboardSales: 'all',
    dashboardDate: todayISO(),
    get monthlySummary() {
      const key = todayISO().slice(0, 7);
      const inMonth = (date) => String(date || '').slice(0, 7) === key;
      const monthOrders = this.orders.filter(o => inMonth(o.date) && !['cancel','failed'].includes(o.status));
      const revenue = monthOrders.reduce((sum, o) => sum + Math.max(0, (Number(o.total) || 0) - (Number(o.tax) || 0)), 0);
      const cogs = monthOrders.reduce((sum, o) => sum + this.orderCogs(o), 0);
      const otherIncome = this.incomes.filter(i => inMonth(i.date)).reduce((sum, i) => sum + (Number(i.amount) || 0), 0);
      const opex = this.expenses.filter(i => inMonth(i.date)).reduce((sum, i) => sum + (Number(i.amount) || 0), 0);
      const income = revenue + otherIncome;
      return { income, cogs, expense:opex, gross:income - cogs, net:income - cogs - opex };
    },
    get prevMonthSummary() {
      const key = todayISO().slice(0, 7);
      const history = (this.monthlyHistory || []).filter(h => h.key !== key);
      return history[history.length - 1] || null;
    },
    get summary() {
      const cur = this.monthlySummary;
      const prev = this.prevMonthSummary;
      const pct = (a, b) => (!b || !isFinite(b)) ? 0 : Math.round(((a - b) / Math.abs(b)) * 1000) / 10;
      const prevGross = prev ? Number(prev.income || 0) - Number(prev.cogs || 0) : 0;
      const prevNet = prev ? Number(prev.income || 0) - Number(prev.cogs || 0) - Number(prev.expense || 0) : 0;
      const receivable = this.totalUnpaid;
      return {
        income: cur.income,
        incomeDelta: pct(cur.income, prev ? prev.income : 0),
        expense: cur.expense,
        expenseDelta: pct(cur.expense, prev ? prev.expense : 0),
        gross: cur.gross,
        grossDelta: pct(cur.gross, prevGross),
        net: cur.net,
        netDelta: pct(cur.net, prevNet),
        receivable,
        receivableDelta: pct(receivable, prev ? prev.receivable : 0)
      };
    },
    get totalUnpaid() {
      return this.receivables.reduce((sum, r) => sum + Math.max(0, Number(r.unpaid) || 0), 0);
    },
    get chartSeries() {
      const key = todayISO().slice(0, 7);
      const cur = this.monthlySummary;
      const history = (this.monthlyHistory || []).map(h => ({ ...h }));
      const last = history[history.length - 1];
      if (last && last.key === key) {
        last.income = cur.income;
        last.expense = cur.expense;
      } else {
        history.push({ key, income:cur.income, expense:cur.expense });
      }
      return history.slice(-10);
    },
    get chartMonths() { return this.chartSeries.map(h => ({ m: monthShortOf(h.key) })); },
    get hasChartData() {
      return this.chartSeries.some(item => Number(item.income) > 0 || Number(item.expense) > 0);
    },
    get chartRangeLabel() {
      const series = this.chartSeries;
      if (!series.length) return '-';
      const first = series[0];
      const last = series[series.length - 1];
      return monthShortOf(first.key) + ' ' + first.key.slice(0, 4) + ' — ' + monthShortOf(last.key) + ' ' + last.key.slice(0, 4);
    },
    get chartScale() {
      if (!this.hasChartData) return { max:1, labels:['', '', '', '', '0'] };
      const series = this.chartSeries;
      const max = niceMax(Math.max(1, ...series.flatMap(h => [Number(h.income) || 0, Number(h.expense) || 0])));
      return { max, labels:[max, max * 0.75, max * 0.5, max * 0.25, 0].map(v => this.short(v)) };
    },
    chartPoints(key) {
      const series = this.chartSeries;
      const max = this.chartScale.max || 1;
      return series.map((item, index) => {
        const x = 42 + index * (series.length > 1 ? 588 / (series.length - 1) : 0);
        const y = 180 - ((Number(item[key]) || 0) / max) * 150;
        return x + ',' + y;
      }).join(' ');
    },
    get chartIncomePoints() { return this.chartPoints('income'); },
    get chartExpensePoints() { return this.chartPoints('expense'); },
    get lowStock() {
      return [...this.products]
        .filter(product => Number(product.stock) <= Number(product.minStock || 10))
        .sort((a, b) => a.stock - b.stock);
    },
    get lowStockMaterials() {
      return [...this.materials]
        .filter(material => (material.itemType || 'material') !== 'tool')
        .filter(material => material.status && Number(material.stock) <= Number(material.minStock || 0))
        .sort((a, b) => a.stock - b.stock);
    },
    get prStats() {
      return {
        draft: this.purchaseRequests.filter(pr => pr.status === 'draft').length,
        submitted: this.purchaseRequests.filter(pr => pr.status === 'submitted').length,
        approved: this.purchaseRequests.filter(pr => pr.status === 'approved').length,
        processing: this.purchaseRequests.filter(pr => pr.status === 'processing').length,
        completed: this.purchaseRequests.filter(pr => pr.status === 'completed').length,
        rejected: this.purchaseRequests.filter(pr => pr.status === 'rejected').length
      };
    },
    get poStats() {
      return {
        draft: this.purchaseOrders.filter(po => po.status === 'draft').length,
        pending: this.purchaseOrders.filter(po => po.status === 'pending_approval').length,
        approved: this.purchaseOrders.filter(po => po.status === 'approved').length,
        sent: this.purchaseOrders.filter(po => po.status === 'sent').length,
        openValue: this.purchaseOrders
          .filter(po => ['approved','sent'].includes(po.status))
          .reduce((sum, po) => sum + (Number(po.total) || 0), 0)
      };
    },
    get invoiceCount() { return this.orders.filter(o => !o.isSample).length; },
    get deliveryCount() { return this.deliveries.length; },
    get returnCount() { return this.returns.length; },
    get orderStatusCount() {
      const count = {};
      this.orders.forEach(o => { count[o.status] = (count[o.status] || 0) + 1; });
      return count;
    },
    get info() {
      const scope = this.role === 'Sales' ? this.currentUser : '';
      const inScope = order => !scope || order.sales === scope;
      const orders = this.orders.filter(inScope);
      const orderIds = new Set(orders.map(order => order.id));
      const deliveries = scope ? this.deliveries.filter(d => (d.orderIds || []).some(id => orderIds.has(id))) : this.deliveries;
      const returns = scope ? this.returns.filter(r => orderIds.has(r.orderId)) : this.returns;
      const collections = scope ? this.collections.filter(c => c.sales === scope) : this.collections;
      const delivery = {
        pending: deliveries.filter(d => d.status === 'pending').length,
        partial: deliveries.filter(d => d.status === 'shipping').length,
        success: deliveries.filter(d => d.status === 'success').length
      };
      const billing = {
        pending: collections.filter(c => c.status !== 'success').length,
        success: collections.filter(c => c.status === 'success').length
      };
      const invoice = {
        pending: orders.filter(o => o.status === 'pending').length,
        ready: orders.filter(o => o.status === 'already').length,
        shipping: orders.filter(o => o.status === 'shipping').length,
        partial: orders.filter(o => o.payment === 'partial').length,
        success: orders.filter(o => o.status === 'success').length,
        cancel: orders.filter(o => o.status === 'cancel').length
      };
      const returnsSummary = {
        pending: returns.filter(r => !['done','rejected','cancelled','return','discard'].includes(r.status)).length,
        return: returns.filter(r => ['done','return','discard'].includes(r.status)).length,
        discard: returns.filter(r => ['rejected','cancelled'].includes(r.status)).length
      };
      return { delivery, billing, invoice, return:returnsSummary };
    },
    get dashboardAccess() {
      return {
        finance: this.canAccessPage('journals') || this.canAccessPage('finance-income') || this.canAccessPage('finance-expense'),
        recap: this.canAccessPage('orders') || this.canAccessPage('receivables'),
        operations: this.canAccessPage('orders'),
        receivables: this.canAccessPage('receivables'),
        stock: this.canAccessPage('stock'),
        pr: this.canAccessPage('purchase-requests'),
        po: this.canAccessPage('purchase-orders'),
        receipts: this.canAccessPage('receipts'),
        accounting: this.canAccessPage('journals'),
        users: this.canAccessPage('users'),
        customers: this.canAccessPage('customers')
      };
    },
    get dashboardScopeLabel() {
      if (this.role === 'Sales') return 'Data Saya';
      if (this.role === 'Supervisor') return 'Operasional';
      if (this.role === 'Logistik') return 'Logistik';
      return 'Semua Data';
    },
    get orderMonthStats() {
      const key = todayISO().slice(0, 7);
      const rows = this.orders.filter(o =>
        String(o.date || o.schedule || '').slice(0, 7) === key && !['cancel','failed'].includes(o.status)
      );
      return {
        count: rows.filter(o => !o.isSample).length,
        value: rows.reduce((sum, o) => sum + (Number(o.total) || 0), 0),
        pending: rows.filter(o => o.status === 'pending').length,
        shipping: rows.filter(o => o.status === 'shipping').length,
        success: rows.filter(o => o.status === 'success').length
      };
    },
    get salesDashboardStats() {
      const scope = this.currentUser;
      const key = todayISO().slice(0, 7);
      const rows = this.orders.filter(o =>
        o.sales === scope
        && String(o.date || o.schedule || '').slice(0, 7) === key
        && !['cancel','failed'].includes(o.status)
      );
      return {
        orders: rows.filter(o => !o.isSample).length,
        revenue: rows.reduce((sum, o) => sum + Math.max(0, (Number(o.total) || 0) - (Number(o.tax) || 0)), 0)
      };
    },
    get myVisitsToday() {
      const day = this.weekdayName(todayISO());
      return this.customers.filter(c => c.sales === this.currentUser && c.day === day);
    },
    get stockDashboardStats() {
      const key = todayISO().slice(0, 7);
      const posted = this.productions.filter(p =>
        String(p.date || '').slice(0, 7) === key && p.status === 'posted'
      );
      return {
        lowProducts: this.lowStock.length,
        lowMaterials: this.lowStockMaterials.length,
        productionMonth: posted.length,
        totalProducts: this.products.length,
        totalMaterials: this.materials.length
      };
    },
    get receiptDashboardStats() {
      return {
        draft: this.receipts.filter(r => r.status === 'draft').length,
        posted: this.receipts.filter(r => r.status === 'posted').length,
        total: this.receipts.length
      };
    },
    get userDashboardStats() {
      return {
        active: this.users.length,
        roles: this.roles.length
      };
    },
    get dashboardKpis() {
      const money = v => this.rp(Number(v) || 0);
      const count = v => this.fmt(Number(v) || 0);
      const deltaText = v => this.signed(v) + '% dari bulan lalu';
      const deltaClass = v => Number(v) >= 0 ? 'text-emerald-600' : 'text-red-600';
      const s = this.summary;
      const incomeKpi = { label:'Pendapatan', value:money(s.income), icon:'trending-up', iconClass:'text-emerald-500', sub:deltaText(s.incomeDelta), subClass:deltaClass(s.incomeDelta) };
      const netKpi = { label:'Laba Bersih', value:money(s.net), icon:'file', iconClass:'text-blue-500', sub:deltaText(s.netDelta), subClass:deltaClass(s.netDelta) };
      const receivableKpi = { label:'Piutang', value:money(s.receivable), icon:'wallet', iconClass:'text-amber-500', sub:'belum tertagih', subClass:'text-amber-600' };
      const payableKpi = { label:'Utang', value:money(this.payableUnpaidTotal), icon:'coins', iconClass:'text-red-500', sub:'sisa utang supplier', subClass:'text-red-500' };
      const prKpi = { label:'PR Menunggu', value:count(this.prStats.submitted), icon:'clipboard', iconClass:'text-indigo-500', sub:'belum disetujui', subClass:'text-amber-600' };
      const orderKpi = { label:'Order Bulan Ini', value:count(this.orderMonthStats.count), icon:'shopping-cart', iconClass:'text-blue-500', sub:'order tercatat', subClass:'text-slate-400' };
      const deliveryKpi = { label:'Surat Jalan', value:count(this.info.delivery.pending), icon:'truck', iconClass:'text-purple-500', sub:'belum diproses', subClass:'text-amber-600' };
      const lowStockKpi = { label:'Stock Menipis', value:count(this.stockDashboardStats.lowProducts), icon:'boxes', iconClass:'text-red-500', sub:'produk di bawah minimum', subClass:'text-red-500' };
      const lowMaterialKpi = { label:'Bahan Menipis', value:count(this.stockDashboardStats.lowMaterials), icon:'box', iconClass:'text-amber-500', sub:'bahan baku di bawah minimum', subClass:'text-amber-600' };
      const receiptKpi = { label:'Penerimaan Draft', value:count(this.receiptDashboardStats.draft), icon:'truck', iconClass:'text-teal-500', sub:'belum diposting', subClass:'text-slate-400' };
      const salesRevenueKpi = { label:'Nilai Order Saya', value:money(this.salesDashboardStats.revenue), icon:'trending-up', iconClass:'text-emerald-500', sub:'bulan ini', subClass:'text-slate-400' };
      const salesOrderKpi = { label:'Order Saya', value:count(this.salesDashboardStats.orders), icon:'shopping-cart', iconClass:'text-blue-500', sub:'bulan ini', subClass:'text-slate-400' };
      const salesCustomerKpi = { label:'Pelanggan Saya', value:count(this.customers.filter(c => c.sales === this.currentUser).length), icon:'users', iconClass:'text-sky-500', sub:'pelanggan terdaftar', subClass:'text-slate-400' };
      const visitsKpi = { label:'Kunjungan Hari Ini', value:count(this.myVisitsToday.length), icon:'calendar', iconClass:'text-blue-500', sub:'jadwal hari ini', subClass:'text-slate-400' };
      const map = {
        Admin: [incomeKpi, netKpi, receivableKpi, payableKpi],
        Manager: [incomeKpi, netKpi, receivableKpi, prKpi],
        Developer: [incomeKpi, netKpi, receivableKpi, prKpi],
        Supervisor: [orderKpi, deliveryKpi, receivableKpi, lowStockKpi],
        Sales: [salesRevenueKpi, salesOrderKpi, salesCustomerKpi, visitsKpi],
        Logistik: [lowStockKpi, lowMaterialKpi, prKpi, receiptKpi]
      };
      if (map[this.role]) return map[this.role];
      if (this.dashboardAccess.finance) return [incomeKpi, netKpi, receivableKpi, payableKpi];
      if (this.dashboardAccess.operations) return [orderKpi, deliveryKpi, receivableKpi, lowStockKpi];
      return [lowStockKpi, lowMaterialKpi, prKpi, receiptKpi];
    },
    get popularProducts() {
      const cutoff = shiftISO(todayISO(), -60);
      const map = {};
      this.orders
        .filter(o => String(o.date || '') >= cutoff && !['cancel','failed'].includes(o.status))
        .forEach(o => (o.items || []).forEach(item => {
          if (item.bonus) return;
          map[item.productId] = (map[item.productId] || 0) + (Number(item.qty) || 0);
        }));
      return Object.keys(map)
        .map(id => ({ name:this.productName(id), qty:map[id], unit:this.product(id).unit || '' }))
        .sort((a, b) => b.qty - a.qty)
        .slice(0, 4);
    },
    get holdingProducts() {
      const map = {};
      this.orders.filter(o => o.status === 'holding').forEach(o => (o.items || []).forEach(item => {
        map[item.productId] = (map[item.productId] || 0) + (Number(item.qty) || 0);
      }));
      return Object.keys(map)
        .map(id => ({ name:this.productName(id), qty:map[id], unit:this.product(id).unit || '' }))
        .sort((a, b) => b.qty - a.qty);
    },
    get recapData() {
      const date = this.dashboardDate;
      const sales = this.role === 'Sales' ? this.currentUser : this.dashboardSales;
      const matchSales = (value) => !sales || sales === 'all' || value === sales;
      if (this.dashRecapTab === 'income') {
        const rows = this.orders.filter(o => (o.schedule || o.date) === date && o.status !== 'cancel' && matchSales(o.sales));
        const total = rows.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
        let cash = 0;
        let transfer = 0;
        let credit = 0;
        rows.forEach(o => {
          const rec = this.receivables.find(r => r.orderId === o.id);
          if (rec) {
            cash += Number(rec.cash) || 0;
            transfer += Number(rec.transfer) || 0;
            credit += Math.max(0, Number(rec.unpaid) || 0);
          } else {
            credit += Number(o.total) || 0;
          }
        });
        return { total, credit, cash, transfer };
      }
      const rows = this.collections.filter(c => c.date === date && matchSales(c.sales));
      const paid = rows.reduce((sum, c) => sum + (Number(c.paid) || 0), 0);
      const unpaid = rows.reduce((sum, c) => sum + (Number(c.unpaid) || 0), 0);
      return { total:paid, credit:unpaid, cash:paid, transfer:0 };
    },
    get todayLabel() { return this.dateLong(todayISO()); },
    get formatOrderCount() { return this.orders.length; },
    get displayOrderCount() { return this.orders.filter(o => !['cancel','failed'].includes(o.status)).length; },
    get displayDeliverySuccess() { return this.deliveries.filter(d => d.status === 'success').length; },
    get displayReturnPending() { return this.returns.filter(r => !['done','rejected','cancelled','return','discard'].includes(r.status)).length; },

    /* ---------- PRICE TYPES ---------- */
    priceTypeById(id) { return (this.priceTypes || []).find(type => type.id === id) || {}; },
    priceTypeName(id) { return this.priceTypeById(id).name || '-'; },
    get sortedPriceTypes() {
      return [...(this.priceTypes || [])].sort((a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0) || String(a.name).localeCompare(String(b.name)));
    },
    get activePriceTypes() { return this.sortedPriceTypes.filter(type => type.status); },
    get defaultPriceType() {
      return this.activePriceTypes.find(type => type.isDefault) || this.activePriceTypes[0] || this.sortedPriceTypes[0] || {};
    },
    get defaultPriceTypeId() { return this.defaultPriceType.id || ''; },
    customerPriceTypeId(customer) {
      if (customer && customer.priceTypeId) return customer.priceTypeId;
      if (customer && customer.priceType === 'out') return 'pt2';
      return this.defaultPriceTypeId || 'pt1';
    },
    productPrice(productOrId, priceTypeId = '') {
      const product = typeof productOrId === 'string' ? this.product(productOrId) : (productOrId || {});
      if (!product || !product.id) return 0;
      const typeId = priceTypeId || this.defaultPriceTypeId;
      const prices = product.prices || {};
      const value = Number(prices[typeId]) || 0;
      if (value > 0) return value;
      const fallback = Number(prices[this.defaultPriceTypeId]) || 0;
      if (fallback > 0) return fallback;
      if (typeId === 'pt2') return Number(product.outSale) || 0;
      return Number(product.inSale) || 0;
    },
    priceFor(p) { return this.productPrice(p, this.customerPriceTypeId(this.selectedCustomer)); },

    saveTaxSettings() {
      const rate = Number(this.taxSettings.ppnRate);
      if (!(rate >= 0) || rate > 100) { this.notify('Rate PPN harus antara 0 dan 100', 'error'); return; }
      this.taxSettings.ppnEnabled = !!this.taxSettings.ppnEnabled;
      this.taxSettings.ppnRate = rate;
      this.persist();
      this.notify('Pengaturan pajak disimpan');
    },

    /* ---------- CUSTOMER ---------- */
    customerSearch: '', customerChannel: '', customerSales: '', customerWeek: '', customerDay: '', customerPrice: '',
    customerModalOpen: false, customerEditId: null,
    customerForm: { name:'', address:'', channel:'Grosir', sales:'Fahri', week:'Genap', day:'Senin', priceTypeId:'', phone:'', description:'', creditMinOrders:3, ppnEnabled:false },
    get filteredCustomers() {
      const q = this.customerSearch.toLowerCase();
      return this.customers.filter(c => {
        if (this.role === 'Sales' && c.sales !== this.currentUser) return false;
        if (q && !(c.name + ' ' + c.code).toLowerCase().includes(q)) return false;
        if (this.customerChannel && c.channel !== this.customerChannel) return false;
        if (this.customerSales && c.sales !== this.customerSales) return false;
        if (this.customerWeek && c.week !== this.customerWeek) return false;
        if (this.customerDay && c.day !== this.customerDay) return false;
        if (this.customerPrice && this.customerPriceTypeId(c) !== this.customerPrice) return false;
        return true;
      });
    },
    openCustomer(c = null) {
      this.customerEditId = c ? c.id : null;
      this.customerForm = c
        ? { name:c.name, address:c.address, channel:c.channel, sales:c.sales, week:c.week, day:c.day, priceTypeId:this.customerPriceTypeId(c), phone:c.phone, description:c.description, creditMinOrders:this.customerCreditMinOrders(c), ppnEnabled:!!c.ppnEnabled }
        : { name:'', address:'', channel:'Grosir', sales:this.role === 'Sales' ? this.currentUser : 'Fahri', week:'Genap', day:'Senin', priceTypeId:this.defaultPriceTypeId, phone:'', description:'', creditMinOrders:3, ppnEnabled:false };
      this.customerModalOpen = true;
    },
    saveCustomer() {
      if (!this.customerForm.name || !this.customerForm.address) { this.notify('Nama dan alamat wajib diisi', 'error'); return; }
      const creditMinOrders = Math.max(0, Number(this.customerForm.creditMinOrders) || 0);
      this.customerForm.creditMinOrders = creditMinOrders;
      this.customerForm.creditStart = creditMinOrders <= 0 ? 'first' : 'after2';
      if (this.customerEditId) {
        const c = this.customers.find(x => x.id === this.customerEditId);
        if (c) Object.assign(c, this.customerForm, { priceType:['pt2','pt3','pt4'].includes(this.customerForm.priceTypeId) ? 'out' : 'in' });
        this.notify('Pelanggan berhasil diperbarui');
      } else {
        this.customers.unshift({
          id:'c' + Date.now(),
          code:nextSimpleCode(this.customers, 'C-'),
          creditBalance:0,
          orderedToday:false,
          lastOrder:todayISO(),
          ...this.customerForm
          , priceType:['pt2','pt3','pt4'].includes(this.customerForm.priceTypeId) ? 'out' : 'in'
        });
        this.notify('Pelanggan baru berhasil ditambahkan');
      }
      this.customerModalOpen = false;
      this.persist();
    },

    /* ---------- PROMO ---------- */
    promoSearch: '', promoModalOpen: false, promoEditId: null,
    promoForm: { name:'', productId:'p1', minAmount:24, early:todayISO(), final:shiftISO(todayISO(), 30), bonusType:'price', discountPrice:5, multiple:false, bonusProductId:'p3', bonusAmount:1, description:'' },
    get filteredPromos() {
      const q = this.promoSearch.toLowerCase();
      return this.promos.filter(p => !q || (p.name + ' ' + p.code + ' ' + this.productName(p.productId)).toLowerCase().includes(q));
    },
    openPromo(p = null) {
      this.promoEditId = p ? p.id : null;
      this.promoForm = p
        ? { name:p.name, productId:p.productId, minAmount:p.minAmount, early:p.early, final:p.final, bonusType:p.bonusType, discountPrice:p.discountPrice, multiple:p.multiple, bonusProductId:p.bonusProductId, bonusAmount:p.bonusAmount, description:p.description }
        : { name:'', productId:'p1', minAmount:24, early:todayISO(), final:shiftISO(todayISO(), 30), bonusType:'price', discountPrice:5, multiple:false, bonusProductId:'p3', bonusAmount:1, description:'' };
      this.promoModalOpen = true;
    },
    savePromo() {
      if (!this.promoForm.name) { this.notify('Nama promo wajib diisi', 'error'); return; }
      const data = {
        ...this.promoForm,
        bonusType:this.promoForm.bonusType,
        discountPrice:this.promoForm.bonusType === 'price' ? Number(this.promoForm.discountPrice) : 0,
        bonusProductId:this.promoForm.bonusType === 'product' ? this.promoForm.bonusProductId : null,
        bonusAmount:this.promoForm.bonusType === 'product' ? Number(this.promoForm.bonusAmount) : 0
      };
      if (this.promoEditId) {
        const promo = this.promos.find(p => p.id === this.promoEditId);
        if (promo) Object.assign(promo, data);
        this.notify('Promo berhasil diperbarui');
      } else {
        this.promos.unshift({ id:'pr' + Date.now(), code:this.nextCode('PR', this.promos), ...data });
        this.notify('Promo baru berhasil ditambahkan');
      }
      this.promoModalOpen = false;
      this.persist();
    },

    /* ---------- PRODUCT (Master Produk) ---------- */
    productTab: 'items', productSearch: '', productStatus: '', productCategory: '', productModalOpen: false, productEditId: null,
    recipePreviewOpen: false, recipePreviewProductId: null, recipePreviewTab: 'prices',
    formPicker: { open:false, kind:'category', target:'product', query:'', top:0, left:0, width:280 },
    productForm: { name:'', categoryId:'cat1', unit:'Krt', cost:0, prices:{}, stock:0, minStock:20, status:true, recipe:[] },
    get filteredProducts() {
      const q = this.productSearch.toLowerCase();
      return this.products.filter(p => {
        if (q && !(p.name + ' ' + p.code).toLowerCase().includes(q)) return false;
        if (this.productStatus && String(p.status) !== this.productStatus) return false;
        if (this.productCategory && p.categoryId !== this.productCategory) return false;
        return true;
      });
    },
    priceTypeSearch: '', priceTypeModalOpen: false, priceTypeEditId: null,
    priceTypeForm: { name:'', description:'', status:true, sortOrder:1 },
    get filteredPriceTypes() {
      const q = String(this.priceTypeSearch || '').toLowerCase();
      return this.sortedPriceTypes.filter(type => !q || (type.code + ' ' + type.name + ' ' + (type.description || '')).toLowerCase().includes(q));
    },
    priceTypeCustomerCount(id) { return (this.customers || []).filter(customer => this.customerPriceTypeId(customer) === id).length; },
    openPriceType(type = null) {
      this.priceTypeEditId = type ? type.id : null;
      this.priceTypeForm = type
        ? { name:type.name, description:type.description || '', status:type.status !== false, sortOrder:Number(type.sortOrder) || 1 }
        : { name:'', description:'', status:true, sortOrder:(this.sortedPriceTypes.length + 1) };
      this.priceTypeModalOpen = true;
    },
    savePriceType() {
      const name = String(this.priceTypeForm.name || '').trim();
      if (!name) { this.notify('Nama tipe harga wajib diisi', 'error'); return; }
      if ((this.priceTypes || []).some(type => type.id !== this.priceTypeEditId && String(type.name).toLowerCase() === name.toLowerCase())) {
        this.notify('Nama tipe harga sudah dipakai', 'error'); return;
      }
      if (this.priceTypeEditId) {
        const type = this.priceTypes.find(item => item.id === this.priceTypeEditId);
        if (!type) return;
        if (type.isDefault && !this.priceTypeForm.status) { this.notify('Tipe default tidak dapat dinonaktifkan', 'error'); return; }
        Object.assign(type, {
          name,
          description:String(this.priceTypeForm.description || '').trim(),
          status:!!this.priceTypeForm.status,
          sortOrder:Math.max(1, Number(this.priceTypeForm.sortOrder) || 1)
        });
        this.notify('Tipe harga diperbarui');
      } else {
        const type = {
          id:'pt' + Date.now(),
          code:nextSimpleCode(this.priceTypes, 'HRG-'),
          name,
          description:String(this.priceTypeForm.description || '').trim(),
          status:this.priceTypeForm.status !== false,
          isDefault:!(this.priceTypes || []).length,
          sortOrder:Math.max(1, Number(this.priceTypeForm.sortOrder) || ((this.priceTypes || []).length + 1))
        };
        this.priceTypes.push(type);
        (this.products || []).forEach(product => {
          product.prices = product.prices || {};
          product.prices[type.id] = Number(product.prices[this.defaultPriceTypeId]) || Number(product.inSale) || 0;
        });
        this.notify('Tipe harga baru ditambahkan; harga produk menyalin tipe default');
      }
      this.priceTypeModalOpen = false;
      this.persist();
    },
    setDefaultPriceType(type) {
      if (!type || !type.id) return;
      (this.priceTypes || []).forEach(item => { item.isDefault = item.id === type.id; if (item.id === type.id) item.status = true; });
      this.persist();
      this.notify('Tipe harga default: ' + type.name);
    },
    togglePriceTypeStatus(type) {
      if (!type || !type.id) return;
      if (type.isDefault && type.status) { this.notify('Tipe default harus tetap aktif', 'error'); return; }
      if (type.status && this.priceTypeCustomerCount(type.id) > 0) { this.notify('Tipe ini masih dipakai pelanggan; pindahkan pelanggan terlebih dahulu', 'error'); return; }
      type.status = !type.status;
      this.persist();
      this.notify('Status tipe harga diperbarui');
    },
    deletePriceType(type) {
      if (!type || !type.id) return;
      if (type.isDefault) { this.notify('Tipe default tidak dapat dihapus', 'error'); return; }
      const used = this.priceTypeCustomerCount(type.id);
      if (used > 0) { this.notify(used + ' pelanggan masih memakai tipe ini', 'error'); return; }
      this.priceTypes = this.priceTypes.filter(item => item.id !== type.id);
      (this.products || []).forEach(product => { if (product.prices) delete product.prices[type.id]; });
      this.persist();
      this.notify('Tipe harga dihapus');
    },
    get productCategories() { return this.categories.filter(c => c.type === 'product'); },
    get materialCategories() { return this.categories.filter(c => c.type === 'material'); },
    categoryName(id) { return (this.categories.find(c => c.id === id) || {}).name || '-'; },
    openProduct(p = null) {
      this.closeFormPicker();
      this.productEditId = p ? p.id : null;
      this.productForm = p
        ? {
            name:p.name, categoryId:p.categoryId || '', unit:p.unit, cost:p.cost,
            prices:this.activePriceTypes.reduce((prices, type) => {
              const fromMap = Number((p.prices || {})[type.id]);
              const legacy = type.isDefault ? Number(p.inSale) : (type.id === 'pt2' ? Number(p.outSale) : Number(p.inSale));
              prices[type.id] = fromMap > 0 ? fromMap : (legacy || 0);
              return prices;
            }, {}),
            stock:p.stock, minStock:p.minStock || 0, status:p.status,
            recipe:this.recipeRows(p.id).map(row => ({
              materialId:row.materialId,
              qtyPerUnit:row.qtyPerUnit,
              materialOpen:false,
              materialSearch:''
            }))
          }
        : { name:'', categoryId:this.productCategories[0]?.id || '', unit:'Krt', cost:0, prices:this.activePriceTypes.reduce((prices, type) => { prices[type.id] = 0; return prices; }, {}), stock:0, minStock:20, status:true, recipe:[] };
      this.productModalOpen = false;
      this.go('product-create');
    },
    recipeRows(productId) {
      return this.recipes.filter(recipe => recipe.productId === productId);
    },
    recipeCount(productId) { return this.recipeRows(productId).length; },
    recipeMaterial(materialId) { return this.materials.find(material => material.id === materialId) || {}; },
    recipeLineSubtotal(row) {
      const material = this.recipeMaterial(row.materialId);
      return (Number(row.qtyPerUnit) || 0) * this.materialBuyPrice(material);
    },
    get recipeEstimatedCost() {
      return (this.productForm.recipe || []).reduce((sum, row) => sum + this.recipeLineSubtotal(row), 0);
    },
    recipeMaterialOptions(index) {
      const row = (this.productForm.recipe || [])[index] || {};
      const selectedElsewhere = (this.productForm.recipe || [])
        .filter((item, itemIndex) => itemIndex !== index)
        .map(item => item.materialId)
        .filter(Boolean);
      const query = String(row.materialSearch || '').toLowerCase();
      return this.materials.filter(material => {
        if (!material.status) return false;
        if ((material.itemType || 'material') === 'tool') return false;
        if (selectedElsewhere.includes(material.id)) return false;
        if (!query) return true;
        return (material.code + ' ' + material.name + ' ' + material.unit).toLowerCase().includes(query);
      });
    },
    selectRecipeMaterial(index, material) {
      const row = (this.productForm.recipe || [])[index];
      if (!row) return;
      row.materialId = material.id;
      row.materialOpen = false;
      row.materialSearch = '';
    },
    addRecipeLine() {
      this.productForm.recipe = this.productForm.recipe || [];
      this.productForm.recipe.push({ materialId:'', qtyPerUnit:1, materialOpen:false, materialSearch:'' });
    },
    removeRecipeLine(index) {
      this.productForm.recipe.splice(index, 1);
    },
    productsUsingMaterial(materialId) {
      const productIds = [...new Set(this.recipes.filter(recipe => recipe.materialId === materialId).map(recipe => recipe.productId))];
      return this.products.filter(product => productIds.includes(product.id));
    },
    openRecipePreview(product) {
      this.recipePreviewProductId = product.id;
      this.recipePreviewTab = 'prices';
      this.recipePreviewOpen = true;
    },
    get recipePreviewProduct() { return this.product(this.recipePreviewProductId) || {}; },
    saveProduct(confirmed = false) {
      if (!this.productForm.name) { this.notify('Nama produk wajib diisi', 'error'); return; }
      const recipeRows = (this.productForm.recipe || []).filter(row => row.materialId);
      const invalidRow = recipeRows.find(row => Number(row.qtyPerUnit) <= 0);
      if (invalidRow) { this.notify('Qty resep harus lebih dari 0', 'error'); return; }
      const duplicate = recipeRows.map(row => row.materialId).find((id, index, list) => list.indexOf(id) !== index);
      if (duplicate) { this.notify('Barang tidak boleh dobel dalam satu resep', 'error'); return; }
      if (!confirmed) {
        this.askSave('save-product', this.productEditId, 'Produk ' + this.productForm.name + ' akan disimpan' + (recipeRows.length ? ' dengan ' + recipeRows.length + ' bahan resep.' : ' tanpa resep.'), 'Simpan');
        return;
      }
      const { recipe, ...base } = this.productForm;
      const defaultId = this.defaultPriceTypeId;
      const existingProduct = this.productEditId ? this.product(this.productEditId) : null;
      const prices = { ...((existingProduct && existingProduct.prices) || {}) };
      this.activePriceTypes.forEach(type => {
        prices[type.id] = Math.max(0, Number((this.productForm.prices || {})[type.id]) || 0);
      });
      if (defaultId && !(prices[defaultId] > 0)) { this.notify('Harga jual tipe default wajib diisi', 'error'); return; }
      Object.keys(prices).forEach(id => { if (!(prices[id] > 0)) prices[id] = prices[defaultId] || 0; });
      const data = {
        ...base,
        prices,
        categoryId:this.productForm.categoryId || null,
        cost:Number(this.productForm.cost),
        inSale:Number(prices[defaultId]) || 0,
        outSale:Number(prices['pt2']) || Number(prices[defaultId]) || 0,
        stock:Number(this.productForm.stock),
        minStock:Number(this.productForm.minStock) || 0,
        status:!!this.productForm.status
      };
      let productId = this.productEditId;
      if (this.productEditId) {
        const prod = this.products.find(p => p.id === this.productEditId);
        if (prod) Object.assign(prod, data);
        this.notify('Produk berhasil diperbarui');
      } else {
        productId = 'p' + Date.now();
        this.products.push({ id:productId, code:nextSimpleCode(this.products, 'ABI-'), ...data });
        this.notify('Produk baru berhasil ditambahkan');
      }
      this.recipes = this.recipes.filter(item => item.productId !== productId);
      recipeRows.forEach((row, index) => {
        this.recipes.push({
          id:'rec' + Date.now() + index,
          productId,
          materialId:row.materialId,
          qtyPerUnit:Number(row.qtyPerUnit) || 0
        });
      });
      this.productModalOpen = false;
      this.persist();
      this.go('products');
    },

    /* ---------- CATEGORY ---------- */
    categorySearch: '', categoryModalOpen: false, categoryEditId: null, categoryType: 'product',
    categoryForm: { name:'', description:'', status:true },
    filteredCategories(type) {
      const q = this.categorySearch.toLowerCase();
      return this.categories.filter(c => c.type === type && (!q || (c.name + ' ' + c.code + ' ' + c.description).toLowerCase().includes(q)));
    },
    categoryOptions(type, query = '') {
      const q = String(query || '').toLowerCase();
      return this.categories.filter(category => category.type === type && category.status
        && (!q || (category.name + ' ' + category.code).toLowerCase().includes(q)));
    },
    addCategoryValue(type, name) {
      const clean = String(name || '').trim();
      if (!clean) { this.notify('Nama kategori wajib diisi', 'error'); return null; }
      const existing = this.categories.find(category => category.type === type && category.name.toLowerCase() === clean.toLowerCase());
      if (existing) {
        if (!existing.status) existing.status = true;
        this.persist();
        return existing;
      }
      const category = {
        id:'cat' + Date.now(),
        code:nextSimpleCode(this.categories, 'KAT-'),
        name:clean,
        type,
        description:'',
        status:true
      };
      this.categories.push(category);
      this.persist();
      this.notify('Kategori ' + clean + ' ditambahkan');
      return category;
    },
    unitOptions(query = '') {
      const q = String(query || '').toLowerCase();
      return this.units.filter(unit => !q || unit.toLowerCase().includes(q));
    },
    addUnitValue(name) {
      const clean = String(name || '').trim();
      if (!clean) { this.notify('Nama satuan wajib diisi', 'error'); return null; }
      const existing = this.units.find(unit => unit.toLowerCase() === clean.toLowerCase());
      if (existing) return existing;
      this.units.push(clean);
      this.persist();
      this.notify('Satuan ' + clean + ' ditambahkan');
      return clean;
    },
    get formPickerOptions() {
      if (this.formPicker.kind === 'category') {
        return this.categoryOptions(this.formPicker.target, this.formPicker.query)
          .map(category => ({ id:category.id, label:category.name, code:category.code }));
      }
      return this.unitOptions(this.formPicker.query)
        .map(unit => ({ id:unit, label:unit, code:'' }));
    },
    formPickerTitle() {
      const targetLabel = this.formPicker.target === 'material' ? 'Barang' : 'Produk';
      return this.formPicker.kind === 'category' ? 'Kategori ' + targetLabel : 'Satuan';
    },
    formPickerAddLabel() {
      const name = String(this.formPicker.query || '').trim();
      const prefix = this.formPicker.kind === 'category' ? 'Tambah kategori ' : 'Tambah satuan ';
      return prefix + '"' + name + '"';
    },
    openFormPicker(kind, target, event) {
      const button = event && event.currentTarget;
      if (!button) return;
      const rect = button.getBoundingClientRect();
      const width = Math.min(Math.max(rect.width, 260), window.innerWidth - 24);
      const left = Math.min(Math.max(12, rect.left), window.innerWidth - width - 12);
      const estimatedHeight = 330;
      const openUp = rect.bottom + estimatedHeight > window.innerHeight;
      const top = openUp ? Math.max(12, rect.top - estimatedHeight - 6) : rect.bottom + 6;
      this.formPicker = { open:true, kind, target, query:'', top, left, width };
    },
    closeFormPicker() {
      this.formPicker.open = false;
    },
    selectFormPickerValue(option) {
      if (!option) return;
      if (this.formPicker.kind === 'category') {
        if (this.formPicker.target === 'material') this.materialForm.categoryId = option.id;
        else this.productForm.categoryId = option.id;
      } else {
        if (this.formPicker.target === 'material') this.materialForm.unit = option.id;
        else this.productForm.unit = option.id;
      }
      this.closeFormPicker();
    },
    addFormPickerValue() {
      const name = String(this.formPicker.query || '').trim();
      if (!name) return;
      if (this.formPicker.kind === 'category') {
        const category = this.addCategoryValue(this.formPicker.target, name);
        if (category) this.selectFormPickerValue({ id:category.id, label:category.name, code:category.code });
      } else {
        const unit = this.addUnitValue(name);
        if (unit) this.selectFormPickerValue({ id:unit, label:unit, code:'' });
      }
    },
    openCategory(type, category = null) {
      this.categoryType = type;
      this.categoryEditId = category ? category.id : null;
      this.categoryForm = category
        ? { name:category.name, description:category.description, status:category.status }
        : { name:'', description:'', status:true };
      this.categoryModalOpen = true;
    },
    saveCategory() {
      if (!this.categoryForm.name) { this.notify('Nama kategori wajib diisi', 'error'); return; }
      const name = this.categoryForm.name.trim();
      const duplicate = this.categories.find(c => c.type === this.categoryType && c.id !== this.categoryEditId && c.name.toLowerCase() === name.toLowerCase());
      if (duplicate) { this.notify('Nama kategori sudah dipakai pada tipe ini', 'error'); return; }
      if (this.categoryEditId) {
        const category = this.categories.find(c => c.id === this.categoryEditId);
        if (category) Object.assign(category, { ...this.categoryForm, name });
        this.notify('Kategori berhasil diperbarui');
      } else {
        this.categories.push({
          id:'cat' + Date.now(),
          code:nextSimpleCode(this.categories, 'KAT-'),
          type:this.categoryType,
          ...this.categoryForm,
          name
        });
        this.notify('Kategori baru berhasil ditambahkan');
      }
      this.categoryModalOpen = false;
      this.persist();
    },
    categoryUsed(id) {
      return this.products.some(p => p.categoryId === id) || this.materials.some(m => m.categoryId === id);
    },
    deleteCategory(category) {
      if (this.categoryUsed(category.id)) {
        this.notify('Kategori masih dipakai produk/barang', 'error');
        return;
      }
      this.askConfirm('delete-category', category.id, 'Hapus kategori?', 'Kategori ' + category.name + ' akan dihapus.');
    },

    /* ---------- MATERIAL (Master Barang) ---------- */
    materialTab: 'items', materialSearch: '', materialStatus: '', materialCategory: '', materialItemType: '',
    materialModalOpen: false, materialEditId: null,
    materialForm: { name:'', itemType:'material', categoryId:'', unit:'Pcs', purchasePrice:0, minStock:0, stock:0, status:true, description:'' },
    get filteredMaterials() {
      const q = this.materialSearch.toLowerCase();
      return this.materials.filter(m => {
        if (q && !(m.name + ' ' + m.code).toLowerCase().includes(q)) return false;
        if (this.materialStatus && String(m.status) !== this.materialStatus) return false;
        if (this.materialCategory && m.categoryId !== this.materialCategory) return false;
        if (this.materialItemType && this.materialItemType !== (m.itemType || 'material')) return false;
        return true;
      });
    },
    material(id) { return this.materials.find(m => m.id === id) || {}; },
    materialName(id) { return (this.materials.find(m => m.id === id) || {}).name || '-'; },
    openMaterial(material = null, forPR = false) {
      if (!forPR) this.prMaterialTargetIndex = null;
      this.closeFormPicker();
      this.materialEditId = material ? material.id : null;
      this.materialForm = material
        ? {
            name:material.name, itemType:material.itemType || 'material', categoryId:material.categoryId || '', unit:material.unit,
            purchasePrice:material.purchasePrice, minStock:material.minStock, stock:material.stock,
            status:material.status, description:material.description || ''
          }
        : {
            name:'', itemType:'material', categoryId:this.materialCategories[0]?.id || '', unit:'Pcs',
            purchasePrice:0, minStock:0, stock:0, status:true, description:''
          };
      this.materialModalOpen = true;
    },
    saveMaterial() {
      if (!this.materialForm.name) { this.notify('Nama barang wajib diisi', 'error'); return; }
      const data = {
        ...this.materialForm,
        itemType:this.materialForm.itemType === 'tool' ? 'tool' : 'material',
        categoryId:this.materialForm.categoryId || null,
        purchasePrice:Number(this.materialForm.purchasePrice) || 0,
        minStock:Number(this.materialForm.minStock) || 0,
        stock:Number(this.materialForm.stock) || 0,
        status:!!this.materialForm.status
      };
      let created = null;
      if (this.materialEditId) {
        const material = this.materials.find(m => m.id === this.materialEditId);
        if (material) {
          const oldStock = Number(material.stock) || 0;
          Object.assign(material, data);
          const diff = (Number(data.stock) || 0) - oldStock;
          if (diff !== 0) {
            this.recordMaterialAdjustment(material, diff, Number(material.avgCost) || Number(data.purchasePrice) || 0, 'Penyesuaian stok manual');
          }
          this.rebuildMaterialCost(material.id);
        }
        this.notify('Barang berhasil diperbarui');
      } else {
        created = { id:'mat' + Date.now(), code:nextSimpleCode(this.materials, 'BRG-'), ...data };
        this.materials.push(created);
        if (Number(created.stock) > 0) {
          this.recordMaterialAdjustment(created, Number(created.stock), created.purchasePrice, 'Stok awal barang');
        }
        this.rebuildMaterialCost(created.id);
        this.notify('Barang baru berhasil ditambahkan');
      }
      if (created && this.prMaterialTargetIndex !== null) {
        const target = this.prMaterialTargetIndex;
        if (target === 'new' || !this.prForm.items[target]) {
          this.prForm.items.push({ materialId:created.id, qty:1, note:'', materialOpen:false, materialSearch:'' });
        } else {
          this.prForm.items[target].materialId = created.id;
          this.prForm.items[target].materialOpen = false;
          this.prForm.items[target].materialSearch = '';
        }
        this.prMaterialTargetIndex = null;
      }
      this.materialModalOpen = false;
      this.persist();
    },
    deleteMaterial(material) {
      const used = this.purchaseRequests.some(pr => (pr.items || []).some(item => item.materialId === material.id))
        || this.purchaseOrders.some(po => (po.items || []).some(item => item.materialId === material.id))
        || this.purchaseReturns.some(pr => (pr.items || []).some(item => item.materialId === material.id))
        || this.recipes.some(recipe => recipe.materialId === material.id);
      if (used) { this.notify('Barang masih dipakai pada transaksi pembelian atau resep produk', 'error'); return; }
      this.askConfirm('delete-material', material.id, 'Hapus barang?', 'Barang ' + material.name + ' akan dihapus.');
    },

    /* ---------- SUPPLIER ---------- */
    supplierSearch: '', supplierStatus: '', supplierModalOpen: false, supplierEditId: null,
    supplierForm: { name:'', contact:'', phone:'', email:'', address:'', paymentScheme:'credit', paymentDays:30, defaultDpAmount:0, paymentTerms:'', status:true, notes:'' },
    get filteredSuppliers() {
      const q = this.supplierSearch.toLowerCase();
      return this.suppliers.filter(supplier => {
        if (q && !(supplier.name + ' ' + supplier.code + ' ' + supplier.contact).toLowerCase().includes(q)) return false;
        if (this.supplierStatus && String(supplier.status) !== this.supplierStatus) return false;
        return true;
      });
    },
    openSupplier(supplier = null) {
      this.supplierEditId = supplier ? supplier.id : null;
      this.supplierForm = supplier
        ? {
            name:supplier.name, contact:supplier.contact, phone:supplier.phone, email:supplier.email,
            address:supplier.address, status:supplier.status, notes:supplier.notes || '',
            paymentScheme:this.supplierPaymentScheme(supplier),
            paymentDays:this.supplierPaymentDays(supplier),
            defaultDpAmount:Number(supplier.defaultDpAmount) || 0,
            paymentTerms:supplier.paymentTerms || ''
          }
        : { name:'', contact:'', phone:'', email:'', address:'', paymentScheme:'credit', paymentDays:30, defaultDpAmount:0, paymentTerms:'', status:true, notes:'' };
      this.supplierModalOpen = true;
    },
    saveSupplier() {
      if (!this.supplierForm.name) { this.notify('Nama supplier wajib diisi', 'error'); return; }
      const scheme = ['credit','dp','full'].includes(this.supplierForm.paymentScheme) ? this.supplierForm.paymentScheme : 'credit';
      if (scheme === 'dp' && Number(this.supplierForm.defaultDpAmount) <= 0) {
        this.notify('Nominal DP default harus lebih dari 0', 'error');
        return;
      }
      this.supplierForm.paymentScheme = scheme;
      this.supplierForm.paymentDays = Math.max(0, Number(this.supplierForm.paymentDays) || 0);
      this.supplierForm.defaultDpAmount = scheme === 'dp' ? (Number(this.supplierForm.defaultDpAmount) || 0) : 0;
      this.supplierForm.paymentTerms = this.paymentTermsLabel(scheme, this.supplierForm.paymentDays, this.supplierForm.defaultDpAmount);
      if (this.supplierEditId) {
        const supplier = this.suppliers.find(s => s.id === this.supplierEditId);
        if (supplier) Object.assign(supplier, this.supplierForm);
        this.notify('Supplier berhasil diperbarui');
      } else {
        this.suppliers.push({ id:'sup' + Date.now(), code:nextSimpleCode(this.suppliers, 'SUP-'), ...this.supplierForm });
        this.notify('Supplier baru berhasil ditambahkan');
      }
      this.supplierModalOpen = false;
      this.persist();
    },
    deleteSupplier(supplier) {
      this.askConfirm('delete-supplier', supplier.id, 'Hapus supplier?', 'Supplier ' + supplier.name + ' akan dihapus.');
    },

    /* ---------- PURCHASE REQUEST ---------- */
    prSearch: '', prStatus: '', prEditId: null, prEditRequester: '', prMaterialTargetIndex: null,
    prDetailOpen: false, prSelectedId: null, prRejectOpen: false, prRejectId: null, prRejectReason: '',
    prForm: { date: todayISO(), purpose:'', items:[{ materialId:'', qty:1, note:'', materialOpen:false, materialSearch:'' }] },
    get filteredPurchaseRequests() {
      const q = this.prSearch.toLowerCase();
      return this.purchaseRequests.filter(pr => {
        if (q && !(pr.code + ' ' + pr.purpose + ' ' + pr.requester).toLowerCase().includes(q)) return false;
        if (this.prStatus && pr.status !== this.prStatus) return false;
        return true;
      });
    },
    get selectedPR() {
      return this.purchaseRequests.find(pr => pr.id === this.prSelectedId) || this.purchaseRequests[0] || {};
    },
    get canApprovePR() { return ['Admin','Manager'].includes(this.role); },
    prAutoApprove(requesterId) {
      if (this.role === 'Manager') return true;
      return this.role === 'Admin' && requesterId === this.currentUserId;
    },
    prAutoApproveNote() { return 'Auto approve ' + (this.role === 'Admin' ? 'Admin' : 'Manager'); },
    prSubmitLabel(pr) {
      if (this.role === 'Manager') return 'Submit & Setujui';
      if (this.role === 'Admin' && pr && pr.requesterId === this.currentUserId) return 'Submit & Setujui';
      return 'Submit';
    },
    get activeMaterials() { return this.materials.filter(m => m.status); },
    get prFormQty() {
      return (this.prForm.items || []).reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
    },
    prStatusBadge(status) {
      return { draft:'badge-slate', submitted:'badge-yellow', approved:'badge-green', processing:'badge-blue', completed:'badge-cyan', rejected:'badge-red', cancelled:'badge-stone' }[status] || 'badge-slate';
    },
    prStatusLabel(status) {
      return { draft:'Draft', submitted:'Belum disetujui', approved:'Disetujui', processing:'Diproses', completed:'Selesai', rejected:'Ditolak', cancelled:'Dibatalkan' }[status] || status;
    },
    startPRCreate() {
      this.prEditId = null;
      this.prEditRequester = this.currentUser;
      this.prForm = { date:todayISO(), purpose:'', items:[{ materialId:'', qty:1, note:'', materialOpen:false, materialSearch:'' }] };
      this.go('purchase-request-create');
    },
    startPREdit(pr) {
      if (!pr) return;
      if (pr.status !== 'draft') { this.notify('Hanya PR draft yang dapat diedit', 'error'); return; }
      if (pr.requesterId !== this.currentUserId && !['Admin','Manager'].includes(this.role)) {
        this.notify('Anda tidak berhak mengedit PR ini', 'error');
        return;
      }
      this.prEditId = pr.id;
      this.prEditRequester = pr.requester;
      this.prForm = {
        date:pr.date,
        purpose:pr.purpose,
        items:(pr.items || []).map(item => ({
          materialId:item.materialId,
          qty:item.qty,
          note:item.note || '',
          materialOpen:false,
          materialSearch:''
        }))
      };
      this.go('purchase-request-create');
    },
    openPR(pr = null) {
      return pr ? this.startPREdit(pr) : this.startPRCreate();
    },
    addPRLine() {
      this.prForm.items.push({ materialId:'', qty:1, note:'', materialOpen:false, materialSearch:'' });
    },
    removePRLine(index) {
      this.prForm.items.splice(index, 1);
      if (!this.prForm.items.length) this.prForm.items.push({ materialId:'', qty:1, note:'', materialOpen:false, materialSearch:'' });
    },
    materialLabel(id) {
      const material = this.materials.find(item => item.id === id);
      return material ? material.code + ' — ' + material.name + ' (' + material.unit + ')' : '';
    },
    materialOptionsFor(index) {
      const item = this.prForm.items[index] || {};
      const selectedElsewhere = this.prForm.items
        .filter((row, rowIndex) => rowIndex !== index)
        .map(row => row.materialId)
        .filter(Boolean);
      const query = String(item.materialSearch || '').toLowerCase();
      return this.activeMaterials.filter(material => {
        if (selectedElsewhere.includes(material.id)) return false;
        if (!query) return true;
        return (material.code + ' ' + material.name + ' ' + material.unit).toLowerCase().includes(query);
      });
    },
    selectPRMaterial(index, material) {
      const item = this.prForm.items[index];
      if (!item) return;
      item.materialId = material.id;
      item.materialOpen = false;
      item.materialSearch = '';
    },
    openMaterialForPR(index = null) {
      if (index !== null && this.prForm.items[index]) this.prForm.items[index].materialOpen = false;
      this.prMaterialTargetIndex = index === null ? 'new' : index;
      this.openMaterial(null, true);
    },
    savePR(submit = false, confirmed = false) {
      if (!this.prForm.purpose.trim()) { this.notify('Keperluan PR wajib diisi', 'error'); return; }
      const items = (this.prForm.items || [])
        .filter(item => item.materialId && Number(item.qty) > 0)
        .map(item => ({ materialId:item.materialId, qty:Number(item.qty), note:item.note || '', orderedQty:0 }));
      if (!items.length) { this.notify('Tambahkan minimal 1 barang dengan qty lebih dari 0', 'error'); return; }
      const duplicates = items.map(item => item.materialId).filter((id, index, list) => list.indexOf(id) !== index);
      if (duplicates.length) { this.notify('Barang yang sama tidak boleh dipilih dua kali', 'error'); return; }
      const invalid = items.find(item => !this.materials.some(m => m.id === item.materialId && m.status));
      if (invalid) { this.notify('Barang tidak aktif atau tidak ditemukan', 'error'); return; }
      const editingPR = this.prEditId ? this.purchaseRequests.find(item => item.id === this.prEditId) : null;
      const autoApprove = submit && this.prAutoApprove(editingPR ? editingPR.requesterId : this.currentUserId);
      if (!confirmed) {
        const totalQty = items.reduce((sum, item) => sum + item.qty, 0);
        const message = submit
          ? (autoApprove ? 'PR akan langsung disetujui karena Anda ' + (this.role === 'Admin' ? 'Admin' : 'Manager') + '.' : 'PR akan diajukan untuk approval Manager.')
          : 'Draft PR akan disimpan.';
        this.askSave(
          'save-pr-form',
          submit ? 'submit' : 'draft',
          message + ' ' + items.length + ' barang • total qty ' + this.fmt(totalQty) + '.',
          submit ? (autoApprove ? 'Submit & Setujui' : 'Submit') : 'Simpan'
        );
        return;
      }
      const now = todayISO();
      if (this.prEditId) {
        const pr = this.purchaseRequests.find(item => item.id === this.prEditId);
        if (!pr || pr.status !== 'draft') { this.notify('PR ini tidak dapat diedit', 'error'); return; }
        pr.date = this.prForm.date || now;
        pr.purpose = this.prForm.purpose.trim();
        pr.items = items;
        if (submit) {
          pr.history.push({ action:'submitted', by:this.currentUser, byRole:this.role, at:now, note:'' });
          if (autoApprove) {
            pr.status = 'approved';
            pr.approvedBy = this.currentUser;
            pr.approvedAt = now;
            pr.history.push({ action:'approved', by:this.currentUser, byRole:this.role, at:now, note:this.prAutoApproveNote() });
          } else {
            pr.status = 'submitted';
          }
        }
        this.notify(submit ? (autoApprove ? 'PR berhasil disubmit dan langsung disetujui' : 'PR berhasil disubmit') : 'Draft PR berhasil diperbarui');
      } else {
        const pr = {
          id:'pr' + Date.now(),
          code:docCode('PR', this.prForm.date || now, nextDocSeq(this.purchaseRequests, 'PR', this.prForm.date || now)),
          date:this.prForm.date || now,
          requesterId:this.currentUserId,
          requester:this.currentUser,
          purpose:this.prForm.purpose.trim(),
          status:submit ? (autoApprove ? 'approved' : 'submitted') : 'draft',
          items,
          approvedBy:autoApprove ? this.currentUser : '',
          approvedAt:autoApprove ? now : '',
          history:submit
            ? [{ action:'submitted', by:this.currentUser, byRole:this.role, at:now, note:'' }, ...(autoApprove ? [{ action:'approved', by:this.currentUser, byRole:this.role, at:now, note:this.prAutoApproveNote() }] : [])]
            : [{ action:'draft', by:this.currentUser, byRole:this.role, at:now, note:'' }],
          rejectReason:''
        };
        this.purchaseRequests.unshift(pr);
        this.prSelectedId = pr.id;
        this.notify(submit ? (autoApprove ? 'PR berhasil disubmit dan langsung disetujui' : 'PR berhasil disubmit') : 'Draft PR berhasil dibuat');
      }
      this.persist();
      this.go('purchase-requests');
    },
    submitPR(pr, confirmed = false) {
      if (pr.status !== 'draft') { this.notify('Hanya PR draft yang dapat diajukan', 'error'); return; }
      if (pr.requesterId !== this.currentUserId && !['Admin','Manager'].includes(this.role)) {
        this.notify('Anda tidak berhak mengajukan PR ini', 'error');
        return;
      }
      const autoApprove = this.prAutoApprove(pr.requesterId);
      if (!confirmed) {
        this.askSave('submit-pr', pr.id, autoApprove
          ? 'PR ' + pr.code + ' akan langsung disetujui karena Anda ' + (this.role === 'Admin' ? 'Admin' : 'Manager') + '.'
          : 'PR ' + pr.code + ' akan diajukan untuk approval Manager.', 'Submit');
        return;
      }
      pr.history = pr.history || [];
      pr.history.push({ action:'submitted', by:this.currentUser, byRole:this.role, at:todayISO(), note:'' });
      if (autoApprove) {
        pr.status = 'approved';
        pr.approvedBy = this.currentUser;
        pr.approvedAt = todayISO();
        pr.history.push({ action:'approved', by:this.currentUser, byRole:this.role, at:todayISO(), note:this.prAutoApproveNote() });
        this.persist();
        this.notify('PR berhasil disubmit dan langsung disetujui');
        return;
      }
      pr.status = 'submitted';
      this.persist();
      this.notify('PR berhasil disubmit');
    },
    viewPR(pr) { this.prSelectedId = pr.id; this.prDetailOpen = true; },
    startPRPreview(pr) {
      if (!pr) return;
      this.prSelectedId = pr.id;
      this.prDetailOpen = false;
      this.go('purchase-request-preview');
    },
    printPR() {
      const styleId = 'pr-print-page-style';
      let style = document.getElementById(styleId);
      if (!style) {
        style = document.createElement('style');
        style.id = styleId;
        style.textContent = '@page { size: A4 portrait; margin: 12mm; }';
        document.head.appendChild(style);
      }
      document.body.classList.add('print-pr');
      window.print();
      setTimeout(() => {
        document.body.classList.remove('print-pr');
        const current = document.getElementById(styleId);
        if (current) current.remove();
      }, 300);
    },
    exportPRPDF() {
      this.notify('Pada dialog print, pilih "Save as PDF" untuk menyimpan file.');
      setTimeout(() => this.printPR(), 120);
    },
    printPO() { return this.printPR(); },
    printBulkInvoice() {
      const styleId = 'bulk-invoice-page-style';
      let style = document.getElementById(styleId);
      if (!style) {
        style = document.createElement('style');
        style.id = styleId;
        style.textContent = '@page { size: A5 landscape; margin: 6mm; }';
        document.head.appendChild(style);
      }
      document.body.classList.add('print-pr', 'print-invoice-a5');
      window.print();
      setTimeout(() => {
        document.body.classList.remove('print-pr', 'print-invoice-a5');
        const current = document.getElementById(styleId);
        if (current) current.remove();
      }, 300);
    },
    exportPOPDF() {
      this.notify('Pada dialog print, pilih "Save as PDF" untuk menyimpan file.');
      setTimeout(() => this.printPR(), 120);
    },
    approvePR(pr) {
      if (!this.canApprovePR) { this.notify('Approval PR hanya dapat dilakukan oleh Admin atau Manager', 'error'); return; }
      if (pr.requesterId === this.currentUserId) { this.notify('Anda tidak dapat menyetujui PR milik sendiri', 'error'); return; }
      if (pr.status !== 'submitted') { this.notify('PR ini tidak dalam status diajukan', 'error'); return; }
      this.askConfirm('approve-pr', pr.id, 'Setujui Purchase Request?', 'Purchase Request ' + pr.code + ' akan disetujui atas nama ' + this.currentUser + '.', false);
    },
    openRejectPR(pr) {
      if (!this.canApprovePR) { this.notify('Approval PR hanya dapat dilakukan oleh Admin atau Manager', 'error'); return; }
      if (pr.requesterId === this.currentUserId) { this.notify('Anda tidak dapat menolak PR milik sendiri', 'error'); return; }
      this.prRejectId = pr.id;
      this.prRejectReason = '';
      this.prRejectOpen = true;
    },
    submitRejectPR() {
      const pr = this.purchaseRequests.find(item => item.id === this.prRejectId);
      if (!pr) return;
      if (!this.prRejectReason.trim()) { this.notify('Alasan penolakan wajib diisi', 'error'); return; }
      pr.status = 'rejected';
      pr.rejectReason = this.prRejectReason.trim();
      pr.history = pr.history || [];
      pr.history.push({ action:'rejected', by:this.currentUser, byRole:this.role, at:todayISO(), note:pr.rejectReason });
      this.prRejectOpen = false;
      this.persist();
      this.notify('PR ditolak');
    },
    cancelPR(pr) {
      if (!['draft','submitted'].includes(pr.status)) { this.notify('PR ini tidak dapat dibatalkan', 'error'); return; }
      if (pr.requesterId !== this.currentUserId && !['Admin','Manager'].includes(this.role)) {
        this.notify('Anda tidak berhak membatalkan PR ini', 'error');
        return;
      }
      this.askConfirm('cancel-pr', pr.id, 'Batalkan PR?', 'PR ' + pr.code + ' akan dibatalkan.', true);
    },

    /* ---------- PURCHASE ORDER ---------- */
    poSearch: '', poStatus: '', poSupplier: '',
    poSelectedId: null, poDetailOpen: false, poRejectOpen: false, poRejectId: null, poRejectReason: '',
    poPaymentOpen: false, poPaymentId: null,
    poPaymentForm: { date:todayISO(), cashAccountId:'acc1', amount:0, note:'', proof:'' },
    poCancelOpen: false, poCancelId: null, poCancelRefund: true,
    poCancelForm: { date:todayISO(), cashAccountId:'acc1', amount:0, note:'' },
    poPriceModalOpen: false, poPriceEditId: null, poPriceRows: [], poPriceNote: '',
    poEditId: null,
    poPrSelectValue: '', poPrPickerOpen: false, poPrPickerPrId: null, poPrPickerRows: [],
    poForm: { date:todayISO(), supplierId:'', prId:'', paymentScheme:'credit', paymentDays:30, dpAmount:0, paymentTerms:'', notes:'', items:[{ materialId:'', qty:1, price:0, include:true, note:'', materialOpen:false, materialSearch:'' }], additionalCosts:[] },
    canvasAdvancePO() {
      const po = {
        id:'pocanvas' + Date.now(),
        code:'PO/2026/11/0901',
        date:todayISO(),
        supplierId:'sup1',
        prId:'',
        prCode:'',
        paymentScheme:'dp',
        paymentDays:30,
        dpAmount:1500000,
        paymentTerms:'30 hari',
        notes:'Contoh PO dengan DP sebelum pengiriman.',
        status:'approved',
        items:[{ materialId:'mat1', qty:1000, price:5000, receivedQty:0, returnedQty:0, note:'' }],
        additionalCosts:[],
        additionalTotal:0,
        subtotal:5000000,
        total:5000000,
        createdBy:'Yanto',
        createdById:'u5',
        approvedBy:'Yanto',
        approvedAt:todayISO(),
        history:[
          { action:'submitted', by:'Yanto', byRole:'Manager', at:todayISO(), note:'' },
          { action:'approved', by:'Yanto', byRole:'Manager', at:todayISO(), note:'Contoh canvas' }
        ],
        rejectReason:''
      };
      this.purchaseOrders.unshift(po);
      return po;
    },
    ensurePurchasePaymentData() {
      if (!Array.isArray(this.accounts)) this.accounts = [];
      if (!Array.isArray(this.poAdvances)) this.poAdvances = [];
      (this.materials || []).forEach(material => {
        if (!['material','tool'].includes(material.itemType)) material.itemType = 'material';
      });
      if (!this.taxSettings || typeof this.taxSettings !== 'object') this.taxSettings = { ppnEnabled:true, ppnRate:11 };
      this.taxSettings.ppnEnabled = this.taxSettings.ppnEnabled !== false;
      this.taxSettings.ppnRate = Math.max(0, Number(this.taxSettings.ppnRate) || 0);
      if (!this.accounts.some(account => account.code === '2-1200')) {
        this.accounts.push({ id:'acc29', code:'2-1200', name:'PPN Keluaran', type:'liability', normalBalance:'credit', parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true, description:'PPN keluaran atas penjualan' });
      }
      const advanceAccount = { id:'acc28', code:'1-1700', name:'Uang Muka Pembelian', type:'asset', normalBalance:'debit', parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true, description:'DP dan pembayaran di awal ke supplier' };
      const existing = this.accounts.find(account => account.code === '1-1700');
      if (!existing) this.accounts.push(advanceAccount);
      else Object.assign(existing, { isSystem:true, isLocked:true, type:'asset', normalBalance:'debit', status:true });
      (this.suppliers || []).forEach(supplier => {
        if (!['credit','dp','full'].includes(supplier.paymentScheme)) {
          supplier.paymentScheme = /cash|lunas|tunai/i.test(supplier.paymentTerms || '') ? 'full' : 'credit';
        }
        if (supplier.paymentDays === undefined) {
          const match = String(supplier.paymentTerms || '').match(/(\d+)/);
          supplier.paymentDays = match ? Number(match[1]) : 30;
        }
        supplier.defaultDpAmount = Number(supplier.defaultDpAmount) || 0;
        if (!supplier.paymentTerms) supplier.paymentTerms = this.paymentTermsLabel(supplier.paymentScheme, supplier.paymentDays, supplier.defaultDpAmount);
      });
      (this.purchaseOrders || []).forEach(po => {
        if (!['credit','dp','full'].includes(po.paymentScheme)) po.paymentScheme = 'credit';
        if (po.paymentDays === undefined) {
          const match = String(po.paymentTerms || '').match(/(\d+)/);
          po.paymentDays = match ? Number(match[1]) : 0;
        }
        po.dpAmount = Number(po.dpAmount) || 0;
        (po.items || []).forEach(item => { item.note = item.note || ''; });
        if (!po.paymentTerms) po.paymentTerms = this.paymentTermsLabel(po.paymentScheme, po.paymentDays, po.dpAmount);
      });
      (this.payables || []).forEach(payable => { payable.advanceApplied = Number(payable.advanceApplied) || 0; });
      this.poAdvances.forEach(advance => {
        advance.amount = Number(advance.amount) || 0;
        advance.applied = Number(advance.applied) || 0;
        advance.refunded = Number(advance.refunded) || 0;
        advance.remaining = advance.remaining === undefined ? Math.max(0, advance.amount - advance.applied - advance.refunded) : Math.max(0, Number(advance.remaining) || 0);
        advance.status = advance.status || (advance.remaining > 0 ? 'open' : 'applied');
        advance.history = advance.history || [];
        advance.refunds = advance.refunds || [];
      });
    },
    paymentSchemeLabel(scheme) { return { credit:'Tempo', dp:'Uang Muka (DP)', full:'Lunas di Awal' }[scheme] || 'Tempo'; },
    paymentTermsLabel(scheme, days) {
      if (scheme === 'full') return 'Lunas di Awal';
      return (Number(days) || 0) + ' hari';
    },
    supplierPaymentScheme(supplier) {
      if (supplier && ['credit','dp','full'].includes(supplier.paymentScheme)) return supplier.paymentScheme;
      return /cash|lunas|tunai/i.test((supplier && supplier.paymentTerms) || '') ? 'full' : 'credit';
    },
    supplierPaymentDays(supplier) {
      if (supplier && supplier.paymentDays !== undefined) return Number(supplier.paymentDays) || 0;
      const match = String((supplier && supplier.paymentTerms) || '').match(/(\d+)/);
      return match ? Number(match[1]) : 30;
    },
    supplierPaymentLabel(supplier) {
      const scheme = this.supplierPaymentScheme(supplier);
      if (scheme === 'full') return 'Lunas di Awal';
      if (scheme === 'dp') return 'Uang Muka ' + this.rp2(supplier.defaultDpAmount || 0);
      return 'Tempo ' + this.supplierPaymentDays(supplier) + ' hari';
    },
    poPaymentScheme(po) {
      return po && ['credit','dp','full'].includes(po.paymentScheme) ? po.paymentScheme : 'credit';
    },
    poItemProgress(po) {
      const items = ((po && po.items) || []).filter(item => item.materialId);
      const total = items.length;
      const done = items.filter(item => Number(item.qty) > 0 && Number(item.receivedQty || 0) >= Number(item.qty)).length;
      return { done, total, pct: total > 0 ? Math.round(done / total * 100) : 0, complete: total > 0 && done >= total };
    },
    poPaymentDays(po) {
      if (po && po.paymentDays !== undefined) return Number(po.paymentDays) || 0;
      const match = String((po && po.paymentTerms) || '').match(/(\d+)/);
      return match ? Number(match[1]) : 0;
    },
    poPaymentTarget(po) {
      const scheme = this.poPaymentScheme(po);
      if (scheme === 'full') return Number(po.total) || 0;
      if (scheme === 'dp') return Math.min(Number(po.dpAmount) || 0, Number(po.total) || 0);
      return 0;
    },
    poAdvancePaid(po) {
      if (!po) return 0;
      return (this.poAdvances || [])
        .filter(advance => advance.poId === po.id)
        .reduce((sum, advance) => sum + (Number(advance.amount) || 0), 0);
    },
    poAdvanceRemaining(po) {
      if (!po) return 0;
      return (this.poAdvances || [])
        .filter(advance => advance.poId === po.id)
        .reduce((sum, advance) => sum + (Number(advance.remaining) || 0), 0);
    },
    poPaymentRemaining(po) {
      return Math.max(0, this.poPaymentTarget(po) - this.poAdvancePaid(po));
    },
    poPaymentStatus(po) {
      if (this.poPaymentScheme(po) === 'credit') return 'credit';
      const target = this.poPaymentTarget(po);
      const paid = this.poAdvancePaid(po);
      if (paid <= 0.005) return 'waiting';
      if (target > 0 && paid + 0.005 >= target) return 'paid';
      return 'partial';
    },
    poPaymentStatusLabel(po) {
      const scheme = this.poPaymentScheme(po);
      const status = this.poPaymentStatus(po);
      if (status === 'credit') return 'Tempo';
      if (status === 'waiting') return scheme === 'full' ? 'Menunggu Lunas' : 'Menunggu Uang Muka';
      if (status === 'paid') return scheme === 'full' ? 'Lunas di Awal' : 'Uang Muka Lunas';
      return scheme === 'full' ? 'Dibayar Sebagian' : 'Uang Muka Sebagian';
    },
    poPaymentStatusBadge(po) {
      return { credit:'badge-slate', waiting:'badge-yellow', partial:'badge-blue', paid:'badge-green' }[this.poPaymentStatus(po)] || 'badge-slate';
    },
    poPaymentButtonLabel(po) {
      return this.poPaymentScheme(po) === 'full' ? 'Bayar Lunas di Awal' : 'Bayar DP';
    },
    poCanPay(po) {
      if (!po) return false;
      if (this.poPaymentScheme(po) === 'credit') return false;
      if (!['approved','sent'].includes(po.status)) return false;
      return this.poAdvancePaid(po) + 0.005 < this.poPaymentTarget(po);
    },
    poLogisticsReady(po) {
      if (!po || !['approved','sent','partially_received'].includes(po.status)) return false;
      if (this.poPaymentScheme(po) === 'credit') return true;
      return this.poPaymentStatus(po) === 'paid';
    },
    poAwaitingPaymentForDelivery(po) {
      if (!po) return false;
      if (!['approved','sent','partially_received'].includes(po.status)) return false;
      if (this.poPaymentScheme(po) === 'credit') return false;
      return this.poPaymentStatus(po) !== 'paid';
    },
    get payableAdvanceRows() {
      return (this.poAdvances || []).slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || String(b.code || '').localeCompare(String(a.code || '')));
    },
    payableAdvanceBadge(status) {
      return { open:'badge-blue', applied:'badge-green', refunded:'badge-stone' }[status] || 'badge-slate';
    },
    payableAdvanceLabel(status) {
      return { open:'Belum terpakai', applied:'Terpakai', refunded:'Dikembalikan' }[status] || status;
    },
    get payableAdvanceTotal() { return this.payableAdvanceRows.reduce((sum, row) => sum + Math.max(0, (Number(row.amount) || 0) - (Number(row.refunded) || 0)), 0); },
    get filteredPurchaseOrders() {
      const q = this.poSearch.toLowerCase();
      return this.purchaseOrders.filter(po => {
        const supplier = this.suppliers.find(s => s.id === po.supplierId) || {};
        if (q && !(po.code + ' ' + (po.prCode || '') + ' ' + (supplier.name || '')).toLowerCase().includes(q)) return false;
        if (this.poStatus && po.status !== this.poStatus) return false;
        if (this.poSupplier && po.supplierId !== this.poSupplier) return false;
        return true;
      });
    },
    get selectedPO() {
      return this.purchaseOrders.find(po => po.id === this.poSelectedId) || this.purchaseOrders[0] || {};
    },
    get poSourcePR() {
      return this.purchaseRequests.find(pr => pr.id === this.poForm.prId) || null;
    },
    get poPrOptions() {
      const list = (this.purchaseRequests || [])
        .filter(pr => ['approved','processing'].includes(pr.status) && this.prHasRemaining(pr, this.poEditId))
        .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || String(b.code || '').localeCompare(String(a.code || '')));
      if (this.poForm.prId && !list.some(pr => pr.id === this.poForm.prId)) {
        const current = (this.purchaseRequests || []).find(pr => pr.id === this.poForm.prId);
        if (current) list.unshift(current);
      }
      return list;
    },
    get poPrPickerPr() {
      return (this.purchaseRequests || []).find(pr => pr.id === this.poPrPickerPrId) || null;
    },
    get poPrPickerSelected() {
      return (this.poPrPickerRows || []).filter(row => row.include && Number(row.qty) > 0);
    },
    get poPrPickerSelectedQty() {
      return this.poPrPickerSelected.reduce((sum, row) => sum + (Number(row.qty) || 0), 0);
    },
    get poPrPickerAllChecked() {
      const rows = (this.poPrPickerRows || []).filter(row => row.remaining > 0);
      return rows.length > 0 && rows.every(row => row.include);
    },
    get canApprovePO() { return this.role === 'Manager'; },
    get canEditPoPrice() { return ['Manager','Admin'].includes(this.role); },
    poPriceEditable(po) {
      if (!po || !po.id) return false;
      if (['cancelled','rejected','closed'].includes(po.status)) return false;
      if ((po.items || []).some(item => Number(item.receivedQty || 0) > 0)) return false;
      if ((this.receipts || []).some(receipt => receipt.poId === po.id && receipt.status === 'posted')) return false;
      return true;
    },
    get poPriceRowsTotal() {
      return (this.poPriceRows || []).reduce((sum, row) => sum + (Number(row.qty) || 0) * (Number(row.price) || 0), 0);
    },
    get poPriceEditPO() {
      return (this.purchaseOrders || []).find(po => po.id === this.poPriceEditId) || {};
    },
    get poSubtotal() {
      return (this.poForm.items || [])
        .filter(item => item.include !== false)
        .reduce((sum, item) => sum + (Number(item.qty) || 0) * (Number(item.price) || 0), 0);
    },
    get poFormQty() {
      return (this.poForm.items || [])
        .filter(item => item.include !== false)
        .reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
    },
    get poPrSummary() {
      const pr = this.poSourcePR;
      if (!pr) return null;
      const remainingRows = (pr.items || []).filter(item => this.prItemRemainingQty(pr, item.materialId, this.poEditId) > 0);
      const included = (this.poForm.items || []).filter(item => item.include !== false && item.materialId);
      const includedQty = included.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
      const remainingQty = remainingRows.reduce((sum, item) => sum + this.prItemRemainingQty(pr, item.materialId, this.poEditId), 0);
      return {
        totalCount: remainingRows.length,
        includedCount: included.length,
        includedQty,
        remainingQty,
        afterQty: Math.max(0, remainingQty - includedQty)
      };
    },
    onPoPrSelect() {
      const value = this.poPrSelectValue || '';
      if (!value) {
        const hadPr = !!this.poForm.prId;
        this.poForm.prId = '';
        this.poForm.items = [{ materialId:'', qty:1, price:0, include:true, materialOpen:false, materialSearch:'' }];
        this.poPrPickerOpen = false;
        this.poPrPickerPrId = null;
        this.poPrPickerRows = [];
        if (hadPr) this.notify('Referensi PR dihapus. PO menjadi PO manual.');
        return;
      }
      if (this.poEditId && value !== this.poForm.prId) {
        this.poPrSelectValue = this.poForm.prId || '';
        this.notify('Referensi PR tidak dapat diubah saat edit draft', 'error');
        return;
      }
      this.openPoPrPicker(value);
    },
    openPoPrPicker(prId) {
      const pr = (this.purchaseRequests || []).find(item => item.id === prId);
      if (!pr) { this.poPrSelectValue = this.poForm.prId || ''; return; }
      const excludeId = this.poEditId || null;
      const samePr = this.poForm.prId === pr.id;
      const currentItems = samePr ? (this.poForm.items || []) : [];
      const rows = (pr.items || []).map(item => {
        const prQty = Number(item.qty) || 0;
        const allocated = this.prItemAllocatedQty(pr, item.materialId, excludeId);
        const remaining = Math.max(0, prQty - allocated);
        const current = currentItems.find(row => row.materialId === item.materialId);
        return {
          materialId:item.materialId,
          prQty,
          allocated,
          remaining,
          include: current ? remaining > 0 : (!samePr && remaining > 0),
          qty: current ? (Number(current.qty) || 0) : remaining,
          price: current ? (Number(current.price) || 0) : this.materialBuyPrice(item.materialId)
        };
      }).filter(row => row.remaining > 0 || currentItems.some(current => current.materialId === row.materialId));
      if (!rows.length) {
        this.notify('Semua qty PR sudah dialokasikan ke PO', 'error');
        this.poPrSelectValue = this.poForm.prId || '';
        return;
      }
      this.poPrPickerPrId = pr.id;
      this.poPrPickerRows = rows;
      this.poPrPickerOpen = true;
    },
    cancelPoPrPicker() {
      this.poPrPickerOpen = false;
      this.poPrPickerPrId = null;
      this.poPrPickerRows = [];
      this.poPrSelectValue = this.poForm.prId || '';
    },
    setAllPoPrPicker(include) {
      (this.poPrPickerRows || []).forEach(row => {
        if (row.remaining > 0) row.include = !!include;
      });
    },
    confirmPoPrPicker() {
      const pr = (this.purchaseRequests || []).find(item => item.id === this.poPrPickerPrId);
      if (!pr) return;
      const selected = (this.poPrPickerRows || []).filter(row => row.include && Number(row.qty) > 0);
      if (!selected.length) { this.notify('Pilih minimal 1 barang untuk PO ini', 'error'); return; }
      for (const row of selected) {
        if (Number(row.qty) > row.remaining + 0.0001) {
          this.notify('Qty ' + this.materialName(row.materialId) + ' melebihi sisa PR', 'error');
          return;
        }
      }
      this.poForm.prId = pr.id;
      this.poForm.items = selected.map(row => ({
        materialId:row.materialId,
        qty:Number(row.qty) || 0,
        price:Number(row.price) || this.materialBuyPrice(row.materialId),
        include:true,
        note:'',
        materialOpen:false,
        materialSearch:''
      }));
      this.poPrSelectValue = pr.id;
      this.poPrPickerOpen = false;
      this.poPrPickerPrId = null;
      this.poPrPickerRows = [];
      this.notify('Barang dari ' + pr.code + ' berhasil dimuat ke PO');
    },
    get activeSuppliers() { return this.suppliers.filter(supplier => supplier.status); },
    supplierName(id) { return (this.suppliers.find(s => s.id === id) || {}).name || '-'; },
    poTotal(poId) { const po = this.purchaseOrders.find(item => item.id === poId); return Number(po?.total) || 0; },
    poStatusBadge(status) {
      return { draft:'badge-slate', pending_approval:'badge-yellow', approved:'badge-green', sent:'badge-blue', partially_received:'badge-cyan', fully_received:'badge-green', closed:'badge-stone', rejected:'badge-red', cancelled:'badge-red' }[status] || 'badge-slate';
    },
    poStatusLabel(status) {
      return { draft:'Draft', pending_approval:'Belum disetujui', approved:'Disetujui', sent:'Dikirim', partially_received:'Diterima sebagian', fully_received:'Diterima penuh', closed:'Ditutup', rejected:'Ditolak', cancelled:'Dibatalkan' }[status] || status;
    },
    poLineSubtotal(item) { return (Number(item.qty) || 0) * (Number(item.price) || 0); },
    poAdditionalSubtotal(row) { return (Number(row.amount) || 0) * (Number(row.qty) || 0); },
    get poAdditionalTotal() {
      return (this.poForm.additionalCosts || []).reduce((sum, row) => sum + this.poAdditionalSubtotal(row), 0);
    },
    get poGrandTotal() { return this.poSubtotal + this.poAdditionalTotal; },
    addPOAdditionalCost() {
      this.poForm.additionalCosts = this.poForm.additionalCosts || [];
      this.poForm.additionalCosts.push({ description:'', amount:0, qty:1 });
    },
    removePOAdditionalCost(index) {
      this.poForm.additionalCosts.splice(index, 1);
    },
    poMaterialOptionsFor(index) {
      const item = this.poForm.items[index] || {};
      const selectedElsewhere = this.poForm.items
        .filter((row, rowIndex) => rowIndex !== index)
        .map(row => row.materialId)
        .filter(Boolean);
      const query = String(item.materialSearch || '').toLowerCase();
      const source = this.poSourcePR;
      const allowed = source
        ? (source.items || []).filter(prItem => this.prItemRemainingQty(source, prItem.materialId, this.poEditId) > 0).map(prItem => prItem.materialId)
        : null;
      return this.activeMaterials.filter(material => {
        if (allowed && !allowed.includes(material.id)) return false;
        if (selectedElsewhere.includes(material.id)) return false;
        if (!query) return true;
        return (material.code + ' ' + material.name + ' ' + material.unit).toLowerCase().includes(query);
      });
    },
    poMaterialMaxQty(index) {
      const item = this.poForm.items[index] || {};
      const source = this.poSourcePR;
      if (!source || !item.materialId) return null;
      const prItem = (source.items || []).find(row => row.materialId === item.materialId);
      if (!prItem) return 0;
      return this.prItemRemainingQty(source, item.materialId, this.poEditId);
    },
    selectPOMaterial(index, material) {
      const item = this.poForm.items[index];
      if (!item) return;
      item.materialId = material.id;
      item.price = this.materialBuyPrice(material);
      item.materialOpen = false;
      item.materialSearch = '';
    },
    addPOLine() {
      this.poForm.items.push({ materialId:'', qty:1, price:0, include:true, note:'', materialOpen:false, materialSearch:'' });
    },
    removePOLine(index) {
      this.poForm.items.splice(index, 1);
      if (!this.poForm.items.length) this.poForm.items.push({ materialId:'', qty:1, price:0, include:true, materialOpen:false, materialSearch:'' });
    },
    onPOSupplierChange() {
      const supplier = this.suppliers.find(s => s.id === this.poForm.supplierId);
      if (!supplier) return;
      this.poForm.paymentScheme = this.supplierPaymentScheme(supplier);
      this.poForm.paymentDays = this.supplierPaymentDays(supplier);
      this.poForm.dpAmount = Number(supplier.defaultDpAmount) || 0;
      this.poForm.paymentTerms = this.paymentTermsLabel(this.poForm.paymentScheme, this.poForm.paymentDays, this.poForm.dpAmount);
    },
    openPOCreate(pr = null) {
      if (pr) {
        if (!['approved','processing'].includes(pr.status)) {
          this.notify('PO hanya dapat dibuat dari PR yang disetujui dan belum selesai', 'error');
          return;
        }
        const items = (pr.items || [])
          .map(item => ({ item, remaining:this.prItemRemainingQty(pr, item.materialId) }))
          .filter(row => row.remaining > 0)
          .map(row => ({
            materialId:row.item.materialId,
            qty:row.remaining,
            price:this.materialBuyPrice(row.item.materialId),
            include:true,
            note:'',
            materialOpen:false,
            materialSearch:''
          }));
        if (!items.length) { this.notify('Semua qty PR sudah dialokasikan ke PO', 'error'); return; }
        const supplier = this.activeSuppliers[0];
        this.poEditId = null;
        this.poPrSelectValue = pr.id;
        this.poPrPickerOpen = false;
        this.poForm = {
          date:todayISO(),
          supplierId:supplier ? supplier.id : '',
          prId:pr.id,
          paymentScheme:supplier ? this.supplierPaymentScheme(supplier) : 'credit',
          paymentDays:supplier ? this.supplierPaymentDays(supplier) : 30,
          dpAmount:supplier ? (Number(supplier.defaultDpAmount) || 0) : 0,
          paymentTerms:supplier ? supplier.paymentTerms : '',
          notes:'',
          items,
          additionalCosts:[]
        };
        this.go('purchase-order-create');
        this.openPoPrPicker(pr.id);
        return;
      }
      const supplier = this.activeSuppliers[0];
      this.poEditId = null;
      this.poPrSelectValue = '';
      this.poPrPickerOpen = false;
      this.poForm = {
        date:todayISO(),
        supplierId:supplier ? supplier.id : '',
        prId:'',
        paymentScheme:supplier ? this.supplierPaymentScheme(supplier) : 'credit',
        paymentDays:supplier ? this.supplierPaymentDays(supplier) : 30,
        dpAmount:supplier ? (Number(supplier.defaultDpAmount) || 0) : 0,
        paymentTerms:supplier ? supplier.paymentTerms : '',
        notes:'',
        items:[{ materialId:'', qty:1, price:0, include:true, note:'', materialOpen:false, materialSearch:'' }],
        additionalCosts:[]
      };
      this.go('purchase-order-create');
    },
    startPOEdit(po) {
      if (!po || po.status !== 'draft') { this.notify('Hanya PO draft yang dapat diedit', 'error'); return; }
      this.poEditId = po.id;
      this.poPrSelectValue = po.prId || '';
      this.poPrPickerOpen = false;
      this.poForm = {
        date:po.date,
        supplierId:po.supplierId,
        prId:po.prId || '',
        paymentScheme:this.poPaymentScheme(po),
        paymentDays:this.poPaymentDays(po),
        dpAmount:Number(po.dpAmount) || 0,
        paymentTerms:po.paymentTerms || '',
        notes:po.notes || '',
        items:(po.items || []).map(item => ({
          materialId:item.materialId,
          qty:item.qty,
          price:item.price,
          include:true,
          note:item.note || '',
          materialOpen:false,
          materialSearch:''
        })),
        additionalCosts:(po.additionalCosts || []).map(row => ({ description:row.description || '', amount:Number(row.amount) || 0, qty:Number(row.qty) || 1 }))
      };
      this.go('purchase-order-create');
    },
    openPoPriceEdit(po) {
      if (!this.canEditPoPrice) { this.notify('Hanya Manager atau Admin yang dapat mengubah harga PO', 'error'); return; }
      if (this.poAdvancePaid(po) > 0) { this.notify('Harga PO tidak dapat diubah karena sudah ada pembayaran DP / Lunas di Awal', 'error'); return; }
      if (!this.poPriceEditable(po)) { this.notify('Harga PO tidak dapat diubah karena barang sudah diterima', 'error'); return; }
      this.poPriceEditId = po.id;
      this.poPriceRows = (po.items || []).map(item => ({
        materialId:item.materialId,
        qty:Number(item.qty) || 0,
        oldPrice:Number(item.price) || 0,
        price:Number(item.price) || 0
      }));
      this.poPriceNote = '';
      this.poPriceModalOpen = true;
    },
    savePoPriceEdit() {
      const po = this.purchaseOrders.find(item => item.id === this.poPriceEditId);
      if (!po || !this.canEditPoPrice) return;
      if (this.poAdvancePaid(po) > 0) { this.notify('Harga PO tidak dapat diubah karena sudah ada pembayaran DP / Lunas di Awal', 'error'); return; }
      if (!this.poPriceEditable(po)) { this.notify('Harga PO tidak dapat diubah karena barang sudah diterima', 'error'); return; }
      const invalid = (this.poPriceRows || []).find(row => Number(row.price) < 0);
      if (invalid) { this.notify('Harga tidak boleh negatif', 'error'); return; }
      const changed = (this.poPriceRows || []).some(row => Number(row.price) !== Number(row.oldPrice));
      if (!changed) { this.notify('Belum ada perubahan harga', 'error'); return; }
      (po.items || []).forEach(item => {
        const row = (this.poPriceRows || []).find(candidate => candidate.materialId === item.materialId);
        if (row) item.price = Number(row.price) || 0;
      });
      po.subtotal = (po.items || []).reduce((sum, item) => sum + (Number(item.qty) || 0) * (Number(item.price) || 0), 0);
      po.total = po.subtotal + (Number(po.additionalTotal) || 0);
      po.history = po.history || [];
      po.history.unshift({
        action:'price-edit', by:this.currentUser, byRole:this.role, at:todayISO(),
        note:this.poPriceNote ? String(this.poPriceNote).trim() : 'Harga PO diperbarui'
      });
      let reopened = false;
      if (this.role === 'Admin' && ['approved','sent'].includes(po.status)) {
        const pr = po.prId ? (this.purchaseRequests || []).find(item => item.id === po.prId) : null;
        if (pr) {
          (po.items || []).forEach(poItem => {
            const prItem = (pr.items || []).find(item => item.materialId === poItem.materialId);
            if (prItem) prItem.orderedQty = Math.max(0, Number(prItem.orderedQty || 0) - (Number(poItem.qty) || 0));
          });
          this.updatePRStatus(pr);
        }
        po.status = 'pending_approval';
        po.approvedBy = '';
        po.approvedAt = '';
        po.rejectReason = '';
        reopened = true;
        po.history.unshift({
          action:'price-edit-reopen', by:this.currentUser, byRole:this.role, at:todayISO(),
          note:'Perubahan harga oleh Admin memerlukan persetujuan ulang Manager'
        });
      }
      this.poPriceModalOpen = false;
      this.poPriceEditId = null;
      this.poPriceRows = [];
      this.poPriceNote = '';
      this.persist();
      this.notify(reopened ? 'Harga diperbarui dan PO menunggu persetujuan ulang' : 'Harga PO berhasil diperbarui');
    },
    poValidationError(items) {
      if (!this.poForm.supplierId) return 'Supplier wajib dipilih';
      const rows = (items || []).filter(item => item.materialId && Number(item.qty) > 0);
      if (!rows.length) return this.poForm.prId ? 'Pilih minimal 1 barang untuk PO ini' : 'Tambahkan minimal 1 barang dengan qty lebih dari 0';
      const duplicates = rows.map(item => item.materialId).filter((id, index, list) => list.indexOf(id) !== index);
      if (duplicates.length) return 'Barang yang sama tidak boleh dipilih dua kali';
      for (const item of rows) {
        const material = this.materials.find(m => m.id === item.materialId);
        if (!material || !material.status) return 'Barang tidak aktif atau tidak ditemukan';
        if (Number(item.price) < 0) return 'Harga tidak boleh negatif';
      }
      const pr = this.poForm.prId ? this.purchaseRequests.find(item => item.id === this.poForm.prId) : null;
      if (this.poForm.prId && !pr) return 'PR sumber tidak ditemukan';
      if (pr) {
        for (const item of rows) {
          const prItem = (pr.items || []).find(row => row.materialId === item.materialId);
          if (!prItem) return 'Barang tidak ada pada PR sumber';
          if (Number(item.qty) > this.prItemRemainingQty(pr, item.materialId, this.poEditId)) {
            return 'Qty ' + this.materialName(item.materialId) + ' melebihi sisa PR';
          }
        }
      }
      const additionalRows = (this.poForm.additionalCosts || []).filter(row => String(row.description || '').trim() || Number(row.amount) > 0);
      for (const row of additionalRows) {
        if (!String(row.description || '').trim()) return 'Keterangan biaya tambahan wajib diisi';
        if (Number(row.amount) <= 0) return 'Nominal biaya tambahan harus lebih dari 0';
        if (Number(row.qty) <= 0) return 'Qty biaya tambahan harus lebih dari 0';
      }
      const scheme = this.poForm.paymentScheme || 'credit';
      if (!['credit','dp','full'].includes(scheme)) return 'Skema pembayaran tidak valid';
      const total = rows.reduce((sum, item) => sum + (Number(item.qty) || 0) * (Number(item.price) || 0), 0)
        + additionalRows.reduce((sum, row) => sum + (Number(row.amount) || 0) * (Number(row.qty) || 0), 0);
      if (scheme === 'dp') {
        const dpAmount = Number(this.poForm.dpAmount) || 0;
        if (dpAmount <= 0) return 'Nominal DP harus lebih dari 0';
        if (dpAmount >= total - 0.005) return 'Nominal DP harus lebih kecil dari total PO. Gunakan Lunas di Awal untuk pembayaran penuh.';
      }
      return null;
    },
    savePO(submit = false, confirmed = false) {
      const items = (this.poForm.items || [])
        .filter(item => item.include !== false && item.materialId && Number(item.qty) > 0)
        .map(item => ({
          materialId:item.materialId,
          qty:Number(item.qty),
          price:Number(item.price) || 0,
          receivedQty:0,
          returnedQty:0,
          note:String(item.note || '').trim()
        }));
      const error = this.poValidationError(items);
      if (error) { this.notify(error, 'error'); return; }
      const materialTotal = items.reduce((sum, item) => sum + item.qty * item.price, 0);
      const additionalCosts = (this.poForm.additionalCosts || [])
        .filter(row => String(row.description || '').trim() || Number(row.amount) > 0)
        .map(row => ({
          description:String(row.description || '').trim(),
          amount:Number(row.amount) || 0,
          qty:Number(row.qty) || 0,
          subtotal:this.poAdditionalSubtotal(row)
        }));
      const additionalTotal = additionalCosts.reduce((sum, row) => sum + row.subtotal, 0);
      const total = materialTotal + additionalTotal;
      const paymentScheme = ['credit','dp','full'].includes(this.poForm.paymentScheme) ? this.poForm.paymentScheme : 'credit';
      const paymentDays = Math.max(0, Number(this.poForm.paymentDays) || 0);
      const dpAmount = paymentScheme === 'dp' ? Math.min(Number(this.poForm.dpAmount) || 0, total) : 0;
      const paymentTerms = this.paymentTermsLabel(paymentScheme, paymentDays, dpAmount);
      const autoApprove = submit && this.role === 'Manager';
      if (autoApprove) {
        const approvalError = this.poApprovalError({ items, prId:this.poForm.prId || '' });
        if (approvalError) { this.notify(approvalError, 'error'); return; }
      }
      if (!confirmed) {
        const message = submit
          ? (autoApprove ? 'PO akan langsung disetujui karena Anda Manager.' : 'PO akan disubmit untuk approval Manager.')
          : 'Draft PO akan disimpan.';
        this.askSave(
          'save-po-form',
          submit ? 'submit' : 'draft',
          message + ' ' + this.supplierName(this.poForm.supplierId) + ' • ' + items.length + ' barang • total ' + this.rp(total) + '.',
          submit ? (autoApprove ? 'Submit & Setujui' : 'Submit') : 'Simpan'
        );
        return;
      }
      const now = todayISO();
      if (this.poEditId) {
        const po = this.purchaseOrders.find(item => item.id === this.poEditId);
        if (!po || po.status !== 'draft') { this.notify('PO ini tidak dapat diedit', 'error'); return; }
        po.date = this.poForm.date || now;
        po.supplierId = this.poForm.supplierId;
        po.prId = this.poForm.prId || '';
        po.prCode = po.prId ? (this.purchaseRequests.find(pr => pr.id === po.prId) || {}).code || '' : '';
        po.paymentScheme = paymentScheme;
        po.paymentDays = paymentDays;
        po.dpAmount = dpAmount;
        po.paymentTerms = paymentTerms;
        po.notes = this.poForm.notes || '';
        po.items = items;
        po.additionalCosts = additionalCosts;
        po.additionalTotal = additionalTotal;
        po.subtotal = materialTotal;
        po.total = total;
        if (submit) {
          po.history.push({ action:'submitted', by:this.currentUser, byRole:this.role, at:now, note:'' });
          if (autoApprove) {
            po.status = 'approved';
            po.approvedBy = this.currentUser;
            po.approvedAt = now;
            po.history.push({ action:'approved', by:this.currentUser, byRole:this.role, at:now, note:'Auto approve Manager' });
            this.reservePRQuantities(po);
          } else {
            po.status = 'pending_approval';
          }
        }
        this.notify(submit ? (autoApprove ? 'PO berhasil disubmit dan langsung disetujui' : 'PO berhasil disubmit') : 'Draft PO berhasil diperbarui');
      } else {
        const po = {
          id:'po' + Date.now(),
          code:docCode('PO', this.poForm.date || now, nextDocSeq(this.purchaseOrders, 'PO', this.poForm.date || now)),
          date:this.poForm.date || now,
          supplierId:this.poForm.supplierId,
          prId:this.poForm.prId || '',
          prCode:this.poForm.prId ? (this.purchaseRequests.find(pr => pr.id === this.poForm.prId) || {}).code || '' : '',
          paymentScheme,
          paymentDays,
          dpAmount,
          paymentTerms,
          notes:this.poForm.notes || '',
          status:submit ? (autoApprove ? 'approved' : 'pending_approval') : 'draft',
          items,
          additionalCosts,
          additionalTotal,
          subtotal:materialTotal,
          total,
          createdBy:this.currentUser,
          createdById:this.currentUserId,
          approvedBy:autoApprove ? this.currentUser : '',
          approvedAt:autoApprove ? now : '',
          history:submit
            ? [{ action:'submitted', by:this.currentUser, byRole:this.role, at:now, note:'' }, ...(autoApprove ? [{ action:'approved', by:this.currentUser, byRole:this.role, at:now, note:'Auto approve Manager' }] : [])]
            : [{ action:'draft', by:this.currentUser, byRole:this.role, at:now, note:'' }],
          rejectReason:''
        };
        this.purchaseOrders.unshift(po);
        this.poSelectedId = po.id;
        if (autoApprove) {
          this.reservePRQuantities(po);
        }
        this.notify(submit ? (autoApprove ? 'PO berhasil dibuat dan langsung disetujui' : 'PO berhasil dibuat dan disubmit') : 'Draft PO berhasil dibuat');
      }
      const relatedPR = this.purchaseRequests.find(pr => pr.id === this.poForm.prId);
      if (relatedPR) this.updatePRStatus(relatedPR);
      this.persist();
      this.go('purchase-orders');
    },
    submitPO(po, confirmed = false) {
      if (po.status !== 'draft') { this.notify('Hanya PO draft yang dapat disubmit', 'error'); return; }
      this.poForm = {
        date:po.date, supplierId:po.supplierId, prId:po.prId || '',
        paymentScheme:this.poPaymentScheme(po), paymentDays:this.poPaymentDays(po), dpAmount:Number(po.dpAmount) || 0,
        paymentTerms:po.paymentTerms, notes:po.notes,
        items:(po.items || []).map(item => ({ ...item })),
        additionalCosts:(po.additionalCosts || []).map(row => ({ ...row }))
      };
      const error = this.poValidationError(po.items || []);
      if (error) { this.notify(error, 'error'); return; }
      const autoApprove = this.role === 'Manager';
      if (!confirmed) {
        this.askSave('submit-po', po.id, autoApprove
          ? 'PO ' + po.code + ' akan langsung disetujui karena Anda Manager.'
          : 'PO ' + po.code + ' akan disubmit untuk approval Manager.', 'Submit');
        return;
      }
      if (autoApprove) {
        const poError = this.poApprovalError(po);
        if (poError) { this.notify(poError, 'error'); return; }
      }
      po.history = po.history || [];
      po.history.push({ action:'submitted', by:this.currentUser, byRole:this.role, at:todayISO(), note:'' });
      if (autoApprove) {
        po.status = 'approved';
        po.approvedBy = this.currentUser;
        po.approvedAt = todayISO();
        po.history.push({ action:'approved', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Auto approve Manager' });
        this.reservePRQuantities(po);
        if (po.prId) {
          const pr = this.purchaseRequests.find(item => item.id === po.prId);
          if (pr) this.updatePRStatus(pr);
        }
        this.persist();
        this.notify('PO berhasil disubmit dan langsung disetujui');
        return;
      }
      po.status = 'pending_approval';
      if (po.prId) {
        const pr = this.purchaseRequests.find(item => item.id === po.prId);
        if (pr) this.updatePRStatus(pr);
      }
      this.persist();
      this.notify('PO berhasil disubmit');
    },
    viewPO(po) { this.poSelectedId = po.id; this.poDetailOpen = true; },
    startPOPreview(po) {
      if (!po) return;
      this.poSelectedId = po.id;
      this.poDetailOpen = false;
      this.go('purchase-order-preview');
    },
    poApprovalError(po) {
      if (!po.prId) return null;
      const pr = this.purchaseRequests.find(item => item.id === po.prId);
      if (!pr) return 'PR sumber tidak ditemukan';
      for (const poItem of (po.items || [])) {
        const prItem = (pr.items || []).find(item => item.materialId === poItem.materialId);
        if (!prItem) return 'Barang tidak ada pada PR sumber';
        if (Number(poItem.qty) > this.prItemRemainingQty(pr, poItem.materialId, po.id)) {
          return 'Qty ' + this.materialName(poItem.materialId) + ' melebihi sisa PR';
        }
      }
      return null;
    },
    approvePO(po) {
      if (!this.canApprovePO) { this.notify('Approval PO hanya dapat dilakukan oleh role Manager', 'error'); return; }
      if (po.createdById === this.currentUserId) { this.notify('Manager tidak dapat menyetujui PO miliknya sendiri', 'error'); return; }
      if (po.status !== 'pending_approval') { this.notify('PO ini tidak berstatus Belum disetujui', 'error'); return; }
      const error = this.poApprovalError(po);
      if (error) { this.notify(error, 'error'); return; }
      this.askConfirm('approve-po', po.id, 'Setujui Purchase Order?', 'PO ' + po.code + ' akan disetujui dan qty PR akan dipesan.', false);
    },
    openRejectPO(po) {
      if (!this.canApprovePO) { this.notify('Approval PO hanya dapat dilakukan oleh role Manager', 'error'); return; }
      if (po.createdById === this.currentUserId) { this.notify('Manager tidak dapat menolak PO miliknya sendiri', 'error'); return; }
      this.poRejectId = po.id;
      this.poRejectReason = '';
      this.poRejectOpen = true;
    },
    submitRejectPO() {
      const po = this.purchaseOrders.find(item => item.id === this.poRejectId);
      if (!po) return;
      if (!this.poRejectReason.trim()) { this.notify('Alasan penolakan wajib diisi', 'error'); return; }
      po.status = 'rejected';
      po.rejectReason = this.poRejectReason.trim();
      po.history = po.history || [];
      po.history.push({ action:'rejected', by:this.currentUser, byRole:this.role, at:todayISO(), note:po.rejectReason });
      this.syncPRStatusForPO(po);
      this.poRejectOpen = false;
      this.persist();
      this.notify('PO ditolak');
    },
    sendPO(po) {
      if (po.status !== 'approved') { this.notify('Hanya PO approved yang dapat dikirim', 'error'); return; }
      if (!this.poLogisticsReady(po)) { this.notify('PO belum dapat dikirim karena pembayaran awal belum lunas', 'error'); return; }
      po.status = 'sent';
      po.sentAt = todayISO();
      po.history = po.history || [];
      po.history.push({ action:'sent', by:this.currentUser, byRole:this.role, at:todayISO(), note:'' });
      this.syncPRStatusForPO(po);
      this.persist();
      this.notify('PO ditandai terkirim ke supplier');
    },
    closePO(po) {
      if (!['approved','sent','partially_received','fully_received'].includes(po.status)) { this.notify('PO ini tidak dapat ditutup', 'error'); return; }
      po.status = 'closed';
      po.closedAt = todayISO();
      po.history = po.history || [];
      po.history.push({ action:'closed', by:this.currentUser, byRole:this.role, at:todayISO(), note:'' });
      this.syncPRStatusForPO(po);
      this.persist();
      this.notify('PO ditutup');
    },
    get poPaymentPO() { return this.purchaseOrders.find(po => po.id === this.poPaymentId) || {}; },
    get poCancelPO() { return this.purchaseOrders.find(po => po.id === this.poCancelId) || {}; },
    openPOPayment(po) {
      if (!po) return;
      if (this.poPaymentScheme(po) === 'credit') { this.notify('PO dengan skema Tempo tidak memiliki pembayaran awal', 'error'); return; }
      if (!['approved','sent'].includes(po.status)) { this.notify('Pembayaran awal hanya dapat dicatat setelah PO disetujui dan sebelum penerimaan', 'error'); return; }
      const remaining = Math.max(0, this.poPaymentTarget(po) - this.poAdvancePaid(po));
      if (remaining <= 0.005) { this.notify('Pembayaran awal PO ini sudah selesai', 'error'); return; }
      const last = (this.poAdvances || []).filter(advance => advance.poId === po.id).slice(-1)[0];
      this.poPaymentId = po.id;
      this.poPaymentForm = {
        date:todayISO(),
        cashAccountId:(last && last.cashAccountId) || this.cashAccountOptions()[0]?.id || 'acc1',
        amount:remaining,
        note:'',
        proof:''
      };
      this.poPaymentOpen = true;
    },
    savePOPayment(confirmed = false) {
      const po = this.purchaseOrders.find(item => item.id === this.poPaymentId);
      if (!po) { this.notify('PO tidak ditemukan', 'error'); return; }
      const scheme = this.poPaymentScheme(po);
      if (scheme === 'credit') { this.notify('PO Tempo tidak memiliki pembayaran awal', 'error'); return; }
      if (!['approved','sent'].includes(po.status)) { this.notify('Pembayaran awal hanya dapat dicatat sebelum penerimaan', 'error'); return; }
      const amount = Number(this.poPaymentForm.amount) || 0;
      const remaining = Math.max(0, this.poPaymentTarget(po) - this.poAdvancePaid(po));
      if (!this.poPaymentForm.date) { this.notify('Tanggal pembayaran wajib diisi', 'error'); return; }
      if (amount <= 0) { this.notify('Nominal pembayaran harus lebih dari 0', 'error'); return; }
      if (amount > remaining + 0.005) { this.notify('Nominal melebihi sisa pembayaran awal ' + this.rp(remaining), 'error'); return; }
      if (scheme === 'full' && Math.abs(amount - remaining) > 0.005) { this.notify('Lunas di Awal harus dibayar penuh sebesar ' + this.rp(remaining), 'error'); return; }
      const cash = this.accountById(this.poPaymentForm.cashAccountId);
      if (!cash.id || !cash.isCashBank || !cash.status) { this.notify('Pilih akun Kas/Bank yang aktif', 'error'); return; }
      if (!confirmed) {
        this.askSave('save-po-payment', po.id, 'Pembayaran ' + (scheme === 'full' ? 'lunas di awal' : 'DP') + ' PO ' + po.code + ' sebesar ' + this.rp(amount) + ' akan disimpan dan jurnal dibuat otomatis.', 'Simpan');
        return;
      }
      const date = this.poPaymentForm.date;
      const code = docCode('DP', date, nextDocSeq(this.poAdvances, 'DP', date));
      const paymentId = 'dp' + Date.now();
      const journal = this.createSystemJournal({
        date,
        description:'Pembayaran awal PO ' + po.code,
        source:'po-advance',
        sourceId:paymentId,
        lines:[
          { accountId:'acc28', debit:amount, credit:0, memo:'Uang muka pembelian ' + po.code },
          { accountId:cash.id, debit:0, credit:amount, memo:'Kas keluar ' + code }
        ]
      });
      const advance = {
        id:paymentId,
        code,
        poId:po.id,
        poCode:po.code,
        supplierId:po.supplierId,
        date,
        amount,
        applied:0,
        refunded:0,
        remaining:amount,
        status:'open',
        cashAccountId:cash.id,
        cashAccountName:cash.name,
        note:this.poPaymentForm.note || '',
        proof:this.poPaymentForm.proof || '',
        journalId:journal ? journal.id : '',
        by:this.currentUser,
        byRole:this.role,
        createdAt:todayISO(),
        history:[{ action:'paid', by:this.currentUser, byRole:this.role, at:todayISO(), note:code }],
        refunds:[]
      };
      this.poAdvances.unshift(advance);
      po.history = po.history || [];
      po.history.push({ action:scheme === 'full' ? 'full-payment' : 'dp-payment', by:this.currentUser, byRole:this.role, at:todayISO(), note:code + ' • ' + this.rp(amount) });
      this.poPaymentOpen = false;
      this.persist();
      this.notify('Pembayaran ' + code + ' berhasil disimpan');
    },
    cancelPO(po) {
      if (!['draft','pending_approval','approved','sent'].includes(po.status)) {
        this.notify('PO yang sudah masuk tahap penerimaan tidak dapat dibatalkan', 'error');
        return;
      }
      if (this.receipts.some(receipt => receipt.poId === po.id)) {
        this.notify('PO sudah memiliki penerimaan. Hapus draft penerimaan atau gunakan return pembelian.', 'error');
        return;
      }
      if (po.createdById !== this.currentUserId && !['Admin','Manager'].includes(this.role)) {
        this.notify('Anda tidak berhak membatalkan PO ini', 'error');
        return;
      }
      if (this.poAdvancePaid(po) > 0) {
        this.poCancelId = po.id;
        this.poCancelRefund = true;
        const advances = (this.poAdvances || []).filter(advance => advance.poId === po.id && Number(advance.remaining) > 0.005);
        const refundable = advances.reduce((sum, advance) => sum + (Number(advance.remaining) || 0), 0);
        const last = advances.slice(-1)[0];
        this.poCancelForm = {
          date:todayISO(),
          cashAccountId:(last && last.cashAccountId) || this.cashAccountOptions()[0]?.id || 'acc1',
          amount:refundable,
          note:''
        };
        this.poCancelOpen = true;
        return;
      }
      this.askConfirm('cancel-po', po.id, 'Batalkan PO?', 'PO ' + po.code + ' akan dibatalkan.', true);
    },
    saveCancelPO() {
      const po = this.purchaseOrders.find(item => item.id === this.poCancelId);
      if (!po) { this.notify('PO tidak ditemukan', 'error'); this.poCancelOpen = false; return; }
      if (!['draft','pending_approval','approved','sent'].includes(po.status)) { this.notify('PO tidak dapat dibatalkan', 'error'); return; }
      if (this.receipts.some(receipt => receipt.poId === po.id)) { this.notify('PO sudah memiliki penerimaan', 'error'); return; }
      const advances = (this.poAdvances || [])
        .filter(advance => advance.poId === po.id && Number(advance.remaining) > 0.005)
        .sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')) || String(a.code || '').localeCompare(String(b.code || '')));
      const refundable = advances.reduce((sum, advance) => sum + (Number(advance.remaining) || 0), 0);
      const refundAmount = this.poCancelRefund ? (Number(this.poCancelForm.amount) || 0) : 0;
      if (this.poCancelRefund && (refundAmount < 0 || refundAmount > refundable + 0.005)) {
        this.notify('Nominal refund tidak boleh melebihi uang muka ' + this.rp(refundable), 'error');
        return;
      }
      let cash = null;
      if (refundAmount > 0) {
        cash = this.accountById(this.poCancelForm.cashAccountId);
        if (!cash.id || !cash.isCashBank || !cash.status) { this.notify('Pilih akun Kas/Bank untuk refund', 'error'); return; }
      }
      let refundJournalId = '';
      let refundCode = '';
      if (refundAmount > 0) {
        const allRefunds = (this.poAdvances || []).flatMap(advance => advance.refunds || []);
        refundCode = docCode('RF', this.poCancelForm.date || todayISO(), nextDocSeq(allRefunds, 'RF', this.poCancelForm.date || todayISO()));
        const journal = this.createSystemJournal({
          date:this.poCancelForm.date || todayISO(),
          description:'Refund uang muka PO ' + po.code,
          source:'po-advance-refund',
          sourceId:po.id,
          lines:[
            { accountId:cash.id, debit:refundAmount, credit:0, memo:'Refund DP ' + po.code },
            { accountId:'acc28', debit:0, credit:refundAmount, memo:'Uang muka dikembalikan ' + refundCode }
          ]
        });
        refundJournalId = journal ? journal.id : '';
        let budget = refundAmount;
        advances.forEach(advance => {
          if (budget <= 0.005) return;
          const cut = Math.min(Number(advance.remaining) || 0, budget);
          if (cut <= 0.005) return;
          advance.remaining = Math.max(0, (Number(advance.remaining) || 0) - cut);
          advance.refunded = (Number(advance.refunded) || 0) + cut;
          advance.refunds = advance.refunds || [];
          advance.refunds.push({ date:this.poCancelForm.date || todayISO(), amount:cut, code:refundCode, cashAccountId:cash.id, journalId:refundJournalId, note:this.poCancelForm.note || '', by:this.currentUser });
          advance.status = advance.remaining <= 0.005 ? 'refunded' : 'open';
          advance.history = advance.history || [];
          advance.history.push({ action:'refunded', by:this.currentUser, byRole:this.role, at:todayISO(), note:refundCode + ' • ' + this.rp(cut) });
          budget -= cut;
        });
      }
      if (['approved','sent'].includes(po.status)) this.releasePRQuantities(po);
      po.status = 'cancelled';
      po.history = po.history || [];
      po.history.push({ action:'cancelled', by:this.currentUser, byRole:this.role, at:todayISO(), note:refundAmount > 0 ? 'Refund ' + refundCode + ' • ' + this.rp(refundAmount) : (refundable > 0 ? 'DP tidak dikembalikan' : '') });
      this.syncPRStatusForPO(po);
      this.poCancelOpen = false;
      this.poDetailOpen = false;
      this.persist();
      this.notify('Purchase Order ' + po.code + ' dibatalkan' + (refundAmount > 0 ? ' dan refund ' + refundCode + ' dicatat' : ''));
    },
    purchaseRequestPOs(pr) {
      if (!pr || !pr.id) return [];
      return this.purchaseOrders.filter(po => po.prId === pr.id && !['rejected','cancelled'].includes(po.status));
    },
    prItemAllocatedQty(pr, materialId, excludePoId = null) {
      if (!pr || !pr.id || !materialId) return 0;
      const prItem = (pr.items || []).find(item => item.materialId === materialId);
      const approved = Number(prItem && prItem.orderedQty) || 0;
      const draftPending = (this.purchaseOrders || [])
        .filter(po => po.prId === pr.id
          && po.id !== excludePoId
          && ['draft','pending_approval'].includes(po.status))
        .reduce((sum, po) => sum + (po.items || [])
          .filter(item => item.materialId === materialId)
          .reduce((rowSum, item) => rowSum + (Number(item.qty) || 0), 0), 0);
      return approved + draftPending;
    },
    prItemRemainingQty(pr, materialId, excludePoId = null) {
      if (!pr || !pr.id || !materialId) return 0;
      const prItem = (pr.items || []).find(item => item.materialId === materialId);
      if (!prItem) return 0;
      return Math.max(0, (Number(prItem.qty) || 0) - this.prItemAllocatedQty(pr, materialId, excludePoId));
    },
    prHasRemaining(pr, excludePoId = null) {
      return (pr && pr.items || []).some(item => this.prItemRemainingQty(pr, item.materialId, excludePoId) > 0);
    },
    poFullyReceived(po) {
      if (!po) return false;
      if (po.status === 'closed') return true;
      const items = po.items || [];
      return items.length > 0 && items.every(item => Number(item.receivedQty || 0) >= Number(item.qty || 0));
    },
    updatePRStatus(pr) {
      if (!pr || !['approved','processing','completed'].includes(pr.status)) return;
      const pos = this.purchaseRequestPOs(pr);
      if (!pos.length) {
        pr.status = 'approved';
        return;
      }
      pr.status = pos.every(po => this.poFullyReceived(po)) ? 'completed' : 'processing';
    },
    syncPRStatusForPO(po) {
      if (!po || !po.prId) return;
      const pr = this.purchaseRequests.find(item => item.id === po.prId);
      if (pr) this.updatePRStatus(pr);
    },
    reservePRQuantities(po) {
      if (!po.prId) return;
      const pr = this.purchaseRequests.find(item => item.id === po.prId);
      if (!pr) return;
      (po.items || []).forEach(poItem => {
        const prItem = (pr.items || []).find(item => item.materialId === poItem.materialId);
        if (prItem) prItem.orderedQty = Number(prItem.orderedQty || 0) + Number(poItem.qty || 0);
      });
      this.updatePRStatus(pr);
      pr.history = pr.history || [];
      pr.history.push({ action:'po-approved', by:this.currentUser, byRole:this.role, at:todayISO(), note:po.code });
    },
    releasePRQuantities(po) {
      if (!po.prId) return;
      const pr = this.purchaseRequests.find(item => item.id === po.prId);
      if (!pr) return;
      (po.items || []).forEach(poItem => {
        const prItem = (pr.items || []).find(item => item.materialId === poItem.materialId);
        if (prItem) prItem.orderedQty = Math.max(0, Number(prItem.orderedQty || 0) - Number(poItem.qty || 0));
      });
      this.updatePRStatus(pr);
      pr.history = pr.history || [];
      pr.history.push({ action:'po-cancelled', by:this.currentUser, byRole:this.role, at:todayISO(), note:po.code });
    },
    /* ---------- GOODS RECEIPT ---------- */
    receiptSearch: '', receiptStatus: '', receiptSupplier: '',
    receiptHistoryOpen: false, receiptHistoryId: null,
    receiptSelectedId: null, receiptDetailOpen: false, receiptEditId: null,
    receiptForm: { date:todayISO(), poId:'', warehouseId:'wh1', deliveryNote:'', items:[] },
    stockView: 'product', materialStockSearch: '', materialStockWarehouse: '',
    get filteredReceipts() {
      const q = this.receiptSearch.toLowerCase();
      return this.receipts.filter(receipt => {
        const po = this.purchaseOrders.find(item => item.id === receipt.poId) || {};
        if (q && !(receipt.code + ' ' + (po.code || '') + ' ' + this.supplierName(receipt.supplierId)).toLowerCase().includes(q)) return false;
        if (this.receiptStatus && receipt.status !== this.receiptStatus) return false;
        if (this.receiptSupplier && receipt.supplierId !== this.receiptSupplier) return false;
        return true;
      });
    },
    get selectedReceipt() {
      return this.receipts.find(receipt => receipt.id === this.receiptSelectedId) || this.receipts[0] || {};
    },
    get receiptSourcePO() { return this.purchaseOrders.find(po => po.id === this.receiptForm.poId) || null; },
    get receiptTotal() {
      return (this.receiptForm.items || []).reduce((sum, item) => sum + (Number(item.qty) || 0) * (Number(item.price) || 0), 0);
    },
    receiptStatusBadge(status) { return status === 'posted' ? 'badge-green' : 'badge-slate'; },
    receiptStatusLabel(status) { return status === 'posted' ? 'Diposting' : 'Draft'; },
    poRemainingQty(po) {
      return (po.items || []).reduce((sum, item) => sum + Math.max(0, Number(item.qty) - Number(item.receivedQty || 0)), 0);
    },
    get receiptPOOptions() {
      return this.purchaseOrders.filter(po => ['approved','sent','partially_received'].includes(po.status) && this.poRemainingQty(po) > 0 && this.poLogisticsReady(po));
    },
    receiptLinesFromPO(po) {
      if (!po) return [];
      return (po.items || [])
        .filter(item => Number(item.qty) - Number(item.receivedQty || 0) > 0)
        .map(item => ({
          materialId:item.materialId,
          qty:Number(item.qty) - Number(item.receivedQty || 0),
          price:Number(item.price) || 0,
          materialOpen:false,
          materialSearch:''
        }));
    },
    openReceiptCreate(po = null) {
      const source = po || this.receiptPOOptions[0];
      if (!source) { this.notify('Tidak ada PO dengan sisa qty yang siap diterima', 'error'); return; }
      if (!this.poLogisticsReady(source)) { this.notify('Barang belum dapat diterima karena pembayaran awal belum lunas', 'error'); return; }
      const items = this.receiptLinesFromPO(source);
      if (!items.length) { this.notify('Semua qty PO sudah diterima', 'error'); return; }
      this.receiptEditId = null;
      this.receiptForm = {
        date:todayISO(),
        poId:source.id,
        warehouseId:'wh1',
        deliveryNote:'',
        items
      };
      this.go('receipt-create');
    },
    onReceiptPOChange() {
      this.receiptForm.items = this.receiptLinesFromPO(this.receiptSourcePO);
    },
    receiptPOMaxQty(materialId) {
      const po = this.receiptSourcePO;
      if (!po) return 0;
      const item = (po.items || []).find(row => row.materialId === materialId) || {};
      return Math.max(0, Number(item.qty || 0) - Number(item.receivedQty || 0));
    },
    startReceiptEdit(receipt) {
      if (!receipt || receipt.status !== 'draft') { this.notify('Hanya penerimaan draft yang dapat diedit', 'error'); return; }
      this.receiptEditId = receipt.id;
      this.receiptForm = {
        date:receipt.date,
        poId:receipt.poId,
        warehouseId:receipt.warehouseId,
        deliveryNote:receipt.deliveryNote || '',
        items:(receipt.items || []).map(item => ({
          materialId:item.materialId,
          qty:item.qty,
          price:item.price,
          materialOpen:false,
          materialSearch:''
        }))
      };
      this.go('receipt-create');
    },
    receiptValidationError(poId, warehouseId, items) {
      const po = this.purchaseOrders.find(item => item.id === poId);
      if (!po) return 'PO sumber tidak ditemukan';
      if (!['approved','sent','partially_received'].includes(po.status)) return 'PO tidak dapat diterima pada status ini';
      if (!warehouseId) return 'Gudang wajib dipilih';
      const rows = (items || []).filter(item => Number(item.qty) > 0);
      if (!rows.length) return 'Isi minimal 1 qty penerimaan';
      for (const item of rows) {
        const poItem = (po.items || []).find(row => row.materialId === item.materialId);
        if (!poItem) return 'Barang tidak ada pada PO';
        if (Number(item.qty) > Number(poItem.qty) - Number(poItem.receivedQty || 0)) {
          return 'Qty ' + this.materialName(item.materialId) + ' melebihi sisa PO';
        }
      }
      return null;
    },
    saveReceipt(post = false, confirmed = false) {
      const items = (this.receiptForm.items || [])
        .filter(item => Number(item.qty) > 0)
        .map(item => ({
          materialId:item.materialId,
          qty:Number(item.qty),
          price:Number(item.price) || 0
        }));
      const error = this.receiptValidationError(this.receiptForm.poId, this.receiptForm.warehouseId, items);
      if (error) { this.notify(error, 'error'); return; }
      const po = this.purchaseOrders.find(item => item.id === this.receiptForm.poId);
      const total = items.reduce((sum, item) => sum + item.qty * item.price, 0);
      if (!confirmed) {
        this.askSave(
          'save-receipt-form',
          post ? 'post' : 'draft',
          (post ? 'Penerimaan akan diposting. Stok, jurnal, dan utang supplier akan dibuat otomatis.' : 'Draft penerimaan akan disimpan.') + ' ' + po.code + ' • ' + this.warehouseName(this.receiptForm.warehouseId) + ' • nilai diterima ' + this.rp(total) + '.',
          post ? 'Posting' : 'Simpan'
        );
        return;
      }
      const now = todayISO();
      let receipt = null;
      if (this.receiptEditId) {
        receipt = this.receipts.find(item => item.id === this.receiptEditId);
        if (!receipt || receipt.status !== 'draft') { this.notify('Penerimaan ini tidak dapat diedit', 'error'); return; }
        receipt.date = this.receiptForm.date || now;
        receipt.poId = this.receiptForm.poId;
        receipt.poCode = po.code;
        receipt.supplierId = po.supplierId;
        receipt.warehouseId = this.receiptForm.warehouseId;
        receipt.deliveryNote = this.receiptForm.deliveryNote || '';
        receipt.items = items;
        receipt.total = total;
        this.notify(post ? 'Penerimaan diposting' : 'Draft penerimaan diperbarui');
      } else {
        receipt = {
          id:'gr' + Date.now(),
          code:docCode('GR', this.receiptForm.date || now, nextDocSeq(this.receipts, 'GR', this.receiptForm.date || now)),
          date:this.receiptForm.date || now,
          poId:po.id,
          poCode:po.code,
          supplierId:po.supplierId,
          warehouseId:this.receiptForm.warehouseId,
          deliveryNote:this.receiptForm.deliveryNote || '',
          status:'draft',
          items,
          total,
          additionalCost:0,
          apTotal:0,
          journalId:'',
          payableId:'',
          createdBy:this.currentUser,
          createdById:this.currentUserId,
          postedAt:'',
          history:[{ action:'draft', by:this.currentUser, byRole:this.role, at:now, note:'' }]
        };
        this.receipts.unshift(receipt);
        this.receiptSelectedId = receipt.id;
        this.notify(post ? 'Penerimaan dibuat dan diposting' : 'Draft penerimaan dibuat');
      }
      if (post) this.postReceiptDocument(receipt);
      this.persist();
      this.go('receipts');
    },
    postReceipt(receipt) {
      if (!receipt || receipt.status !== 'draft') { this.notify('Hanya penerimaan draft yang dapat diposting', 'error'); return; }
      const error = this.receiptValidationError(receipt.poId, receipt.warehouseId, receipt.items);
      if (error) { this.notify(error, 'error'); return; }
      this.askSave('post-receipt', receipt.id, 'Penerimaan ' + receipt.code + ' akan diposting. Stok, jurnal, dan utang supplier akan dibuat otomatis.', 'Posting');
    },
    postReceiptDocument(receipt) {
      const po = this.purchaseOrders.find(item => item.id === receipt.poId);
      if (!po) { this.notify('PO tidak ditemukan', 'error'); return; }
      const now = todayISO();
      (receipt.items || []).forEach(item => {
        const poItem = (po.items || []).find(row => row.materialId === item.materialId);
        if (!poItem) return;
        const remaining = Number(poItem.qty) - Number(poItem.receivedQty || 0);
        const qty = Math.min(Number(item.qty) || 0, remaining);
        if (qty <= 0) return;
        poItem.receivedQty = Number(poItem.receivedQty || 0) + qty;
        const material = this.materials.find(row => row.id === item.materialId);
        if (material) {
          const oldQty = Number(material.stock) || 0;
          const oldValue = Number(material.stockValue) || 0;
          const newQty = oldQty + qty;
          const newValue = oldValue + qty * (Number(item.price) || 0);
          material.stock = newQty;
          material.stockValue = newValue;
          material.avgCost = newQty > 0 ? newValue / newQty : Number(material.purchasePrice) || 0;
        }
        this.stockMovements.unshift({
          id:'mv' + Date.now() + Math.random().toString(16).slice(2),
          date:receipt.date,
          materialId:item.materialId,
          warehouseId:receipt.warehouseId,
          type:'receipt',
          qty,
          value:qty * (Number(item.price) || 0),
          unitCost:Number(item.price) || 0,
          refType:'receipt',
          refId:receipt.id,
          refNumber:receipt.code,
          createdAt:now
        });
      });
      this.rebuildAllMaterialCosts();
      const allReceived = (po.items || []).every(item => Number(item.receivedQty || 0) >= Number(item.qty));
      const anyReceived = (po.items || []).some(item => Number(item.receivedQty || 0) > 0);
      po.status = allReceived ? 'fully_received' : anyReceived ? 'partially_received' : po.status;
      po.history = po.history || [];
      po.history.push({ action:'received', by:this.currentUser, byRole:this.role, at:now, note:receipt.code });
      this.syncPRStatusForPO(po);

      const poMaterialSubtotal = Number(po.subtotal) || (po.items || []).reduce((sum, item) => sum + (Number(item.qty) || 0) * (Number(item.price) || 0), 0);
      const previousReceipts = this.receipts.filter(item => item.poId === po.id && item.status === 'posted' && item.id !== receipt.id);
      const previousMaterial = previousReceipts.reduce((sum, item) => sum + (Number(item.total) || 0), 0);
      const previousAdditional = previousReceipts.reduce((sum, item) => sum + (Number(item.additionalCost) || 0), 0);
      let additionalCost = 0;
      if (Number(po.additionalTotal) > 0 && poMaterialSubtotal > 0) {
        const cumulativeMaterial = previousMaterial + (Number(receipt.total) || 0);
        additionalCost = cumulativeMaterial >= poMaterialSubtotal - 0.01
          ? Math.max(0, Number(po.additionalTotal) - previousAdditional)
          : Math.round(Number(po.additionalTotal) * (Number(receipt.total) || 0) / poMaterialSubtotal);
      }
      const apTotal = (Number(receipt.total) || 0) + additionalCost;
      receipt.additionalCost = additionalCost;
      receipt.apTotal = apTotal;
      let advanceApplied = 0;
      if (this.poPaymentScheme(po) !== 'credit' && apTotal > 0) {
        let budget = apTotal;
        this.poAdvances
          .filter(advance => advance.poId === po.id && Number(advance.remaining) > 0.005)
          .sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')) || String(a.code || '').localeCompare(String(b.code || '')))
          .forEach(advance => {
            if (budget <= 0.005) return;
            const applied = Math.min(Number(advance.remaining) || 0, budget);
            if (applied <= 0.005) return;
            advance.applied = (Number(advance.applied) || 0) + applied;
            advance.remaining = Math.max(0, (Number(advance.remaining) || 0) - applied);
            advance.status = advance.remaining <= 0.005 ? 'applied' : 'open';
            advance.history = advance.history || [];
            advance.history.push({ action:'applied', by:this.currentUser, byRole:this.role, at:now, note:receipt.code + ' • ' + this.rp(applied) });
            advanceApplied += applied;
            budget -= applied;
          });
      }
      const toolReceiptTotal = (receipt.items || []).reduce((sum, item) => {
        const material = this.material(item.materialId);
        return (material.itemType || 'material') === 'tool' ? sum + (Number(item.qty) || 0) * (Number(item.price) || 0) : sum;
      }, 0);
      const materialReceiptTotal = Math.max(0, (Number(receipt.total) || 0) - toolReceiptTotal);
      const journalLines = [];
      if (materialReceiptTotal > 0) journalLines.push({ accountId:'acc4', debit:materialReceiptTotal, credit:0, memo:'Persediaan ' + receipt.code });
      if (toolReceiptTotal > 0) journalLines.push({ accountId:'acc6', debit:toolReceiptTotal, credit:0, memo:'Peralatan ' + receipt.code });
      if (additionalCost > 0) {
        journalLines.push({ accountId:'acc14', debit:additionalCost, credit:0, memo:'Biaya tambahan PO ' + receipt.code });
      }
      journalLines.push({ accountId:'acc7', debit:0, credit:apTotal, memo:'Utang supplier ' + receipt.code });
      if (advanceApplied > 0) {
        journalLines.push({ accountId:'acc7', debit:advanceApplied, credit:0, memo:'Potong uang muka ' + receipt.code });
        journalLines.push({ accountId:'acc28', debit:0, credit:advanceApplied, memo:'Uang muka terpakai ' + receipt.code });
      }
      const journal = this.createSystemJournal({
        date:receipt.date,
        description:'Penerimaan barang ' + receipt.code,
        source:'receipt',
        sourceId:receipt.id,
        lines:journalLines
      });
      const dueDate = this.dueDateFromTerms(po.paymentTerms, receipt.date);
      const payable = {
        id:'ap' + Date.now(),
        code:docCode('AP', receipt.date, nextDocSeq(this.payables, 'AP', receipt.date)),
        supplierId:po.supplierId,
        receiptId:receipt.id,
        receiptCode:receipt.code,
        poId:po.id,
        poCode:po.code,
        date:receipt.date,
        dueDate,
        total:apTotal,
        advanceApplied,
        paid:advanceApplied,
        unpaid:Math.max(0, apTotal - advanceApplied),
        status:apTotal - advanceApplied <= 0.005 ? 'paid' : (advanceApplied > 0 ? 'partial' : 'unpaid'),
        payments:[],
        history:[{ action:'created', by:this.currentUser, byRole:this.role, at:now, note:receipt.code + (advanceApplied > 0 ? ' • DP ' + this.rp(advanceApplied) : '') }]
      };
      this.payables.unshift(payable);
      receipt.status = 'posted';
      receipt.postedAt = now;
      receipt.journalId = journal ? journal.id : '';
      receipt.payableId = payable.id;
      receipt.history = receipt.history || [];
      receipt.history.push({ action:'posted', by:this.currentUser, byRole:this.role, at:now, note:'' });
      this.notify('Penerimaan ' + receipt.code + ' diposting');
    },
    dueDateFromTerms(terms, date) {
      const match = String(terms || '').match(/(\d+)/);
      return shiftISO(date || todayISO(), match ? Number(match[1]) : 0);
    },
    createSystemJournal({ date, description, source, sourceId, lines, by, byRole }) {
      const debit = lines.reduce((sum, line) => sum + (Number(line.debit) || 0), 0);
      const credit = lines.reduce((sum, line) => sum + (Number(line.credit) || 0), 0);
      if (Math.abs(debit - credit) > 0.0001 || debit <= 0) return null;
      const journal = {
        id:'ju' + Date.now() + Math.random().toString(16).slice(2),
        code:docCode('JU', date || todayISO(), nextDocSeq(this.journals, 'JU', date || todayISO())),
        date:date || todayISO(),
        description:description || 'Jurnal otomatis',
        source:source || 'system',
        sourceId:sourceId || '',
        status:'posted',
        lines,
        postedBy:by || 'Sistem',
        postedAt:todayISO(),
        voidReason:'',
        createdBy:by || 'Sistem',
        history:[{ action:'posted', by:by || 'Sistem', byRole:byRole || 'System', at:todayISO(), note:'Jurnal otomatis' }]
      };
      this.journals.unshift(journal);
      return journal;
    },
    viewReceipt(receipt) { this.receiptSelectedId = receipt.id; this.receiptDetailOpen = true; },
    viewReceiptHistory(receipt) {
      this.receiptHistoryId = receipt.id;
      this.receiptHistoryOpen = true;
    },
    get selectedReceiptHistory() {
      return this.receipts.find(receipt => receipt.id === this.receiptHistoryId) || {};
    },
    receiptHistoryLabel(action) {
      return { draft:'Draft dibuat', posted:'Diposting', void:'Dibatalkan' }[action] || action;
    },
    startReceiptPreview(receipt) {
      if (!receipt) return;
      this.receiptSelectedId = receipt.id;
      this.receiptDetailOpen = false;
      this.go('receipt-preview');
    },
    printReceipt() { return this.printPR(); },
    exportReceiptPDF() {
      this.notify('Pada dialog print, pilih "Save as PDF" untuk menyimpan file.');
      setTimeout(() => this.printPR(), 120);
    },
    deleteReceipt(receipt) {
      if (receipt.status !== 'draft') { this.notify('Hanya draft penerimaan yang dapat dihapus', 'error'); return; }
      this.askConfirm('delete-receipt', receipt.id, 'Hapus penerimaan?', 'Draft ' + receipt.code + ' akan dihapus.');
    },
    get materialStockRows() {
      const grouped = {};
      this.stockMovements.forEach(movement => {
        if (!movement.materialId) return;
        const key = movement.materialId + '|' + movement.warehouseId;
        if (!grouped[key]) grouped[key] = { materialId:movement.materialId, warehouseId:movement.warehouseId, qty:0 };
        grouped[key].qty += Number(movement.qty) || 0;
      });
      return Object.values(grouped).map(row => {
        const material = this.material(row.materialId);
        const globalAvg = this.materialBuyPrice(material);
        return {
          ...row,
          value:(Number(row.qty) || 0) * globalAvg,
          code:material.code || '-',
          name:material.name || '-',
          unit:material.unit || '',
          minStock:Number(material.minStock) || 0,
          avgCost:globalAvg,
          warehouse:this.warehouseName(row.warehouseId),
          status:material.status,
          itemType:material.itemType || 'material'
        };
      }).sort((a, b) => String(a.code).localeCompare(String(b.code)));
    },
    get filteredMaterialStocks() {
      const q = this.materialStockSearch.toLowerCase();
      return this.materialStockRows.filter(row => {
        if (!row.status) return false;
        if (q && !(row.code + ' ' + row.name + ' ' + row.warehouse).toLowerCase().includes(q)) return false;
        if (this.materialStockWarehouse && row.warehouseId !== this.materialStockWarehouse) return false;
        if (this.materialStockItemType && row.itemType !== this.materialStockItemType) return false;
        return true;
      });
    },

    /* ---------- PURCHASE RETURN ---------- */
    purchaseReturnSearch: '', purchaseReturnStatus: '',
    purchaseReturnDetailOpen: false, purchaseReturnSelectedId: null,
    purchaseReturnRejectOpen: false, purchaseReturnRejectId: null, purchaseReturnRejectReason: '',
    purchaseReturnReplacementOpen: false, purchaseReturnReplacementId: null,
    purchaseReturnReplacementForm: { date:todayISO(), items:[] },
    purchaseReturnForm: { date:todayISO(), poId:'', warehouseId:'', notes:'', items:[] },
    get filteredPurchaseReturns() {
      const q = this.purchaseReturnSearch.toLowerCase();
      return this.purchaseReturns.filter(pr => {
        if (q && !(pr.code + ' ' + (pr.poCode || '') + ' ' + this.supplierName(pr.supplierId)).toLowerCase().includes(q)) return false;
        if (this.purchaseReturnStatus && pr.status !== this.purchaseReturnStatus) return false;
        return true;
      });
    },
    get selectedPurchaseReturn() {
      return this.purchaseReturns.find(pr => pr.id === this.purchaseReturnSelectedId) || this.purchaseReturns[0] || {};
    },
    get purchaseReturnSourcePO() {
      return this.purchaseOrders.find(po => po.id === this.purchaseReturnForm.poId) || null;
    },
    get purchaseReturnPOOptions() {
      return this.purchaseOrders.filter(po => {
        if (!['partially_received','fully_received','closed'].includes(po.status)) return false;
        return (po.items || []).some(item => this.purchaseReturnRemainingQty(item) > 0);
      });
    },
    get purchaseReturnFormQty() {
      return (this.purchaseReturnForm.items || []).reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
    },
    get purchaseReturnFormTotal() {
      return (this.purchaseReturnForm.items || []).reduce((sum, item) => sum + (Number(item.qty) || 0) * (Number(item.price) || 0), 0);
    },
    purchaseReturnStatusBadge(status) {
      return { pending_approval:'badge-yellow', posted:'badge-green', rejected:'badge-red', void:'badge-red' }[status] || 'badge-slate';
    },
    purchaseReturnStatusLabel(status) {
      return { pending_approval:'Menunggu Persetujuan', posted:'Diposting', rejected:'Ditolak', void:'Dibatalkan' }[status] || status;
    },
    purchaseReturnConditionLabel(condition) {
      return { good:'Bagus', damaged:'Rusak' }[condition] || condition;
    },
    purchaseReturnActionLabel(action) {
      return { replace:'Ganti Barang', credit:'Ganti Biaya' }[action] || action;
    },
    purchaseReturnRemainingQty(poItem) {
      return Math.max(0, Number(poItem.receivedQty || 0) - Number(poItem.returnedQty || 0));
    },
    purchaseReturnMaxQty(materialId) {
      const po = this.purchaseReturnSourcePO;
      if (!po) return 0;
      const item = (po.items || []).find(row => row.materialId === materialId);
      return item ? this.purchaseReturnRemainingQty(item) : 0;
    },
    purchaseReturnLineSubtotal(item) {
      return (Number(item.qty) || 0) * (Number(item.price) || 0);
    },
    purchaseReturnReceiptsFor(poId) {
      return this.receipts.filter(receipt => receipt.poId === poId && receipt.status === 'posted');
    },
    purchaseReturnWarehouseOptions() {
      const ids = [...new Set(this.purchaseReturnReceiptsFor(this.purchaseReturnForm.poId).map(receipt => receipt.warehouseId))];
      return this.warehouses.filter(warehouse => ids.includes(warehouse.id));
    },
    purchaseReturnWarehouseQty(materialId, warehouseId) {
      return this.stockMovements
        .filter(movement => movement.materialId === materialId && movement.warehouseId === warehouseId)
        .reduce((sum, movement) => sum + (Number(movement.qty) || 0), 0);
    },
    purchaseReturnReplaceCount(pr) {
      return (pr.items || []).filter(item => item.action === 'replace').length;
    },
    purchaseReturnCreditCount(pr) {
      return (pr.items || []).filter(item => item.action === 'credit').length;
    },
    onPurchaseReturnPOChange() {
      const po = this.purchaseReturnSourcePO;
      const receipts = this.purchaseReturnReceiptsFor(po?.id);
      this.purchaseReturnForm.warehouseId = receipts[0]?.warehouseId || this.warehouses[0]?.id || '';
      this.purchaseReturnForm.items = (po?.items || [])
        .filter(item => this.purchaseReturnRemainingQty(item) > 0)
        .map(item => ({
          materialId:item.materialId,
          qty:0,
          price:Number(item.price) || 0,
          condition:'damaged',
          action:'replace',
          note:''
        }));
    },
    openPurchaseReturnCreate() {
      const source = this.purchaseReturnPOOptions[0];
      if (!source) { this.notify('Belum ada PO yang memiliki barang untuk diretur', 'error'); return; }
      this.purchaseReturnForm = {
        date:todayISO(),
        poId:source.id,
        warehouseId:'',
        notes:'',
        items:[]
      };
      this.onPurchaseReturnPOChange();
      this.go('purchase-return-create');
    },
    purchaseReturnValidationError() {
      const po = this.purchaseReturnSourcePO;
      if (!po) return 'Purchase Order wajib dipilih';
      if (!this.purchaseReturnForm.warehouseId) return 'Gudang asal retur wajib dipilih';
      const rows = (this.purchaseReturnForm.items || []).filter(item => Number(item.qty) > 0);
      if (!rows.length) return 'Isi minimal 1 qty return';
      for (const item of rows) {
        const poItem = (po.items || []).find(row => row.materialId === item.materialId);
        if (!poItem) return 'Barang tidak ada pada PO sumber';
        if (Number(item.qty) > this.purchaseReturnRemainingQty(poItem)) {
          return 'Qty ' + this.materialName(item.materialId) + ' melebihi sisa yang dapat diretur';
        }
        if (!['good','damaged'].includes(item.condition)) return 'Kondisi barang wajib dipilih';
        if (!['replace','credit'].includes(item.action)) return 'Tindakan return wajib dipilih';
        const stock = this.purchaseReturnWarehouseQty(item.materialId, this.purchaseReturnForm.warehouseId);
        if (Number(item.qty) > stock) {
          return 'Stok ' + this.materialName(item.materialId) + ' di gudang asal tidak mencukupi';
        }
      }
      const creditTotal = rows
        .filter(item => item.action === 'credit')
        .reduce((sum, item) => sum + (Number(item.qty) || 0) * (Number(item.price) || 0), 0);
      return null;
    },
    applyPurchaseReturnCredit(po, amount, note, adjustments) {
      let remaining = Number(amount) || 0;
      const payables = this.payables
        .filter(payable => payable.poId === po.id && Number(payable.unpaid) > 0)
        .sort((a, b) => String(a.date).localeCompare(String(b.date)));
      for (const payable of payables) {
        if (remaining <= 0) break;
        const applied = Math.min(remaining, Number(payable.unpaid) || 0);
        payable.unpaid = Math.max(0, (Number(payable.unpaid) || 0) - applied);
        payable.total = Math.max(0, (Number(payable.total) || 0) - applied);
        payable.status = payable.unpaid <= 0 ? 'paid' : (Number(payable.paid) > 0 ? 'partial' : 'unpaid');
        payable.history = payable.history || [];
        payable.history.push({ action:'purchase-return-credit', by:this.currentUser, byRole:this.role, at:todayISO(), note });
        adjustments.push({ payableId:payable.id, payableCode:payable.code, amount:applied });
        remaining -= applied;
      }
      return remaining;
    },
    savePurchaseReturn(confirmed = false) {
      const error = this.purchaseReturnValidationError();
      if (error) { this.notify(error, 'error'); return; }
      const po = this.purchaseReturnSourcePO;
      const rows = (this.purchaseReturnForm.items || [])
        .filter(item => Number(item.qty) > 0)
        .map(item => ({
          materialId:item.materialId,
          qty:Number(item.qty),
          receivedQty:0,
          price:Number(((po && po.items || []).find(row => row.materialId === item.materialId) || {}).price) || 0,
          condition:item.condition,
          action:item.action,
          note:String(item.note || '').trim()
        }));
      const total = rows.reduce((sum, item) => sum + item.qty * item.price, 0);
      const replaceTotal = rows.filter(item => item.action === 'replace').reduce((sum, item) => sum + item.qty * item.price, 0);
      const creditTotal = rows.filter(item => item.action === 'credit').reduce((sum, item) => sum + item.qty * item.price, 0);
      if (!confirmed) {
        this.askSave(
          'save-purchase-return',
          null,
          'Return pembelian akan diajukan untuk persetujuan Manager. Stok, jurnal, dan utang belum berubah sampai disetujui. ' + po.code + ' • ' + rows.length + ' barang • total ' + this.rp(total) + '.',
          'Ajukan'
        );
        return;
      }
      const date = this.purchaseReturnForm.date || todayISO();
      const code = docCode('PRT', date, nextDocSeq(this.purchaseReturns, 'PRT', date));
      const returnId = 'prt' + Date.now();
      const now = todayISO();
      const autoApprove = this.role === 'Manager';
      const purchaseReturn = {
        id:returnId,
        code,
        date,
        poId:po.id,
        poCode:po.code,
        supplierId:po.supplierId,
        warehouseId:this.purchaseReturnForm.warehouseId,
        notes:this.purchaseReturnForm.notes || '',
        items:rows,
        total,
        replaceTotal,
        creditTotal,
        status:'pending_approval',
        replacementStatus:replaceTotal > 0 ? 'pending' : 'none',
        journalId:'',
        apAdjustments:[],
        createdBy:this.currentUser,
        createdById:this.currentUserId,
        approvedBy:autoApprove ? this.currentUser : '',
        approvedAt:autoApprove ? now : '',
        rejectedBy:'',
        rejectedAt:'',
        rejectReason:'',
        postedAt:'',
        history:[{ action:autoApprove ? 'approved' : 'submitted', by:this.currentUser, byRole:this.role, at:now, note:autoApprove ? 'Auto approve Manager' : '' }]
      };
      this.purchaseReturns.unshift(purchaseReturn);
      this.purchaseReturnSelectedId = purchaseReturn.id;
      if (autoApprove) {
        this.postPurchaseReturnDocument(purchaseReturn);
        this.notify('Return pembelian ' + code + ' diajukan dan langsung disetujui Manager');
      } else {
        this.persist();
        this.notify('Return pembelian ' + code + ' diajukan untuk persetujuan Manager');
      }
      this.go('purchase-returns');
    },
    postPurchaseReturnDocument(purchaseReturn) {
      if (!purchaseReturn || purchaseReturn.status !== 'pending_approval') return;
      const po = this.purchaseOrders.find(item => item.id === purchaseReturn.poId);
      if (!po) { this.notify('PO sumber return tidak ditemukan', 'error'); return; }
      const rows = purchaseReturn.items || [];
      const total = Number(purchaseReturn.total) || 0;
      const replaceTotal = Number(purchaseReturn.replaceTotal) || 0;
      const creditTotal = Number(purchaseReturn.creditTotal) || 0;
      const code = purchaseReturn.code;
      const returnId = purchaseReturn.id;
      const now = todayISO();
      const apAdjustments = [];
      let creditRemainder = 0;
      if (creditTotal > 0) creditRemainder = this.applyPurchaseReturnCredit(po, creditTotal, code, apAdjustments);
      rows.forEach(item => {
        const poItem = (po.items || []).find(row => row.materialId === item.materialId);
        if (poItem) poItem.returnedQty = Number(poItem.returnedQty || 0) + item.qty;
        const material = this.materials.find(row => row.id === item.materialId);
        if (material) {
          const oldQty = Number(material.stock) || 0;
          const oldValue = Number(material.stockValue) || 0;
          const newQty = Math.max(0, oldQty - item.qty);
          const newValue = Math.max(0, oldValue - item.qty * item.price);
          material.stock = newQty;
          material.stockValue = newValue;
          material.avgCost = newQty > 0 ? newValue / newQty : item.price;
        }
        this.stockMovements.unshift({
          id:'mv' + Date.now() + Math.random().toString(16).slice(2),
          date:purchaseReturn.date,
          materialId:item.materialId,
          warehouseId:purchaseReturn.warehouseId,
          type:'purchase-return',
          qty:-item.qty,
          value:-(item.qty * item.price),
          unitCost:item.price,
          refType:'purchase-return',
          refId:returnId,
          refNumber:code,
          createdAt:now
        });
      });
      const journalLines = [];
      const clearing = this.supplierClearingAccount();
      if (replaceTotal > 0) journalLines.push({ accountId:clearing.id || 'acc5', debit:replaceTotal, credit:0, memo:'Klaim ganti barang ' + code });
      const creditApplied = Math.max(0, creditTotal - creditRemainder);
      if (creditApplied > 0) journalLines.push({ accountId:'acc7', debit:creditApplied, credit:0, memo:'Potongan utang supplier ' + code });
      if (creditRemainder > 0) journalLines.push({ accountId:'acc5', debit:creditRemainder, credit:0, memo:'Piutang supplier ' + code });
      const toolReturnTotal = rows.reduce((sum, item) => {
        const material = this.material(item.materialId);
        return (material.itemType || 'material') === 'tool' ? sum + item.qty * item.price : sum;
      }, 0);
      const materialReturnTotal = Math.max(0, total - toolReturnTotal);
      if (materialReturnTotal > 0) journalLines.push({ accountId:'acc4', debit:0, credit:materialReturnTotal, memo:'Persediaan keluar ' + code });
      if (toolReturnTotal > 0) journalLines.push({ accountId:'acc6', debit:0, credit:toolReturnTotal, memo:'Peralatan keluar ' + code });
      const journal = this.createSystemJournal({
        date:purchaseReturn.date,
        description:'Return pembelian ' + code,
        source:'purchase-return',
        sourceId:returnId,
        lines:journalLines
      });
      purchaseReturn.status = 'posted';
      purchaseReturn.replacementStatus = replaceTotal > 0 ? 'pending' : 'none';
      purchaseReturn.journalId = journal ? journal.id : '';
      purchaseReturn.apAdjustments = apAdjustments;
      purchaseReturn.postedAt = now;
      purchaseReturn.history = purchaseReturn.history || [];
      purchaseReturn.history.push({ action:'posted', by:this.currentUser, byRole:this.role, at:now, note:code });
      po.history = po.history || [];
      po.history.push({ action:'purchase-return', by:this.currentUser, byRole:this.role, at:now, note:code });
      if (creditRemainder > 0) {
        this.addSupplierReceivable({
          sourceType:'credit', sourceId:purchaseReturn.id, sourceCode:code, supplierId:purchaseReturn.supplierId,
          date:purchaseReturn.date, total:creditRemainder, note:'Ganti biaya ' + code
        });
      }
      this.rebuildAllMaterialCosts();
      this.persist();
      this.notify('Return pembelian ' + code + ' berhasil diposting');
    },
    get canApproveReturn() { return this.role === 'Manager'; },
    get canProcessSalesReturn() { return ['Admin','Manager','Supervisor','Developer','Logistik'].includes(this.role); },
    get canRefundCustomerCredit() { return ['Admin','Manager','Developer'].includes(this.role); },
    approvePurchaseReturn(pr) {
      if (!this.canApproveReturn) { this.notify('Approval return hanya dapat dilakukan oleh Manager', 'error'); return; }
      if (!pr || pr.status !== 'pending_approval') { this.notify('Return ini tidak menunggu persetujuan', 'error'); return; }
      this.askSave('approve-purchase-return', pr.id, 'Return pembelian ' + pr.code + ' akan disetujui dan diposting. Stok, jurnal, dan utang supplier akan disesuaikan.', 'Setujui & Posting');
    },
    openRejectPurchaseReturn(pr) {
      if (!this.canApproveReturn) { this.notify('Approval return hanya dapat dilakukan oleh Manager', 'error'); return; }
      this.purchaseReturnRejectId = pr.id;
      this.purchaseReturnRejectReason = '';
      this.purchaseReturnRejectOpen = true;
    },
    submitRejectPurchaseReturn() {
      const pr = this.purchaseReturns.find(item => item.id === this.purchaseReturnRejectId);
      if (!pr) return;
      if (!String(this.purchaseReturnRejectReason || '').trim()) { this.notify('Alasan penolakan wajib diisi', 'error'); return; }
      pr.status = 'rejected';
      pr.rejectedBy = this.currentUser;
      pr.rejectedAt = todayISO();
      pr.rejectReason = String(this.purchaseReturnRejectReason).trim();
      pr.history = pr.history || [];
      pr.history.push({ action:'rejected', by:this.currentUser, byRole:this.role, at:todayISO(), note:pr.rejectReason });
      this.purchaseReturnRejectOpen = false;
      this.persist();
      this.notify('Return pembelian ditolak');
    },
    viewPurchaseReturn(pr) {
      this.purchaseReturnSelectedId = pr.id;
      this.purchaseReturnDetailOpen = true;
    },
    voidPurchaseReturn(pr) {
      if (!pr || pr.status !== 'posted') { this.notify('Return ini tidak dapat dibatalkan', 'error'); return; }
      if (['partial','received'].includes(pr.replacementStatus)) { this.notify('Return yang penggantinya sudah diterima sebagian/tuntas tidak dapat dibatalkan', 'error'); return; }
      this.askConfirm('void-purchase-return', pr.id, 'Batalkan return?', 'Return ' + pr.code + ' akan dibatalkan. Stok, utang supplier, dan jurnal akan dikembalikan.');
    },
    receivePurchaseReturnReplacement(pr) {
      this.openPurchaseReturnReplacement(pr);
    },
    openPurchaseReturnReplacement(pr) {
      if (!pr || pr.status !== 'posted' || !['pending','partial'].includes(pr.replacementStatus)) {
        this.notify('Return ini tidak menunggu ganti barang', 'error');
        return;
      }
      this.purchaseReturnReplacementId = pr.id;
      this.purchaseReturnReplacementForm = {
        date:todayISO(),
        items:(pr.items || []).filter(item => item.action === 'replace').map(item => {
          const returnQty = Number(item.qty) || 0;
          const received = Number(item.receivedQty) || 0;
          return {
            materialId:item.materialId,
            name:this.materialName(item.materialId),
            unit:this.material(item.materialId).unit || '',
            returnQty,
            received,
            remaining:Math.max(0, returnQty - received),
            qtyNow:0,
            price:Number(item.price) || 0
          };
        })
      };
      this.purchaseReturnDetailOpen = false;
      this.purchaseReturnReplacementOpen = true;
    },
    savePurchaseReturnReplacement() {
      const pr = this.purchaseReturns.find(item => item.id === this.purchaseReturnReplacementId);
      if (!pr) return;
      const form = this.purchaseReturnReplacementForm;
      const rows = (form.items || []).filter(row => Number(row.qtyNow) > 0);
      if (!rows.length) { this.notify('Isi minimal 1 qty penerimaan', 'error'); return; }
      for (const row of rows) {
        if (Number(row.qtyNow) > Number(row.remaining) + 0.0001) {
          this.notify('Qty diterima melebihi sisa untuk ' + row.name, 'error');
          return;
        }
      }
      const now = form.date || todayISO();
      let total = 0;
      rows.forEach(row => {
        const qty = Number(row.qtyNow) || 0;
        const value = qty * (Number(row.price) || 0);
        total += value;
        const prItem = (pr.items || []).find(item => item.materialId === row.materialId);
        if (prItem) prItem.receivedQty = Math.min(Number(prItem.qty) || 0, (Number(prItem.receivedQty) || 0) + qty);
        const material = this.materials.find(item => item.id === row.materialId);
        if (material) {
          const oldQty = Number(material.stock) || 0;
          const oldValue = Number(material.stockValue) || 0;
          const newQty = oldQty + qty;
          const newValue = oldValue + value;
          material.stock = newQty;
          material.stockValue = newValue;
          material.avgCost = newQty > 0 ? newValue / newQty : (Number(row.price) || 0);
        }
        this.stockMovements.unshift({
          id:'mv' + Date.now() + Math.random().toString(16).slice(2),
          date:now,
          materialId:row.materialId,
          warehouseId:pr.warehouseId,
          type:'purchase-return-replacement',
          qty,
          value,
          unitCost:Number(row.price) || 0,
          refType:'purchase-return',
          refId:pr.id,
          refNumber:pr.code,
          createdAt:now
        });
      });
      const journal = this.createSystemJournal({
        date:now,
        description:'Penerimaan ganti barang ' + pr.code,
        source:'purchase-return-replacement',
        sourceId:pr.id,
        lines:[
          { accountId:'acc4', debit:total, credit:0, memo:'Persediaan ganti barang ' + pr.code },
          { accountId:this.supplierClearingAccount().id || 'acc33', debit:0, credit:total, memo:'Barang ganti supplier ' + pr.code }
        ]
      });
      const allReceived = (pr.items || []).filter(item => item.action === 'replace')
        .every(item => Number(item.receivedQty || 0) >= Number(item.qty || 0));
      pr.replacementStatus = allReceived ? 'received' : 'partial';
      pr.replacementAt = now;
      pr.replacementJournalIds = [...(pr.replacementJournalIds || []), journal ? journal.id : ''].filter(Boolean);
      pr.history = pr.history || [];
      pr.history.push({ action:allReceived ? 'replacement-received' : 'replacement-partial', by:this.currentUser, byRole:this.role, at:now, note:pr.code + ' • ' + this.rp(total) + ' • stok saja' });
      this.rebuildAllMaterialCosts();
      this.purchaseReturnReplacementOpen = false;
      this.persist();
      this.notify(allReceived ? 'Ganti barang ' + pr.code + ' diterima lengkap' : 'Penerimaan ganti barang ' + pr.code + ' disimpan sebagian');
    },
    voidPurchaseReturnDocument(pr) {
      if (!pr || pr.status !== 'posted') return;
      const now = todayISO();
      (pr.items || []).forEach(item => {
        const material = this.materials.find(row => row.id === item.materialId);
        if (material) {
          const oldQty = Number(material.stock) || 0;
          const oldValue = Number(material.stockValue) || 0;
          const newQty = oldQty + item.qty;
          const newValue = oldValue + item.qty * item.price;
          material.stock = newQty;
          material.stockValue = newValue;
          material.avgCost = newQty > 0 ? newValue / newQty : item.price;
        }
        this.stockMovements.unshift({
          id:'mv' + Date.now() + Math.random().toString(16).slice(2),
          date:now,
          materialId:item.materialId,
          warehouseId:pr.warehouseId,
          type:'purchase-return-void',
          qty:item.qty,
          value:item.qty * item.price,
          unitCost:item.price,
          refType:'purchase-return',
          refId:pr.id,
          refNumber:pr.code,
          createdAt:now
        });
        const po = this.purchaseOrders.find(row => row.id === pr.poId);
        const poItem = po ? (po.items || []).find(row => row.materialId === item.materialId) : null;
        if (poItem) poItem.returnedQty = Math.max(0, Number(poItem.returnedQty || 0) - item.qty);
      });
      (pr.apAdjustments || []).forEach(adjustment => {
        const payable = this.payables.find(row => row.id === adjustment.payableId);
        if (!payable) return;
        payable.unpaid = (Number(payable.unpaid) || 0) + (Number(adjustment.amount) || 0);
        payable.total = (Number(payable.total) || 0) + (Number(adjustment.amount) || 0);
        payable.status = payable.unpaid <= 0 ? 'paid' : (Number(payable.paid) > 0 ? 'partial' : 'unpaid');
        payable.history = payable.history || [];
        payable.history.push({ action:'purchase-return-void', by:this.currentUser, byRole:this.role, at:now, note:pr.code });
      });
      this.supplierReceivables = (this.supplierReceivables || []).filter(row => !(row.sourceId === pr.id && !(row.payments || []).length));
      const journal = this.journals.find(item => item.id === pr.journalId);
      if (journal && journal.status === 'posted') {
        journal.status = 'void';
        journal.voidReason = 'Return pembelian dibatalkan';
        journal.history = journal.history || [];
        journal.history.push({ action:'void', by:this.currentUser, byRole:this.role, at:now, note:'Return pembelian dibatalkan' });
      }
      pr.status = 'void';
      pr.voidedAt = now;
      pr.voidedBy = this.currentUser;
      pr.history = pr.history || [];
      pr.history.push({ action:'void', by:this.currentUser, byRole:this.role, at:now, note:'' });
      this.rebuildAllMaterialCosts();
      this.persist();
      this.notify('Return pembelian ' + pr.code + ' dibatalkan');
    },
    /* ---------- CHART OF ACCOUNTS ---------- */
    coaSearch: '', coaType: '', coaStatus: '', accountModalOpen: false, accountEditId: null,
    accountForm: { code:'', name:'', type:'asset', normalBalance:'debit', parentId:'', isCashBank:false, status:true, description:'' },
    accountById(id) { return this.accounts.find(account => account.id === id) || {}; },
    accountName(id) { return this.accountById(id).name || '-'; },
    accountCode(id) { return this.accountById(id).code || '-'; },
    ensureOpeningBalanceAccount() {
      let changed = false;
      if (!this.accounts.some(account => account.code === '3-1100')) {
        this.accounts.push({
          id:'acc22', code:'3-1100', name:'Saldo Awal', type:'equity', normalBalance:'credit',
          parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true,
          description:'Akun penyeimbang saldo awal'
        });
        changed = true;
      }
      if (changed) this.accounts.sort((a, b) => String(a.code).localeCompare(String(b.code)));
      const companyCash = (this.accounts || []).find(account => account.code === '1-1100');
      if (companyCash && companyCash.name === 'Kas') {
        companyCash.name = 'Kas Perusahaan';
        companyCash.description = companyCash.description === 'Kas tunai' ? 'Kas tunai perusahaan' : (companyCash.description || 'Kas tunai perusahaan');
        changed = true;
      }
      if (!(this.accounts || []).some(account => account.code === '1-1110')) {
        this.accounts.push({
          id:'accKasKecil', code:'1-1110', name:'Kas Kecil', type:'asset', normalBalance:'debit', parentId:null,
          isCashBank:true, isSystem:false, isLocked:false, cashType:'cash', bankName:'', accountNumber:'',
          accountHolder:'', branch:'', status:true, description:'Kas kecil yang disisihkan dari kas perusahaan'
        });
        changed = true;
      }
      return changed;
    },
    ensureCashBankAccounts() {
      let changed = false;
      (this.accounts || []).forEach(account => {
        if (!account.isCashBank || account.type !== 'asset') return;
        if (account.cashType !== 'cash' && account.cashType !== 'bank') {
          account.cashType = account.code === '1-1100' ? 'cash' : 'bank';
          changed = true;
        }
        if (account.cashType === 'bank') {
          const defaults = account.code === '1-1200'
            ? { bankName:'BCA', accountNumber:'1234567890', accountHolder:'CV Tou Masagena Mineral', branch:'Balikpapan' }
            : { bankName:'', accountNumber:'', accountHolder:'', branch:'' };
          ['bankName','accountNumber','accountHolder','branch'].forEach(key => {
            if (account[key] === undefined) { account[key] = defaults[key]; changed = true; }
          });
        }
      });
      return changed;
    },
    accountTypeLabel(type) {
      return { asset:'Aset', liability:'Kewajiban', equity:'Ekuitas', revenue:'Pendapatan', expense:'Beban' }[type] || type;
    },
    accountNormalLabel(balance) {
      return { debit:'Debit', credit:'Kredit' }[balance] || balance;
    },
    defaultNormalBalance(type) {
      return ['liability','equity','revenue'].includes(type) ? 'credit' : 'debit';
    },
    get filteredAccounts() {
      const q = this.coaSearch.toLowerCase();
      return this.accounts.filter(account => {
        if (q && !(account.code + ' ' + account.name).toLowerCase().includes(q)) return false;
        if (this.coaType && account.type !== this.coaType) return false;
        if (this.coaStatus && String(account.status) !== this.coaStatus) return false;
        return true;
      });
    },
    accountsByType(type) {
      return this.filteredAccounts.filter(account => account.type === type).sort((a, b) => String(a.code).localeCompare(String(b.code)));
    },
    accountBalance(id) {
      const account = this.accountById(id);
      let debit = 0;
      let credit = 0;
      this.journals.filter(journal => journal.status === 'posted').forEach(journal => {
        (journal.lines || []).forEach(line => {
          if (line.accountId !== id) return;
          debit += Number(line.debit) || 0;
          credit += Number(line.credit) || 0;
        });
      });
      return (account.normalBalance === 'credit') ? credit - debit : debit - credit;
    },
    accountUsed(id) {
      return this.journals.some(journal => (journal.lines || []).some(line => line.accountId === id));
    },
    openAccount(account = null) {
      if (account && account.isSystem) { this.notify('Akun sistem tidak dapat diedit', 'error'); return; }
      this.accountEditId = account ? account.id : null;
      this.accountForm = account
        ? {
            code:account.code, name:account.name, type:account.type,
            normalBalance:account.normalBalance, parentId:account.parentId || '',
            isCashBank:account.isCashBank, status:account.status, description:account.description || ''
          }
        : { code:'', name:'', type:'asset', normalBalance:'debit', parentId:'', isCashBank:false, status:true, description:'' };
      this.accountModalOpen = true;
    },
    saveAccount() {
      if (!this.accountForm.code.trim() || !this.accountForm.name.trim()) {
        this.notify('Kode dan nama akun wajib diisi', 'error');
        return;
      }
      const code = this.accountForm.code.trim();
      const duplicate = this.accounts.find(account => account.id !== this.accountEditId && account.code.toLowerCase() === code.toLowerCase());
      if (duplicate) { this.notify('Kode akun sudah dipakai', 'error'); return; }
      const normalBalance = this.accountForm.normalBalance || this.defaultNormalBalance(this.accountForm.type);
      if (this.accountEditId) {
        const account = this.accountById(this.accountEditId);
        if (!account.id || account.isSystem) { this.notify('Akun sistem tidak dapat diedit', 'error'); return; }
        Object.assign(account, {
          code,
          name:this.accountForm.name.trim(),
          type:this.accountForm.type,
          normalBalance,
          parentId:this.accountForm.parentId || null,
          isCashBank:!!this.accountForm.isCashBank,
          status:!!this.accountForm.status,
          description:this.accountForm.description || ''
        });
        this.notify('Akun berhasil diperbarui');
      } else {
        this.accounts.push({
          id:'acc' + Date.now(),
          code,
          name:this.accountForm.name.trim(),
          type:this.accountForm.type,
          normalBalance,
          parentId:this.accountForm.parentId || null,
          isCashBank:!!this.accountForm.isCashBank,
          isSystem:false,
          isLocked:false,
          status:!!this.accountForm.status,
          description:this.accountForm.description || ''
        });
        this.notify('Akun baru berhasil ditambahkan');
      }
      this.accountModalOpen = false;
      this.persist();
    },
    deleteAccount(account) {
      if (account.isSystem) { this.notify('Akun sistem tidak dapat dihapus', 'error'); return; }
      if (this.accountUsed(account.id)) { this.notify('Akun sudah dipakai pada jurnal', 'error'); return; }
      this.askConfirm('delete-account', account.id, 'Hapus akun?', 'Akun ' + account.code + ' — ' + account.name + ' akan dihapus.');
    },

    /* ---------- CASH & BANK ACCOUNTS ---------- */
    bankAccountSearch: '', bankAccountType: '', bankAccountStatus: '',
    bankAccountModalOpen: false, bankAccountEditId: null,
    bankAccountForm: { code:'', name:'', cashType:'bank', bankName:'', accountNumber:'', accountHolder:'', branch:'', status:true, description:'' },
    bankTransferModalOpen: false,
    bankTransferForm: { date:todayISO(), fromId:'', toId:'', amount:0, note:'' },
    get canManageBankAccounts() { return ['Admin','Developer'].includes(this.role); },
    get cashBankAccounts() {
      return (this.accounts || [])
        .filter(account => account.type === 'asset' && account.isCashBank)
        .sort((a, b) => String(a.code).localeCompare(String(b.code)));
    },
    get activeCashAccounts() { return this.cashBankAccounts.filter(account => account.status && account.cashType === 'cash'); },
    get activeBankAccounts() { return this.cashBankAccounts.filter(account => account.status && account.cashType === 'bank'); },
    get defaultCashAccountId() {
      const primary = this.activeCashAccounts.find(account => account.code === '1-1100');
      return primary ? primary.id : (this.activeCashAccounts[0] ? this.activeCashAccounts[0].id : '');
    },
    get defaultBankAccountId() {
      return this.activeBankAccounts[0] ? this.activeBankAccounts[0].id : '';
    },
    accountByCode(code) { return (this.accounts || []).find(account => account.code === code) || {}; },
    bankAccountKind(account) { return account && account.cashType === 'cash' ? 'Kas' : 'Bank'; },
    get filteredBankAccounts() {
      const q = String(this.bankAccountSearch || '').toLowerCase();
      return this.cashBankAccounts.filter(account => {
        if (q && !(account.code + ' ' + account.name + ' ' + (account.bankName || '') + ' ' + (account.accountNumber || '') + ' ' + (account.accountHolder || '')).toLowerCase().includes(q)) return false;
        if (this.bankAccountType && (account.cashType || 'bank') !== this.bankAccountType) return false;
        if (this.bankAccountStatus && String(account.status) !== this.bankAccountStatus) return false;
        return true;
      });
    },
    get bankAccountTotals() {
      return this.cashBankAccounts.reduce((totals, account) => {
        const balance = Number(this.accountBalance(account.id)) || 0;
        totals.total += balance;
        if (account.cashType === 'cash') totals.cash += balance; else totals.bank += balance;
        totals.count += 1;
        return totals;
      }, { total:0, cash:0, bank:0, count:0 });
    },
    bankAccountLastDate(account) {
      let last = '';
      (this.journals || []).filter(journal => journal.status === 'posted').forEach(journal => {
        if (!(journal.lines || []).some(line => line.accountId === account.id)) return;
        if (String(journal.date) > last) last = journal.date;
      });
      return last;
    },
    nextBankAccountCode() {
      const used = new Set((this.accounts || []).map(account => String(account.code)));
      let n = 1201;
      while (used.has('1-' + n)) n += 1;
      return '1-' + n;
    },
    openBankAccount(account = null) {
      if (!this.canManageBankAccounts) { this.notify('Hanya Admin atau Developer yang dapat mengelola rekening', 'error'); return; }
      this.bankAccountEditId = account ? account.id : null;
      this.bankAccountForm = account
        ? {
            code:account.code,
            name:account.name,
            cashType:account.cashType || (account.code === '1-1100' ? 'cash' : 'bank'),
            bankName:account.bankName || '',
            accountNumber:account.accountNumber || '',
            accountHolder:account.accountHolder || '',
            branch:account.branch || '',
            status:account.status !== false,
            description:account.description || ''
          }
        : { code:this.nextBankAccountCode(), name:'', cashType:'bank', bankName:'', accountNumber:'', accountHolder:'', branch:'', status:true, description:'' };
      this.bankAccountModalOpen = true;
    },
    saveBankAccount() {
      if (!this.canManageBankAccounts) { this.notify('Hanya Admin atau Developer yang dapat mengelola rekening', 'error'); return; }
      const form = this.bankAccountForm;
      const name = String(form.name || '').trim();
      if (!name) { this.notify('Nama rekening wajib diisi', 'error'); return; }
      const cashType = form.cashType === 'cash' ? 'cash' : 'bank';
      const bankName = String(form.bankName || '').trim();
      const accountNumber = String(form.accountNumber || '').trim();
      const accountHolder = String(form.accountHolder || '').trim();
      if (cashType === 'bank' && (!bankName || !accountNumber || !accountHolder)) {
        this.notify('Nama bank, nomor rekening, dan atas nama wajib diisi', 'error');
        return;
      }
      const code = String(form.code || '').trim() || this.nextBankAccountCode();
      const duplicate = (this.accounts || []).find(account => account.id !== this.bankAccountEditId && String(account.code).toLowerCase() === code.toLowerCase());
      if (duplicate) { this.notify('Kode rekening sudah dipakai akun lain', 'error'); return; }
      const payload = {
        code, name, cashType, type:'asset', normalBalance:'debit', isCashBank:true,
        status:form.status !== false, description:String(form.description || '').trim(),
        bankName:cashType === 'bank' ? bankName : '',
        accountNumber:cashType === 'bank' ? accountNumber : '',
        accountHolder:cashType === 'bank' ? accountHolder : '',
        branch:cashType === 'bank' ? String(form.branch || '').trim() : ''
      };
      if (this.bankAccountEditId) {
        const account = this.accountById(this.bankAccountEditId);
        if (!account.id) { this.notify('Rekening tidak ditemukan', 'error'); return; }
        Object.assign(account, payload);
        this.notify('Rekening berhasil diperbarui');
      } else {
        this.accounts.push({ id:'acc' + Date.now(), isSystem:false, isLocked:false, ...payload });
        this.notify('Rekening baru berhasil ditambahkan');
      }
      this.accounts.sort((a, b) => String(a.code).localeCompare(String(b.code)));
      this.bankAccountModalOpen = false;
      this.persist();
    },
    toggleBankAccount(account) {
      if (!this.canManageBankAccounts) { this.notify('Hanya Admin atau Developer yang dapat mengelola rekening', 'error'); return; }
      if (!account || !account.id) return;
      account.status = !account.status;
      this.persist();
      this.notify('Rekening ' + account.name + (account.status ? ' diaktifkan' : ' dinonaktifkan'));
    },
    deleteBankAccount(account) {
      if (!this.canManageBankAccounts) { this.notify('Hanya Admin atau Developer yang dapat mengelola rekening', 'error'); return; }
      if (!account || !account.id) return;
      if (this.accountUsed(account.id)) { this.notify('Rekening sudah dipakai jurnal. Nonaktifkan saja.', 'error'); return; }
      this.askConfirm('delete-bank-account', account.id, 'Hapus rekening?', 'Rekening ' + account.code + ' — ' + account.name + ' akan dihapus.');
    },
    get bankTransferAccounts() { return this.cashBankAccounts.filter(account => account.status); },
    openBankTransfer() {
      const accounts = this.bankTransferAccounts;
      if (accounts.length < 2) { this.notify('Minimal 2 rekening aktif untuk mutasi', 'error'); return; }
      this.bankTransferForm = {
        date:todayISO(),
        fromId:accounts[0].id,
        toId:(accounts[1] || accounts[0]).id,
        amount:0,
        note:''
      };
      this.bankTransferModalOpen = true;
    },
    saveBankTransfer(confirmed = false) {
      const form = this.bankTransferForm;
      const from = this.accountById(form.fromId);
      const to = this.accountById(form.toId);
      const amount = Math.max(0, Number(form.amount) || 0);
      if (!from.id || !to.id || !from.isCashBank || !to.isCashBank) { this.notify('Pilih rekening asal dan tujuan', 'error'); return; }
      if (from.id === to.id) { this.notify('Rekening asal dan tujuan tidak boleh sama', 'error'); return; }
      if (!from.status || !to.status) { this.notify('Rekening harus aktif', 'error'); return; }
      if (amount <= 0) { this.notify('Nominal mutasi harus lebih dari 0', 'error'); return; }
      const available = Number(this.accountBalance(from.id)) || 0;
      if (amount > available + 0.0001) { this.notify('Saldo rekening asal tidak mencukupi', 'error'); return; }
      if (!confirmed) {
        this.askSave('bank-transfer', null,
          'Mutasi ' + this.rp(amount) + ' dari ' + from.name + ' ke ' + to.name + '. Jurnal otomatis: Dr ' + to.name + ' / Cr ' + from.name + '.',
          'Mutasi');
        return;
      }
      const description = 'Mutasi rekening ' + from.name + ' → ' + to.name + (String(form.note || '').trim() ? ' • ' + String(form.note).trim() : '');
      const journal = this.createSystemJournal({
        date:form.date || todayISO(),
        description,
        source:'bank-transfer',
        sourceId:'bt' + Date.now(),
        by:this.currentUser,
        byRole:this.role,
        lines:[
          { accountId:to.id, debit:amount, credit:0, memo:'Mutasi masuk' },
          { accountId:from.id, debit:0, credit:amount, memo:'Mutasi keluar' }
        ]
      });
      if (!journal) { this.notify('Mutasi rekening gagal disimpan', 'error'); return; }
      this.bankTransferModalOpen = false;
      this.persist();
      this.notify('Mutasi rekening berhasil disimpan');
    },
    get bankTransfers() {
      return (this.journals || [])
        .filter(journal => journal.source === 'bank-transfer' && journal.status === 'posted')
        .sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.code).localeCompare(String(a.code)))
        .map(journal => {
          const lines = journal.lines || [];
          const credit = lines.find(line => Number(line.credit) > 0) || {};
          const debit = lines.find(line => Number(line.debit) > 0) || {};
          return {
            id:journal.id,
            code:journal.code,
            date:journal.date,
            fromId:credit.accountId || '',
            toId:debit.accountId || '',
            from:this.accountName(credit.accountId),
            to:this.accountName(debit.accountId),
            amount:Number(debit.debit) || 0,
            note:journal.description || ''
          };
        });
    },

    /* ---------- JOURNAL ---------- */
    journalSearch: '', journalStatus: '', journalDateFrom: '', journalDateTo: '',
    journalSelectedId: null, journalDetailOpen: false, journalEditId: null,
    journalVoidOpen: false, journalVoidId: null, journalVoidReason: '',
    journalForm: {
      date:todayISO(),
      description:'',
      lines:[
        { accountId:'', debit:0, credit:0, memo:'' },
        { accountId:'', debit:0, credit:0, memo:'' }
      ]
    },
    get filteredJournals() {
      const q = this.journalSearch.toLowerCase();
      return this.journals.filter(journal => {
        if (q && !(journal.code + ' ' + journal.description).toLowerCase().includes(q)) return false;
        if (this.journalStatus && journal.status !== this.journalStatus) return false;
        if (this.journalDateFrom && journal.date < this.journalDateFrom) return false;
        if (this.journalDateTo && journal.date > this.journalDateTo) return false;
        return true;
      });
    },
    get selectedJournal() {
      return this.journals.find(journal => journal.id === this.journalSelectedId) || this.journals[0] || {};
    },
    get canVoidJournal() { return ['Admin','Manager','Developer'].includes(this.role); },
    get journalDebitTotal() {
      return (this.journalForm.lines || []).reduce((sum, line) => sum + (Number(line.debit) || 0), 0);
    },
    get journalCreditTotal() {
      return (this.journalForm.lines || []).reduce((sum, line) => sum + (Number(line.credit) || 0), 0);
    },
    get journalDifference() { return this.journalDebitTotal - this.journalCreditTotal; },
    journalTotals(journal) {
      const debit = (journal.lines || []).reduce((sum, line) => sum + (Number(line.debit) || 0), 0);
      const credit = (journal.lines || []).reduce((sum, line) => sum + (Number(line.credit) || 0), 0);
      return { debit, credit };
    },
    get journalStats() {
      const posted = this.journals.filter(journal => journal.status === 'posted');
      const debit = posted.reduce((sum, journal) => sum + this.journalTotals(journal).debit, 0);
      const credit = posted.reduce((sum, journal) => sum + this.journalTotals(journal).credit, 0);
      return {
        draft: this.journals.filter(journal => journal.status === 'draft').length,
        posted: posted.length,
        voided: this.journals.filter(journal => journal.status === 'void').length,
        debit,
        credit,
        difference: debit - credit
      };
    },
    journalStatusBadge(status) {
      return { draft:'badge-slate', posted:'badge-green', void:'badge-red' }[status] || 'badge-slate';
    },
    journalStatusLabel(status) {
      return { draft:'Draft', posted:'Diposting', void:'Dibatalkan' }[status] || status;
    },
    journalSourceLabel(journal) {
      const source = (journal && journal.source) || 'manual';
      return {
        manual:'Manual',
        receipt:'Penerimaan Barang',
        income:'Pendapatan Lainnya',
        expense:'Pengeluaran Lainnya',
        'purchase-return':'Return Pembelian',
        'purchase-return-replacement':'Ganti Barang',
        'payable-payment':'Pembayaran Utang',
        'bank-transfer':'Mutasi Rekening',
        opening:'Saldo Awal'
      }[source] || source;
    },
    journalAccountOptions() {
      return this.accounts.filter(account => account.status && !account.isLocked).sort((a, b) => String(a.code).localeCompare(String(b.code)));
    },
    startJournalCreate() {
      this.journalEditId = null;
      this.journalForm = {
        date:todayISO(),
        description:'',
        lines:[
          { accountId:'', debit:0, credit:0, memo:'' },
          { accountId:'', debit:0, credit:0, memo:'' }
        ]
      };
      this.go('journal-create');
    },
    startJournalEdit(journal) {
      if (!journal || journal.status !== 'draft') { this.notify('Hanya jurnal draft yang dapat diedit', 'error'); return; }
      this.journalEditId = journal.id;
      this.journalForm = {
        date:journal.date,
        description:journal.description,
        lines:(journal.lines || []).map(line => ({
          accountId:line.accountId,
          debit:line.debit,
          credit:line.credit,
          memo:line.memo || ''
        }))
      };
      if (!this.journalForm.lines.length) this.addJournalLine();
      this.go('journal-create');
    },
    addJournalLine() {
      this.journalForm.lines.push({ accountId:'', debit:0, credit:0, memo:'' });
    },
    removeJournalLine(index) {
      this.journalForm.lines.splice(index, 1);
      if (!this.journalForm.lines.length) this.addJournalLine();
    },
    validateJournalLines(lines) {
      if (!this.journalForm.date) return 'Tanggal jurnal wajib diisi';
      if (!this.journalForm.description.trim()) return 'Keterangan jurnal wajib diisi';
      const rows = (lines || []).filter(line => line.accountId || Number(line.debit) > 0 || Number(line.credit) > 0);
      if (rows.length < 2) return 'Jurnal minimal memiliki 2 baris';
      let debit = 0;
      let credit = 0;
      for (const line of rows) {
        const account = this.accountById(line.accountId);
        if (!account.id || !account.status) return 'Akun tidak aktif atau tidak ditemukan';
        if (account.isLocked) return 'Akun ' + account.name + ' terkunci dari jurnal manual';
        const d = Number(line.debit) || 0;
        const c = Number(line.credit) || 0;
        if (d < 0 || c < 0) return 'Nilai debit/kredit tidak boleh negatif';
        if (d > 0 && c > 0) return 'Satu baris hanya boleh debit atau kredit';
        if (d === 0 && c === 0) return 'Setiap baris harus memiliki nilai debit atau kredit';
        debit += d;
        credit += c;
      }
      if (Math.abs(debit - credit) > 0.0001) return 'Total debit dan kredit harus seimbang';
      if (debit <= 0) return 'Total jurnal harus lebih dari 0';
      return null;
    },
    saveJournal(post = false, confirmed = false) {
      const error = this.validateJournalLines(this.journalForm.lines);
      if (error) { this.notify(error, 'error'); return; }
      const lines = this.journalForm.lines
        .filter(line => line.accountId)
        .map(line => ({
          accountId:line.accountId,
          debit:Number(line.debit) || 0,
          credit:Number(line.credit) || 0,
          memo:line.memo || ''
        }));
      if (!confirmed) {
        const debit = lines.reduce((sum, line) => sum + line.debit, 0);
        this.askSave(
          'save-journal-form',
          post ? 'post' : 'draft',
          (post ? 'Jurnal akan diposting dan memengaruhi saldo akun.' : 'Draft jurnal akan disimpan.') + ' ' + (this.journalForm.description || 'Tanpa keterangan') + ' • total ' + this.rp(debit) + '.',
          post ? 'Posting' : 'Simpan'
        );
        return;
      }
      const now = todayISO();
      if (this.journalEditId) {
        const journal = this.journals.find(item => item.id === this.journalEditId);
        if (!journal || journal.status !== 'draft') { this.notify('Jurnal ini tidak dapat diedit', 'error'); return; }
        journal.date = this.journalForm.date;
        journal.description = this.journalForm.description.trim();
        journal.lines = lines;
        if (post) {
          journal.status = 'posted';
          journal.postedBy = this.currentUser;
          journal.postedAt = now;
          journal.history.push({ action:'posted', by:this.currentUser, byRole:this.role, at:now, note:'' });
        }
        this.notify(post ? 'Jurnal diposting' : 'Draft jurnal diperbarui');
      } else {
        const journal = {
          id:'ju' + Date.now(),
          code:docCode('JU', this.journalForm.date, nextDocSeq(this.journals, 'JU', this.journalForm.date)),
          date:this.journalForm.date,
          description:this.journalForm.description.trim(),
          source:'manual',
          status:post ? 'posted' : 'draft',
          lines,
          postedBy:post ? this.currentUser : '',
          postedAt:post ? now : '',
          voidReason:'',
          createdBy:this.currentUser,
          history:[{ action:post ? 'posted' : 'draft', by:this.currentUser, byRole:this.role, at:now, note:'' }]
        };
        this.journals.unshift(journal);
        this.journalSelectedId = journal.id;
        this.notify(post ? 'Jurnal berhasil diposting' : 'Draft jurnal berhasil dibuat');
      }
      this.persist();
      this.go('journals');
    },
    viewJournal(journal) { this.journalSelectedId = journal.id; this.journalDetailOpen = true; },
    postJournal(journal) {
      if (journal.status !== 'draft') { this.notify('Hanya jurnal draft yang dapat diposting', 'error'); return; }
      this.journalForm = { date:journal.date, description:journal.description, lines:(journal.lines || []).map(line => ({ ...line })) };
      const error = this.validateJournalLines(journal.lines);
      if (error) { this.notify(error, 'error'); return; }
      this.askSave('post-journal', journal.id, 'Jurnal ' + journal.code + ' akan diposting dan memengaruhi saldo akun.', 'Posting');
    },
    voidJournal(journal) {
      if (journal.status !== 'posted') { this.notify('Hanya jurnal posted yang dapat di-void', 'error'); return; }
      if (journal.source !== 'manual') { this.notify('Jurnal otomatis harus dikoreksi dari dokumen sumbernya', 'error'); return; }
      if (!this.canVoidJournal) { this.notify('Anda tidak berhak void jurnal', 'error'); return; }
      this.journalVoidId = journal.id;
      this.journalVoidReason = '';
      this.journalVoidOpen = true;
    },
    submitVoidJournal() {
      const journal = this.journals.find(item => item.id === this.journalVoidId);
      if (!journal) return;
      if (!this.journalVoidReason.trim()) { this.notify('Alasan void wajib diisi', 'error'); return; }
      journal.status = 'void';
      journal.voidReason = this.journalVoidReason.trim();
      journal.history = journal.history || [];
      journal.history.push({ action:'void', by:this.currentUser, byRole:this.role, at:todayISO(), note:journal.voidReason });
      this.journalVoidOpen = false;
      this.persist();
      this.notify('Jurnal di-void');
    },
    deleteJournal(journal) {
      if (journal.status !== 'draft') { this.notify('Hanya jurnal draft yang dapat dihapus', 'error'); return; }
      this.askConfirm('delete-journal', journal.id, 'Hapus jurnal?', 'Draft jurnal ' + journal.code + ' akan dihapus.');
    },

    /* ---------- OPENING BALANCE ---------- */
    openingMode: 'quick',
    openingDate: todayISO(),
    openingQuickAmounts: {},
    openingFullAmounts: {},
    openingNote: '',
    get openingAccount() { return this.accounts.find(account => account.code === '3-1100') || {}; },
    get openingPostedJournal() { return this.journals.find(journal => journal.source === 'opening' && journal.status === 'posted') || null; },
    get openingJournalView() { return this.openingPostedJournal || {}; },
    get openingQuickAccounts() {
      return this.accounts
        .filter(account => account.isCashBank && account.type === 'asset' && account.status)
        .sort((a, b) => String(a.code).localeCompare(String(b.code)));
    },
    get openingFullAccounts() {
      return this.accounts
        .filter(account => ['asset', 'liability', 'equity'].includes(account.type) && account.code !== '3-1100')
        .sort((a, b) => String(a.code).localeCompare(String(b.code)));
    },
    openingQuickAmount(id) { return Number(this.openingQuickAmounts[id]) || 0; },
    setOpeningQuick(id, value) {
      this.openingQuickAmounts = { ...this.openingQuickAmounts, [id]: Math.max(0, Number(value) || 0) };
    },
    openingFullRow(id) { return this.openingFullAmounts[id] || { debit:0, credit:0 }; },
    openingDebit(id) { return Number(this.openingFullRow(id).debit) || 0; },
    openingCredit(id) { return Number(this.openingFullRow(id).credit) || 0; },
    setOpeningFull(id, side, value) {
      const row = { ...this.openingFullRow(id) };
      const amount = Math.max(0, Number(value) || 0);
      if (side === 'debit') {
        row.debit = amount;
        if (amount > 0) row.credit = 0;
      } else {
        row.credit = amount;
        if (amount > 0) row.debit = 0;
      }
      this.openingFullAmounts = { ...this.openingFullAmounts, [id]: row };
    },
    get openingRows() {
      if (this.openingMode === 'quick') {
        return this.openingQuickAccounts
          .map(account => ({ accountId:account.id, debit:this.openingQuickAmount(account.id), credit:0 }))
          .filter(row => row.debit > 0);
      }
      return this.openingFullAccounts
        .map(account => ({ accountId:account.id, debit:this.openingDebit(account.id), credit:this.openingCredit(account.id) }))
        .filter(row => row.debit > 0 || row.credit > 0);
    },
    get openingTotals() {
      return this.openingRows.reduce((sum, row) => ({
        debit:sum.debit + row.debit,
        credit:sum.credit + row.credit
      }), { debit:0, credit:0 });
    },
    get openingBalancingAmount() { return Math.abs(this.openingTotals.debit - this.openingTotals.credit); },
    get openingBalancingSide() {
      const difference = this.openingTotals.debit - this.openingTotals.credit;
      if (difference > 0) return 'credit';
      if (difference < 0) return 'debit';
      return '';
    },
    get openingPostingLines() {
      const lines = this.openingRows.map(row => ({
        accountId:row.accountId,
        debit:row.debit,
        credit:row.credit,
        memo:'Saldo awal'
      }));
      const amount = this.openingBalancingAmount;
      if (amount > 0 && this.openingAccount.id) {
        lines.push({
          accountId:this.openingAccount.id,
          debit:this.openingBalancingSide === 'debit' ? amount : 0,
          credit:this.openingBalancingSide === 'credit' ? amount : 0,
          memo:'Saldo awal'
        });
      }
      return lines.filter(line => line.debit > 0 || line.credit > 0);
    },
    get openingHasAmounts() { return this.openingRows.length > 0; },
    get openingPreviousJournals() {
      return this.journals.filter(journal =>
        journal.status === 'posted' && journal.source !== 'opening' && journal.date < this.openingDate
      );
    },
    resetOpeningForm() {
      this.openingMode = 'quick';
      this.openingDate = todayISO();
      this.openingQuickAmounts = {};
      this.openingFullAmounts = {};
      this.openingNote = '';
    },
    confirmOpeningBalance() {
      if (this.openingPostedJournal) { this.notify('Saldo awal sudah diposting. Void terlebih dahulu untuk mengubah.', 'error'); return; }
      if (!this.openingDate) { this.notify('Tanggal saldo awal wajib diisi', 'error'); return; }
      if (!this.openingRows.length) { this.notify('Isi minimal satu saldo akun', 'error'); return; }
      this.askConfirm('post-opening', null, 'Posting saldo awal?', 'Saldo awal akan membuat jurnal pembuka dan langsung memengaruhi Neraca Saldo, Neraca, dan Buku Besar.', false, 'Posting');
    },
    saveOpeningBalance() {
      if (this.openingPostedJournal) { this.notify('Saldo awal sudah diposting. Void terlebih dahulu untuk mengubah.', 'error'); return; }      if (!this.openingDate) { this.notify('Tanggal saldo awal wajib diisi', 'error'); return; }
      if (!this.openingRows.length) { this.notify('Isi minimal satu saldo akun', 'error'); return; }
      if (!this.openingAccount.id) { this.notify('Akun Saldo Awal tidak ditemukan', 'error'); return; }
      const lines = this.openingPostingLines;
      const journal = this.createSystemJournal({
        date:this.openingDate,
        description:'Saldo awal per ' + this.openingDate + (this.openingNote ? ' — ' + this.openingNote : ''),
        source:'opening',
        sourceId:'opening-balance',
        lines,
        by:this.currentUser,
        byRole:this.role
      });
      if (!journal) { this.notify('Saldo awal belum seimbang', 'error'); return; }
      this.persist();
      this.notify('Saldo awal berhasil diposting');
    },
    voidOpeningBalance() {
      const journal = this.openingPostedJournal;
      if (!journal) return;
      this.askConfirm('void-opening', journal.id, 'Batalkan saldo awal?', 'Jurnal saldo awal ' + journal.code + ' akan dibatalkan. Laporan akan kembali tanpa saldo awal sampai diposting ulang.', true, 'Batalkan');
    },

    /* ---------- HPP ---------- */
    hppTab: 'daily',
    hppBulananSearch: '', hppBulananStatus: '', hppBulananPeriodFilter: '',
    hppBulananForm: null, hppBulananEditId: null, hppBulananDetailId: null,
    hppBulananRevisionOpen: false, hppBulananRevisionId: null, hppBulananRevisionReason: '',
    hppBulananBonusQtyOpen: false, hppBulananBonusQtyIndex: null, hppBulananBonusQtyValue: 0, hppBulananBonusQtyNote: '',
    hppBulananSelfTestResult: null,
    employeeSearch: '', employeeGroup: '', employeeStatus: '',
    employeeModalOpen: false, employeeEditId: null,
    employeeDetailOpen: false, employeeDetailId: null,
    exportModalOpen: false, exportKind: 'employees', exportFormat: 'csv', exportFrom: '', exportTo: '',
    navCollapsedGroups: [],
    employeeForm: { nip:'', pin:'', name:'', group:'Produksi', position:'Operator Mesin', contractType:'Tetap', joinDate:todayISO(), status:true, resignDate:'', basicSalary:0, mealPerDay:20000, bank:'', accountNumber:'', bpjsKetenagakerjaan:'', bpjsKesehatan:'', note:'', photo:'' },
    attendancePeriod: previousMonthKey(todayISO().slice(0, 7)),
    attendanceTab: 'recap',
    attendanceView: 'list', attendanceRecapId: null,
    attendanceDepartment: '', attendanceEmployeeSearch: '',
    attendanceRecapModalOpen: false, attendanceRecapPeriod: todayISO().slice(0, 7),
    perizinanSearch: '', perizinanEmployee: '', perizinanType: '', perizinanFrom: '', perizinanTo: '',
    attendanceNoteEditKey: null,
    overtimeModalOpen: false, overtimeEditKey: null,
    overtimeForm: { employeeId:'', date:todayISO(), dateEnd:'', overtimeType:'daily', overtimeAmount:0, note:'' },
    overtimeSearch: '', overtimeEmployeeFilter: '', overtimeFrom: '', overtimeTo: '',
    attendanceSearch: '', attendanceEmployeeFilter: '',
    attendanceImportOpen: false, attendanceImportStep: 1, attendanceImportRows: [], attendanceImportFileName: '', attendanceImportPeriod: '',
    attendanceNoteOpen: false, attendanceNoteForm: { employeeId:'', date:todayISO(), dateEnd:'', type:'izin', note:'', deductionType:'daily', deductionAmount:0 },
    attendanceSettingsOpen: false,
    attendanceSettingsForm: {
      hkStandar:26,
      groups:{
        Produksi:{ start:'08:00', tolerance:15, lateNoMeal:true },
        Operasional:{ start:'08:00', tolerance:10, lateNoMeal:false },
        Manager:{ start:'08:00', tolerance:15, lateNoMeal:false },
        Supervisor:{ start:'08:00', tolerance:15, lateNoMeal:false }
      },
      weeklyOff:[0], holidayText:'', hkRules:{ alfa:true, izin:true, sakit:false, cuti:false }
    },
    payrollPeriod: todayISO().slice(0, 7),
    payrollAttendancePeriod: todayISO().slice(0, 7),
    payrollView: 'list', payrollSelectedId: null, payrollCreateOpen: false,
    payrollListSearch: '', payrollListStatus: '', payrollListPeriod: '',
    payrollSearch: '',
    payrollRevisionOpen: false, payrollRevisionReason: '',
    payrollSubmitOpen: false,
    payrollRejectOpen: false, payrollRejectId: null, payrollRejectReason: '',
    payrollSettingsOpen: false,
    payrollSettingsForm: { hkStandar:26, mealDefault:20000, hppGroups:['Produksi'], hppSalaryBasis:'before' },
    hrSelfTestResult: null,
    hppSearch: '', hppStatus: '', hppProduct: '', hppDateFrom: '', hppDateTo: '',
    hppMonthlyPeriod: todayISO().slice(0, 7),
    hppMonthlyForm: {},
    hppSourcePeriod: '',
    hppSettingsForm: { workingDays: 26, waterLitersPerKrt: 10.5, waterPricePerM3: 7000, roundingMode:'none' },
    hppForm: { date:todayISO(), productId:'', allocationPercent:100, bonusQty:0, bonusNote:'', materialOverrides:{}, depreciationTotal:0, adjustmentPerUnit:0, costPeriod:previousMonthKey(todayISO().slice(0, 7)), monthlyCosts:{ gaji:0, uang_makan:0, bpjs:0, bpjs_kes:0, listrik:0 }, waterLitersPerKrt:10.5, waterPricePerM3:7000, airPerDus:0, overheadPerDus:0, payrollSource:'manual', payrollPeriod:'', payrollGroups:['Produksi'], listrikSource:'produksi', overheadSource:'manual' },
    hppFinalizeOpen: false,
    hppEditId: null,
    hppDetailId: null,
    hppPrintType: 'harian',
    clipboardFallbackOpen: false, clipboardFallbackText: '',
    hppRevisionOpen: false,
    hppRevisionId: null,
    hppRevisionReason: '',
    hppHistoryOpen: false,
    hppHistoryTitle: '',
    hppHistoryRows: [],
    hppSelfTestResult: null,
    get hppDailyComponents() {
      return [
        { key:'gaji', label:'Gaji Produksi', employee:true },
        { key:'uang_makan', label:'Uang Makan Produksi', employee:true },
        { key:'bpjs', label:'BPJS Ketenagakerjaan', employee:false },
        { key:'bpjs_kes', label:'BPJS Kesehatan', employee:false },
        { key:'listrik', label:'Listrik Produksi', employee:false },
        { key:'overhead', label:'Overhead', employee:false }
      ];
    },
    get hppMonthlyComponents() {
      return [
        { key:'gaji', label:'Gaji Produksi', employee:true },
        { key:'uang_makan', label:'Uang Makan Produksi', employee:true },
        { key:'bpjs', label:'BPJS Ketenagakerjaan', employee:false },
        { key:'bpjs_kes', label:'BPJS Kesehatan', employee:false },
        { key:'listrik', label:'Listrik Produksi', employee:false },
        { key:'overhead', label:'Overhead', employee:false },
        { key:'air', label:'Air', employee:false },
        { key:'bonusan', label:'Bonusan', employee:false },
        { key:'reject', label:'Reject', employee:false }
      ];
    },
    get hppComponents() { return this.hppMonthlyComponents; },
    initHpp() {
      this.loadHppSettingsForm();
      this.loadHppMonthly();
    },
    loadHppSettingsForm() {
      const settings = this.hppSettings || {};
      this.hppSettingsForm = {
        workingDays:Number(settings.workingDays) || 26,
        waterLitersPerKrt:Number(settings.waterLitersPerKrt) || 10.5,
        waterPricePerM3:Number(settings.waterPricePerM3) || 7000,
        roundingMode:settings.roundingMode || 'none'
      };
    },
    saveHppSettings() {
      const form = this.hppSettingsForm;
      const workingDays = Number(form.workingDays) || 0;
      const waterLitersPerKrt = Number(form.waterLitersPerKrt) || 0;
      const waterPricePerM3 = Number(form.waterPricePerM3) || 0;
      const roundingMode = ['none','component','final'].includes(form.roundingMode) ? form.roundingMode : 'none';
      if (workingDays < 1 || workingDays > 31) { this.notify('Hari kerja harus antara 1 dan 31', 'error'); return; }
      if (waterLitersPerKrt < 0 || waterPricePerM3 < 0) { this.notify('Parameter air tidak boleh negatif', 'error'); return; }
      const old = {
        workingDays:this.hppWorkingDays,
        waterLitersPerKrt:Number(this.hppSettings.waterLitersPerKrt) || 0,
        waterPricePerM3:Number(this.hppSettings.waterPricePerM3) || 0,
        roundingMode:this.hppSettings.roundingMode || 'none'
      };
      const changes = [];
      if (old.workingDays !== workingDays) changes.push('Hari kerja: ' + old.workingDays + ' → ' + workingDays);
      if (old.waterLitersPerKrt !== waterLitersPerKrt) changes.push('Liter air per Krt: ' + old.waterLitersPerKrt + ' → ' + waterLitersPerKrt);
      if (old.waterPricePerM3 !== waterPricePerM3) changes.push('Harga air per m³: ' + old.waterPricePerM3 + ' → ' + waterPricePerM3);
      if (old.roundingMode !== roundingMode) changes.push('Pembulatan: ' + this.hppRoundingLabel(old.roundingMode) + ' → ' + this.hppRoundingLabel(roundingMode));
      if (!changes.length) { this.notify('Tidak ada perubahan pengaturan'); return; }
      this.hppSettings = Object.assign({}, this.hppSettings, {
        workingDays, waterLitersPerKrt, waterPricePerM3, electricityFormula:'allocation', roundingMode,
        updatedBy:this.currentUser, updatedAt:todayISO()
      });
      this.hppSettings.history = this.hppSettings.history || [];
      this.hppSettings.history.unshift({ at:todayISO(), by:this.currentUser, byRole:this.role, changes });
      this.persist();
      this.notify('Pengaturan HPP disimpan');
    },
    getBiayaBulanan(period, component) {
      return (this.biayaProduksiBulanan || []).find(row => row.period === period && row.component === component) || null;
    },
    get hppRoundingMode() { return ['none','component','final'].includes(this.hppSettings.roundingMode) ? this.hppSettings.roundingMode : 'none'; },
    hppElectricityFormulaLabel() { return 'Alokasi biaya bulanan'; },
    hppRoundingLabel(value) {
      return { none:'Tidak dibulatkan', component:'Bulatkan tiap komponen', final:'Bulatkan HPP akhir' }[value || 'none'] || 'Tidak dibulatkan';
    },
    get hppCopySourcePeriods() {
      const periods = new Set([monthKeyOffset(-3), monthKeyOffset(-2), monthKeyOffset(-1)]);
      (this.biayaProduksiBulanan || []).forEach(row => { if (row.period) periods.add(row.period); });
      return [...periods].filter(period => period !== this.hppMonthlyPeriod).sort();
    },
    hppHasMonthlyData(period) {
      return (this.biayaProduksiBulanan || []).some(row => row.period === period);
    },
    seedDummyMonthlyPeriod(period) {
      const factor = period === monthKeyOffset(-1) ? 1.03 : 1;
      const isLatest = period === monthKeyOffset(-1);
      const payroll = this.hppPayrollSummary(period);
      const base = {
        gaji:payroll.gaji || 32637692,
        uang_makan:payroll.uangMakan || 7720000,
        bpjs:payroll.bpjs || 3382080,
        bonusan:9187785, reject:4902758, air:286400, listrik:14567560, overhead:3587000
      };
      const counts = { gaji:payroll.headcount || 12, uang_makan:payroll.headcount || 12, bpjs:payroll.headcount || 12 };
      this.biayaProduksiBulanan = (this.biayaProduksiBulanan || []).filter(row => row.period !== period);
      const rows = Object.keys(base).map(component => ({
        id:'bpb' + Date.now() + Math.random().toString(16).slice(2),
        period,
        component,
        value:Math.round(base[component] * factor),
        employeeCount:counts[component] != null ? counts[component] : null,
        sourceType:'manual',
        type:isLatest ? 'aktual' : 'estimasi',
        note:isLatest ? 'Data dummy periode terakhir' : 'Data dummy periode sebelumnya',
        createdBy:this.currentUser || 'Admin',
        updatedBy:this.currentUser || 'Admin',
        updatedAt:todayISO(),
        history:[]
      }));
      this.biayaProduksiBulanan.push(...rows);
      return rows;
    },
    seedDummyMonthlyPeriods() {
      [monthKeyOffset(-3), monthKeyOffset(-2), monthKeyOffset(-1)].forEach(period => this.seedDummyMonthlyPeriod(period));
    },
    copyHppMonthlyFromPeriod(period) {
      if (!period) return;
      let rows = (this.biayaProduksiBulanan || []).filter(row => row.period === period);
      let loadedDummy = false;
      if (!rows.length) {
        rows = this.seedDummyMonthlyPeriod(period);
        loadedDummy = true;
      }
      if (!rows.length) { this.notify('Belum ada data biaya pada ' + monthLongLabel(period), 'error'); return; }
      rows.forEach(row => {
        this.hppMonthlyForm[row.component] = {
          value:Number(row.value) || 0,
          employeeCount:row.employeeCount != null ? row.employeeCount : '',
          sourceType:'manual',
          type:'estimasi',
          note:'Salinan ' + monthLongLabel(period)
        };
      });
      this.hppSourcePeriod = '';
      this.persist();
      this.notify(loadedDummy
        ? 'Data dummy ' + monthLongLabel(period) + ' dimuat sebagai Estimasi. Sesuaikan sebelum disimpan.'
        : 'Biaya ' + monthLongLabel(period) + ' dimuat sebagai Estimasi');
    },
    loadHppDummyCost(period) {
      if (!period) return;
      this.seedDummyMonthlyPeriod(period);
      this.persist();
      this.notify('Data dummy ' + monthLongLabel(period) + ' dimuat. Angka ini hanya untuk demo.');
    },
    hppCostSourceLabel(row) {
      if (!row) return 'Manual';
      if (row.sourceType === 'payroll') return row.sourcePeriod ? 'Payroll ' + monthLongLabel(row.sourcePeriod) : 'Payroll';
      if (row.sourceType === 'jurnal') return 'Jurnal';
      return 'Manual';
    },
    hppComponentLabel(key) {
      if (key === 'penyusutan') return 'Penyusutan';
      const component = this.hppMonthlyComponents.find(row => row.key === key);
      return component ? component.label : key;
    },
    loadHppMonthly() {
      const form = {};
      this.hppMonthlyComponents.forEach(component => {
        const row = this.getBiayaBulanan(this.hppMonthlyPeriod, component.key);
        form[component.key] = row ? {
          value:Number(row.value) || 0,
          employeeCount:row.employeeCount != null ? row.employeeCount : '',
          sourceType:row.sourceType || 'manual',
          sourcePayrollId:row.sourcePayrollId || '',
          sourcePayrollPeriod:row.sourcePayrollPeriod || '',
          sourceJournalId:row.sourceJournalId || '',
          type:row.type || 'estimasi',
          note:row.note || ''
        } : {
          value:0, employeeCount:'', sourceType:'manual', sourcePayrollId:'', sourcePayrollPeriod:'', sourceJournalId:'', type:'estimasi', note:''
        };
      });
      const linked = form.gaji && form.gaji.sourceType === 'payroll' && form.gaji.sourcePayrollPeriod;
      if (linked) this.applyHppPayrollToForm(form);
      else if (form.gaji && form.gaji.sourceType === 'payroll') {
        ['gaji','uang_makan','bpjs','bpjs_kes'].forEach(key => {
          if (!form[key]) return;
          form[key].sourceType = 'manual';
          form[key].sourcePayrollId = '';
          form[key].sourcePayrollPeriod = '';
        });
      }
      if (form.listrik && form.listrik.sourceType === 'jurnal') form.listrik.value = this.listrikJournalValue(this.hppMonthlyPeriod);
      this.hppMonthlyForm = form;
    },
    applyHppPayrollToForm(form) {
      const period = form.gaji.sourcePayrollPeriod;
      const doc = this.postedPayrollForPeriod(period);
      if (!doc) return;
      const summary = this.hppPayrollSummary(period);
      form.gaji.value = summary.gaji;
      form.gaji.employeeCount = summary.headcount;
      form.uang_makan.value = summary.uangMakan;
      form.uang_makan.employeeCount = summary.headcount;
      form.bpjs.value = summary.bpjs;
      form.bpjs_kes.value = summary.bpjsKes;
      ['gaji','uang_makan','bpjs','bpjs_kes'].forEach(key => {
        if (!form[key]) return;
        form[key].sourceType = 'payroll';
        form[key].sourcePayrollId = doc.id;
        form[key].sourcePayrollPeriod = doc.period;
        form[key].type = 'aktual';
        form[key].note = 'Payroll ' + monthLongLabel(doc.period);
      });
    },
    setHppMonthlyPeriod(value) {
      this.hppMonthlyPeriod = value;
      this.loadHppMonthly();
    },
    saveHppMonthly() {
      const period = this.hppMonthlyPeriod;
      if (!period) { this.notify('Pilih periode biaya', 'error'); return; }
      let changed = 0;
      this.hppMonthlyComponents.forEach(component => {
        const form = this.hppMonthlyForm[component.key] || {};
        let row = this.getBiayaBulanan(period, component.key);
        const next = {
          value:Number(form.value) || 0,
          employeeCount:form.employeeCount === '' ? null : Number(form.employeeCount) || 0,
          sourceType:form.sourceType || 'manual',
          sourcePayrollId:form.sourcePayrollId || '',
          sourcePayrollPeriod:form.sourcePayrollPeriod || '',
          sourceJournalId:form.sourceJournalId || '',
          type:form.type || 'estimasi',
          note:form.note || ''
        };
        if (!row) {
          row = {
            id:'bpb' + Date.now() + Math.random().toString(16).slice(2),
            period,
            component:component.key,
            ...next,
            createdBy:this.currentUser,
            updatedBy:this.currentUser,
            updatedAt:todayISO(),
            history:[]
          };
          this.biayaProduksiBulanan.push(row);
          changed += 1;
          return;
        }
        const before = {
          value:Number(row.value) || 0,
          employeeCount:row.employeeCount,
          sourceType:row.sourceType,
          sourcePayrollId:row.sourcePayrollId || '',
          sourcePayrollPeriod:row.sourcePayrollPeriod || '',
          sourceJournalId:row.sourceJournalId || '',
          type:row.type,
          note:row.note || ''
        };
        const different = ['value','employeeCount','sourceType','sourcePayrollId','sourcePayrollPeriod','sourceJournalId','type','note'].some(key => String(before[key] == null ? '' : before[key]) !== String(next[key] == null ? '' : next[key]));
        if (!different) return;
        row.history = row.history || [];
        row.history.unshift({ at:todayISO(), by:this.currentUser, byRole:this.role, before, after:next });
        Object.assign(row, next, { updatedBy:this.currentUser, updatedAt:todayISO() });
        changed += 1;
      });
      this.persist();
      this.notify(changed ? 'Biaya bulanan disimpan' : 'Tidak ada perubahan biaya');
    },
    askCopyHppMonthly() {
      const sources = this.hppCopySourcePeriods;
      if (!sources.length) { this.notify('Belum ada periode sumber lain', 'error'); return; }
      this.copyHppMonthlyFromPeriod(sources[sources.length - 1]);
    },
    applyHppMonthlyCopy(period) { this.copyHppMonthlyFromPeriod(period); },
    openHppHistory(component) {
      const row = this.getBiayaBulanan(this.hppMonthlyPeriod, component);
      if (!row || !(row.history || []).length) { this.notify('Belum ada riwayat perubahan untuk komponen ini'); return; }
      this.hppHistoryTitle = this.hppComponentLabel(component) + ' • ' + monthLongLabel(this.hppMonthlyPeriod);
      this.hppHistoryRows = row.history;
      this.hppHistoryOpen = true;
    },
    get hppFilteredList() {
      const q = String(this.hppSearch || '').toLowerCase();
      return (this.hppHarian || []).filter(row => {
        if (row.status === 'superseded') return false;
        if (q && !(row.code + ' ' + this.productName(row.productId)).toLowerCase().includes(q)) return false;
        if (this.hppStatus && this.hppDisplayStatus(row) !== this.hppStatus) return false;
        if (this.hppProduct && row.productId !== this.hppProduct) return false;
        if (this.hppDateFrom && row.date < this.hppDateFrom) return false;
        if (this.hppDateTo && row.date > this.hppDateTo) return false;
        return true;
      }).sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.code).localeCompare(String(a.code)));
    },
    hppDisplayStatus(row) {
      if (!row) return 'draft';
      if (row.status === 'draft') return 'draft';
      if (row.status === 'final') return row.appliedAt ? 'done' : 'pending';
      if (row.status === 'superseded') return 'superseded';
      return row.status;
    },
    hppHarianStatusLabel(row) {
      return { draft:'Draft', pending:'Belum disetujui', done:'Selesai', superseded:'Digantikan' }[this.hppDisplayStatus(row)] || 'Draft';
    },
    hppHarianStatusBadge(row) {
      return { draft:'badge-slate', pending:'badge-yellow', done:'badge-green', superseded:'badge-stone' }[this.hppDisplayStatus(row)] || 'badge-slate';
    },
    hppStatusLabel(status) { return { draft:'Draft', final:'Selesai', superseded:'Digantikan' }[status] || status; },
    hppStatusBadge(status) { return { draft:'badge-slate', final:'badge-green', superseded:'badge-stone' }[status] || 'badge-slate'; },
    nextHppCode() {
      const year = todayISO().slice(0, 4);
      const prefix = 'HPP-' + year + '-';
      const max = (this.hppHarian || []).reduce((value, row) => {
        const code = String(row.code || '');
        if (!code.startsWith(prefix)) return value;
        return Math.max(value, Number(code.slice(prefix.length)) || 0);
      }, 0);
      return prefix + String(max + 1).padStart(4, '0');
    },
    hppDefaultCostPeriod(date) {
      return previousMonthKey(String(date || todayISO()).slice(0, 7));
    },
    hppMonthlyKeys() { return ['gaji','uang_makan','bpjs','bpjs_kes','listrik']; },
    hppDefaultAirRate() {
      const liters = Number(this.hppSettings.waterLitersPerKrt) || 0;
      const price = Number(this.hppSettings.waterPricePerM3) || 0;
      return (liters / 1000) * price;
    },
    hppWorkingDaysFor(period) {
      const payroll = this.postedPayrollForPeriod(period);
      const row = payroll && (payroll.rows || [])[0];
      if (row && Number(row.hkStandar) > 0) return Number(row.hkStandar);
      return Number(this.hrSettings.hkStandar) || Number(this.hppSettings.workingDays) || 26;
    },
    hppWorkingDaysSource(period) {
      const payroll = this.postedPayrollForPeriod(period);
      return payroll ? 'Payroll ' + monthLongLabel(payroll.period) : 'HK Standar HR';
    },
    get hppWorkingDays() {
      const period = this.hppForm ? this.hppForm.costPeriod : this.hppDefaultCostPeriod(todayISO());
      return this.hppWorkingDaysFor(period);
    },
    get hppWorkingDaysLabel() {
      const period = this.hppForm ? this.hppForm.costPeriod : this.hppDefaultCostPeriod(todayISO());
      return this.hppWorkingDaysSource(period);
    },
    get hppWaterLitersPerKrt() {
      const form = this.hppForm;
      if (form && form.waterLitersPerKrt !== undefined && form.waterLitersPerKrt !== null && form.waterLitersPerKrt !== '') return Number(form.waterLitersPerKrt) || 0;
      return Number(this.hppSettings.waterLitersPerKrt) || 10.5;
    },
    get hppWaterPricePerM3() {
      const form = this.hppForm;
      if (form && form.waterPricePerM3 !== undefined && form.waterPricePerM3 !== null && form.waterPricePerM3 !== '') return Number(form.waterPricePerM3) || 0;
      return Number(this.hppSettings.waterPricePerM3) || 0;
    },
    get hppAirPerDus() {
      return round2((this.hppWaterLitersPerKrt / 1000) * this.hppWaterPricePerM3);
    },
    hppLoadMonthlyCosts(period, options = {}) {
      const form = this.hppForm;
      if (!form || !period) return;
      form.costPeriod = period;
      this.hppMonthlyKeys().forEach(key => {
        const row = this.getBiayaBulanan(period, key);
        form.monthlyCosts[key] = row ? Number(row.value) || 0 : 0;
      });
      const payrollPeriods = this.hppPayrollPeriodsFor();
      if (!['payroll','manual'].includes(form.payrollSource)) form.payrollSource = payrollPeriods.length ? 'payroll' : 'manual';
      if (!form.payrollPeriod || !payrollPeriods.includes(form.payrollPeriod)) {
        form.payrollPeriod = payrollPeriods.length ? payrollPeriods[0] : '';
      }
      if (form.payrollSource === 'payroll' && !form.payrollPeriod) form.payrollSource = 'manual';
      if (!Array.isArray(form.payrollGroups) || !form.payrollGroups.length) form.payrollGroups = [...(this.hrSettings.hppGroups || ['Produksi'])];
      const listrikAllowed = ['produksi','operasional','semua'];
      if (!listrikAllowed.includes(form.listrikSource)) form.listrikSource = 'produksi';
      if (form.payrollSource === 'payroll' && form.payrollPeriod) this.applyHppPayrollSource(form.payrollPeriod, { notify:false });
      form.monthlyCosts.listrik = this.listrikExpenseTotal(period, form.listrikSource);
      if (options.notify) this.notify('Biaya produksi ' + monthLongLabel(period) + ' dimuat');
    },
    onHppCostPeriodChange() {
      if (!this.hppForm) return;
      this.hppLoadMonthlyCosts(this.hppForm.costPeriod, { notify:true });
    },
    applyHppPayrollSource(period, options = {}) {
      const form = this.hppForm;
      if (!form || !period) return;
      const doc = this.postedPayrollForPeriod(period);
      if (!doc) {
        form.payrollPeriod = '';
        if (options.notify) this.notify('Payroll ' + monthLongLabel(period) + ' belum Posted', 'error');
        return;
      }
      const summary = this.hppPayrollSummary(period, form.payrollGroups);
      form.monthlyCosts.gaji = summary.gaji;
      form.monthlyCosts.uang_makan = summary.uangMakan;
      form.monthlyCosts.bpjs = summary.bpjs;
      form.monthlyCosts.bpjs_kes = summary.bpjsKes;
      form.payrollEmployeeCount = summary.headcount;
    },
    hppPayrollPeriodsFor() {
      return this.payrollPostedPeriods.slice(0, 3);
    },
    get hppPayrollGroupOptions() {
      const period = this.hppForm ? this.hppForm.payrollPeriod : '';
      const doc = period ? this.postedPayrollForPeriod(period) : null;
      const groups = doc ? [...new Set((doc.rows || []).map(row => row.group).filter(Boolean))] : [];
      const fallback = ['Produksi','Operasional','Manager','Supervisor'];
      return [...new Set([...(groups.length ? groups : []), ...fallback])].sort((a, b) => a === 'Produksi' ? -1 : b === 'Produksi' ? 1 : String(a).localeCompare(String(b)));
    },
    setHppPayrollSource(source) {
      if (!this.hppForm) return;
      const mode = source === 'manual' ? 'manual' : 'payroll';
      this.hppForm.payrollSource = mode;
      if (mode === 'payroll') {
        const periods = this.hppPayrollPeriodsFor();
        if (!periods.length) { this.hppForm.payrollSource = 'manual'; this.notify('Belum ada payroll Posted pada 3 periode terakhir', 'error'); return; }
        if (!periods.includes(this.hppForm.payrollPeriod)) this.hppForm.payrollPeriod = periods[0];
        if (!Array.isArray(this.hppForm.payrollGroups) || !this.hppForm.payrollGroups.length) this.hppForm.payrollGroups = [...(this.hrSettings.hppGroups || ['Produksi'])];
        this.applyHppPayrollSource(this.hppForm.payrollPeriod, { notify:true });
      }
    },
    setHppPayroll(period) {
      if (!this.hppForm) return;
      this.hppForm.payrollSource = 'payroll';
      this.hppForm.payrollPeriod = period || '';
      if (period) this.applyHppPayrollSource(period, { notify:true });
    },
    toggleHppPayrollGroup(group, checked) {
      if (!this.hppForm) return;
      const groups = new Set(this.hppForm.payrollGroups || []);
      if (checked) groups.add(group); else groups.delete(group);
      this.hppForm.payrollGroups = [...groups];
      if (this.hppForm.payrollSource === 'payroll' && this.hppForm.payrollPeriod) {
        this.applyHppPayrollSource(this.hppForm.payrollPeriod, { notify:false });
      }
    },
    listrikExpenseTotal(period, mode = 'produksi') {
      const codes = mode === 'operasional' ? ['5-1610'] : (mode === 'semua' ? ['5-1600','5-1610'] : ['5-1600']);
      const ids = (this.accounts || []).filter(account => codes.includes(account.code)).map(account => account.id);
      return (this.expenses || [])
        .filter(item => String(item.date || '').slice(0, 7) === period && ids.includes(item.accountId))
        .reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
    },
    get hppListrikOptions() {
      const period = this.hppForm ? this.hppForm.costPeriod : '';
      return [
        { key:'produksi', label:'Listrik Produksi', value:this.listrikExpenseTotal(period, 'produksi') },
        { key:'operasional', label:'Listrik Operasional', value:this.listrikExpenseTotal(period, 'operasional') },
        { key:'semua', label:'Semua Listrik', value:this.listrikExpenseTotal(period, 'semua') }
      ];
    },
    hppListrikOptionLabel(mode) {
      return { produksi:'Listrik Produksi', operasional:'Listrik Operasional', semua:'Semua Listrik' }[mode] || 'Listrik Produksi';
    },
    setHppListrikSource(source) {
      if (!this.hppForm) return;
      const allowed = ['produksi','operasional','semua'];
      this.hppForm.listrikSource = allowed.includes(source) ? source : 'produksi';
      this.hppForm.monthlyCosts.listrik = this.listrikExpenseTotal(this.hppForm.costPeriod, this.hppForm.listrikSource);
    },
    get hppOverheadToolTotal() {
      if (!this.hppForm) return 0;
      return this.toolSpendingPeriodTotal(this.hppForm.costPeriod, 'Operasional Produksi');
    },
    get hppOverheadValue() {
      if (!this.hppForm) return 0;
      if (this.hppForm.overheadSource !== 'alat') return Number(this.hppForm.overheadPerDus) || 0;
      const days = this.hppWorkingDays;
      const output = this.hppOutputQty;
      return days > 0 && output > 0 ? this.hppOverheadToolTotal / days / output : 0;
    },
    setHppOverheadSource(source) {
      if (!this.hppForm) return;
      this.hppForm.overheadSource = source === 'alat' ? 'alat' : 'manual';
    },
    get hppCostFollowsPayroll() { return !!(this.hppForm && this.hppForm.payrollSource === 'payroll' && this.hppForm.payrollPeriod); },
    get hppFormPayrollPeriods() {
      return this.hppPayrollPeriodsFor();
    },
    hppCostValueReadonly(component) {
      if (!this.hppForm) return false;
      if (['gaji','uang_makan','bpjs','bpjs_kes'].includes(component)) return this.hppForm.payrollSource === 'payroll';
      return component === 'listrik';
    },
    get hppCostPayrollLabel() {
      const period = this.hppForm ? this.hppForm.payrollPeriod : '';
      return period ? 'Payroll ' + monthLongLabel(period) : 'Payroll';
    },
    get hppDemoAvailable() { return (this.productions || []).some(row => row.date === todayISO() && row.productId === 'p1'); },
    startHppDemo() {
      const demo = this.hppDemoScenario();
      this.startHppCreate();
      this.hppForm.date = demo.date;
      this.hppForm.productId = demo.productId;
      this.onHppDateChange();
      this.onHppProductChange();
      this.notify('Skenario demo hari ini dimuat: ' + this.fmt(demo.outputQty) + ' Krt.');
    },
    startHppCreate() {
      this.hppEditId = null;
      this.hppForm = {
        date:todayISO(), productId:'', allocationPercent:100,
        bonusQty:0, bonusNote:'', materialOverrides:{}, depreciationTotal:0, adjustmentPerUnit:0,
        costPeriod:this.hppDefaultCostPeriod(todayISO()),
        monthlyCosts:{ gaji:0, uang_makan:0, bpjs:0, bpjs_kes:0, listrik:0 },
        waterLitersPerKrt:Number(this.hppSettings.waterLitersPerKrt) || 10.5,
        waterPricePerM3:Number(this.hppSettings.waterPricePerM3) || 7000,
        airPerDus:this.hppDefaultAirRate(), overheadPerDus:0,
        payrollSource:'manual', payrollPeriod:'', payrollGroups:[...(this.hrSettings.hppGroups || ['Produksi'])], listrikSource:'produksi', overheadSource:'manual'
      };
      const initialPayrollPeriods = this.hppPayrollPeriodsFor();
      if (initialPayrollPeriods.length) {
        this.hppForm.payrollSource = 'payroll';
        this.hppForm.payrollPeriod = initialPayrollPeriods[0];
      }
      this.hppLoadMonthlyCosts(this.hppForm.costPeriod);
      this.applyHppDemoScenario();
      this.go('hpp-create');
    },
    hppDemoScenario() {
      const production = (this.productions || []).find(row => row.date === todayISO() && row.productId === 'p1');
      return { date:todayISO(), productId:'p1', outputQty:production ? Number(production.qty) || 120 : 120, bonusQty:32, bonusNote:'Bonusan 32 Krt' };
    },
    applyHppDemoScenario() {
      if (!this.hppForm) return false;
      const demo = this.hppDemoScenario();
      if (this.hppForm.date !== demo.date || this.hppForm.productId !== demo.productId) {
        if (this.hppForm.demoScenario) {
          this.hppForm.demoScenario = false;
          this.hppForm.materialOverrides = {};
          this.hppLoadMonthlyCosts(this.hppDefaultCostPeriod(this.hppForm.date));
          this.hppForm.bonusQty = 0;
          this.hppForm.bonusNote = '';
        }
        return false;
      }
      this.hppForm.materialOverrides = {};
      this.hppLoadMonthlyCosts(this.hppDefaultCostPeriod(demo.date));
      this.hppForm.airPerDus = this.hppDefaultAirRate();
      this.hppForm.overheadPerDus = 0;
      this.hppForm.bonusQty = demo.bonusQty;
      this.hppForm.bonusNote = demo.bonusNote;
      this.hppForm.demoScenario = true;
      return true;
    },
    onHppDateChange() {
      if (!this.hppForm) return;
      this.hppLoadMonthlyCosts(this.hppDefaultCostPeriod(this.hppForm.date));
      if (this.applyHppDemoScenario()) this.notify('Skenario demo hari ini aktif: periode biaya dan bonus diisi otomatis.');
    },
    onHppProductChange() {
      if (this.applyHppDemoScenario()) this.notify('Skenario demo 30 Oktober aktif: periode biaya dan bonus diisi otomatis.');
    },
    editHpp(row) {
      if (!row || row.status !== 'draft') return;
      this.hppEditId = row.id;
      const overrides = {};
      (row.materials || []).forEach(material => {
        if (material.priceOverridden) overrides[material.materialId] = { price:material.price, reason:material.overrideReason || '' };
      });
      const monthlyCosts = { gaji:0, uang_makan:0, bpjs:0, bpjs_kes:0, listrik:0 };
      (row.costs || []).forEach(cost => {
        if (monthlyCosts[cost.component] !== undefined) monthlyCosts[cost.component] = Number(cost.monthlyValue) || 0;
      });
      const gajiCost = (row.costs || []).find(cost => cost.component === 'gaji');
      const listrikCost = (row.costs || []).find(cost => cost.component === 'listrik');
      const airCost = (row.costs || []).find(cost => cost.component === 'air');
      const overheadCost = (row.costs || []).find(cost => cost.component === 'overhead');
      const costPeriod = (gajiCost && gajiCost.sourcePeriod) || row.costPeriod || this.hppDefaultCostPeriod(row.date);
      this.hppForm = {
        date:row.date, productId:row.productId,
        allocationPercent:Number(row.allocationPercent) || 100,
        bonusQty:Number(row.bonusQty) || 0, bonusNote:row.bonusNote || '',
        materialOverrides:overrides,
        depreciationTotal:Number(row.depreciationTotal) || 0,
        adjustmentPerUnit:Number(row.adjustmentPerUnit) || 0,
        costPeriod,
        monthlyCosts,
        waterLitersPerKrt:Number(row.snapshot && row.snapshot.waterLitersPerKrt) || Number(row.snapshot && row.snapshot.settings && row.snapshot.settings.waterLitersPerKrt) || Number(this.hppSettings.waterLitersPerKrt) || 10.5,
        waterPricePerM3:Number(row.snapshot && row.snapshot.waterPricePerM3) || Number(row.snapshot && row.snapshot.settings && row.snapshot.settings.waterPricePerM3) || Number(this.hppSettings.waterPricePerM3) || 7000,
        airPerDus:airCost ? Number(airCost.monthlyValue) || Number(airCost.perDus) || 0 : this.hppDefaultAirRate(),
        overheadPerDus:overheadCost ? Number(overheadCost.monthlyValue) || Number(overheadCost.perDus) || 0 : 0,
        payrollSource:row.payrollSource === 'manual' ? 'manual' : (gajiCost && gajiCost.sourceType === 'payroll' ? 'payroll' : 'manual'),
        payrollPeriod:gajiCost && gajiCost.sourceType === 'payroll' ? (gajiCost.sourcePeriod || '') : (row.payrollPeriod || ''),
        payrollGroups:Array.isArray(row.payrollGroups) ? [...row.payrollGroups] : [...(this.hrSettings.hppGroups || ['Produksi'])],
        payrollEmployeeCount:Number(row.payrollEmployeeCount) || 0,
        listrikSource:['produksi','operasional','semua'].includes(row.listrikSource) ? row.listrikSource : 'produksi',
        overheadSource:row.overheadSource === 'alat' ? 'alat' : 'manual'
      };
      this.go('hpp-create');
    },
    get hppProductionDocs() {
      if (!this.hppForm || !this.hppForm.date || !this.hppForm.productId) return [];
      return (this.productions || []).filter(row => row.status === 'posted' && row.date === this.hppForm.date && row.productId === this.hppForm.productId);
    },
    get hppOutputQty() { return this.hppProductionDocs.reduce((sum, row) => sum + (Number(row.qty) || 0), 0); },
    get hppProductionIds() { return this.hppProductionDocs.map(row => row.id); },
    get hppProductionRejectTotal() {
      return this.hppProductionDocs.reduce((sum, row) => sum + (Number(row.rejectTotalValue) || 0), 0);
    },
    /* ---------- MATERIAL COST (MOVING AVERAGE) ---------- */
    materialLedgerRows(materialId) {
      const movements = (this.stockMovements || [])
        .filter(row => row.materialId === materialId)
        .slice()
        .reverse()
        .sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
      let qty = 0;
      let value = 0;
      return movements.map(row => {
        const delta = Number(row.qty) || 0;
        const unitCost = Number(row.unitCost) || 0;
        let rowValue = 0;
        if (delta > 0) {
          rowValue = Number(row.value);
          if (!Number.isFinite(rowValue) || Math.abs(rowValue) < 0.000001) rowValue = delta * unitCost;
          qty += delta;
          value += rowValue;
        } else if (delta < 0) {
          const used = Math.min(qty, Math.abs(delta));
          const currentAvg = qty > 0 ? value / qty : unitCost;
          rowValue = -used * currentAvg;
          qty -= used;
          value += rowValue;
          if (qty <= 0.000001) { qty = 0; value = 0; }
        }
        return {
          ...row,
          delta,
          value:rowValue,
          rowValue,
          balanceQty:qty,
          balanceValue:value,
          avgCost:qty > 0 ? value / qty : unitCost
        };
      });
    },
    materialBuyPrice(materialOrId) {
      const material = typeof materialOrId === 'string' ? this.material(materialOrId) : (materialOrId || {});
      if (!material.id) return 0;
      const stock = Number(material.stock) || 0;
      const stockValue = Number(material.stockValue) || 0;
      if (stock > 0 && stockValue > 0) return stockValue / stock;
      if (stock <= 0) {
        const initial = Number(material.purchasePrice) || 0;
        if (initial > 0) return initial;
      }
      const avg = Number(material.avgCost) || 0;
      if (avg > 0) return avg;
      const historical = this.materialAveragePriceAt(material.id, '');
      if (historical != null && historical > 0) return historical;
      return Number(material.purchasePrice) || 0;
    },
    recordMaterialAdjustment(material, qty, unitCost, note = '') {
      if (!material || !material.id || !qty) return;
      const cost = Number(unitCost) || 0;
      const date = todayISO();
      this.stockMovements.unshift({
        id:'mv' + Date.now() + Math.random().toString(16).slice(2),
        date,
        materialId:material.id,
        warehouseId:(this.warehouses && this.warehouses[0] ? this.warehouses[0].id : 'wh1'),
        type: qty > 0 ? 'opening' : 'adjustment',
        qty,
        value:qty * cost,
        unitCost:cost,
        refType:'material',
        refId:material.id,
        refNumber:material.code || '',
        note,
        createdAt:date
      });
    },
    rebuildMaterialCost(materialId) {
      const material = this.material(materialId);
      if (!material.id) return;
      const rows = this.materialLedgerRows(materialId);
      if (!rows.length) return;
      const last = rows[rows.length - 1];
      material.stock = last.balanceQty;
      material.stockValue = last.balanceValue;
      material.avgCost = last.balanceQty > 0
        ? last.balanceValue / last.balanceQty
        : (Number(last.avgCost) || Number(material.purchasePrice) || 0);
    },
    rebuildAllMaterialCosts() {
      (this.materials || []).forEach(material => this.rebuildMaterialCost(material.id));
    },
    ensureMaterialOpeningBalances() {
      (this.materials || []).forEach(material => {
        const rows = this.materialLedgerRows(material.id);
        const stock = Number(material.stock) || 0;
        if (!rows.length) {
          if (stock <= 0) return;
          const cost = Number(material.avgCost) || Number(material.purchasePrice) || 0;
          this.stockMovements.push({
            id:'mvopen' + material.id,
            date:'2000-01-01',
            materialId:material.id,
            warehouseId:(this.warehouses && this.warehouses[0] ? this.warehouses[0].id : 'wh1'),
            type:'opening',
            qty:stock,
            value:stock * cost,
            unitCost:cost,
            refType:'material',
            refId:material.id,
            refNumber:material.code || '',
            note:'Saldo awal',
            createdAt:'2000-01-01'
          });
          return;
        }
        const last = rows[rows.length - 1];
        const diff = stock - last.balanceQty;
        if (Math.abs(diff) <= 0.0001) return;
        const cost = Number(material.avgCost) || Number(material.purchasePrice) || (last.balanceQty > 0 ? last.balanceValue / last.balanceQty : 0);
        this.recordMaterialAdjustment(material, diff, cost, 'Penyesuaian saldo awal');
      });
    },
    runMaterialCostSelfTest() {
      const run = (moves) => {
        let qty = 0;
        let value = 0;
        let totalUsed = 0;
        moves.forEach(move => {
          const delta = Number(move.qty) || 0;
          if (delta > 0) {
            qty += delta;
            value += delta * (Number(move.price) || 0);
          } else if (delta < 0) {
            const used = Math.min(qty, Math.abs(delta));
            const avg = qty > 0 ? value / qty : 0;
            totalUsed += used * avg;
            qty -= used;
            value -= used * avg;
            if (qty <= 0.000001) { qty = 0; value = 0; }
          }
        });
        return { qty, value, avg:qty > 0 ? value / qty : 0, totalUsed };
      };
      const near = (a, b, tolerance = 0.01) => Math.abs(a - b) <= tolerance;
      const cases = [];
      const addCase = (name, actual, expected) => {
        cases.push({ name, actual, expected, pass:near(actual, expected) });
      };
      const a1 = run([{ qty:10, price:10000 }, { qty:-6 }]);
      addCase('A Nov sisa nilai', a1.value, 40000);
      addCase('A Nov pemakaian', a1.totalUsed, 60000);
      const a2 = run([{ qty:10, price:10000 }, { qty:-6 }, { qty:70, price:12000 }, { qty:-50 }]);
      addCase('A Des rata-rata', a2.avg, 11891.891891891892);
      addCase('A Des nilai akhir', a2.value, 285405.4054054054);
      const b = run([{ qty:100, price:10000 }, { qty:-60 }, { qty:50, price:12000 }, { qty:-70 }]);
      addCase('B rata-rata setelah beli', 1000000 / 90, 11111.111111111111);
      addCase('B nilai pemakaian Des', b.totalUsed - 600000, 777777.7777777778);
      addCase('B nilai akhir', b.value, 222222.22222222222);
      const c = run([{ qty:40, price:10000 }, { qty:-30 }, { qty:50, price:12000 }, { qty:-40 }]);
      addCase('C total pemakaian', c.totalUsed, 766666.6666666667);
      return { passed:cases.every(item => item.pass), cases };
    },
    materialAveragePriceAt(materialId, asOf) {
      const rows = this.materialLedgerRows(materialId)
        .filter(row => !asOf || String(row.date || '') <= String(asOf));
      if (!rows.length) return null;
      const last = rows[rows.length - 1];
      return last.balanceQty > 0 ? last.balanceValue / last.balanceQty : null;
    },
    hppMaterialPrice(materialId) {
      const override = this.hppForm && this.hppForm.materialOverrides[materialId];
      if (override && override.price !== '' && override.price !== null && override.price !== undefined) return Number(override.price) || 0;
      const average = this.materialAveragePriceAt(materialId, this.hppForm ? this.hppForm.date : '');
      if (average != null) return average;
      return Number(this.material(materialId).purchasePrice) || 0;
    },
    hppMaterialPriceStatus(materialId) {
      const override = this.hppForm && this.hppForm.materialOverrides[materialId];
      if (override && override.price !== '' && override.price !== null && override.price !== undefined) return 'override';
      if (this.materialAveragePriceAt(materialId, this.hppForm ? this.hppForm.date : '') != null) return 'auto';
      return (Number(this.material(materialId).purchasePrice) || 0) > 0 ? 'auto' : 'missing';
    },
    setHppMaterialPrice(materialId, value) {
      if (!this.hppForm) return;
      const current = this.hppForm.materialOverrides[materialId] || { price:'', reason:'' };
      this.hppForm.materialOverrides = {
        ...this.hppForm.materialOverrides,
        [materialId]: { price:Math.max(0, Number(value) || 0), reason:current.reason || '' }
      };
    },
    setHppMaterialReason(materialId, value) {
      if (!this.hppForm) return;
      const current = this.hppForm.materialOverrides[materialId] || { price:'', reason:'' };
      this.hppForm.materialOverrides = { ...this.hppForm.materialOverrides, [materialId]: { ...current, reason:value } };
    },
    resetHppMaterialPrice(materialId) {
      if (!this.hppForm) return;
      const copy = { ...this.hppForm.materialOverrides };
      delete copy[materialId];
      this.hppForm.materialOverrides = copy;
    },
    get hppMaterialRows() {
      if (!this.hppForm || !this.hppForm.productId || !this.hppForm.date || this.hppOutputQty <= 0) return [];
      const output = this.hppOutputQty;
      const totals = {};
      this.hppProductionDocs.forEach(doc => (doc.materials || []).forEach(row => {
        if (!row.materialId) return;
        totals[row.materialId] = (totals[row.materialId] || 0) + (Number(row.qty) || 0);
      }));
      return Object.keys(totals).map(materialId => {
        const material = this.material(materialId);
        const qtyTotal = totals[materialId];
        const qtyPerDus = output > 0 ? qtyTotal / output : 0;
        const price = this.hppMaterialPrice(materialId);
        const status = this.hppMaterialPriceStatus(materialId);
        const override = this.hppForm.materialOverrides[materialId] || {};
        return {
          materialId, code:material.code || '-', name:material.name || '-', unit:material.unit || '',
          qtyTotal, qtyPerDus, price, subtotalPerDus:round2(qtyPerDus * price),
          priceOverridden:status === 'override', priceMissing:status === 'missing' || price <= 0,
          overrideReason:override.reason || '', status
        };
      }).sort((a, b) => String(a.code).localeCompare(String(b.code)));
    },
    get hppMaterialTotal() { return round2(this.hppMaterialRows.reduce((sum, row) => sum + row.subtotalPerDus, 0)); },
    get hppCostRows() {
      if (!this.hppForm) return [];
      const output = this.hppOutputQty;
      const workingDays = this.hppWorkingDays;
      const allocation = Number(this.hppForm.allocationPercent) || 0;
      const rows = [];
      const monthlyKeys = this.hppMonthlyKeys();
      monthlyKeys.forEach(key => {
        const component = this.hppMonthlyComponents.find(row => row.key === key) || { key, label:key };
        const value = key === 'listrik'
          ? this.listrikExpenseTotal(this.hppForm.costPeriod, this.hppForm.listrikSource)
          : (Number(this.hppForm.monthlyCosts[key]) || 0);
        const rawPerDus = output > 0 && workingDays > 0 ? (value / workingDays / output) * (allocation / 100) : 0;
        const perDus = round2(rawPerDus);
        let sourceType = 'manual';
        let note = '';
        if (['gaji','uang_makan','bpjs','bpjs_kes'].includes(key) && this.hppForm.payrollSource === 'payroll' && this.hppForm.payrollPeriod) {
          sourceType = 'payroll';
          note = 'Payroll ' + monthLongLabel(this.hppForm.payrollPeriod) + ' • ' + (this.hppForm.payrollGroups || []).join(', ');
          if (key === 'bpjs_kes' && value <= 0) note = 'Tidak berlaku — nilai BPJS Kesehatan payroll 0';
        } else if (key === 'listrik') {
          sourceType = 'pengeluaran';
          note = this.hppListrikOptionLabel(this.hppForm.listrikSource) + ' ' + monthLongLabel(this.hppForm.costPeriod);
        }
        rows.push({
          component:key,
          label:component.label,
          period:this.hppForm.costPeriod,
          source:{ sourceType, sourcePayrollPeriod:sourceType === 'payroll' ? this.hppForm.payrollPeriod : '' },
          sourceType,
          value,
          type:sourceType === 'manual' ? 'manual' : 'aktual',
          perDus,
          rawPerDus,
          note,
          missing:false,
          formula:'(' + this.fmt(value) + ' ÷ ' + this.fmt(workingDays) + ') ÷ ' + this.fmt(output) + ' × ' + this.fmt(allocation) + '% = ' + this.fmt2(rawPerDus)
        });
      });
      const air = this.hppAirPerDus;
      const airRaw = air * (allocation / 100);
      const airPerDus = round2(airRaw);
      rows.push({
        component:'air', label:'Air', period:'', source:{ sourceType:'manual' }, sourceType:'manual',
        value:air, type:'manual', perDus:airPerDus, rawPerDus:airRaw,
        note:'',
        missing:false,
        formula:this.fmt2(air) + ' × ' + this.fmt(allocation) + '% = ' + this.fmt2(airRaw)
      });
      const overhead = this.hppOverheadValue;
      const overheadRaw = overhead * (allocation / 100);
      const overheadPerDus = round2(overheadRaw);
      const overheadFromTool = this.hppForm.overheadSource === 'alat';
      rows.push({
        component:'overhead', label:'Overhead', period:'', source:{ sourceType:overheadFromTool ? 'alat' : 'manual' }, sourceType:overheadFromTool ? 'alat' : 'manual',
        value:overhead, type:overheadFromTool ? 'aktual' : 'manual', perDus:overheadPerDus, rawPerDus:overheadRaw,
        note:overheadFromTool ? 'Pemakaian alat Operasional Produksi ' + monthLongLabel(this.hppForm.costPeriod) : '',
        missing:false,
        formula:overheadFromTool
          ? '(' + this.fmt(this.hppOverheadToolTotal) + ' ÷ ' + this.fmt(workingDays) + ') ÷ ' + this.fmt(output) + ' × ' + this.fmt(allocation) + '% = ' + this.fmt2(overheadRaw)
          : this.fmt2(overhead) + ' × ' + this.fmt(allocation) + '% = ' + this.fmt2(overheadRaw)
      });
      const depreciation = Number(this.hppForm.depreciationTotal) || 0;
      const depreciationRaw = output > 0 ? (depreciation / output) * (allocation / 100) : 0;
      const depreciationPerDus = round2(depreciationRaw);
      rows.push({
        component:'penyusutan', label:'Penyusutan', period:'', source:{ sourceType:'manual' }, sourceType:'manual',
        value:depreciation, type:'manual', perDus:depreciationPerDus, rawPerDus:depreciationRaw,
        note:'',
        missing:false,
        formula:'(' + this.fmt(depreciation) + ' ÷ ' + this.fmt(output) + ') × ' + this.fmt(allocation) + '% = ' + this.fmt2(depreciationRaw)
      });
      return rows;
    },
    get hppAdjustmentPerUnit() { return round2(Number(this.hppForm && this.hppForm.adjustmentPerUnit) || 0); },
    get hppCostTotal() { return round2(this.hppCostRows.reduce((sum, row) => sum + row.perDus, 0) + this.hppAdjustmentPerUnit); },
    get hppPerDus() { return round2(this.hppMaterialTotal + this.hppCostTotal); },
    get hppTotal() { return round2(this.hppPerDus * this.hppOutputQty); },
    get hppFinalCost() { return this.hppPerDus; },
    get hppProductCost() { return Number(this.product(this.hppForm ? this.hppForm.productId : '').cost) || 0; },
    get hppCostDifference() { return this.hppPerDus - this.hppProductCost; },
    get hppCostDifferencePct() { return this.hppProductCost ? (this.hppCostDifference / this.hppProductCost) * 100 : 0; },
    get hppMissingCosts() { return this.hppCostRows.filter(row => row.missing); },
    get hppAllocationWarning() {
      if (!this.hppForm) return false;
      const others = (this.hppHarian || []).filter(row =>
        row.date === this.hppForm.date
        && row.status !== 'superseded'
        && row.id !== this.hppEditId
        && row.productId !== this.hppForm.productId
      );
      return others.reduce((sum, row) => sum + (Number(row.allocationPercent) || 0), Number(this.hppForm.allocationPercent) || 0) > 100;
    },
    get hppCanFinalize() {
      return !!this.hppForm
        && !!this.hppForm.date
        && !!this.hppForm.productId
        && !!this.hppForm.costPeriod
        && this.hppOutputQty > 0
        && this.hppMaterialRows.length > 0
        && this.hppMaterialRows.every(row => row.price > 0 && (!row.priceOverridden || String(row.overrideReason || '').trim()))
        && this.hppMonthlyKeys().every(key => Number(this.hppForm.monthlyCosts[key]) >= 0)
        && Number(this.hppForm.airPerDus) >= 0
        && Number(this.hppForm.overheadPerDus) >= 0
        && Number(this.hppForm.depreciationTotal) >= 0
        && Number(this.hppForm.allocationPercent) >= 0
        && Number(this.hppForm.allocationPercent) <= 100
        && (this.hppMaterialTotal + this.hppCostTotal) >= 0
        && (this.hppForm.payrollSource === 'manual' || (!!this.hppForm.payrollPeriod && (this.hppForm.payrollGroups || []).length > 0));
    },
    hppPayload(status) {
      const form = this.hppForm;
      const costs = this.hppCostRows;
      return {
        id:'hpp' + Date.now(),
        code:this.nextHppCode(),
        date:form.date,
        productId:form.productId,
        version:(this.hppHarian || []).filter(row => row.date === form.date && row.productId === form.productId).reduce((max, row) => Math.max(max, Number(row.version) || 0), 0) + 1,
        status,
        workingDays:this.hppWorkingDays,
        allocationPercent:Number(form.allocationPercent) || 0,
        outputQty:this.hppOutputQty,
        bonusQty:Number(form.bonusQty) || 0,
        bonusNote:form.bonusNote || '',
        costPeriod:form.costPeriod,
        materialMode:'actual',
        materialPerDus:this.hppMaterialTotal,
        productionCostPerDus:this.hppCostTotal,
        hppPerDus:this.hppPerDus,
        totalHpp:this.hppTotal,
        depreciationTotal:Number(form.depreciationTotal) || 0,
        adjustmentPerUnit:Number(form.adjustmentPerUnit) || 0,
        waterLitersPerKrt:this.hppWaterLitersPerKrt,
        waterPricePerM3:this.hppWaterPricePerM3,
        payrollSource:form.payrollSource || 'manual',
        payrollPeriod:form.payrollPeriod || '',
        payrollGroups:[...(form.payrollGroups || [])],
        payrollEmployeeCount:Number(form.payrollEmployeeCount) || 0,
        listrikSource:form.listrikSource || 'produksi',
        overheadSource:form.overheadSource || 'manual',
        materials:this.hppMaterialRows.map(row => ({
          materialId:row.materialId, qtyTotal:row.qtyTotal, qtyPerDus:row.qtyPerDus,
          price:row.price, priceOverridden:row.priceOverridden,
          overrideReason:row.overrideReason
        })),
        costs:costs.map(row => ({
          component:row.component, sourcePeriod:row.period, sourceType:row.sourceType || 'manual',
          type:row.type || '', monthlyValue:row.value, divisor:this.hppWorkingDays,
          perDus:row.perDus, rawPerDus:row.rawPerDus, note:row.note || '', formula:row.formula
        })),
        productionIds:this.hppProductionIds,
        snapshot:JSON.parse(JSON.stringify({
          settings:{ ...this.hppSettings },
          productionDocs:this.hppProductionDocs.map(row => ({ id:row.id, code:row.code, qty:row.qty, materials:row.materials })),
          monthlyCosts:costs.map(row => ({ component:row.component, period:row.period, source:row.source ? { ...row.source } : null, value:row.value, type:row.type })),
          materials:this.hppMaterialRows,
          outputQty:this.hppOutputQty,
          allocationPercent:Number(form.allocationPercent) || 0,
          bonusQty:Number(form.bonusQty) || 0,
          bonusNote:form.bonusNote || '',
          costPeriod:form.costPeriod,
          monthlyCosts:{ ...form.monthlyCosts },
          waterLitersPerKrt:this.hppWaterLitersPerKrt,
          waterPricePerM3:this.hppWaterPricePerM3,
          airPerDus:Number(form.airPerDus) || 0,
          overheadPerDus:Number(form.overheadPerDus) || 0,
          payrollPeriod:form.payrollPeriod,
          listrikSource:form.listrikSource,
          overheadSource:form.overheadSource,
          materialMode:'actual',
          depreciationTotal:Number(form.depreciationTotal) || 0,
          adjustmentPerUnit:Number(form.adjustmentPerUnit) || 0,
          payrollSource:form.payrollSource || 'manual',
          payrollPeriod:form.payrollPeriod || '',
          payrollGroups:[...(form.payrollGroups || [])],
          payrollEmployeeCount:Number(form.payrollEmployeeCount) || 0
        })),
        createdBy:this.currentUser,
        createdById:this.currentUserId,
        createdAt:todayISO(),
        finalizedBy:'', finalizedAt:'',
        supersededBy:'', supersededAt:'', revisionReason:'',
        appliedBy:'', appliedAt:''
      };
    },
    saveHppDraft() {
      if (!this.hppForm) return;
      if (!this.hppForm.date || !this.hppForm.productId) { this.notify('Tanggal dan produk wajib diisi', 'error'); return; }
      if (this.hppOutputQty <= 0) { this.notify('Belum ada produksi untuk produk ini pada tanggal tersebut', 'error'); return; }
      if (this.hppMaterialRows.length === 0) { this.notify('Bahan baku belum tersedia', 'error'); return; }
      this.syncHppMonthlyPoolFromForm();
      const payload = this.hppPayload('draft');
      if (this.hppEditId) {
        const row = this.hppHarian.find(item => item.id === this.hppEditId);
        if (!row) { this.notify('Draft HPP tidak ditemukan', 'error'); return; }
        Object.assign(row, payload, { id:row.id, code:row.code, version:row.version, createdAt:row.createdAt, createdBy:row.createdBy, createdById:row.createdById });
        this.hppLog.unshift({ id:'hlog' + Date.now(), hppId:row.id, action:'draft', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Draft diperbarui' });
        this.hppDetailId = row.id;
      } else {
        this.hppHarian.unshift(payload);
        this.hppLog.unshift({ id:'hlog' + Date.now(), hppId:payload.id, action:'draft', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Draft dibuat' });
        this.hppDetailId = payload.id;
        this.hppEditId = payload.id;
      }
      this.persist();
      this.notify('Draft HPP disimpan');
      this.go('hpp-detail');
    },
    syncHppMonthlyPoolFromForm() {
      const form = this.hppForm;
      if (!form || !form.costPeriod) return;
      const period = form.costPeriod;
      const payrollDoc = form.payrollPeriod ? this.postedPayrollForPeriod(form.payrollPeriod) : null;
      const payrollSummary = form.payrollPeriod ? this.hppPayrollSummary(form.payrollPeriod) : null;
      this.biayaProduksiBulanan = this.biayaProduksiBulanan || [];
      this.hppMonthlyKeys().forEach(key => {
        let sourceType = 'manual';
        let sourcePayrollId = '';
        let sourcePayrollPeriod = '';
        let note = '';
        let employeeCount = null;
        if (['gaji','uang_makan','bpjs','bpjs_kes'].includes(key) && form.payrollSource === 'payroll' && form.payrollPeriod) {
          sourceType = 'payroll';
          sourcePayrollId = payrollDoc ? payrollDoc.id : '';
          sourcePayrollPeriod = form.payrollPeriod;
          note = 'Payroll ' + monthLongLabel(form.payrollPeriod) + ' • ' + (form.payrollGroups || []).join(', ');
          employeeCount = payrollSummary ? payrollSummary.headcount : null;
        } else if (key === 'listrik') {
          sourceType = 'pengeluaran';
          note = this.hppListrikOptionLabel(form.listrikSource) + ' ' + monthLongLabel(period);
        }
        const payload = {
          value:Number(form.monthlyCosts[key]) || 0,
          employeeCount,
          sourceType,
          sourcePayrollId,
          sourcePayrollPeriod,
          sourceJournalId:'',
          type:sourceType === 'manual' ? 'manual' : 'aktual',
          note
        };
        let row = this.getBiayaBulanan(period, key);
        if (!row) {
          row = {
            id:'bpb' + Date.now() + Math.random().toString(16).slice(2),
            period,
            component:key,
            ...payload,
            createdBy:this.currentUser,
            updatedBy:this.currentUser,
            updatedAt:todayISO(),
            history:[]
          };
          this.biayaProduksiBulanan.push(row);
          return;
        }
        row.history = row.history || [];
        const before = { value:row.value, sourceType:row.sourceType, sourcePayrollPeriod:row.sourcePayrollPeriod || '' };
        const after = { value:payload.value, sourceType:payload.sourceType, sourcePayrollPeriod:payload.sourcePayrollPeriod };
        if (JSON.stringify(before) !== JSON.stringify(after)) row.history.unshift({ at:todayISO(), by:this.currentUser, byRole:this.role, before, after });
        Object.assign(row, payload, { updatedBy:this.currentUser, updatedAt:todayISO() });
      });
    },
    askHppFinalize() {
      if (!this.hppCanFinalize) { this.notify('Lengkapi bahan, harga, dan biaya produksi sebelum finalisasi', 'error'); return; }
      const duplicate = this.hppHarian.find(row => row.date === this.hppForm.date && row.productId === this.hppForm.productId && row.status === 'final' && row.id !== this.hppEditId);
      if (duplicate) { this.notify('Sudah ada HPP final untuk tanggal dan produk ini. Gunakan Revisi.', 'error'); return; }
      this.hppFinalizeOpen = true;
    },
    persistHppFinal() {
      if (!this.hppForm) return;
      if (!this.hppCanFinalize) { this.notify('Data HPP belum lengkap', 'error'); return; }
      this.syncHppMonthlyPoolFromForm();
      const payload = this.hppPayload('final');
      payload.finalizedBy = this.currentUser;
      payload.finalizedAt = todayISO();
      let row;
      if (this.hppEditId) {
        row = this.hppHarian.find(item => item.id === this.hppEditId);
        if (row) Object.assign(row, payload, { id:row.id, code:row.code, version:row.version, createdAt:row.createdAt, createdBy:row.createdBy, createdById:row.createdById });
      } else {
        row = payload;
        this.hppHarian.unshift(row);
      }
      if (!row) { this.hppFinalizeOpen = false; return; }
      const product = this.product(row.productId);
      const oldCost = Number(product.cost) || 0;
      const newCost = Math.round(row.hppPerDus);
      if (product.id) {
        product.cost = newCost;
        product.costHistory = product.costHistory || [];
        product.costHistory.unshift({ at:todayISO(), by:this.currentUser, old:oldCost, new:newCost, hppId:row.id, hppCode:row.code });
      }
      row.appliedBy = this.currentUser;
      row.appliedAt = todayISO();
      this.hppLog.unshift({ id:'hlog' + Date.now(), hppId:row.id, action:'final', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Finalisasi dan terapkan harga modal ' + oldCost + ' → ' + newCost });
      this.hppFinalizeOpen = false;
      this.hppDetailId = row.id;
      this.persist();
      this.notify('HPP difinalisasi dan harga modal produk diperbarui');
      this.go('hpp-detail');
    },
    viewHpp(row) { if (!row) return; this.hppDetailId = row.id; this.go('hpp-detail'); },
    get selectedHpp() { return (this.hppHarian || []).find(row => row.id === this.hppDetailId) || {}; },
    get selectedHppProductionDocs() {
      return (this.selectedHpp.productionIds || []).map(id => (this.productions || []).find(row => row.id === id)).filter(Boolean);
    },
    hppVersionRows(row) {
      if (!row) return [];
      return (this.hppHarian || []).filter(item => item.date === row.date && item.productId === row.productId).sort((a, b) => Number(a.version) - Number(b.version));
    },
    openHppRevision(row) {
      if (!row || row.status !== 'final') return;
      this.hppRevisionId = row.id;
      this.hppRevisionReason = '';
      this.hppRevisionOpen = true;
    },
    saveHppRevision() {
      const old = this.hppHarian.find(row => row.id === this.hppRevisionId);
      if (!old) { this.notify('HPP tidak ditemukan', 'error'); return; }
      if (!String(this.hppRevisionReason || '').trim()) { this.notify('Alasan revisi wajib diisi', 'error'); return; }
      old.status = 'superseded';
      old.supersededBy = this.currentUser;
      old.supersededAt = todayISO();
      old.revisionReason = this.hppRevisionReason.trim();
      const next = JSON.parse(JSON.stringify(old));
      next.id = 'hpp' + Date.now();
      next.code = this.nextHppCode();
      next.version = (Number(old.version) || 1) + 1;
      next.status = 'draft';
      next.bonusMode = 'auto';
      next.bonusOrderSignature = '';
      next.bonusanRows = [];
      next.createdBy = this.currentUser;
      next.createdById = this.currentUserId;
      next.createdAt = todayISO();
      next.finalizedBy = '';
      next.finalizedAt = '';
      next.supersededBy = '';
      next.supersededAt = '';
      next.appliedBy = '';
      next.appliedAt = '';
      this.hppHarian.unshift(next);
      this.hppLog.unshift({ id:'hlog' + Date.now(), hppId:next.id, action:'revisi', by:this.currentUser, byRole:this.role, at:todayISO(), note:this.hppRevisionReason.trim() });
      this.hppRevisionOpen = false;
      this.hppEditId = next.id;
      const overrides = {};
      (next.materials || []).forEach(material => {
        if (material.priceOverridden) overrides[material.materialId] = { price:material.price, reason:material.overrideReason || '' };
      });
      const monthlyCosts = { gaji:0, uang_makan:0, bpjs:0, bpjs_kes:0, listrik:0 };
      (next.costs || []).forEach(cost => {
        if (monthlyCosts[cost.component] !== undefined) monthlyCosts[cost.component] = Number(cost.monthlyValue) || 0;
      });
      const gajiCost = (next.costs || []).find(cost => cost.component === 'gaji');
      const listrikCost = (next.costs || []).find(cost => cost.component === 'listrik');
      const airCost = (next.costs || []).find(cost => cost.component === 'air');
      const overheadCost = (next.costs || []).find(cost => cost.component === 'overhead');
      this.hppForm = {
        date:next.date, productId:next.productId,
        allocationPercent:next.allocationPercent,
        bonusQty:next.bonusQty, bonusNote:next.bonusNote,
        materialOverrides:overrides,
        depreciationTotal:next.depreciationTotal,
        adjustmentPerUnit:Number(next.adjustmentPerUnit) || 0,
        costPeriod:(gajiCost && gajiCost.sourcePeriod) || next.costPeriod || this.hppDefaultCostPeriod(next.date),
        monthlyCosts,
        airPerDus:airCost ? Number(airCost.monthlyValue) || Number(airCost.perDus) || 0 : this.hppDefaultAirRate(),
        overheadPerDus:overheadCost ? Number(overheadCost.monthlyValue) || Number(overheadCost.perDus) || 0 : 0,
        payrollSource:next.payrollSource === 'manual' ? 'manual' : (gajiCost && gajiCost.sourceType === 'payroll' ? 'payroll' : 'manual'),
        payrollPeriod:gajiCost && gajiCost.sourceType === 'payroll' ? (gajiCost.sourcePeriod || '') : (next.payrollPeriod || ''),
        payrollGroups:Array.isArray(next.payrollGroups) ? [...next.payrollGroups] : [...(this.hrSettings.hppGroups || ['Produksi'])],
        payrollEmployeeCount:Number(next.payrollEmployeeCount) || 0,
        listrikSource:['produksi','operasional','semua'].includes(next.listrikSource) ? next.listrikSource : 'produksi',
        overheadSource:next.overheadSource === 'alat' ? 'alat' : 'manual'
      };
      this.persist();
      this.notify('Revisi dibuat. Versi lama ditandai Digantikan.');
      this.go('hpp-create');
    },
    deleteHpp(row) {
      if (!row || row.status !== 'draft') return;
      this.askConfirm('hpp-delete', row.id, 'Hapus draft HPP?', 'Draft ' + row.code + ' akan dihapus.');
    },

    /* ---------- HPP BULANAN ---------- */
    ensureHppBulananPerProduct() {
      if (!Array.isArray(this.hppBulanan)) return;
      const next = [];
      this.hppBulanan.forEach(row => {
        const products = Array.isArray(row.products) ? row.products : [];
        const periodTotal = Number(row.totalDus) || products.reduce((sum, product) => sum + (Number(product.qtyDus) || 0), 0);
        if (products.length <= 1) {
          const product = products[0] || null;
          row.pool = { bpjs_kes:0, ...(row.pool || {}) };
          row.productId = row.productId || (product ? product.productId : '');
          row.periodTotalDus = Number(row.periodTotalDus) || periodTotal;
          row.allocationPercent = row.allocationPercent != null ? Number(row.allocationPercent) : (periodTotal > 0 && product ? (Number(product.qtyDus) || 0) / periodTotal * 100 : 0);
          next.push(row);
          return;
        }
        products.forEach((product, index) => {
          const clone = JSON.parse(JSON.stringify(row));
          clone.id = row.id + '-p' + index;
          clone.pool = { bpjs_kes:0, ...(clone.pool || {}) };
          clone.productId = product.productId;
          clone.periodTotalDus = periodTotal;
          clone.allocationPercent = periodTotal > 0 ? (Number(product.qtyDus) || 0) / periodTotal * 100 : 0;
          clone.products = [product];
          clone.code = 'HPB-' + row.period + '-' + (this.product(product.productId).code || 'PRODUK') + '-' + String(row.version || 1).padStart(4, '0');
          clone.cogsTotal = Number(product.totalCost) || 0;
          next.push(clone);
        });
      });
      this.hppBulanan = next;
    },
    hppBulananStatusLabel(status) { return { draft:'Draft', final:'Selesai', revised:'Direvisi' }[status] || status; },
    hppBulananStatusBadge(status) { return { draft:'badge-slate', final:'badge-green', revised:'badge-stone' }[status] || 'badge-slate'; },
    get filteredHppBulanan() {
      const q = String(this.hppBulananSearch || '').toLowerCase();
      return (this.hppBulanan || [])
        .filter(row => {
          const productName = this.productName(row.productId || (row.products && row.products[0] ? row.products[0].productId : ''));
          if (q && !((row.code || '') + ' ' + monthLongLabel(row.period) + ' ' + productName).toLowerCase().includes(q)) return false;
          if (this.hppBulananStatus && row.status !== this.hppBulananStatus) return false;
          if (this.hppBulananPeriodFilter && row.period !== this.hppBulananPeriodFilter) return false;
          return true;
        })
        .sort((a, b) => String(b.period).localeCompare(String(a.period)) || String(this.productName(a.productId || '')).localeCompare(String(this.productName(b.productId || ''))) || Number(b.version) - Number(a.version));
    },
    get hppBulananAvailableProducts() {
      return this.hppBulananForm ? this.buildHppBulananProducts(this.hppBulananForm.period) : [];
    },
    hppBulananDocProductId(row) {
      return (row && (row.productId || (row.products && row.products[0] ? row.products[0].productId : ''))) || '';
    },
    hppBulananDocQty(row) {
      return Number(row && row.products && row.products[0] ? row.products[0].qtyDus : 0) || 0;
    },
    get hppBulananPeriodOptions() {
      return [...new Set((this.hppBulanan || []).map(row => row.period).filter(Boolean))].sort().reverse();
    },
    getHppBulananFinal(period, productId = '') {
      const docs = (this.hppBulanan || []).filter(row => row.period === period && row.status === 'final');
      if (!productId) return docs[0] || null;
      return docs.find(row => (row.products || []).some(product => product.productId === productId)) || null;
    },
    getCogsBulanan(period) {
      const doc = this.getHppBulananFinal(period);
      return doc ? Number(doc.cogsTotal) || 0 : 0;
    },
    hppBulananCostValue(period, component, fallbackPeriod = '') {
      const primary = this.getBiayaBulanan(period, component);
      if (primary) return Number(primary.value) || 0;
      const fallback = fallbackPeriod ? this.getBiayaBulanan(fallbackPeriod, component) : null;
      return fallback ? Number(fallback.value) || 0 : 0;
    },
    hppBulananSource(component, usePeriod = false) {
      if (!this.hppBulananForm) return 'manual';
      const period = usePeriod ? this.hppBulananForm.period : this.hppBulananForm.costPeriod;
      const row = this.getBiayaBulanan(period, component);
      return row ? (row.sourceType || 'manual') : 'manual';
    },
    hppBulananSourceLabel(component, usePeriod = false) {
      if (!this.hppBulananForm) return 'Manual';
      const period = usePeriod ? this.hppBulananForm.period : this.hppBulananForm.costPeriod;
      const row = this.getBiayaBulanan(period, component);
      if (row && row.sourceType === 'payroll') return row.sourcePayrollPeriod ? 'Payroll ' + monthLongLabel(row.sourcePayrollPeriod) : 'Payroll';
      return { manual:'Manual', payroll:'Payroll', jurnal:'Jurnal', pengeluaran:'Pengeluaran' }[this.hppBulananSource(component, usePeriod)] || 'Manual';
    },
    defaultHppBulananPool(period, costPeriod) {
      return {
        gaji:this.hppBulananCostValue(costPeriod, 'gaji'),
        uang_makan:this.hppBulananCostValue(costPeriod, 'uang_makan'),
        bpjs:this.hppBulananCostValue(costPeriod, 'bpjs'),
        bpjs_kes:this.hppBulananCostValue(costPeriod, 'bpjs_kes'),
        air:this.hppBulananCostValue(period, 'air', costPeriod),
        listrik:this.hppBulananCostValue(period, 'listrik', costPeriod),
        overhead:this.hppBulananCostValue(period, 'overhead', costPeriod),
        bonusan:this.hppBulananCostValue(period, 'bonusan', costPeriod),
        reject:this.hppBulananCostValue(period, 'reject', costPeriod)
      };
    },
    buildHppBulananProducts(period) {
      const map = new Map();
      (this.productions || [])
        .filter(production => production.status === 'posted' && String(production.date || '').slice(0, 7) === period && !this.isDemoProduction(production))
        .forEach(production => {
          map.set(production.productId, (map.get(production.productId) || 0) + (Number(production.qty) || 0));
        });
      const end = periodEndDate(period);
      return [...map.entries()].map(([productId, qtyDus]) => {
        const recipes = (this.recipes || []).filter(recipe => recipe.productId === productId);
        const materials = recipes.map(recipe => {
          const material = this.material(recipe.materialId);
          const average = this.materialAveragePriceAt(recipe.materialId, end);
          const price = average != null ? average : (Number(material.purchasePrice) || 0);
          return {
            materialId:recipe.materialId,
            pcsPerDus:Number(recipe.qtyPerUnit) || 0,
            price,
            priceSource:'avg',
            note:'',
            subtotal:(Number(recipe.qtyPerUnit) || 0) * price
          };
        });
        return {
          productId,
          qtyDus,
          qtySource:'produksi',
          qtyNote:'',
          pcsPerDus:Math.max(0, ...materials.map(material => Number(material.pcsPerDus) || 0)),
          materials
        };
      });
    },
    hppBulananPeriodTotalDus(period) {
      return this.buildHppBulananProducts(period).reduce((sum, product) => sum + (Number(product.qtyDus) || 0), 0);
    },
    hppBulananProductFor(period, productId) {
      return this.buildHppBulananProducts(period).find(product => product.productId === productId) || null;
    },
    hppBulananProductionRejectRows(period) {
      const totals = {};
      (this.productions || [])
        .filter(production => production.status === 'posted' && String(production.date || '').slice(0, 7) === period)
        .forEach(production => {
          (production.materials || []).forEach(row => {
            const qty = Number(row.rejectQty) || 0;
            if (qty <= 0) return;
            totals[row.materialId] = (totals[row.materialId] || 0) + qty;
          });
        });
      const end = periodEndDate(period);
      return Object.keys(totals).map(materialId => {
        const average = this.materialAveragePriceAt(materialId, end);
        const material = this.material(materialId);
        return {
          materialId,
          qty:totals[materialId],
          price:average != null ? average : (Number(material.purchasePrice) || 0),
          note:'Dari produksi (reject)'
        };
      }).filter(row => row.qty > 0);
    },
    hppBulananVarianceRejectRows(period) {
      const totals = {};
      (this.productions || [])
        .filter(production => production.status === 'posted' && !this.isDemoProduction(production) && String(production.date || '').slice(0, 7) === period)
        .forEach(production => {
          (production.materials || []).forEach(row => {
            const variance = (Number(row.qty) || 0) - (Number(row.standardQty) || 0);
            if (variance <= 0.0001) return;
            const price = Number(row.price) || this.productionUnitPrice(row.materialId);
            const entry = totals[row.materialId] || { qty:0, value:0 };
            entry.qty += variance;
            entry.value += variance * price;
            totals[row.materialId] = entry;
          });
        });
      return Object.keys(totals).map(materialId => {
        const entry = totals[materialId];
        return {
          materialId,
          qty:entry.qty,
          price:entry.qty > 0 ? entry.value / entry.qty : 0,
          note:'Selisih bahan baku'
        };
      }).filter(row => row.qty > 0).sort((a, b) => String(this.materialName(a.materialId)).localeCompare(String(this.materialName(b.materialId))));
    },
    syncHppBulananRejectFromProduction() {
      if (!this.hppBulananForm) return;
      const rows = this.hppBulananProductionRejectRows(this.hppBulananForm.period);
      if (!rows.length) { this.notify('Tidak ada reject produksi pada periode ini', 'error'); return; }
      this.hppBulananForm.rejectMode = 'detail';
      this.hppBulananForm.rejectRows = rows;
      this.notify(rows.length + ' baris reject produksi dimuat');
    },
    startHppBulananCreate() {
      this.hppTab = 'bulanan';
      const period = todayISO().slice(0, 7);
      const costPeriod = previousMonthKey(period);
      const products = this.buildHppBulananProducts(period);
      const selected = products[0] || null;
      const previous = (this.hppBulanan || []).find(row => row.period === period) || null;
      const pool = previous ? { ...previous.pool, bpjs_kes:Number(previous.pool && previous.pool.bpjs_kes) || 0 } : this.defaultHppBulananPool(period, costPeriod);
      const rejectRows = this.hppBulananVarianceRejectRows(period);
      const hasPayroll = !!this.postedPayrollForPeriod(costPeriod);
      this.hppBulananEditId = null;
      this.hppBulananForm = {
        period,
        costPeriod,
        productId:selected ? selected.productId : '',
        periodTotalDus:products.reduce((sum, product) => sum + (Number(product.qtyDus) || 0), 0),
        includeBonus:previous ? previous.includeBonus !== false : true,
        roundTariff:previous ? previous.roundTariff !== false : true,
        pool,
        payrollSource:previous ? (previous.payrollSource === 'payroll' ? 'payroll' : 'manual') : (hasPayroll ? 'payroll' : 'manual'),
        payrollGroups:previous && Array.isArray(previous.payrollGroups) && previous.payrollGroups.length ? [...previous.payrollGroups] : [...(this.hrSettings.hppGroups || ['Produksi'])],
        payrollHeadcount:previous ? Number(previous.payrollHeadcount) || 0 : 0,
        overheadSource:previous ? (previous.overheadSource === 'alat' ? 'alat' : 'manual') : 'manual',
        adjustmentPerDus:previous ? Number(previous.adjustmentPerDus) || 0 : 0,
        bonusMode:previous ? (previous.bonusMode || 'auto') : 'auto',
        bonusTotal:previous ? Number(previous.bonusTotal) || 0 : Number(pool.bonusan) || 0,
        bonusOrderSignature:previous ? previous.bonusOrderSignature || '' : '',
        bonusanRows:previous ? JSON.parse(JSON.stringify(previous.bonusanRows || [])) : [],
        rejectMode:'detail',
        rejectTotal:rejectRows.reduce((sum, row) => sum + (Number(row.qty) || 0) * (Number(row.price) || 0), 0),
        rejectRows:previous && Array.isArray(previous.rejectRows) && previous.rejectRows.length ? JSON.parse(JSON.stringify(previous.rejectRows)) : rejectRows,
        products:selected ? [selected] : []
      };
      if (this.hppBulananForm.payrollSource === 'payroll') this.refreshHppBulananPayroll();
      if (this.hppBulananForm.overheadSource === 'alat') this.refreshHppBulananOverhead();
      if (this.hppBulananForm.bonusMode === 'auto') this.refreshHppBulananBonusRows();
      this.go('hpp-bulanan-create');
      this.syncHppBulananProductSelect();
    },
    syncHppBulananProductSelect() {
      setTimeout(() => {
        const el = document.querySelector('select[x-model="hppBulananForm.productId"]');
        if (el) el.value = this.hppBulananForm ? (this.hppBulananForm.productId || '') : '';
      }, 250);
    },
    onHppBulananProductChange(productId) {
      const form = this.hppBulananForm;
      if (!form) return;
      const product = this.hppBulananProductFor(form.period, productId);
      form.productId = product ? product.productId : '';
      form.products = product ? [product] : [];
      form.periodTotalDus = this.hppBulananPeriodTotalDus(form.period);
    },
    reloadHppBulananPeriod() {
      if (!this.hppBulananForm) return;
      const form = this.hppBulananForm;
      const pool = this.defaultHppBulananPool(form.period, form.costPeriod);
      form.pool = { ...form.pool, ...pool };
      if (form.bonusMode === 'total') form.bonusTotal = pool.bonusan;
      const rejectRows = this.hppBulananVarianceRejectRows(form.period);
      form.rejectRows = rejectRows;
      form.rejectTotal = rejectRows.reduce((sum, row) => sum + (Number(row.qty) || 0) * (Number(row.price) || 0), 0);
      const allProducts = this.buildHppBulananProducts(form.period);
      form.periodTotalDus = allProducts.reduce((sum, product) => sum + (Number(product.qtyDus) || 0), 0);
      const product = allProducts.find(item => item.productId === form.productId) || allProducts[0] || null;
      form.productId = product ? product.productId : '';
      form.products = product ? [product] : [];
      if (form.payrollSource === 'payroll') this.refreshHppBulananPayroll();
      this.refreshHppBulananOverhead();
      if (form.bonusMode === 'auto') this.refreshHppBulananBonusRows();
      this.syncHppBulananProductSelect();
    },
    reloadHppBulananCostPeriod() {
      if (!this.hppBulananForm) return;
      const form = this.hppBulananForm;
      if (form.payrollSource === 'payroll') {
        this.refreshHppBulananPayroll();
        return;
      }
      form.pool.gaji = this.hppBulananCostValue(form.costPeriod, 'gaji');
      form.pool.uang_makan = this.hppBulananCostValue(form.costPeriod, 'uang_makan');
      form.pool.bpjs = this.hppBulananCostValue(form.costPeriod, 'bpjs');
      form.pool.bpjs_kes = this.hppBulananCostValue(form.costPeriod, 'bpjs_kes');
      if (form.bonusMode === 'auto') this.refreshHppBulananBonusRows();
    },
    refreshHppBulananPayroll() {
      const form = this.hppBulananForm;
      if (!form) return;
      const summary = this.hppPayrollSummary(form.costPeriod, form.payrollGroups);
      form.pool.gaji = summary.gaji;
      form.pool.uang_makan = summary.uangMakan;
      form.pool.bpjs = summary.bpjs;
      form.pool.bpjs_kes = summary.bpjsKes;
      form.payrollHeadcount = summary.headcount;
      if (form.bonusMode === 'auto') this.refreshHppBulananBonusRows();
    },
    setHppBulananPayrollSource(source) {
      const form = this.hppBulananForm;
      if (!form) return;
      if (source === 'payroll' && !this.postedPayrollForPeriod(form.costPeriod)) {
        this.notify('Payroll ' + monthLongLabel(form.costPeriod) + ' belum Posted', 'error');
        form.payrollSource = 'manual';
        return;
      }
      form.payrollSource = source === 'payroll' ? 'payroll' : 'manual';
      if (form.payrollSource === 'payroll') this.refreshHppBulananPayroll();
    },
    toggleHppBulananPayrollGroup(group, checked) {
      const form = this.hppBulananForm;
      if (!form) return;
      const groups = new Set(form.payrollGroups || []);
      if (checked) groups.add(group); else groups.delete(group);
      form.payrollGroups = [...groups];
      if (form.payrollSource === 'payroll') this.refreshHppBulananPayroll();
    },
    setHppBulananOverheadSource(source) {
      const form = this.hppBulananForm;
      if (!form) return;
      form.overheadSource = source === 'alat' ? 'alat' : 'manual';
      if (form.overheadSource === 'alat') form.pool.overhead = this.toolSpendingPeriodTotal(form.period, 'Operasional Produksi');
    },
    refreshHppBulananOverhead() {
      const form = this.hppBulananForm;
      if (!form || form.overheadSource !== 'alat') return;
      form.pool.overhead = this.toolSpendingPeriodTotal(form.period, 'Operasional Produksi');
      if (form.bonusMode === 'auto') this.refreshHppBulananBonusRows();
    },
    setHppBulananBonusMode(mode) {
      if (!this.hppBulananForm) return;
      this.hppBulananForm.bonusMode = mode;
      if (mode === 'auto') this.refreshHppBulananBonusRows();
      if (mode === 'detail' && !this.hppBulananForm.bonusanRows.length) this.addHppBulananBonusRow();
    },
    setHppBulananRejectMode(mode) {
      if (!this.hppBulananForm) return;
      this.hppBulananForm.rejectMode = mode;
      if (mode === 'detail' && !this.hppBulananForm.rejectRows.length) this.addHppBulananRejectRow();
    },
    addHppBulananBonusRow() {
      if (!this.hppBulananForm) return;
      const product = (this.products || []).find(item => item.status) || {};
      this.hppBulananForm.bonusanRows.push({ productId:product.id || '', qtyPromo:0, qtySample:0, qtyDus:0, qtySource:'manual', qtyNote:'', valuePerDus:0, valueSource:'hpp-dasar', total:0, fetchedAt:'' });
    },
    removeHppBulananBonusRow(index) {
      if (!this.hppBulananForm) return;
      this.hppBulananForm.bonusanRows.splice(index, 1);
    },
    hppBulananDasarForProduct(productId) {
      const recipes = (this.recipes || []).filter(recipe => recipe.productId === productId);
      if (!recipes.length) return 0;
      const end = periodEndDate(this.hppBulananForm ? this.hppBulananForm.period : todayISO().slice(0, 7));
      const bahan = recipes.reduce((sum, recipe) => {
        const material = this.material(recipe.materialId);
        const average = this.materialAveragePriceAt(recipe.materialId, end);
        const price = average != null ? average : (Number(material.purchasePrice) || 0);
        return sum + (Number(recipe.qtyPerUnit) || 0) * price;
      }, 0);
      return bahan + this.hppBulananBaseTariff;
    },
    hppBulananBonusRowValue(row) {
      if (!row) return 0;
      if (row.valueSource === 'manual') return Math.max(0, Number(row.valuePerDus) || 0);
      return this.hppBulananDasarForProduct(row.productId);
    },
    hppBulananBonusOrderRows(period) {
      const map = new Map();
      (this.orders || [])
        .filter(order => String(order.date || order.schedule || '').slice(0, 7) === period && !['cancel','cancelled','failed','rejected'].includes(order.status))
        .forEach(order => {
          (order.items || []).forEach(item => {
            if (!item.bonus) return;
            const qty = Number(item.qty) || 0;
            if (qty <= 0) return;
            const product = this.product(item.productId);
            if (!product.id) return;
            const row = map.get(item.productId) || { productId:item.productId, qtyPromo:0, qtySample:0 };
            if (order.isSample || item.sample) row.qtySample += qty;
            else row.qtyPromo += qty;
            map.set(item.productId, row);
          });
        });
      return [...map.values()].sort((a, b) => this.productName(a.productId).localeCompare(this.productName(b.productId)));
    },
    hppBulananBonusSignature(period) {
      return this.hppBulananBonusOrderRows(period)
        .map(row => [row.productId, row.qtyPromo, row.qtySample].join(':'))
        .join('|');
    },
    hppBulananBonusRowFromOrder(row) {
      const qtyDus = (Number(row.qtyPromo) || 0) + (Number(row.qtySample) || 0);
      const valuePerDus = this.hppBulananDasarForProduct(row.productId);
      return {
        productId:row.productId,
        qtyPromo:Number(row.qtyPromo) || 0,
        qtySample:Number(row.qtySample) || 0,
        qtyDus,
        qtySource:'order',
        qtyNote:'',
        valuePerDus,
        valueSource:'hpp-dasar',
        total:qtyDus * valuePerDus,
        fetchedAt:todayISO()
      };
    },
    refreshHppBulananBonusRows() {
      const form = this.hppBulananForm;
      if (!form) return;
      const current = form.bonusanRows || [];
      const existing = new Map(current.map(row => [row.productId, row]));
      const orderRows = this.hppBulananBonusOrderRows(form.period);
      const next = orderRows.map(row => {
        const old = existing.get(row.productId);
        if (old && old.qtySource === 'manual') {
          return { ...old, qtyPromo:row.qtyPromo, qtySample:row.qtySample, fetchedAt:todayISO() };
        }
        const valuePerDus = old && old.valueSource === 'manual' ? (Number(old.valuePerDus) || 0) : this.hppBulananDasarForProduct(row.productId);
        const qtyDus = (Number(row.qtyPromo) || 0) + (Number(row.qtySample) || 0);
        return {
          productId:row.productId,
          qtyPromo:Number(row.qtyPromo) || 0,
          qtySample:Number(row.qtySample) || 0,
          qtyDus,
          qtySource:'order',
          qtyNote:'',
          valuePerDus,
          valueSource:old && old.valueSource === 'manual' ? 'manual' : 'hpp-dasar',
          total:qtyDus * valuePerDus,
          fetchedAt:todayISO()
        };
      });
      current.filter(row => row.qtySource === 'manual' && !orderRows.some(item => item.productId === row.productId))
        .forEach(row => next.push({ ...row }));
      form.bonusanRows = next;
      form.bonusOrderSignature = this.hppBulananBonusSignature(form.period);
    },
    get hppBulananBonusPromoTotal() {
      return (this.hppBulananForm ? this.hppBulananForm.bonusanRows : []).reduce((sum, row) => sum + (Number(row.qtyPromo) || 0), 0);
    },
    get hppBulananBonusSampleTotal() {
      return (this.hppBulananForm ? this.hppBulananForm.bonusanRows : []).reduce((sum, row) => sum + (Number(row.qtySample) || 0), 0);
    },
    get hppBulananBonusQtyTotal() {
      return (this.hppBulananForm ? this.hppBulananForm.bonusanRows : []).reduce((sum, row) => sum + (Number(row.qtyDus) || 0), 0);
    },
    get hppBulananBonusOrderChanged() {
      const form = this.hppBulananForm;
      if (!form || form.bonusMode !== 'auto') return false;
      return this.hppBulananBonusSignature(form.period) !== String(form.bonusOrderSignature || '');
    },
    hppBulananSavedBonusQty(doc, key) {
      return (doc && doc.bonusanRows ? doc.bonusanRows : []).reduce((sum, row) => sum + (Number(row[key]) || 0), 0);
    },
    hppBulananSavedBonusValue(doc, key) {
      return (doc && doc.bonusanRows ? doc.bonusanRows : []).reduce((sum, row) => sum + (Number(row[key]) || 0) * (Number(row.valuePerDus) || 0), 0);
    },
    hppBulananSavedBonusTotal(doc) {
      return (doc && doc.bonusanRows ? doc.bonusanRows : []).reduce((sum, row) => sum + (Number(row.qtyDus) || 0) * (Number(row.valuePerDus) || 0), 0);
    },
    openHppBulananBonusQty(index) {
      const row = this.hppBulananForm && (this.hppBulananForm.bonusanRows || [])[index];
      if (!row) return;
      this.hppBulananBonusQtyIndex = index;
      this.hppBulananBonusQtyValue = Number(row.qtyDus) || 0;
      this.hppBulananBonusQtyNote = row.qtyNote || '';
      this.hppBulananBonusQtyOpen = true;
    },
    saveHppBulananBonusQty() {
      const form = this.hppBulananForm;
      const row = form && (form.bonusanRows || [])[this.hppBulananBonusQtyIndex];
      if (!row) return;
      if (!String(this.hppBulananBonusQtyNote || '').trim()) { this.notify('Alasan ubah qty bonus wajib diisi', 'error'); return; }
      const qty = Math.max(0, Number(this.hppBulananBonusQtyValue) || 0);
      row.qtyDus = qty;
      row.qtySource = 'manual';
      row.qtyNote = String(this.hppBulananBonusQtyNote).trim();
      row.total = qty * this.hppBulananBonusRowValue(row);
      this.hppBulananBonusQtyOpen = false;
      this.notify('Qty bonus diperbarui');
    },
    addHppBulananRejectRow() {
      if (!this.hppBulananForm) return;
      const material = (this.materials || []).find(item => item.status) || {};
      const end = periodEndDate(this.hppBulananForm.period);
      const average = material.id ? this.materialAveragePriceAt(material.id, end) : null;
      this.hppBulananForm.rejectRows.push({
        materialId:material.id || '',
        qty:0,
        price:average != null ? average : (Number(material.purchasePrice) || 0),
        note:''
      });
    },
    removeHppBulananRejectRow(index) {
      if (!this.hppBulananForm) return;
      this.hppBulananForm.rejectRows.splice(index, 1);
    },
    addHppBulananRejectFromOpname() {
      const form = this.hppBulananForm;
      if (!form) return;
      const rows = (this.opnames || []).filter(row => row.materialId && String(row.date || '').slice(0, 7) === form.period && (Number(row.qty) || 0) > 0);
      if (!rows.length) { this.notify('Tidak ada opname bahan positif pada periode ini', 'error'); return; }
      const totals = {};
      rows.forEach(row => { totals[row.materialId] = (totals[row.materialId] || 0) + (Number(row.qty) || 0); });
      const end = periodEndDate(form.period);
      form.rejectMode = 'detail';
      Object.keys(totals).forEach(materialId => {
        const average = this.materialAveragePriceAt(materialId, end);
        const material = this.material(materialId);
        form.rejectRows.push({
          materialId,
          qty:totals[materialId],
          price:average != null ? average : (Number(material.purchasePrice) || 0),
          note:'Dari opname'
        });
      });
    },
    syncHppBulananCostComponents() {
      const form = this.hppBulananForm;
      if (!form) return;
      const values = { air:Number(form.pool.air) || 0, bonusan:this.hppBulananBonusTotal, reject:this.hppBulananRejectTotal };
      this.biayaProduksiBulanan = this.biayaProduksiBulanan || [];
      Object.keys(values).forEach(component => {
        let row = this.getBiayaBulanan(form.period, component);
        if (!row) {
          row = {
            id:'bpb' + Date.now() + Math.random().toString(16).slice(2),
            period:form.period,
            component,
            value:values[component],
            employeeCount:null,
            sourceType:'manual',
            type:'estimasi',
            note:'HPP Bulanan',
            createdBy:this.currentUser,
            updatedBy:this.currentUser,
            updatedAt:todayISO(),
            history:[]
          };
          this.biayaProduksiBulanan.push(row);
          return;
        }
        row.value = values[component];
        row.sourceType = 'manual';
        row.type = 'estimasi';
        row.note = 'HPP Bulanan';
        row.updatedBy = this.currentUser;
        row.updatedAt = todayISO();
      });
    },
    onHppBulananRejectMaterial(row) {
      if (!row || !this.hppBulananForm) return;
      const end = periodEndDate(this.hppBulananForm.period);
      const average = this.materialAveragePriceAt(row.materialId, end);
      const material = this.material(row.materialId);
      row.price = average != null ? average : (Number(material.purchasePrice) || 0);
    },
    get hppBulananBonusTotal() {
      const form = this.hppBulananForm;
      if (!form) return 0;
      if (form.bonusMode === 'total') return Math.max(0, Number(form.bonusTotal) || 0);
      return (form.bonusanRows || []).reduce((sum, row) => sum + (Number(row.qtyDus) || 0) * this.hppBulananBonusRowValue(row), 0);
    },
    get hppBulananRejectTotal() {
      const form = this.hppBulananForm;
      if (!form) return 0;
      if ((form.rejectRows || []).length) return (form.rejectRows || []).reduce((sum, row) => sum + (Number(row.qty) || 0) * (Number(row.price) || 0), 0);
      if (form.rejectMode === 'total') return Math.max(0, Number(form.rejectTotal) || 0);
      return 0;
    },
    get hppBulananBasePool() {
      const pool = this.hppBulananForm ? this.hppBulananForm.pool : {};
      return ['gaji','uang_makan','bpjs','bpjs_kes','air','listrik','overhead'].reduce((sum, key) => sum + (Number(pool[key]) || 0), 0);
    },
    get hppBulananEffectivePool() {
      const form = this.hppBulananForm;
      if (!form) return 0;
      return this.hppBulananBasePool + (form.includeBonus ? this.hppBulananBonusTotal : 0) + this.hppBulananRejectTotal;
    },
    get hppBulananTotalDus() {
      if (this.hppBulananForm && Number(this.hppBulananForm.periodTotalDus) > 0) return Number(this.hppBulananForm.periodTotalDus) || 0;
      return (this.hppBulananForm ? this.hppBulananForm.products : []).reduce((sum, product) => sum + (Number(product.qtyDus) || 0), 0);
    },
    get hppBulananAdjustmentPerDus() {
      return Number(this.hppBulananForm && this.hppBulananForm.adjustmentPerDus) || 0;
    },
    get hppBulananAdjustmentTotal() {
      return this.hppBulananAdjustmentPerDus * this.hppBulananTotalDus;
    },
    get hppBulananTariffRaw() {
      const total = this.hppBulananTotalDus;
      return total > 0 ? this.hppBulananEffectivePool / total : 0;
    },
    get hppBulananTariffPerDus() {
      return round2(this.hppBulananTariffRaw);
    },
    get hppBulananBaseTariff() {
      const total = this.hppBulananTotalDus;
      return total > 0 ? this.hppBulananBasePool / total : 0;
    },
    hppBulananProductComputed(product) {
      const tariff = this.hppBulananTariffPerDus;
      const baseTariff = this.hppBulananBaseTariff;
      const materials = (product.materials || []).map(material => ({
        ...material,
        subtotal:(Number(material.pcsPerDus) || 0) * (Number(material.price) || 0)
      }));
      const bahanPerDus = round2(materials.reduce((sum, material) => sum + material.subtotal, 0));
      const pcsPerDus = Number(product.pcsPerDus) || Math.max(0, ...materials.map(material => Number(material.pcsPerDus) || 0));
      const hppPerDus = round2(bahanPerDus + tariff + this.hppBulananAdjustmentPerDus);
      const qtyDus = Number(product.qtyDus) || 0;
      return {
        ...product,
        materials,
        bahanPerDus,
        pcsPerDus,
        hppDasarPerDus:bahanPerDus + baseTariff,
        hppPerDus,
        hppPerPcs:round2(pcsPerDus > 0 ? hppPerDus / pcsPerDus : 0),
        totalCost:round2(hppPerDus * qtyDus)
      };
    },
    get hppBulananProductsComputed() {
      return (this.hppBulananForm ? this.hppBulananForm.products : []).map(product => this.hppBulananProductComputed(product));
    },
    get hppBulananCogsTotal() {
      return round2(this.hppBulananProductsComputed.reduce((sum, product) => sum + product.totalCost, 0));
    },
    hppBulananValidationError() {
      const form = this.hppBulananForm;
      if (!form) return 'Form HPP Bulanan belum tersedia';
      if (!form.period) return 'Periode wajib dipilih';
      if (!form.productId) return 'Produk wajib dipilih';
      if (!(form.products || []).length) return 'Tidak ada produk dengan resep dan produksi pada periode ini';
      if (this.hppBulananTotalDus <= 0) return 'Total Krt periode harus lebih dari 0';
      for (const product of form.products) {
        const name = this.productName(product.productId);
        if ((Number(product.qtyDus) || 0) <= 0) return 'Qty Krt ' + name + ' harus lebih dari 0';
        if (product.qtySource === 'manual' && !String(product.qtyNote || '').trim()) return 'Alasan wajib diisi untuk qty manual ' + name;
        if (!(product.materials || []).length) return 'Produk ' + name + ' belum punya resep';
        for (const material of product.materials) {
          if (!material.materialId) return 'Bahan pada ' + name + ' belum dipilih';
          if ((Number(material.pcsPerDus) || 0) <= 0) return 'Pcs per Krt bahan ' + this.materialName(material.materialId) + ' harus lebih dari 0';
          if ((Number(material.price) || 0) < 0) return 'Harga bahan ' + this.materialName(material.materialId) + ' tidak boleh negatif';
          if (material.priceSource === 'manual' && !String(material.note || '').trim()) return 'Catatan wajib diisi untuk harga manual ' + this.materialName(material.materialId);
        }
      }
      if (form.bonusMode === 'detail' && (form.bonusanRows || []).some(row => !row.productId)) return 'Produk bonusan wajib dipilih';
      if (form.bonusMode === 'auto' && (form.bonusanRows || []).some(row => row.qtySource === 'manual' && !String(row.qtyNote || '').trim())) return 'Alasan wajib diisi untuk qty bonus manual';
      if (form.rejectMode === 'detail' && (form.rejectRows || []).some(row => !row.materialId)) return 'Barang reject wajib dipilih';
      return null;
    },
    hppBulananPayload(status) {
      const form = this.hppBulananForm;
      const products = this.hppBulananProductsComputed.map(product => ({
        productId:product.productId,
        qtyDus:Number(product.qtyDus) || 0,
        qtySource:product.qtySource || 'produksi',
        qtyNote:product.qtyNote || '',
        pcsPerDus:Number(product.pcsPerDus) || 0,
        materials:(product.materials || []).map(material => ({
          materialId:material.materialId,
          pcsPerDus:Number(material.pcsPerDus) || 0,
          price:Number(material.price) || 0,
          priceSource:material.priceSource || 'avg',
          note:material.note || '',
          subtotal:Number(material.subtotal) || 0
        })),
        bahanPerDus:product.bahanPerDus,
        hppDasarPerDus:product.hppDasarPerDus,
        hppPerDus:product.hppPerDus,
        hppPerPcs:product.hppPerPcs,
        totalCost:product.totalCost
      }));
      const bonusanTotal = this.hppBulananBonusTotal;
      const rejectTotal = this.hppBulananRejectTotal;
      const pool = {
        gaji:Number(form.pool.gaji) || 0,
        uang_makan:Number(form.pool.uang_makan) || 0,
        bpjs:Number(form.pool.bpjs) || 0,
        bpjs_kes:Number(form.pool.bpjs_kes) || 0,
        air:Number(form.pool.air) || 0,
        listrik:Number(form.pool.listrik) || 0,
        overhead:Number(form.pool.overhead) || 0,
        bonusan:bonusanTotal,
        reject:rejectTotal
      };
      const bonusRows = (form.bonusanRows || []).map(row => ({
        productId:row.productId,
        qtyPromo:Number(row.qtyPromo) || 0,
        qtySample:Number(row.qtySample) || 0,
        qtyDus:Number(row.qtyDus) || 0,
        qtySource:row.qtySource || 'manual',
        qtyNote:row.qtyNote || '',
        fetchedAt:row.fetchedAt || '',
        valuePerDus:this.hppBulananBonusRowValue(row),
        valueSource:row.valueSource || 'hpp-dasar',
        total:(Number(row.qtyDus) || 0) * this.hppBulananBonusRowValue(row)
      }));
      const bonusPromoTotal = bonusRows.reduce((sum, row) => sum + (Number(row.qtyPromo) || 0), 0);
      const bonusSampleTotal = bonusRows.reduce((sum, row) => sum + (Number(row.qtySample) || 0), 0);
      const version = (this.hppBulanan || []).filter(row => row.period === form.period && row.productId === form.productId).reduce((max, row) => Math.max(max, Number(row.version) || 0), 0) + 1;
      const productCode = this.product(form.productId).code || 'PRODUK';
      return {
        id:'hpb' + Date.now(),
        code:'HPB-' + form.period + '-' + productCode + '-' + String(version).padStart(4, '0'),
        period:form.period,
        productId:form.productId,
        periodTotalDus:Number(form.periodTotalDus) || 0,
        allocationPercent:this.hppBulananTotalDus > 0 ? (this.hppBulananProductsComputed.reduce((sum, product) => sum + (Number(product.qtyDus) || 0), 0) / this.hppBulananTotalDus) * 100 : 0,
        version,
        status,
        costPeriod:form.costPeriod,
        includeBonus:!!form.includeBonus,
        roundTariff:!!form.roundTariff,
        bonusMode:form.bonusMode || 'total',
        bonusOrderSignature:form.bonusOrderSignature || '',
        bonusPromoTotal,
        bonusSampleTotal,
        bonusValueTotal:bonusanTotal,
        payrollSource:form.payrollSource || 'manual',
        payrollGroups:[...(form.payrollGroups || [])],
        payrollHeadcount:Number(form.payrollHeadcount) || 0,
        overheadSource:form.overheadSource === 'alat' ? 'alat' : 'manual',
        adjustmentPerDus:this.hppBulananAdjustmentPerDus,
        pool,
        bonusanRows:bonusRows,
        rejectRows:(form.rejectRows || []).map(row => ({
          materialId:row.materialId,
          qty:Number(row.qty) || 0,
          price:Number(row.price) || 0,
          total:(Number(row.qty) || 0) * (Number(row.price) || 0),
          note:row.note || ''
        })),
        poolTotal:this.hppBulananEffectivePool,
        totalDus:this.hppBulananTotalDus,
        tariffRaw:this.hppBulananTariffRaw,
        tariffPerDus:this.hppBulananTariffPerDus,
        products,
        cogsTotal:products.reduce((sum, product) => sum + product.totalCost, 0),
        createdBy:this.currentUser,
        createdAt:todayISO(),
        finalizedBy:'',
        finalizedAt:'',
        reviseReason:'',
        appliedBy:'',
        appliedAt:'',
        history:[]
      };
    },
    saveHppBulananDraft() {
      const error = this.hppBulananValidationError();
      if (error) { this.notify(error, 'error'); return; }
      const payload = this.hppBulananPayload('draft');
      if (this.hppBulananEditId) {
        const row = (this.hppBulanan || []).find(item => item.id === this.hppBulananEditId);
        if (!row) { this.notify('Draft HPP Bulanan tidak ditemukan', 'error'); return; }
        const history = row.history || [];
        Object.assign(row, payload, { id:row.id, code:row.code, version:row.version, createdAt:row.createdAt, createdBy:row.createdBy });
        this.hppBulananDetailId = row.id;
        this.hppBulananEditId = row.id;
        row.history = history;
        row.history.unshift({ action:'draft', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Draft diperbarui' });
      } else {
        payload.history = [{ action:'draft', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Draft dibuat' }];
        (this.hppBulanan = this.hppBulanan || []).unshift(payload);
        this.hppBulananDetailId = payload.id;
        this.hppBulananEditId = payload.id;
      }
      this.syncHppBulananCostComponents();
      this.persist();
      this.notify('Draft HPP Bulanan disimpan');
      this.go('hpp-bulanan-detail');
    },
    askHppBulananFinalize() {
      const error = this.hppBulananValidationError();
      if (error) { this.notify(error, 'error'); return; }
      const duplicate = (this.hppBulanan || []).find(row => row.period === this.hppBulananForm.period && row.productId === this.hppBulananForm.productId && row.status === 'final' && row.id !== this.hppBulananEditId);
      if (duplicate) { this.notify('Sudah ada HPP Bulanan final untuk produk dan periode ini. Gunakan Revisi.', 'error'); return; }
      this.askConfirm('hpp-bulanan-finalize', null, 'Finalisasi HPP Bulanan?', 'Dokumen akan dikunci. COGS bulan: ' + this.rp(this.hppBulananCogsTotal) + '.', false, 'Finalisasi');
    },
    persistHppBulananFinal() {
      const error = this.hppBulananValidationError();
      if (error) { this.notify(error, 'error'); return; }
      const payload = this.hppBulananPayload('final');
      payload.finalizedBy = this.currentUser;
      payload.finalizedAt = todayISO();
      let row;
      if (this.hppBulananEditId) {
        row = (this.hppBulanan || []).find(item => item.id === this.hppBulananEditId);
        if (row) {
          const history = row.history || [];
          Object.assign(row, payload, { id:row.id, code:row.code, version:row.version, createdAt:row.createdAt, createdBy:row.createdBy });
          row.history = history;
        }
      } else {
        row = payload;
        (this.hppBulanan = this.hppBulanan || []).unshift(row);
      }
      if (row) {
        row.history = row.history || [];
        row.history.unshift({ action:'final', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Finalisasi HPP Bulanan' });
        this.syncHppBulananCostComponents();
        this.hppBulananDetailId = row.id;
        this.persist();
        this.notify('HPP Bulanan berhasil difinalisasi');
        this.go('hpp-bulanan-detail');
      }
    },
    editHppBulanan(row) {
      if (!row || row.status !== 'draft') return;
      this.hppBulananEditId = row.id;
      this.hppBulananDetailId = row.id;
      this.hppBulananForm = {
        period:row.period,
        costPeriod:row.costPeriod,
        includeBonus:row.includeBonus !== false,
        roundTariff:row.roundTariff !== false,
        pool:{ bpjs_kes:0, ...(row.pool || {}) },
        payrollSource:row.payrollSource === 'payroll' ? 'payroll' : 'manual',
        payrollGroups:Array.isArray(row.payrollGroups) && row.payrollGroups.length ? [...row.payrollGroups] : [...(this.hrSettings.hppGroups || ['Produksi'])],
        payrollHeadcount:Number(row.payrollHeadcount) || 0,
        overheadSource:row.overheadSource === 'alat' ? 'alat' : 'manual',
        adjustmentPerDus:Number(row.adjustmentPerDus) || 0,
        bonusMode:row.bonusMode || ((row.bonusanRows || []).length ? 'detail' : 'total'),
        bonusTotal:Number(row.pool && row.pool.bonusan) || 0,
        bonusOrderSignature:row.bonusOrderSignature || '',
        bonusanRows:JSON.parse(JSON.stringify(row.bonusanRows || [])),
        rejectMode:'detail',
        rejectTotal:0,
        rejectRows:this.hppBulananVarianceRejectRows(row.period),
        productId:row.productId || (row.products && row.products[0] ? row.products[0].productId : ''),
        periodTotalDus:this.hppBulananPeriodTotalDus(row.period) || Number(row.totalDus),
        products:this.buildHppBulananProducts(row.period).filter(product => product.productId === (row.productId || (row.products && row.products[0] ? row.products[0].productId : '')))
      };
      this.hppBulananForm.rejectTotal = this.hppBulananForm.rejectRows.reduce((sum, item) => sum + (Number(item.qty) || 0) * (Number(item.price) || 0), 0);
      if (this.hppBulananForm.payrollSource === 'payroll') this.refreshHppBulananPayroll();
      if (this.hppBulananForm.overheadSource === 'alat') this.refreshHppBulananOverhead();
      this.hppTab = 'bulanan';
      this.go('hpp-bulanan-create');
      this.syncHppBulananProductSelect();
    },
    viewHppBulanan(row) {
      if (!row) return;
      this.hppTab = 'bulanan';
      this.hppBulananDetailId = row.id;
      this.go('hpp-bulanan-detail');
    },
    get selectedHppBulanan() {
      return (this.hppBulanan || []).find(row => row.id === this.hppBulananDetailId) || {};
    },
    openHppPrint(type = 'harian') {
      this.hppPrintType = type === 'bulanan' ? 'bulanan' : 'harian';
      this.go('hpp-print');
    },
    closeHppPrint() {
      if (this.hppPrintType === 'bulanan') { this.hppTab = 'bulanan'; this.go('hpp-bulanan-detail'); }
      else { this.hppTab = 'harian'; this.go('hpp-detail'); }
    },
    get hppPrintDoc() {
      return this.hppPrintType === 'bulanan' ? this.selectedHppBulanan : this.selectedHpp;
    },
    hppProductionDocsFor(doc) {
      return (doc.productionIds || []).map(id => (this.productions || []).find(row => row.id === id)).filter(Boolean);
    },
    copyTextToClipboard(text, successMessage = 'Teks disalin') {
      const value = String(text == null ? '' : text);
      if (!value.trim()) { this.notify('Tidak ada teks untuk disalin', 'error'); return; }
      const useFallback = () => {
        let area = null;
        try {
          area = document.createElement('textarea');
          area.value = value;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.top = '0';
          area.style.left = '0';
          area.style.width = '1px';
          area.style.height = '1px';
          area.style.padding = '0';
          area.style.border = '0';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.focus();
          area.select();
          if (area.setSelectionRange) area.setSelectionRange(0, area.value.length);
          if (document.execCommand('copy')) {
            this.notify(successMessage);
            return;
          }
        } catch (error) {
          // lanjut ke modal salin manual
        } finally {
          if (area && area.parentNode) area.parentNode.removeChild(area);
        }
        this.openClipboardFallback(value);
      };
      if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText && document.hasFocus()) {
        navigator.clipboard.writeText(value)
          .then(() => this.notify(successMessage))
          .catch(() => useFallback());
        return;
      }
      useFallback();
    },
    openClipboardFallback(text) {
      this.clipboardFallbackText = text;
      this.clipboardFallbackOpen = true;
      setTimeout(() => this.selectClipboardFallbackText(), 60);
    },
    selectClipboardFallbackText() {
      const area = (this.$refs && this.$refs.clipboardFallbackTextarea) || document.querySelector('[data-clipboard-fallback]');
      if (!area) return;
      area.focus();
      area.select();
      if (area.setSelectionRange) area.setSelectionRange(0, area.value.length);
      area.scrollTop = 0;
      area.scrollLeft = 0;
    },
    closeClipboardFallback() {
      this.clipboardFallbackOpen = false;
      this.clipboardFallbackText = '';
    },
    copyHppText(doc, type = 'harian') {
      this.copyTextToClipboard(this.hppPrintTextFor(doc, type), 'Teks HPP disalin');
    },
    hppPrintTextFor(doc, type = 'harian') {
      if (!doc || !doc.id) return '';
      if (type === 'bulanan') {
        const lines = [
          'HPP BULANAN',
          'CV TOU MASAGENA MINERAL',
          'Jl. Dharma Praja, Kersik Putih',
          'Kode: ' + (doc.code || '-'),
          'Periode: ' + monthLongLabel(doc.period),
          'Status: ' + this.hppBulananStatusLabel(doc.status),
          'Bonus: ' + (doc.includeBonus ? 'Masuk perhitungan' : 'Tidak masuk'),
          '',
          'RINGKASAN',
          'Pool: ' + this.rp(doc.poolTotal),
          'Total Krt: ' + this.fmt(doc.totalDus),
          'Tarif / Krt: ' + this.rp2(doc.tariffPerDus),
          'Penyesuaian / Krt: ' + this.rp2(doc.adjustmentPerDus),
          'COGS Bulan: ' + this.rp2(doc.cogsTotal),
          '',
          'PENGELUARAN PRODUKSI'
        ];
        [['gaji','Gaji'],['uang_makan','Uang Makan'],['bpjs','BPJS Ketenagakerjaan'],['bpjs_kes','BPJS Kesehatan'],['air','Air'],['listrik','Listrik'],['overhead','Overhead'],['bonusan','Bonusan'],['reject','Reject']].forEach(([key,label]) => lines.push(label + ': ' + this.rp((doc.pool || {})[key])));
        lines.push('Total Pool: ' + this.rp(doc.poolTotal));
        lines.push('');
        lines.push('HPP PER PRODUK');
        (doc.products || []).forEach(row => {
          lines.push(this.productName(row.productId));
          lines.push('  Krt: ' + this.fmt(row.qtyDus) + ' | Bahan/Krt: ' + this.rp2(row.bahanPerDus) + ' | HPP/Krt: ' + this.rp2(row.hppPerDus) + ' | HPP/Pcs: ' + this.rp2(row.hppPerPcs) + ' | Biaya: ' + this.rp2(row.totalCost));
        });
        lines.push('Total COGS: ' + this.rp2(doc.cogsTotal));
        const bonusRows = (doc.bonusanRows || []).filter(row => Number(row.qtyPromo) > 0 || Number(row.qtySample) > 0);
        if (bonusRows.length) {
          lines.push('');
          lines.push('RINCIAN BONUS & FREE SAMPLE');
          bonusRows.forEach(row => lines.push(this.productName(row.productId) + ': Promo ' + this.fmt(row.qtyPromo) + ' Krt (' + this.rp((Number(row.qtyPromo) || 0) * (Number(row.valuePerDus) || 0)) + '), Sample ' + this.fmt(row.qtySample) + ' Krt (' + this.rp((Number(row.qtySample) || 0) * (Number(row.valuePerDus) || 0)) + ')'));
        }
        return lines.join('\n');
      }
      const lines = [
        'HPP HARIAN',
        'CV TOU MASAGENA MINERAL',
        'Jl. Dharma Praja, Kersik Putih',
        'Kode: ' + (doc.code || '-'),
        'Tanggal: ' + this.dailyReportDateLabel(doc.date),
        'Produk: ' + this.productName(doc.productId),
        'Status: ' + this.hppStatusLabel(doc.status),
        'Periode biaya: ' + monthLongLabel(doc.costPeriod),
        '',
        'RINGKASAN HPP',
        'Hasil produksi: ' + this.fmt(doc.outputQty) + ' Krt',
        'Bahan / Krt: ' + this.rp2(doc.materialPerDus),
        'Biaya produksi / Krt: ' + this.rp2(doc.productionCostPerDus),
        'Penyesuaian: ' + this.rp2(doc.adjustmentPerUnit),
        'HPP / Krt: ' + this.rp2(doc.hppPerDus),
        'Total HPP: ' + this.rp2(doc.totalHpp),
        '',
        'BAHAN BAKU'
      ];
      (doc.materials || []).forEach(row => lines.push(this.materialName(row.materialId) + ': ' + this.fmt2(row.qtyPerDus) + ' / Krt x ' + this.rp2(row.price) + ' = ' + this.rp2(row.qtyPerDus * row.price)));
      lines.push('');
      lines.push('BIAYA PRODUKSI');
      (doc.costs || []).forEach(row => lines.push(this.hppComponentLabel(row.component) + ': ' + this.rp2(row.perDus) + ' / Krt • ' + this.hppCostSourceLabel(row) + (row.note ? ' • ' + row.note : '')));
      const docs = this.hppProductionDocsFor(doc);
      if (docs.length) {
        lines.push('');
        lines.push('DOKUMEN PRODUKSI');
        docs.forEach(row => lines.push(row.code + ' • ' + this.dateShort(row.date) + ' • ' + this.fmt(row.qty) + ' Krt'));
      }
      return lines.join('\n');
    },
    hppPrintHtmlFor(doc, type = 'harian') {
      if (!doc || !doc.id) return '';
      const escape = value => this.dailyReportEscape(value);
      const table = (title, head, rows) => '<div class="dr-table-block"><div class="dr-table-title">' + escape(title) + '</div><table class="dr-table"><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
      let html = '<div class="dr-sheet">';
      html += '<div class="dr-head"><div><div class="dr-company">CV TOU MASAGENA MINERAL</div><div class="dr-address">Jl. Dharma Praja, Kersik Putih</div></div><div class="dr-head-right"><div class="dr-title">' + (type === 'bulanan' ? 'HPP BULANAN' : 'HPP HARIAN') + '</div><div class="dr-code">' + escape(doc.code || '-') + '</div></div></div>';
      if (type === 'bulanan') {
        html += '<div class="dr-meta-grid">';
        html += '<div class="dr-meta-row"><span class="dr-meta-label">Periode</span><span class="dr-meta-value">' + escape(monthLongLabel(doc.period)) + '</span></div>';
        html += '<div class="dr-meta-row"><span class="dr-meta-label">Status</span><span class="dr-meta-value">' + escape(this.hppBulananStatusLabel(doc.status)) + '</span></div>';
        html += '<div class="dr-meta-row"><span class="dr-meta-label">Bonus</span><span class="dr-meta-value">' + (doc.includeBonus ? 'Masuk perhitungan' : 'Tidak masuk') + '</span></div>';
        html += '<div class="dr-meta-row"><span class="dr-meta-label">Dibuat oleh</span><span class="dr-meta-value">' + escape(doc.createdBy || '-') + '</span></div>';
        html += '</div>';
        html += table('Ringkasan',
          '<th>Keterangan</th><th class="num">Nilai</th>',
          '<tr><td>Pool Biaya</td><td class="num">' + escape(this.rp(doc.poolTotal)) + '</td></tr>' +
          '<tr><td>Total Krt</td><td class="num">' + escape(this.fmt(doc.totalDus)) + '</td></tr>' +
          '<tr><td>Tarif / Krt</td><td class="num">' + escape(this.rp2(doc.tariffPerDus)) + '</td></tr>' +
          '<tr><td>Penyesuaian / Krt</td><td class="num">' + escape(this.rp2(doc.adjustmentPerDus)) + '</td></tr>' +
          '<tr class="dr-total-row"><td class="dr-strong">COGS Bulan</td><td class="num dr-strong">' + escape(this.rp2(doc.cogsTotal)) + '</td></tr>');
        html += table('Pengeluaran Produksi',
          '<th>Komponen</th><th class="num">Nilai</th>',
          [['gaji','Gaji'],['uang_makan','Uang Makan'],['bpjs','BPJS Ketenagakerjaan'],['bpjs_kes','BPJS Kesehatan'],['air','Air'],['listrik','Listrik'],['overhead','Overhead'],['bonusan','Bonusan'],['reject','Reject']].map(([key,label]) => '<tr><td>' + label + '</td><td class="num">' + escape(this.rp((doc.pool || {})[key])) + '</td></tr>').join('') +
          '<tr class="dr-total-row"><td class="dr-strong">Total Pool</td><td class="num dr-strong">' + escape(this.rp(doc.poolTotal)) + '</td></tr>');
        html += table('HPP per Produk',
          '<th>Produk</th><th class="num">Krt</th><th class="num">Bahan / Krt</th><th class="num">HPP / Krt</th><th class="num">HPP / Pcs</th><th class="num">Biaya Produksi</th>',
          (doc.products || []).map(row => '<tr><td class="dr-product">' + escape(this.productName(row.productId)) + '</td><td class="num">' + escape(this.fmt(row.qtyDus)) + '</td><td class="num">' + escape(this.rp2(row.bahanPerDus)) + '</td><td class="num">' + escape(this.rp2(row.hppPerDus)) + '</td><td class="num">' + escape(this.rp2(row.hppPerPcs)) + '</td><td class="num">' + escape(this.rp2(row.totalCost)) + '</td></tr>').join('') +
          '<tr class="dr-total-row"><td colspan="5" class="dr-strong" style="text-align:right">Total COGS</td><td class="num dr-strong">' + escape(this.rp2(doc.cogsTotal)) + '</td></tr>');
        const bonusRows = (doc.bonusanRows || []).filter(row => Number(row.qtyPromo) > 0 || Number(row.qtySample) > 0);
        if (bonusRows.length) {
          html += table('Rincian Bonus & Free Sample',
            '<th>Produk</th><th class="num">Bonus Promo</th><th class="num">Nilai Promo</th><th class="num">Free Sample</th><th class="num">Nilai Sample</th><th class="num">Total</th>',
            bonusRows.map(row => '<tr><td class="dr-product">' + escape(this.productName(row.productId)) + '</td><td class="num">' + escape(this.fmt(row.qtyPromo)) + '</td><td class="num">' + escape(this.rp((Number(row.qtyPromo) || 0) * (Number(row.valuePerDus) || 0))) + '</td><td class="num">' + escape(this.fmt(row.qtySample)) + '</td><td class="num">' + escape(this.rp((Number(row.qtySample) || 0) * (Number(row.valuePerDus) || 0))) + '</td><td class="num">' + escape(this.rp((Number(row.qtyDus) || 0) * (Number(row.valuePerDus) || 0))) + '</td></tr>').join(''));
        }
      } else {
        html += '<div class="dr-meta-grid">';
        html += '<div class="dr-meta-row"><span class="dr-meta-label">Tanggal</span><span class="dr-meta-value">' + escape(this.dailyReportDateLabel(doc.date)) + '</span></div>';
        html += '<div class="dr-meta-row"><span class="dr-meta-label">Produk</span><span class="dr-meta-value">' + escape(this.productName(doc.productId)) + '</span></div>';
        html += '<div class="dr-meta-row"><span class="dr-meta-label">Status</span><span class="dr-meta-value">' + escape(this.hppStatusLabel(doc.status)) + '</span></div>';
        html += '<div class="dr-meta-row"><span class="dr-meta-label">Periode Biaya</span><span class="dr-meta-value">' + escape(monthLongLabel(doc.costPeriod)) + '</span></div>';
        html += '<div class="dr-meta-row"><span class="dr-meta-label">Dibuat oleh</span><span class="dr-meta-value">' + escape(doc.createdBy || '-') + '</span></div>';
        html += '</div>';
        html += table('Ringkasan HPP',
          '<th>Keterangan</th><th class="num">Nilai</th>',
          '<tr><td>Hasil Produksi</td><td class="num">' + escape(this.fmt(doc.outputQty)) + ' Krt</td></tr>' +
          '<tr><td>Bahan / Krt</td><td class="num">' + escape(this.rp2(doc.materialPerDus)) + '</td></tr>' +
          '<tr><td>Biaya Produksi / Krt</td><td class="num">' + escape(this.rp2(doc.productionCostPerDus)) + '</td></tr>' +
          '<tr><td>Penyesuaian</td><td class="num">' + escape(this.rp2(doc.adjustmentPerUnit)) + '</td></tr>' +
          '<tr><td class="dr-strong">HPP / Krt</td><td class="num dr-strong">' + escape(this.rp2(doc.hppPerDus)) + '</td></tr>' +
          '<tr class="dr-total-row"><td class="dr-strong">Total HPP</td><td class="num dr-strong">' + escape(this.rp2(doc.totalHpp)) + '</td></tr>');
        html += table('Bahan Baku',
          '<th>Bahan</th><th class="num">Qty / Krt</th><th class="num">Harga</th><th class="num">Subtotal</th>',
          (doc.materials || []).map(row => '<tr><td class="dr-product">' + escape(this.materialName(row.materialId)) + '</td><td class="num">' + escape(this.fmt2(row.qtyPerDus)) + '</td><td class="num">' + escape(this.rp2(row.price)) + '</td><td class="num">' + escape(this.rp2((Number(row.qtyPerDus) || 0) * (Number(row.price) || 0))) + '</td></tr>').join(''));
        html += table('Biaya Produksi',
          '<th>Komponen</th><th>Sumber</th><th class="num">Per Krt</th><th>Catatan</th>',
          (doc.costs || []).map(row => '<tr><td class="dr-product">' + escape(this.hppComponentLabel(row.component)) + '</td><td>' + escape(this.hppCostSourceLabel(row)) + '</td><td class="num">' + escape(this.rp2(row.perDus)) + '</td><td>' + escape(row.note || '-') + '</td></tr>').join(''));
        const docs = this.hppProductionDocsFor(doc);
        if (docs.length) {
          html += table('Dokumen Produksi',
            '<th>Kode</th><th>Tanggal</th><th class="num">Hasil (Krt)</th>',
            docs.map(row => '<tr><td class="dr-product">' + escape(row.code) + '</td><td>' + escape(this.dateShort(row.date)) + '</td><td class="num">' + escape(this.fmt(row.qty)) + '</td></tr>').join(''));
        }
      }
      html += '</div>';
      return html;
    },
    hppBulananVersionRows(row) {
      if (!row) return [];
      return (this.hppBulanan || []).filter(item => item.period === row.period && item.productId === row.productId).sort((a, b) => Number(a.version) - Number(b.version));
    },
    openHppBulananRevision(row) {
      if (!row || row.status !== 'final') return;
      this.hppBulananRevisionId = row.id;
      this.hppBulananRevisionReason = '';
      this.hppBulananRevisionOpen = true;
    },
    saveHppBulananRevision() {
      const old = (this.hppBulanan || []).find(row => row.id === this.hppBulananRevisionId);
      if (!old) { this.notify('HPP Bulanan tidak ditemukan', 'error'); return; }
      if (!String(this.hppBulananRevisionReason || '').trim()) { this.notify('Alasan revisi wajib diisi', 'error'); return; }
      old.status = 'revised';
      old.reviseReason = this.hppBulananRevisionReason.trim();
      const next = JSON.parse(JSON.stringify(old));
      next.id = 'hpb' + Date.now();
      next.version = (Number(old.version) || 1) + 1;
      next.code = 'HPB-' + old.period + '-' + (this.product(old.productId).code || 'PRODUK') + '-' + String(next.version).padStart(4, '0');
      next.status = 'draft';
      next.createdBy = this.currentUser;
      next.createdAt = todayISO();
      next.finalizedBy = '';
      next.finalizedAt = '';
      next.appliedBy = '';
      next.appliedAt = '';
      next.history = next.history || [];
      next.history.unshift({ action:'revisi', by:this.currentUser, byRole:this.role, at:todayISO(), note:this.hppBulananRevisionReason.trim() });
      old.history = old.history || [];
      old.history.unshift({ action:'revised', by:this.currentUser, byRole:this.role, at:todayISO(), note:this.hppBulananRevisionReason.trim() });
      (this.hppBulanan = this.hppBulanan || []).unshift(next);
      this.hppBulananRevisionOpen = false;
      this.hppBulananEditId = next.id;
      this.hppBulananForm = {
        period:next.period,
        costPeriod:next.costPeriod,
        includeBonus:next.includeBonus !== false,
        roundTariff:next.roundTariff !== false,
        pool:{ ...next.pool },
        payrollSource:next.payrollSource === 'payroll' ? 'payroll' : 'manual',
        payrollGroups:Array.isArray(next.payrollGroups) && next.payrollGroups.length ? [...next.payrollGroups] : [...(this.hrSettings.hppGroups || ['Produksi'])],
        payrollHeadcount:Number(next.payrollHeadcount) || 0,
        overheadSource:next.overheadSource === 'alat' ? 'alat' : 'manual',
        adjustmentPerDus:Number(next.adjustmentPerDus) || 0,
        bonusMode:'auto',
        bonusTotal:Number(next.pool && next.pool.bonusan) || 0,
        bonusOrderSignature:'',
        bonusanRows:[],
        rejectMode:'detail',
        rejectTotal:0,
        rejectRows:this.hppBulananVarianceRejectRows(next.period),
        productId:next.productId || (next.products && next.products[0] ? next.products[0].productId : ''),
        periodTotalDus:this.hppBulananPeriodTotalDus(next.period) || Number(next.totalDus),
        products:this.buildHppBulananProducts(next.period).filter(product => product.productId === (next.productId || (next.products && next.products[0] ? next.products[0].productId : '')))
      };
      this.hppBulananForm.rejectTotal = this.hppBulananForm.rejectRows.reduce((sum, item) => sum + (Number(item.qty) || 0) * (Number(item.price) || 0), 0);
      if (this.hppBulananForm.payrollSource === 'payroll') this.refreshHppBulananPayroll();
      if (this.hppBulananForm.overheadSource === 'alat') this.refreshHppBulananOverhead();
      this.refreshHppBulananBonusRows();
      this.persist();
      this.notify('Revisi HPP Bulanan dibuat. Versi lama ditandai Direvisi.');
      this.go('hpp-bulanan-create');
      this.syncHppBulananProductSelect();
    },
    askHppBulananApply(row) {
      if (!row || row.status !== 'final') { this.notify('Hanya HPP Bulanan final yang dapat diterapkan', 'error'); return; }
      this.askConfirm('hpp-bulanan-apply', row.id, 'Terapkan ke Harga Modal?', 'Harga modal ' + (row.products || []).length + ' produk akan diperbarui dari HPP Bulanan ' + row.code + '.', false, 'Terapkan');
    },
    applyHppBulananCost(id) {
      const row = (this.hppBulanan || []).find(item => item.id === id);
      if (!row || row.status !== 'final') return;
      (row.products || []).forEach(item => {
        const product = this.product(item.productId);
        if (!product.id) return;
        const oldCost = Number(product.cost) || 0;
        const newCost = Math.round(Number(item.hppPerDus) || 0);
        product.cost = newCost;
        product.costHistory = product.costHistory || [];
        product.costHistory.unshift({ at:todayISO(), by:this.currentUser, old:oldCost, new:newCost, hppId:row.id, hppCode:row.code });
      });
      row.appliedBy = this.currentUser;
      row.appliedAt = todayISO();
      row.history = row.history || [];
      row.history.unshift({ action:'apply-cost', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Harga modal diperbarui' });
      this.persist();
      this.notify('Harga modal produk diperbarui');
    },
    deleteHppBulanan(row) {
      if (!row || row.status !== 'draft') return;
      this.askConfirm('hpp-bulanan-delete', row.id, 'Hapus draft HPP Bulanan?', 'Draft ' + row.code + ' akan dihapus.');
    },
    calculateHppBulanan(input) {
      const pool = input.pool || {};
      const includeBonus = input.includeBonus !== false;
      const basePool = ['gaji','uang_makan','bpjs','bpjs_kes','air','listrik','overhead'].reduce((sum, key) => sum + (Number(pool[key]) || 0), 0);
      const bonusTotal = input.bonusTotal != null ? Number(input.bonusTotal) || 0 : Number(pool.bonusan) || 0;
      const rejectTotal = input.rejectTotal != null ? Number(input.rejectTotal) || 0 : Number(pool.reject) || 0;
      const adjustmentPerDus = Number(input.adjustmentPerDus) || 0;
      const products = (input.products || []).map(product => {
        const materials = (product.materials || []).map(material => ({
          ...material,
          subtotal:(Number(material.pcsPerDus) || 0) * (Number(material.price) || 0)
        }));
        const bahanPerDus = materials.reduce((sum, material) => sum + material.subtotal, 0);
        const pcsPerDus = Number(product.pcsPerDus) || Math.max(0, ...materials.map(material => Number(material.pcsPerDus) || 0));
        return { ...product, materials, bahanPerDus, pcsPerDus };
      });
      const totalDus = input.totalDus != null ? Number(input.totalDus) || 0 : products.reduce((sum, product) => sum + (Number(product.qtyDus) || 0), 0);
      const effectivePool = basePool + (includeBonus ? bonusTotal : 0) + rejectTotal;
      const tariffRaw = totalDus > 0 ? effectivePool / totalDus : 0;
      const tariffPerDus = round2(tariffRaw);
      const baseTariff = round2(totalDus > 0 ? basePool / totalDus : 0);
      const computedProducts = products.map(product => {
        const hppPerDus = round2(product.bahanPerDus + tariffPerDus + adjustmentPerDus);
        const qtyDus = Number(product.qtyDus) || 0;
        return {
          ...product,
          hppDasarPerDus:product.bahanPerDus + baseTariff,
          hppPerDus,
          hppPerPcs:round2(product.pcsPerDus > 0 ? hppPerDus / product.pcsPerDus : 0),
          totalCost:round2(hppPerDus * qtyDus)
        };
      });
      return {
        basePool,
        effectivePool,
        bonusTotal,
        rejectTotal,
        adjustmentPerDus,
        totalDus,
        tariffRaw,
        tariffPerDus,
        baseTariff,
        products:computedProducts,
        cogsTotal:round2(computedProducts.reduce((sum, product) => sum + product.totalCost, 0))
      };
    },
    runHppBulananSelfTest() {
      const pool = {
        gaji:32637692,
        uang_makan:7720000,
        bpjs:3382080,
        air:286400,
        listrik:14567560,
        overhead:3587000,
        bonusan:9187785,
        reject:4902758
      };
      const products = [
        { productId:'cup', qtyDus:38288, pcsPerDus:48, materials:[
          { materialId:'lid', pcsPerDus:48, price:41 }, { materialId:'cup', pcsPerDus:48, price:123 },
          { materialId:'straw', pcsPerDus:48, price:15 }, { materialId:'box', pcsPerDus:1, price:3309 },
          { materialId:'lakban', pcsPerDus:2, price:31 }
        ] },
        { productId:'b660', qtyDus:85, pcsPerDus:24, materials:[
          { materialId:'botol', pcsPerDus:24, price:815 }, { materialId:'tutup', pcsPerDus:24, price:122 },
          { materialId:'shiring', pcsPerDus:24, price:46 }, { materialId:'box', pcsPerDus:1, price:4667 },
          { materialId:'lakban', pcsPerDus:2, price:32 }
        ] },
        { productId:'b330', qtyDus:423, pcsPerDus:24, materials:[
          { materialId:'botol', pcsPerDus:24, price:836 }, { materialId:'tutup', pcsPerDus:24, price:122 },
          { materialId:'shiring', pcsPerDus:24, price:46 }, { materialId:'box', pcsPerDus:1, price:3314 },
          { materialId:'lakban', pcsPerDus:2, price:31 }
        ] }
      ];
      const rounded = this.calculateHppBulanan({ pool, products, includeBonus:true, roundTariff:true });
      const raw = this.calculateHppBulanan({ pool, products, includeBonus:true, roundTariff:false });
      const noBonus = this.calculateHppBulanan({ pool, products, includeBonus:false, roundTariff:true });
      const hppExpected = [13929, 30289, 29438];
      const costExpected = [533313552, 2574565, 12452274];
      const ok = rounded.tariffPerDus === 1966
        && rounded.products.every((product, index) => Math.abs(product.hppPerDus - hppExpected[index]) < 0.01)
        && rounded.products.every((product, index) => Math.abs(product.totalCost - costExpected[index]) < 0.5)
        && Math.abs(rounded.cogsTotal - 548340391) < 0.5
        && Math.abs(raw.tariffRaw - 1965.96) < 0.01
        && noBonus.tariffPerDus === 1729;
      this.hppBulananSelfTestResult = { ok, rounded, raw, noBonus, expected:{ tariff:1966, hpp:hppExpected, cost:costExpected, cogs:548340391 } };
      this.notify(ok ? 'Self-test HPP Bulanan berhasil: COGS ' + this.rp(rounded.cogsTotal) : 'Self-test HPP Bulanan gagal', ok ? 'success' : 'error');
    },
    calculateHpp(input) {
      const output = Number(input.outputQty) || 0;
      const workingDays = Number(input.workingDays) || 0;
      const allocation = Number(input.allocationPercent) || 0;
      const material = (input.materials || []).reduce((sum, row) => sum + (Number(row.qtyPerDus) || 0) * (Number(row.price) || 0), 0);
      let monthly = 0;
      (input.monthlyCosts || []).forEach(row => {
        let per = 0;
        if (output > 0 && workingDays > 0) {
          per = round2(((Number(row.value) || 0) / workingDays / output) * (allocation / 100));
        }
        monthly += per;
      });
      const waterRaw = ((Number(input.waterLitersPerKrt) || 0) / 1000) * (Number(input.waterPricePerM3) || 0);
      const water = round2(waterRaw);
      const depreciationRaw = output > 0 ? ((Number(input.depreciationTotal) || 0) / output) * (allocation / 100) : 0;
      const depreciation = round2(depreciationRaw);
      const production = round2(monthly + water + depreciation);
      const hpp = round2(material + production);
      return { material:round2(material), monthly, water, depreciation, production, hpp };
    },
    runHppSelfTest() {
      const result = this.calculateHpp({
        outputQty:1515,
        workingDays:26,
        allocationPercent:100,
        materials:[
          { qtyPerDus:48, price:39 }, { qtyPerDus:48, price:132 }, { qtyPerDus:48, price:15 },
          { qtyPerDus:1, price:3309 }, { qtyPerDus:2, price:31 }
        ],
        monthlyCosts:[
          { component:'gaji', value:32637692 }, { component:'uang_makan', value:7720000 },
          { component:'bpjs', value:3382080 }, { component:'listrik', value:14567560 },
          { component:'overhead', value:0 }
        ],
        waterLitersPerKrt:10.5,
        waterPricePerM3:7000,
        depreciationTotal:0,
        roundingMode:'none'
      });
      const expected = 13852.76;
      const ok = Math.abs(result.hpp - expected) <= 0.05;
      this.hppSelfTestResult = { ok, result, expected };
      this.notify(ok ? 'Self-test HPP berhasil: ' + this.rp2(result.hpp) : 'Self-test HPP gagal: ' + this.rp2(result.hpp), ok ? 'success' : 'error');
    },
    /* ---------- HR ---------- */
    get employeePositions() {
      const base = ['Admin','Akunting','Logistik','Sales','Operator Mesin','Helper Mesin','Pengemasan','Kepala Gudang','Supir','Security'];
      return [...new Set([...base, ...(this.employees || []).map(employee => employee.position).filter(Boolean)])].sort();
    },
    employee(id) { return (this.employees || []).find(item => item.id === id) || {}; },
    employeeName(id) { return this.employee(id).name || '-'; },
    get employeesActive() { return (this.employees || []).filter(employee => employee.status).sort((a, b) => String(a.nip).localeCompare(String(b.nip))); },
    get filteredEmployees() {
      const q = String(this.employeeSearch || '').toLowerCase();
      return (this.employees || []).filter(employee => {
        if (q && !((employee.nip || '') + ' ' + (employee.name || '') + ' ' + (employee.position || '')).toLowerCase().includes(q)) return false;
        if (this.employeeGroup && employee.group !== this.employeeGroup) return false;
        if (this.employeeStatus && String(employee.status) !== this.employeeStatus) return false;
        return true;
      }).sort((a, b) => String(a.nip).localeCompare(String(b.nip)));
    },
    get employeeDetail() {
      return (this.employees || []).find(employee => employee.id === this.employeeDetailId) || {};
    },
    openEmployeeDetail(employee) {
      if (!employee || !employee.id) return;
      this.employeeDetailId = employee.id;
      this.employeeDetailOpen = true;
    },
    handleEmployeePhoto(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      if (!/^image\//.test(file.type)) { this.notify('File harus berupa gambar', 'error'); return; }
      const reader = new FileReader();
      reader.onload = () => {
        const image = new Image();
        image.onload = () => {
          const max = 256;
          const scale = Math.min(1, max / Math.max(image.width || 1, image.height || 1));
          const width = Math.max(1, Math.round((image.width || 1) * scale));
          const height = Math.max(1, Math.round((image.height || 1) * scale));
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          canvas.getContext('2d').drawImage(image, 0, 0, width, height);
          this.employeeForm.photo = canvas.toDataURL('image/jpeg', 0.82);
        };
        image.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
      event.target.value = '';
    },
    removeEmployeePhoto() {
      this.employeeForm.photo = '';
    },
    openEmployee(employee = null) {
      this.employeeEditId = employee ? employee.id : null;
      this.employeeForm = employee
        ? { nip:employee.nip, pin:employee.pin || '', name:employee.name, group:employee.group, position:employee.position, contractType:employee.contractType || 'Tetap', joinDate:employee.joinDate || todayISO(), status:employee.status !== false, resignDate:employee.resignDate || '', basicSalary:Number(employee.basicSalary) || 0, mealPerDay:Number(employee.mealPerDay) || Number(this.hrSettings.mealDefault) || 20000, bank:employee.bank || '', accountNumber:employee.accountNumber || '', bpjsKetenagakerjaan:employee.bpjsKetenagakerjaan || '', bpjsKesehatan:employee.bpjsKesehatan || '', note:employee.note || '', photo:employee.photo || '' }
        : { nip:'', pin:'', name:'', group:'Produksi', position:'Operator Mesin', contractType:'Tetap', joinDate:todayISO(), status:true, resignDate:'', basicSalary:0, mealPerDay:Number(this.hrSettings.mealDefault) || 20000, bank:'', accountNumber:'', bpjsKetenagakerjaan:'', bpjsKesehatan:'', note:'', photo:'' };
      this.employeeModalOpen = true;
    },
    saveEmployee() {
      const form = this.employeeForm;
      const nip = String(form.nip || '').trim();
      const pin = String(form.pin || '').trim();
      if (!nip || !String(form.name || '').trim()) { this.notify('NIP dan nama wajib diisi', 'error'); return; }
      if ((this.employees || []).some(employee => employee.id !== this.employeeEditId && String(employee.nip).toLowerCase() === nip.toLowerCase())) { this.notify('NIP sudah dipakai', 'error'); return; }
      if (pin && (this.employees || []).some(employee => employee.id !== this.employeeEditId && String(employee.pin) === pin)) { this.notify('PIN mesin sudah dipakai', 'error'); return; }
      if ((Number(form.basicSalary) || 0) < 0) { this.notify('Gaji pokok tidak boleh negatif', 'error'); return; }
      const payload = {
        nip, pin, name:String(form.name).trim(), group:form.group, position:String(form.position || '').trim() || '-',
        contractType:['Tetap','Kontrak','Harian'].includes(form.contractType) ? form.contractType : 'Tetap',
        joinDate:form.joinDate || todayISO(), status:form.status !== false,
        resignDate:form.status === false ? (form.resignDate || todayISO()) : '',
        basicSalary:Number(form.basicSalary) || 0,
        mealPerDay:Number(form.mealPerDay) || Number(this.hrSettings.mealDefault) || 20000,
        bank:String(form.bank || '').trim(), accountNumber:String(form.accountNumber || '').trim(),
        bpjsKetenagakerjaan:String(form.bpjsKetenagakerjaan || '').trim(), bpjsKesehatan:String(form.bpjsKesehatan || '').trim(),
        note:String(form.note || '').trim(), photo:String(form.photo || '')
      };
      if (this.employeeEditId) {
        const employee = this.employee(this.employeeEditId);
        if (employee.id) Object.assign(employee, payload);
        this.notify('Data pegawai diperbarui');
      } else {
        (this.employees = this.employees || []).push({ id:'emp' + Date.now(), ...payload });
        this.notify('Pegawai baru ditambahkan');
      }
      this.employeeModalOpen = false;
      this.persist();
    },
    toggleEmployeeStatus(employee) {
      if (!employee || !employee.id) return;
      employee.status = !employee.status;
      employee.resignDate = employee.status ? '' : todayISO();
      this.persist();
      this.notify('Status pegawai diperbarui');
    },
    hrPeriodDays(period) {
      const last = Number(periodEndDate(period).slice(-2));
      return Array.from({ length:last }, (_, index) => period + '-' + pad2(index + 1));
    },
    isWeeklyOffDate(date) {
      const day = new Date(date + 'T12:00:00').getDay();
      return (this.hrSettings.weeklyOff || [0]).includes(day);
    },
    isHolidayDate(date) { return (this.hrSettings.holidays || []).includes(date); },
    attendanceScanFor(employeeId, date) { return (this.attendanceScans || []).find(scan => scan.employeeId === employeeId && scan.date === date) || null; },
    attendanceNotesFor(employeeId, date) { return (this.attendanceNotes || []).filter(note => note.employeeId === employeeId && note.date === date); },
    attendanceNoteFor(employeeId, date, types = []) {
      return this.attendanceNotesFor(employeeId, date).find(note => !types.length || types.includes(note.type)) || null;
    },
    attendanceGroupSettings(employee) {
      const groups = this.hrSettings.groups || {};
      return groups[employee.group] || { start:'08:00', tolerance:15, lateNoMeal:false };
    },
    attendanceTimeMinutes(time) {
      const match = String(time || '').match(/(\d{1,2}):(\d{2})/);
      return match ? Number(match[1]) * 60 + Number(match[2]) : null;
    },
    attendanceLate(employee, date) {
      if (this.attendanceNoteFor(employee.id, date, ['dispensasi'])) return false;
      const scan = this.attendanceScanFor(employee.id, date);
      if (!scan || !scan.scan1) return false;
      const group = this.attendanceGroupSettings(employee);
      const start = this.attendanceTimeMinutes(group.start || '08:00');
      const actual = this.attendanceTimeMinutes(scan.scan1);
      if (start == null || actual == null) return false;
      return actual > start + (Number(group.tolerance) || 0);
    },
    attendancePerluCek(scan) {
      if (!scan || !scan.scan1) return false;
      const minutes = this.attendanceTimeMinutes(scan.scan1);
      return minutes != null && (minutes < 300 || minutes > 720);
    },
    attendanceStatus(employee, date) {
      const note = this.attendanceNoteFor(employee.id, date);
      if (this.isWeeklyOffDate(date) || this.isHolidayDate(date)) return note && note.type === 'lembur' ? 'L' : '·';
      const special = this.attendanceNoteFor(employee.id, date, ['izin','sakit','cuti','alfa']);
      if (special) return { izin:'I', sakit:'S', cuti:'C', alfa:'A' }[special.type] || 'A';
      const scan = this.attendanceScanFor(employee.id, date);
      return scan ? 'H' : 'A';
    },
    attendanceStatusLabel(code) {
      return { H:'Hadir', I:'Izin', S:'Sakit/Urgent', C:'Cuti', A:'Alfa', L:'Lembur', '·':'Libur' }[code] || code;
    },
    attendanceStatusClass(code) {
      return { H:'bg-emerald-50 text-emerald-700', I:'bg-blue-50 text-blue-700', S:'bg-amber-50 text-amber-700', C:'bg-purple-50 text-purple-700', A:'bg-yellow-100 text-yellow-800', L:'bg-indigo-50 text-indigo-700', '·':'bg-slate-100 text-slate-400' }[code] || 'bg-slate-50 text-slate-500';
    },
    attendanceSummaryDates(employee, dates) {
      const summary = { hadir:0, izin:0, sakit:0, cuti:0, alfa:0, lembur:0, lemburAmount:0, lemburAmountSet:false, telat:0, telatTanpaMakan:0, hkPotong:0, potPerizinan:0, hkDibayar:Number(this.hrSettings.hkStandar) || 26 };
      const group = this.attendanceGroupSettings(employee);
      const rules = this.hrSettings.hkRules || {};
      let legacyPotong = 0;
      (dates || []).forEach(date => {
        const note = this.attendanceNoteFor(employee.id, date, ['izin','sakit','cuti','alfa','lainnya']);
        const overtimeNote = this.attendanceNoteFor(employee.id, date, ['lembur']);
        const code = this.attendanceStatus(employee, date);
        if (overtimeNote) {
          summary.lembur += 1;
          if (overtimeNote.overtimeType) {
            summary.lemburAmountSet = true;
            summary.lemburAmount += Number(overtimeNote.overtimeAmount) || 0;
          }
        }
        if (code === 'H') {
          summary.hadir += 1;
          if (this.attendanceLate(employee, date)) {
            summary.telat += 1;
            if (group.lateNoMeal) summary.telatTanpaMakan += 1;
          }
        } else if (code === 'I') summary.izin += 1;
        else if (code === 'S') summary.sakit += 1;
        else if (code === 'C') summary.cuti += 1;
        else if (code === 'A') summary.alfa += 1;
        if (note && note.deductionType) {
          if (note.deductionType === 'daily') summary.hkPotong += 1;
          else if (note.deductionType === 'half') summary.hkPotong += 0.5;
          else if (note.deductionType === 'manual') summary.potPerizinan += Number(note.deductionAmount) || 0;
        } else if (note && ['izin','sakit','cuti','alfa'].includes(note.type)) {
          if (rules[note.type]) legacyPotong += 1;
        } else if (!note && code === 'A') {
          if (rules.alfa) legacyPotong += 1;
        }
      });
      summary.hkPotong += legacyPotong;
      summary.hkDibayar = Math.max(0, (Number(this.hrSettings.hkStandar) || 26) - summary.hkPotong);
      return summary;
    },
    attendanceSummary(employee, period) {
      return this.attendanceSummaryDates(employee, this.hrPeriodDays(period));
    },
    get attendanceGroupOptions() {
      return [...new Set((this.employeesActive || []).map(employee => employee.group).filter(Boolean))].sort();
    },
    get attendanceRecapList() {
      return (this.attendanceBatches || [])
        .map(batch => ({
          ...batch,
          status:batch.status || 'saved',
          period:batch.period || String(batch.at || '').slice(0, 7) || this.attendancePeriod,
          rows:Number(batch.rows) || 0
        }))
        .sort((a, b) => String(b.createdAt || b.at || '').localeCompare(String(a.createdAt || a.at || '')) || String(b.id).localeCompare(String(a.id)));
    },
    get attendanceRecapCurrent() {
      return (this.attendanceBatches || []).find(batch => batch.id === this.attendanceRecapId) || {};
    },
    attendanceRecapStatusLabel(status) { return status === 'draft' ? 'Draft' : 'Tersimpan'; },
    attendanceRecapStatusBadge(status) { return status === 'draft' ? 'badge-yellow' : 'badge-green'; },
    openAttendanceRecapModal() {
      this.attendanceRecapPeriod = this.attendancePeriod || todayISO().slice(0, 7);
      this.attendanceRecapModalOpen = true;
    },
    createAttendanceRecap() {
      if (!this.attendanceRecapPeriod) { this.notify('Periode wajib dipilih', 'error'); return; }
      const id = 'batch' + Date.now();
      const batch = {
        id,
        fileName:'',
        at:todayISO(),
        by:this.currentUser,
        period:this.attendanceRecapPeriod,
        rows:0,
        status:'draft',
        createdAt:todayISO()
      };
      (this.attendanceBatches = this.attendanceBatches || []).unshift(batch);
      this.attendanceRecapId = id;
      this.attendancePeriod = batch.period;
      this.attendanceDepartment = '';
      this.attendanceEmployeeSearch = '';
      this.attendanceTab = 'recap';
      this.attendanceView = 'detail';
      this.attendanceRecapModalOpen = false;
      this.persist();
      this.notify('Rekap baru dibuat');
    },
    openAttendanceRecap(batch) {
      if (!batch || !batch.id) return;
      this.attendanceRecapId = batch.id;
      this.attendancePeriod = batch.period || this.attendancePeriod;
      this.attendanceDepartment = '';
      this.attendanceEmployeeSearch = '';
      this.attendanceTab = 'recap';
      this.attendanceView = 'detail';
    },
    backToAttendanceList() {
      this.attendanceView = 'list';
      this.attendanceRecapId = null;
      this.attendanceRecapModalOpen = false;
    },
    saveAttendanceRecap() {
      const batch = (this.attendanceBatches || []).find(item => item.id === this.attendanceRecapId);
      if (!batch) { this.notify('Rekap tidak ditemukan', 'error'); return; }
      batch.status = 'saved';
      batch.savedAt = todayISO();
      batch.savedBy = this.currentUser;
      batch.period = batch.period || this.attendancePeriod;
      this.persist();
      this.notify('Rekap absensi disimpan');
      this.attendanceView = 'list';
      this.attendanceRecapId = null;
    },
    ensureAttendanceRecaps() {
      const periods = [...new Set((this.attendanceScans || []).map(scan => String(scan.date || '').slice(0, 7)).filter(Boolean))];
      periods.forEach(period => {
        if ((this.attendanceBatches || []).some(batch => (batch.period || String(batch.at || '').slice(0, 7)) === period)) return;
        const rows = (this.attendanceScans || []).filter(scan => String(scan.date || '').slice(0, 7) === period).length;
        (this.attendanceBatches = this.attendanceBatches || []).push({
          id:'batchlegacy' + period,
          fileName:'Data Awal',
          at:period + '-01',
          by:'Sistem',
          period,
          rows,
          status:'saved',
          createdAt:period + '-01'
        });
      });
    },
    attendanceDateRange(from, to) {
      const dates = [];
      let cursor = from;
      let guard = 0;
      while (cursor && to && cursor <= to && guard < 370) {
        dates.push(cursor);
        cursor = shiftISO(cursor, 1);
        guard += 1;
      }
      return dates;
    },
    attendanceScanRowsRange(from, to) {
      return (this.attendanceScans || [])
        .filter(scan => (!from || scan.date >= from) && (!to || scan.date <= to))
        .filter(scan => !this.attendanceDepartment || this.employee(scan.employeeId).group === this.attendanceDepartment)
        .filter(scan => {
          const q = String(this.attendanceEmployeeSearch || '').toLowerCase();
          const employee = this.employee(scan.employeeId);
          return !q || ((scan.pin || '') + ' ' + (scan.nip || '') + ' ' + (employee.name || scan.name || '') + ' ' + scan.date).toLowerCase().includes(q);
        })
        .sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(a.name || '').localeCompare(String(b.name || '')));
    },
    attendanceCell(employee, date) {
      const scan = this.attendanceScanFor(employee.id, date);
      return { status:this.attendanceStatus(employee, date), late:this.attendanceLate(employee, date), perluCek:this.attendancePerluCek(scan), scan, notes:this.attendanceNotesFor(employee.id, date) };
    },
    get attendanceEmployees() {
      const q = String(this.attendanceEmployeeSearch || '').toLowerCase();
      return this.employeesActive
        .filter(employee => !this.attendanceDepartment || employee.group === this.attendanceDepartment)
        .filter(employee => !q || ((employee.nip || '') + ' ' + (employee.name || '')).toLowerCase().includes(q));
    },
    get attendanceRecapRows() {
      return this.attendanceEmployees.map(employee => ({ employee, days:this.hrPeriodDays(this.attendancePeriod).map(date => ({ date, ...this.attendanceCell(employee, date) })), summary:this.attendanceSummary(employee, this.attendancePeriod) }));
    },
    get attendanceAutoAlfaCount() {
      return this.attendanceRecapRows.reduce((sum, row) => sum + row.days.filter(day => day.status === 'A').length, 0);
    },
    get attendanceScanRows() {
      const q = String(this.attendanceEmployeeSearch || '').toLowerCase();
      return (this.attendanceScans || [])
        .filter(scan => String(scan.date || '').slice(0, 7) === this.attendancePeriod)
        .filter(scan => !this.attendanceDepartment || this.employee(scan.employeeId).group === this.attendanceDepartment)
        .filter(scan => {
          const employee = this.employee(scan.employeeId);
          return !q || ((scan.pin || '') + ' ' + (scan.nip || '') + ' ' + (employee.name || scan.name || '') + ' ' + scan.date).toLowerCase().includes(q);
        })
        .sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(a.name || '').localeCompare(String(b.name || '')));
    },
    openAttendanceNote(employeeId = '', date = '') {
      this.attendanceNoteEditKey = null;
      this.attendanceNoteForm = { employeeId:employeeId || (this.employeesActive[0] || {}).id || '', date:date || todayISO(), dateEnd:'', type:'izin', note:'', deductionType:'daily', deductionAmount:0 };
      this.attendanceNoteOpen = true;
    },
    attendanceNoteGroupKey(note) {
      if (!note) return '';
      return note.groupId || [note.employeeId, note.type, note.note || '', note.createdAt || note.date].join('|');
    },
    get attendanceNoteDays() {
      const form = this.attendanceNoteForm || {};
      if (!form.date) return 0;
      const end = form.dateEnd && form.dateEnd >= form.date ? form.dateEnd : form.date;
      return this.attendanceDateRange(form.date, end).length;
    },
    get attendanceNoteEmployee() { return this.employee(this.attendanceNoteForm && this.attendanceNoteForm.employeeId); },
    get attendanceNoteDailyRate() {
      const employee = this.attendanceNoteEmployee;
      const hkStandar = Number(this.hrSettings.hkStandar) || 26;
      const basic = Number(employee.basicSalary) || 0;
      const meal = Number(employee.mealPerDay) || Number(this.hrSettings.mealDefault) || 0;
      return hkStandar > 0 ? (basic / hkStandar) + meal : meal;
    },
    get attendanceNoteDeductionPreview() {
      const form = this.attendanceNoteForm || {};
      if (form.deductionType === 'daily') return Math.round(this.attendanceNoteDays * this.attendanceNoteDailyRate);
      if (form.deductionType === 'half') return Math.round(this.attendanceNoteDays * this.attendanceNoteDailyRate * 0.5);
      if (form.deductionType === 'manual') return Math.max(0, Number(form.deductionAmount) || 0);
      return 0;
    },
    get attendanceNoteGroups() {
      const map = new Map();
      (this.attendanceNotes || []).forEach(note => {
        const key = this.attendanceNoteGroupKey(note);
        const current = map.get(key) || {
          key,
          employeeId:note.employeeId,
          type:note.type,
          note:note.note || '',
          by:note.by || '',
          createdAt:note.createdAt || note.date || '',
          deductionType:note.deductionType || '',
          deductionAmount:0,
          overtimeType:note.overtimeType || '',
          overtimeAmount:0,
          dates:[]
        };
        current.dates.push(note.date);
        if (note.deductionType && !current.deductionType) current.deductionType = note.deductionType;
        current.deductionAmount += Number(note.deductionAmount) || 0;
        if (note.overtimeType && !current.overtimeType) current.overtimeType = note.overtimeType;
        current.overtimeAmount += Number(note.overtimeAmount) || 0;
        if (note.createdAt && !current.createdAt) current.createdAt = note.createdAt;
        map.set(key, current);
      });
      return [...map.values()].map(group => {
        const dates = [...new Set(group.dates.filter(Boolean))].sort();
        return { ...group, dates, start:dates[0] || '', end:dates[dates.length - 1] || '' };
      }).sort((a, b) => String(b.start).localeCompare(String(a.start)) || String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    },
    get filteredAttendanceNoteGroups() {
      const q = String(this.perizinanSearch || '').toLowerCase();
      return this.attendanceNoteGroups.filter(group => {
        if (group.type === 'lembur') return false;
        if (this.perizinanEmployee && group.employeeId !== this.perizinanEmployee) return false;
        if (this.perizinanType && group.type !== this.perizinanType) return false;
        if (this.perizinanFrom && group.end < this.perizinanFrom) return false;
        if (this.perizinanTo && group.start > this.perizinanTo) return false;
        if (q) {
          const employee = this.employee(group.employeeId);
          const haystack = [employee.nip, employee.name, group.note, this.attendanceTypeLabel(group.type), group.by].join(' ').toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      });
    },
    editAttendanceNoteGroup(group) {
      if (!group) return;
      this.attendanceNoteEditKey = group.key;
      this.attendanceNoteForm = {
        employeeId:group.employeeId,
        date:group.start,
        dateEnd:group.end !== group.start ? group.end : '',
        type:['izin','sakit','cuti','alfa','lainnya'].includes(group.type) ? group.type : 'lainnya',
        note:group.note || '',
        deductionType:group.deductionType || 'daily',
        deductionAmount:Number(group.deductionAmount) || 0
      };
      this.attendanceNoteOpen = true;
    },
    deleteAttendanceNoteGroup(group) {
      if (!group) return;
      this.askConfirm(
        'delete-attendance-note-group',
        group.key,
        'Hapus perizinan?',
        'Riwayat ' + this.attendanceTypeLabel(group.type) + ' untuk ' + this.employeeName(group.employeeId) + ' (' + this.dateShort(group.start) + (group.end !== group.start ? ' s/d ' + this.dateShort(group.end) : '') + ') akan dihapus.'
      );
    },
    get overtimeNoteGroups() {
      return this.attendanceNoteGroups.filter(group => group.type === 'lembur');
    },
    get filteredOvertimeNoteGroups() {
      const q = String(this.overtimeSearch || '').toLowerCase();
      return this.overtimeNoteGroups.filter(group => {
        if (this.overtimeEmployeeFilter && group.employeeId !== this.overtimeEmployeeFilter) return false;
        if (this.overtimeFrom && group.end < this.overtimeFrom) return false;
        if (this.overtimeTo && group.start > this.overtimeTo) return false;
        if (q) {
          const employee = this.employee(group.employeeId);
          const haystack = [employee.nip, employee.name, group.note, group.by].join(' ').toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      });
    },
    get overtimeDays() {
      const form = this.overtimeForm || {};
      if (!form.date) return 0;
      const end = form.dateEnd && form.dateEnd >= form.date ? form.dateEnd : form.date;
      return this.attendanceDateRange(form.date, end).length;
    },
    get overtimeEmployee() { return this.employee(this.overtimeForm && this.overtimeForm.employeeId); },
    get overtimeDailyRate() {
      const employee = this.overtimeEmployee;
      const hkStandar = Number(this.hrSettings.hkStandar) || 26;
      const basic = Number(employee.basicSalary) || 0;
      const meal = Number(employee.mealPerDay) || Number(this.hrSettings.mealDefault) || 0;
      return hkStandar > 0 ? (basic / hkStandar) + meal : meal;
    },
    get overtimePreviewAmount() {
      const form = this.overtimeForm || {};
      if (form.overtimeType === 'custom') return Math.max(0, Number(form.overtimeAmount) || 0);
      return Math.round(this.overtimeDays * this.overtimeDailyRate);
    },
    openOvertimeEntry(employeeId = '', date = '') {
      this.overtimeEditKey = null;
      this.overtimeForm = {
        employeeId:employeeId || (this.employeesActive[0] || {}).id || '',
        date:date || todayISO(),
        dateEnd:'',
        overtimeType:'daily',
        overtimeAmount:0,
        note:''
      };
      this.overtimeModalOpen = true;
    },
    editOvertimeGroup(group) {
      if (!group) return;
      this.overtimeEditKey = group.key;
      this.overtimeForm = {
        employeeId:group.employeeId,
        date:group.start,
        dateEnd:group.end !== group.start ? group.end : '',
        overtimeType:group.overtimeType === 'custom' ? 'custom' : 'daily',
        overtimeAmount:Number(group.overtimeAmount) || 0,
        note:group.note || ''
      };
      this.overtimeModalOpen = true;
    },
    deleteOvertimeGroup(group) {
      if (!group) return;
      this.askConfirm(
        'delete-attendance-note-group',
        group.key,
        'Hapus lembur?',
        'Riwayat lembur ' + this.employeeName(group.employeeId) + ' (' + this.dateShort(group.start) + (group.end !== group.start ? ' s/d ' + this.dateShort(group.end) : '') + ') akan dihapus.'
      );
    },
    saveOvertimeEntry() {
      const form = this.overtimeForm;
      const employee = this.employee(form.employeeId);
      if (!employee.id || !form.date) { this.notify('Pegawai dan tanggal wajib diisi', 'error'); return; }
      const editKey = this.overtimeEditKey;
      if (editKey) {
        this.attendanceNotes = (this.attendanceNotes || []).filter(note => this.attendanceNoteGroupKey(note) !== editKey);
      }
      const end = form.dateEnd && form.dateEnd >= form.date ? form.dateEnd : form.date;
      const dates = this.attendanceDateRange(form.date, end);
      if (!dates.length) { this.notify('Rentang tanggal tidak valid', 'error'); return; }
      const overtimeType = form.overtimeType === 'custom' ? 'custom' : 'daily';
      const amount = overtimeType === 'custom'
        ? Math.max(0, Number(form.overtimeAmount) || 0)
        : Math.round(dates.length * this.overtimeDailyRate);
      const groupId = 'ot' + Date.now() + Math.random().toString(16).slice(2);
      dates.forEach((date, index) => {
        const overtimeAmount = index === 0 ? amount : 0;
        const existing = this.attendanceNoteFor(employee.id, date, ['lembur']);
        if (existing) {
          existing.note = form.note || existing.note;
          existing.by = this.currentUser;
          existing.groupId = existing.groupId || groupId;
          existing.overtimeType = overtimeType;
          existing.overtimeAmount = overtimeAmount;
          return;
        }
        (this.attendanceNotes = this.attendanceNotes || []).push({
          id:'note' + Date.now() + Math.random().toString(16).slice(2),
          employeeId:employee.id,
          date,
          type:'lembur',
          note:form.note || '',
          by:this.currentUser,
          createdAt:todayISO(),
          groupId,
          overtimeType,
          overtimeAmount
        });
      });
      this.overtimeEditKey = null;
      this.overtimeModalOpen = false;
      this.persist();
      this.notify('Lembur disimpan');
    },
    saveAttendanceNote() {
      const form = this.attendanceNoteForm;
      const employee = this.employee(form.employeeId);
      if (!employee.id || !form.date) { this.notify('Pegawai dan tanggal wajib diisi', 'error'); return; }
      const editKey = this.attendanceNoteEditKey;
      if (editKey) {
        this.attendanceNotes = (this.attendanceNotes || []).filter(note => this.attendanceNoteGroupKey(note) !== editKey);
      }
      const end = form.dateEnd && form.dateEnd >= form.date ? form.dateEnd : form.date;
      const dates = [];
      let cursor = form.date;
      while (cursor <= end) { dates.push(cursor); cursor = shiftISO(cursor, 1); if (dates.length > 62) break; }
      const groupId = 'ng' + Date.now() + Math.random().toString(16).slice(2);
      const deductionType = ['daily','half','none','manual'].includes(form.deductionType) ? form.deductionType : 'daily';
      const manualAmount = deductionType === 'manual' ? Math.max(0, Number(form.deductionAmount) || 0) : 0;
      dates.forEach((date, index) => {
        const deductionAmount = deductionType === 'manual' && index === 0 ? manualAmount : 0;
        const existing = this.attendanceNoteFor(employee.id, date, [form.type]);
        if (existing) {
          existing.note = form.note || existing.note;
          existing.by = this.currentUser;
          existing.groupId = existing.groupId || groupId;
          existing.deductionType = deductionType;
          existing.deductionAmount = deductionAmount;
          return;
        }
        (this.attendanceNotes = this.attendanceNotes || []).push({
          id:'note' + Date.now() + Math.random().toString(16).slice(2),
          employeeId:employee.id, date, type:form.type, note:form.note || '',
          by:this.currentUser, createdAt:todayISO(), groupId, deductionType, deductionAmount
        });
      });
      this.attendanceNoteEditKey = null;
      this.attendanceNoteOpen = false;
      this.persist();
      this.notify('Perizinan disimpan');
    },
    addAttendanceLembur(employeeId, date) {
      if (this.attendanceNoteFor(employeeId, date, ['lembur'])) return;
      (this.attendanceNotes = this.attendanceNotes || []).push({ id:'note' + Date.now() + Math.random().toString(16).slice(2), employeeId, date, type:'lembur', note:'Lembur dari scan hari libur', by:this.currentUser, createdAt:todayISO() });
      this.persist();
      this.notify('Lembur ditandai');
    },
    deleteAttendanceNote(note) {
      if (!note) return;
      this.askConfirm('delete-attendance-note', note.id, 'Hapus keterangan?', 'Keterangan ' + this.attendanceTypeLabel(note.type) + ' pada ' + this.dateShort(note.date) + ' akan dihapus.');
    },
    attendanceTypeCode(type) { return { izin:'I', sakit:'S', cuti:'C', alfa:'A', lainnya:'O', lembur:'L', dispensasi:'H', resign:'H' }[type] || type; },
    attendanceTypeLabel(type) { return { izin:'Izin', sakit:'Sakit', cuti:'Cuti', alfa:'Alfa', lainnya:'Lainnya', lembur:'Lembur', dispensasi:'Dispensasi Telat', resign:'Resign' }[type] || type; },
    attendanceTypeBadge(type) { return { izin:'badge-blue', sakit:'badge-amber', cuti:'badge-purple', alfa:'badge-yellow', lainnya:'badge-slate', lembur:'badge-cyan', dispensasi:'badge-orange', resign:'badge-red' }[type] || 'badge-slate'; },
    openAttendanceSettings() {
      const settings = this.hrSettings || {};
      this.attendanceSettingsForm = {
        hkStandar:Number(settings.hkStandar) || 26,
        groups:JSON.parse(JSON.stringify(settings.groups || {})),
        weeklyOff:[...(settings.weeklyOff || [0])],
        holidayText:(settings.holidays || []).join(', '),
        hkRules:{ ...(settings.hkRules || {}) }
      };
      this.attendanceSettingsOpen = true;
    },
    saveAttendanceSettings() {
      const form = this.attendanceSettingsForm;
      if (!form) return;
      const holidays = String(form.holidayText || '').split(/[,\n]/).map(value => value.trim()).filter(value => /^\d{4}-\d{2}-\d{2}$/.test(value));
      this.hrSettings = {
        ...this.hrSettings,
        hkStandar:Math.max(1, Number(form.hkStandar) || 26),
        groups:form.groups,
        weeklyOff:form.weeklyOff,
        holidays,
        hkRules:form.hkRules
      };
      this.hrSettings.history = this.hrSettings.history || [];
      this.hrSettings.history.unshift({ at:todayISO(), by:this.currentUser, note:'Pengaturan absensi diperbarui' });
      this.attendanceSettingsOpen = false;
      this.persist();
      this.notify('Pengaturan absensi disimpan');
    },
    openAttendanceImport() {
      this.attendanceImportOpen = true;
      this.attendanceImportStep = 1;
      this.attendanceImportRows = [];
      this.attendanceImportFileName = '';
      this.attendanceImportPeriod = this.attendancePeriod;
    },
    normalizeHrHeader(value) {
      return String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    },
    parseHrDate(value) {
      if (value == null || value === '') return '';
      if (typeof value === 'number' && window.XLSX && XLSX.SSF) {
        const parsed = XLSX.SSF.parse_date_code(value);
        if (parsed) return parsed.y + '-' + pad2(parsed.m) + '-' + pad2(parsed.d);
      }
      const text = String(value).trim();
      let match = text.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
      if (match) return match[3] + '-' + pad2(match[2]) + '-' + pad2(match[1]);
      match = text.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
      if (match) return match[1] + '-' + pad2(match[2]) + '-' + pad2(match[3]);
      return '';
    },
    parseHrTime(value) {
      if (value == null || value === '') return '';
      if (typeof value === 'number') {
        const total = Math.round((value % 1) * 86400);
        return pad2(Math.floor(total / 3600)) + ':' + pad2(Math.floor((total % 3600) / 60)) + ':' + pad2(total % 60);
      }
      const match = String(value).trim().match(/(\d{1,2}):(\d{2})(?::(\d{2}))?/);
      return match ? pad2(match[1]) + ':' + pad2(match[2]) + ':' + pad2(match[3] || '00') : '';
    },
    matchAttendanceEmployee(row) {
      const pin = String(row.pin || '').trim();
      const nip = String(row.nip || '').trim().toLowerCase();
      const name = String(row.name || '').trim().toLowerCase().replace(/\s+/g, ' ');
      return (this.employees || []).find(employee => pin && String(employee.pin || '') === pin)
        || (this.employees || []).find(employee => nip && String(employee.nip || '').toLowerCase() === nip)
        || (this.employees || []).find(employee => name && String(employee.name || '').toLowerCase().replace(/\s+/g, ' ') === name)
        || null;
    },
    handleAttendanceFile(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      if (!window.XLSX) { this.notify('Library Excel belum tersedia', 'error'); return; }
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const workbook = XLSX.read(new Uint8Array(reader.result), { type:'array' });
          const sheet = workbook.Sheets[workbook.SheetNames[0]];
          const matrix = XLSX.utils.sheet_to_json(sheet, { header:1, raw:true, defval:'' });
          const headerIndex = matrix.findIndex(row => row.some(cell => ['pin','nip','tanggal'].includes(this.normalizeHrHeader(cell))));
          if (headerIndex < 0) throw new Error('header');
          const headers = matrix[headerIndex].map(cell => this.normalizeHrHeader(cell));
          const getIndex = names => headers.findIndex(header => names.includes(header));
          const pinIndex = getIndex(['pin']);
          const nipIndex = getIndex(['nip']);
          const nameIndex = getIndex(['nama','namapegawai']);
          const dateIndex = getIndex(['tanggal','tgl']);
          const scanIndexes = headers.map((header, index) => ({ header, index })).filter(item => /^scan\d+$/.test(item.header)).map(item => item.index);
          const rows = matrix.slice(headerIndex + 1).map(cells => {
            const raw = {
              pin:pinIndex >= 0 ? cells[pinIndex] : '',
              nip:nipIndex >= 0 ? cells[nipIndex] : '',
              name:nameIndex >= 0 ? cells[nameIndex] : '',
              date:this.parseHrDate(dateIndex >= 0 ? cells[dateIndex] : ''),
              scan1:scanIndexes.length ? this.parseHrTime(cells[scanIndexes[0]]) : '',
              scan2:scanIndexes.length > 1 ? this.parseHrTime(cells[scanIndexes[scanIndexes.length - 1]]) : ''
            };
            const employee = this.matchAttendanceEmployee(raw);
            return { ...raw, employeeId:employee ? employee.id : '', skip:false };
          }).filter(row => row.date);
          if (!rows.length) throw new Error('empty');
          this.attendanceImportRows = rows;
          this.attendanceImportFileName = file.name;
          this.attendanceImportPeriod = rows[0].date.slice(0, 7);
          this.attendanceImportStep = 2;
        } catch (error) {
          this.notify('File tidak dikenali. Gunakan format ALL DAY.xls', 'error');
        }
      };
      reader.readAsArrayBuffer(file);
      event.target.value = '';
    },
    attendanceImportSetEmployee(index, employeeId) {
      const row = this.attendanceImportRows[index];
      if (row) row.employeeId = employeeId;
    },
    get attendanceImportStats() {
      const rows = this.attendanceImportRows || [];
      return { total:rows.length, matched:rows.filter(row => row.employeeId).length, unmatched:rows.filter(row => !row.employeeId).length };
    },
    proceedAttendanceImport() {
      if (this.attendanceImportRows.some(row => !row.employeeId && !row.skip)) { this.notify('Petakan atau lewati semua baris yang belum cocok', 'error'); return; }
      this.attendanceImportStep = 3;
    },
    commitAttendanceImport() {
      const batchId = this.attendanceRecapId || ('batch' + Date.now());
      const map = new Map();
      this.attendanceImportRows.filter(row => row.employeeId && !row.skip).forEach(row => {
        map.set(row.employeeId + '|' + row.date, row);
      });
      const rows = [...map.values()];
      if (!rows.length) { this.notify('Tidak ada baris untuk diimpor', 'error'); return; }
      const keys = new Set(rows.map(row => row.employeeId + '|' + row.date));
      this.attendanceScans = (this.attendanceScans || []).filter(scan => !keys.has(scan.employeeId + '|' + scan.date));
      rows.forEach(row => {
        const employee = this.employee(row.employeeId);
        if (employee.id && row.pin) employee.pin = String(row.pin);
        (this.attendanceScans = this.attendanceScans || []).push({
          id:'scan' + row.employeeId + row.date,
          employeeId:row.employeeId,
          pin:row.pin,
          nip:row.nip,
          name:row.name,
          date:row.date,
          scan1:row.scan1,
          scan2:row.scan2,
          batchId
        });
      });
      this.attendanceBatches = this.attendanceBatches || [];
      let batch = this.attendanceBatches.find(item => item.id === batchId);
      if (!batch) {
        batch = { id:batchId, createdAt:todayISO(), status:'draft' };
        this.attendanceBatches.unshift(batch);
      }
      batch.fileName = this.attendanceImportFileName;
      batch.at = todayISO();
      batch.by = this.currentUser;
      batch.period = this.attendanceImportPeriod;
      batch.rows = rows.length;
      batch.status = 'draft';
      this.attendanceRecapId = batchId;
      this.attendancePeriod = this.attendanceImportPeriod;
      this.attendanceView = 'detail';
      this.attendanceImportOpen = false;
      this.persist();
      this.notify('Import absensi berhasil: ' + rows.length + ' baris. Klik Simpan untuk menyimpan rekap.');
    },
    lastPayrollRowFor(employeeId) {
      const docs = (this.payrolls || [])
        .filter(doc => (doc.rows || []).some(row => row.employeeId === employeeId))
        .sort((a, b) => String(b.period).localeCompare(String(a.period)) || Number(b.version) - Number(a.version));
      const doc = docs[0];
      return doc ? (doc.rows || []).find(row => row.employeeId === employeeId) || null : null;
    },
    payrollForPeriod(period) {
      return (this.payrolls || [])
        .filter(doc => doc.period === period)
        .sort((a, b) => Number(b.version) - Number(a.version))[0] || null;
    },
    postedPayrollForPeriod(period) {
      return (this.payrolls || [])
        .filter(doc => doc.period === period && doc.status === 'posted')
        .sort((a, b) => Number(b.version) - Number(a.version))[0] || null;
    },
    get payrollSelectedDoc() {
      return (this.payrolls || []).find(doc => doc.id === this.payrollSelectedId) || null;
    },
    get payrollDoc() {
      if (this.payrollView === 'detail') return this.payrollSelectedDoc;
      return this.payrollForPeriod(this.payrollPeriod);
    },
    get payrollList() {
      const map = new Map();
      (this.payrolls || []).forEach(doc => {
        const key = doc.period || doc.id;
        const current = map.get(key);
        if (!current) { map.set(key, doc); return; }
        const currentArchived = current.status === 'revised';
        const nextArchived = doc.status === 'revised';
        if (currentArchived && !nextArchived) { map.set(key, doc); return; }
        if (currentArchived === nextArchived && (Number(doc.version) || 0) > (Number(current.version) || 0)) map.set(key, doc);
      });
      return [...map.values()].sort((a, b) => String(b.period).localeCompare(String(a.period)) || (Number(b.version) || 0) - (Number(a.version) || 0));
    },
    get filteredPayrollList() {
      const q = String(this.payrollListSearch || '').toLowerCase();
      return this.payrollList.filter(doc => {
        if (this.payrollListStatus && doc.status !== this.payrollListStatus) return false;
        if (this.payrollListPeriod && doc.period !== this.payrollListPeriod) return false;
        if (!q) return true;
        return [doc.code, doc.period, doc.createdBy, doc.approvedBy].join(' ').toLowerCase().includes(q);
      });
    },
    get payrollListPeriods() {
      return [...new Set(this.payrollList.map(doc => doc.period).filter(Boolean))].sort().reverse();
    },
    get payrollPreviewRows() {
      if (!this.payrollPeriod) return [];
      return this.buildPayrollRows(this.payrollPeriod, this.payrollAttendancePeriod);
    },
    get payrollPreviewTotal() {
      return this.payrollPreviewRows.reduce((sum, row) => sum + this.payrollRowCalc(row).totalDiterima, 0);
    },
    payrollDocTotal(doc) {
      return ((doc && doc.rows) || []).reduce((sum, row) => sum + this.payrollRowCalc(row).totalDiterima, 0);
    },
    payrollDocEmployees(doc) { return ((doc && doc.rows) || []).length; },
    payrollIssuedDate(doc) { return (doc && (doc.postedAt || doc.approvedAt)) || ''; },
    get canApprovePayroll() { return this.role === 'Manager'; },
    payrollStatusLabel(status) { return { draft:'Draft', submitted:'Belum disetujui', posted:'Diposting', rejected:'Ditolak', revised:'Direvisi', final:'Diposting' }[status] || 'Belum dibuat'; },
    payrollStatusBadge(status) { return { draft:'badge-slate', submitted:'badge-yellow', posted:'badge-green', rejected:'badge-red', revised:'badge-stone', final:'badge-green' }[status] || 'badge-slate'; },
    payrollRowCalc(row) {
      const hkStandar = Number(row.hkStandar) || Number(this.hrSettings.hkStandar) || 26;
      const basicSalary = Number(row.basicSalary) || 0;
      const mealPerDay = Number(row.mealPerDay) || 0;
      const hk = Math.max(0, Number(row.hk) || 0);
      const hkLembur = Math.max(0, Number(row.hkLembur) || 0);
      const hariMakan = Math.max(0, Number(row.hariMakan) || 0);
      const gajiPerHari = hkStandar > 0 ? basicSalary / hkStandar : 0;
      const gajiSesuaiHK = Math.round(gajiPerHari * hk);
      const tunjMakan = mealPerDay * hariMakan;
      const tunjLembur = row.lemburAmountSet ? (Number(row.lemburAmount) || 0) : Math.round(hkLembur * (gajiPerHari + mealPerDay));
      const potPerizinan = Number(row.potPerizinan) || 0;
      const totalDiterima = gajiSesuaiHK + tunjMakan + tunjLembur
        - (Number(row.potAbsSakit) || 0) - (Number(row.potHutang) || 0)
        - (Number(row.potTelat) || 0) - (Number(row.potBpjsKet) || 0) - (Number(row.potBpjsKes) || 0) - potPerizinan
        + (Number(row.penyesuaian) || 0);
      return { gajiPerHari, gajiSesuaiHK, tunjMakan, tunjLembur, potPerizinan, totalDiterima };
    },
    get payrollComputedRows() {
      const doc = this.payrollDoc;
      if (!doc) return [];
      return (doc.rows || []).map(row => ({ ...row, ...this.payrollRowCalc(row) }));
    },
    get payrollTotals() {
      return this.payrollComputedRows.reduce((totals, row) => {
        totals.employees += 1;
        ['basicSalary','gajiSesuaiHK','tunjMakan','tunjLembur','potAbsSakit','potHutang','potTelat','potBpjsKet','potBpjsKes','potPerizinan','penyesuaian','totalDiterima'].forEach(key => { totals[key] += Number(row[key]) || 0; });
        return totals;
      }, { employees:0, basicSalary:0, gajiSesuaiHK:0, tunjMakan:0, tunjLembur:0, potAbsSakit:0, potHutang:0, potTelat:0, potBpjsKet:0, potBpjsKes:0, potPerizinan:0, penyesuaian:0, totalDiterima:0 });
    },
    get payrollByGroup() {
      const map = {};
      this.payrollComputedRows.forEach(row => {
        const key = row.group || '-';
        map[key] = map[key] || { group:key, employees:0, basicSalary:0, tunjMakan:0, totalDiterima:0 };
        map[key].employees += 1;
        map[key].basicSalary += Number(row.basicSalary) || 0;
        map[key].tunjMakan += Number(row.tunjMakan) || 0;
        map[key].totalDiterima += Number(row.totalDiterima) || 0;
      });
      return Object.values(map).sort((a, b) => String(a.group).localeCompare(String(b.group)));
    },
    buildPayrollRows(period, attendancePeriod) {
      return this.employeesActive.map(employee => {
        const summary = this.attendanceSummary(employee, attendancePeriod);
        const last = this.lastPayrollRowFor(employee.id);
        const group = this.attendanceGroupSettings(employee);
        const hk = summary.hkDibayar;
        const lateNoMeal = !!group.lateNoMeal;
        return {
          employeeId:employee.id,
          nip:employee.nip,
          name:employee.name,
          group:employee.group,
          position:employee.position,
          basicSalary:Number(employee.basicSalary) || 0,
          mealPerDay:Number(employee.mealPerDay) || Number(this.hrSettings.mealDefault) || 20000,
          hkStandar:Number(this.hrSettings.hkStandar) || 26,
          hkAbsensi:hk,
          hk,
          hariTelat:summary.telat,
          lateNoMeal,
          hariMakan:Math.max(0, hk - (lateNoMeal ? summary.telatTanpaMakan : 0)),
          hkLembur:summary.lembur,
          lemburAmount:Number(summary.lemburAmount) || 0,
          lemburAmountSet:!!summary.lemburAmountSet,
          potAbsSakit:0,
          potHutang:0,
          potTelat:0,
          potBpjsKet:last ? Number(last.potBpjsKet) || 0 : 0,
          potBpjsKes:last ? Number(last.potBpjsKes) || 0 : 0,
          potPerizinan:Number(summary.potPerizinan) || 0,
          penyesuaian:0,
          penyesuaianNote:'',
          bpjsPerusahaan:last ? Number(last.bpjsPerusahaan) || 0 : 0,
          note:''
        };
      });
    },
    openPayrollSettings() {
      this.payrollSettingsForm = {
        hkStandar:Number(this.hrSettings.hkStandar) || 26,
        mealDefault:Number(this.hrSettings.mealDefault) || 20000,
        hppGroups:[...(this.hrSettings.hppGroups || ['Produksi'])],
        hppSalaryBasis:this.hrSettings.hppSalaryBasis || 'before'
      };
      this.payrollSettingsOpen = true;
    },
    savePayrollSettings() {
      const form = this.payrollSettingsForm;
      if (!form) return;
      this.hrSettings = {
        ...this.hrSettings,
        hkStandar:Math.max(1, Number(form.hkStandar) || 26),
        mealDefault:Math.max(0, Number(form.mealDefault) || 0),
        hppGroups:form.hppGroups.length ? form.hppGroups : ['Produksi'],
        hppSalaryBasis:form.hppSalaryBasis === 'after' ? 'after' : 'before'
      };
      this.hrSettings.history = this.hrSettings.history || [];
      this.hrSettings.history.unshift({ at:todayISO(), by:this.currentUser, note:'Pengaturan payroll diperbarui' });
      this.payrollSettingsOpen = false;
      this.persist();
      this.notify('Pengaturan payroll disimpan');
    },
    openPayrollCreate() {
      this.payrollSelectedId = null;
      this.payrollPeriod = todayISO().slice(0, 7);
      this.payrollAttendancePeriod = this.payrollPeriod;
      this.payrollCreateOpen = true;
      this.payrollView = 'list';
    },
    closePayrollCreate() {
      this.payrollCreateOpen = false;
    },
    openPayrollDetail(doc) {
      if (!doc) return;
      this.payrollSelectedId = doc.id;
      this.payrollView = 'detail';
    },
    editPayroll(doc) {
      if (!doc || !['draft','rejected'].includes(doc.status)) { this.notify('Hanya payroll Draft atau Ditolak yang dapat diedit', 'error'); return; }
      this.openPayrollDetail(doc);
    },
    backToPayrollList() {
      this.payrollView = 'list';
      this.payrollSelectedId = null;
    },
    startPayroll() {
      if (!this.payrollPeriod) { this.notify('Pilih periode payroll', 'error'); return; }
      const existing = this.payrollForPeriod(this.payrollPeriod);
      if (existing) { this.notify('Payroll periode ini sudah ada. Gunakan Revisi untuk membuat versi baru.', 'error'); return; }
      const rows = this.buildPayrollRows(this.payrollPeriod, this.payrollAttendancePeriod);
      if (!rows.length) { this.notify('Tidak ada pegawai aktif', 'error'); return; }
      const doc = {
        id:'pay' + Date.now(),
        code:'PAY-' + this.payrollPeriod + '-0001',
        period:this.payrollPeriod,
        attendancePeriod:this.payrollAttendancePeriod,
        version:1,
        status:'draft',
        rows,
        createdBy:this.currentUser,
        createdByRole:this.role,
        submittedBy:'', submittedAt:'',
        approvedBy:'', approvedAt:'',
        postedBy:'', postedAt:'',
        rejectedBy:'', rejectedAt:'', rejectReason:'',
        revisedFromId:'',
        reviseReason:'',
        history:[{ action:'draft', by:this.currentUser, at:todayISO(), note:'Payroll dibuat' }]
      };
      (this.payrolls = this.payrolls || []).unshift(doc);
      this.payrollSelectedId = doc.id;
      this.payrollView = 'detail';
      this.payrollCreateOpen = false;
      this.persist();
      this.notify('Draft payroll ' + this.payrollPeriod + ' dibuat');
    },
    onPayrollHkChange(row) {
      row.hk = Math.max(0, Number(row.hk) || 0);
      row.hariMakan = Math.max(0, row.hk - (row.lateNoMeal ? Number(row.hariTelat) || 0 : 0));
      this.persist();
    },
    onPayrollRowChange() { this.persist(); },
    payrollEditable(doc) { return !!doc && ['draft','rejected'].includes(doc.status); },
    payrollAutoApprove(doc) {
      if (!doc) return false;
      const user = this.users.find(item => item.name === doc.createdBy || item.username === doc.createdBy);
      const role = doc.createdByRole || (user ? (user.roles || [])[0] : '');
      return role === 'Manager';
    },
    recalcPayroll() {
      const doc = this.payrollDoc;
      if (!this.payrollEditable(doc)) return;
      (doc.rows || []).forEach(row => {
        const employee = this.employee(row.employeeId);
        if (!employee.id) return;
        const summary = this.attendanceSummary(employee, doc.attendancePeriod);
        const group = this.attendanceGroupSettings(employee);
        row.hkAbsensi = summary.hkDibayar;
        row.hk = summary.hkDibayar;
        row.hariTelat = summary.telat;
        row.lateNoMeal = !!group.lateNoMeal;
        row.hariMakan = Math.max(0, row.hk - (row.lateNoMeal ? summary.telatTanpaMakan : 0));
        row.hkLembur = summary.lembur;
        row.potPerizinan = Number(summary.potPerizinan) || 0;
        row.lemburAmount = Number(summary.lemburAmount) || 0;
        row.lemburAmountSet = !!summary.lemburAmountSet;
      });
      this.persist();
      this.notify('HK dan lembur dihitung ulang dari absensi');
    },
    payrollWarnings() {
      const doc = this.payrollDoc;
      if (!doc) return [];
      const warnings = [];
      const autoAlfa = this.employeesActive.reduce((sum, employee) => {
        return sum + this.hrPeriodDays(doc.attendancePeriod).filter(date => this.attendanceStatus(employee, date) === 'A').length;
      }, 0);
      if (autoAlfa > 0) warnings.push(autoAlfa + ' hari alfa otomatis belum dikonfirmasi');
      const zeroSalary = this.payrollComputedRows.filter(row => !(Number(row.basicSalary) > 0)).length;
      if (zeroSalary > 0) warnings.push(zeroSalary + ' pegawai belum punya gaji pokok');
      return warnings;
    },
    askPayrollSubmit() {
      const doc = this.payrollDoc;
      if (!this.payrollEditable(doc)) { this.notify('Payroll ini tidak dapat diajukan', 'error'); return; }
      this.payrollSubmitOpen = true;
    },
    commitPayrollSubmit() {
      const doc = this.payrollDoc;
      if (!this.payrollEditable(doc)) return;
      doc.submittedBy = this.currentUser;
      doc.submittedAt = todayISO();
      doc.rejectReason = '';
      doc.history = doc.history || [];
      doc.history.unshift({ action:'submitted', by:this.currentUser, byRole:this.role, at:todayISO(), note:'' });
      if (this.payrollAutoApprove(doc)) {
        doc.status = 'posted';
        doc.approvedBy = this.currentUser;
        doc.approvedAt = todayISO();
        doc.postedBy = this.currentUser;
        doc.postedAt = todayISO();
        doc.history.unshift({ action:'approved', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Auto approve Manager' });
        this.payrollSubmitOpen = false;
        this.persist();
        this.notify('Payroll diajukan dan langsung diposting');
        this.backToPayrollList();
      } else {
        doc.status = 'submitted';
        this.payrollSubmitOpen = false;
        this.persist();
        this.notify('Payroll diajukan untuk persetujuan Manager');
        this.backToPayrollList();
      }
    },
    askPayrollApprove(doc = this.payrollDoc) {
      if (!this.canApprovePayroll) { this.notify('Persetujuan payroll hanya dapat dilakukan oleh role Manager', 'error'); return; }
      if (!doc || doc.status !== 'submitted') { this.notify('Payroll ini tidak berstatus Belum disetujui', 'error'); return; }
      if (doc.createdBy === this.currentUser) { this.notify('Manager tidak dapat menyetujui payroll miliknya sendiri', 'error'); return; }
      this.askConfirm('payroll-approve', doc.id, 'Setujui payroll?', 'Payroll ' + doc.code + ' akan diposting atas nama ' + this.currentUser + '.', false, 'Setujui');
    },
    commitPayrollApprove() {
      const doc = this.payrollDoc;
      if (!this.canApprovePayroll || !doc || doc.status !== 'submitted' || doc.createdBy === this.currentUser) {
        this.notify('Payroll tidak dapat disetujui', 'error');
        return;
      }
      doc.status = 'posted';
      doc.approvedBy = this.currentUser;
      doc.approvedAt = todayISO();
      doc.postedBy = this.currentUser;
      doc.postedAt = todayISO();
      doc.history = doc.history || [];
      doc.history.unshift({ action:'approved', by:this.currentUser, byRole:this.role, at:todayISO(), note:'' });
      this.persist();
      this.notify('Payroll ' + doc.code + ' disetujui dan diposting');
    },
    openPayrollReject(doc = this.payrollDoc) {
      if (!this.canApprovePayroll) { this.notify('Penolakan payroll hanya dapat dilakukan oleh role Manager', 'error'); return; }
      if (!doc || doc.status !== 'submitted') { this.notify('Payroll ini tidak berstatus Belum disetujui', 'error'); return; }
      if (doc.createdBy === this.currentUser) { this.notify('Manager tidak dapat menolak payroll miliknya sendiri', 'error'); return; }
      this.payrollRejectId = doc.id;
      this.payrollRejectReason = '';
      this.payrollRejectOpen = true;
    },
    submitPayrollReject() {
      const doc = (this.payrolls || []).find(item => item.id === this.payrollRejectId);
      if (!doc || !this.canApprovePayroll) return;
      if (!String(this.payrollRejectReason || '').trim()) { this.notify('Alasan penolakan wajib diisi', 'error'); return; }
      doc.status = 'rejected';
      doc.rejectReason = this.payrollRejectReason.trim();
      doc.rejectedBy = this.currentUser;
      doc.rejectedAt = todayISO();
      doc.history = doc.history || [];
      doc.history.unshift({ action:'rejected', by:this.currentUser, byRole:this.role, at:todayISO(), note:doc.rejectReason });
      this.payrollRejectOpen = false;
      this.persist();
      this.notify('Payroll ditolak');
    },
    askPayrollDelete(doc = this.payrollDoc) {
      if (!doc || !['draft','rejected'].includes(doc.status)) { this.notify('Hanya payroll Draft atau Ditolak yang dapat dihapus', 'error'); return; }
      this.askConfirm('payroll-delete', doc.id, 'Hapus payroll?', 'Payroll ' + doc.code + ' akan dihapus permanen.', true);
    },
    deletePayroll(id) {
      const doc = (this.payrolls || []).find(item => item.id === id);
      if (!doc || !['draft','rejected'].includes(doc.status)) return;
      this.payrolls = (this.payrolls || []).filter(item => item.id !== id);
      const previous = (this.payrolls || [])
        .filter(item => item.period === doc.period && item.status === 'revised')
        .sort((a, b) => (Number(b.version) || 0) - (Number(a.version) || 0))[0];
      if (previous) {
        previous.status = 'posted';
        previous.history = previous.history || [];
        previous.history.unshift({ action:'restored', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Draft revisi dihapus' });
      }
      if (this.payrollSelectedId === id) this.backToPayrollList();
      this.persist();
      this.notify('Payroll dihapus');
    },
    openPayrollRevision() {
      const doc = this.payrollDoc;
      if (!doc || doc.status !== 'posted') { this.notify('Hanya payroll Posted yang dapat direvisi', 'error'); return; }
      this.payrollRevisionReason = '';
      this.payrollRevisionOpen = true;
    },
    savePayrollRevision() {
      const doc = this.payrollDoc;
      if (!doc || doc.status !== 'posted') return;
      if (!String(this.payrollRevisionReason || '').trim()) { this.notify('Alasan revisi wajib diisi', 'error'); return; }
      const old = doc;
      old.status = 'revised';
      const next = JSON.parse(JSON.stringify(old));
      next.id = 'pay' + Date.now();
      next.version = (Number(old.version) || 1) + 1;
      next.code = 'PAY-' + old.period + '-' + String(next.version).padStart(4, '0');
      next.status = 'draft';
      next.createdBy = this.currentUser;
      next.submittedBy = ''; next.submittedAt = '';
      next.approvedBy = ''; next.approvedAt = '';
      next.postedBy = ''; next.postedAt = '';
      next.rejectedBy = ''; next.rejectedAt = ''; next.rejectReason = '';
      next.revisedFromId = old.id;
      next.reviseReason = this.payrollRevisionReason.trim();
      next.history = next.history || [];
      next.history.unshift({ action:'revisi', by:this.currentUser, at:todayISO(), note:this.payrollRevisionReason.trim() });
      (this.payrolls = this.payrolls || []).unshift(next);
      this.payrollSelectedId = next.id;
      this.payrollView = 'detail';
      this.payrollRevisionOpen = false;
      this.persist();
      this.notify('Revisi payroll dibuat sebagai Draft');
    },
    get exportModalTitle() {
      return { employees:'Export Data Pegawai', attendance:'Export Rekap Absensi', payroll:'Export Payroll' }[this.exportKind] || 'Export';
    },
    openExportModal(kind) {
      this.exportKind = kind;
      this.exportFormat = 'csv';
      if (kind === 'attendance') {
        this.exportFrom = this.attendancePeriod + '-01';
        this.exportTo = periodEndDate(this.attendancePeriod);
      } else {
        this.exportFrom = '';
        this.exportTo = '';
      }
      this.exportModalOpen = true;
    },
    confirmExport() {
      if (this.exportKind === 'attendance') {
        if (!this.exportFrom || !this.exportTo) { this.notify('Tanggal export wajib diisi', 'error'); return; }
        if (this.exportFrom > this.exportTo) { this.notify('Tanggal awal melebihi tanggal akhir', 'error'); return; }
        if (this.attendanceDateRange(this.exportFrom, this.exportTo).length > 370) { this.notify('Rentang export maksimal 370 hari', 'error'); return; }
        this.exportAttendance(this.exportFormat, this.exportFrom, this.exportTo);
      } else if (this.exportKind === 'payroll') {
        this.exportPayroll(this.exportFormat);
      } else {
        this.exportEmployees(this.exportFormat);
      }
      this.exportModalOpen = false;
    },
    getPayrollSummaryForDoc(doc, group = 'Produksi', basisOverride = '') {
      if (!doc) return { gaji:0, uangMakan:0, lembur:0, bpjs:0, bpjsKes:0, headcount:0 };
      const rows = (doc.rows || []).filter(row => row.group === group).map(row => ({ ...row, ...this.payrollRowCalc(row) }));
      const basis = basisOverride || this.hrSettings.hppSalaryBasis || 'before';
      return {
        gaji:rows.reduce((sum, row) => sum + (basis === 'after' ? row.totalDiterima : row.gajiSesuaiHK + row.tunjLembur), 0),
        uangMakan:rows.reduce((sum, row) => sum + row.tunjMakan, 0),
        lembur:rows.reduce((sum, row) => sum + row.tunjLembur, 0),
        bpjs:rows.reduce((sum, row) => sum + (Number(row.potBpjsKet) || 0), 0),
        bpjsKes:rows.reduce((sum, row) => sum + (Number(row.potBpjsKes) || 0), 0),
        headcount:rows.length
      };
    },
    getPayrollSummary(period, group = 'Produksi', basisOverride = '') {
      return this.getPayrollSummaryForDoc(this.postedPayrollForPeriod(period), group, basisOverride);
    },
    get payrollPostedPeriods() {
      return [...new Set((this.payrolls || []).filter(doc => doc.status === 'posted').map(doc => doc.period).filter(Boolean))].sort().reverse();
    },
    get hppPayrollSourcePeriods() {
      const limit = this.hppMonthlyPeriod || '';
      return this.payrollPostedPeriods.filter(period => !limit || period <= limit).slice(0, 3);
    },
    hppPayrollSummary(period, groupsOverride = null) {
      const doc = this.postedPayrollForPeriod(period);
      if (!doc) return { gaji:0, uangMakan:0, bpjs:0, bpjsKes:0, headcount:0 };
      const groups = (Array.isArray(groupsOverride) && groupsOverride.length) ? groupsOverride : (this.hrSettings.hppGroups || ['Produksi']);
      return groups.reduce((totals, group) => {
        const summary = this.getPayrollSummaryForDoc(doc, group, this.hrSettings.hppSalaryBasis || 'before');
        totals.gaji += summary.gaji;
        totals.uangMakan += summary.uangMakan;
        totals.bpjs += summary.bpjs;
        totals.bpjsKes += summary.bpjsKes;
        totals.headcount += summary.headcount;
        return totals;
      }, { gaji:0, uangMakan:0, bpjs:0, bpjsKes:0, headcount:0 });
    },
    get hppMonthlyFollowsPayroll() {
      return !!(this.hppMonthlyForm && this.hppMonthlyForm.gaji && this.hppMonthlyForm.gaji.sourceType === 'payroll');
    },
    get hppMonthlyPayrollLabel() {
      const period = this.hppMonthlyForm && this.hppMonthlyForm.gaji ? this.hppMonthlyForm.gaji.sourcePayrollPeriod : '';
      return period ? 'Payroll ' + monthLongLabel(period) : 'Payroll';
    },
    setHppMonthlyPayroll(period) {
      const form = this.hppMonthlyForm;
      if (!form || !form.gaji) return;
      if (!period) {
        ['gaji','uang_makan','bpjs','bpjs_kes'].forEach(key => {
          if (!form[key]) return;
          form[key].sourceType = 'manual';
          form[key].sourcePayrollId = '';
          form[key].sourcePayrollPeriod = '';
        });
        return;
      }
      const doc = this.postedPayrollForPeriod(period);
      if (!doc) { this.notify('Payroll ' + monthLongLabel(period) + ' belum Posted', 'error'); return; }
      const summary = this.hppPayrollSummary(period);
      form.gaji.value = summary.gaji;
      form.gaji.employeeCount = summary.headcount;
      form.uang_makan.value = summary.uangMakan;
      form.uang_makan.employeeCount = summary.headcount;
      form.bpjs.value = summary.bpjs;
      form.bpjs_kes.value = summary.bpjsKes;
      ['gaji','uang_makan','bpjs','bpjs_kes'].forEach(key => {
        if (!form[key]) return;
        form[key].sourceType = 'payroll';
        form[key].sourcePayrollId = doc.id;
        form[key].sourcePayrollPeriod = doc.period;
        form[key].type = 'aktual';
        form[key].note = 'Payroll ' + monthLongLabel(doc.period);
      });
    },
    electricityProductionAccount() {
      return (this.accounts || []).find(account => account.code === '5-1600' || account.name === 'Beban Listrik Produksi') || null;
    },
    listrikJournalValue(period) {
      const account = this.electricityProductionAccount();
      if (!account || !period) return 0;
      return (this.journals || [])
        .filter(journal => journal.status === 'posted' && String(journal.date || '').slice(0, 7) === period)
        .reduce((total, journal) => total + (journal.lines || []).filter(line => line.accountId === account.id).reduce((sum, line) => sum + (Number(line.debit) || 0), 0), 0);
    },
    setHppMonthlyListrikSource(source) {
      const form = this.hppMonthlyForm;
      if (!form || !form.listrik) return;
      form.listrik.sourceType = source === 'jurnal' ? 'jurnal' : 'manual';
      if (form.listrik.sourceType === 'jurnal') {
        form.listrik.value = this.listrikJournalValue(this.hppMonthlyPeriod);
        form.listrik.type = 'aktual';
        form.listrik.note = 'Jurnal Beban Listrik Produksi ' + monthLongLabel(this.hppMonthlyPeriod);
      }
    },
    attendanceHkFromCounts(counts) {
      const rules = this.hrSettings.hkRules || {};
      const hkPotong = (rules.alfa ? Number(counts.alfa) || 0 : 0) + (rules.izin ? Number(counts.izin) || 0 : 0) + (rules.sakit ? Number(counts.sakit) || 0 : 0) + (rules.cuti ? Number(counts.cuti) || 0 : 0);
      return { hkPotong, hkDibayar:Math.max(0, (Number(this.hrSettings.hkStandar) || 26) - hkPotong) };
    },
    runHrSelfTest() {
      const t1 = this.payrollRowCalc({ basicSalary:4000000, mealPerDay:20000, hkStandar:26, hk:26, hariMakan:26, hkLembur:0, potBpjsKet:120000 });
      const t2 = this.payrollRowCalc({ basicSalary:1500000, mealPerDay:20000, hkStandar:26, hk:24, hariMakan:24, hkLembur:0, potBpjsKet:45000 });
      const t3 = this.payrollRowCalc({ basicSalary:3000000, mealPerDay:20000, hkStandar:26, hk:26, hariMakan:26, hkLembur:1, potBpjsKet:90000 });
      const meal3 = Math.max(0, 26 - 3);
      const mealDisp = Math.max(0, 26 - (3 - 1));
      const mealNoToggle = 26;
      const t4 = this.attendanceHkFromCounts({ alfa:1, izin:1, cuti:1, sakit:1 });
      const t5 = this.matchAttendanceEmployee({ pin:'1001', nip:'', name:'NAMA MESIN BERBEDA' });
      const tempDoc = { id:'selftest-payroll', period:'2099-01', version:1, status:'posted', rows:[{ employeeId:'emp1', potBpjsKet:123000, bpjsPerusahaan:456000 }] };
      (this.payrolls = this.payrolls || []).push(tempDoc);
      const lastRow = this.lastPayrollRowFor('emp1');
      this.payrolls = this.payrolls.filter(doc => doc.id !== 'selftest-payroll');
      const checks = {
        t1: t1.gajiSesuaiHK === 4000000 && t1.tunjMakan === 520000 && t1.totalDiterima === 4400000,
        t2: Math.round(t2.gajiSesuaiHK) === 1384615 && t2.tunjMakan === 480000 && t2.totalDiterima === 1819615,
        t3: t3.tunjLembur === 135385 && t3.totalDiterima === 3565385,
        t7: meal3 === 23 && mealDisp === 24 && mealNoToggle === 26,
        t4: t4.hkPotong === 2 && t4.hkDibayar === 24,
        t5: !!t5 && t5.pin === '1001',
        t8: !!lastRow && lastRow.potBpjsKet === 123000 && lastRow.bpjsPerusahaan === 456000
      };
      const ok = Object.values(checks).every(Boolean);
      this.hrSelfTestResult = { ok, checks, t1, t2, t3, t4 };
      this.notify(ok ? 'Self-test HR berhasil' : 'Self-test HR gagal', ok ? 'success' : 'error');
    },
    downloadBlob(filename, content, type) {
      const blob = new Blob([content], { type });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      setTimeout(() => { URL.revokeObjectURL(link.href); link.remove(); }, 500);
    },
    exportRows(filename, headers, rows, format = 'csv', extraSheets = []) {
      const baseName = String(filename || 'export').replace(/\.(csv|xlsx)$/i, '');
      if (format === 'xlsx') {
        if (!window.XLSX) { this.notify('Library Excel belum tersedia', 'error'); return; }
        const workbook = XLSX.utils.book_new();
        const main = XLSX.utils.aoa_to_sheet([headers, ...rows]);
        main['!cols'] = headers.map((header, index) => ({ wch:Math.max(12, Math.min(32, String(header).length + 4, ...rows.slice(0, 50).map(row => String(row[index] == null ? '' : row[index]).length + 2))) }));
        XLSX.utils.book_append_sheet(workbook, main, 'Data');
        extraSheets.forEach(sheet => XLSX.utils.book_append_sheet(workbook, XLSX.utils.aoa_to_sheet([sheet.headers, ...sheet.rows]), sheet.name));
        XLSX.writeFile(workbook, baseName + '.xlsx');
        return;
      }
      const cell = value => '"' + String(value == null ? '' : value).replace(/"/g, '""') + '"';
      const lines = [headers.map(cell).join(';'), ...rows.map(row => row.map(cell).join(';'))];
      this.downloadBlob(baseName + '.csv', '\ufeff' + lines.join('\r\n'), 'text/csv;charset=utf-8');
    },
    exportEmployees(format = 'csv') {
      const headers = ['NIP','Nama','Kelompok','Posisi','Jenis Kontrak','Gaji Pokok','Uang Makan/Hari','Status','Tanggal Masuk','Bank','No. Rekening'];
      const rows = this.filteredEmployees.map(employee => [employee.nip, employee.name, employee.group, employee.position, employee.contractType || 'Tetap', Number(employee.basicSalary) || 0, Number(employee.mealPerDay) || 0, employee.status ? 'Aktif' : 'Nonaktif', employee.joinDate || '', employee.bank || '', employee.accountNumber || '']);
      this.exportRows('pegawai-' + todayISO(), headers, rows, format);
    },
    exportAttendance(format = 'csv', from = '', to = '') {
      const useRange = !!(from && to && from <= to);
      const days = useRange ? this.attendanceDateRange(from, to) : this.hrPeriodDays(this.attendancePeriod);
      const headers = ['NIP','Nama', ...days.map(date => date.slice(-2) + '/' + date.slice(5, 7)), 'Hadir','Izin','Sakit','Cuti','Alfa','Lembur','Telat','HK Dibayar'];
      const rows = this.attendanceEmployees.map(employee => {
        const summary = this.attendanceSummaryDates(employee, days);
        return [employee.nip, employee.name, ...days.map(date => this.attendanceStatus(employee, date)), summary.hadir, summary.izin, summary.sakit, summary.cuti, summary.alfa, summary.lembur, summary.telat, summary.hkDibayar];
      });
      const scanRows = (useRange ? this.attendanceScanRowsRange(from, to) : this.attendanceScanRows).map(scan => [scan.pin, scan.nip, this.employeeName(scan.employeeId) || scan.name, scan.date, scan.scan1, scan.scan2]);
      const filename = useRange ? 'rekap-absensi-' + from + '_' + to : 'rekap-absensi-' + this.attendancePeriod;
      this.exportRows(filename, headers, rows, format, [{ name:'Data Scan', headers:['PIN','NIP','Nama','Tanggal','Scan 1','Scan 2'], rows:scanRows }]);
    },
    exportPayroll(format = 'csv') {
      const doc = this.payrollDoc;
      if (!doc) { this.notify('Belum ada payroll', 'error'); return; }
      const headers = ['NIP','Nama','Kelompok','Posisi','Gaji Pokok','Gaji/Hari','HK','Gaji Sesuai HK','Uang Makan/Hari','Hari Telat','Hari Makan','Tunj. Makan','HK Lembur','Tunj. Lembur','Pot. Abs Sakit','Pot. Hutang','Pot. Telat','Pot. BPJS Ket','Pot. BPJS Kes','Pot. Perizinan','Penyesuaian','Total Diterima','Catatan'];
      const rows = this.payrollComputedRows.map(row => [row.nip, row.name, row.group, row.position, row.basicSalary, Math.round(row.gajiPerHari), row.hk, row.gajiSesuaiHK, row.mealPerDay, row.hariTelat, row.hariMakan, row.tunjMakan, row.hkLembur, row.tunjLembur, row.potAbsSakit, row.potHutang, row.potTelat, row.potBpjsKet, row.potBpjsKes, row.potPerizinan, row.penyesuaian, row.totalDiterima, row.note]);
      const totals = this.payrollTotals;
      rows.push(['TOTAL','','','', totals.basicSalary, '', '', totals.gajiSesuaiHK, '', '', '', totals.tunjMakan, '', totals.tunjLembur, totals.potAbsSakit, totals.potHutang, totals.potTelat, totals.potBpjsKet, totals.potBpjsKes, totals.potPerizinan, totals.penyesuaian, totals.totalDiterima, '']);
      const groupRows = this.payrollByGroup.map(group => [group.group, group.employees, group.basicSalary, group.tunjMakan, group.totalDiterima]);
      this.exportRows('payroll-' + doc.period, headers, rows, format, [{ name:'Ringkasan Kelompok', headers:['Kelompok','Jumlah Pegawai','Gaji Pokok','Tunj. Makan','Total Diterima'], rows:groupRows }]);
    },
    /* ---------- LEDGER & TRIAL BALANCE ---------- */
    ledgerAccountId: 'acc1', ledgerFrom: '', ledgerTo: todayISO(),
    dailyReportDate: todayISO(),
    dailyReportSearch: '', dailyReportStatus: '', dailyReportDateFrom: '', dailyReportDateTo: '',
    dailyReportRangeOpen: false, dailyReportRangeCursor: '',
    dailyReportForm: null,
    dailyReportEditId: null,
    dailyReportViewId: null,
    dailyReportPreviewDoc: null,
    dailyReportPreviewFrom: '',
    dailyReportSettings: { cutoffLabel:'17.00', tzLabel:'WITA', companyName:'CV TOU MASAGENA MINERAL', showEmptyRows:true, products:[], rejectCauses:[] },
    get canViewFinancialReports() {
      return ['Admin','Manager','Developer'].includes(this.role) || this.rolePermissions(this.role).includes('Laporan Keuangan');
    },
    get canViewDailyReport() { return ['Admin','Manager','Supervisor','Logistik','Developer'].includes(this.role); },
    get canLockDailyReport() { return ['Admin','Manager'].includes(this.role); },
    dailyReportDefaultSettings() {
      const labels = [
        { label:'Cup 220ml', shortLabel:'Cup', rejectLabel:'220 ml', boxRusakLabel:'Box 220 ml' },
        { label:'Botol 330ml', shortLabel:'330', rejectLabel:'330 ml', boxRusakLabel:'Botol 330 ml' },
        { label:'Botol 600ml', shortLabel:'600', rejectLabel:'600 ml', boxRusakLabel:'Botol 600 ml' }
      ];
      return {
        cutoffLabel:'17.00',
        tzLabel:'WITA',
        companyName:'CV TOU MASAGENA MINERAL',
        showEmptyRows:true,
        products:(this.products || []).filter(product => product.status).slice(0, 3).map((product, index) => ({
          productId:product.id,
          label:(labels[index] && labels[index].label) || product.name,
          shortLabel:(labels[index] && labels[index].shortLabel) || product.name,
          rejectLabel:(labels[index] && labels[index].rejectLabel) || product.name,
          boxRusakLabel:(labels[index] && labels[index].boxRusakLabel) || product.name,
          order:index
        })),
        rejectCauses:[
          { code:'bocor', label:'Bocor' },
          { code:'lid_miring', label:'Lid miring' },
          { code:'isi_kurang', label:'Isi air kurang' },
          { code:'bahan_pabrik', label:'Bahan pabrik' },
          { code:'lainnya', label:'Lainnya' }
        ]
      };
    },
    ensureDailyReportData() {
      if (!Array.isArray(this.dailyReportNotes)) this.dailyReportNotes = [];
      if (!Array.isArray(this.dailyReports)) this.dailyReports = [];
      if (!this.dailyReportSettings || typeof this.dailyReportSettings !== 'object') this.dailyReportSettings = this.dailyReportDefaultSettings();
      const def = this.dailyReportDefaultSettings();
      this.dailyReportSettings = { ...def, ...this.dailyReportSettings };
      this.dailyReportSettings.companyName = 'CV TOU MASAGENA MINERAL';
      this.dailyReportSettings.products = Array.isArray(this.dailyReportSettings.products) && this.dailyReportSettings.products.length
        ? this.dailyReportSettings.products.map((product, index) => ({ ...def.products[index], ...product }))
        : def.products;
      this.dailyReportSettings.rejectCauses = Array.isArray(this.dailyReportSettings.rejectCauses) && this.dailyReportSettings.rejectCauses.length
        ? this.dailyReportSettings.rejectCauses
        : def.rejectCauses;
      this.dailyReports = (this.dailyReports || []).map((row, index) => {
        const date = row.date || todayISO();
        const note = this.dailyReportNotes.find(item => item.date === date) || {};
        return {
          id:row.id || 'dr' + Date.now() + index,
          code:String(row.code || this.dailyReportCodeForDate(date)).replace(/^LRH\//, 'LPH/'),
          date,
          note:row.note || row.keterangan || 'Laporan harian',
          status:row.status === 'locked' ? 'posted' : (row.status === 'unlocked' ? 'draft' : (row.status || 'draft')),
          values:Array.isArray(row.values) ? row.values : [],
          box:row.box || note.box || {},
          boxRusak:row.boxRusak || note.boxRusak || {},
          extraNote:row.extraNote || note.extraNote || '',
          inputBy:row.inputBy || row.lockedBy || row.createdBy || this.currentUser || '',
          createdAt:row.createdAt || row.lockedAt || todayISO(),
          updatedAt:row.updatedAt || row.lockedAt || todayISO(),
          postedBy:row.postedBy || row.lockedBy || '',
          postedAt:row.postedAt || row.lockedAt || '',
          history:Array.isArray(row.history) ? row.history : [],
          fleet:Array.isArray(row.fleet) ? row.fleet : null,
          isDummy:!!row.isDummy
        };
      });
      if (!this.dailyReportDate) this.dailyReportDate = todayISO();
    },
    get dailyReportProducts() {
      this.ensureDailyReportData();
      return (this.products || []).filter(product => product.status).map((product, index) => ({
        productId:product.id,
        label:product.name,
        shortLabel:product.name,
        rejectLabel:product.name,
        boxRusakLabel:product.name,
        order:index
      }));
    },
    dailyReportPrevDate(date) { return shiftISO(date || this.dailyReportDate || todayISO(), -1); },
    dailyReportDateLabel(date) {
      const d = new Date((date || todayISO()) + 'T00:00:00');
      return isNaN(d.getTime()) ? (date || '-') : d.toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric' });
    },
    dailyReportForDate(date) {
      return (this.dailyReports || []).find(row => row.date === date) || null;
    },
    dailyReportDateTaken(date, excludeId = '') {
      return (this.dailyReports || []).some(row => row.date === date && row.id !== excludeId);
    },
    dailyReportCodeForDate(date) {
      const prefix = 'LPH';
      const iso = date || todayISO();
      const seq = nextDocSeq(this.dailyReports || [], prefix, iso);
      return docCode(prefix, iso, seq);
    },
    get dailyReportRangeLabel() {
      const from = this.dailyReportDateFrom;
      const to = this.dailyReportDateTo;
      if (from && to) return this.dateShort(from) + ' - ' + this.dateShort(to);
      if (from) return this.dateShort(from) + ' - ...';
      return 'Pilih rentang tanggal';
    },
    get dailyReportRangeMonthLabel() {
      const base = this.dailyReportRangeCursor || this.dailyReportDateFrom || todayISO();
      const d = new Date(String(base).slice(0, 7) + '-01T00:00:00');
      if (isNaN(d.getTime())) return '';
      return d.toLocaleDateString('id-ID', { month:'long', year:'numeric' });
    },
    get dailyReportRangeDays() {
      const base = this.dailyReportRangeCursor || this.dailyReportDateFrom || todayISO();
      const first = new Date(String(base).slice(0, 7) + '-01T00:00:00');
      if (isNaN(first.getTime())) return [];
      const mondayFirst = (first.getDay() + 6) % 7;
      const start = new Date(first);
      start.setDate(start.getDate() - mondayFirst);
      const from = this.dailyReportDateFrom || '';
      const to = this.dailyReportDateTo || '';
      const days = [];
      for (let i = 0; i < 42; i++) {
        const d = new Date(start);
        d.setDate(start.getDate() + i);
        const iso = isoLocal(d);
        days.push({
          iso,
          day:d.getDate(),
          inMonth:d.getMonth() === first.getMonth(),
          isToday:iso === todayISO(),
          isStart:!!from && iso === from,
          isEnd:!!to && iso === to,
          inRange:!!from && !!to && iso > from && iso < to
        });
      }
      return days;
    },
    dailyReportRangeInit() {
      const base = this.dailyReportDateFrom || todayISO();
      this.dailyReportRangeCursor = String(base).slice(0, 7) + '-01';
    },
    dailyReportRangePrev() {
      const base = (this.dailyReportRangeCursor || todayISO()).slice(0, 7) + '-01';
      const d = new Date(base + 'T00:00:00');
      d.setMonth(d.getMonth() - 1);
      this.dailyReportRangeCursor = isoLocal(d).slice(0, 7) + '-01';
    },
    dailyReportRangeNext() {
      const base = (this.dailyReportRangeCursor || todayISO()).slice(0, 7) + '-01';
      const d = new Date(base + 'T00:00:00');
      d.setMonth(d.getMonth() + 1);
      this.dailyReportRangeCursor = isoLocal(d).slice(0, 7) + '-01';
    },
    dailyReportRangePick(iso) {
      const from = this.dailyReportDateFrom || '';
      const to = this.dailyReportDateTo || '';
      if (!from || (from && to)) {
        this.dailyReportDateFrom = iso;
        this.dailyReportDateTo = '';
        return;
      }
      if (iso < from) {
        this.dailyReportDateFrom = iso;
        return;
      }
      this.dailyReportDateTo = iso;
    },
    dailyReportRangePreset(days) {
      const end = todayISO();
      this.dailyReportDateFrom = shiftISO(end, -(Number(days) - 1));
      this.dailyReportDateTo = end;
      this.dailyReportRangeCursor = String(this.dailyReportDateFrom).slice(0, 7) + '-01';
    },
    dailyReportRangeClear() {
      this.dailyReportDateFrom = '';
      this.dailyReportDateTo = '';
    },
    get dailyReportRows() {
      const q = String(this.dailyReportSearch || '').toLowerCase();
      return [...(this.dailyReports || [])].filter(row => {
        if (q && !String((row.code || '') + ' ' + (row.note || '')).toLowerCase().includes(q)) return false;
        if (this.dailyReportStatus && row.status !== this.dailyReportStatus) return false;
        if (this.dailyReportDateFrom && String(row.date || '') < this.dailyReportDateFrom) return false;
        if (this.dailyReportDateTo && String(row.date || '') > this.dailyReportDateTo) return false;
        return true;
      }).sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.code).localeCompare(String(a.code)));
    },
    get dailyReportViewDoc() {
      return (this.dailyReports || []).find(row => row.id === this.dailyReportViewId) || {};
    },
    dailyReportMovementTotal(productId, date, types) {
      return (this.stockMovements || [])
        .filter(movement => movement.productId === productId && movement.stockEffect !== false && String(movement.date || '') === String(date) && types.includes(movement.type))
        .reduce((sum, movement) => sum + (Number(movement.qty) || 0), 0);
    },
    dailyReportCarryMap(date) {
      const allowed = ['approved','pickup','received','inspected','waiting_replacement','done','pending','return','discard'];
      const map = {};
      (this.returns || []).filter(row => row.source === 'delivery-check' && row.date === date && allowed.includes(row.status)).forEach(row => {
        (row.items || []).forEach(item => {
          const qty = item.qtyApproved !== undefined ? Number(item.qtyApproved) || 0 : Number(item.qty) || 0;
          map[item.productId] = (map[item.productId] || 0) + qty;
        });
      });
      return map;
    },
    dailyReportInspectionMap(date) {
      const map = {};
      (this.returns || []).forEach(row => {
        const inspectionDate = String((row.inspection && row.inspection.at) || row.receivedAt || '').slice(0, 10);
        if (!row.inspection || inspectionDate !== date) return;
        (row.inspection.lines || []).forEach(line => {
          const rowMap = map[line.productId] || { restock:0, reject:0, restockCauses:{}, rejectCauses:{} };
          rowMap.restock += Number(line.qtyRestock) || 0;
          rowMap.reject += Number(line.qtyReject) || 0;
          if (Number(line.qtyRestock) > 0 && line.restockCause) {
            const code = line.restockCause;
            rowMap.restockCauses[code] = (rowMap.restockCauses[code] || 0) + (Number(line.qtyRestock) || 0);
          }
          if (Number(line.qtyReject) > 0 && line.rejectCause) {
            const code = line.rejectCause;
            rowMap.rejectCauses[code] = (rowMap.rejectCauses[code] || 0) + (Number(line.qtyReject) || 0);
          }
          map[line.productId] = rowMap;
        });
      });
      return map;
    },
    dailyReportFleetValues(date) {
      const target = String(date || todayISO());
      const products = this.dailyReportProducts;
      const groups = new Map();
      const groupFor = (car, delivery) => {
        const key = car;
        if (!groups.has(key)) groups.set(key, { car, deliveryCodes:[], qty:{} });
        const group = groups.get(key);
        if (delivery && delivery.code && !group.deliveryCodes.includes(delivery.code)) group.deliveryCodes.push(delivery.code);
        return group;
      };
      (this.deliveries || []).forEach(delivery => {
        const deliveryDate = String(delivery.date || delivery.periodStart || '');
        if (deliveryDate !== target) return;
        const car = String(delivery.car || '').trim();
        if (!car) return;
        groupFor(car, delivery);
      });
      (this.returns || []).forEach(row => {
        if (String(row.date || '') !== target) return;
        if (['rejected', 'cancelled'].includes(row.status)) return;
        const delivery = this.delivery(row.deliveryId);
        const car = String((delivery && delivery.car) || row.car || '').trim() || 'Tanpa Surat Jalan';
        const group = groupFor(car, delivery);
        (row.items || []).forEach(item => {
          const qty = item.qtyApproved !== undefined && item.qtyApproved !== null ? Number(item.qtyApproved) || 0 : Number(item.qty) || 0;
          group.qty[item.productId] = (group.qty[item.productId] || 0) + qty;
        });
      });
      return [...groups.values()].map(group => {
        const items = products.map(product => ({
          productId:product.productId,
          label:product.label,
          qty:Number(group.qty[product.productId]) || 0
        }));
        return {
          car:group.car,
          deliveryCodes:[...group.deliveryCodes],
          items,
          total:items.reduce((sum, item) => sum + item.qty, 0)
        };
      }).sort((a, b) => a.car.localeCompare(b.car));
    },
    dailyReportValuesFor(date, box = {}, boxRusak = {}) {
      const prev = this.dailyReportPrevDate(date);
      const carry = this.dailyReportCarryMap(date);
      const carryPrev = this.dailyReportCarryMap(prev);
      const inspection = this.dailyReportInspectionMap(date);
      const causes = this.dailyReportSettings.rejectCauses || [];
      return this.dailyReportProducts.map(product => {
        const productId = product.productId;
        const yesterday = this.productStockAt(productId, prev);
        const production = this.dailyReportMovementTotal(productId, date, ['production']);
        const sale = -this.dailyReportMovementTotal(productId, date, ['sale']);
        const bonus = -this.dailyReportMovementTotal(productId, date, ['sale-bonus']);
        const other = this.dailyReportMovementTotal(productId, date, ['order-cancel','opname','adjustment','return-restock','return-replacement']);
        const ending = this.productStockAt(productId, date);
        const check = yesterday + production + other - sale - bonus;
        const rejectInfo = inspection[productId] || { restock:0, reject:0, restockCauses:{}, rejectCauses:{} };
        return {
          productId,
          label:product.label,
          shortLabel:product.shortLabel || product.label,
          rejectLabel:product.rejectLabel || product.shortLabel || product.label,
          boxRusakLabel:product.boxRusakLabel || product.label,
          yesterday, production, sale, bonus, other, ending,
          carry:carry[productId] || 0,
          rejectYesterday:carryPrev[productId] || 0,
          reject:rejectInfo.reject,
          repairable:rejectInfo.restock,
          causes:causes.map(cause => ({ ...cause, qty:Number(rejectInfo.restockCauses[cause.code]) || 0 })).filter(cause => cause.qty > 0),
          box:Number(box[productId]) || 0,
          boxRusak:Number(boxRusak[productId]) || 0,
          balanced:Math.abs(check - ending) < 0.01
        };
      });
    },
    get dailyReportNote() {
      const date = this.dailyReportDate || todayISO();
      let note = (this.dailyReportNotes || []).find(row => row.date === date);
      if (!note) {
        note = { id:'drn' + Date.now(), date, box:{}, boxRusak:{}, extraNote:'', updatedBy:'', updatedAt:'' };
        this.dailyReportNotes = this.dailyReportNotes || [];
        this.dailyReportNotes.unshift(note);
      }
      note.box = note.box || {};
      note.boxRusak = note.boxRusak || {};
      return note;
    },
    get dailyReportValues() {
      const note = this.dailyReportNote;
      return this.dailyReportValuesFor(this.dailyReportDate || todayISO(), note.box, note.boxRusak);
    },
    dailyReportTextFor(doc) {
      if (!doc) return '';
      const settings = this.dailyReportSettings || this.dailyReportDefaultSettings();
      const box = doc.box || {};
      const boxRusak = doc.boxRusak || {};
      const values = (doc.values && doc.values.length ? doc.values : this.dailyReportValuesFor(doc.date || todayISO(), box, boxRusak)).map(row => ({
        ...row,
        box:Object.prototype.hasOwnProperty.call(box, row.productId) ? Number(box[row.productId]) || 0 : row.box,
        boxRusak:Object.prototype.hasOwnProperty.call(boxRusak, row.productId) ? Number(boxRusak[row.productId]) || 0 : row.boxRusak
      }));
      const dateLabel = this.dailyReportDateLabel(doc.date || todayISO());
      const prevLabel = this.dailyReportDateLabel(this.dailyReportPrevDate(doc.date || todayISO()));
      const fleet = Array.isArray(doc.fleet) ? doc.fleet : this.dailyReportFleetValues(doc.date || todayISO());
      const lines = [];
      lines.push('LAPORAN PRODUKSI DAN PENJUALAN HARIAN');
      lines.push(settings.companyName || 'CV TOU MASAGENA MINERAL');
      lines.push('Tanggal: ' + dateLabel);
      lines.push('Pukul ' + (settings.cutoffLabel || '17.00') + ' ' + (settings.tzLabel || 'WITA'));
      lines.push('');
      lines.push('Sisa stock di gudang ' + prevLabel);
      values.forEach(row => lines.push((row.label || '').padEnd(12, ' ') + ': ' + this.fmt(row.yesterday) + ' Krt'));
      lines.push('');
      lines.push('Produksi');
      values.forEach(row => lines.push((row.label || '').padEnd(12, ' ') + ': ' + this.fmt(row.production) + ' Krt'));
      lines.push('');
      lines.push('Pemasaran');
      values.forEach(row => lines.push((row.label || '').padEnd(12, ' ') + ': ' + this.fmt(row.sale) + ' Krt'));
      lines.push('');
      lines.push('Jumlah Bonus/ sampel barang');
      values.forEach(row => lines.push((row.label || '').padEnd(12, ' ') + ': ' + this.fmt(row.bonus) + ' Krt'));
      lines.push('');
      lines.push('Sisa stock di Gudang');
      values.forEach(row => lines.push((row.label || '').padEnd(12, ' ') + ': ' + this.fmt(row.ending) + ' Krt'));
      lines.push('');
      lines.push('Sisa stock di armada');
      if (!fleet.length) {
        lines.push('- Belum ada return armada pada tanggal ini.');
      } else {
        fleet.forEach(group => {
          const codes = group.deliveryCodes && group.deliveryCodes.length ? ' (' + group.deliveryCodes.join(', ') + ')' : '';
          lines.push(group.car + codes);
          values.forEach(row => {
            const item = (group.items || []).find(entry => entry.productId === row.productId);
            lines.push('  ' + (row.label || '') + ' = ' + this.fmt(item ? item.qty : 0) + ' Krt');
          });
        });
      }
      lines.push('');
      lines.push('Produk reject kemarin');
      values.forEach(row => lines.push((row.label || '') + ' = ' + this.fmt(row.rejectYesterday)));
      lines.push('');
      lines.push('Barang reject yang tidak bisa diperbaiki');
      values.forEach(row => lines.push((row.label || '') + ' = ' + this.fmt(row.reject)));
      lines.push('');
      lines.push('Barang yang bisa diperbaiki');
      values.forEach(row => {
        const causes = (row.causes || []).map(cause => cause.label.toLowerCase() + '(' + this.fmt(cause.qty) + ')').join(', ');
        lines.push((row.label || '') + ' = ' + this.fmt(row.repairable) + (causes ? ' -> ' + causes : ''));
      });
      values.forEach(row => {
        lines.push((row.label || '') + ' (Box Rusak) = ' + this.fmt(row.boxRusak) + ' pcs');
      });
      if (doc.extraNote) { lines.push(''); lines.push(doc.extraNote); }
      return lines.join('\n');
    },
    dailyReportEscape(value) {
      return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch]));
    },
    dailyReportPreviewHtml(doc) {
      if (!doc) return '';
      const settings = this.dailyReportSettings || this.dailyReportDefaultSettings();
      const box = doc.box || {};
      const boxRusak = doc.boxRusak || {};
      const values = (doc.values && doc.values.length ? doc.values : this.dailyReportValuesFor(doc.date || todayISO(), box, boxRusak)).map(row => ({
        ...row,
        box:Object.prototype.hasOwnProperty.call(box, row.productId) ? Number(box[row.productId]) || 0 : row.box,
        boxRusak:Object.prototype.hasOwnProperty.call(boxRusak, row.productId) ? Number(boxRusak[row.productId]) || 0 : row.boxRusak
      }));
      const escape = value => this.dailyReportEscape(value);
      const dateLabel = this.dailyReportDateLabel(doc.date || todayISO());
      const code = String(doc.code || 'DRAFT');
      const inputBy = String(doc.inputBy || this.currentUser || '-');
      const note = String(doc.note || '-');
      const fleet = Array.isArray(doc.fleet) ? doc.fleet : this.dailyReportFleetValues(doc.date || todayISO());
      const causeText = value => {
        const causes = (value.causes || []).map(cause => escape(cause.label.toLowerCase()) + ' (' + escape(this.fmt(cause.qty)) + ')').join(', ');
        return causes || '-';
      };
      const table = (title, head, rows, extraClass = '') => '<div class="dr-table-block ' + extraClass + '"><div class="dr-table-title">' + escape(title) + '</div><table class="dr-table"><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
      let html = '<div class="dr-sheet">';
      html += '<div class="dr-head"><div><div class="dr-company">CV TOU MASAGENA MINERAL</div><div class="dr-address">Jl. Dharma Praja, Kersik Putih</div></div><div class="dr-head-right"><div class="dr-title">DAILY REPORT</div><div class="dr-code">' + escape(code) + '</div></div></div>';
      html += '<div class="dr-meta-grid">';
      html += '<div class="dr-meta-row"><span class="dr-meta-label">Tanggal</span><span class="dr-meta-value">' + escape(dateLabel) + '</span></div>';
      html += '<div class="dr-meta-row"><span class="dr-meta-label">Pukul</span><span class="dr-meta-value">' + escape(settings.cutoffLabel || '17.00') + ' ' + escape(settings.tzLabel || 'WITA') + '</span></div>';
      html += '<div class="dr-meta-row"><span class="dr-meta-label">Keterangan</span><span class="dr-meta-value">' + escape(note) + '</span></div>';
      html += '<div class="dr-meta-row"><span class="dr-meta-label">Input by</span><span class="dr-meta-value">' + escape(inputBy) + '</span></div>';
      html += '</div>';
      html += table('Ringkasan Produksi & Penjualan (Krt)',
        '<th>Produk</th><th class="num">Sisa Kemarin</th><th class="num">Produksi</th><th class="num">Pemasaran</th><th class="num">Bonus/Sampel</th><th class="num">Sisa Akhir</th>',
        values.map(v => '<tr><td class="dr-product">' + escape(v.label) + '</td><td class="num">' + escape(this.fmt(v.yesterday)) + '</td><td class="num">' + escape(this.fmt(v.production)) + '</td><td class="num">' + escape(this.fmt(v.sale)) + '</td><td class="num">' + escape(this.fmt(v.bonus)) + '</td><td class="num dr-strong">' + escape(this.fmt(v.ending)) + '</td></tr>').join(''));
      const fleetHead = '<th>Armada</th><th>Surat Jalan</th><th>Produk</th><th class="num">Qty (Krt)</th><th class="num">Total (Krt)</th>';
      const fleetBody = fleet.length
        ? fleet.map(group => {
          const items = (group.items && group.items.length) ? group.items : [{ productId:'', label:'-', qty:0 }];
          const rowspan = Math.max(1, items.length);
          const codes = group.deliveryCodes && group.deliveryCodes.length ? group.deliveryCodes.join(', ') : '-';
          const rows = items.map((item, index) => '<tr class="' + (index === 0 ? 'dr-group-start' : '') + '">' +
            (index === 0 ? '<td rowspan="' + rowspan + '" class="dr-product dr-merged-cell">' + escape(group.car) + '</td><td rowspan="' + rowspan + '" class="dr-merged-cell">' + escape(codes) + '</td>' : '') +
            '<td class="' + (index === 0 ? 'dr-product' : '') + '">' + escape(item.label) + '</td><td class="num">' + escape(this.fmt(item.qty || 0)) + '</td>' +
            (index === 0 ? '<td rowspan="' + rowspan + '" class="num dr-strong dr-merged-cell">' + escape(this.fmt(group.total || 0)) + '</td>' : '') +
            '</tr>').join('');
          return '<tbody class="dr-fleet-group">' + rows + '</tbody>';
        }).join('')
        : '<tbody><tr><td colspan="5" class="dr-empty">Belum ada return armada pada tanggal ini.</td></tr></tbody>';
      html += '<div class="dr-table-block dr-table-flex"><div class="dr-table-title">Sisa Stock di Armada (Krt)</div><table class="dr-table"><thead><tr>' + fleetHead + '</tr></thead>' + fleetBody + '</table></div>';
      html += table('Reject & Perbaikan',
        '<th>Produk</th><th class="num">Reject Kemarin</th><th class="num">Tidak Bisa Diperbaiki</th><th class="num">Bisa Diperbaiki</th><th>Penyebab</th><th class="num">Box Rusak (pcs)</th>',
        values.map(v => '<tr><td class="dr-product">' + escape(v.label) + '</td><td class="num">' + escape(this.fmt(v.rejectYesterday)) + '</td><td class="num">' + escape(this.fmt(v.reject)) + '</td><td class="num">' + escape(this.fmt(v.repairable)) + '</td><td class="dr-cause-cell">' + causeText(v) + '</td><td class="num">' + escape(this.fmt(v.boxRusak)) + '</td></tr>').join(''));
      if (doc.extraNote) html += '<div class="dr-extra">' + escape(doc.extraNote) + '</div>';
      html += '</div>';
      return html;
    },
    get dailyReportText() {
      const doc = this.dailyReportForm || this.dailyReportViewDoc;
      if (doc && (doc.values || doc.date)) return this.dailyReportTextFor(doc);
      return this.dailyReportTextFor({ date:this.dailyReportDate, values:this.dailyReportValues, box:this.dailyReportNote.box, boxRusak:this.dailyReportNote.boxRusak, extraNote:this.dailyReportNote.extraNote });
    },
    seedDummyDailyReports() {
      this.dailyReports = (this.dailyReports || []).filter(row => !row.isDummy);
      const dates = [todayISO(), shiftISO(todayISO(), -1)];
      dates.forEach((date, index) => {
        if (this.dailyReportDateTaken(date)) return;
        const products = this.dailyReportProducts;
        const box = {};
        const boxRusak = {};
        products.forEach((product, productIndex) => {
          box[product.productId] = index === 0 ? (productIndex === 0 ? 21 : 0) : (productIndex === 0 ? 18 : productIndex === 1 ? 1 : 0);
          boxRusak[product.productId] = index === 0 && productIndex === 0 ? 2 : 0;
        });
        const status = index === 0 ? 'posted' : 'draft';
        const row = {
          id:'drdummy' + Date.now() + index,
          code:this.dailyReportCodeForDate(date),
          date,
          note:index === 0 ? 'Laporan produksi dan penjualan harian' : 'Draft laporan harian',
          status,
          values:this.dailyReportValuesFor(date, box, boxRusak),
          box,
          boxRusak,
          extraNote:index === 0 ? 'Data dummy Laporan Harian.' : '',
          inputBy:'Admin',
          createdAt:date,
          updatedAt:date,
          postedBy:status === 'posted' ? 'Manager' : '',
          postedAt:status === 'posted' ? date : '',
          history:[{ action:status, by:'Admin', at:date, note:'Data dummy' }],
          fleet:this.dailyReportFleetValues(date),
          isDummy:true
        };
        this.dailyReports.unshift(row);
      });
    },
    seedDummyDailyFunds() {
      const oldDummyIds = new Set((this.dailyFunds || []).filter(row => row.isDummy).map(row => row.id));
      this.journals = (this.journals || []).filter(journal => !(journal.source === 'daily-fund-allocation' && oldDummyIds.has(journal.sourceId)));
      this.dailyFunds = (this.dailyFunds || []).filter(row => !row.isDummy);
      const dates = [todayISO(), shiftISO(todayISO(), -1)];
      dates.forEach((date, index) => {
        if (this.dailyFundDateTaken(date)) return;
        const status = index === 0 ? 'posted' : 'draft';
        const baseComputed = this.dailyFundCompute(date, []);
        const totalMutation = index === 0
          ? Math.min(6000000, Math.floor((baseComputed.totalCashAdmin * 0.35) / 1000) * 1000)
          : 0;
        const petty = this.accountByCode('1-1110');
        const bank = this.activeBankAccounts[0] || {};
        const mutations = [];
        if (totalMutation > 0) {
          const pettyAmount = bank.id ? Math.floor(totalMutation / 2) : totalMutation;
          if (petty.id && pettyAmount > 0) mutations.push({ accountId:petty.id, amount:pettyAmount, note:'Kas kecil' });
          if (bank.id && totalMutation - pettyAmount > 0) mutations.push({ accountId:bank.id, amount:totalMutation - pettyAmount, note:'Setor bank' });
        }
        const computed = this.dailyFundCompute(date, mutations);
        const now = todayISO();
        const row = {
          id:'dfdummy' + Date.now() + index,
          code:this.dailyFundCodeForDate(date),
          date,
          note:index === 0 ? 'Laporan dana harian' : 'Draft laporan dana harian',
          status,
          inputBy:'Admin',
          createdAt:date,
          updatedAt:date,
          postedBy:status === 'posted' ? 'Manager' : '',
          postedAt:status === 'posted' ? date : '',
          history:[{ action:status, by:'Admin', at:date, note:'Data dummy' }],
          allocationJournalId:'',
          isDummy:true,
          ...computed,
          mutations:JSON.parse(JSON.stringify(mutations))
        };
        if (status === 'posted' && row.totalMutation > 0) {
          const company = this.accountByCode('1-1100');
          if (company.id) {
            const lines = mutations.map(mutation => ({ accountId:mutation.accountId, debit:mutation.amount, credit:0, memo:'Mutasi dana ' + row.code + (mutation.note ? ' • ' + mutation.note : '') }));
            lines.push({ accountId:company.id, debit:0, credit:row.totalMutation, memo:'Kas perusahaan ke mutasi ' + row.code });
            const journal = this.createSystemJournal({
              date:row.date,
              description:'Mutasi dana ' + row.code,
              source:'daily-fund-allocation',
              sourceId:row.id,
              lines,
              by:'Admin',
              byRole:'Admin'
            });
            row.allocationJournalId = journal ? journal.id : '';
          }
        }
        this.dailyFunds.unshift(row);
      });
      this.dailyFunds.sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.code).localeCompare(String(a.code)));
    },
    startDailyReportCreate() {
      if (!this.canLockDailyReport) { this.notify('Role Anda tidak berhak membuat laporan', 'error'); return; }
      const candidate = this.dailyReportDate || todayISO();
      const date = this.dailyReportDateTaken(candidate) ? '' : candidate;
      const note = date ? ((this.dailyReportNotes || []).find(row => row.date === date) || {}) : {};
      this.dailyReportEditId = null;
      this.dailyReportForm = {
        id:'', code:'', date, note:'', status:'draft',
        box:{ ...(note.box || {}) }, boxRusak:{ ...(note.boxRusak || {}) }, extraNote:note.extraNote || '',
        values:date ? this.dailyReportValuesFor(date, note.box || {}, note.boxRusak || {}) : [],
        fleet:date ? this.dailyReportFleetValues(date) : []
      };
      this.go('daily-report-create');
    },
    openDailyReport(row) {
      if (!row || !row.id) return;
      this.dailyReportViewId = row.id;
      this.go('daily-report-detail');
    },
    editDailyReport(row) {
      if (!row || row.status !== 'draft') { this.notify('Hanya laporan Draft yang bisa diedit', 'error'); return; }
      if (!this.canLockDailyReport) { this.notify('Role Anda tidak berhak mengedit laporan', 'error'); return; }
      this.dailyReportEditId = row.id;
      this.dailyReportForm = {
        ...JSON.parse(JSON.stringify(row)),
        values:this.dailyReportValuesFor(row.date, row.box || {}, row.boxRusak || {}),
        fleet:this.dailyReportFleetValues(row.date)
      };
      this.go('daily-report-create');
    },
    onDailyReportDateChange() {
      const form = this.dailyReportForm;
      if (!form) return;
      if (!form.date) { form.values = []; form.fleet = []; return; }
      if (this.dailyReportDateTaken(form.date, this.dailyReportEditId)) {
        this.notify('Tanggal ini sudah terinput. Pilih tanggal lain.', 'error');
        form.date = '';
        form.values = [];
        form.fleet = [];
        return;
      }
      this.dailyReportDate = form.date;
      const note = (this.dailyReportNotes || []).find(row => row.date === form.date) || {};
      form.box = { ...(note.box || {}) };
      form.boxRusak = { ...(note.boxRusak || {}) };
      form.extraNote = note.extraNote || '';
      form.values = this.dailyReportValuesFor(form.date, form.box, form.boxRusak);
      form.fleet = this.dailyReportFleetValues(form.date);
    },
    saveDailyReport(status = 'draft') {
      const form = this.dailyReportForm;
      if (!form) return;
      if (!form.date) { this.notify('Tanggal laporan wajib diisi', 'error'); return; }
      if (this.dailyReportDateTaken(form.date, this.dailyReportEditId)) { this.notify('Tanggal ini sudah terinput', 'error'); return; }
      form.values = this.dailyReportValuesFor(form.date, form.box, form.boxRusak);
      form.fleet = this.dailyReportFleetValues(form.date);
      const now = todayISO();
      let row = this.dailyReportEditId ? (this.dailyReports || []).find(item => item.id === this.dailyReportEditId) : null;
      if (!row) {
        row = {
          id:'dr' + Date.now(),
          code:this.dailyReportCodeForDate(form.date),
          date:form.date,
          note:'',
          status:'draft',
          values:[],
          box:{},
          boxRusak:{},
          extraNote:'',
          inputBy:this.currentUser,
          createdAt:now,
          updatedAt:now,
          postedBy:'',
          postedAt:'',
          history:[],
          fleet:[]
        };
        this.dailyReports = this.dailyReports || [];
        this.dailyReports.unshift(row);
      }
      row.date = form.date;
      row.note = String(form.note || '').trim();
      row.box = { ...(form.box || {}) };
      row.boxRusak = { ...(form.boxRusak || {}) };
      row.extraNote = String(form.extraNote || '');
      row.values = JSON.parse(JSON.stringify(form.values));
      row.fleet = JSON.parse(JSON.stringify(form.fleet || []));
      row.updatedAt = now;
      row.status = status === 'posted' ? 'posted' : 'draft';
      if (row.status === 'posted') {
        row.postedBy = this.currentUser;
        row.postedAt = now;
      }
      row.history = row.history || [];
      row.history.unshift({ action:row.status, by:this.currentUser, at:now, note:row.note });
      this.dailyReportViewId = row.id;
      this.dailyReportDate = row.date;
      this.persist();
      this.notify(row.status === 'posted' ? 'Laporan harian diposting' : 'Draft laporan harian disimpan');
      this.go('daily-report-detail');
    },
    deleteDailyReport(row) {
      if (!this.canLockDailyReport) { this.notify('Role Anda tidak berhak menghapus laporan', 'error'); return; }
      if (!row || !row.id) return;
      this.askConfirm('daily-report-delete', row.id, 'Hapus laporan harian?', 'Tanggal ' + this.dailyReportDateLabel(row.date) + ' akan tersedia untuk diinput lagi.', false, 'Hapus');
    },
    confirmDeleteDailyReport(id) {
      const row = (this.dailyReports || []).find(item => item.id === id);
      if (!row) return;
      this.dailyReports = this.dailyReports.filter(item => item.id !== id);
      if (this.dailyReportViewId === id) this.dailyReportViewId = null;
      if (this.dailyReportEditId === id) this.dailyReportEditId = null;
      this.persist();
      this.notify('Laporan harian dihapus');
      this.go('daily-report');
    },
    copyDailyReportText(doc) {
      this.copyTextToClipboard(this.dailyReportTextFor(doc || this.dailyReportForm || this.dailyReportViewDoc), 'Teks laporan disalin');
    },
    printDailyReport() {
      const style = document.createElement('style');
      style.id = 'daily-report-print-style';
      style.textContent = '@media print { @page { size: A4 portrait; margin: 12mm; } }';
      document.head.appendChild(style);
      window.print();
      setTimeout(() => style.remove(), 1200);
    },
    openDailyReportPreview() {
      const form = this.dailyReportForm;
      if (!form) { this.notify('Form laporan tidak ditemukan', 'error'); return; }
      if (!form.date) { this.notify('Tanggal laporan wajib diisi sebelum Print', 'error'); return; }
      const values = this.dailyReportValuesFor(form.date, form.box || {}, form.boxRusak || {});
      const fleet = this.dailyReportFleetValues(form.date);
      this.dailyReportPreviewFrom = 'daily-report-create';
      this.dailyReportPreviewDoc = {
        code:String(form.code || 'LPH/DRAFT'),
        date:form.date,
        note:String(form.note || ''),
        status:String(form.status || 'draft'),
        box:{ ...(form.box || {}) },
        boxRusak:{ ...(form.boxRusak || {}) },
        extraNote:String(form.extraNote || ''),
        inputBy:String(form.inputBy || this.currentUser || ''),
        values,
        fleet
      };
      this.go('daily-report-preview');
    },
    closeDailyReportPreview() {
      const from = this.dailyReportPreviewFrom;
      this.dailyReportPreviewDoc = null;
      this.dailyReportPreviewFrom = '';
      if (from === 'daily-report-detail' && this.dailyReportViewId) this.go('daily-report-detail');
      else this.go('daily-report-create');
    },
    get dailyReportPreviewTarget() {
      if (this.dailyReportPreviewDoc) return this.dailyReportPreviewDoc;
      const row = this.dailyReportViewDoc;
      return row && row.id ? row : null;
    },

    /* ---------- DAILY FUND (DANA HARIAN) ---------- */
    dailyFunds: [],
    dailyFundSearch: '', dailyFundStatus: '', dailyFundDateFrom: '', dailyFundDateTo: '',
    dailyFundDate: todayISO(),
    dailyFundForm: null, dailyFundEditId: null, dailyFundViewId: null,
    dailyFundPreviewDoc: null, dailyFundPreviewFrom: '',
    get canViewDailyFund() { return this.canViewFinancialReports; },
    get canLockDailyFund() { return ['Admin','Manager','Developer'].includes(this.role); },
    ensureDailyFundData() {
      if (!Array.isArray(this.dailyFunds)) this.dailyFunds = [];
      this.dailyFunds = this.dailyFunds.map((row, index) => {
        const existingMutations = Array.isArray(row.mutations) ? row.mutations : [];
        const legacyMutations = (!existingMutations.length && Number(row.allocation) > 0)
          ? [{ accountId:'accKasKecil', accountName:'Kas Kecil', bankName:'', accountNumber:'', amount:Number(row.allocation), note:'' }]
          : existingMutations;
        return {
        id:row.id || 'df' + Date.now() + index,
        code:row.code || this.dailyFundCodeForDate(row.date || todayISO()),
        date:row.date || todayISO(),
        note:row.note || 'Laporan dana harian',
        status:row.status === 'posted' ? 'posted' : 'draft',
        inputBy:row.inputBy || this.currentUser || '',
        createdAt:row.createdAt || todayISO(),
        updatedAt:row.updatedAt || todayISO(),
        postedBy:row.postedBy || '',
        postedAt:row.postedAt || '',
        history:Array.isArray(row.history) ? row.history : [],
        sales:Array.isArray(row.sales) ? row.sales : [],
        totals:row.totals || { cash:0, credit:0, transfer:0, collectionCash:0, collectionTransfer:0, collectionTotal:0 },
        totalCashAdmin:Number(row.totalCashAdmin) || 0,
        allocation:Number(row.allocation) || 0,
        mutations:legacyMutations,
        totalMutation:Number(row.totalMutation) || round2(legacyMutations.reduce((sum, item) => sum + (Number(item.amount) || 0), 0)),
        remainingAdmin:Number(row.remainingAdmin) || 0,
        previousCash:Number(row.previousCash) || 0,
        previousDate:row.previousDate || (row.date ? shiftISO(row.date, -1) : ''),
        closingCash:Number(row.closingCash) || 0,
        pettyBefore:Number(row.pettyBefore) || 0,
        pettyAfter:Number(row.pettyAfter) || 0,
        allocationJournalId:row.allocationJournalId || '',
        isDummy:!!row.isDummy
        };
      });
    },
    dailyFundCodeForDate(date) {
      const iso = date || todayISO();
      return docCode('DNH', iso, nextDocSeq(this.dailyFunds || [], 'DNH', iso));
    },
    dailyFundDateSlash(date) { return date ? String(date).replace(/-/g, '/') : '-'; },
    dailyFundDateTaken(date, excludeId = '') {
      return (this.dailyFunds || []).some(row => row.date === date && row.id !== excludeId);
    },
    get dailyFundRows() {
      const q = String(this.dailyFundSearch || '').toLowerCase();
      return [...(this.dailyFunds || [])].filter(row => {
        if (q && !String((row.code || '') + ' ' + (row.note || '')).toLowerCase().includes(q)) return false;
        if (this.dailyFundStatus && row.status !== this.dailyFundStatus) return false;
        if (this.dailyFundDateFrom && String(row.date || '') < this.dailyFundDateFrom) return false;
        if (this.dailyFundDateTo && String(row.date || '') > this.dailyFundDateTo) return false;
        return true;
      }).sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.code).localeCompare(String(a.code)));
    },
    get dailyFundViewDoc() { return (this.dailyFunds || []).find(row => row.id === this.dailyFundViewId) || {}; },
    get dailyFundPreviewTarget() {
      if (this.dailyFundPreviewDoc) return this.dailyFundPreviewDoc;
      const row = this.dailyFundViewDoc;
      return row && row.id ? row : null;
    },
    dailyFundSalesKey(order) {
      if (!order || !order.id) return 'Kantor';
      const person = this.orderSalesPerson(order);
      return person === 'Sales Kantor' ? 'Kantor' : (person || 'Kantor');
    },
    dailyFundTransferAccount(order) {
      let accountId = order && order.transferAccountId ? order.transferAccountId : '';
      if (!accountId && order && order.id) {
        const payment = (this.payments || [])
          .filter(row => row.orderId === order.id && Number(row.transfer) > 0 && row.bankAccountId)
          .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))[0];
        accountId = payment ? payment.bankAccountId : '';
      }
      const account = this.accountById(accountId);
      return {
        bankAccountId:account.id || '',
        bankName:account.bankName || account.name || '',
        accountName:account.name || account.bankName || '',
        accountNumber:account.accountNumber || ''
      };
    },
    dailyFundTransferAccountLabel(item) {
      const bank = item && (item.bankName || item.accountName) ? (item.bankName || item.accountName) : '';
      const number = item && item.accountNumber ? item.accountNumber : '';
      if (!bank) return '-';
      return number ? bank + ' — ' + number : bank;
    },
    dailyFundSalesNames() {
      const names = [];
      const add = value => {
        let name = String(value || '').trim();
        if (!name) return;
        if (name === 'Sales Kantor') name = 'Kantor';
        if (!names.includes(name)) names.push(name);
      };
      (this.users || []).filter(user => (user.roles || []).includes('Sales')).forEach(user => add(user.name));
      (this.orders || []).forEach(order => add(this.orderSalesPerson(order)));
      (this.collections || []).forEach(collection => add(collection.sales));
      add('Kantor');
      return names;
    },
    dailyFundAccountBalance(code, date) {
      const account = this.accountByCode(code);
      if (!account.id) return 0;
      let debit = 0;
      let credit = 0;
      (this.journals || []).filter(journal => journal.status === 'posted' && String(journal.date || '') <= String(date)).forEach(journal => {
        (journal.lines || []).forEach(line => {
          if (line.accountId !== account.id) return;
          debit += Number(line.debit) || 0;
          credit += Number(line.credit) || 0;
        });
      });
      return debit - credit;
    },
    dailyFundPreviousInfo(date, excludeId = '') {
      const prior = (this.dailyFunds || [])
        .filter(row => row.status === 'posted' && String(row.date || '') < String(date) && row.id !== excludeId)
        .sort((a, b) => String(b.date).localeCompare(String(a.date)))[0];
      if (prior) return { cash:Number(prior.closingCash) || 0, date:prior.date };
      const previousDate = shiftISO(date || todayISO(), -1);
      return { cash:this.dailyFundAccountBalance('1-1100', previousDate), date:previousDate };
    },
    dailyFundOrderPaymentBreakdown(order, target) {
      const result = { cash:0, transfer:0, fromActual:false, accountId:'' };
      if (!order || !order.id) return result;
      const payments = (this.payments || []).filter(row => row.orderId === order.id && String(row.date || '') === String(target));
      if (payments.length) {
        payments.forEach(row => {
          result.cash += Number(row.cash) || 0;
          result.transfer += Number(row.transfer) || 0;
          if (Number(row.transfer) > 0 && row.bankAccountId) result.accountId = row.bankAccountId;
        });
        result.fromActual = result.cash + result.transfer > 0;
        if (result.fromActual) return result;
      }
      const journals = (this.journals || []).filter(journal => journal.status === 'posted'
        && String(journal.date || '') === String(target)
        && String(journal.sourceId || '') === String(order.id)
        && ['delivery-sale','delivery-settlement','order'].includes(journal.source));
      if (journals.length) {
        journals.forEach(journal => {
          (journal.lines || []).forEach(line => {
            if (Number(line.debit) <= 0) return;
            const account = this.accountById(line.accountId);
            if (account.cashType === 'cash') result.cash += Number(line.debit) || 0;
            else if (account.cashType === 'bank') {
              result.transfer += Number(line.debit) || 0;
              if (account.id) result.accountId = account.id;
            }
          });
        });
        result.fromActual = result.cash + result.transfer > 0;
      }
      return result;
    },
    dailyFundSalesRows(date) {
      const target = String(date || todayISO());
      const rows = new Map(this.dailyFundSalesNames().map(name => [name, {
        name, cash:0, credit:0, transfer:0, collectionCash:0, collectionTransfer:0, collectionTotal:0, transfers:[]
      }]));
      const ensure = name => {
        if (!rows.has(name)) rows.set(name, { name, cash:0, credit:0, transfer:0, collectionCash:0, collectionTransfer:0, collectionTotal:0, transfers:[] });
        return rows.get(name);
      };
      (this.orders || []).forEach(order => {
        if (String(order.date || '') !== target) return;
        if (['cancel','failed','rejected'].includes(order.status)) return;
        const row = ensure(this.dailyFundSalesKey(order));
        const amount = Number(order.total) || 0;
        const method = String(order.paymentMethod || '');
        const breakdown = this.dailyFundOrderPaymentBreakdown(order, target);
        let cash = breakdown.cash;
        let transfer = breakdown.transfer;
        if (cash + transfer <= 0 && !breakdown.fromActual) {
          if (method === 'Tunai') cash = amount;
          else if (method === 'Transfer') transfer = amount;
        }
        cash = Math.max(0, Math.min(cash, amount));
        transfer = Math.max(0, Math.min(transfer, amount - cash));
        row.cash += cash;
        row.transfer += transfer;
        row.credit += Math.max(0, amount - cash - transfer);
        if (transfer > 0) {
          const customer = this.customerName(order.customerId);
          const account = breakdown.accountId
            ? this.dailyFundTransferAccount({ ...order, transferAccountId:breakdown.accountId })
            : this.dailyFundTransferAccount(order);
          let detail = row.transfers.find(item => item.customerId === order.customerId && item.bankAccountId === account.bankAccountId);
          if (!detail) {
            detail = { customerId:order.customerId, customer, orders:[], amount:0, ...account };
            row.transfers.push(detail);
          }
          detail.amount += transfer;
          if (order.code && !detail.orders.includes(order.code)) detail.orders.push(order.code);
        }
      });
      return [...rows.values()];
    },
    dailyFundCollectionRows(date, salesRows) {
      const target = String(date || todayISO());
      const map = new Map((salesRows || []).map(row => [row.name, row]));
      const journals = (this.journals || []).filter(journal => journal.status === 'posted' && journal.source === 'collection-payment' && String(journal.date || '') === target);
      const addCollection = (sales, cash, transfer) => {
        const name = String(sales || 'Kantor') === 'Sales Kantor' ? 'Kantor' : (sales || 'Kantor');
        const row = map.get(name) || map.get('Kantor');
        if (!row) return;
        row.collectionCash += Number(cash) || 0;
        row.collectionTransfer += Number(transfer) || 0;
        row.collectionTotal = row.collectionCash + row.collectionTransfer;
      };
      if (journals.length) {
        journals.forEach(journal => {
          let cash = 0;
          let transfer = 0;
          (journal.lines || []).forEach(line => {
            const account = this.accountById(line.accountId);
            if (Number(line.debit) <= 0) return;
            if (account.code === '1-1110') return;
            if (account.cashType === 'cash') cash += Number(line.debit) || 0;
            else if (account.cashType === 'bank') transfer += Number(line.debit) || 0;
          });
          const receivable = this.receivable(journal.sourceId);
          const order = receivable.orderId ? this.order(receivable.orderId) : {};
          const sales = order.id ? this.dailyFundSalesKey(order) : (receivable.sales || 'Kantor');
          addCollection(sales, cash, transfer);
        });
      } else {
        (this.collections || []).filter(collection => String(collection.date || '') === target && Number(collection.paid) > 0).forEach(collection => {
          addCollection(collection.sales, collection.paid, 0);
        });
      }
      return salesRows;
    },
    get dailyFundMutationAccounts() {
      return (this.cashBankAccounts || []).filter(account => account.status && account.code !== '1-1100');
    },
    dailyFundMutationAccount(accountId) {
      return (this.cashBankAccounts || []).find(account => account.id === accountId) || {};
    },
    dailyFundNormalizeMutations(input) {
      const source = Array.isArray(input)
        ? input
        : (Number(input) > 0 ? [{ accountId:(this.accountByCode('1-1110').id || 'accKasKecil'), amount:Number(input), note:'' }] : []);
      const merged = new Map();
      source.forEach(row => {
        const account = this.dailyFundMutationAccount(row.accountId);
        const amount = Number(row.amount) || 0;
        if (!account.id || account.code === '1-1100' || amount <= 0) return;
        const current = merged.get(account.id) || {
          accountId:account.id,
          accountName:account.name || account.bankName || '',
          bankName:account.bankName || '',
          accountNumber:account.accountNumber || '',
          amount:0,
          note:''
        };
        current.amount = round2(current.amount + amount);
        if (row.note) current.note = [current.note, String(row.note).trim()].filter(Boolean).join(' • ');
        merged.set(account.id, current);
      });
      return [...merged.values()];
    },
    dailyFundMutationTotal(input) {
      return round2(this.dailyFundNormalizeMutations(input).reduce((sum, row) => sum + row.amount, 0));
    },
    dailyFundMutationsForDoc(doc) {
      if (!doc) return [];
      let rows = [];
      if (Array.isArray(doc.mutations) && doc.mutations.length) rows = doc.mutations;
      else if (Array.isArray(doc.mutationRows) && doc.mutationRows.length) rows = doc.mutationRows;
      else if (Number(doc.allocation) > 0) rows = [{ accountId:'accKasKecil', amount:Number(doc.allocation), note:'' }];
      return rows.map(item => {
        const account = this.dailyFundMutationAccount(item.accountId);
        return {
          ...item,
          accountName:item.accountName || account.name || account.bankName || '',
          bankName:item.bankName || account.bankName || '',
          accountNumber:item.accountNumber || account.accountNumber || ''
        };
      });
    },
    dailyFundCompute(date, mutations = [], excludeId = '') {
      const sales = this.dailyFundCollectionRows(date, this.dailyFundSalesRows(date));
      const totals = sales.reduce((sum, row) => ({
        cash:sum.cash + row.cash,
        credit:sum.credit + row.credit,
        transfer:sum.transfer + row.transfer,
        collectionCash:sum.collectionCash + row.collectionCash,
        collectionTransfer:sum.collectionTransfer + row.collectionTransfer,
        collectionTotal:sum.collectionTotal + row.collectionTotal
      }), { cash:0, credit:0, transfer:0, collectionCash:0, collectionTransfer:0, collectionTotal:0 });
      const totalCashAdmin = totals.cash + totals.collectionCash;
      const mutationRows = this.dailyFundNormalizeMutations(mutations);
      const totalMutation = round2(mutationRows.reduce((sum, row) => sum + row.amount, 0));
      const previous = this.dailyFundPreviousInfo(date, excludeId);
      const previousCash = previous.cash;
      const previousDate = previous.date;
      const pettyBefore = this.dailyFundAccountBalance('1-1110', shiftISO(date || todayISO(), -1));
      const pettyMutation = mutationRows.filter(row => row.accountId === this.accountByCode('1-1110').id).reduce((sum, row) => sum + row.amount, 0);
      return {
        sales,
        totals,
        totalCashAdmin,
        allocation:totalMutation,
        totalMutation,
        mutationRows,
        remainingAdmin:totalCashAdmin - totalMutation,
        previousCash,
        previousDate,
        closingCash:previousCash + totalCashAdmin - totalMutation,
        pettyBefore,
        pettyAfter:pettyBefore + pettyMutation
      };
    },
    startDailyFundCreate() {
      if (!this.canLockDailyFund) { this.notify('Role Anda tidak berhak membuat laporan dana', 'error'); return; }
      const candidate = this.dailyFundDate || todayISO();
      const date = this.dailyFundDateTaken(candidate) ? '' : candidate;
      const petty = this.accountByCode('1-1110');
      const fallbackAccount = petty.id ? petty : (this.dailyFundMutationAccounts[0] || {});
      const defaultMutations = [{ accountId:fallbackAccount.id || '', amount:0, note:'' }];
      const computed = date ? this.dailyFundCompute(date, defaultMutations) : { sales:[], totals:{ cash:0, credit:0, transfer:0, collectionCash:0, collectionTransfer:0, collectionTotal:0 }, totalCashAdmin:0, allocation:0, totalMutation:0, mutationRows:[], remainingAdmin:0, previousCash:0, previousDate:'', closingCash:0, pettyBefore:0, pettyAfter:0 };
      this.dailyFundEditId = null;
      this.dailyFundForm = { id:'', code:'', date, note:'', status:'draft', allocation:0, mutations:defaultMutations, ...computed };
      this.go('daily-fund-create');
    },
    editDailyFund(row) {
      if (!row || row.status !== 'draft') { this.notify('Hanya laporan Draft yang bisa diedit', 'error'); return; }
      if (!this.canLockDailyFund) { this.notify('Role Anda tidak berhak mengedit laporan dana', 'error'); return; }
      this.dailyFundEditId = row.id;
      const sourceMutations = Array.isArray(row.mutations) && row.mutations.length
        ? JSON.parse(JSON.stringify(row.mutations))
        : (Number(row.allocation) > 0 ? [{ accountId:this.accountByCode('1-1110').id || 'accKasKecil', amount:Number(row.allocation), note:'' }] : []);
      const computed = this.dailyFundCompute(row.date, sourceMutations, row.id);
      this.dailyFundForm = {
        ...JSON.parse(JSON.stringify(row)),
        ...computed,
        note:row.note || '',
        allocation:Number(row.allocation) || 0,
        mutations:sourceMutations.length ? sourceMutations : [{ accountId:(this.accountByCode('1-1110').id || ''), amount:0, note:'' }]
      };
      this.go('daily-fund-create');
    },
    openDailyFund(row) {
      if (!row || !row.id) return;
      this.dailyFundViewId = row.id;
      this.go('daily-fund-detail');
    },
    onDailyFundDateChange() {
      const form = this.dailyFundForm;
      if (!form) return;
      if (!form.date) {
        Object.assign(form, { sales:[], totals:{ cash:0, credit:0, transfer:0, collectionCash:0, collectionTransfer:0, collectionTotal:0 }, totalCashAdmin:0, allocation:0, totalMutation:0, mutationRows:[], remainingAdmin:0, previousCash:0, previousDate:'', closingCash:0, pettyBefore:0, pettyAfter:0 });
        return;
      }
      if (this.dailyFundDateTaken(form.date, this.dailyFundEditId)) {
        this.notify('Tanggal ini sudah terinput. Pilih tanggal lain.', 'error');
        form.date = '';
        return;
      }
      this.dailyFundDate = form.date;
      Object.assign(form, this.dailyFundCompute(form.date, form.mutations, this.dailyFundEditId));
    },
    recalcDailyFundForm() {
      const form = this.dailyFundForm;
      if (!form || !form.date) return;
      Object.assign(form, this.dailyFundCompute(form.date, form.mutations, this.dailyFundEditId));
    },
    addDailyFundMutation() {
      const form = this.dailyFundForm;
      if (!form) return;
      const petty = this.accountByCode('1-1110');
      const used = new Set((form.mutations || []).map(row => row.accountId));
      const account = (petty.id && !used.has(petty.id)) ? petty : (this.dailyFundMutationAccounts.find(row => !used.has(row.id)) || {});
      form.mutations = [...(form.mutations || []), { accountId:account.id || '', amount:0, note:'' }];
      this.recalcDailyFundForm();
    },
    removeDailyFundMutation(index) {
      const form = this.dailyFundForm;
      if (!form) return;
      form.mutations = (form.mutations || []).filter((row, rowIndex) => rowIndex !== index);
      if (!form.mutations.length) form.mutations = [{ accountId:(this.accountByCode('1-1110').id || ''), amount:0, note:'' }];
      this.recalcDailyFundForm();
    },
    saveDailyFund(status = 'draft') {
      const form = this.dailyFundForm;
      if (!form) return;
      if (!form.date) { this.notify('Tanggal laporan wajib diisi', 'error'); return; }
      if (this.dailyFundDateTaken(form.date, this.dailyFundEditId)) { this.notify('Tanggal ini sudah terinput', 'error'); return; }
      const mutations = this.dailyFundNormalizeMutations(form.mutations);
      const computed = this.dailyFundCompute(form.date, mutations, this.dailyFundEditId);
      if (computed.totalMutation > computed.totalCashAdmin) {
        this.notify('Total mutasi tidak boleh melebihi total dana cash di Admin', 'error');
        return;
      }
      const now = todayISO();
      let row = this.dailyFundEditId ? (this.dailyFunds || []).find(item => item.id === this.dailyFundEditId) : null;
      if (!row) {
        row = {
          id:'df' + Date.now(),
          code:this.dailyFundCodeForDate(form.date),
          date:form.date,
          note:'',
          status:'draft',
          inputBy:this.currentUser,
          createdAt:now,
          updatedAt:now,
          postedBy:'',
          postedAt:'',
          history:[],
          allocationJournalId:'',
          isDummy:false
        };
        this.dailyFunds = this.dailyFunds || [];
        this.dailyFunds.unshift(row);
      }
      row.date = form.date;
      row.note = String(form.note || '').trim() || 'Laporan dana harian';
      row.status = status === 'posted' ? 'posted' : 'draft';
      row.sales = JSON.parse(JSON.stringify(computed.sales));
      row.totals = { ...computed.totals };
      row.totalCashAdmin = computed.totalCashAdmin;
      row.mutations = JSON.parse(JSON.stringify(mutations));
      row.totalMutation = computed.totalMutation;
      row.allocation = computed.totalMutation;
      row.remainingAdmin = computed.remainingAdmin;
      row.previousCash = computed.previousCash;
      row.previousDate = computed.previousDate;
      row.closingCash = computed.closingCash;
      row.pettyBefore = computed.pettyBefore;
      row.pettyAfter = computed.pettyAfter;
      row.updatedAt = now;
      if (row.status === 'posted') {
        row.postedBy = this.currentUser;
        row.postedAt = now;
        if (row.totalMutation > 0 && !row.allocationJournalId) {
          const company = this.accountByCode('1-1100');
          if (company.id) {
            const lines = mutations.map(mutation => ({
              accountId:mutation.accountId,
              debit:mutation.amount,
              credit:0,
              memo:'Mutasi dana ' + row.code + (mutation.note ? ' • ' + mutation.note : '')
            }));
            lines.push({ accountId:company.id, debit:0, credit:row.totalMutation, memo:'Kas perusahaan ke mutasi ' + row.code });
            const journal = this.createSystemJournal({
              date:row.date,
              description:'Mutasi dana ' + row.code,
              source:'daily-fund-allocation',
              sourceId:row.id,
              lines,
              by:this.currentUser,
              byRole:this.role
            });
            row.allocationJournalId = journal ? journal.id : '';
          }
        }
      }
      row.history = row.history || [];
      row.history.unshift({ action:row.status, by:this.currentUser, at:now, note:row.note });
      this.dailyFundViewId = row.id;
      this.dailyFundDate = row.date;
      this.persist();
      this.notify(row.status === 'posted' ? 'Laporan dana diposting' : 'Draft laporan dana disimpan');
      this.go('daily-fund-detail');
    },
    deleteDailyFund(row) {
      if (!this.canLockDailyFund) { this.notify('Role Anda tidak berhak menghapus laporan dana', 'error'); return; }
      if (!row || !row.id) return;
      this.askConfirm('daily-fund-delete', row.id, 'Hapus laporan dana?', 'Tanggal ' + this.dailyReportDateLabel(row.date) + ' akan tersedia untuk diinput lagi.', false, 'Hapus');
    },
    confirmDeleteDailyFund(id) {
      const row = (this.dailyFunds || []).find(item => item.id === id);
      if (!row) return;
      if (row.allocationJournalId) {
        const journal = (this.journals || []).find(item => item.id === row.allocationJournalId);
        if (journal && journal.status === 'posted') {
          journal.status = 'void';
          journal.voidReason = 'Laporan dana ' + row.code + ' dihapus';
          journal.history = journal.history || [];
          journal.history.push({ action:'void', by:this.currentUser, byRole:this.role, at:todayISO(), note:journal.voidReason });
        }
      }
      this.dailyFunds = (this.dailyFunds || []).filter(item => item.id !== id);
      if (this.dailyFundViewId === id) this.dailyFundViewId = null;
      if (this.dailyFundEditId === id) this.dailyFundEditId = null;
      this.persist();
      this.notify('Laporan dana dihapus');
      this.reportTab = 'fund';
      this.go('reports');
    },
    openDailyFundPreview() {
      const form = this.dailyFundForm;
      if (!form) { this.notify('Form laporan dana tidak ditemukan', 'error'); return; }
      if (!form.date) { this.notify('Tanggal laporan wajib diisi sebelum Print', 'error'); return; }
      const mutations = this.dailyFundNormalizeMutations(form.mutations);
      const computed = this.dailyFundCompute(form.date, mutations, this.dailyFundEditId);
      if (computed.totalMutation > computed.totalCashAdmin) {
        this.notify('Total mutasi tidak boleh melebihi total dana cash di Admin', 'error');
        return;
      }
      this.dailyFundPreviewFrom = 'daily-fund-create';
      this.dailyFundPreviewDoc = {
        code:String(form.code || 'DNH/DRAFT'),
        date:form.date,
        note:String(form.note || ''),
        status:String(form.status || 'draft'),
        inputBy:String(form.inputBy || this.currentUser || ''),
        mutations,
        ...computed
      };
      this.go('daily-fund-preview');
    },
    closeDailyFundPreview() {
      this.dailyFundPreviewDoc = null;
      this.dailyFundPreviewFrom = '';
      this.go('daily-fund-create');
    },
    copyDailyFundText(doc) {
      this.copyTextToClipboard(this.dailyFundTextFor(doc), 'Teks laporan dana disalin');
    },
    dailyFundTextFor(doc) {
      if (!doc) return '';
      const dateLabel = this.dailyReportDateLabel(doc.date || todayISO());
      const sales = doc.sales || [];
      const lines = ['Laporan Dana tanggal ' + dateLabel, ''];
      sales.forEach(row => {
        lines.push(row.name);
        lines.push('cash = ' + this.rp(row.cash));
        lines.push('Kredit = ' + this.rp(row.credit));
        lines.push('TFR = ' + this.rp(row.transfer));
        lines.push('');
      });
      lines.push('Total');
      lines.push('cash = ' + this.rp(doc.totals ? doc.totals.cash : 0));
      lines.push('Kredit = ' + this.rp(doc.totals ? doc.totals.credit : 0));
      lines.push('TFR = ' + this.rp(doc.totals ? doc.totals.transfer : 0));
      lines.push('');
      lines.push('Setoran tagihan kredit');
      sales.forEach(row => lines.push(row.name + ' = ' + this.rp(row.collectionTotal)));
      lines.push('');
      const transferDetails = [];
      sales.forEach(row => (row.transfers || []).forEach(item => transferDetails.push({ sales:row.name, ...item })));
      if (transferDetails.length) {
        lines.push('Rincian transfer');
        transferDetails.forEach(item => lines.push(item.sales + ' • ' + item.customer + ' • ' + this.dailyFundTransferAccountLabel(item) + ' = ' + this.rp(item.amount)));
        lines.push('');
      }
      const mutations = this.dailyFundMutationsForDoc(doc);
      if (mutations.length) {
        lines.push('Mutasi dana');
        mutations.forEach(item => lines.push(this.dailyFundTransferAccountLabel(item) + ' = ' + this.rp(item.amount) + (item.note ? ' • ' + item.note : '')));
        lines.push('Total mutasi = ' + this.rp(doc.totalMutation || doc.allocation || 0));
        lines.push('');
      }
      lines.push('Total dana cash di Admin');
      lines.push(this.rp(doc.totalCashAdmin));
      lines.push('');
      lines.push('Jumlah dana di admin');
      lines.push(this.rp(doc.remainingAdmin));
      lines.push('');
      lines.push('Dana kas sebelumnya (' + String(doc.previousDate || shiftISO(doc.date || todayISO(), -1)).replace(/-/g, '/') + ')');
      lines.push(this.rp(doc.previousCash));
      lines.push('');
      lines.push('Dana kas keseluruhan');
      lines.push(this.rp(doc.closingCash));
      return lines.join('\n');
    },
    dailyFundPreviewHtml(doc) {
      if (!doc) return '';
      const escape = value => this.dailyReportEscape(value);
      const money = value => escape(this.rp(Number(value) || 0));
      const sales = doc.sales || [];
      const totals = doc.totals || { cash:0, credit:0, transfer:0, collectionCash:0, collectionTransfer:0, collectionTotal:0 };
      const table = (title, head, rows) => '<div class="dr-table-block"><div class="dr-table-title">' + escape(title) + '</div><table class="dr-table"><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
      let html = '<div class="dr-sheet">';
      html += '<div class="dr-head"><div><div class="dr-company">CV TOU MASAGENA MINERAL</div><div class="dr-address">Jl. Dharma Praja, Kersik Putih</div></div><div class="dr-head-right"><div class="dr-title">DANA HARIAN</div><div class="dr-code">' + escape(doc.code || 'DNH/DRAFT') + '</div></div></div>';
      html += '<div class="dr-meta-grid">';
      html += '<div class="dr-meta-row"><span class="dr-meta-label">Tanggal</span><span class="dr-meta-value">' + escape(this.dailyReportDateLabel(doc.date || todayISO())) + '</span></div>';
      html += '<div class="dr-meta-row"><span class="dr-meta-label">Input by</span><span class="dr-meta-value">' + escape(doc.inputBy || '-') + '</span></div>';
      html += '<div class="dr-meta-row"><span class="dr-meta-label">Keterangan</span><span class="dr-meta-value">' + escape(doc.note || '-') + '</span></div>';
      html += '<div class="dr-meta-row"><span class="dr-meta-label">Status</span><span class="dr-meta-value">' + (doc.status === 'posted' ? 'Posted' : 'Draft') + '</span></div>';
      html += '</div>';
      html += table('Penjualan per Sales',
        '<th>Sales</th><th class="num">Cash</th><th class="num">Kredit</th><th class="num">Transfer</th>',
        sales.map(row => '<tr><td class="dr-product">' + escape(row.name) + '</td><td class="num">' + money(row.cash) + '</td><td class="num">' + money(row.credit) + '</td><td class="num">' + money(row.transfer) + '</td></tr>').join('') +
        '<tr class="dr-total-row"><td class="dr-strong">Total</td><td class="num dr-strong">' + money(totals.cash) + '</td><td class="num dr-strong">' + money(totals.credit) + '</td><td class="num dr-strong">' + money(totals.transfer) + '</td></tr>');
      html += table('Setoran Tagihan Kredit',
        '<th>Sales</th><th class="num">Cash</th><th class="num">Transfer</th><th class="num">Total</th>',
        sales.map(row => '<tr><td class="dr-product">' + escape(row.name) + '</td><td class="num">' + money(row.collectionCash) + '</td><td class="num">' + money(row.collectionTransfer) + '</td><td class="num">' + money(row.collectionTotal) + '</td></tr>').join('') +
        '<tr class="dr-total-row"><td class="dr-strong">Total</td><td class="num dr-strong">' + money(totals.collectionCash) + '</td><td class="num dr-strong">' + money(totals.collectionTransfer) + '</td><td class="num dr-strong">' + money(totals.collectionTotal) + '</td></tr>');
      const transfers = [];
      sales.forEach(row => (row.transfers || []).forEach(item => transfers.push({ sales:row.name, ...item })));
      if (transfers.length) {
        html += table('Rincian Transfer',
          '<th>Sales</th><th>Customer</th><th>Order</th><th>Rekening Tujuan</th><th class="num">Nominal</th>',
          transfers.map(item => '<tr><td>' + escape(item.sales) + '</td><td class="dr-product">' + escape(item.customer) + '</td><td>' + escape((item.orders || []).join(', ') || '-') + '</td><td>' + escape(this.dailyFundTransferAccountLabel(item)) + '</td><td class="num">' + money(item.amount) + '</td></tr>').join(''));
      }
      const mutations = this.dailyFundMutationsForDoc(doc);
      if (mutations.length) {
        html += table('Mutasi Dana',
          '<th>Akun Tujuan</th><th class="num">Nominal</th><th>Keterangan</th>',
          mutations.map(item => '<tr><td class="dr-product">' + escape(this.dailyFundTransferAccountLabel(item)) + '</td><td class="num">' + money(item.amount) + '</td><td>' + escape(item.note || '-') + '</td></tr>').join('') +
          '<tr class="dr-total-row"><td class="dr-strong">Total Mutasi</td><td class="num dr-strong">' + money(doc.totalMutation || doc.allocation || 0) + '</td><td></td></tr>');
      }
      html += table('Ringkasan Kas',
        '<th>Keterangan</th><th class="num">Nominal</th>',
        '<tr><td>Total dana cash di Admin</td><td class="num dr-strong">' + money(doc.totalCashAdmin) + '</td></tr>' +
        '<tr><td>Total Mutasi</td><td class="num">' + money(doc.totalMutation || doc.allocation || 0) + '</td></tr>' +
        '<tr><td class="dr-strong">Jumlah dana di Admin</td><td class="num dr-strong">' + money(doc.remainingAdmin) + '</td></tr>' +
        '<tr><td>Dana kas sebelumnya (' + escape(String(doc.previousDate || shiftISO(doc.date || todayISO(), -1)).replace(/-/g, '/')) + ')</td><td class="num">' + money(doc.previousCash) + '</td></tr>' +
        '<tr class="dr-total-row"><td class="dr-strong">Dana Kas Keseluruhan</td><td class="num dr-strong">' + money(doc.closingCash) + '</td></tr>');
      html += '</div>';
      return html;
    },
    reportTab: 'profit', reportAsOf: todayISO(), reportFrom: todayISO().slice(0, 8) + '01', reportTo: todayISO(), reportShowZero: false,
    get ledgerAccountData() { return this.accountById(this.ledgerAccountId) || this.accounts[0] || {}; },
    ledgerAccountOptions() { return [...this.accounts].sort((a, b) => String(a.code).localeCompare(String(b.code))); },
    get ledgerOpening() {
      const account = this.ledgerAccountData;
      if (!account.id || !this.ledgerFrom) return 0;
      let debit = 0;
      let credit = 0;
      this.journals
        .filter(journal => journal.status === 'posted' && journal.date < this.ledgerFrom)
        .forEach(journal => (journal.lines || []).forEach(line => {
          if (line.accountId !== account.id) return;
          debit += Number(line.debit) || 0;
          credit += Number(line.credit) || 0;
        }));
      return account.normalBalance === 'credit' ? credit - debit : debit - credit;
    },
    get ledgerEntries() {
      const account = this.ledgerAccountData;
      if (!account.id) return [];
      const rows = [];
      this.journals
        .filter(journal => journal.status === 'posted')
        .filter(journal => !this.ledgerFrom || journal.date >= this.ledgerFrom)
        .filter(journal => !this.ledgerTo || journal.date <= this.ledgerTo)
        .sort((a, b) => String(a.date).localeCompare(String(b.date)) || String(a.code).localeCompare(String(b.code)))
        .forEach(journal => (journal.lines || []).forEach(line => {
          if (line.accountId !== account.id) return;
          rows.push({
            journalId:journal.id,
            journalCode:journal.code,
            date:journal.date,
            description:journal.description,
            memo:line.memo || '',
            debit:Number(line.debit) || 0,
            credit:Number(line.credit) || 0,
            source:journal.source || 'manual'
          });
        }));
      return rows;
    },
    get ledgerRows() {
      const account = this.ledgerAccountData;
      let balance = this.ledgerOpening;
      return this.ledgerEntries.map(row => {
        balance += account.normalBalance === 'credit'
          ? row.credit - row.debit
          : row.debit - row.credit;
        return { ...row, balance };
      });
    },
    get ledgerTotals() {
      return this.ledgerEntries.reduce((sum, row) => ({
        debit:sum.debit + row.debit,
        credit:sum.credit + row.credit
      }), { debit:0, credit:0 });
    },
    get ledgerEnding() {
      const rows = this.ledgerRows;
      return rows.length ? rows[rows.length - 1].balance : this.ledgerOpening;
    },
    goLedger(accountId, asOf = '') {
      this.ledgerAccountId = accountId;
      this.ledgerFrom = '';
      this.ledgerTo = asOf || todayISO();
      this.go('ledger');
    },
    reportMovement(accountId, from = '', to = '', excludeSource = '') {
      let debit = 0;
      let credit = 0;
      this.journals
        .filter(journal => journal.status === 'posted')
        .filter(journal => (!from || journal.date >= from) && (!to || journal.date <= to))
        .filter(journal => !excludeSource || journal.source !== excludeSource)
        .forEach(journal => (journal.lines || []).forEach(line => {
          if (line.accountId !== accountId) return;
          debit += Number(line.debit) || 0;
          credit += Number(line.credit) || 0;
        }));
      return { debit, credit };
    },
    reportAccountValue(account, from = '', to = '') {
      const movement = this.reportMovement(account.id, from, to);
      if (['asset', 'expense'].includes(account.type)) return movement.debit - movement.credit;
      return movement.credit - movement.debit;
    },
    reportValue(value) {
      const n = Number(value) || 0;
      return n < 0 ? '(' + this.rp(Math.abs(n)) + ')' : this.rp(n);
    },
    isReportHpp(account) {
      return String(account.code || '').startsWith('5-10');
    },
    get reportTrialRows() {
      return this.accounts
        .map(account => {
          const movement = this.reportMovement(account.id, '', this.reportAsOf);
          const net = movement.debit - movement.credit;
          return {
            accountId:account.id,
            code:account.code,
            name:account.name,
            type:account.type,
            debit:net > 0 ? net : 0,
            credit:net < 0 ? Math.abs(net) : 0
          };
        })
        .filter(row => this.reportShowZero || row.debit !== 0 || row.credit !== 0)
        .sort((a, b) => String(a.code).localeCompare(String(b.code)));
    },
    get reportTrialTotals() {
      return this.reportTrialRows.reduce((sum, row) => ({
        debit:sum.debit + row.debit,
        credit:sum.credit + row.credit
      }), { debit:0, credit:0 });
    },
    get reportTrialDifference() { return this.reportTrialTotals.debit - this.reportTrialTotals.credit; },
    reportProfitLossRange(from, to) {
      const rows = this.accounts.map(account => ({
        account,
        value:this.reportAccountValue(account, from, to)
      }));
      const sortRows = list => list.sort((a, b) => String(a.account.code).localeCompare(String(b.account.code)));
      const revenue = sortRows(rows.filter(row => row.account.type === 'revenue' && row.value !== 0));
      const hpp = sortRows(rows.filter(row => row.account.type === 'expense' && this.isReportHpp(row.account) && row.value !== 0));
      const opex = sortRows(rows.filter(row => row.account.type === 'expense' && !this.isReportHpp(row.account) && row.value !== 0));
      const totalRevenue = revenue.reduce((sum, row) => sum + row.value, 0);
      const totalHpp = hpp.reduce((sum, row) => sum + row.value, 0);
      const totalOpex = opex.reduce((sum, row) => sum + row.value, 0);
      return {
        from, to, revenue, hpp, opex,
        totalRevenue, totalHpp, totalOpex,
        gross:totalRevenue - totalHpp,
        net:totalRevenue - totalHpp - totalOpex
      };
    },
    get reportProfitLoss() {
      return this.reportProfitLossRange(this.reportFrom, this.reportTo);
    },
    get reportBalanceSheet() {
      const asOf = this.reportAsOf;
      const rows = this.accounts.map(account => ({
        account,
        value:this.reportAccountValue(account, '', asOf)
      }));
      const sortRows = list => list.sort((a, b) => String(a.account.code).localeCompare(String(b.account.code)));
      const assets = sortRows(rows.filter(row => row.account.type === 'asset' && row.value !== 0));
      const liabilities = sortRows(rows.filter(row => row.account.type === 'liability' && row.value !== 0));
      const equity = sortRows(rows.filter(row => row.account.type === 'equity' && row.value !== 0));
      const asetLancar = assets.filter(row => String(row.account.code).startsWith('1-1'));
      const asetTetap = assets.filter(row => !String(row.account.code).startsWith('1-1'));
      const kewajibanPendek = liabilities.filter(row => String(row.account.code).startsWith('2-1'));
      const kewajibanPanjang = liabilities.filter(row => !String(row.account.code).startsWith('2-1'));
      const totalAset = assets.reduce((sum, row) => sum + row.value, 0);
      const totalAsetLancar = asetLancar.reduce((sum, row) => sum + row.value, 0);
      const totalAsetTetap = asetTetap.reduce((sum, row) => sum + row.value, 0);
      const totalKewajiban = liabilities.reduce((sum, row) => sum + row.value, 0);
      const totalEkuitasAkun = equity.reduce((sum, row) => sum + row.value, 0);
      const year = String(asOf || todayISO()).slice(0, 4);
      const labaBerjalan = this.reportProfitLossRange(year + '-01-01', asOf).net;
      const totalEkuitas = totalEkuitasAkun + labaBerjalan;
      const totalKewajibanEkuitas = totalKewajiban + totalEkuitas;
      const difference = totalAset - totalKewajibanEkuitas;
      return {
        asOf, assets, asetLancar, asetTetap, liabilities, kewajibanPendek, kewajibanPanjang, equity,
        totalAset, totalAsetLancar, totalAsetTetap, totalKewajiban, totalEkuitasAkun, labaBerjalan, totalEkuitas,
        totalKewajibanEkuitas, difference, seimbang:Math.abs(difference) < 0.005
      };
    },
    openReportLedger(accountId) {
      if (!accountId) return;
      this.ledgerAccountId = accountId;
      if (this.reportTab === 'profit') {
        this.ledgerFrom = this.reportFrom;
        this.ledgerTo = this.reportTo;
      } else {
        this.ledgerFrom = '';
        this.ledgerTo = this.reportAsOf;
      }
      this.go('ledger');
    },
    downloadReportCSV() {
      const cell = value => '"' + String(value == null ? '' : value).replace(/"/g, '""') + '"';
      let lines = [];
      let filename = 'laporan-';
      if (this.reportTab === 'profit') {
        const data = this.reportProfitLoss;
        lines.push(['Section','Kode','Akun','Nilai'].map(cell).join(';'));
        const add = (section, rows, sign = 1) => rows.forEach(row => lines.push([section, row.account.code, row.account.name, row.value * sign].map(cell).join(';')));
        add('Pendapatan', data.revenue);
        lines.push(['','','Subtotal Pendapatan', data.totalRevenue].map(cell).join(';'));
        add('HPP', data.hpp, 1);
        lines.push(['','','Subtotal HPP', data.totalHpp].map(cell).join(';'));
        lines.push(['','','Laba Kotor', data.gross].map(cell).join(';'));
        add('Beban Operasional', data.opex);
        lines.push(['','','Subtotal Beban', data.totalOpex].map(cell).join(';'));
        lines.push(['','','Laba Bersih', data.net].map(cell).join(';'));
        filename += 'laba-rugi-' + this.reportFrom + '_' + this.reportTo;
      } else if (this.reportTab === 'balance') {
        const data = this.reportBalanceSheet;
        lines.push(['Section','Kode','Akun','Nilai'].map(cell).join(';'));
        const add = (section, rows) => rows.forEach(row => lines.push([section, row.account.code, row.account.name, row.value].map(cell).join(';')));
        add('Aset Lancar', data.asetLancar);
        add('Aset Tetap', data.asetTetap);
        lines.push(['','','Total Aset', data.totalAset].map(cell).join(';'));
        add('Kewajiban Jangka Pendek', data.kewajibanPendek);
        add('Kewajiban Jangka Panjang', data.kewajibanPanjang);
        lines.push(['','','Total Kewajiban', data.totalKewajiban].map(cell).join(';'));
        add('Ekuitas', data.equity);
        lines.push(['','','Laba Berjalan', data.labaBerjalan].map(cell).join(';'));
        lines.push(['','','Total Ekuitas', data.totalEkuitas].map(cell).join(';'));
        lines.push(['','','Total Kewajiban + Ekuitas', data.totalKewajibanEkuitas].map(cell).join(';'));
        lines.push(['','','Selisih', data.difference].map(cell).join(';'));
        filename += 'neraca-' + this.reportAsOf;
      } else {
        lines.push(['Tipe','Kode','Nama Akun','Debit','Kredit'].map(cell).join(';'));
        this.reportTrialRows.forEach(row => lines.push([this.accountTypeLabel(row.type), row.code, row.name, row.debit, row.credit].map(cell).join(';')));
        const totals = this.reportTrialTotals;
        lines.push(['TOTAL','','', totals.debit, totals.credit].map(cell).join(';'));
        filename += 'neraca-saldo-' + this.reportAsOf;
      }
      const blob = new Blob(['\uFEFF' + lines.join('\n')], { type:'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename + '.csv';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      this.notify('Laporan berhasil diexport');
    },
    printReport() {
      const styleId = 'report-print-page-style';
      let style = document.getElementById(styleId);
      if (!style) {
        style = document.createElement('style');
        style.id = styleId;
        style.textContent = '@page { size: A4 portrait; margin: 12mm; }';
        document.head.appendChild(style);
      }
      document.body.classList.add('print-report');
      window.print();
      setTimeout(() => {
        document.body.classList.remove('print-report');
        const current = document.getElementById(styleId);
        if (current) current.remove();
      }, 300);
    },

    warehouseModalOpen: false, warehouseEditId: null,
    warehouseForm: { name:'', address:'' },
    openWarehouse(w = null) {
      this.warehouseEditId = w ? w.id : null;
      this.warehouseForm = w ? { name:w.name, address:w.address } : { name:'', address:'' };
      this.warehouseModalOpen = true;
    },
    saveWarehouse() {
      if (!this.warehouseForm.name) { this.notify('Nama gudang wajib diisi', 'error'); return; }
      if (this.warehouseEditId) {
        const wh = this.warehouses.find(w => w.id === this.warehouseEditId);
        if (wh) Object.assign(wh, this.warehouseForm);
        this.notify('Gudang berhasil diperbarui');
      } else {
        this.warehouses.push({ id:'wh' + Date.now(), code:nextSimpleCode(this.warehouses, 'ST-'), ...this.warehouseForm });
        this.notify('Gudang baru berhasil ditambahkan');
      }
      this.warehouseModalOpen = false;
      this.persist();
    },

    /* ---------- ORDER CUSTOMER / CREATE ---------- */
    orderViewTab: 'schedule', orderCustomerSearch: '', orderDate: todayISO(), selectedCustomerId: 'c1',
    orderForceApproval: false, orderDebtOpen: false, orderDebtCustomerId: null,
    orderRejectOpen: false, orderRejectId: null, orderRejectReason: '',
    get filteredOrderCustomers() {
      const q = this.orderCustomerSearch.toLowerCase();
      return this.customers.filter(c => {
        if (this.role === 'Sales' && c.sales !== this.currentUser) return false;
        if (q && !(c.name + ' ' + c.code + ' ' + c.address).toLowerCase().includes(q)) return false;
        if (this.orderViewTab === 'schedule' && !this.customerScheduledOn(c.id, this.orderDate)) return false;
        return true;
      });
    },
    ensureOrderSchedules() {
      let changed = false;
      (this.orders || []).forEach(order => {
        if (!order.schedule) {
          order.schedule = order.date || todayISO();
          changed = true;
        }
      });
      return changed;
    },
    isOrderedToday(c) {
      return this.orders.some(o => o.customerId === c.id && (o.schedule || o.date) === this.orderDate && !['cancel','failed','rejected'].includes(o.status));
    },
    customerOrderCount(customerId) {
      return this.orders.filter(o => o.customerId === customerId && !o.isSample && !['cancel','failed','rejected'].includes(o.status)).length;
    },
    customerCreditMinOrders(customer) {
      if (customer && customer.creditMinOrders !== undefined && customer.creditMinOrders !== null) {
        return Math.max(0, Number(customer.creditMinOrders) || 0);
      }
      if (customer && customer.creditStart === 'first') return 0;
      if (customer && customer.creditStart === 'after2') return 2;
      return 3;
    },
    customerCreditRemaining(customer) {
      if (!customer || !customer.id) return 0;
      return Math.max(0, this.customerCreditMinOrders(customer) - this.customerOrderCount(customer.id));
    },
    customerCreditLabel(customer) {
      const remaining = this.customerCreditRemaining(customer);
      return remaining <= 0 ? 'Kredit aktif' : 'Sisa ' + remaining + ' order';
    },
    customerCreditBadge(customer) {
      return this.customerCreditRemaining(customer) <= 0 ? 'badge-green' : 'badge-slate';
    },
    customerCreditStart(customer) {
      return this.customerCreditMinOrders(customer) <= 0 ? 'first' : 'after2';
    },
    get creditAvailable() {
      const customer = this.customer(this.selectedCustomerId);
      return this.customerCreditRemaining(customer) <= 0;
    },
    customerUnpaidOrders(customerId) {
      return this.receivables.filter(rec => rec.customerId === customerId && Number(rec.unpaid) > 0);
    },
    customerOutstandingTotal(customerId) {
      return this.customerUnpaidOrders(customerId).reduce((sum, rec) => sum + (Number(rec.unpaid) || 0), 0);
    },
    startOrder(c, tab = 'order', forceApproval = false) {
      if (!c || !c.id) { this.notify('Pelanggan tidak ditemukan', 'error'); return; }
      this.selectedCustomerId = c.id;
      this.orderTab = tab;
      this.orderForceApproval = !!forceApproval;
      this.cart = {};
      this.paymentMethod = '';
      this.sampleNote = '';
      this.customDiscount = 0;
      this.orderSearch = '';
      this.orderStockOverride = false;
      this.useCreditBalance = false;
      this.go('order-create');
    },
    proceedOrderWithDebt() {
      const c = this.customer(this.orderDebtCustomerId);
      if (!c || !c.id) return;
      this.orderDebtOpen = false;
      if (this.role !== 'Sales') { this.startOrder(c, 'order', true); return; }
      this.orderForceApproval = true;
      this.cameraCustomer = c;
      this.cameraOpen = true;
    },
    cancelOrderDebt() {
      this.orderDebtOpen = false;
      this.orderDebtCustomerId = null;
      this.cameraCustomer = null;
      this.orderForceApproval = false;
    },
    viewOrderDebtHistory() {
      const c = this.customer(this.orderDebtCustomerId);
      this.orderDebtOpen = false;
      this.orderDebtCustomerId = null;
      this.orderForceApproval = false;
      if (c && c.id) this.startOrder(c, 'history');
    },
    cameraOpen: false,
    cameraCustomer: null,
    openCamera(c) {
      if (!c || !c.id) { this.notify('Pelanggan tidak ditemukan', 'error'); return; }
      this.cameraCustomer = c;
      this.orderForceApproval = false;
      if (this.customerOutstandingTotal(c.id) > 0) {
        this.orderDebtCustomerId = c.id;
        this.orderDebtOpen = true;
        return;
      }
      if (this.role !== 'Sales') { this.startOrder(c); return; }
      this.cameraOpen = true;
    },
    confirmCamera() {
      const c = this.cameraCustomer;
      this.cameraOpen = false;
      if (c) this.startOrder(c, 'order', this.orderForceApproval);
    },
    shiftOrderDate(days) {
      this.orderDate = shiftISO(this.orderDate, days);
    },
    get selectedCustomer() { return this.customer(this.selectedCustomerId); },
    get isSampleMode() { return this.paymentMethod === 'Sample gratis'; },
    onPaymentMethodChange() {
      if (!this.isSampleMode) this.sampleNote = '';
      if (this.isSampleMode) { this.useCreditBalance = false; this.customDiscount = 0; }
    },
    cart: {}, orderSearch: '', paymentMethod: '', sampleNote: '', customDiscount: 0, orderTab: 'order',
    orderStockOverride: false, useCreditBalance: false,
    get filteredOrderProducts() {
      const q = this.orderSearch.toLowerCase();
      return this.products.filter(p => p.status && (!q || (p.name + ' ' + p.code).toLowerCase().includes(q)));
    },
    get orderHistory() { return this.orders.filter(o => o.customerId === this.selectedCustomerId); },
    customerCreditReserved(customerId) {
      return (this.orders || [])
        .filter(order => order.customerId === customerId && Number(order.creditApplied) > 0 && !order.creditConsumed && !['rejected','cancelled','cancel'].includes(order.status))
        .reduce((sum, order) => sum + (Number(order.creditApplied) || 0), 0);
    },
    customerAvailableCredit(customerId) {
      return Math.max(0, (Number(this.customer(customerId).creditBalance) || 0) - this.customerCreditReserved(customerId));
    },
    get orderAvailableCredit() { return this.customerAvailableCredit(this.selectedCustomerId); },
    get orderCreditApplied() { return this.useCreditBalance && !this.isSampleMode ? Math.min(this.orderAvailableCredit, this.cartTotal) : 0; },
    get cartPayableTotal() { return Math.max(0, this.cartTotal - this.orderCreditApplied); },
    orderPayableTotal(order) { return Math.max(0, (Number(order && order.total) || 0) - (Number(order && order.creditApplied) || 0)); },
    orderCreditOnDelivery(order) {
      if (!order || !order.id) return 0;
      if (order.creditConsumed) return Number(order.creditApplied) || 0;
      const reserved = Number(order.creditApplied) || 0;
      if (reserved <= 0) return 0;
      return Math.min(reserved, Number(this.customer(order.customerId).creditBalance) || 0, Number(order.total) || 0);
    },
    orderPaidAmount(order) {
      const id = typeof order === 'string' ? order : (order && order.id);
      if (!id) return 0;
      const source = typeof order === 'string' ? this.order(id) : order;
      const credit = source && Number(source.creditApplied) > 0 && !['rejected','cancelled','cancel'].includes(source.status) ? (Number(source.creditApplied) || 0) : 0;
      const receivable = (this.receivables || []).find(row => row.orderId === id);
      if (!receivable) return credit;
      return Math.max(0, (Number(receivable.cash) || 0) + (Number(receivable.transfer) || 0) + credit);
    },
    orderRemainingAmount(order) {
      const id = typeof order === 'string' ? order : (order && order.id);
      if (!id) return 0;
      const source = typeof order === 'string' ? this.order(id) : order;
      const receivable = (this.receivables || []).find(row => row.orderId === id);
      if (receivable) return Math.max(0, Number(receivable.unpaid) || 0);
      return Math.max(0, (Number(source && source.total) || 0) - this.orderPaidAmount(source));
    },
    qty(id) { return Number(this.cart[id] || 0); },
    setQty(id, value) {
      const v = Math.max(0, Number(value) || 0);
      this.cart = { ...this.cart, [id]: v };
      this.orderStockOverride = false;
    },
    incQty(id, delta) { this.setQty(id, this.qty(id) + delta); },
    bestPromo(productId, type) {
      if (this.isSampleMode) return null;
      const today = todayISO();
      return this.promos
        .filter(p => p.productId === productId
          && p.bonusType === type
          && this.qty(productId) >= p.minAmount
          && (!p.early || p.early <= today)
          && (!p.final || p.final >= today))
        .sort((a, b) => b.minAmount - a.minAmount)[0] || null;
    },
    get cartRows() {
      const sample = this.isSampleMode;
      return this.products.filter(p => this.qty(p.id) > 0).map(p => {
        const qty = this.qty(p.id);
        if (sample) return { product:p, qty, price:0, total:0, promo:null, discPercent:100, discValue:0, totalAfter:0, sample:true, bonus:true };
        const price = this.priceFor(p);
        const total = price * qty;
        const promo = this.bestPromo(p.id, 'price');
        const discPercent = promo ? Number(promo.discountPrice) : 0;
        const discValue = total * discPercent / 100;
        return { product:p, qty, price, total, promo, discPercent, discValue, totalAfter:total - discValue };
      });
    },
    get cartBonuses() {
      if (this.isSampleMode) return [];
      const rows = [];
      this.products.filter(p => this.qty(p.id) > 0).forEach(p => {
        const promo = this.bestPromo(p.id, 'product');
        if (!promo || !promo.bonusProductId) return;
        const times = promo.multiple ? Math.floor(this.qty(p.id) / promo.minAmount) : 1;
        const amount = Number(promo.bonusAmount) * times;
        if (amount > 0) rows.push({ promo, product:this.product(promo.bonusProductId), qty:amount });
      });
      return rows;
    },
    get cartCount() { return this.products.reduce((sum, p) => sum + this.qty(p.id), 0); },
    get orderStockShortages() {
      return this.cartRows
        .map(row => ({
          ...row,
          stock: Math.max(0, Number(row.product.stock) || 0),
          shortfall: Math.max(0, row.qty - (Number(row.product.stock) || 0))
        }))
        .filter(row => row.shortfall > 0);
    },
    get cartSubtotal() { return this.cartRows.reduce((sum, r) => sum + r.total, 0); },
    get cartDiscount() { return this.cartRows.reduce((sum, r) => sum + r.discValue, 0); },
    get customDiscountValue() { return (this.cartSubtotal - this.cartDiscount) * (Number(this.customDiscount) || 0) / 100; },
    get cartDpp() { return this.cartSubtotal - this.cartDiscount - this.customDiscountValue; },
    get cartTax() {
      if (this.isSampleMode) return 0;
      const customer = this.customer(this.selectedCustomerId);
      if (!customer.ppnEnabled || !this.taxSettings || !this.taxSettings.ppnEnabled) return 0;
      return Math.round(this.cartDpp * (Number(this.taxSettings.ppnRate) || 0) / 100);
    },
    get cartTotal() { return this.cartDpp + this.cartTax; },
    orderPreviewOpen: false,
    closeOrderPreview() {
      this.orderPreviewOpen = false;
      this.orderStockOverride = false;
    },
    openOrderPreview() {
      if (!this.cartCount) { this.notify('Tambahkan minimal 1 produk terlebih dahulu', 'error'); return; }
      if (!this.paymentMethod) { this.notify('Metode pembayaran wajib dipilih', 'error'); return; }
      if (this.isSampleMode && !this.canCreateSampleOrder) { this.notify('Role Anda tidak berhak membuat sample gratis', 'error'); return; }
      if (this.isSampleMode && !String(this.sampleNote || '').trim()) { this.notify('Keperluan sample wajib diisi', 'error'); return; }
      if (this.paymentMethod === 'Kredit' && !this.creditAvailable) { this.notify('Kredit tersedia setelah ' + this.customerCreditRemaining(this.customer(this.selectedCustomerId)) + ' order lagi', 'error'); return; }
      if (this.orderStockShortages.length) {
        this.askConfirm(
          'order-stock-shortage',
          null,
          'Stock tidak mencukupi',
          'Stock barang di system tidak mencukup, tetap lanjutkan order ?',
          false,
          'Tetap Lanjutkan',
          'Kembali'
        );
        return;
      }
      this.orderPreviewOpen = true;
    },
    submitOrder() {
      if (!this.cartCount) { this.notify('Keranjang masih kosong', 'error'); return; }
      if (!this.paymentMethod) { this.notify('Metode pembayaran wajib dipilih', 'error'); return; }
      if (this.isSampleMode && !this.canCreateSampleOrder) { this.notify('Role Anda tidak berhak membuat sample gratis', 'error'); return; }
      if (this.isSampleMode && !String(this.sampleNote || '').trim()) { this.notify('Keperluan sample wajib diisi', 'error'); return; }
      if (this.paymentMethod === 'Kredit' && !this.creditAvailable) { this.notify('Kredit tersedia setelah ' + this.customerCreditRemaining(this.customer(this.selectedCustomerId)) + ' order lagi', 'error'); return; }
      if (this.orderStockShortages.length && !this.orderStockOverride) {
        this.notify('Stock barang di system tidak mencukup, tetap lanjutkan order ?', 'error');
        return;
      }
      const c = this.selectedCustomer;
      if (!c.id) { this.notify('Pelanggan tidak ditemukan', 'error'); return; }
      const salesChannel = this.role === 'Sales' ? 'Sales' : 'Sales Kantor';
      const costAtOrder = this.cartRows.reduce((sum, row) => sum + (Number(row.product.cost) || 0) * row.qty, 0)
        + this.cartBonuses.reduce((sum, bonus) => sum + (Number(bonus.product.cost) || 0) * bonus.qty, 0);
      const id = 'o' + Date.now();
      const isSample = this.isSampleMode;
      const items = this.cartRows.map(row => isSample
        ? { productId:row.product.id, qty:row.qty, price:0, discPercent:100, bonus:true, sample:true }
        : { productId:row.product.id, qty:row.qty, price:row.price, discPercent:row.discPercent });
      if (!isSample) this.cartBonuses.forEach(bonus => items.push({ productId:bonus.product.id, qty:bonus.qty, price:0, discPercent:100, bonus:true }));
      items.forEach(item => {
        const prod = this.product(item.productId);
        if (prod.id) prod.stock = (Number(prod.stock) || 0) - (Number(item.qty) || 0);
      });
      const outstanding = this.customerOutstandingTotal(c.id);
      const requiresApproval = isSample ? this.role !== 'Manager' : (this.role === 'Admin' || this.orderForceApproval || outstanding > 0);
      const creditApplied = isSample ? 0 : this.orderCreditApplied;
      const order = {
        id,
        code:this.nextCode('INV', this.orders),
        customerId:c.id,
        sales:c.sales,
        priceTypeId:this.customerPriceTypeId(c),
        priceTypeName:this.priceTypeName(this.customerPriceTypeId(c)),
        orderBy:this.role === 'Sales' ? c.sales : this.currentUser,
        createdById:this.currentUserId,
        createdBy:this.currentUser,
        createdByRole:this.role,
        salesChannel,
        salesPerson:salesChannel === 'Sales' ? this.currentUser : 'Sales Kantor',
        status:requiresApproval ? 'pending_approval' : 'pending',
        approvalReason:isSample ? 'sample' : (outstanding > 0 ? 'outstanding' : (this.role === 'Admin' ? 'admin' : '')),
        approvedBy:'',
        approvedAt:'',
        rejectReason:'',
        payment:isSample ? 'paid' : (creditApplied > 0 ? (creditApplied >= this.cartTotal ? 'paid' : 'partial') : 'unpaid'),
        delivery:'full',
        radius:'onsite',
        date:todayISO(),
        schedule:this.orderDate,
        dueDate:isSample ? '' : (this.paymentMethod === 'Tunai' ? todayISO() : shiftISO(todayISO(), 14)),
        subtotal:this.cartSubtotal,
        discount:this.cartDiscount,
        dpp:this.cartDpp,
        tax:this.cartTax,
        taxRate:isSample ? 0 : (this.customer(c.id).ppnEnabled ? (Number(this.taxSettings.ppnRate) || 0) : 0),
        total:this.cartTotal,
        creditApplied,
        creditConsumed:false,
        payableTotal:Math.max(0, this.cartTotal - creditApplied),
        customDiscount:Number(this.customDiscount) || 0,
        paymentMethod:this.paymentMethod,
        isSample,
        sampleNote:isSample ? String(this.sampleNote || '').trim() : '',
        stockApplied:true,
        costAtOrder,
        items
      };
      this.orders.unshift(order);
      items.forEach(item => {
        const product = this.product(item.productId);
        if (!product.id) return;
        this.recordProductMovement({
          productId:product.id,
          date:order.date,
          type:item.bonus ? 'sale-bonus' : 'sale',
          qty:-(Number(item.qty) || 0),
          refType:'order',
          refId:order.id,
          refNumber:order.code,
          unitCost:Number(product.cost) || 0
        });
      });
      if (!isSample) c.lastOrder = todayISO();
      if (isSample) {
        this.stockHistory.unshift({
          id:'sh' + Date.now() + Math.random().toString(16).slice(2),
          code:order.code,
          date:order.date,
          warehouseId:'wh1',
          description:'Sample gratis ' + order.code + (order.sampleNote ? ' — ' + order.sampleNote : ''),
          by:this.currentUser,
          byRole:this.role,
          type:'sale-bonus',
          refType:'order',
          refId:order.id,
          refNumber:order.code,
          items:items.map(item => ({ productId:item.productId, qty:-(Number(item.qty) || 0) }))
        });
      }
      this.selectedOrderId = id;
      this.orderPreviewOpen = false;
      this.orderStockOverride = false;
      this.cart = {};
      this.paymentMethod = '';
      this.sampleNote = '';
      this.customDiscount = 0;
      this.orderForceApproval = false;
      this.useCreditBalance = false;
      this.persist();
      const creditNote = creditApplied > 0 ? ' • Saldo kredit ' + this.rp(creditApplied) : '';
      const sampleNote = isSample ? ' • Sample gratis' : '';
      this.notify((requiresApproval ? 'Order dibuat dan menunggu persetujuan Manager' : 'Order berhasil dibuat') + creditNote + sampleNote);
      this.go(this.role === 'Sales' ? 'order-success' : 'invoice');
    },
    get selectedOrder() { return this.order(this.selectedOrderId) || this.orders[0] || {}; },
    selectedOrderId: 'o1',
    viewOrder(id) { this.selectedOrderId = id; this.go('order-detail'); },
    viewInvoice(id) { this.selectedOrderId = id; this.go('invoice'); },
    orderCreatorName(order) {
      return (order && (order.createdBy || order.orderBy)) || '-';
    },
    orderCreatorRole(order) {
      if (!order) return 'Admin';
      if (order.createdByRole) return order.createdByRole;
      const name = order.createdBy || order.orderBy || '';
      const user = this.users.find(item => item.name === name || item.username === name);
      if (user && (user.roles || []).includes('Sales')) return 'Sales';
      return user ? ((user.roles || [])[0] || 'Sales Kantor') : 'Sales Kantor';
    },
    orderSalesChannel(order) {
      if (order && order.salesChannel) return order.salesChannel;
      return this.orderCreatorRole(order) === 'Sales' ? 'Sales' : 'Sales Kantor';
    },
    orderSalesPerson(order) {
      if (order && order.salesPerson) return order.salesPerson;
      return this.orderSalesChannel(order) === 'Sales' ? this.orderCreatorName(order) : 'Sales Kantor';
    },
    syncOrderAudit() {
      let changed = false;
      this.orders.forEach(order => {
        const name = order.createdBy || order.orderBy || 'Admin';
        const user = this.users.find(item => item.name === name || item.username === name);
        const role = order.createdByRole || (user ? ((user.roles || [])[0] || 'Admin') : 'Admin');
        const channel = order.salesChannel || (role === 'Sales' ? 'Sales' : 'Sales Kantor');
        const salesPerson = order.salesPerson || (channel === 'Sales' ? name : 'Sales Kantor');
        const userId = order.createdById || (user ? user.id : null);
        if (order.createdBy !== name || order.createdByRole !== role || order.salesChannel !== channel || order.salesPerson !== salesPerson || order.createdById !== userId) {
          order.createdBy = name;
          order.createdByRole = role;
          order.salesChannel = channel;
          order.salesPerson = salesPerson;
          order.createdById = userId;
          changed = true;
        }
        if (order.costAtOrder === undefined) {
          order.costAtOrder = (order.items || []).reduce((sum, item) => {
            const product = this.product(item.productId);
            return sum + (Number(product.cost) || 0) * (Number(item.qty) || 0);
          }, 0);
          changed = true;
        }
      });
      return changed;
    },
    get canApproveOrder() { return this.role === 'Manager'; },
    askApproveOrder(o) {
      if (!this.canApproveOrder) { this.notify('Approval order hanya dapat dilakukan Manager', 'error'); return; }
      if (!o || o.status !== 'pending_approval') { this.notify('Order ini tidak menunggu persetujuan', 'error'); return; }
      this.askConfirm('approve-order', o.id, 'Setujui order?', 'Order ' + o.code + ' akan disetujui dan masuk status Belum diproses.', false, 'Setujui');
    },
    askRejectOrder(o) {
      if (!this.canApproveOrder) { this.notify('Penolakan order hanya dapat dilakukan Manager', 'error'); return; }
      if (!o || o.status !== 'pending_approval') { this.notify('Order ini tidak menunggu persetujuan', 'error'); return; }
      this.orderRejectId = o.id;
      this.orderRejectReason = '';
      this.orderRejectOpen = true;
    },
    submitRejectOrder() {
      const o = this.orders.find(item => item.id === this.orderRejectId);
      if (!o || !this.canApproveOrder) return;
      if (!String(this.orderRejectReason || '').trim()) { this.notify('Alasan penolakan wajib diisi', 'error'); return; }
      o.status = 'rejected';
      o.rejectReason = String(this.orderRejectReason).trim();
      o.rejectedBy = this.currentUser;
      o.rejectedAt = todayISO();
      o.history = o.history || [];
      o.history.unshift({ action:'rejected', by:this.currentUser, byRole:this.role, at:todayISO(), note:o.rejectReason });
      this.restoreOrderStock(o);
      this.orderRejectOpen = false;
      this.persist();
      this.notify('Order ditolak dan stok dikembalikan');
    },
    confirmOrder(o) {
      if (!o || !o.id || o.status !== 'pending') { this.notify('Order belum disetujui Manager', 'error'); return; }
      o.status = 'already';
      if (!o.isSample && !o.dueDate) o.dueDate = shiftISO(todayISO(), 14);
      this.persist();
      this.notify('Order dikonfirmasi dan siap dikirim');
    },
    orderItemsTotal(order) { return (order.items || []).reduce((sum, i) => sum + i.price * i.qty * (1 - (i.discPercent || 0) / 100), 0); },
    itemTotal(item) { return item.price * item.qty * (1 - (item.discPercent || 0) / 100); },
    itemCountText(order) { return (order.items || []).reduce((sum, i) => sum + i.qty, 0) + ' item'; },

    /* ---------- ORDER LIST ---------- */
    orderSearch: '', orderStatus: '', orderPaymentFilter: '', orderListView: 'schedule', selectedOrderIds: [], orderBulk: false, bulkOrderIds: [], bulkConfirmMode: false,
    orderCustomerIds: [], orderCustomerOpen: false, orderCustomerSearch: '',
    orderDate: '', orderSales: '',
    get orderCustomerOptions() {
      const q = String(this.orderCustomerSearch || '').toLowerCase();
      return this.customers.filter(c =>
        !q || (c.name + ' ' + c.code + ' ' + (c.address || '') + ' ' + (c.sales || '')).toLowerCase().includes(q)
      );
    },
    get orderCustomerFilterLabel() {
      if (!this.orderCustomerIds.length) return 'Pelanggan';
      if (this.orderCustomerIds.length === 1) return this.customer(this.orderCustomerIds[0]).name || 'Pelanggan';
      return 'Pelanggan (' + this.orderCustomerIds.length + ')';
    },
    get orderSalesOptions() {
      const values = new Set();
      this.customers.forEach(c => { if (c.sales) values.add(c.sales); });
      this.orders.forEach(o => { if (o.sales) values.add(o.sales); });
      return [...values].sort();
    },
    toggleOrderCustomerFilter(id) {
      this.orderCustomerIds = this.orderCustomerIds.includes(id)
        ? this.orderCustomerIds.filter(x => x !== id)
        : [...this.orderCustomerIds, id];
    },
    selectAllOrderCustomers() {
      this.orderCustomerIds = [...new Set(this.orderCustomerOptions.map(c => c.id))];
    },
    clearOrderCustomers() {
      this.orderCustomerIds = [];
      this.orderCustomerSearch = '';
    },
    get bulkOrders() { return this.bulkOrderIds.map(id => this.order(id)).filter(order => order.id); },
    get bulkConfirmCandidates() { return this.bulkOrders.filter(order => order.status === 'pending'); },
    get bulkConfirmSkipped() { return this.bulkOrders.length - this.bulkConfirmCandidates.length; },
    get bulkConfirmReady() { return this.bulkConfirmCandidates.length > 0; },
    startBulkInvoice(mode = 'print') {
      if (!this.selectedOrderIds.length) {
        this.notify('Pilih minimal 1 order untuk dicetak', 'error');
        return;
      }
      this.bulkOrderIds = [...this.selectedOrderIds];
      this.bulkConfirmMode = mode === 'confirm';
      this.go('bulk-invoice');
    },
    askBulkConfirm() {
      const candidates = this.bulkConfirmCandidates;
      if (!candidates.length) {
        this.notify('Tidak ada order berstatus pending yang dapat dikonfirmasi', 'error');
        return;
      }
      const skipped = this.bulkConfirmSkipped;
      const message = candidates.length + ' order akan dikonfirmasi.'
        + (skipped > 0 ? ' ' + skipped + ' order lain dilewati karena sudah dikonfirmasi atau tidak dapat diproses.' : '');
      this.askConfirm('bulk-confirm', null, 'Konfirmasi order terpilih?', message, false, 'Konfirmasi');
    },
    commitBulkConfirm() {
      const confirmedIds = this.bulkConfirmCandidates.map(order => order.id);
      let changed = 0;
      this.bulkOrders.forEach(order => {
        if (order.status !== 'pending') return;
        order.status = 'already';
        if (!order.isSample) order.dueDate = order.dueDate || shiftISO(todayISO(), 14);
        changed += 1;
      });
      this.selectedOrderIds = this.selectedOrderIds.filter(id => !confirmedIds.includes(id));
      this.persist();
      this.notify(changed > 0 ? changed + ' order berhasil dikonfirmasi' : 'Tidak ada order yang dapat dikonfirmasi');
    },
    get filteredOrders() {
      const q = String(this.orderSearch || '').toLowerCase();
      return this.orders.filter(o => {
        const customer = this.customer(o.customerId);
        if (q && !(o.code + ' ' + (customer.name || '') + ' ' + (customer.address || '') + ' ' + (o.sales || '')).toLowerCase().includes(q)) return false;
        if (this.orderCustomerIds.length && !this.orderCustomerIds.includes(o.customerId)) return false;
        if (this.orderListView === 'schedule' && this.orderDate && (o.schedule || o.date) !== this.orderDate) return false;
        if (this.orderSales && o.sales !== this.orderSales) return false;
        if (this.orderStatus && o.status !== this.orderStatus) return false;
        if (this.orderPaymentFilter && o.paymentMethod !== this.orderPaymentFilter) return false;
        return true;
      });
    },
    toggleOrder(id) {
      this.selectedOrderIds = this.selectedOrderIds.includes(id)
        ? this.selectedOrderIds.filter(x => x !== id)
        : [...this.selectedOrderIds, id];
    },
    toggleAllOrders() {
      this.selectedOrderIds = this.selectedOrderIds.length === this.filteredOrders.length
        ? []
        : this.filteredOrders.map(o => o.id);
    },
    bulkConfirm() {
      let changed = 0;
      this.orders.forEach(o => {
        if (this.selectedOrderIds.includes(o.id) && o.status === 'pending') {
          o.status = 'already';
          if (!o.isSample) o.dueDate = o.dueDate || shiftISO(todayISO(), 14);
          changed += 1;
        }
      });
      this.selectedOrderIds = [];
      this.persist();
      this.notify(changed + ' order berhasil dikonfirmasi');
    },
    bulkDelete() {
      const targets = this.orders.filter(o => this.selectedOrderIds.includes(o.id) && ['pending','already'].includes(o.status));
      let skipped = this.selectedOrderIds.length - targets.length;
      targets.forEach(o => {
        const rec = this.receivables.find(r => r.orderId === o.id);
        if (rec && (Number(rec.cash) || 0) + (Number(rec.transfer) || 0) > 0) {
          skipped += 1;
          return;
        }
        this.restoreOrderStock(o);
        this.removeOrderReferences(o.id);
        this.orders = this.orders.filter(x => x.id !== o.id);
      });
      this.selectedOrderIds = [];
      this.persist();
      this.notify(skipped > 0 ? 'Order terpilih dihapus, ' + skipped + ' dilewati' : 'Order terpilih dihapus');
    },
    deleteOrder(o) {
      const rec = this.receivables.find(r => r.orderId === o.id);
      if (rec && (Number(rec.cash) || 0) + (Number(rec.transfer) || 0) > 0) {
        this.notify('Order sudah memiliki pembayaran, tidak dapat dihapus', 'error');
        return;
      }
      this.askConfirm('delete-order', o.id, 'Hapus order?', 'Order ' + o.code + ' akan dihapus. Stok produk akan dikembalikan.');
    },

    /* ---------- DELIVERY ---------- */
    deliverySearch: '', deliveryStatus: '',
    get filteredDeliveries() {
      const q = this.deliverySearch.toLowerCase();
      return this.deliveries.filter(d => {
        if (q && !d.code.toLowerCase().includes(q)) return false;
        if (this.deliveryStatus && d.status !== this.deliveryStatus) return false;
        return true;
      });
    },
    deliveryDraft: { orderIds:[], driver:'Budi Santoso', car:'L300 - DD 1234 AB', warehouseId:'wh1', start:todayISO(), end:shiftISO(todayISO(), 13) },
    deliveryPreviewOpen: false,
    get deliveryCandidates() {
      return this.orders.filter(o => ['already','holding','partial'].includes(o.status));
    },
    get selectedDeliveryOrders() { return this.deliveryDraft.orderIds.map(id => this.order(id)).filter(o => o.id); },
    get deliveryDraftTotal() { return this.selectedDeliveryOrders.reduce((sum, o) => sum + o.total, 0); },
    get canPreviewDelivery() { return this.deliveryDraft.orderIds.length > 0 && this.deliveryDraft.driver && this.deliveryDraft.car && this.deliveryDraft.warehouseId; },
    startDeliveryCreate() {
      this.deliveryDraft = { orderIds:[], driver:'Budi Santoso', car:'L300 - DD 1234 AB', warehouseId:'wh1', start:todayISO(), end:shiftISO(todayISO(), 13) };
      this.go('delivery-create');
    },
    toggleDeliveryOrder(id) {
      const ids = this.deliveryDraft.orderIds;
      this.deliveryDraft.orderIds = ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id];
    },
    openDeliveryPreview() {
      if (!this.canPreviewDelivery) { this.notify('Lengkapi periode, driver, armada, gudang, dan pilih order', 'error'); return; }
      this.deliveryPreviewOpen = true;
    },
    submitDelivery() {
      const id = 'd' + Date.now();
      const del = {
        id,
        code:this.nextCode('DO', this.deliveries),
        orderIds:[...this.deliveryDraft.orderIds],
        periodStart:this.deliveryDraft.start,
        periodEnd:this.deliveryDraft.end,
        date:todayISO(),
        driver:this.deliveryDraft.driver,
        car:this.deliveryDraft.car,
        warehouseId:this.deliveryDraft.warehouseId,
        status:'pending',
        total:this.deliveryDraftTotal,
        createdBy:this.currentUser
      };
      this.deliveries.unshift(del);
      del.orderIds.forEach(oid => {
        const order = this.order(oid);
        if (order && ['already','holding','partial'].includes(order.status)) order.status = 'shipping';
      });
      this.selectedDeliveryId = id;
      this.deliveryPreviewOpen = false;
      this.persist();
      this.notify('Surat jalan berhasil dibuat');
      this.go('delivery-invoice');
    },
    selectedDeliveryId: 'd1',
    get selectedDelivery() { return this.delivery(this.selectedDeliveryId) || this.deliveries[0] || {}; },
    deliveryOrders(d = null) { const data = d || this.selectedDelivery; return (data.orderIds || []).map(id => this.order(id)).filter(o => o.id); },
    deliveryTotal(d = null) { return this.deliveryOrders(d).reduce((sum, o) => sum + o.total, 0); },
    deliveryInvoiceRows(d = null) {
      const rows = [];
      this.deliveryOrders(d).forEach(order => (order.items || []).forEach(item => rows.push({ order, item })));
      return rows;
    },
    deliveryWarehouse(d) { return this.warehouseName(d.warehouseId); },
    startDeliveryCheck(d, readonly = false) {
      if (!d) return;
      this.selectedDeliveryId = d.id;
      this.deliveryReadOnly = readonly;
      this.checkRows = this.deliveryOrders(d).map(o => ({
        orderId:o.id, code:o.code, customerId:o.customerId, date:o.schedule || o.date, amount:this.orderPayableTotal(o),
        paymentMethod:o.paymentMethod || '',
        cash:0, transfer:0,
        transferAccountId:o.transferAccountId || (d.transferAccounts && d.transferAccounts[o.id]) || this.defaultBankAccountId
      }));
      this.page = readonly ? 'delivery-detail' : 'delivery-check';
      this.sessionPage = this.page;
      window.scrollTo({ top: 0 });
    },
    deliveryReadOnly: false,
    checkRows: [],
    receivableFor(row) { return Math.max(0, row.amount - (Number(row.cash) || 0) - (Number(row.transfer) || 0)); },
    submitDeliveryCheck() {
      const del = this.selectedDelivery;
      if (!del.id) return;
      if (del.status === 'success') { this.notify('Surat jalan ini sudah diselesaikan', 'error'); return; }
      const cashAccount = this.accountById(this.defaultCashAccountId);
      const receivableAccount = this.accountByCode('1-1300');
      const revenueAccount = this.accountByCode('4-1000');
      const taxAccount = this.accountByCode('2-1200');
      const cogsAccount = this.accountByCode('5-1000');
      const inventoryAccount = this.accountByCode('1-1400');
      const customerCreditAccount = this.accountByCode('2-1300');
      const journalIds = [];
      const transferAccounts = {};
      for (const row of this.checkRows) {
        const order = this.order(row.orderId);
        if (!order.id) continue;
        const amount = Math.max(0, (Number(order.total) || 0) - this.orderCreditOnDelivery(order));
        const cash = Math.max(0, Math.min(Number(row.cash) || 0, amount));
        const transfer = Math.max(0, Math.min(Number(row.transfer) || 0, amount - cash));
        const bankAccount = this.accountById(row.transferAccountId);
        if (cash > 0 && !cashAccount.id) { this.notify('Akun Kas belum tersedia', 'error'); return; }
        if (transfer > 0 && (!bankAccount.id || bankAccount.cashType !== 'bank' || !bankAccount.status)) { this.notify('Pilih akun bank tujuan transfer untuk ' + order.code, 'error'); return; }
      }
      let error = '';
      this.checkRows.forEach(row => {
        const order = this.order(row.orderId);
        if (!order.id) return;
        const grossAmount = Number(order.total) || 0;
        let creditApplied = this.orderCreditOnDelivery(order);
        if (creditApplied > 0 && !order.creditConsumed) {
          const creditCustomer = this.customer(order.customerId);
          creditCustomer.creditBalance = Math.max(0, (Number(creditCustomer.creditBalance) || 0) - creditApplied);
          creditCustomer.creditHistory = creditCustomer.creditHistory || [];
          creditCustomer.creditHistory.unshift({ action:'used', amount:creditApplied, date:todayISO(), orderId:order.id, orderCode:order.code, by:this.currentUser, note:'Potong saldo kredit order ' + order.code });
          order.creditApplied = creditApplied;
          order.creditConsumed = true;
        }
        const amount = Math.max(0, grossAmount - creditApplied);
        let cash = Math.max(0, Math.min(Number(row.cash) || 0, amount));
        let transfer = Math.max(0, Math.min(Number(row.transfer) || 0, amount - cash));
        const paid = cash + transfer;
        const unpaid = Math.max(0, amount - paid);
        const bankAccount = this.accountById(row.transferAccountId);
        if (cash > 0 && !cashAccount.id) error = 'Akun Kas belum tersedia';
        if (transfer > 0 && (!bankAccount.id || bankAccount.cashType !== 'bank' || !bankAccount.status)) error = 'Pilih akun bank tujuan transfer untuk ' + order.code;
        if (error) return;
        order.status = 'success';
        const settled = paid + creditApplied;
        order.payment = order.isSample ? 'paid' : (unpaid <= 0 ? 'paid' : (settled > 0 ? 'partial' : 'unpaid'));
        order.transferAccountId = transfer > 0 ? bankAccount.id : (order.transferAccountId || '');
        if (transfer > 0) transferAccounts[order.id] = bankAccount.id;
        if (!order.isSample) {
          let rec = this.receivables.find(r => r.orderId === order.id);
          if (!rec) {
            rec = {
              id:'rc' + Date.now() + Math.random().toString(16).slice(2),
              orderId:order.id,
              orderCode:order.code,
              customerId:order.customerId,
              sales:order.sales,
              schedule:order.schedule,
              due:order.dueDate || shiftISO(todayISO(), 14),
              total:amount,
              cash:0,
              transfer:0,
              unpaid:amount
            };
            this.receivables.unshift(rec);
          }
          rec.cash = (Number(rec.cash) || 0) + cash;
          rec.transfer = (Number(rec.transfer) || 0) + transfer;
          rec.total = amount;
          rec.creditApplied = creditApplied;
          rec.unpaid = Math.max(0, Number(rec.total) - rec.cash - rec.transfer);
          if (transfer > 0) rec.transferAccountId = bankAccount.id;
        }
        let saleJournal = null;
        if (!order.isSample && !order.saleJournalId && revenueAccount.id && grossAmount > 0) {
          const lines = [];
          if (cash > 0) lines.push({ accountId:cashAccount.id, debit:cash, credit:0, memo:'Kas penjualan ' + order.code });
          if (transfer > 0) lines.push({ accountId:bankAccount.id, debit:transfer, credit:0, memo:'Transfer penjualan ' + order.code });
          if (creditApplied > 0 && customerCreditAccount.id) lines.push({ accountId:customerCreditAccount.id, debit:creditApplied, credit:0, memo:'Saldo kredit order ' + order.code });
          if (unpaid > 0) lines.push({ accountId:receivableAccount.id, debit:unpaid, credit:0, memo:'Piutang penjualan ' + order.code });
          const orderTax = Number(order.tax) || 0;
          const orderDpp = Math.max(0, grossAmount - orderTax);
          if (orderTax > 0 && taxAccount.id) lines.push({ accountId:taxAccount.id, debit:0, credit:orderTax, memo:'PPN Keluaran ' + order.code });
          lines.push({ accountId:revenueAccount.id, debit:0, credit:orderDpp, memo:'Pendapatan penjualan ' + order.code });
          saleJournal = this.createSystemJournal({
            date:todayISO(),
            description:'Penjualan ' + order.code,
            source:'delivery-sale',
            sourceId:order.id,
            lines,
            by:this.currentUser,
            byRole:this.role
          });
          if (saleJournal) { order.saleJournalId = saleJournal.id; journalIds.push(saleJournal.id); }
        } else if (!order.isSample && order.saleJournalId && paid > 0 && receivableAccount.id && !order.deliverySettlementJournalId) {
          const lines = [];
          if (cash > 0) lines.push({ accountId:cashAccount.id, debit:cash, credit:0, memo:'Kas pembayaran ' + order.code });
          if (transfer > 0) lines.push({ accountId:bankAccount.id, debit:transfer, credit:0, memo:'Transfer pembayaran ' + order.code });
          lines.push({ accountId:receivableAccount.id, debit:0, credit:paid, memo:'Pelunasan piutang ' + order.code });
          saleJournal = this.createSystemJournal({
            date:todayISO(),
            description:'Penerimaan pembayaran ' + order.code,
            source:'delivery-settlement',
            sourceId:order.id,
            lines,
            by:this.currentUser,
            byRole:this.role
          });
          if (saleJournal) { order.deliverySettlementJournalId = saleJournal.id; journalIds.push(saleJournal.id); }
        }
        if (!order.cogsJournalId && cogsAccount.id && inventoryAccount.id) {
          const cogs = Number(order.costAtOrder) || this.orderCogs(order);
          if (cogs > 0) {
            const cogsJournal = this.createSystemJournal({
              date:todayISO(),
              description:'HPP ' + order.code,
              source:'delivery-cogs',
              sourceId:order.id,
              lines:[
                { accountId:cogsAccount.id, debit:cogs, credit:0, memo:'HPP penjualan ' + order.code },
                { accountId:inventoryAccount.id, debit:0, credit:cogs, memo:'Persediaan keluar ' + order.code }
              ],
              by:this.currentUser,
              byRole:this.role
            });
            if (cogsJournal) { order.cogsJournalId = cogsJournal.id; journalIds.push(cogsJournal.id); }
          }
        }
        if (paid > 0) {
          this.payments.unshift({
            id:'pm' + Date.now() + Math.random().toString(16).slice(2),
            orderId:order.id,
            orderCode:order.code,
            customerId:order.customerId,
            amount:paid,
            cash,
            transfer,
            cashAccountId:cash > 0 ? cashAccount.id : '',
            bankAccountId:transfer > 0 ? bankAccount.id : '',
            journalId:saleJournal ? saleJournal.id : (order.saleJournalId || ''),
            date:todayISO(),
            proof:'',
            by:this.currentUser
          });
        }
      });
      if (error) { this.notify(error, 'error'); return; }
      del.status = 'success';
      if (journalIds.length) del.journalIds = [...new Set([...(del.journalIds || []), ...journalIds])];
      if (Object.keys(transferAccounts).length) del.transferAccounts = { ...(del.transferAccounts || {}), ...transferAccounts };
      this.persist();
      this.notify('Surat jalan berhasil diselesaikan dan jurnal penjualan dibuat');
      this.go('deliveries');
    },
    removeOrderFromDelivery(o) {
      const del = this.selectedDelivery;
      if (!del.id || !(del.orderIds || []).includes(o.id)) return;
      del.orderIds = del.orderIds.filter(id => id !== o.id);
      del.total = del.orderIds.reduce((sum, id) => sum + Number(this.order(id).total || 0), 0);
      const order = this.order(o.id);
      if (order.status === 'shipping') order.status = 'already';
      this.persist();
      this.notify('Order ' + o.code + ' dikeluarkan dari surat jalan');
    },
    deleteDelivery(d) {
      this.askConfirm('delete-delivery', d.id, 'Hapus surat jalan?', 'Surat jalan ' + d.code + ' akan dihapus dan order kembali ke status siap kirim.');
    },
    openDeliveryInvoice(id) { this.selectedDeliveryId = id; this.go('delivery-invoice'); },

    /* ---------- RETURN ---------- */
    returnSearch: '', returnStatus: '',
    returnStatusBadge(status) {
      return {
        pending_approval:'badge-yellow',
        approved:'badge-blue',
        pickup:'badge-cyan',
        received:'badge-cyan',
        inspected:'badge-blue',
        waiting_replacement:'badge-purple',
        done:'badge-green',
        rejected:'badge-red',
        cancelled:'badge-stone',
        pending:'badge-blue',
        return:'badge-green',
        discard:'badge-red'
      }[status] || 'badge-slate';
    },
    returnStatusLabel(status) {
      return {
        pending_approval:'Menunggu Persetujuan',
        approved:'Disetujui',
        pickup:'Perlu Dijemput',
        received:'Menunggu Inspeksi',
        inspected:'Selesai Inspeksi',
        waiting_replacement:'Menunggu Pengganti',
        done:'Selesai',
        rejected:'Ditolak',
        cancelled:'Dibatalkan',
        pending:'Disetujui',
        return:'Selesai',
        discard:'Selesai'
      }[status] || status;
    },
    get filteredReturns() {
      const q = this.returnSearch.toLowerCase();
      return this.returns.filter(r => {
        const names = (r.items || []).map(item => item.name || this.productName(item.productId)).join(' ');
        const haystack = [r.code, r.name, names, this.customerName(r.customerId || this.order(r.orderId).customerId), r.reasonNote].join(' ').toLowerCase();
        if (q && !haystack.includes(q)) return false;
        if (this.returnStatus && r.status !== this.returnStatus) return false;
        return true;
      });
    },
    returnModalOpen: false,
    salesReturnSelectedId: null,
    salesReturnOrderOpen: false, salesReturnOrderSearch: '',
    salesReturnForm: {
      orderId:'', deliveryId:'', customerId:'', date:todayISO(), source:'after-delivery',
      reason:'damaged', reasonNote:'', batchNote:'', taxable:false, taxRate:0,
      resolution:'credit', items:[], notes:'', exceptionApproved:false
    },
    salesReturnInspectionOpen: false,
    salesReturnInspectionForm: { date:todayISO(), warehouseId:'wh1', lines:[] },
    salesReturnReplacementOpen: false,
    salesReturnReplacementForm: { date:todayISO(), warehouseId:'wh1', driver:'Budi Santoso', car:'L300 - DD 1234 AB', lines:[] },
    salesReturnReviewId: null,
    salesReturnReviewForm: { note:'', items:[] },
    returnPhotoPreview: { open:false, url:'' },
    selectedReturnShipmentId: null,
    returnShipmentEditOpen: false,
    returnShipmentEditForm: { driver:'', car:'', date:todayISO(), warehouseId:'wh1' },
    salesReturnRefundOpen: false,
    salesReturnRefundForm: { customerId:'', amount:0, cashAccountId:'acc1', date:todayISO(), note:'' },
    returnRejectOpen: false, returnRejectId: null, returnRejectReason: '',
    get salesReturnDoc() { return (this.returns || []).find(row => row.id === this.salesReturnSelectedId) || {}; },
    get salesReturnReviewDoc() { return (this.returns || []).find(row => row.id === this.salesReturnReviewId) || {}; },
    get selectedReturnShipment() { return (this.returnShipments || []).find(row => row.id === this.selectedReturnShipmentId) || {}; },
    get canReviewSalesReturn() { return this.role === 'Manager'; },
    get canReceiveSalesReturn() { return ['Admin','Manager','Developer'].includes(this.role); },
    get canIssueReturnShipment() { return ['Admin','Manager','Developer'].includes(this.role); },
    get canCreateSalesReturn() { return ['Sales','Admin','Manager','Supervisor','Developer'].includes(this.role); },
    get salesReturnOrder() { return this.order(this.salesReturnForm.orderId); },
    get salesReturnCustomer() { return this.customer(this.salesReturnForm.customerId || this.salesReturnOrder.customerId); },
    get salesReturnDays() {
      const order = this.salesReturnOrder;
      const delivery = (this.deliveries || []).find(row => (row.orderIds || []).includes(order.id));
      const start = delivery ? (delivery.periodEnd || delivery.periodStart) : (order.date || order.schedule);
      if (!start) return 0;
      const startDate = new Date(start + 'T00:00:00');
      const endDate = new Date((this.salesReturnForm.date || todayISO()) + 'T00:00:00');
      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) return 0;
      return Math.max(0, Math.floor((endDate - startDate) / 86400000));
    },
    get salesReturnLate() { return this.salesReturnDays > 14; },
    returnReasonLabel(reason) {
      return {
        wrong_item:'Salah kirim',
        damaged:'Barang rusak',
        packaging:'Kemasan rusak',
        expired:'Expired',
        wrong_delivery:'Salah alamat',
        other:'Lainnya'
      }[reason] || reason || '-';
    },
    returnResolutionLabel(resolution) {
      return { credit:'Ganti Biaya', replace:'Ganti Barang', refund:'Ganti Uang', stock_only:'Hanya Stok' }[resolution] || resolution || '-';
    },
    salesReturnResolutionSummary(row) {
      const set = new Set(((row && row.items) || []).map(item => item.resolution).filter(Boolean));
      if (set.size > 1) return 'Campuran';
      return this.returnResolutionLabel([...set][0] || (row && row.resolution) || 'credit');
    },
    get salesReturnOrderOptions() {
      return (this.orders || [])
        .filter(order => ['shipping','success','partial'].includes(order.status))
        .filter(order => (order.items || []).some(item => this.salesReturnMaxQty(order.id, item.productId) > 0));
    },
    get filteredSalesReturnOrderOptions() {
      const q = String(this.salesReturnOrderSearch || '').toLowerCase();
      return this.salesReturnOrderOptions.filter(order =>
        !q || (order.code + ' ' + this.customerName(order.customerId)).toLowerCase().includes(q)
      );
    },
    get salesReturnOrderLabel() {
      const order = this.salesReturnOrder;
      return order.id ? order.code + ' — ' + this.customerName(order.customerId) + ' — ' + this.rp(order.total) : 'Pilih order yang sudah dikirim';
    },
    selectSalesReturnOrder(order) {
      if (!order || !order.id) return;
      this.salesReturnForm.orderId = order.id;
      this.salesReturnOrderOpen = false;
      this.salesReturnOrderSearch = '';
      this.onSalesReturnOrderChange();
    },
    openSalesReturnCreateEmpty() {
      if (!this.canCreateSalesReturn) { this.notify('Role Anda tidak berhak membuat return', 'error'); return; }
      this.salesReturnOrderOpen = false;
      this.salesReturnOrderSearch = '';
      this.salesReturnSelectedId = null;
      this.salesReturnForm = {
        orderId:'', deliveryId:'', customerId:'', date:todayISO(), source:'manual',
        reason:'damaged', reasonNote:'', batchNote:'', taxable:false, taxRate:0,
        resolution:'credit', sampleReturn:false, items:[], notes:'', exceptionApproved:false
      };
      this.go('sales-return-create');
    },
    returnLineQty(line, qty) { return Math.max(0, qty !== undefined && qty !== null ? Number(qty) || 0 : Number(line.qty) || 0); },
    returnLineSubtotal(line, qty) { return Math.max(0, (Number(line.invoiceUnitPrice || line.netUnitPrice || 0)) * this.returnLineQty(line, qty)); },
    get salesReturnEffectiveTaxRate() { return Number(this.salesReturnForm.taxRate) || Number(this.taxSettings.ppnRate) || 11; },
    returnLineTax(line, qty, taxable, rate) {
      const isTaxable = taxable !== undefined ? !!taxable : !!this.salesReturnForm.taxable;
      if (!isTaxable) return 0;
      if ((line.resolution || 'credit') !== 'credit') return 0;
      const taxRate = Number(rate) || this.salesReturnEffectiveTaxRate;
      return Math.round(this.returnLineSubtotal(line, qty) * taxRate) / 100;
    },
    returnLineTotal(line, qty, taxable, rate) { return Math.max(0, this.returnLineSubtotal(line, qty) - this.returnLineTax(line, qty, taxable, rate)); },
    returnLineAmount(line) { return this.returnLineSubtotal(line); },
    calcReturnTotals(items, taxable, rate) {
      const lines = (items || []).filter(line => this.returnLineQty(line, line.qtyApproved !== undefined ? line.qtyApproved : line.qty) > 0);
      const subtotal = lines.reduce((sum, line) => sum + this.returnLineSubtotal(line, line.qtyApproved !== undefined ? line.qtyApproved : line.qty), 0);
      const credit = lines.filter(line => (line.resolution || 'credit') === 'credit').reduce((sum, line) => sum + this.returnLineSubtotal(line, line.qtyApproved !== undefined ? line.qtyApproved : line.qty), 0);
      const replace = lines.filter(line => line.resolution === 'replace').reduce((sum, line) => sum + this.returnLineSubtotal(line, line.qtyApproved !== undefined ? line.qtyApproved : line.qty), 0);
      const tax = lines.reduce((sum, line) => sum + this.returnLineTax(line, line.qtyApproved !== undefined ? line.qtyApproved : line.qty, taxable, rate), 0);
      const biaya = Math.max(0, credit - tax);
      return { subtotal, credit, replace, tax, biaya, total:biaya };
    },
    get salesReturnTotals() { return this.calcReturnTotals(this.salesReturnForm.items, this.salesReturnForm.taxable, this.salesReturnEffectiveTaxRate); },
    get salesReturnReviewTotals() {
      const doc = this.salesReturnReviewDoc;
      return this.calcReturnTotals(this.salesReturnReviewForm.items, doc.taxable, Number(doc.taxRate) || this.taxSettings.ppnRate || 11);
    },
    compressReturnPhoto(file) {
      return new Promise(resolve => {
        if (!file || !/^image\//.test(file.type)) { resolve(''); return; }
        const reader = new FileReader();
        reader.onload = () => {
          const image = new Image();
          image.onload = () => {
            const max = 900;
            const scale = Math.min(1, max / Math.max(image.width || 1, image.height || 1));
            const width = Math.max(1, Math.round((image.width || 1) * scale));
            const height = Math.max(1, Math.round((image.height || 1) * scale));
            const canvas = document.createElement('canvas');
            canvas.width = width; canvas.height = height;
            canvas.getContext('2d').drawImage(image, 0, 0, width, height);
            resolve(canvas.toDataURL('image/jpeg', 0.72));
          };
          image.onerror = () => resolve('');
          image.src = String(reader.result || '');
        };
        reader.onerror = () => resolve('');
        reader.readAsDataURL(file);
      });
    },
    async handleReturnPhotos(event, index) {
      const files = Array.from(event.target.files || []);
      const line = (this.salesReturnForm.items || [])[index];
      if (!line || !files.length) return;
      if (!Array.isArray(line.photos)) line.photos = [];
      for (const file of files) {
        const data = await this.compressReturnPhoto(file);
        if (data) line.photos.push(data);
      }
      event.target.value = '';
      this.notify(files.length + ' foto ditambahkan');
    },
    removeReturnPhoto(index, photoIndex) {
      const line = (this.salesReturnForm.items || [])[index];
      if (!line || !Array.isArray(line.photos)) return;
      line.photos.splice(photoIndex, 1);
    },
    openReturnPhoto(url) { this.returnPhotoPreview = { open:true, url }; },
    closeReturnPhoto() { this.returnPhotoPreview = { open:false, url:'' }; },
    salesReturnReturnedQty(orderId, productId) {
      return (this.returns || [])
        .filter(row => row.orderId === orderId && !['rejected','cancelled'].includes(row.status))
        .reduce((sum, row) => sum + (row.items || [])
          .filter(item => item.productId === productId)
          .reduce((lineSum, item) => lineSum + (Number(item.qty) || 0), 0), 0);
    },
    salesReturnMaxQty(orderId, productId) {
      const order = this.order(orderId);
      const item = (order.items || []).find(row => row.productId === productId);
      if (!item) return 0;
      return Math.max(0, (Number(item.qty) || 0) - this.salesReturnReturnedQty(orderId, productId));
    },
    buildSalesReturnItems(order, defaultResolution = 'credit') {
      const subtotal = Number(order.subtotal) || 0;
      const itemDiscount = Number(order.discount) || 0;
      const customPercent = Number(order.customDiscount) || 0;
      const customValue = order.dpp != null
        ? Math.max(0, subtotal - itemDiscount - (Number(order.dpp) || 0))
        : Math.max(0, (subtotal - itemDiscount) * customPercent / 100);
      const totalNet = Math.max(0, subtotal - itemDiscount);
      return (order.items || []).filter(item => item.productId).map(item => {
        const qty = Number(item.qty) || 0;
        const price = Number(item.price) || 0;
        const discPercent = Number(item.discPercent) || 0;
        const gross = price * qty;
        const net = gross - gross * discPercent / 100;
        const headerShare = totalNet > 0 ? net / totalNet * customValue : 0;
        const dppTotal = Math.max(0, net - headerShare);
        const maxQty = this.salesReturnMaxQty(order.id, item.productId);
        return {
          productId:item.productId,
          name:this.productName(item.productId),
          qty:0,
          deliveredQty:qty,
          alreadyReturned:qty - maxQty,
          maxQty,
          fullyReturned:maxQty <= 0,
          price,
          discPercent,
          netUnitPrice:qty > 0 ? dppTotal / qty : 0,
          resolution:order.isSample ? 'stock_only' : (defaultResolution || this.salesReturnForm.resolution || 'credit'),
          condition:'good',
          note:''
        };
      });
    },
    startSalesReturnCreate(orderOrId, source = 'after-delivery', deliveryId = '') {
      if (!this.canCreateSalesReturn) { this.notify('Role Anda tidak berhak membuat return', 'error'); return; }
      this.salesReturnOrderOpen = false;
      this.salesReturnOrderSearch = '';
      const order = typeof orderOrId === 'string' ? this.order(orderOrId) : orderOrId;
      if (!order || !order.id) { this.notify('Order tidak ditemukan', 'error'); return; }
      if (!['shipping','success','partial'].includes(order.status)) {
        this.notify('Return hanya untuk order yang sudah dikirim', 'error'); return;
      }
      const invoiceTaxRate = Number(order.taxRate) || 0;
      const fallbackTaxRate = Number(this.taxSettings.ppnRate) || 11;
      this.salesReturnSelectedId = null;
      this.salesReturnForm = {
        orderId:order.id,
        deliveryId:deliveryId || this.selectedDeliveryId || '',
        customerId:order.customerId,
        date:todayISO(),
        source,
        reason:'damaged',
        reasonNote:'',
        batchNote:'',
        taxable:order.isSample ? false : invoiceTaxRate > 0,
        taxRate:invoiceTaxRate || fallbackTaxRate,
        resolution:order.isSample ? 'stock_only' : 'credit',
        sampleReturn:!!order.isSample,
        items:this.buildSalesReturnItems(order, order.isSample ? 'stock_only' : 'credit'),
        notes:'',
        exceptionApproved:false
      };
      this.go('sales-return-create');
    },
    openReturn(order) {
      const source = ['delivery-check','delivery-detail'].includes(this.page) ? 'delivery-check' : 'after-delivery';
      return this.startSalesReturnCreate(order, source, this.selectedDeliveryId || '');
    },
    onSalesReturnOrderChange() {
      const order = this.salesReturnOrder;
      if (!order.id) { this.salesReturnForm.items = []; return; }
      this.salesReturnForm.customerId = order.customerId;
      const invoiceTaxRate = Number(order.taxRate) || 0;
      this.salesReturnForm.taxRate = invoiceTaxRate || Number(this.taxSettings.ppnRate) || 11;
      this.salesReturnForm.taxable = order.isSample ? false : invoiceTaxRate > 0;
      this.salesReturnForm.sampleReturn = !!order.isSample;
      this.salesReturnForm.resolution = order.isSample ? 'stock_only' : 'credit';
      this.salesReturnForm.items = this.buildSalesReturnItems(order, this.salesReturnForm.resolution);
    },
    saveSalesReturn() {
      const form = this.salesReturnForm;
      const order = this.salesReturnOrder;
      if (!order.id) { this.notify('Pilih order/invoice terlebih dahulu', 'error'); return; }
      const rows = (form.items || []).filter(row => Number(row.qty) > 0);
      if (!rows.length) { this.notify('Isi minimal 1 qty return', 'error'); return; }
      if (!String(form.reasonNote || '').trim()) { this.notify('Keterangan return wajib diisi', 'error'); return; }
      if (this.salesReturnLate && !['expired','damaged'].includes(form.reason) && !form.exceptionApproved) { this.notify('Return melewati batas 14 hari. Centang pengecualian yang disetujui Manager.', 'error'); return; }
      for (const row of rows) {
        const maxQty = this.salesReturnMaxQty(order.id, row.productId);
        if (Number(row.qty) > maxQty + 0.0001) { this.notify('Qty melebihi sisa untuk ' + row.name + '. Maksimal ' + this.fmt(maxQty), 'error'); return; }
        const allowedResolution = form.sampleReturn ? ['stock_only'] : ['credit','replace'];
        if (!allowedResolution.includes(row.resolution)) { this.notify('Pilih penyelesaian untuk ' + row.name, 'error'); return; }
      }
      const taxable = !!form.taxable;
      const taxRate = taxable ? this.salesReturnEffectiveTaxRate : 0;
      const items = rows.map(row => {
        const qty = Number(row.qty) || 0;
        const subtotal = Math.round(this.returnLineSubtotal(row, qty) * 100) / 100;
        const tax = (taxable && row.resolution === 'credit') ? Math.round(subtotal * taxRate) / 100 : 0;
        return {
          ...row,
          qty,
          qtySales:qty,
          qtyApproved:qty,
          qtyReceived:0,
          invoiceUnitPrice:Number(row.netUnitPrice) || 0,
          subtotalAmount:subtotal,
          taxAmount:tax,
          amount:Math.max(0, subtotal - tax),
          photos:Array.isArray(row.photos) ? [...row.photos] : [],
          resolution:form.sampleReturn ? 'stock_only' : row.resolution,
          condition:row.condition || 'good'
        };
      });
      const subtotalAmount = items.reduce((sum, row) => sum + row.subtotalAmount, 0);
      const taxAmount = items.reduce((sum, row) => sum + row.taxAmount, 0);
      const replaceAmount = items.filter(row => row.resolution === 'replace').reduce((sum, row) => sum + row.subtotalAmount, 0);
      const creditAmount = items.filter(row => row.resolution === 'credit').reduce((sum, row) => sum + row.subtotalAmount, 0);
      const potongTagihanAmount = Math.max(0, creditAmount - taxAmount);
      const biayaAmount = potongTagihanAmount;
      const totalAmount = subtotalAmount;
      const autoApprove = this.role === 'Manager';
      const doc = {
        id:'r' + Date.now(),
        code:this.nextCode('RTN', this.returns),
        orderId:order.id,
        deliveryId:form.deliveryId || '',
        customerId:order.customerId,
        date:form.date || todayISO(),
        source:form.source || 'after-delivery',
        reason:form.reason || 'other',
        reasonNote:String(form.reasonNote || '').trim(),
        batchNote:String(form.batchNote || '').trim(),
        taxable,
        taxRate,
        subtotalAmount,
        creditAmount,
        replaceAmount,
        taxAmount,
        potongTagihanAmount,
        biayaAmount,
        totalAmount,
        resolution:form.sampleReturn ? 'stock_only' : (form.resolution || 'credit'),
        sampleReturn:!!form.sampleReturn,
        items,
        status:autoApprove ? 'approved' : 'pending_approval',
        approvedBy:autoApprove ? this.currentUser : '',
        approvedAt:autoApprove ? todayISO() : '',
        rejectedBy:'',
        rejectedAt:'',
        rejectReason:'',
        receivedBy:'',
        receivedAt:'',
        warehouseId:'',
        inspection:null,
        repairs:[],
        lossValue:0,
        settlement:null,
        replacementSent:null,
        notes:form.notes || '',
        by:this.currentUser,
        history:[{ action:autoApprove ? 'approved' : 'submitted', by:this.currentUser, byRole:this.role, at:todayISO(), note:autoApprove ? 'Dibuat dan langsung disetujui Manager' : 'Return diajukan' }],
        createdAt:todayISO(),
        updatedAt:todayISO()
      };
      const first = items[0];
      doc.productId = first.productId;
      doc.name = first.name;
      doc.qty = items.reduce((sum, row) => sum + row.qty, 0);
      doc.price = totalAmount;
      doc.netPrice = subtotalAmount;
      doc.type = items.some(row => row.resolution === 'replace') ? 'change' : 'cut';
      doc.condition = first.condition;
      doc.action = doc.type === 'change' ? 'discard' : 'return';
      doc.description = doc.reasonNote;
      this.returns.unshift(doc);
      if (autoApprove) this.createReturnPickup(doc);
      this.salesReturnSelectedId = doc.id;
      this.returnModalOpen = false;
      this.persist();
      this.notify(autoApprove ? 'Return dibuat dan langsung disetujui Manager' : 'Return diajukan untuk persetujuan Manager');
      this.go('sales-return-detail');
    },
    returnItemQty(item, field = 'qtyApproved') {
      const value = item && item[field] !== undefined && item[field] !== null ? item[field] : (item && item.qty);
      return Math.max(0, Number(value) || 0);
    },
    syncReturnItem(item, qty, taxable, rate) {
      const base = Math.max(0, Number(qty) || 0);
      const subtotal = Math.round(this.returnLineSubtotal(item, base) * 100) / 100;
      const tax = (taxable && item.resolution === 'credit') ? Math.round(subtotal * (Number(rate) || 0) / 100) : 0;
      return { ...item, qty:base, qtyApproved:base, subtotalAmount:subtotal, taxAmount:tax, amount:Math.max(0, subtotal - tax) };
    },
    recalcReturnDoc(row) {
      if (!row) return;
      const rate = Number(row.taxRate) || 0;
      row.items = (row.items || []).map(item => this.syncReturnItem(item, this.returnItemQty(item, 'qtyApproved'), row.taxable, rate));
      row.subtotalAmount = row.items.reduce((sum, item) => sum + (Number(item.subtotalAmount) || 0), 0);
      row.taxAmount = row.items.reduce((sum, item) => sum + (Number(item.taxAmount) || 0), 0);
      row.creditAmount = row.items.filter(item => item.resolution === 'credit').reduce((sum, item) => sum + (Number(item.subtotalAmount) || 0), 0);
      row.replaceAmount = row.items.filter(item => item.resolution === 'replace').reduce((sum, item) => sum + (Number(item.subtotalAmount) || 0), 0);
      row.potongTagihanAmount = Math.max(0, row.creditAmount - row.taxAmount);
      row.biayaAmount = row.potongTagihanAmount;
      row.totalAmount = row.subtotalAmount;
      row.qty = row.items.reduce((sum, item) => sum + this.returnItemQty(item, 'qtyApproved'), 0);
    },
    recalcReturnAfterInspection(row) {
      if (!row) return;
      const rate = Number(row.taxRate) || 0;
      row.items = (row.items || []).map(item => {
        const approved = this.returnItemQty(item, 'qtyApproved');
        const received = Math.min(this.returnItemQty(item, 'qtyReceived'), approved);
        const financialQty = item.resolution === 'credit' ? received : approved;
        const subtotal = Math.round(this.returnLineSubtotal(item, financialQty) * 100) / 100;
        const tax = (row.taxable && item.resolution === 'credit') ? Math.round(subtotal * rate / 100) : 0;
        return { ...item, subtotalAmount:subtotal, taxAmount:tax, amount:Math.max(0, subtotal - tax) };
      });
      row.subtotalAmount = row.items.reduce((sum, item) => sum + (Number(item.subtotalAmount) || 0), 0);
      row.taxAmount = row.items.reduce((sum, item) => sum + (Number(item.taxAmount) || 0), 0);
      row.creditAmount = row.items.filter(item => item.resolution === 'credit').reduce((sum, item) => sum + (Number(item.subtotalAmount) || 0), 0);
      row.replaceAmount = row.items.filter(item => item.resolution === 'replace').reduce((sum, item) => sum + (Number(item.subtotalAmount) || 0), 0);
      row.potongTagihanAmount = Math.max(0, row.creditAmount - row.taxAmount);
      row.biayaAmount = row.potongTagihanAmount;
      row.totalAmount = row.subtotalAmount;
      row.qty = row.items.reduce((sum, item) => sum + this.returnItemQty(item, 'qtyApproved'), 0);
    },
    createReturnPickup(row) {
      if (!row || !row.id) return null;
      const existing = (this.returnShipments || []).find(ship => ship.returnId === row.id && ship.type === 'pickup');
      if (existing) { row.pickupId = existing.id; return existing; }
      const ship = {
        id:'rs' + Date.now() + Math.random().toString(16).slice(2),
        code:this.nextCode('SJR', this.returnShipments || []),
        type:'pickup',
        returnId:row.id,
        returnCode:row.code,
        orderId:row.orderId,
        customerId:row.customerId,
        date:todayISO(),
        driver:'Budi Santoso',
        car:'L300 - DD 1234 AB',
        warehouseId:row.warehouseId || 'wh1',
        status:'issued',
        lines:(row.items || []).filter(item => this.returnItemQty(item, 'qtyApproved') > 0).map(item => ({
          productId:item.productId,
          name:item.name || this.productName(item.productId),
          qty:this.returnItemQty(item, 'qtyApproved'),
          unit:this.product(item.productId).unit || '',
          resolution:item.resolution,
          condition:item.condition || 'good',
          note:item.note || ''
        })),
        createdBy:this.currentUser,
        createdAt:todayISO()
      };
      this.returnShipments = this.returnShipments || [];
      this.returnShipments.unshift(ship);
      row.pickupId = ship.id;
      row.status = 'pickup';
      row.history = row.history || [];
      row.history.push({ action:'pickup', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Surat jalan penjemputan ' + ship.code });
      return ship;
    },
    openReturnShipment(id) {
      const ship = (this.returnShipments || []).find(row => row.id === id);
      if (!ship) { this.notify('Surat jalan return tidak ditemukan', 'error'); return; }
      this.selectedReturnShipmentId = id;
      this.page = 'return-shipment';
    },
    openReturnShipmentEdit(ship) {
      if (!this.canIssueReturnShipment) { this.notify('Role Anda tidak berhak mengubah surat jalan', 'error'); return; }
      if (!ship || !ship.id) return;
      this.returnShipmentEditForm = { driver:ship.driver || '', car:ship.car || '', date:ship.date || todayISO(), warehouseId:ship.warehouseId || 'wh1' };
      this.selectedReturnShipmentId = ship.id;
      this.returnShipmentEditOpen = true;
    },
    saveReturnShipmentEdit() {
      const ship = (this.returnShipments || []).find(row => row.id === this.selectedReturnShipmentId);
      if (!ship) return;
      const form = this.returnShipmentEditForm;
      if (!String(form.driver || '').trim() || !String(form.car || '').trim()) { this.notify('Driver dan armada wajib diisi', 'error'); return; }
      ship.driver = String(form.driver).trim();
      ship.car = String(form.car).trim();
      ship.date = form.date || todayISO();
      ship.warehouseId = form.warehouseId || 'wh1';
      this.returnShipmentEditOpen = false;
      this.persist();
      this.notify('Surat jalan return diperbarui');
    },
    settleSalesReturn(row) {
      if (!row) return;
      if (row.settlement && row.settlement.journalId) return;
      const creditLines = (row.items || []).filter(item => item.resolution === 'credit' && Number(item.amount) > 0);
      if (!creditLines.length) {
        row.settlement = { type:'none', receivableApplied:0, creditAdded:0, journalId:'' };
        return;
      }
      const creditTotal = creditLines.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
      const receivable = (this.receivables || []).find(item => item.orderId === row.orderId);
      let applied = 0;
      if (receivable) {
        const unpaid = Math.max(0, Number(receivable.unpaid) || 0);
        applied = Math.min(unpaid, creditTotal);
        if (applied > 0) {
          receivable.total = Math.max(0, (Number(receivable.total) || 0) - applied);
          receivable.unpaid = Math.max(0, unpaid - applied);
        }
      }
      const creditAdded = Math.max(0, creditTotal - applied);
      if (creditAdded > 0) {
        const customer = this.customer(row.customerId);
        customer.creditBalance = (Number(customer.creditBalance) || 0) + creditAdded;
      }
      const revenueAccount = this.accountByCode('4-2100') || this.accountByCode('4-2000');
      const receivableAccount = this.accountByCode('1-1300');
      const creditAccount = this.accountByCode('2-1300');
      const lines = [];
      if (creditTotal > 0 && revenueAccount.id) lines.push({ accountId:revenueAccount.id, debit:creditTotal, credit:0, memo:'Retur penjualan ' + row.code });
      if (applied > 0 && receivableAccount.id) lines.push({ accountId:receivableAccount.id, debit:0, credit:applied, memo:'Kurangi piutang ' + row.code });
      if (creditAdded > 0 && creditAccount.id) lines.push({ accountId:creditAccount.id, debit:0, credit:creditAdded, memo:'Saldo kredit pelanggan ' + row.code });
      const journal = lines.length ? this.createSystemJournal({
        date:todayISO(),
        description:'Retur penjualan ' + row.code,
        source:'sales-return',
        sourceId:row.id,
        lines,
        by:this.currentUser,
        byRole:this.role
      }) : null;
      row.settlement = {
        type:applied > 0 && creditAdded > 0 ? 'mixed' : (creditAdded > 0 ? 'customer-credit' : 'receivable'),
        receivableApplied:applied,
        creditAdded,
        journalId:journal ? journal.id : ''
      };
      row.history = row.history || [];
      row.history.push({ action:'settled', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Piutang ' + this.rp(applied) + ' • Saldo kredit ' + this.rp(creditAdded) });
    },
    openSalesReturnReview(row) {
      if (!this.canReviewSalesReturn) { this.notify('Review return hanya dapat dilakukan Manager', 'error'); return; }
      if (!row || row.status !== 'pending_approval') { this.notify('Return ini tidak menunggu persetujuan', 'error'); return; }
      this.salesReturnReviewId = row.id;
      this.salesReturnSelectedId = row.id;
      this.salesReturnReviewForm = {
        note:'',
        items:(row.items || []).map(item => ({
          ...item,
          qtyApproved:this.returnItemQty(item, 'qtyApproved'),
          resolution:item.resolution || 'credit',
          photos:Array.isArray(item.photos) ? [...item.photos] : []
        }))
      };
      this.go('sales-return-review');
    },
    saveSalesReturnReview() {
      if (!this.canReviewSalesReturn) { this.notify('Review return hanya dapat dilakukan Manager', 'error'); return; }
      const row = this.salesReturnReviewDoc;
      if (!row.id) return;
      const items = this.salesReturnReviewForm.items || [];
      if (!items.some(item => Number(item.qtyApproved) > 0)) { this.notify('Isi minimal 1 qty return', 'error'); return; }
      for (const item of items) {
        const maxQty = Number(item.maxQty) || Number(item.deliveredQty) || 0;
        if (Number(item.qtyApproved) > maxQty + 0.0001) { this.notify('Qty melebihi sisa untuk ' + item.name, 'error'); return; }
        const allowedResolution = row.sampleReturn ? ['stock_only'] : ['credit','replace'];
        if (!allowedResolution.includes(item.resolution)) { this.notify('Pilih penyelesaian untuk ' + item.name, 'error'); return; }
      }
      row.items = items.map(item => ({ ...item, qty:Number(item.qtyApproved) || 0, qtyApproved:Number(item.qtyApproved) || 0 }));
      this.recalcReturnDoc(row);
      row.review = { by:this.currentUser, at:todayISO(), note:String(this.salesReturnReviewForm.note || '').trim() };
      row.approvedBy = this.currentUser;
      row.approvedAt = todayISO();
      row.status = 'approved';
      row.history = row.history || [];
      row.history.push({ action:'approved', by:this.currentUser, byRole:this.role, at:todayISO(), note:row.review.note || 'Disetujui Manager' });
      this.createReturnPickup(row);
      this.persist();
      this.notify('Return ' + row.code + ' disetujui');
      this.go('sales-return-detail');
    },
    approveReturn(row) {
      if (!this.canReviewSalesReturn) { this.notify('Approval return hanya dapat dilakukan oleh Manager', 'error'); return; }
      if (!row || row.status !== 'pending_approval') { this.notify('Return ini tidak menunggu persetujuan', 'error'); return; }
      this.openSalesReturnReview(row);
    },
    commitSalesReturnApproval(id) {
      const row = (this.returns || []).find(item => item.id === id);
      if (!row || !this.canApproveReturn || row.status !== 'pending_approval') return;
      this.recalcReturnDoc(row);
      row.status = 'approved';
      row.approvedBy = this.currentUser;
      row.approvedAt = todayISO();
      row.history = row.history || [];
      row.history.push({ action:'approved', by:this.currentUser, byRole:this.role, at:todayISO(), note:'' });
      this.createReturnPickup(row);
      this.persist();
      this.notify('Return ' + row.code + ' disetujui');
    },
    receiveSalesReturn(row) {
      if (!this.canReceiveSalesReturn) { this.notify('Role Anda tidak berhak memproses return', 'error'); return; }
      if (!row || !['approved','pickup','received'].includes(row.status)) { this.notify('Return harus disetujui sebelum diterima', 'error'); return; }
      this.openSalesReturnInspection(row);
    },
    openSalesReturnInspection(row) {
      if (!this.canReceiveSalesReturn) { this.notify('Role Anda tidak berhak melakukan inspeksi', 'error'); return; }
      if (!row || !['approved','pickup','received'].includes(row.status)) { this.notify('Return belum siap diinspeksi', 'error'); return; }
      const delivery = this.delivery(row.deliveryId);
      const pickup = (this.returnShipments || []).find(ship => ship.id === row.pickupId);
      this.salesReturnSelectedId = row.id;
      this.salesReturnInspectionForm = {
        date:todayISO(),
        warehouseId:(pickup && pickup.warehouseId) || row.warehouseId || delivery.warehouseId || 'wh1',
        lines:(row.items || []).map(item => {
          const approved = this.returnItemQty(item, 'qtyApproved');
          return {
            productId:item.productId,
            name:item.name || this.productName(item.productId),
            qtyApproved:approved,
            qtyReceived:approved,
            qtyRestock:0,
            restockCause:'',
            qtyReject:0,
            rejectCause:'',
            rejectReason:'',
            discrepancyNote:''
          };
        })
      };
      this.salesReturnInspectionOpen = true;
    },
    saveSalesReturnInspection() {
      if (!this.canReceiveSalesReturn) { this.notify('Role Anda tidak berhak melakukan inspeksi', 'error'); return; }
      const row = this.salesReturnDoc;
      if (!row.id) return;
      const lines = this.salesReturnInspectionForm.lines || [];
      for (const line of lines) {
        const received = Number(line.qtyReceived) || 0;
        const approved = Number(line.qtyApproved) || 0;
        if (received > approved + 0.0001) { this.notify('Qty diterima melebihi qty disetujui untuk ' + line.name, 'error'); return; }
        const allocated = (Number(line.qtyRestock) || 0) + (Number(line.qtyReject) || 0);
        if (Math.abs(allocated - received) > 0.0001) {
          this.notify('Kembali ke stock + reject harus sama dengan qty diterima untuk ' + line.name, 'error');
          return;
        }
      }
      lines.forEach(line => {
        const product = this.product(line.productId);
        if (!product.id) return;
        const restock = Number(line.qtyRestock) || 0;
        const reject = Number(line.qtyReject) || 0;
        if (restock > 0) {
          product.stock = (Number(product.stock) || 0) + restock;
          this.stockMovements.unshift({ id:'mv' + Date.now() + Math.random().toString(16).slice(2), date:this.salesReturnInspectionForm.date, productId:product.id, materialId:'', warehouseId:this.salesReturnInspectionForm.warehouseId, type:'return-restock', qty:restock, value:restock * (Number(product.cost) || 0), unitCost:Number(product.cost) || 0, refType:'sales-return', refId:row.id, refNumber:row.code, createdAt:todayISO() });
        }
        if (reject > 0) {
          const loss = reject * (Number(product.cost) || 0);
          row.lossValue = (Number(row.lossValue) || 0) + loss;
          this.stockMovements.unshift({ id:'mv' + Date.now() + Math.random().toString(16).slice(2), date:this.salesReturnInspectionForm.date, productId:product.id, materialId:'', warehouseId:this.salesReturnInspectionForm.warehouseId, type:'return-reject', qty:-reject, value:-loss, unitCost:Number(product.cost) || 0, refType:'sales-return', refId:row.id, refNumber:row.code, stockEffect:false, createdAt:todayISO(), note:line.rejectReason || '' });
        }
      });
      const lineMap = new Map(lines.map(line => [line.productId, line]));
      row.items = (row.items || []).map(item => {
        const line = lineMap.get(item.productId);
        if (!line) return item;
        return {
          ...item,
          qtyReceived:Number(line.qtyReceived) || 0,
          qtyRestock:Number(line.qtyRestock) || 0,
          restockCause:String(line.restockCause || '').trim(),
          qtyReject:Number(line.qtyReject) || 0,
          rejectCause:String(line.rejectCause || '').trim(),
          rejectReason:String(line.rejectReason || '').trim(),
          discrepancyNote:String(line.discrepancyNote || '').trim()
        };
      });
      row.warehouseId = this.salesReturnInspectionForm.warehouseId;
      row.receivedBy = this.currentUser;
      row.receivedAt = todayISO();
      row.inspection = { by:this.currentUser, at:this.salesReturnInspectionForm.date || todayISO(), warehouseId:this.salesReturnInspectionForm.warehouseId, lines:JSON.parse(JSON.stringify(lines)) };
      this.recalcReturnAfterInspection(row);
      this.settleSalesReturn(row);
      const needsReplacement = (row.items || []).some(item => item.resolution === 'replace' && this.returnItemQty(item, 'qtyApproved') > 0);
      row.status = needsReplacement ? 'waiting_replacement' : 'done';
      if (row.status === 'done') row.completedAt = todayISO();
      row.history = row.history || [];
      row.history.push({ action:'received', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Barang diterima dan diinspeksi' });
      if (row.lossValue > 0) row.history.push({ action:'inspected', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Kerugian reject ' + this.rp(row.lossValue) });
      const pickup = (this.returnShipments || []).find(ship => ship.id === row.pickupId);
      if (pickup) pickup.status = 'received';
      this.salesReturnInspectionOpen = false;
      this.persist();
      this.notify('Penerimaan dan inspeksi return disimpan');
    },
    openSalesReturnReplacement(row) {
      if (!this.canIssueReturnShipment) { this.notify('Role Anda tidak berhak menerbitkan surat jalan pengembalian', 'error'); return; }
      const lines = (row.items || []).filter(item => item.resolution === 'replace' && this.returnItemQty(item, 'qtyApproved') > 0);
      if (!lines.length) { this.notify('Return ini tidak memakai ganti barang', 'error'); return; }
      this.salesReturnSelectedId = row.id;
      this.salesReturnReplacementForm = {
        date:todayISO(),
        warehouseId:row.warehouseId || 'wh1',
        driver:'Budi Santoso',
        car:'L300 - DD 1234 AB',
        lines:lines.map(item => ({
          productId:item.productId,
          name:item.name || this.productName(item.productId),
          qty:this.returnItemQty(item, 'qtyApproved'),
          max:Number(this.product(item.productId).stock) || 0
        }))
      };
      this.salesReturnReplacementOpen = true;
    },
    saveSalesReturnReplacement() {
      if (!this.canIssueReturnShipment) { this.notify('Role Anda tidak berhak menerbitkan surat jalan pengembalian', 'error'); return; }
      const row = this.salesReturnDoc;
      if (!row.id) return;
      const form = this.salesReturnReplacementForm;
      const lines = form.lines || [];
      if (!String(form.driver || '').trim() || !String(form.car || '').trim()) { this.notify('Driver dan armada wajib diisi', 'error'); return; }
      for (const line of lines) {
        if ((Number(line.qty) || 0) > (Number(this.product(line.productId).stock) || 0) + 0.0001) {
          this.notify('Stok pengganti ' + line.name + ' tidak mencukupi', 'error');
          return;
        }
      }
      lines.forEach(line => {
        const product = this.product(line.productId);
        if (!product.id) return;
        const qty = Number(line.qty) || 0;
        if (qty <= 0) return;
        product.stock = Math.max(0, (Number(product.stock) || 0) - qty);
        this.stockMovements.unshift({ id:'mv' + Date.now() + Math.random().toString(16).slice(2), date:form.date, productId:product.id, materialId:'', warehouseId:form.warehouseId, type:'return-replacement', qty:-qty, value:-qty * (Number(product.cost) || 0), unitCost:Number(product.cost) || 0, refType:'sales-return', refId:row.id, refNumber:row.code, createdAt:todayISO() });
      });
      const ship = {
        id:'rs' + Date.now() + Math.random().toString(16).slice(2),
        code:this.nextCode('SJRB', this.returnShipments || []),
        type:'replacement',
        returnId:row.id,
        returnCode:row.code,
        orderId:row.orderId,
        customerId:row.customerId,
        date:form.date || todayISO(),
        driver:String(form.driver).trim(),
        car:String(form.car).trim(),
        warehouseId:form.warehouseId || 'wh1',
        status:'issued',
        lines:lines.map(line => ({
          productId:line.productId,
          name:line.name || this.productName(line.productId),
          qty:Number(line.qty) || 0,
          unit:this.product(line.productId).unit || '',
          note:''
        })),
        createdBy:this.currentUser,
        createdAt:todayISO()
      };
      this.returnShipments = this.returnShipments || [];
      this.returnShipments.unshift(ship);
      row.replacementShipmentId = ship.id;
      row.replacementSent = { at:todayISO(), by:this.currentUser, warehouseId:form.warehouseId, driver:ship.driver, car:ship.car, lines:JSON.parse(JSON.stringify(ship.lines)) };
      row.status = 'done';
      row.completedAt = todayISO();
      row.history = row.history || [];
      row.history.push({ action:'replacement', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Surat jalan pengembalian ' + ship.code });
      this.salesReturnReplacementOpen = false;
      this.persist();
      this.notify('Surat jalan pengembalian ' + ship.code + ' dibuat');
      this.openReturnShipment(ship.id);
    },
    finalizeSalesReturnIfReady(row) {
      if (!row || row.status !== 'waiting_replacement') return;
      if (!row.replacementSent) return;
      row.status = 'done';
      row.completedAt = todayISO();
      row.history = row.history || [];
      row.history.push({ action:'done', by:this.currentUser, byRole:this.role, at:todayISO(), note:'Return selesai' });
    },
    openCustomerCreditRefund(customer) {
      if (!this.canRefundCustomerCredit) { this.notify('Role Anda tidak berhak mengembalikan saldo kredit', 'error'); return; }
      if (!customer || !customer.id) { this.notify('Pelanggan tidak ditemukan', 'error'); return; }
      const available = this.customerAvailableCredit(customer.id);
      if (available <= 0) { this.notify('Tidak ada saldo kredit yang tersedia', 'error'); return; }
      this.salesReturnRefundForm = { customerId:customer.id, amount:available, cashAccountId:this.cashAccountOptions()[0]?.id || 'acc1', date:todayISO(), note:'' };
      this.salesReturnRefundOpen = true;
    },
    saveCustomerCreditRefund() {
      if (!this.canRefundCustomerCredit) { this.notify('Role Anda tidak berhak mengembalikan saldo kredit', 'error'); return; }
      const form = this.salesReturnRefundForm;
      const customer = this.customer(form.customerId);
      const amount = Math.max(0, Number(form.amount) || 0);
      const balance = this.customerAvailableCredit(customer.id);
      if (amount <= 0) { this.notify('Nominal refund harus lebih dari 0', 'error'); return; }
      if (amount > balance + 0.0001) { this.notify('Nominal melebihi saldo kredit yang tersedia', 'error'); return; }
      const cash = this.accountById(form.cashAccountId);
      if (!cash.id || !cash.isCashBank || !cash.status) { this.notify('Pilih akun Kas/Bank yang aktif', 'error'); return; }
      const creditAccount = this.accountByCode('2-1300');
      const journal = this.createSystemJournal({
        date:form.date || todayISO(),
        description:'Pengembalian saldo kredit ' + customer.name,
        source:'customer-credit-refund',
        sourceId:customer.id,
        lines:[
          { accountId:creditAccount.id, debit:amount, credit:0, memo:'Saldo kredit ' + customer.name },
          { accountId:cash.id, debit:0, credit:amount, memo:'Kas keluar refund' }
        ],
        by:this.currentUser,
        byRole:this.role
      });
      customer.creditBalance = Math.max(0, balance - amount);
      customer.creditHistory = customer.creditHistory || [];
      customer.creditHistory.unshift({ action:'refund', amount, date:form.date || todayISO(), by:this.currentUser, note:form.note || '', journalId:journal ? journal.id : '' });
      this.salesReturnRefundOpen = false;
      this.persist();
      this.notify('Saldo kredit ' + customer.name + ' dikembalikan');
    },
    openRejectReturn(row) {
      if (!this.canApproveReturn) { this.notify('Approval return hanya dapat dilakukan oleh Manager', 'error'); return; }
      this.returnRejectId = row.id;
      this.returnRejectReason = '';
      this.returnRejectOpen = true;
    },
    submitRejectReturn() {
      const row = this.returns.find(item => item.id === this.returnRejectId);
      if (!row) return;
      if (!String(this.returnRejectReason || '').trim()) { this.notify('Alasan penolakan wajib diisi', 'error'); return; }
      row.status = 'rejected';
      row.rejectedBy = this.currentUser;
      row.rejectedAt = todayISO();
      row.rejectReason = String(this.returnRejectReason).trim();
      row.history = row.history || [];
      row.history.push({ action:'rejected', by:this.currentUser, byRole:this.role, at:todayISO(), note:row.rejectReason });
      this.returnRejectOpen = false;
      this.salesReturnSelectedId = row.id;
      this.persist();
      if (this.page === 'sales-return-review') this.go('sales-return-detail');
      this.notify('Return barang ditolak');
    },
    deleteReturn(row) {
      if (!this.canProcessSalesReturn) { this.notify('Role Anda tidak berhak membatalkan return', 'error'); return; }
      if (!row || !['pending_approval','approved','rejected'].includes(row.status)) { this.notify('Return ini tidak dapat dibatalkan', 'error'); return; }
      this.askConfirm('cancel-sales-return', row.id, 'Batalkan return?', 'Return ' + row.code + ' akan dibatalkan.');
    },

    /* ---------- STOCK ---------- */
    stockTab: 'active', stockSearch: '',
    stockModalOpen: false, stockForm: { productId:'p1', warehouseId:'wh1', date:todayISO(), qty:10, description:'' },
    materialStockTab: 'active', materialStockItemType: '',
    materialSelisihTab: 'ringkasan',
    materialVarianceFrom: todayISO().slice(0, 8) + '01',
    materialVarianceTo: todayISO(),
    materialVarianceMaterial: '',
    materialVarianceSearch: '',
    materialVarianceOnlyDiff: true,
    materialVarianceIncludeDemo: false,
    materialVarianceProductIds: [],
    materialVarianceProductOpen: false,
    materialVarianceProductSearch: '',
    materialVarianceSelectedMaterial: '',
    materialOpnameModalOpen: false,
    materialOpnameForm: { materialId:'mat1', warehouseId:'wh1', date:todayISO(), qty:0, description:'' },
    toolSpendingPeriod: todayISO().slice(0, 7), toolSpendingSearch: '', toolSpendingCategory: '',
    toolSpendingModalOpen: false, toolSpendingEditId: null,
    toolSpendingForm: { date:todayISO(), materialId:'', warehouseId:'wh1', qty:1, category:'Operasional Produksi', note:'' },
    productionSearch: '', productionDateFrom: '', productionDateTo: '', productionProductFilter: '',
    productionModalOpen: false, productionEditId: null, productionCorrection: false,
    productionDetailOpen: false, productionSelectedId: null, productionDetailTab: 'summary',
    productionForm: { warehouseId:'wh1', productId:'', date:todayISO(), qty:1, description:'', materials:[], correctionReason:'' },
    opnameModalOpen: false, opnameForm: { productId:'p1', warehouseId:'wh1', date:todayISO(), qty:1, description:'' },
    get filteredStockProducts() {
      const q = this.stockSearch.toLowerCase();
      return this.products.filter(p => !q || (p.name + ' ' + p.code).toLowerCase().includes(q));
    },
    openStock() {
      this.stockForm = { productId:'p1', warehouseId:'wh1', date:todayISO(), qty:10, description:'' };
      this.stockModalOpen = true;
    },
    saveStock() {
      const prod = this.product(this.stockForm.productId);
      const qty = Number(this.stockForm.qty) || 0;
      if (!prod.id || qty <= 0) { this.notify('Pilih barang dan isi qty lebih dari 0', 'error'); return; }
      prod.stock = (Number(prod.stock) || 0) + qty;
      this.recordProductMovement({ productId:prod.id, date:this.stockForm.date || todayISO(), type:'adjustment', qty, refType:'stock-history', refId:this.stockForm.productId, refNumber:'', unitCost:Number(prod.cost) || 0, note:this.stockForm.description || 'Stock masuk' });
      this.stockHistory.unshift({
        id:'sh' + Date.now(),
        code:this.nextCode('AS', this.stockHistory),
        date:this.stockForm.date || todayISO(),
        warehouseId:this.stockForm.warehouseId,
        description:this.stockForm.description || 'Stock masuk',
        by:this.currentUser,
        items:[{ productId:prod.id, qty }]
      });
      this.stockModalOpen = false;
      this.persist();
      this.notify('Stock barang berhasil ditambahkan');
    },
    openOpname() {
      this.opnameForm = { productId:'p1', warehouseId:'wh1', date:todayISO(), qty:1, description:'' };
      this.opnameModalOpen = true;
    },
    openMaterialOpname() {
      this.materialOpnameForm = { materialId:'mat1', warehouseId:'wh1', date:todayISO(), qty:0, description:'' };
      this.materialOpnameModalOpen = true;
    },
    get productOpnames() { return this.opnames.filter(row => !row.materialId); },
    get materialOpnames() { return this.opnames.filter(row => !!row.materialId); },
    get filteredMaterialOpnames() {
      const q = this.materialStockSearch.toLowerCase();
      return this.materialOpnames.filter(row => {
        const material = this.material(row.materialId);
        if (this.materialStockWarehouse && row.warehouseId !== this.materialStockWarehouse) return false;
        if (q && !((material.code || '') + ' ' + (material.name || '') + ' ' + (row.code || '')).toLowerCase().includes(q)) return false;
        return true;
      });
    },
    isDemoProduction(production) {
      return !!production && (production.demo === true || String(production.description || '').toLowerCase().includes('skenario demo'));
    },
    get materialVarianceBaseProductions() {
      return (this.productions || [])
        .filter(production => production.status === 'posted')
        .filter(production => !this.materialVarianceFrom || String(production.date) >= this.materialVarianceFrom)
        .filter(production => !this.materialVarianceTo || String(production.date) <= this.materialVarianceTo)
        .filter(production => !this.materialStockWarehouse || production.warehouseId === this.materialStockWarehouse)
        .filter(production => this.materialVarianceIncludeDemo || !this.isDemoProduction(production));
    },
    get materialVarianceProductions() {
      return this.materialVarianceBaseProductions
        .filter(production => !this.materialVarianceProductIds.length || this.materialVarianceProductIds.includes(production.productId));
    },
    get materialVarianceDateInvalid() {
      return !!(this.materialVarianceFrom && this.materialVarianceTo && this.materialVarianceFrom > this.materialVarianceTo);
    },
    get materialVarianceProductOptions() {
      const q = String(this.materialVarianceProductSearch || '').toLowerCase();
      return (this.products || [])
        .filter(product => product.status)
        .filter(product => !q || (product.name + ' ' + product.code).toLowerCase().includes(q))
        .sort((a, b) => String(a.name).localeCompare(String(b.name)));
    },
    materialVarianceProductCount(productId) {
      return this.materialVarianceBaseProductions.filter(production => production.productId === productId).length;
    },
    get materialVarianceProductLabel() {
      const ids = this.materialVarianceProductIds || [];
      if (!ids.length) return 'Semua Produk';
      if (ids.length === 1) return this.productName(ids[0]);
      return 'Produk (' + ids.length + ')';
    },
    toggleMaterialVarianceProduct(productId) {
      this.materialVarianceProductIds = this.materialVarianceProductIds.includes(productId)
        ? this.materialVarianceProductIds.filter(id => id !== productId)
        : [...this.materialVarianceProductIds, productId];
      this.materialVarianceSelectedMaterial = '';
    },
    selectAllMaterialVarianceProducts() {
      this.materialVarianceProductIds = [...new Set(this.materialVarianceProductOptions.map(product => product.id))];
      this.materialVarianceSelectedMaterial = '';
    },
    clearMaterialVarianceProducts() {
      this.materialVarianceProductIds = [];
      this.materialVarianceProductSearch = '';
      this.materialVarianceSelectedMaterial = '';
    },
    resetMaterialVarianceFilters() {
      this.materialVarianceFrom = todayISO().slice(0, 8) + '01';
      this.materialVarianceTo = todayISO();
      this.materialVarianceMaterial = '';
      this.materialVarianceSearch = '';
      this.materialVarianceOnlyDiff = true;
      this.materialVarianceIncludeDemo = false;
      this.materialVarianceProductIds = [];
      this.materialVarianceProductSearch = '';
      this.materialVarianceSelectedMaterial = '';
      this.materialStockWarehouse = '';
    },
    get materialVarianceRows() {
      const q = String(this.materialVarianceSearch || '').toLowerCase();
      const rows = [];
      this.materialVarianceProductions.forEach(production => {
        (production.materials || []).forEach(materialRow => {
          if (!materialRow.materialId) return;
          const material = this.material(materialRow.materialId);
          if (!material.id) return;
          const standardQty = Number(materialRow.standardQty) || 0;
          const actualQty = Number(materialRow.qty) || 0;
          const varianceQty = actualQty - standardQty;
          if (this.materialVarianceOnlyDiff && Math.abs(varianceQty) < 0.0001) return;
          if (this.materialVarianceMaterial && materialRow.materialId !== this.materialVarianceMaterial) return;
          if (q && !((production.code || '') + ' ' + (production.description || '') + ' ' + this.productName(production.productId) + ' ' + (material.code || '') + ' ' + (material.name || '') + ' ' + (materialRow.note || '')).toLowerCase().includes(q)) return;
          const price = Number(materialRow.price) || this.materialBuyPrice(material);
          rows.push({
            id:production.id + '-' + materialRow.materialId,
            productionId:production.id,
            productionCode:production.code,
            date:production.date,
            productId:production.productId,
            productName:this.productName(production.productId),
            warehouseId:production.warehouseId,
            warehouseName:this.warehouseName(production.warehouseId),
            materialId:materialRow.materialId,
            materialCode:material.code || '-',
            materialName:material.name || '-',
            unit:material.unit || '',
            standardQty,
            actualQty,
            varianceQty,
            variancePct:standardQty > 0 ? (varianceQty / standardQty) * 100 : 0,
            price,
            varianceValue:varianceQty * price,
            note:materialRow.note || '',
            createdBy:production.createdBy || '',
            corrected:!!(production.updatedAt && production.createdAt && production.updatedAt !== production.createdAt),
            demo:this.isDemoProduction(production)
          });
        });
      });
      return rows.sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.productionCode).localeCompare(String(a.productionCode)) || String(a.materialCode).localeCompare(String(b.materialCode)));
    },
    get materialVarianceSummary() {
      const map = new Map();
      this.materialVarianceRows.forEach(row => {
        let summary = map.get(row.materialId);
        if (!summary) {
          summary = { materialId:row.materialId, code:row.materialCode, name:row.materialName, unit:row.unit, productionIds:new Set(), standardQty:0, actualQty:0, varianceQty:0, actualValue:0, varianceValue:0, lastDate:'' };
          map.set(row.materialId, summary);
        }
        summary.productionIds.add(row.productionId);
        summary.standardQty += row.standardQty;
        summary.actualQty += row.actualQty;
        summary.varianceQty += row.varianceQty;
        summary.actualValue += row.actualQty * row.price;
        summary.varianceValue += row.varianceValue;
        if (String(row.date) > summary.lastDate) summary.lastDate = row.date;
      });
      return [...map.values()]
        .map(summary => ({
          materialId:summary.materialId,
          code:summary.code,
          name:summary.name,
          unit:summary.unit,
          standardQty:summary.standardQty,
          actualQty:summary.actualQty,
          varianceQty:summary.varianceQty,
          varianceValue:summary.varianceValue,
          lastDate:summary.lastDate,
          productionCount:summary.productionIds.size,
          avgPrice:summary.actualQty > 0 ? summary.actualValue / summary.actualQty : 0,
          variancePct:summary.standardQty > 0 ? (summary.varianceQty / summary.standardQty) * 100 : 0
        }))
        .sort((a, b) => Math.abs(b.varianceValue) - Math.abs(a.varianceValue) || String(a.code).localeCompare(String(b.code)));
    },
    get materialVarianceSelectedMaterialRow() {
      return this.materialVarianceSummary.find(row => row.materialId === this.materialVarianceSelectedMaterial) || null;
    },
    get filteredMaterialVarianceDetail() {
      const selected = this.materialVarianceSelectedMaterialRow ? this.materialVarianceSelectedMaterial : '';
      return this.materialVarianceRows.filter(row => !selected || row.materialId === selected);
    },
    get materialVarianceDetailTotals() {
      return this.filteredMaterialVarianceDetail.reduce((totals, row) => {
        totals.standardQty += row.standardQty;
        totals.actualQty += row.actualQty;
        totals.varianceQty += row.varianceQty;
        totals.varianceValue += row.varianceValue;
        return totals;
      }, { standardQty:0, actualQty:0, varianceQty:0, varianceValue:0 });
    },
    get materialVarianceTotals() {
      const productionIds = new Set(this.materialVarianceRows.filter(row => Math.abs(row.varianceQty) > 0.0001).map(row => row.productionId));
      return {
        productions:this.materialVarianceProductions.length,
        productionsWithVariance:productionIds.size,
        materials:this.materialVarianceSummary.filter(row => Math.abs(row.varianceQty) > 0.0001).length,
        value:this.materialVarianceSummary.reduce((sum, row) => sum + row.varianceValue, 0)
      };
    },
    get materialOpnameWarehouseQty() {
      return this.materialStockAt(this.materialOpnameForm.materialId, this.materialOpnameForm.warehouseId);
    },
    saveMaterialOpname() {
      const form = this.materialOpnameForm;
      const material = this.material(form.materialId);
      const qty = Number(form.qty) || 0;
      if (!material.id || !form.warehouseId) { this.notify('Pilih barang dan gudang', 'error'); return; }
      if (qty === 0) { this.notify('Quantity penyesuaian tidak boleh 0', 'error'); return; }
      const currentQty = this.materialStockAt(material.id, form.warehouseId);
      if (currentQty + qty < 0) { this.notify('Penyesuaian melebihi stok yang ada (' + this.fmt(currentQty) + ' ' + (material.unit || '') + ')', 'error'); return; }
      const opname = {
        id:'op' + Date.now(),
        code:this.nextCode('OP', this.opnames),
        date:form.date || todayISO(),
        materialId:material.id,
        warehouseId:form.warehouseId,
        qty,
        unitCost:this.materialBuyPrice(material),
        description:form.description || 'Penyesuaian stok barang',
        by:this.currentUser,
        byRole:this.role,
        kind:'material'
      };
      material.stock = (Number(material.stock) || 0) + qty;
      material.stockValue = Math.max(0, (Number(material.stockValue) || 0) + qty * opname.unitCost);
      material.avgCost = material.stock > 0 ? material.stockValue / material.stock : opname.unitCost;
      this.stockMovements.unshift({
        id:'mv' + Date.now() + Math.random().toString(16).slice(2),
        date:opname.date,
        materialId:material.id,
        warehouseId:opname.warehouseId,
        type:'opname',
        qty,
        value:qty * opname.unitCost,
        unitCost:opname.unitCost,
        refType:'opname',
        refId:opname.id,
        refNumber:opname.code,
        createdAt:opname.date
      });
      this.opnames.unshift(opname);
      this.materialOpnameModalOpen = false;
      this.rebuildAllMaterialCosts();
      this.persist();
      this.notify('Stock opname barang berhasil disimpan');
    },
    saveOpname() {
      const prod = this.product(this.opnameForm.productId);
      const qty = Number(this.opnameForm.qty) || 0;
      if (!prod.id || qty === 0) { this.notify('Pilih barang dan isi qty selain 0', 'error'); return; }
      prod.stock = (Number(prod.stock) || 0) + qty;
      this.recordProductMovement({ productId:prod.id, date:this.opnameForm.date || todayISO(), type:'opname', qty, refType:'opname', refId:'', refNumber:'', unitCost:Number(prod.cost) || 0, note:this.opnameForm.description || 'Penyesuaian stok' });
      this.opnames.unshift({
        id:'op' + Date.now(),
        code:this.nextCode('OP', this.opnames),
        date:this.opnameForm.date || todayISO(),
        productId:prod.id,
        warehouseId:this.opnameForm.warehouseId,
        qty,
        description:this.opnameForm.description || 'Penyesuaian stok',
        by:this.currentUser
      });
      this.opnameModalOpen = false;
      this.persist();
      this.notify('Stock opname berhasil disimpan');
    },
    stockItemQty(item) { return item.qty; },
    deleteStockHistory(s) {
      if (s.refType === 'production') { this.notify('Riwayat produksi tidak dapat dihapus', 'error'); return; }
      this.askConfirm('delete-stock', s.id, 'Hapus riwayat stock?', 'Dokumen ' + s.code + ' akan dihapus.');
    },
    deleteOpname(o) { this.askConfirm('delete-opname', o.id, 'Hapus opname?', 'Dokumen ' + o.code + ' akan dihapus.'); },

    materialStockAt(materialId, warehouseId) {
      return this.stockMovements
        .filter(movement => movement.materialId === materialId && movement.warehouseId === warehouseId)
        .reduce((sum, movement) => sum + (Number(movement.qty) || 0), 0);
    },
    get productionProductOptions() { return this.products.filter(product => product.status); },
    get productionList() {
      const q = this.productionSearch.toLowerCase();
      return [...this.productions]
        .filter(production => {
          if (q && !(production.code + ' ' + this.productName(production.productId)).toLowerCase().includes(q)) return false;
          if (this.productionProductFilter && production.productId !== this.productionProductFilter) return false;
          if (this.productionDateFrom && production.date < this.productionDateFrom) return false;
          if (this.productionDateTo && production.date > this.productionDateTo) return false;
          return true;
        })
        .sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.code).localeCompare(String(a.code)));
    },
    get selectedProduction() {
      return this.productions.find(production => production.id === this.productionSelectedId) || this.productions[0] || {};
    },
    productionLogsFor(productionId) {
      return this.productionLogs
        .filter(log => log.productionId === productionId)
        .sort((a, b) => String(b.at).localeCompare(String(a.at)) || String(b.id).localeCompare(String(a.id)));
    },
    productionUnitPrice(materialId) {
      const material = this.material(materialId);
      return this.materialBuyPrice(material);
    },
    recipeQtyFor(productId, materialId) {
      const recipe = this.recipes.find(row => row.productId === productId && row.materialId === materialId);
      return Number(recipe?.qtyPerUnit) || 0;
    },
    productionRowsFromProduct(productId, qty) {
      return this.recipes
        .filter(recipe => recipe.productId === productId)
        .map(recipe => {
          const standard = (Number(recipe.qtyPerUnit) || 0) * (Number(qty) || 0);
          return {
            materialId:recipe.materialId,
            standardQty:standard,
            varianceQty:0,
            rejectQty:0,
            rejectValue:0,
            qty:standard,
            manual:false,
            fromRecipe:true,
            note:'',
            materialOpen:false,
            materialSearch:''
          };
        });
    },
    openProduction() {
      const product = this.productionProductOptions[0];
      this.productionEditId = null;
      this.productionCorrection = false;
      this.productionForm = {
        warehouseId:'wh1',
        productId:product ? product.id : '',
        date:todayISO(),
        qty:1,
        description:'',
        materials:product ? this.productionRowsFromProduct(product.id, 1) : [],
        correctionReason:''
      };
      this.go('production-create');
    },
    onProductionProductChange() {
      if (this.productionCorrection) return;
      this.productionForm.materials = this.productionRowsFromProduct(this.productionForm.productId, this.productionForm.qty);
    },
    onProductionQtyChange() {
      if (this.productionCorrection) return;
      const qty = Number(this.productionForm.qty) || 0;
      (this.productionForm.materials || []).forEach(row => {
        if (!row.fromRecipe) return;
        row.standardQty = this.recipeQtyFor(this.productionForm.productId, row.materialId) * qty;
        row.qty = Math.max(0, Number(row.standardQty) || 0) + (Number(row.varianceQty) || 0);
      });
    },
    productionMaterialOptions(index) {
      const row = (this.productionForm.materials || [])[index] || {};
      const selectedElsewhere = (this.productionForm.materials || [])
        .filter((item, itemIndex) => itemIndex !== index)
        .map(item => item.materialId)
        .filter(Boolean);
      const query = String(row.materialSearch || '').toLowerCase();
      return this.materials.filter(material => {
        if (!material.status) return false;
        if ((material.itemType || 'material') === 'tool') return false;
        if (selectedElsewhere.includes(material.id)) return false;
        if (!query) return true;
        return (material.code + ' ' + material.name + ' ' + material.unit).toLowerCase().includes(query);
      });
    },
    selectProductionMaterial(index, material) {
      const row = (this.productionForm.materials || [])[index];
      if (!row) return;
      row.materialId = material.id;
      row.materialOpen = false;
      row.materialSearch = '';
    },
    addProductionMaterial() {
      if (this.productionCorrection) return;
      this.productionForm.materials.push({
        materialId:'',
        standardQty:0,
        varianceQty:0,
        rejectQty:0,
        rejectValue:0,
        qty:0,
        manual:true,
        fromRecipe:false,
        note:'',
        materialOpen:true,
        materialSearch:''
      });
    },
    removeProductionMaterial(index) {
      if (this.productionCorrection) return;
      this.productionForm.materials.splice(index, 1);
    },
    setProductionVariance(index, value) {
      const row = this.productionForm.materials[index];
      if (!row) return;
      row.varianceQty = Number(value) || 0;
      row.qty = Math.max(0, (Number(row.standardQty) || 0) + row.varianceQty);
      row.manual = Math.abs(row.varianceQty) > 0.0001;
    },
    setProductionQty(index, value) {
      const row = this.productionForm.materials[index];
      if (!row) return;
      const qty = Math.max(0, Number(value) || 0);
      row.qty = qty;
      row.varianceQty = qty - (Number(row.standardQty) || 0);
      row.manual = Math.abs(row.varianceQty) > 0.0001;
    },
    resetProductionRow(index) {
      const row = this.productionForm.materials[index];
      if (!row || !row.fromRecipe) return;
      row.varianceQty = 0;
      row.qty = Number(row.standardQty) || 0;
      row.manual = false;
    },
    productionRowDifference(row) { return (Number(row.qty) || 0) - (Number(row.standardQty) || 0); },
    productionRowRejectQty(row) { return Math.max(0, this.productionRowDifference(row)); },
    productionRowRejectValue(row) { return this.productionRowRejectQty(row) * this.productionUnitPrice(row.materialId); },
    get productionRejectTotal() {
      return (this.productionForm.materials || []).reduce((sum, row) => sum + this.productionRowRejectValue(row), 0);
    },
    get productionRejectQtyTotal() {
      return (this.productionForm.materials || []).reduce((sum, row) => sum + this.productionRowRejectQty(row), 0);
    },
    productionRowAvailable(row) { return this.materialStockAt(row.materialId, this.productionForm.warehouseId); },
    productionRowCost(row) { return (Number(row.qty) || 0) * this.productionUnitPrice(row.materialId); },
    get productionTotalCost() {
      return (this.productionForm.materials || []).reduce((sum, row) => sum + this.productionRowCost(row), 0);
    },
    get productionCostPerUnit() {
      const qty = Number(this.productionForm.qty) || 0;
      return qty > 0 ? this.productionTotalCost / qty : 0;
    },
    get productionChangedRows() {
      return (this.productionForm.materials || []).filter(row =>
        row.materialId && (Math.abs(Number(row.varianceQty) || 0) > 0.0001 || (row.fromRecipe === false && Number(row.qty) > 0))
      ).length;
    },
    get productionHasShortage() {
      return (this.productionForm.materials || []).some(row => Number(row.qty) > this.productionRowAvailable(row) + 0.0001);
    },
    productionRowNeedsReason(row) {
      return Number(row.qty) !== Number(row.standardQty) || (row.fromRecipe === false && Number(row.qty) > 0);
    },
    productionValidationError() {
      const form = this.productionForm;
      const product = this.product(form.productId);
      if (!product.id || !product.status) return 'Pilih produk aktif';
      if (!form.warehouseId) return 'Gudang wajib dipilih';
      if (Number(form.qty) <= 0) return 'Hasil produksi harus lebih dari 0';
      if (this.productionCorrection && !String(form.correctionReason || '').trim()) return 'Alasan koreksi wajib diisi';
      const rows = (form.materials || []).filter(row => row.materialId);
      const usedRows = rows.filter(row => Number(row.qty) > 0);
      if (!usedRows.length) return 'Tambahkan minimal 1 bahan baku yang dipakai';
      const duplicates = rows.map(row => row.materialId).filter((id, index, list) => list.indexOf(id) !== index);
      if (duplicates.length) return 'Bahan baku tidak boleh dobel';
      for (const row of usedRows) {
        const material = this.material(row.materialId);
        if (!material.id || !material.status) return 'Bahan baku tidak aktif atau tidak ditemukan';
        const available = this.productionRowAvailable(row);
        if (Number(row.qty) > available + 0.0001) {
          return 'Stok ' + (material.name || 'bahan') + ' tidak mencukupi. Tersedia ' + this.fmt(available) + ' ' + (material.unit || '');
        }
      }
      if (this.productionCorrection) {
        const original = this.productions.find(item => item.id === this.productionEditId);
        if (!original) return 'Data produksi tidak ditemukan';
        const originalIds = (original.materials || []).map(row => row.materialId);
        const invalid = (form.materials || []).find(row => row.materialId && !originalIds.includes(row.materialId));
        if (invalid) return 'Koreksi tidak boleh menambah bahan baru';
        const productDelta = Number(form.qty) - (Number(original.qty) || 0);
        if (productDelta < 0 && (Number(product.stock) || 0) + productDelta < 0) {
          return 'Stok produk tidak mencukupi untuk koreksi hasil produksi';
        }
      }
      return null;
    },
    nextProductionCode(date) {
      const year = String(date || todayISO()).slice(0, 4);
      const prefix = 'PRD-' + year + '-';
      const max = this.productions.reduce((value, production) => {
        if (!String(production.code || '').startsWith(prefix)) return value;
        return Math.max(value, Number(String(production.code).slice(prefix.length)) || 0);
      }, 0);
      return prefix + String(max + 1).padStart(4, '0');
    },
    saveProduction(confirmed = false) {
      const error = this.productionValidationError();
      if (error) { this.notify(error, 'error'); return; }
      if (!confirmed) {
        this.askSave(
          'save-production',
          this.productionEditId,
          (this.productionCorrection ? 'Koreksi produksi akan disimpan. Stok akan disesuaikan sebesar selisih.' : 'Produksi akan disimpan. Stok produk bertambah dan stok bahan baku berkurang.') + ' ' + this.productName(this.productionForm.productId) + ' • ' + this.fmt(this.productionForm.qty) + ' ' + (this.product(this.productionForm.productId).unit || ''),
          'Simpan'
        );
        return;
      }
      if (this.productionCorrection) {
        this.commitProductionCorrection();
      } else {
        this.commitProductionCreate();
      }
    },
    commitProductionCreate() {
      const form = this.productionForm;
      const product = this.product(form.productId);
      const rows = (form.materials || [])
        .filter(row => Number(row.qty) > 0)
        .map(row => ({
          materialId:row.materialId,
          standardQty:Number(row.standardQty) || 0,
          varianceQty:(Number(row.qty) || 0) - (Number(row.standardQty) || 0),
          rejectQty:Math.max(0, (Number(row.qty) || 0) - (Number(row.standardQty) || 0)),
          rejectValue:Math.max(0, (Number(row.qty) || 0) - (Number(row.standardQty) || 0)) * this.productionUnitPrice(row.materialId),
          qty:Number(row.qty) || 0,
          price:this.productionUnitPrice(row.materialId),
          note:String(row.note || '').trim(),
          fromRecipe:row.fromRecipe !== false
        }));
      const code = this.nextProductionCode(form.date);
      const now = todayISO();
      const totalCost = rows.reduce((sum, row) => sum + row.qty * row.price, 0);
      const rejectTotalValue = rows.reduce((sum, row) => sum + (Number(row.rejectValue) || 0), 0);
      const rejectTotalQty = rows.reduce((sum, row) => sum + (Number(row.rejectQty) || 0), 0);
      const production = {
        id:'prd' + Date.now(),
        code,
        date:form.date || now,
        productId:product.id,
        warehouseId:form.warehouseId,
        qty:Number(form.qty) || 0,
        description:form.description || '',
        status:'posted',
        materials:rows,
        totalCost,
        rejectTotalQty,
        rejectTotalValue,
        costPerUnit:Number(form.qty) > 0 ? totalCost / Number(form.qty) : 0,
        createdBy:this.currentUser,
        createdById:this.currentUserId,
        createdByRole:this.role,
        createdAt:now,
        updatedAt:now
      };
      product.stock = (Number(product.stock) || 0) + production.qty;
      this.recordProductMovement({ productId:product.id, date:production.date, type:'production', qty:production.qty, refType:'production', refId:production.id, refNumber:code, unitCost:Number(product.cost) || 0 });
      this.stockHistory.unshift({
        id:'sh' + Date.now() + 'a',
        code,
        date:production.date,
        warehouseId:production.warehouseId,
        description:'Produksi (hasil) ' + code,
        by:this.currentUser,
        byRole:this.role,
        type:'production-result',
        refType:'production',
        refId:production.id,
        refNumber:code,
        items:[{ productId:product.id, qty:production.qty }]
      });
      const usageItems = [];
      rows.forEach(row => {
        const material = this.material(row.materialId);
        if (!material.id) return;
        material.stock = Math.max(0, (Number(material.stock) || 0) - row.qty);
        material.stockValue = Math.max(0, (Number(material.stockValue) || 0) - row.qty * row.price);
        material.avgCost = material.stock > 0 ? material.stockValue / material.stock : row.price;
        usageItems.push({ materialId:row.materialId, qty:-row.qty });
        this.stockMovements.unshift({
          id:'mv' + Date.now() + Math.random().toString(16).slice(2),
          date:production.date,
          materialId:row.materialId,
          warehouseId:production.warehouseId,
          type:'production-usage',
          qty:-row.qty,
          value:-(row.qty * row.price),
          unitCost:row.price,
          refType:'production',
          refId:production.id,
          refNumber:code,
          createdAt:now
        });
      });
      this.stockHistory.unshift({
        id:'sh' + Date.now() + 'b',
        code,
        date:production.date,
        warehouseId:production.warehouseId,
        description:'Produksi (pemakaian) ' + code,
        by:this.currentUser,
        byRole:this.role,
        type:'production-usage',
        refType:'production',
        refId:production.id,
        refNumber:code,
        items:usageItems
      });
      this.productions.unshift(production);
      this.productionLogs.unshift({
        id:'plog' + Date.now(),
        productionId:production.id,
        at:now,
        user:this.currentUser,
        role:this.role,
        action:'buat',
        detail:'Produksi ' + code + ' dibuat: ' + this.fmt(production.qty) + ' ' + (product.unit || '') + ', ' + rows.length + ' jenis bahan.',
        reason:''
      });
      this.productionEditId = null;
      this.productionSelectedId = production.id;
      this.stockTab = 'production';
      this.rebuildAllMaterialCosts();
      this.persist();
      this.notify('Produksi ' + code + ' berhasil disimpan');
      this.go('stock-product');
    },
    commitProductionCorrection() {
      const form = this.productionForm;
      const original = this.productions.find(item => item.id === this.productionEditId);
      if (!original) { this.notify('Data produksi tidak ditemukan', 'error'); return; }
      const product = this.product(original.productId);
      const oldQty = Number(original.qty) || 0;
      const newQty = Number(form.qty) || 0;
      const changes = [];
      const productDelta = newQty - oldQty;
      if (productDelta !== 0) {
        product.stock = Math.max(0, (Number(product.stock) || 0) + productDelta);
        this.recordProductMovement({ productId:product.id, date:todayISO(), type:'production', qty:productDelta, refType:'production', refId:original.id, refNumber:original.code, unitCost:Number(product.cost) || 0, note:'Koreksi produksi' });
        this.stockHistory.unshift({
          id:'sh' + Date.now() + 'c',
          code:original.code,
          date:todayISO(),
          warehouseId:original.warehouseId,
          description:'Koreksi Produksi ' + original.code,
          by:this.currentUser,
          byRole:this.role,
          type:'production-correction',
          refType:'production',
          refId:original.id,
          refNumber:original.code,
          items:[{ productId:product.id, qty:productDelta }]
        });
        changes.push('Hasil: ' + this.fmt(oldQty) + ' menjadi ' + this.fmt(newQty) + ' ' + (product.unit || ''));
      }
      (original.materials || []).forEach(materialRow => {
        const formRow = (form.materials || []).find(row => row.materialId === materialRow.materialId);
        if (!formRow) return;
        const material = this.material(materialRow.materialId);
        const oldUsed = Number(materialRow.qty) || 0;
        const newUsed = Number(formRow.qty) || 0;
        const delta = newUsed - oldUsed;
        const price = Number(materialRow.price) || this.productionUnitPrice(materialRow.materialId);
        if (delta !== 0) {
          material.stock = Math.max(0, (Number(material.stock) || 0) - delta);
          material.stockValue = Math.max(0, (Number(material.stockValue) || 0) - delta * price);
          material.avgCost = material.stock > 0 ? material.stockValue / material.stock : price;
          this.stockMovements.unshift({
            id:'mv' + Date.now() + Math.random().toString(16).slice(2),
            date:todayISO(),
            materialId:materialRow.materialId,
            warehouseId:original.warehouseId,
            type:'production-correction',
            qty:-delta,
            value:-(delta * price),
            unitCost:price,
            refType:'production',
            refId:original.id,
            refNumber:original.code,
            createdAt:todayISO()
          });
          changes.push((material.name || 'Bahan') + ': ' + this.fmt(oldUsed) + ' menjadi ' + this.fmt(newUsed) + ' ' + (material.unit || ''));
        }
        materialRow.qty = newUsed;
        materialRow.varianceQty = newUsed - (Number(materialRow.standardQty) || 0);
        materialRow.rejectQty = Math.max(0, materialRow.varianceQty);
        materialRow.rejectValue = materialRow.rejectQty * (Number(materialRow.price) || 0);
        materialRow.note = String(formRow.note || '').trim();
      });
      original.qty = newQty;
      original.materials = (original.materials || []).map(materialRow => ({ ...materialRow, price:Number(materialRow.price) || 0 }));
      original.totalCost = original.materials.reduce((sum, row) => sum + (Number(row.qty) || 0) * (Number(row.price) || 0), 0);
      original.rejectTotalQty = original.materials.reduce((sum, row) => sum + (Number(row.rejectQty) || 0), 0);
      original.rejectTotalValue = original.materials.reduce((sum, row) => sum + (Number(row.rejectValue) || 0), 0);
      original.costPerUnit = newQty > 0 ? original.totalCost / newQty : 0;
      original.updatedAt = todayISO();
      original.updatedBy = this.currentUser;
      original.updatedByRole = this.role;
      this.productionLogs.unshift({
        id:'plog' + Date.now(),
        productionId:original.id,
        at:todayISO(),
        user:this.currentUser,
        role:this.role,
        action:'koreksi',
        detail:changes.length ? changes.join('; ') : 'Tidak ada perubahan nilai',
        reason:String(form.correctionReason || '').trim()
      });
      this.productionCorrection = false;
      this.productionEditId = null;
      this.productionSelectedId = original.id;
      this.rebuildAllMaterialCosts();
      this.persist();
      this.notify('Koreksi produksi ' + original.code + ' berhasil disimpan');
      this.go('stock-product');
    },
    get canCorrectProduction() { return ['Admin','Manager','Developer'].includes(this.role); },
    viewProduction(production) {
      this.productionSelectedId = production.id;
      this.productionDetailTab = 'summary';
      this.productionDetailOpen = true;
    },
    openProductionByRef(refId) {
      const production = this.productions.find(item => item.id === refId);
      if (production) this.viewProduction(production);
    },
    openProductionCorrection(production) {
      if (!this.canCorrectProduction) { this.notify('Role Anda tidak berhak mengoreksi produksi', 'error'); return; }
      if (!production || production.status !== 'posted') { this.notify('Produksi ini tidak dapat dikoreksi', 'error'); return; }
      this.productionEditId = production.id;
      this.productionCorrection = true;
      this.productionForm = {
        warehouseId:production.warehouseId,
        productId:production.productId,
        date:production.date,
        qty:production.qty,
        description:production.description || '',
        correctionReason:'',
        materials:(production.materials || []).map(row => ({
          materialId:row.materialId,
          standardQty:Number(row.standardQty) || 0,
          varianceQty:Number(row.qty || 0) - (Number(row.standardQty) || 0),
          rejectQty:Number(row.rejectQty) || 0,
          rejectValue:Number(row.rejectValue) || 0,
          qty:Number(row.qty) || 0,
          manual:Number(row.qty) !== Number(row.standardQty),
          fromRecipe:row.fromRecipe !== false,
          note:row.note || '',
          materialOpen:false,
          materialSearch:''
        }))
      };
      this.productionDetailOpen = false;
      this.go('production-create');
    },
    productionChangedCount(production) {
      return (production.materials || []).filter(row => Number(row.qty) !== Number(row.standardQty) || row.fromRecipe === false).length;
    },
    productionDifferenceLabel(production) {
      const count = this.productionChangedCount(production);
      return count ? count + ' bahan berbeda' : 'Sesuai standar';
    },
    stockHistoryTypeLabel(type) {
      return {
        'production-result':'Produksi (hasil)',
        'production-usage':'Produksi (pemakaian)',
        'production-correction':'Koreksi Produksi',
        'tool-usage':'Overhead',
        'sale-bonus':'Sample Gratis'
      }[type] || 'Stock Masuk';
    },
    get toolMaterialOptions() {
      return (this.materials || []).filter(material => material.status && (material.itemType || 'material') === 'tool');
    },
    get filteredToolSpendings() {
      const q = String(this.toolSpendingSearch || '').toLowerCase();
      return (this.toolSpendings || []).filter(row => {
        if (this.toolSpendingPeriod && String(row.date || '').slice(0, 7) !== this.toolSpendingPeriod) return false;
        if (this.toolSpendingCategory && row.category !== this.toolSpendingCategory) return false;
        const material = this.material(row.materialId);
        if (q && !((row.code || '') + ' ' + (material.name || '') + ' ' + (row.note || '') + ' ' + (row.by || '')).toLowerCase().includes(q)) return false;
        return true;
      }).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    },
    toolSpendingPeriodTotal(period, category = '') {
      return (this.toolSpendings || [])
        .filter(row => String(row.date || '').slice(0, 7) === period && (!category || row.category === category))
        .reduce((sum, row) => sum + (Number(row.total) || 0), 0);
    },
    toolSpendingUnitCost(materialId) {
      const material = this.material(materialId);
      return Number(material.avgCost) || Number(material.purchasePrice) || 0;
    },
    toolSpendingFormTotal() {
      return Math.max(0, Number(this.toolSpendingForm.qty) || 0) * this.toolSpendingUnitCost(this.toolSpendingForm.materialId);
    },
    openToolSpending(row = null) {
      const firstTool = this.toolMaterialOptions[0];
      this.toolSpendingEditId = row ? row.id : null;
      this.toolSpendingForm = row ? {
        date:row.date, materialId:row.materialId, warehouseId:row.warehouseId,
        qty:row.qty, category:row.category || 'Operasional Produksi', note:row.note || ''
      } : {
        date:todayISO(), materialId:firstTool ? firstTool.id : '', warehouseId:'wh1',
        qty:1, category:'Operasional Produksi', note:''
      };
      this.toolSpendingModalOpen = true;
    },
    toolSpendingValidationError() {
      const form = this.toolSpendingForm;
      const material = this.material(form.materialId);
      if (!material.id || (material.itemType || 'material') !== 'tool') return 'Pilih alat yang aktif';
      if (!form.date) return 'Tanggal wajib diisi';
      if (!(Number(form.qty) > 0)) return 'Qty pemakaian harus lebih dari 0';
      const existing = this.toolSpendingEditId ? (this.toolSpendings || []).find(row => row.id === this.toolSpendingEditId) : null;
      const available = (Number(material.stock) || 0) + (existing && existing.materialId === material.id ? Number(existing.qty) || 0 : 0);
      if (Number(form.qty) > available + 0.0001) return 'Stok alat tidak mencukupi. Tersedia ' + this.fmt(available) + ' ' + (material.unit || '');
      return '';
    },
    saveToolSpending(confirmed = false) {
      const error = this.toolSpendingValidationError();
      if (error) { this.notify(error, 'error'); return; }
      if (!confirmed) {
        const material = this.material(this.toolSpendingForm.materialId);
        this.askSave('save-tool-spending', this.toolSpendingEditId, 'Overhead akan disimpan dan stok alat berkurang. ' + material.name + ' • ' + this.fmt(this.toolSpendingForm.qty) + ' ' + (material.unit || ''), 'Simpan');
        return;
      }
      this.commitToolSpending();
    },
    commitToolSpending() {
      const form = this.toolSpendingForm;
      const target = this.material(form.materialId);
      const qty = Math.max(0, Number(form.qty) || 0);
      const date = form.date || todayISO();
      const existing = this.toolSpendingEditId ? (this.toolSpendings || []).find(row => row.id === this.toolSpendingEditId) : null;
      if (existing) this.reverseToolSpending(existing);
      const material = this.material(target.id);
      const price = this.toolSpendingUnitCost(material.id);
      const total = qty * price;
      material.stock = Math.max(0, (Number(material.stock) || 0) - qty);
      material.stockValue = Math.max(0, (Number(material.stockValue) || 0) - total);
      material.avgCost = material.stock > 0 ? material.stockValue / material.stock : price;
      const id = existing ? existing.id : 'ts' + Date.now();
      const code = existing ? existing.code : docCode('TS', date, nextDocSeq(this.toolSpendings || [], 'TS', date));
      const record = {
        id, code, date,
        materialId:material.id,
        warehouseId:form.warehouseId,
        qty,
        price,
        total,
        category:form.category || 'Operasional Produksi',
        note:String(form.note || '').trim(),
        by:this.currentUser,
        byRole:this.role,
        createdAt:todayISO(),
        journalId:''
      };
      this.stockMovements.unshift({
        id:'mv' + Date.now() + Math.random().toString(16).slice(2),
        date,
        materialId:material.id,
        warehouseId:form.warehouseId,
        type:'tool-usage',
        qty:-qty,
        value:-total,
        unitCost:price,
        refType:'tool-spending',
        refId:id,
        refNumber:code,
        createdAt:todayISO()
      });
      this.stockHistory.unshift({
        id:'sh' + Date.now() + 't',
        code,
        date,
        warehouseId:form.warehouseId,
        description:'Pemakaian alat ' + material.name + (record.note ? ' — ' + record.note : ''),
        by:this.currentUser,
        byRole:this.role,
        type:'tool-usage',
        refType:'tool-spending',
        refId:id,
        refNumber:code,
        items:[{ materialId:material.id, qty:-qty }]
      });
      const debitAccount = this.accountByCode(record.category === 'Operasional Produksi' ? '5-1800' : '5-1100') || this.accountByCode('5-1100');
      const creditAccount = this.accountByCode('1-1600');
      if (debitAccount && creditAccount && total > 0) {
        const journal = this.createSystemJournal({
          date,
          description:'Pemakaian alat ' + material.name + ' (' + code + ')',
          source:'tool-spending',
          sourceId:id,
          lines:[
            { accountId:debitAccount.id, debit:total, credit:0, memo:'Pemakaian alat ' + material.name },
            { accountId:creditAccount.id, debit:0, credit:total, memo:'Pemakaian alat ' + material.name }
          ],
          by:this.currentUser,
          byRole:this.role
        });
        record.journalId = journal ? journal.id : '';
      }
      if (existing) {
        Object.assign(existing, record);
      } else {
        (this.toolSpendings = this.toolSpendings || []).unshift(record);
      }
      this.toolSpendingModalOpen = false;
      this.toolSpendingEditId = null;
      this.persist();
      this.notify('Overhead ' + code + ' berhasil disimpan');
    },
    reverseToolSpending(row) {
      if (!row) return;
      const material = this.material(row.materialId);
      if (material.id) {
        material.stock = (Number(material.stock) || 0) + (Number(row.qty) || 0);
        material.stockValue = (Number(material.stockValue) || 0) + (Number(row.total) || 0);
        material.avgCost = material.stock > 0 ? material.stockValue / material.stock : (Number(material.avgCost) || 0);
      }
      if (row.journalId) this.voidFinanceJournal(row.journalId, 'Revisi pemakaian alat ' + row.code);
      this.stockMovements = (this.stockMovements || []).filter(movement => movement.refId !== row.id);
      this.stockHistory = (this.stockHistory || []).filter(entry => entry.refId !== row.id);
    },
    deleteToolSpending(row) {
      this.askConfirm('delete-tool-spending', row.id, 'Hapus overhead?', 'Stok alat akan dikembalikan dan jurnal overhead ' + row.code + ' dibatalkan.');
    },
    deleteToolSpendingById(id) {
      const row = (this.toolSpendings || []).find(item => item.id === id);
      if (!row) return;
      this.reverseToolSpending(row);
      this.toolSpendings = this.toolSpendings.filter(item => item.id !== id);
      this.persist();
      this.notify('Overhead ' + row.code + ' dihapus');
    },
    materialMovementLabel(type) {
      return {
        receipt:'Penerimaan Barang',
        'purchase-return':'Return Pembelian',
        'purchase-return-void':'Pembatalan Return',
        'purchase-return-replacement':'Ganti Barang',
        'production-usage':'Produksi (pemakaian)',
        'production-correction':'Koreksi Produksi',
        'tool-usage':'Overhead',
        opname:'Stock Opname'
      }[type] || type;
    },
    get stockHistoryDisplayRows() {
      const groups = new Map();
      const rows = [];
      this.stockHistory.forEach(entry => {
        const isProduction = entry.refType === 'production' && ['production-result','production-usage'].includes(entry.type);
        if (!isProduction) { rows.push({ ...entry, displayType:'other' }); return; }
        let group = groups.get(entry.refId);
        if (!group) {
          const production = this.productions.find(item => item.id === entry.refId) || {};
          group = {
            id:'production-' + entry.refId,
            code:entry.code,
            date:production.date || entry.date,
            warehouseId:production.warehouseId || entry.warehouseId,
            description:production.description || '',
            by:production.createdBy || entry.by,
            byRole:production.createdByRole || entry.byRole,
            refId:entry.refId,
            refType:'production',
            type:'production',
            displayType:'production',
            materials:[],
            products:[]
          };
          groups.set(entry.refId, group);
          rows.push(group);
        }
        if (entry.type === 'production-result') {
          (entry.items || []).forEach(item => {
            if (item.productId) group.products.push({ productId:item.productId, qty:Number(item.qty) || 0 });
          });
        } else {
          (entry.items || []).forEach(item => {
            if (item.materialId) group.materials.push({ materialId:item.materialId, qty:Math.abs(Number(item.qty) || 0) });
          });
        }
      });
      return rows;
    },
    get filteredMaterialMovements() {
      const q = this.materialStockSearch.toLowerCase();
      return [...this.stockMovements]
        .filter(movement => {
          if (!movement.materialId) return false;
          const material = this.material(movement.materialId);
          if (this.materialStockWarehouse && movement.warehouseId !== this.materialStockWarehouse) return false;
          if (this.materialStockItemType && (material.itemType || 'material') !== this.materialStockItemType) return false;
          if (q && !(material.code + ' ' + material.name + ' ' + (movement.refNumber || '')).toLowerCase().includes(q)) return false;
          return true;
        })
        .sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    },

    /* ---------- FINANCE OPERASIONAL ---------- */
    financeTab: 'income', financeSearch: '',
    financeDateFrom: '', financeDateTo: '', financeRangeOpen: false, financeCalendarMonth: '', financeRangeHover: '',
    get financeRangeLabel() {
      if (this.financeDateFrom && this.financeDateTo) return this.dateShort(this.financeDateFrom) + ' - ' + this.dateShort(this.financeDateTo);
      if (this.financeDateFrom) return 'Dari ' + this.dateShort(this.financeDateFrom);
      if (this.financeDateTo) return 'Sampai ' + this.dateShort(this.financeDateTo);
      return 'Semua tanggal';
    },
    get financeCalendarMonths() {
      const base = this.financeCalendarMonth || this.rangeMonthKey(this.financeDateFrom || todayISO());
      return [base, this.rangeShiftMonth(base, 1)];
    },
    toggleFinanceRange() {
      this.financeRangeOpen = !this.financeRangeOpen;
      if (this.financeRangeOpen) {
        this.financeCalendarMonth = this.rangeMonthKey(this.financeDateFrom || todayISO());
        this.financeRangeHover = '';
      }
    },
    closeFinanceRange() {
      this.financeRangeOpen = false;
      this.financeRangeHover = '';
    },
    selectFinanceRangeDay(date) {
      if (!this.financeDateFrom || this.financeDateTo) {
        this.financeDateFrom = date;
        this.financeDateTo = '';
        this.financeRangeHover = '';
        return;
      }
      if (date < this.financeDateFrom) {
        this.financeDateTo = this.financeDateFrom;
        this.financeDateFrom = date;
      } else {
        this.financeDateTo = date;
      }
      this.financeRangeHover = '';
    },
    previewFinanceRangeDay(date) {
      if (this.financeDateFrom && !this.financeDateTo) this.financeRangeHover = date;
    },
    clearFinanceRangeHover() {
      this.financeRangeHover = '';
    },
    setFinanceRangePreset(kind) {
      const today = todayISO();
      if (kind === 'today') { this.financeDateFrom = today; this.financeDateTo = today; }
      if (kind === '7') { this.financeDateFrom = shiftISO(today, -6); this.financeDateTo = today; }
      if (kind === '30') { this.financeDateFrom = shiftISO(today, -29); this.financeDateTo = today; }
      if (kind === 'month') { this.financeDateFrom = today.slice(0, 8) + '01'; this.financeDateTo = today; }
      this.financeCalendarMonth = this.rangeMonthKey(this.financeDateFrom || today);
    },
    clearFinanceRange() {
      this.financeDateFrom = '';
      this.financeDateTo = '';
      this.financeRangeHover = '';
    },
    financeModalOpen: false, financeEditId: null,
    financeForm: { accountId:'', cashAccountId:'acc1', amount:0, date:todayISO(), description:'', proof:'' },
    financeAccountsFor(kind) {
      const type = kind === 'income' ? 'revenue' : 'expense';
      return this.accounts.filter(account => account.status && account.type === type && !account.isLocked).sort((a, b) => String(a.code).localeCompare(String(b.code)));
    },
    cashAccountOptions() {
      return this.accounts.filter(account => account.status && account.isCashBank).sort((a, b) => String(a.code).localeCompare(String(b.code)));
    },
    financeAccountName(id) {
      const account = this.accountById(id);
      return account.id ? account.code + ' — ' + account.name : '-';
    },
    get filteredIncomes() {
      const q = this.financeSearch.toLowerCase();
      return this.incomes.filter(item => {
        if (q && !(item.code + ' ' + item.description + ' ' + this.financeAccountName(item.accountId)).toLowerCase().includes(q)) return false;
        if (this.financeDateFrom && item.date < this.financeDateFrom) return false;
        if (this.financeDateTo && item.date > this.financeDateTo) return false;
        return true;
      });
    },
    get filteredExpenses() {
      const q = this.financeSearch.toLowerCase();
      return this.expenses.filter(item => {
        if (q && !(item.code + ' ' + item.description + ' ' + this.financeAccountName(item.accountId)).toLowerCase().includes(q)) return false;
        if (this.financeDateFrom && item.date < this.financeDateFrom) return false;
        if (this.financeDateTo && item.date > this.financeDateTo) return false;
        return true;
      });
    },
    get filteredFinance() { return this.financeTab === 'income' ? this.filteredIncomes : this.filteredExpenses; },
    openFinance(kind, item = null) {
      this.financeTab = kind;
      this.financeEditId = item ? item.id : null;
      const accountOptions = this.financeAccountsFor(kind);
      const cashOptions = this.cashAccountOptions();
      this.financeForm = item
        ? { accountId:item.accountId, cashAccountId:item.cashAccountId || 'acc1', amount:item.amount, date:item.date, description:item.description, proof:item.proof }
        : { accountId:accountOptions[0]?.id || '', cashAccountId:cashOptions[0]?.id || 'acc1', amount:0, date:todayISO(), description:'', proof:'' };
      this.financeModalOpen = true;
    },
    createFinanceJournal(item, kind) {
      const cash = this.accountById(item.cashAccountId);
      const account = this.accountById(item.accountId);
      if (!cash.id || !account.id) return '';
      const lines = kind === 'income'
        ? [
            { accountId:cash.id, debit:Number(item.amount) || 0, credit:0, memo:'Kas masuk' },
            { accountId:account.id, debit:0, credit:Number(item.amount) || 0, memo:item.description || '' }
          ]
        : [
            { accountId:account.id, debit:Number(item.amount) || 0, credit:0, memo:item.description || '' },
            { accountId:cash.id, debit:0, credit:Number(item.amount) || 0, memo:'Kas keluar' }
          ];
      const journal = this.createSystemJournal({
        date:item.date,
        description:item.description || (kind === 'income' ? 'Pendapatan lainnya' : 'Pengeluaran lainnya'),
        source:kind,
        sourceId:item.id,
        lines
      });
      return journal ? journal.id : '';
    },
    voidFinanceJournal(journalId, reason) {
      const journal = this.journals.find(item => item.id === journalId);
      if (!journal || journal.status !== 'posted') return;
      journal.status = 'void';
      journal.voidReason = reason || 'Revisi transaksi';
      journal.history = journal.history || [];
      journal.history.push({ action:'void', by:this.currentUser, byRole:this.role, at:todayISO(), note:reason || 'Revisi transaksi' });
    },
    saveFinance() {
      const list = this.financeTab === 'income' ? this.incomes : this.expenses;
      const prefix = this.financeTab === 'income' ? 'IC' : 'OC';
      const amount = Number(this.financeForm.amount) || 0;
      if (amount <= 0) { this.notify('Nominal harus lebih dari 0', 'error'); return; }
      const account = this.accountById(this.financeForm.accountId);
      const expectedType = this.financeTab === 'income' ? 'revenue' : 'expense';
      if (!account.id || account.type !== expectedType || !account.status) {
        this.notify(this.financeTab === 'income' ? 'Pilih akun pendapatan yang aktif' : 'Pilih akun beban yang aktif', 'error');
        return;
      }
      const cash = this.accountById(this.financeForm.cashAccountId);
      if (!cash.id || !cash.isCashBank || !cash.status) {
        this.notify('Pilih akun Kas/Bank yang aktif', 'error');
        return;
      }
      if (this.financeEditId) {
        const item = list.find(row => row.id === this.financeEditId);
        if (!item) { this.notify('Transaksi tidak ditemukan', 'error'); return; }
        if (item.journalId) this.voidFinanceJournal(item.journalId, 'Revisi transaksi');
        item.accountId = this.financeForm.accountId;
        item.cashAccountId = this.financeForm.cashAccountId;
        item.amount = amount;
        item.date = this.financeForm.date;
        item.description = this.financeForm.description;
        item.proof = this.financeForm.proof;
        item.journalId = this.createFinanceJournal(item, this.financeTab);
        this.notify('Transaksi berhasil diperbarui dan jurnal diperbarui');
      } else {
        const item = {
          id:'f' + Date.now(),
          code:this.nextCode(prefix, list),
          accountId:this.financeForm.accountId,
          cashAccountId:this.financeForm.cashAccountId,
          amount,
          date:this.financeForm.date,
          description:this.financeForm.description,
          proof:this.financeForm.proof,
          by:this.currentUser
        };
        item.journalId = this.createFinanceJournal(item, this.financeTab);
        list.unshift(item);
        this.notify('Transaksi berhasil ditambahkan dan jurnal dibuat');
      }
      this.financeModalOpen = false;
      this.persist();
    },

    /* ---------- PAYABLES / UTANG ---------- */
    payableTab: 'payables',
    payableSearch: '', payableStatus: '', payableSupplier: '', payableDateFrom: '', payableDateTo: '', payableRangeOpen: false,
    payableCalendarMonth: '', payableRangeHover: '',
    payableDetailOpen: false, payableSelectedId: null,
    payablePaymentOpen: false, payablePaymentId: null,
    payablePaymentForm: { date:todayISO(), cashAccountId:'acc1', amount:0, note:'', proof:'' },
    get payableRangeLabel() {
      if (this.payableDateFrom && this.payableDateTo) return this.dateShort(this.payableDateFrom) + ' - ' + this.dateShort(this.payableDateTo);
      if (this.payableDateFrom) return 'Dari ' + this.dateShort(this.payableDateFrom);
      if (this.payableDateTo) return 'Sampai ' + this.dateShort(this.payableDateTo);
      return 'Semua tanggal';
    },
    payableCalendarMonthKey(date) {
      return String(date || todayISO()).slice(0, 7);
    },
    shiftPayableCalendarMonth(key, delta) {
      const parts = String(key || this.payableCalendarMonthKey(todayISO())).split('-');
      const base = new Date(Number(parts[0]) || new Date().getFullYear(), (Number(parts[1]) || (new Date().getMonth() + 1)) - 1 + delta, 1);
      return base.getFullYear() + '-' + pad2(base.getMonth() + 1);
    },
    get payableCalendarMonths() {
      const base = this.payableCalendarMonth || this.payableCalendarMonthKey(this.payableDateFrom || todayISO());
      return [base, this.shiftPayableCalendarMonth(base, 1)];
    },
    payableCalendarLabel(key) {
      const parts = String(key || '').split('-');
      return (MONTH_LONG[(Number(parts[1]) || 1) - 1] || '') + ' ' + (parts[0] || '');
    },
    payableCalendarDays(key) {
      const parts = String(key || '').split('-');
      const year = Number(parts[0]) || new Date().getFullYear();
      const month = (Number(parts[1]) || (new Date().getMonth() + 1)) - 1;
      const first = new Date(year, month, 1);
      const start = new Date(year, month, 1 - first.getDay());
      const today = todayISO();
      const from = this.payableDateFrom;
      const to = this.payableDateTo;
      const hover = this.payableRangeHover;
      const previewEnd = from && !to && hover && hover > from ? hover : '';
      const rangeEnd = to || previewEnd;
      const days = [];
      for (let index = 0; index < 42; index += 1) {
        const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
        const iso = isoLocal(date);
        days.push({
          date: iso,
          day:date.getDate(),
          outside:date.getMonth() !== month,
          today:iso === today,
          inRange:!!(from && rangeEnd && iso >= from && iso <= rangeEnd),
          start:iso === from,
          end:iso === rangeEnd,
          preview:!!previewEnd && iso === previewEnd
        });
      }
      return days;
    },
    payableCalendarCellClass(day) {
      const classes = ['relative', 'flex', 'h-8', 'w-full', 'items-center', 'justify-center', 'text-[10px]', 'font-medium', 'transition-colors'];
      if (day.start || day.end) classes.push('rounded-lg', 'bg-slate-900', 'text-white');
      else if (day.inRange) classes.push('rounded-none', 'bg-slate-100', 'text-slate-700');
      else if (day.outside) classes.push('rounded-lg', 'text-slate-300');
      else classes.push('rounded-lg', 'text-slate-700');
      if (!day.start && !day.end && !day.inRange) classes.push('hover:bg-slate-100');
      if (day.today && !day.start && !day.end) classes.push('ring-1', 'ring-slate-300');
      if (day.preview) classes.push('ring-1', 'ring-slate-300');
      return classes.join(' ');
    },
    togglePayableRange() {
      this.payableRangeOpen = !this.payableRangeOpen;
      if (this.payableRangeOpen) {
        this.payableCalendarMonth = this.payableCalendarMonthKey(this.payableDateFrom || todayISO());
        this.payableRangeHover = '';
      }
    },
    closePayableRange() {
      this.payableRangeOpen = false;
      this.payableRangeHover = '';
    },
    previewPayableRangeDay(date) {
      if (this.payableDateFrom && !this.payableDateTo) this.payableRangeHover = date;
    },
    clearPayableRangeHover() {
      this.payableRangeHover = '';
    },
    selectPayableRangeDay(date) {
      if (!this.payableDateFrom || this.payableDateTo) {
        this.payableDateFrom = date;
        this.payableDateTo = '';
        this.payableRangeHover = '';
        return;
      }
      if (date < this.payableDateFrom) {
        this.payableDateTo = this.payableDateFrom;
        this.payableDateFrom = date;
      } else {
        this.payableDateTo = date;
      }
      this.payableRangeHover = '';
    },
    setPayableRangePreset(kind) {
      const today = todayISO();
      if (kind === 'today') { this.payableDateFrom = today; this.payableDateTo = today; }
      if (kind === '7') { this.payableDateFrom = shiftISO(today, -6); this.payableDateTo = today; }
      if (kind === '30') { this.payableDateFrom = shiftISO(today, -29); this.payableDateTo = today; }
      if (kind === 'month') { this.payableDateFrom = today.slice(0, 8) + '01'; this.payableDateTo = today; }
      this.payableCalendarMonth = this.payableCalendarMonthKey(this.payableDateFrom || today);
    },
    clearPayableRange() {
      this.payableDateFrom = '';
      this.payableDateTo = '';
      this.payableRangeHover = '';
    },
    rangeMonthKey(date) {
      return String(date || todayISO()).slice(0, 7);
    },
    rangeShiftMonth(key, delta) {
      const parts = String(key || this.rangeMonthKey(todayISO())).split('-');
      const base = new Date(Number(parts[0]) || new Date().getFullYear(), (Number(parts[1]) || (new Date().getMonth() + 1)) - 1 + delta, 1);
      return base.getFullYear() + '-' + pad2(base.getMonth() + 1);
    },
    rangeMonthLabel(key) {
      const parts = String(key || '').split('-');
      return (MONTH_LONG[(Number(parts[1]) || 1) - 1] || '') + ' ' + (parts[0] || '');
    },
    rangeDays(monthKey, from, to, hover) {
      const parts = String(monthKey || '').split('-');
      const year = Number(parts[0]) || new Date().getFullYear();
      const month = (Number(parts[1]) || (new Date().getMonth() + 1)) - 1;
      const first = new Date(year, month, 1);
      const start = new Date(year, month, 1 - first.getDay());
      const today = todayISO();
      const previewEnd = from && !to && hover && hover > from ? hover : '';
      const rangeEnd = to || previewEnd;
      const days = [];
      for (let index = 0; index < 42; index += 1) {
        const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
        const iso = isoLocal(date);
        days.push({
          date: iso,
          day:date.getDate(),
          outside:date.getMonth() !== month,
          today:iso === today,
          inRange:!!(from && rangeEnd && iso >= from && iso <= rangeEnd),
          start:iso === from,
          end:iso === rangeEnd,
          preview:!!previewEnd && iso === previewEnd
        });
      }
      return days;
    },
    rangeCellClass(day) {
      const classes = ['relative', 'flex', 'h-8', 'w-full', 'items-center', 'justify-center', 'text-[10px]', 'font-medium', 'transition-colors'];
      if (day.start || day.end) classes.push('rounded-lg', 'bg-slate-900', 'text-white');
      else if (day.inRange) classes.push('rounded-none', 'bg-slate-100', 'text-slate-700');
      else if (day.outside) classes.push('rounded-lg', 'text-slate-300');
      else classes.push('rounded-lg', 'text-slate-700');
      if (!day.start && !day.end && !day.inRange) classes.push('hover:bg-slate-100');
      if (day.today && !day.start && !day.end) classes.push('ring-1', 'ring-slate-300');
      if (day.preview) classes.push('ring-1', 'ring-slate-300');
      return classes.join(' ');
    },
    get filteredPayables() {
      const q = this.payableSearch.toLowerCase();
      return this.payables.filter(payable => {
        if (q && !(payable.code + ' ' + (payable.poCode || '') + ' ' + (payable.receiptCode || '') + ' ' + this.supplierName(payable.supplierId)).toLowerCase().includes(q)) return false;
        if (this.payableStatus && payable.status !== this.payableStatus) return false;
        if (this.payableSupplier && payable.supplierId !== this.payableSupplier) return false;
        if (this.payableDateFrom && payable.date < this.payableDateFrom) return false;
        if (this.payableDateTo && payable.date > this.payableDateTo) return false;
        return true;
      });
    },
    get selectedPayable() {
      return this.payables.find(payable => payable.id === this.payableSelectedId) || this.payables[0] || {};
    },
    get payablePayments() {
      return this.payables.flatMap(payable => (payable.payments || []).map(payment => ({
        ...payment,
        payableId:payable.id,
        payableCode:payable.code,
        supplierId:payable.supplierId,
        poCode:payable.poCode
      })));
    },
    get payableUnpaidTotal() {
      return this.payables.reduce((sum, payable) => sum + (Number(payable.unpaid) || 0), 0);
    },
    get payablePaidTotal() {
      return this.payables.reduce((sum, payable) => sum + (Number(payable.paid) || 0), 0);
    },
    get payableTotalValue() {
      return this.payables.reduce((sum, payable) => sum + (Number(payable.total) || 0), 0);
    },
    payableStatusBadge(status) {
      return { unpaid:'badge-red', partial:'badge-yellow', paid:'badge-green' }[status] || 'badge-slate';
    },
    payableStatusLabel(status) {
      return { unpaid:'Belum dibayar', partial:'Dibayar sebagian', paid:'Lunas' }[status] || status;
    },
    payableTransactions(payable) {
      if (!payable || !payable.id) return [];
      const rows = (payable.payments || []).map(payment => ({
        type:'Pembayaran Utang',
        badge:'badge-green',
        code:payment.code,
        date:payment.date,
        amount:Number(payment.amount) || 0,
        account:payment.cashAccountName || this.accountName(payment.cashAccountId),
        journalId:payment.journalId,
        by:payment.by,
        byRole:payment.byRole
      }));
      (this.purchaseReturns || []).forEach(pr => {
        if (pr.status !== 'posted') return;
        const adjustment = (pr.apAdjustments || []).find(row => row.payableId === payable.id);
        if (!adjustment) return;
        const posting = (pr.history || []).find(entry => ['approved','posted'].includes(entry.action)) || {};
        rows.push({
          type:'Potongan Return',
          badge:'badge-amber',
          code:pr.code,
          date:pr.date,
          amount:-(Number(adjustment.amount) || 0),
          account:'-',
          journalId:pr.journalId,
          by:posting.by || pr.approvedBy || pr.createdBy,
          byRole:posting.byRole || 'Manager',
          noteFollow:pr.code
        });
      });
      return rows.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    },
    viewPayable(payable) {
      this.payableSelectedId = payable.id;
      this.payableDetailOpen = true;
    },
    openPayablePayment(payable) {
      if (!payable || payable.status === 'paid' || Number(payable.unpaid) <= 0) {
        this.notify('Utang ini sudah lunas', 'error');
        return;
      }
      this.payableDetailOpen = false;
      this.payablePaymentId = payable.id;
      this.payablePaymentForm = {
        date:todayISO(),
        cashAccountId:this.cashAccountOptions()[0]?.id || 'acc1',
        amount:Number(payable.unpaid) || 0,
        note:'',
        proof:''
      };
      this.payablePaymentOpen = true;
    },
    savePayablePayment(confirmed = false) {
      const payable = this.payables.find(item => item.id === this.payablePaymentId);
      if (!payable) { this.notify('Utang tidak ditemukan', 'error'); return; }
      const amount = Number(this.payablePaymentForm.amount) || 0;
      const unpaid = Number(payable.unpaid) || 0;
      if (!this.payablePaymentForm.date) { this.notify('Tanggal pembayaran wajib diisi', 'error'); return; }
      if (amount <= 0) { this.notify('Nominal pembayaran harus lebih dari 0', 'error'); return; }
      if (amount > unpaid + 0.0001) { this.notify('Nominal melebihi sisa utang ' + this.rp(unpaid), 'error'); return; }
      const cash = this.accountById(this.payablePaymentForm.cashAccountId);
      if (!cash.id || !cash.isCashBank || !cash.status) { this.notify('Pilih akun Kas/Bank yang aktif', 'error'); return; }
      if (!confirmed) {
        this.askSave('save-payable-payment', payable.id, 'Pembayaran utang ' + payable.code + ' sebesar ' + this.rp(amount) + ' akan disimpan dan jurnal dibuat otomatis.', 'Simpan');
        return;
      }
      const date = this.payablePaymentForm.date;
      const code = docCode('PP', date, nextDocSeq(this.payablePayments, 'PP', date));
      const paymentId = 'pp' + Date.now();
      const journal = this.createSystemJournal({
        date,
        description:'Pembayaran utang ' + payable.code,
        source:'payable-payment',
        sourceId:paymentId,
        lines:[
          { accountId:'acc7', debit:amount, credit:0, memo:'Pelunasan utang ' + payable.code },
          { accountId:cash.id, debit:0, credit:amount, memo:'Kas keluar ' + code }
        ]
      });
      const payment = {
        id:paymentId,
        code,
        date,
        amount,
        cashAccountId:cash.id,
        cashAccountName:cash.name,
        note:this.payablePaymentForm.note || '',
        proof:this.payablePaymentForm.proof || '',
        journalId:journal ? journal.id : '',
        by:this.currentUser,
        byRole:this.role,
        createdAt:todayISO()
      };
      payable.payments = payable.payments || [];
      payable.payments.unshift(payment);
      payable.paid = (Number(payable.paid) || 0) + amount;
      payable.unpaid = Math.max(0, unpaid - amount);
      payable.status = payable.unpaid <= 0 ? 'paid' : 'partial';
      payable.history = payable.history || [];
      payable.history.push({ action:'payment', by:this.currentUser, byRole:this.role, at:todayISO(), note:code });
      this.payablePaymentOpen = false;
      this.persist();
      this.notify('Pembayaran utang ' + code + ' berhasil disimpan');
    },

    /* ---------- SUPPLIER RECEIVABLES ---------- */
    ensureSupplierClearingAccount() {
      if ((this.accounts || []).some(account => account.code === '1-1550')) return false;
      this.accounts.push({
        id:'acc33', code:'1-1550', name:'Barang Ganti Supplier', type:'asset', normalBalance:'debit',
        parentId:null, isCashBank:false, isSystem:true, isLocked:true, status:true,
        description:'Clearing stok barang ganti supplier (bukan piutang)'
      });
      return true;
    },
    supplierClearingAccount() {
      return this.accountByCode('1-1550') || {};
    },
    ensurePurchaseReturnClearing() {
      const clearing = this.supplierClearingAccount();
      const piutang = this.accountByCode('1-1500');
      if (!clearing.id || !piutang.id) return;
      (this.purchaseReturns || []).forEach(pr => {
        if (pr.status !== 'posted') return;
        const returnJournal = (this.journals || []).find(journal => journal.id === pr.journalId);
        if (returnJournal) {
          (returnJournal.lines || []).forEach(line => {
            if (line.accountId === piutang.id && Number(line.debit) > 0 && /klaim ganti barang/i.test(String(line.memo || ''))) {
              line.accountId = clearing.id;
            }
          });
        }
        const receiptJournalIds = [...(pr.replacementJournalIds || []), pr.replacementJournalId].filter(Boolean);
        receiptJournalIds.forEach(id => {
          const journal = (this.journals || []).find(row => row.id === id);
          if (!journal) return;
          (journal.lines || []).forEach(line => {
            if (line.accountId === piutang.id && Number(line.credit) > 0) line.accountId = clearing.id;
          });
        });
      });
    },
    ensureSupplierReceivables() {
      if (!Array.isArray(this.supplierReceivables)) this.supplierReceivables = [];
      this.supplierReceivables = this.supplierReceivables.filter(row => row.sourceType === 'credit');
      const keys = new Set(this.supplierReceivables.map(row => row.sourceId + '|' + row.sourceType));
      (this.purchaseReturns || []).forEach(pr => {
        if (pr.status !== 'posted') return;
        const creditTotal = Number(pr.creditTotal) || 0;
        if (creditTotal > 0) {
          const applied = (pr.apAdjustments || []).reduce((sum, row) => sum + (Number(row.amount) || 0), 0);
          const remainder = Math.max(0, creditTotal - applied);
          if (remainder > 0 && !keys.has(pr.id + '|credit')) {
            this.supplierReceivables.push(this.buildSupplierReceivable({
              sourceType:'credit', sourceId:pr.id, sourceCode:pr.code, supplierId:pr.supplierId,
              date:pr.date, total:remainder, note:'Ganti biaya ' + pr.code
            }));
            keys.add(pr.id + '|credit');
          }
        }
      });
    },
    buildSupplierReceivable(data) {
      const total = Number(data.total) || 0;
      const paid = Math.min(total, Math.max(0, Number(data.paid) || 0));
      return {
        id:'sr' + Date.now() + Math.random().toString(16).slice(2),
        code:'PRS/' + (data.sourceCode || ''),
        sourceType:data.sourceType || 'credit',
        sourceId:data.sourceId || '',
        sourceCode:data.sourceCode || '',
        supplierId:data.supplierId || '',
        date:data.date || todayISO(),
        total,
        paid,
        unpaid:Math.max(0, total - paid),
        status:paid <= 0 ? 'open' : (total - paid <= 0.0001 ? 'settled' : 'partial'),
        note:data.note || '',
        payments:[],
        history:[]
      };
    },
    addSupplierReceivable(data) {
      if (!Array.isArray(this.supplierReceivables)) this.supplierReceivables = [];
      const row = this.buildSupplierReceivable(data);
      this.supplierReceivables.unshift(row);
      return row;
    },
    supplierReceivableStatusLabel(status) {
      return { open:'Belum selesai', partial:'Sebagian', settled:'Selesai' }[status] || status;
    },
    supplierReceivableStatusBadge(status) {
      return { open:'badge-amber', partial:'badge-blue', settled:'badge-green' }[status] || 'badge-slate';
    },
    get filteredSupplierReceivables() {
      return (this.supplierReceivables || []).filter(row => row.sourceType === 'credit' && Number(row.unpaid) > 0);
    },
    get supplierReceivableTotal() {
      return (this.supplierReceivables || []).filter(row => row.sourceType === 'credit')
        .reduce((sum, row) => sum + (Number(row.unpaid) || 0), 0);
    },
    openSupplierReceivablePayment(row) {
      if (!row || Number(row.unpaid) <= 0) { this.notify('Piutang supplier sudah selesai', 'error'); return; }
      if (row.sourceType !== 'credit') { this.notify('Piutang ini bukan piutang tunai', 'error'); return; }
      this.supplierReceivablePaymentId = row.id;
      this.supplierReceivablePaymentForm = {
        date:todayISO(),
        cashAccountId:this.cashAccountOptions()[0]?.id || 'acc1',
        amount:Number(row.unpaid) || 0,
        note:''
      };
      this.supplierReceivablePaymentOpen = true;
    },
    saveSupplierReceivablePayment(confirmed = false) {
      const row = (this.supplierReceivables || []).find(item => item.id === this.supplierReceivablePaymentId);
      if (!row) { this.notify('Piutang supplier tidak ditemukan', 'error'); return; }
      const form = this.supplierReceivablePaymentForm;
      const amount = Number(form.amount) || 0;
      if (!form.date) { this.notify('Tanggal pembayaran wajib diisi', 'error'); return; }
      if (amount <= 0) { this.notify('Nominal pembayaran harus lebih dari 0', 'error'); return; }
      if (amount > Number(row.unpaid) + 0.0001) { this.notify('Nominal melebihi sisa piutang ' + this.rp(row.unpaid), 'error'); return; }
      const cash = this.accountById(form.cashAccountId);
      if (!cash.id || !cash.isCashBank || !cash.status) { this.notify('Pilih akun Kas/Bank yang aktif', 'error'); return; }
      if (!confirmed) {
        this.askSave('save-supplier-receivable-payment', row.id, 'Penerimaan pembayaran piutang supplier ' + row.sourceCode + ' sebesar ' + this.rp(amount) + ' akan disimpan dan jurnal dibuat otomatis.', 'Simpan');
        return;
      }
      const date = form.date;
      const paymentId = 'srp' + Date.now();
      const code = docCode('SRP', date, nextDocSeq(this.supplierReceivablePayments || [], 'SRP', date));
      const journal = this.createSystemJournal({
        date,
        description:'Penerimaan piutang supplier ' + row.sourceCode,
        source:'supplier-receivable-payment',
        sourceId:paymentId,
        lines:[
          { accountId:cash.id, debit:amount, credit:0, memo:'Kas masuk ' + code },
          { accountId:'acc5', debit:0, credit:amount, memo:'Pengurangan piutang supplier ' + row.sourceCode }
        ]
      });
      row.payments = row.payments || [];
      const paymentRow = { id:paymentId, code, date, amount, cashAccountId:cash.id, cashAccountName:cash.name, journalId:journal ? journal.id : '', by:this.currentUser, byRole:this.role };
      row.payments.unshift(paymentRow);
      this.supplierReceivablePayments = [...(this.supplierReceivablePayments || []), paymentRow];
      row.paid = (Number(row.paid) || 0) + amount;
      row.unpaid = Math.max(0, (Number(row.total) || 0) - row.paid);
      row.status = row.unpaid <= 0.0001 ? 'settled' : 'partial';
      row.history = row.history || [];
      row.history.push({ action:'payment', by:this.currentUser, byRole:this.role, at:todayISO(), note:code });
      this.supplierReceivablePaymentOpen = false;
      this.persist();
      this.notify('Pembayaran piutang supplier ' + code + ' berhasil disimpan');
    },

    /* ---------- RECEIVABLES / COLLECTIONS ---------- */
    receivableTab: 'active', receivableSearch: '', receivableSales: '',
    supplierReceivablePaymentOpen: false, supplierReceivablePaymentId: null,
    supplierReceivablePayments: [],
    supplierReceivablePaymentForm: { date:todayISO(), cashAccountId:'acc1', amount:0, note:'' },
    receivableSchedule: 'schedule', receivableDate: todayISO(), receivableCustomer: '',
    get activeReceivables() { return this.receivables.filter(r => Number(r.unpaid) > 0); },
    get paidReceivables() { return this.receivables.filter(r => Number(r.unpaid) <= 0); },
    get filteredReceivables() {
      const q = this.receivableSearch.toLowerCase();
      return this.activeReceivables.filter(r => {
        if (q && !(r.orderCode + ' ' + this.customerName(r.customerId) + ' ' + (this.customer(r.customerId).address || '')).toLowerCase().includes(q)) return false;
        if (this.receivableSales && r.sales !== this.receivableSales) return false;
        if (this.receivableCustomer && r.customerId !== this.receivableCustomer) return false;
        if (this.receivableSchedule === 'schedule' && this.receivableDate && !this.customerScheduledOn(r.customerId, this.receivableDate)) return false;
        return true;
      });
    },
    get filteredReceivablesTotal() {
      return this.filteredReceivables.reduce((sum, r) => sum + (Number(r.unpaid) || 0), 0);
    },
    collectionSales: '', collectionDate: todayISO(), collectionIds: [], collectionPreviewOpen: false,
    get collectionCandidates() {
      return this.activeReceivables.filter(r => !this.collectionSales || r.sales === this.collectionSales);
    },
    get selectedCollectionReceivables() { return this.collectionIds.map(id => this.receivable(id)).filter(r => r.id); },
    get collectionDraftTotal() { return this.selectedCollectionReceivables.reduce((sum, r) => sum + r.total, 0); },
    get collectionDraftUnpaid() { return this.selectedCollectionReceivables.reduce((sum, r) => sum + r.unpaid, 0); },
    startCollectionCreate() {
      this.collectionSales = 'Fahri';
      this.collectionDate = todayISO();
      this.collectionIds = [];
      this.go('collection-create');
    },
    toggleCollection(id) {
      this.collectionIds = this.collectionIds.includes(id)
        ? this.collectionIds.filter(x => x !== id)
        : [...this.collectionIds, id];
    },
    openCollectionPreview() {
      if (!this.collectionSales) { this.notify('Pilih sales terlebih dahulu', 'error'); return; }
      if (!this.collectionIds.length) { this.notify('Pilih minimal 1 piutang', 'error'); return; }
      this.collectionPreviewOpen = true;
    },
    submitCollection() {
      const id = 'cl' + Date.now();
      const col = {
        id,
        code:this.nextCode('CL', this.collections),
        sales:this.collectionSales,
        date:this.collectionDate,
        status:'pending',
        itemIds:[...this.collectionIds],
        total:this.collectionDraftTotal,
        paid:0,
        unpaid:this.collectionDraftUnpaid
      };
      this.collections.unshift(col);
      this.selectedCollectionId = id;
      this.collectionPreviewOpen = false;
      this.persist();
      this.notify('Surat jalan penagihan berhasil dibuat');
      this.startCollection(col);
    },
    selectedCollectionId: 'cl1',
    collectionPayments: {},
    get selectedCollection() { return this.collections.find(c => c.id === this.selectedCollectionId) || this.collections[0] || {}; },
    collectionRows(c = null) { const data = c || this.selectedCollection; return (data.itemIds || []).map(id => this.receivable(id)).filter(r => r.id); },
    startCollection(c) {
      this.selectedCollectionId = c.id;
      this.collectionPayments = {};
      this.collectionRows(c).forEach(r => {
        this.collectionPayments[r.id] = { cash:0, transfer:0, bankAccountId:r.transferAccountId || this.defaultBankAccountId };
      });
      this.go('collection-confirm');
    },
    collectionPayment(r) { return this.collectionPayments[r.id] || { cash:0, transfer:0, bankAccountId:r.transferAccountId || this.defaultBankAccountId }; },
    setCollectionPaymentAccount(r, value) {
      const current = this.collectionPayment(r);
      this.collectionPayments = { ...this.collectionPayments, [r.id]: { ...current, bankAccountId:value } };
    },
    setCollectionPayment(r, field, value) {
      const max = Number(r.unpaid) || 0;
      const current = this.collectionPayment(r);
      let cash = Number(current.cash) || 0;
      let transfer = Number(current.transfer) || 0;
      if (field === 'cash') cash = Math.min(Math.max(0, Number(value) || 0), max);
      if (field === 'transfer') transfer = Math.min(Math.max(0, Number(value) || 0), max);
      if (cash + transfer > max) {
        if (field === 'cash') cash = max - transfer;
        else transfer = max - cash;
      }
      this.collectionPayments = { ...this.collectionPayments, [r.id]: { cash, transfer, bankAccountId:current.bankAccountId || r.transferAccountId || this.defaultBankAccountId } };
    },
    collectionReceivable(r) { const p = this.collectionPayment(r); return Math.max(0, Number(r.unpaid) - p.cash - p.transfer); },
    get collectionPayTotal() { return this.collectionRows().reduce((sum, r) => sum + (this.collectionPayment(r).cash || 0) + (this.collectionPayment(r).transfer || 0), 0); },
    submitCollectionPayment() {
      const col = this.selectedCollection;
      if (!col.id) return;
      const cashAccount = this.accountById(this.defaultCashAccountId);
      const receivableAccount = this.accountByCode('1-1300');
      for (const r of this.collectionRows(col)) {
        const p = this.collectionPayment(r);
        const remaining = Number(r.unpaid) || 0;
        const cash = Math.max(0, Math.min(Number(p.cash) || 0, remaining));
        const transfer = Math.max(0, Math.min(Number(p.transfer) || 0, remaining - cash));
        const bankAccount = this.accountById(p.bankAccountId);
        if (cash > 0 && !cashAccount.id) { this.notify('Akun Kas belum tersedia', 'error'); return; }
        if (transfer > 0 && (!bankAccount.id || bankAccount.cashType !== 'bank' || !bankAccount.status)) { this.notify('Pilih akun bank tujuan transfer untuk ' + r.orderCode, 'error'); return; }
      }
      let paidNow = 0;
      const journalIds = [];
      const transferAccounts = {};
      this.collectionRows(col).forEach(r => {
        const p = this.collectionPayment(r);
        const remaining = Number(r.unpaid) || 0;
        const cash = Math.max(0, Math.min(Number(p.cash) || 0, remaining));
        const transfer = Math.max(0, Math.min(Number(p.transfer) || 0, remaining - cash));
        const paid = cash + transfer;
        if (paid <= 0) return;
        const bankAccount = this.accountById(p.bankAccountId);
        r.cash = (Number(r.cash) || 0) + cash;
        r.transfer = (Number(r.transfer) || 0) + transfer;
        r.unpaid = Math.max(0, (Number(r.total) || 0) - r.cash - r.transfer);
        if (transfer > 0) {
          r.transferAccountId = bankAccount.id;
          transferAccounts[r.id] = bankAccount.id;
        }
        const lines = [];
        if (cash > 0) lines.push({ accountId:cashAccount.id, debit:cash, credit:0, memo:'Kas penagihan ' + r.orderCode });
        if (transfer > 0) lines.push({ accountId:bankAccount.id, debit:transfer, credit:0, memo:'Transfer penagihan ' + r.orderCode });
        lines.push({ accountId:receivableAccount.id, debit:0, credit:paid, memo:'Pelunasan piutang ' + r.orderCode });
        const journal = this.createSystemJournal({
          date:this.collectionDate || todayISO(),
          description:'Penagihan ' + col.code + ' - ' + r.orderCode,
          source:'collection-payment',
          sourceId:r.id,
          lines,
          by:this.currentUser,
          byRole:this.role
        });
        if (journal) journalIds.push(journal.id);
        this.payments.unshift({
          id:'pm' + Date.now() + Math.random().toString(16).slice(2),
          orderId:r.orderId,
          orderCode:r.orderCode,
          customerId:r.customerId,
          amount:paid,
          cash,
          transfer,
          cashAccountId:cash > 0 ? cashAccount.id : '',
          bankAccountId:transfer > 0 ? bankAccount.id : '',
          journalId:journal ? journal.id : '',
          date:this.collectionDate,
          proof:'',
          by:this.currentUser
        });
        paidNow += paid;
      });
      if (paidNow <= 0) { this.notify('Isi nominal pembayaran terlebih dahulu', 'error'); return; }
      col.paid = (Number(col.paid) || 0) + paidNow;
      col.unpaid = Math.max(0, (Number(col.unpaid) || 0) - paidNow);
      col.status = col.unpaid > 0 ? 'processing' : 'success';
      if (journalIds.length) col.journalIds = [...new Set([...(col.journalIds || []), ...journalIds])];
      if (Object.keys(transferAccounts).length) col.transferAccounts = { ...(col.transferAccounts || {}), ...transferAccounts };
      this.persist();
      this.notify(col.status === 'success' ? 'Penagihan selesai, lunas, dan jurnal dibuat' : 'Pembayaran penagihan disimpan dan jurnal dibuat');
      this.receivableTab = 'collections';
      this.go('receivables');
    },
    paymentModalOpen: false, paymentForm: { proof:'', description:'' }, selectedPaymentId: null,
    openPayment(p) { this.selectedPaymentId = p.id; this.paymentForm = { proof:'', description:'' }; this.paymentModalOpen = true; },
    savePaymentProof() {
      const payment = this.payments.find(x => x.id === this.selectedPaymentId);
      if (payment) payment.proof = this.paymentForm.proof || payment.proof || 'bukti-pembayaran.jpg';
      this.paymentModalOpen = false;
      this.persist();
      this.notify('Bukti pembayaran berhasil diunggah');
    },

    /* ---------- USERS / ROLES ---------- */
    userModalOpen: false, userEditId: null, userSearch: '',
    userForm: { name:'', username:'', email:'', password:'', roles:['Sales'], salesType:'lapangan' },
    roleModalOpen: false, roleEditId: null,
    roleForm: { name:'', permissions:[] },
    get filteredUsers() {
      const q = this.userSearch.toLowerCase();
      return this.users.filter(u => !q || (u.name + ' ' + u.username + ' ' + u.email).toLowerCase().includes(q));
    },
    openUser(u = null) {
      this.userEditId = u ? u.id : null;
      this.userForm = u
        ? { name:u.name, username:u.username, email:u.email, password:'', roles:[...u.roles], salesType:u.salesType || 'lapangan' }
        : { name:'', username:'', email:'', password:'', roles:['Sales'], salesType:'lapangan' };
      this.userModalOpen = true;
    },
    saveUser() {
      if (!this.userForm.name || !this.userForm.username) { this.notify('Nama dan username wajib diisi', 'error'); return; }
      const username = this.userForm.username.trim().toLowerCase();
      const duplicate = this.users.find(u => u.id !== this.userEditId && String(u.username).toLowerCase() === username);
      if (duplicate) { this.notify('Username sudah dipakai pengguna lain', 'error'); return; }
      if (this.userEditId) {
        const user = this.users.find(u => u.id === this.userEditId);
        if (user) {
          user.name = this.userForm.name;
          user.username = username;
          user.email = this.userForm.email;
          user.roles = [...this.userForm.roles];
          user.salesType = (user.roles || []).includes('Sales') ? (this.userForm.salesType || 'lapangan') : '';
          if (this.userForm.password) user.password = this.userForm.password;
          if (user.id === this.currentUserId) {
            this.role = (user.roles || [])[0] || this.role;
            this.syncProfileForm();
          }
        }
        this.notify('Pengguna berhasil diperbarui');
      } else {
        this.users.unshift({
          id:'u' + Date.now(),
          code:nextSimpleCode(this.users, 'U-'),
          name:this.userForm.name,
          username,
          email:this.userForm.email,
          password:this.userForm.password || DEMO_PASSWORD,
          roles:[...this.userForm.roles],
          salesType:(this.userForm.roles || []).includes('Sales') ? (this.userForm.salesType || 'lapangan') : ''
        });
        this.notify('Pengguna baru berhasil ditambahkan');
      }
      this.syncRoleCounts();
      this.userModalOpen = false;
      this.persist();
    },
    toggleUserRole(name) {
      const roles = this.userForm.roles;
      this.userForm.roles = roles.includes(name) ? roles.filter(x => x !== name) : [...roles, name];
    },
    openRole(r = null) {
      this.roleEditId = r ? r.id : null;
      this.roleForm = r ? { name:r.name, permissions:[...r.permissions] } : { name:'', permissions:[] };
      this.roleModalOpen = true;
    },
    saveRole() {
      if (!this.roleForm.name) { this.notify('Nama role wajib diisi', 'error'); return; }
      if (this.roleEditId) {
        const role = this.roles.find(x => x.id === this.roleEditId);
        if (role) {
          const oldName = role.name;
          role.name = this.roleForm.name;
          role.permissions = [...this.roleForm.permissions];
          if (oldName !== role.name) {
            this.users.forEach(u => {
              u.roles = (u.roles || []).map(name => name === oldName ? role.name : name);
            });
            if (this.role === oldName) this.role = role.name;
            if (this.loginRole === oldName) this.loginRole = role.name;
          }
        }
        this.notify('Role berhasil diperbarui');
      } else {
        this.roles.push({
          id:'role' + Date.now(),
          name:this.roleForm.name,
          guard:'web',
          members:0,
          permissions:[...this.roleForm.permissions]
        });
        this.notify('Role baru berhasil ditambahkan');
      }
      this.syncRoleCounts();
      if (this.currentUserId && !this.canAccessPage(this.page) && this.page !== 'login') {
        this.page = 'dashboard';
      }
      this.roleModalOpen = false;
      this.persist();
    },
    togglePermission(name) {
      const permissions = this.roleForm.permissions;
      this.roleForm.permissions = permissions.includes(name)
        ? permissions.filter(x => x !== name)
        : [...permissions, name];
    },

    /* ---------- REPORT / SETTINGS ---------- */
    reportOpen: false,
    reportForm: { from:'', to:'', sales:'', customer:'' },
    reportCustomers() { return this.customers.filter(c => !this.reportForm.sales || c.sales === this.reportForm.sales); },
    downloadReport() {
      const from = this.reportForm.from;
      const to = this.reportForm.to;
      const sales = this.reportForm.sales;
      const customer = this.reportForm.customer;
      const rows = this.orders.filter(o => {
        if (from && String(o.date || '') < from) return false;
        if (to && String(o.date || '') > to) return false;
        if (sales && o.sales !== sales) return false;
        if (customer && o.customerId !== customer) return false;
        return true;
      });
      const header = ['Kode Order','Tanggal','Pelanggan','Sales','Status','Pembayaran','Total'];
      const lines = [header.join(';')].concat(rows.map(o => [
        o.code,
        o.date,
        this.customerName(o.customerId),
        o.sales,
        this.statusLabel(o.status),
        this.paymentLabel(o.payment),
        Number(o.total) || 0
      ].map(value => '"' + String(value).replace(/"/g, '""') + '"').join(';')));
      const blob = new Blob(['\uFEFF' + lines.join('\n')], { type:'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'laporan-penjualan-' + todayISO() + '.csv';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      this.reportOpen = false;
      this.notify(rows.length + ' baris laporan berhasil diunduh');
    },
    exportData() {
      const payload = {
        app: 'abi-mineral-demo',
        version: STORE_VERSION,
        exportedAt: new Date().toISOString(),
        data: this.snapshot()
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type:'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'abi-mineral-demo-' + todayISO() + '.json';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      this.notify('Data demo berhasil diexport');
    },
    pickImport() {
      const input = document.getElementById('import-file');
      if (!input) return;
      input.value = '';
      input.click();
    },
    handleImport(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || '{}'));
          if (parsed.version && parsed.version !== STORE_VERSION) throw new Error('version');
          const data = parsed.data || parsed;
          if (!data || !Array.isArray(data.customers) || !Array.isArray(data.orders)) {
            throw new Error('format');
          }
          this.pendingImport = data;
          this.askConfirm('import-data', null, 'Import data demo?', 'Seluruh data saat ini akan diganti dengan data dari file. Tindakan ini tidak dapat dibatalkan.');
        } catch (e) {
          this.notify('File tidak valid atau berasal dari versi lama. Gunakan hasil export terbaru.', 'error');
        }
      };
      reader.readAsText(file);
      event.target.value = '';
    },
    clearTransactions() {
      this.askConfirm(
        'clear-transactions',
        null,
        'Hapus semua transaksi?',
        'Order, surat jalan, return, piutang, penagihan, pembayaran, riwayat stok, opname, pendapatan/pengeluaran, Purchase Request, Purchase Order, Penerimaan Barang, Return Pembelian, laporan harian, laporan dana harian, jurnal, dan utang akan dihapus. Master data tetap; stok barang mentah direset ke 0.'
      );
    },
    fillDummyData() {
      this.askConfirm(
        'seed-dummy',
        null,
        'Isi data dummy?',
        'Data transaksi saat ini akan diganti dengan data demo lengkap: pembelian, penerimaan, produksi, order, surat jalan, piutang, utang, dan keuangan. Master data serta resep tetap.',
        false,
        'Isi Data'
      );
    },
    ensureDummyDebtCustomer() {
      if ((this.customers || []).some(customer => customer.id === 'c9')) return;
      this.customers.push({
        id:'c9', code:nextSimpleCode(this.customers, 'C-'), name:'Toko Bintang Jaya',
        address:'Jl. Wiluyan No. 8, Balikpapan', channel:'Retail', week:'Ganjil', day:'Rabu',
        priceType:'in', priceTypeId:this.defaultPriceTypeId || 'pt1', phone:'081344556677',
        sales:'Zainudin', lastOrder:null, orderedToday:false, description:'Demo pelanggan dengan tagihan belum lunas'
      });
    },
    ensureDummyHppMaster() {
      const fresh = seedData();
      fresh.accounts.filter(account => account.code === '5-1700').forEach(account => {
        if (!(this.accounts || []).some(item => item.code === account.code || item.id === account.id)) this.accounts.push({ ...account });
      });
      fresh.materials.filter(material => Number(String(material.code || '').replace('BRG-', '')) >= 8).forEach(material => {
        if (!(this.materials || []).some(item => item.code === material.code || item.id === material.id)) this.materials.push({ ...material });
      });
      fresh.recipes.filter(recipe => ['p2','p3'].includes(recipe.productId)).forEach(recipe => {
        if (!(this.recipes || []).some(item => item.productId === recipe.productId && item.materialId === recipe.materialId)) this.recipes.push({ ...recipe });
      });
    },
    seedDummyHrData() {
      const now = todayISO();
      const current = now.slice(0, 7);
      const previous = previousMonthKey(current);
      this.attendanceScans = [];
      this.attendanceNotes = [];
      this.attendanceBatches = [];
      this.payrolls = [];
      const employees = (this.employees || []).filter(employee => employee.status !== false);
      const previousBatchId = 'batchprev' + Date.now();
      const currentBatchId = 'batchnow' + Date.now();
      const buildPeriod = (period, endDay, batchId) => {
        const previousNotes = { emp3:[7], emp5:[14], emp8:[9], emp10:[19] };
        const currentNotes = { emp2:[3], emp6:[4] };
        const alfaDays = { emp2:[5], emp9:[6] };
        employees.forEach((employee, employeeIndex) => {
          for (let day = 1; day <= endDay; day += 1) {
            const date = period + '-' + pad2(day);
            if (date > now) continue;
            const weekday = new Date(date + 'T12:00:00').getDay();
            const isToday = date === now;
            if (weekday === 0 && !isToday) continue;
            let noteType = '';
            if (isToday) {
              if (employee.id === 'emp1') noteType = 'lembur';
              else if (employee.id === 'emp3') noteType = 'izin';
              else if (employee.id === 'emp5') noteType = 'sakit';
              else if (employee.id === 'emp8') noteType = 'cuti';
            } else if (period === previous && (previousNotes[employee.id] || []).includes(day)) {
              noteType = day === 14 ? 'sakit' : (day === 9 ? 'izin' : (day === 19 ? 'sakit' : 'izin'));
            } else if (period === current && (currentNotes[employee.id] || []).includes(day)) {
              noteType = 'izin';
            }
            if (noteType === 'lembur') {
              this.attendanceNotes.push({ id:'note' + employee.id + date, employeeId:employee.id, date, type:'lembur', note:'Lembur produksi hari ini', by:'Admin', createdAt:date });
              continue;
            }
            if (noteType) {
              this.attendanceNotes.push({ id:'note' + employee.id + date, employeeId:employee.id, date, type:noteType, note:noteType === 'izin' ? 'Izin keperluan keluarga' : noteType === 'cuti' ? 'Cuti tahunan' : 'Sakit dengan surat', by:'Admin', createdAt:date });
              continue;
            }
            if (!isToday && period === current && (alfaDays[employee.id] || []).includes(day)) continue;
            const late = (day + employeeIndex) % 9 === 0;
            const scan1 = late ? '08:' + pad2(20 + (employeeIndex % 5)) + ':00' : '07:' + pad2(40 + ((employeeIndex + day) % 15)) + ':00';
            const scan2 = (employeeIndex + day) % 7 === 0 ? '17:' + pad2((5 + employeeIndex) % 60) + ':00' : '';
            this.attendanceScans.push({ id:'scan' + employee.id + date, employeeId:employee.id, pin:employee.pin, nip:employee.nip, name:employee.name, date, scan1, scan2, batchId });
          }
        });
        return this.attendanceScans.filter(scan => scan.batchId === batchId).length;
      };
      const previousEnd = periodEndDate(previous);
      this.attendanceBatches.push({ id:previousBatchId, fileName:'ALL DAY ' + previous + '.xls', at:previousEnd, by:'Admin', period:previous, rows:0, status:'saved', createdAt:previousEnd, savedAt:previousEnd, savedBy:'Admin' });
      const previousRows = buildPeriod(previous, Number(previousEnd.slice(-2)), previousBatchId);
      this.attendanceBatches[this.attendanceBatches.length - 1].rows = previousRows;
      this.attendanceBatches.push({ id:currentBatchId, fileName:'ALL DAY ' + current + '.xls', at:now, by:'Admin', period:current, rows:0, status:'draft', createdAt:now });
      const currentRows = buildPeriod(current, Number(now.slice(-2)), currentBatchId);
      this.attendanceBatches[this.attendanceBatches.length - 1].rows = currentRows;
      this.attendancePeriod = current;
      this.attendanceRecapId = currentBatchId;
      const currentDates = this.hrPeriodDays(current).filter(date => date <= now);
      const currentPayrollRows = this.employeesActive.map(employee => {
        const row = this.buildPayrollRows(current, current).find(item => item.employeeId === employee.id);
        const summary = this.attendanceSummaryDates(employee, currentDates);
        const group = this.attendanceGroupSettings(employee);
        return {
          ...row,
          hkAbsensi:summary.hkDibayar,
          hk:summary.hkDibayar,
          hariTelat:summary.telat,
          lateNoMeal:!!group.lateNoMeal,
          hariMakan:Math.max(0, summary.hkDibayar - (group.lateNoMeal ? summary.telatTanpaMakan : 0)),
          hkLembur:summary.lembur,
          lemburAmount:Number(summary.lemburAmount) || 0,
          lemburAmountSet:!!summary.lemburAmountSet,
          potPerizinan:Number(summary.potPerizinan) || 0
        };
      });
      this.payrolls = [
        {
          id:'paynow' + Date.now(),
          code:'PAY-' + current + '-0001',
          period:current,
          attendancePeriod:current,
          version:1,
          status:'draft',
          rows:currentPayrollRows,
          createdBy:'Admin',
          createdByRole:'Admin',
          submittedBy:'', submittedAt:'',
          approvedBy:'', approvedAt:'',
          postedBy:'', postedAt:'',
          rejectedBy:'', rejectedAt:'', rejectReason:'',
          revisedFromId:'', reviseReason:'',
          history:[{ action:'draft', by:'Admin', byRole:'Admin', at:now, note:'Draft payroll bulan berjalan' }]
        },
        {
          id:'payprev' + Date.now(),
          code:'PAY-' + previous + '-0001',
          period:previous,
          attendancePeriod:previous,
          version:1,
          status:'posted',
          rows:this.buildPayrollRows(previous, previous),
          createdBy:'Yanto',
          createdByRole:'Manager',
          submittedBy:'Yanto', submittedAt:previousEnd,
          approvedBy:'Manager', approvedAt:previousEnd,
          postedBy:'Manager', postedAt:previousEnd,
          rejectedBy:'', rejectedAt:'', rejectReason:'',
          revisedFromId:'', reviseReason:'',
          history:[
            { action:'draft', by:'Yanto', byRole:'Manager', at:previousEnd, note:'Payroll bulan sebelumnya' },
            { action:'approved', by:'Manager', byRole:'Manager', at:previousEnd, note:'Auto approve Manager' },
            { action:'posted', by:'Manager', byRole:'Manager', at:previousEnd, note:'' }
          ]
        }
      ];
    },
    seedDummyHppBulanan() {
      const now = todayISO();
      const current = now.slice(0, 7);
      const period = previousMonthKey(current);
      const periodEnd = periodEndDate(period);
      const payrollSummary = this.hppPayrollSummary(period);
      const pool = {
        gaji:payrollSummary.gaji || 32637692,
        uang_makan:payrollSummary.uangMakan || 7720000,
        bpjs:payrollSummary.bpjs || 3382080,
        bonusan:9187785, reject:4902758, air:286400,
        listrik:14567560, overhead:3587000
      };
      const products = [
        { productId:'p1', qtyDus:38288, qtySource:'manual', qtyNote:'Data dummy ' + period, pcsPerDus:48, materials:[
          { materialId:'mat5', pcsPerDus:48, price:41, priceSource:'avg', note:'' },
          { materialId:'mat2', pcsPerDus:48, price:123, priceSource:'avg', note:'' },
          { materialId:'mat6', pcsPerDus:48, price:15, priceSource:'avg', note:'' },
          { materialId:'mat4', pcsPerDus:1, price:3309, priceSource:'avg', note:'' },
          { materialId:'mat7', pcsPerDus:2, price:31, priceSource:'avg', note:'' }
        ] },
        { productId:'p2', qtyDus:423, qtySource:'manual', qtyNote:'Data dummy ' + period, pcsPerDus:24, materials:[
          { materialId:'mat8', pcsPerDus:24, price:836, priceSource:'avg', note:'' },
          { materialId:'mat9', pcsPerDus:24, price:122, priceSource:'avg', note:'' },
          { materialId:'mat10', pcsPerDus:24, price:46, priceSource:'avg', note:'' },
          { materialId:'mat12', pcsPerDus:1, price:3314, priceSource:'avg', note:'' },
          { materialId:'mat7', pcsPerDus:2, price:31, priceSource:'avg', note:'' }
        ] },
        { productId:'p3', qtyDus:85, qtySource:'manual', qtyNote:'Data dummy ' + period, pcsPerDus:24, materials:[
          { materialId:'mat1', pcsPerDus:24, price:815, priceSource:'avg', note:'' },
          { materialId:'mat9', pcsPerDus:24, price:122, priceSource:'avg', note:'' },
          { materialId:'mat10', pcsPerDus:24, price:46, priceSource:'avg', note:'' },
          { materialId:'mat11', pcsPerDus:1, price:4667, priceSource:'avg', note:'' },
          { materialId:'mat13', pcsPerDus:2, price:32, priceSource:'avg', note:'' }
        ] }
      ];
      const computed = this.calculateHppBulanan({ pool, products, includeBonus:true, roundTariff:true });
      const doc = {
        id:'hpb' + Date.now(),
        code:'HPB-' + period + '-0001',
        period,
        version:1,
        status:'final',
        costPeriod:period,
        includeBonus:true,
        roundTariff:true,
        pool:{ ...pool },
        bonusanRows:[],
        rejectRows:[],
        poolTotal:computed.effectivePool,
        totalDus:computed.totalDus,
        tariffRaw:computed.tariffRaw,
        tariffPerDus:computed.tariffPerDus,
        products:computed.products,
        cogsTotal:computed.cogsTotal,
        createdBy:'Yanto',
        createdById:'u5',
        createdAt:periodEnd,
        finalizedBy:'Yanto',
        finalizedAt:periodEnd,
        reviseReason:'',
        appliedBy:'Yanto',
        appliedAt:periodEnd,
        history:[
          { action:'final', by:'Yanto', byRole:'Manager', at:periodEnd, note:'Finalisasi HPP ' + period + ' dari data dummy' },
          { action:'apply', by:'Yanto', byRole:'Manager', at:periodEnd, note:'Harga modal produk diperbarui' }
        ]
      };
      (this.hppBulanan = this.hppBulanan || []).unshift(doc);
      const draft = {
        ...doc,
        id:'hpbnow' + Date.now(),
        code:'HPB-' + current + '-0001',
        period:current,
        costPeriod:current,
        status:'draft',
        createdAt:now,
        finalizedBy:'', finalizedAt:'',
        appliedBy:'', appliedAt:'',
        history:[{ action:'draft', by:'Yanto', byRole:'Manager', at:now, note:'Draft HPP bulan berjalan' }]
      };
      this.hppBulanan.unshift(draft);
      computed.products.forEach(product => {
        const record = this.product(product.productId);
        if (!record.id) return;
        const oldCost = Number(record.cost) || 0;
        record.cost = Math.round(product.hppPerDus);
        record.costHistory = record.costHistory || [];
        record.costHistory.unshift({ at:periodEnd, by:'Yanto', old:oldCost, new:record.cost, hppId:doc.id, hppCode:doc.code });
      });
      return doc;
    },
    seedDummyHppHarian() {
      const now = todayISO();
      const current = now.slice(0, 7);
      const period = previousMonthKey(current);
      const payrollSummary = this.hppPayrollSummary(period);
      const monthly = (this.hppBulanan || []).find(row => row.period === period) || {};
      this.hppEditId = null;
      this.hppForm = {
        date:now, productId:'p1', allocationPercent:100,
        bonusQty:32, bonusNote:'Bonusan 32 Krt',
        materialOverrides:{}, depreciationTotal:0, adjustmentPerUnit:0,
        costPeriod:period,
        monthlyCosts:{
          gaji:payrollSummary.gaji || 32637692,
          uang_makan:payrollSummary.uangMakan || 7720000,
          bpjs:payrollSummary.bpjs || 3382080,
          listrik:Number(monthly.pool && monthly.pool.listrik) || 14567560
        },
        waterLitersPerKrt:Number(this.hppSettings.waterLitersPerKrt) || 10.5,
        waterPricePerM3:Number(this.hppSettings.waterPricePerM3) || 7000,
        airPerDus:this.hppDefaultAirRate(), overheadPerDus:0,
        payrollSource:payrollSummary.headcount ? 'payroll' : 'manual', payrollPeriod:payrollSummary.headcount ? period : '',
        payrollGroups:[...(this.hrSettings.hppGroups || ['Produksi'])], listrikSource:'produksi', overheadSource:'manual'
      };
      const payload = this.hppPayload('final');
      payload.createdBy = 'Yanto';
      payload.createdById = 'u5';
      payload.createdAt = now;
      payload.finalizedBy = 'Yanto';
      payload.finalizedAt = now;
      payload.appliedBy = 'Yanto';
      payload.appliedAt = now;
      payload.history = payload.history || [];
      this.hppHarian.unshift(payload);
      const product = this.product(payload.productId);
      if (product.id) {
        const oldCost = Number(product.cost) || 0;
        product.cost = Math.round(payload.hppPerDus);
        product.costHistory = product.costHistory || [];
        product.costHistory.unshift({ at:now, by:'Yanto', old:oldCost, new:product.cost, hppId:payload.id, hppCode:payload.code });
      }
      this.hppLog.unshift({ id:'hlog' + Date.now() + 'dummy', hppId:payload.id, action:'final', by:'Yanto', byRole:'Manager', at:now, note:'Finalisasi HPP hari ini dan terapkan harga modal' });
      return payload;
    },
    seedDummyData() {
      const requiredMaterials = ['mat1','mat2','mat3','mat4','mat5','mat6','mat7'];
      const requiredProducts = ['p1','p2','p3'];
      const requiredCustomers = ['c1','c2','c3','c4','c5','c6','c7'];
      if (!requiredMaterials.every(id => this.material(id).id)
        || !requiredProducts.every(id => this.product(id).id)
        || !requiredCustomers.every(id => this.customer(id).id)
        || !this.warehouses.some(w => w.id === 'wh1')) {
        this.notify('Master data demo belum lengkap. Gunakan Reset Data Demo terlebih dahulu.', 'error');
        return;
      }
      const now = todayISO();
      const d = (n) => shiftISO(now, n);
      const actor = (name, role) => ({ by:name, byRole:role });
      const seq = {};
      const code = (prefix, iso) => {
        const key = prefix + '|' + String(iso || now).slice(0, 7);
        seq[key] = (seq[key] || 0) + 1;
        return docCode(prefix, iso || now, seq[key]);
      };
      let productionSeq = 0;
      const productionCode = (iso) => {
        productionSeq += 1;
        return 'PRD-' + String(iso || now).slice(0, 4) + '-' + String(productionSeq).padStart(4, '0');
      };
      const accId = (accountCode) => (this.accounts.find(account => account.code === accountCode) || {}).id || '';
      const post = (date, description, source, sourceId, lines) => {
        const journal = this.createSystemJournal({ date, description, source, sourceId, lines });
        return journal ? journal.id : '';
      };
      const reset = ['orders','deliveries','returns','receivables','collections','payments','stockHistory','opnames','incomes','expenses','monthlyHistory','purchaseRequests','purchaseOrders','receipts','purchaseReturns','stockMovements','payables','poAdvances','productions','productionLogs','toolSpendings','journals','hppHarian','hppBulanan','hppLog','dailyFunds','dailyReports','dailyReportNotes','attendanceScans','attendanceNotes','attendanceBatches','payrolls'];
      reset.forEach(key => { this[key] = []; });
      if (!this.users.some(user => user.name === 'Amri')) {
        this.users.push({ id:'uAmri', code:'U-0010', name:'Amri', username:'amri', email:'amri@abimineral.com', password:DEMO_PASSWORD, roles:['Sales'], salesType:'kantor' });
      }
      if (!this.customer('cNayla').id) {
        this.customers.push({ id:'cNayla', code:'C-9001', name:'Nayla', address:'Jl. Pahlawan No. 21', channel:'Retail', week:'Ganjil', day:'Selasa', priceType:'in', phone:'081200001111', sales:'Amri', lastOrder:null, orderedToday:false, description:'Customer transfer dummy' });
      }
      if (!this.customer('cHanif').id) {
        this.customers.push({ id:'cHanif', code:'C-9002', name:'Hanif', address:'Jl. Sudirman No. 8', channel:'Retail', week:'Ganjil', day:'Rabu', priceType:'in', phone:'081200002222', sales:'Kantor', lastOrder:null, orderedToday:false, description:'Customer transfer dummy' });
      }
      const dummyInitialStock = { p1:1200, p2:1100, p3:1300 };
      this.products.forEach(product => { if (dummyInitialStock[product.id]) product.stock = dummyInitialStock[product.id]; });
      this.seedDummyHrData();
      this.materials.filter(material => (material.itemType || 'material') === 'tool').forEach(tool => {
        const qty = Number(tool.stock) || 0;
        if (qty <= 0) return;
        const cost = Number(tool.avgCost) || Number(tool.purchasePrice) || 0;
        this.stockMovements.push({
          id:'mvopen' + tool.id,
          date:'2000-01-01',
          materialId:tool.id,
          warehouseId:'wh1',
          type:'opening',
          qty,
          value:qty * cost,
          unitCost:cost,
          refType:'material',
          refId:tool.id,
          refNumber:tool.code || '',
          note:'Saldo awal alat',
          createdAt:'2000-01-01'
        });
      });
      this.ensureDummyHppMaster();
      this.ensureDummyDebtCustomer();
      const openingEquity = accId('3-1100') || accId('3-1000');
      if (openingEquity) {
        post(d(-30), 'Saldo awal demo', 'opening-demo', 'opening-demo', [
          { accountId:accId('1-1100'), debit:10000000, credit:0, memo:'Kas awal' },
          { accountId:accId('1-1200'), debit:50000000, credit:0, memo:'Bank awal' },
          { accountId:accId('1-1600'), debit:15000000, credit:0, memo:'Peralatan awal' },
          { accountId:openingEquity, debit:0, credit:75000000, memo:'Saldo awal ekuitas' }
        ]);
      }
      const demoMaterialPrices = { mat1:815, mat2:132, mat5:39, mat6:15, mat4:3309, mat7:31 };
      this.materials.forEach(material => {
        if ((material.itemType || 'material') === 'tool') {
          material.stock = Math.max(1, Number(material.stock) || 1);
          material.stockValue = material.stock * (Number(material.avgCost) || Number(material.purchasePrice) || 0);
          return;
        }
        if (demoMaterialPrices[material.id] != null) material.purchasePrice = demoMaterialPrices[material.id];
        material.stock = 0;
        material.stockValue = 0;
        material.avgCost = Number(material.purchasePrice) || 0;
      });
      this.products.forEach((product, index) => { product.stock = index === 0 ? 800 : 300; product.costHistory = []; });
      this.seedDummyMonthlyPeriods();
      const addMaterialStock = (materialId, warehouseId, qty, value, type, refType, refId, refNumber, date, unitCost) => {
        const material = this.material(materialId);
        if (!material.id) return;
        material.stock = Math.max(0, (Number(material.stock) || 0) + qty);
        material.stockValue = Math.max(0, (Number(material.stockValue) || 0) + value);
        material.avgCost = material.stock > 0 ? material.stockValue / material.stock : unitCost;
        this.stockMovements.unshift({
          id:'mv' + Date.now() + Math.random().toString(16).slice(2),
          date,
          materialId,
          warehouseId,
          type,
          qty,
          value,
          unitCost,
          refType,
          refId,
          refNumber,
          createdAt:date
        });
      };
      const makeOrder = (customerId, specs, status, paymentStatus, date, extra = {}) => {
        const customer = this.customer(customerId);
        const items = specs.map(([productId, qty]) => {
          const product = this.product(productId);
          const price = this.productPrice(product, this.customerPriceTypeId(customer));
          return { productId, qty, price, discPercent:0 };
        });
        const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
        const tax = 0;
        const total = subtotal;
        const creator = extra.orderBy || 'Admin';
        const creatorUser = this.users.find(user => user.name === creator || user.username === creator);
        const creatorRole = extra.createdByRole || (creatorUser ? (creatorUser.roles || [])[0] : 'Admin');
        const salesChannel = creatorRole === 'Sales' ? 'Sales' : 'Sales Kantor';
        items.forEach(item => {
          const product = this.product(item.productId);
          if (product.id) product.stock = Math.max(0, (Number(product.stock) || 0) - item.qty);
        });
        const order = {
          id:'o' + Date.now() + Math.random().toString(16).slice(2),
          code:code('INV', date),
          customerId,
          sales:customer.sales,
          priceTypeId:this.customerPriceTypeId(customer),
          priceTypeName:this.priceTypeName(this.customerPriceTypeId(customer)),
          orderBy:creator,
          createdById:creatorUser ? creatorUser.id : null,
          createdBy:creator,
          createdByRole:creatorRole,
          salesChannel,
          salesPerson:salesChannel === 'Sales' ? creator : 'Sales Kantor',
          status,
          payment:paymentStatus,
          delivery:'full',
          radius:extra.radius || 'onsite',
          date,
          schedule:date,
          dueDate:shiftISO(date, 14),
          subtotal,
          discount:0,
          tax,
          total,
          customDiscount:0,
          paymentMethod:extra.paymentMethod || 'Transfer',
          stockApplied:true,
          costAtOrder:items.reduce((sum, item) => sum + (Number(this.product(item.productId).cost) || 0) * item.qty, 0),
          items
        };
        this.orders.unshift(order);
        return order;
      };
      const makeExcelOrder = (customerId, productId, qty, subtotal, date, salesName) => {
        const customer = this.customer(customerId);
        const product = this.product(productId);
        const tax = 0;
        const total = Number(subtotal);
        const price = qty > 0 ? Number(subtotal) / qty : 0;
        const creatorUser = this.users.find(user => user.name === salesName || user.username === salesName);
        const order = {
          id:'o' + Date.now() + Math.random().toString(16).slice(2),
          code:code('INV', date),
          customerId,
          sales:customer.sales,
          orderBy:salesName,
          createdById:creatorUser ? creatorUser.id : null,
          createdBy:salesName,
          createdByRole:'Sales',
          salesChannel:'Sales',
          salesPerson:salesName,
          status:'success',
          payment:'unpaid',
          delivery:'full',
          radius:'onsite',
          date,
          schedule:date,
          dueDate:shiftISO(date, 14),
          subtotal:Number(subtotal),
          discount:0,
          tax,
          total,
          customDiscount:0,
          paymentMethod:'Transfer',
          stockApplied:false,
          costAtOrder:(Number(product.cost) || 0) * qty,
          items:[{ productId, qty, price, discPercent:0 }]
        };
        this.orders.unshift(order);
        return order;
      };
      const makeDelivery = (orders, status, date, createdBy) => {
        const list = orders.filter(order => order && order.id);
        if (!list.length) return null;
        const delivery = {
          id:'d' + Date.now() + Math.random().toString(16).slice(2),
          code:code('DO', date),
          orderIds:list.map(order => order.id),
          periodStart:date,
          periodEnd:shiftISO(date, 7),
          date,
          driver:'Budi Santoso',
          car:'L300 - DD 1234 AB',
          warehouseId:'wh1',
          status,
          total:list.reduce((sum, order) => sum + order.total, 0),
          createdBy
        };
        this.deliveries.unshift(delivery);
        return delivery;
      };
      const makeReceivable = (order, cash, transfer, dueDate) => {
        const receivable = {
          id:'rc' + Date.now() + Math.random().toString(16).slice(2),
          orderId:order.id,
          orderCode:order.code,
          customerId:order.customerId,
          sales:order.sales,
          schedule:order.schedule,
          due:dueDate || order.dueDate,
          total:order.total,
          cash,
          transfer,
          unpaid:Math.max(0, order.total - cash - transfer)
        };
        this.receivables.unshift(receivable);
        return receivable;
      };
      const makeCollection = (sales, date, status, items, paid) => {
        const total = items.reduce((sum, item) => sum + item.total, 0);
        const unpaid = Math.max(0, total - paid);
        const collection = {
          id:'cl' + Date.now() + Math.random().toString(16).slice(2),
          code:code('CL', date),
          sales,
          date,
          status,
          itemIds:items.map(item => item.id),
          total,
          paid,
          unpaid
        };
        this.collections.unshift(collection);
        return collection;
      };
      const addFinance = (kind, amount, date, accountCode, cashAccountCode, description, person) => {
        const journalId = post(
          date,
          description,
          kind,
          '',
          kind === 'income'
            ? [{ accountId:accId(cashAccountCode), debit:amount, credit:0, memo:'Kas masuk' }, { accountId:accId(accountCode), debit:0, credit:amount, memo:description }]
            : [{ accountId:accId(accountCode), debit:amount, credit:0, memo:description }, { accountId:accId(cashAccountCode), debit:0, credit:amount, memo:'Kas keluar' }]
        );
        const item = {
          id:'f' + Date.now() + Math.random().toString(16).slice(2),
          code:code(kind === 'income' ? 'IC' : 'OC', date),
          accountId:accId(accountCode),
          cashAccountId:accId(cashAccountCode),
          amount,
          date,
          description,
          proof:'',
          by:person,
          journalId
        };
        (kind === 'income' ? this.incomes : this.expenses).unshift(item);
        return item;
      };

      const pr1Date = d(-20);
      const po1Date = d(-18);
      const gr1Date = d(-17);
      const pr1Items = [
        { materialId:'mat2', qty:130000, note:'Cup produksi, stok minimal 2.000 Krt' },
        { materialId:'mat5', qty:130000, note:'Lid produksi, stok minimal 2.000 Krt' },
        { materialId:'mat6', qty:130000, note:'Straw produksi, stok minimal 2.000 Krt' },
        { materialId:'mat4', qty:3000, note:'Karton box' },
        { materialId:'mat7', qty:6000, note:'Lakban' }
      ];
      const pr1 = {
        id:'pr' + Date.now() + '1',
        code:code('PR', pr1Date),
        date:pr1Date,
        requesterId:'u5',
        requester:'Yanto',
        purpose:'Restock bahan kemasan untuk produksi bulan ini',
        status:'completed',
        items:pr1Items.map(item => ({ ...item, orderedQty:item.qty })),
        history:[
          { action:'submitted', ...actor('Yanto','Manager'), at:pr1Date, note:'' },
          { action:'approved', ...actor('Sari','Supervisor'), at:shiftISO(pr1Date,1), note:'' },
          { action:'po-approved', ...actor('Yanto','Manager'), at:po1Date, note:'PO/2026/11/0001' }
        ],
        rejectReason:''
      };
      this.purchaseRequests.unshift(pr1);
      const po1Items = [
        { materialId:'mat2', qty:130000, price:132 },
        { materialId:'mat5', qty:130000, price:39 },
        { materialId:'mat6', qty:130000, price:15 },
        { materialId:'mat4', qty:3000, price:3309 },
        { materialId:'mat7', qty:6000, price:31 }
      ];
      const po1Total = po1Items.reduce((sum, item) => sum + item.qty * item.price, 0);
      const po1AdditionalCosts = [
        { description:'Ongkos kirim', amount:750000, qty:1, subtotal:750000 },
        { description:'Biaya buruh bongkar', amount:250000, qty:2, subtotal:500000 }
      ];
      const po1AdditionalTotal = po1AdditionalCosts.reduce((sum, row) => sum + row.subtotal, 0);
      const po1GrandTotal = po1Total + po1AdditionalTotal;
      const po1 = {
        id:'po' + Date.now() + '1',
        code:code('PO', po1Date),
        date:po1Date,
        supplierId:'sup1',
        prId:pr1.id,
        prCode:pr1.code,
        paymentTerms:'30 hari',
        notes:'Pengadaan bahan kemasan produksi',
        status:'fully_received',
        items:po1Items.map(item => ({ ...item, receivedQty:item.qty, returnedQty:0 })),
        additionalCosts:po1AdditionalCosts,
        additionalTotal:po1AdditionalTotal,
        subtotal:po1Total,
        total:po1GrandTotal,
        createdBy:'Yanto',
        createdById:'u5',
        history:[
          { action:'submitted', ...actor('Yanto','Manager'), at:po1Date, note:'' },
          { action:'approved', ...actor('Sari','Supervisor'), at:shiftISO(po1Date,1), note:'' },
          { action:'received', ...actor('Yanto','Manager'), at:gr1Date, note:'GR/2026/11/0001' }
        ],
        rejectReason:''
      };
      this.purchaseOrders.unshift(po1);
      const gr1 = {
        id:'gr' + Date.now() + '1',
        code:code('GR', gr1Date),
        date:gr1Date,
        poId:po1.id,
        poCode:po1.code,
        supplierId:po1.supplierId,
        warehouseId:'wh1',
        deliveryNote:'SJ-SKM-1024',
        status:'posted',
        items:po1Items.map(item => ({ ...item })),
        total:po1Total,
        additionalCost:po1AdditionalTotal,
        apTotal:po1GrandTotal,
        journalId:'',
        payableId:'',
        createdBy:'Yanto',
        createdById:'u5',
        postedAt:gr1Date,
        history:[{ action:'draft', ...actor('Yanto','Manager'), at:gr1Date, note:'' }, { action:'posted', ...actor('Yanto','Manager'), at:gr1Date, note:'' }]
      };
      this.receipts.unshift(gr1);
      po1Items.forEach(item => addMaterialStock(item.materialId, 'wh1', item.qty, item.qty * item.price, 'receipt', 'receipt', gr1.id, gr1.code, gr1Date, item.price));
      gr1.journalId = post(gr1Date, 'Penerimaan barang ' + gr1.code, 'receipt', gr1.id, [
        { accountId:accId('1-1400'), debit:po1Total, credit:0, memo:'Persediaan ' + gr1.code },
        { accountId:accId('5-1100'), debit:po1AdditionalTotal, credit:0, memo:'Biaya tambahan ' + gr1.code },
        { accountId:accId('2-1100'), debit:0, credit:po1GrandTotal, memo:'Utang supplier ' + gr1.code }
      ]);
      const ap1 = {
        id:'ap' + Date.now() + '1',
        code:code('AP', gr1Date),
        supplierId:'sup1',
        receiptId:gr1.id,
        receiptCode:gr1.code,
        poId:po1.id,
        poCode:po1.code,
        date:gr1Date,
        dueDate:shiftISO(gr1Date, 30),
        total:po1GrandTotal,
        paid:0,
        unpaid:po1GrandTotal,
        status:'unpaid',
        payments:[],
        history:[{ action:'created', ...actor('Yanto','Manager'), at:gr1Date, note:gr1.code }]
      };
      this.payables.unshift(ap1);
      gr1.payableId = ap1.id;
      const apPayDate = d(-5);
      const apPayAmount = 5000000;
      ap1.paid = apPayAmount;
      ap1.unpaid = ap1.total - apPayAmount;
      ap1.status = 'partial';
      const apPayCode = code('PP', apPayDate);
      ap1.payments.unshift({
        id:'pp' + Date.now() + '1',
        code:apPayCode,
        date:apPayDate,
        amount:apPayAmount,
        cashAccountId:accId('1-1200'),
        cashAccountName:'Bank BCA',
        note:'Pembayaran sebagian',
        proof:'',
        journalId:post(apPayDate, 'Pembayaran utang ' + ap1.code, 'payable-payment', ap1.id, [
          { accountId:accId('2-1100'), debit:apPayAmount, credit:0, memo:'Pelunasan utang' },
          { accountId:accId('1-1200'), debit:0, credit:apPayAmount, memo:'Kas keluar' }
        ]),
        by:'Yanto',
        byRole:'Manager',
        createdAt:apPayDate
      });
      ap1.history.push({ action:'payment', ...actor('Yanto','Manager'), at:apPayDate, note:apPayCode });

      const pr2Date = d(-14);
      const po2Date = d(-12);
      const gr2Date = d(-10);
      const pr2 = {
        id:'pr' + Date.now() + '2',
        code:code('PR', pr2Date),
        date:pr2Date,
        requesterId:'u5',
        requester:'Yanto',
        purpose:'Restock botol dan label produksi',
        status:'processing',
        items:[{ materialId:'mat1', qty:20000, note:'Botol PET', orderedQty:20000 }, { materialId:'mat3', qty:15000, note:'Label', orderedQty:15000 }],
        history:[
          { action:'submitted', ...actor('Yanto','Manager'), at:pr2Date, note:'' },
          { action:'approved', ...actor('Sari','Supervisor'), at:shiftISO(pr2Date,1), note:'' },
          { action:'po-approved', ...actor('Yanto','Manager'), at:po2Date, note:'PO/2026/11/0002' }
        ],
        rejectReason:''
      };
      this.purchaseRequests.unshift(pr2);
      const po2 = {
        id:'po' + Date.now() + '2',
        code:code('PO', po2Date),
        date:po2Date,
        supplierId:'sup2',
        prId:pr2.id,
        prCode:pr2.code,
        paymentTerms:'14 hari',
        notes:'Pengadaan botol dan label',
        status:'partially_received',
        items:[
          { materialId:'mat1', qty:20000, price:900, receivedQty:12000, returnedQty:0 },
          { materialId:'mat3', qty:15000, price:100, receivedQty:5000, returnedQty:0 }
        ],
        subtotal:19500000,
        total:19500000,
        createdBy:'Yanto',
        createdById:'u5',
        history:[
          { action:'submitted', ...actor('Yanto','Manager'), at:po2Date, note:'' },
          { action:'approved', ...actor('Sari','Supervisor'), at:shiftISO(po2Date,1), note:'' },
          { action:'received', ...actor('Yanto','Manager'), at:gr2Date, note:'GR/2026/11/0002' }
        ],
        rejectReason:''
      };
      this.purchaseOrders.unshift(po2);
      const gr2 = {
        id:'gr' + Date.now() + '2',
        code:code('GR', gr2Date),
        date:gr2Date,
        poId:po2.id,
        poCode:po2.code,
        supplierId:po2.supplierId,
        warehouseId:'wh1',
        deliveryNote:'SJ-AB-2048',
        status:'posted',
        items:[{ materialId:'mat1', qty:12000, price:900 }, { materialId:'mat3', qty:5000, price:100 }],
        total:11300000,
        journalId:'',
        payableId:'',
        createdBy:'Yanto',
        createdById:'u5',
        postedAt:gr2Date,
        history:[{ action:'draft', ...actor('Yanto','Manager'), at:gr2Date, note:'' }, { action:'posted', ...actor('Yanto','Manager'), at:gr2Date, note:'' }]
      };
      this.receipts.unshift(gr2);
      addMaterialStock('mat1', 'wh1', 12000, 10800000, 'receipt', 'receipt', gr2.id, gr2.code, gr2Date, 900);
      addMaterialStock('mat3', 'wh1', 5000, 500000, 'receipt', 'receipt', gr2.id, gr2.code, gr2Date, 100);
      gr2.journalId = post(gr2Date, 'Penerimaan barang ' + gr2.code, 'receipt', gr2.id, [
        { accountId:accId('1-1400'), debit:11300000, credit:0, memo:'Persediaan ' + gr2.code },
        { accountId:accId('2-1100'), debit:0, credit:11300000, memo:'Utang supplier ' + gr2.code }
      ]);
      const ap2 = {
        id:'ap' + Date.now() + '2',
        code:code('AP', gr2Date),
        supplierId:'sup2',
        receiptId:gr2.id,
        receiptCode:gr2.code,
        poId:po2.id,
        poCode:po2.code,
        date:gr2Date,
        dueDate:shiftISO(gr2Date, 14),
        total:11300000,
        paid:0,
        unpaid:11300000,
        status:'unpaid',
        payments:[],
        history:[{ action:'created', ...actor('Yanto','Manager'), at:gr2Date, note:gr2.code }]
      };
      this.payables.unshift(ap2);
      gr2.payableId = ap2.id;
      const gr3 = {
        id:'gr' + Date.now() + '3',
        code:code('GR', now),
        date:now,
        poId:po2.id,
        poCode:po2.code,
        supplierId:po2.supplierId,
        warehouseId:'wh1',
        deliveryNote:'SJ-AB-2051',
        status:'draft',
        items:[{ materialId:'mat3', qty:5000, price:100 }],
        total:500000,
        journalId:'',
        payableId:'',
        createdBy:'Sari',
        createdById:'u4',
        postedAt:'',
        history:[{ action:'draft', ...actor('Sari','Supervisor'), at:now, note:'' }]
      };
      this.receipts.unshift(gr3);

      const pr3Date = d(-5);
      const pr3 = {
        id:'pr' + Date.now() + '3',
        code:code('PR', pr3Date),
        date:pr3Date,
        requesterId:'u2',
        requester:'Fahri',
        purpose:'Kebutuhan bahan kemasan bulan depan',
        status:'submitted',
        items:[{ materialId:'mat2', qty:25000, note:'Cup', orderedQty:0 }, { materialId:'mat4', qty:500, note:'Karton', orderedQty:0 }],
        history:[{ action:'submitted', ...actor('Fahri','Sales'), at:pr3Date, note:'' }],
        rejectReason:''
      };
      this.purchaseRequests.unshift(pr3);
      const pr4Date = now;
      const pr4 = {
        id:'pr' + Date.now() + '4',
        code:code('PR', pr4Date),
        date:pr4Date,
        requesterId:'u1',
        requester:'Admin',
        purpose:'Rencana restock lid awal bulan',
        status:'draft',
        items:[{ materialId:'mat5', qty:10000, note:'Lid', orderedQty:0 }],
        history:[{ action:'draft', ...actor('Admin','Admin'), at:pr4Date, note:'' }],
        rejectReason:''
      };
      this.purchaseRequests.unshift(pr4);
      const po3Date = d(-1);
      const po3 = {
        id:'po' + Date.now() + '3',
        code:code('PO', po3Date),
        date:po3Date,
        supplierId:'sup3',
        prId:'',
        prCode:'',
        paymentTerms:'Cash',
        notes:'Pembelian tambahan label dan lakban',
        status:'pending_approval',
        items:[{ materialId:'mat2', qty:5000, price:132, receivedQty:0, returnedQty:0 }, { materialId:'mat7', qty:1000, price:31, receivedQty:0, returnedQty:0 }],
        subtotal:691000,
        total:691000,
        createdBy:'Admin',
        createdById:'u1',
        history:[{ action:'submitted', ...actor('Admin','Admin'), at:po3Date, note:'' }],
        rejectReason:''
      };
      this.purchaseOrders.unshift(po3);
      const po4Date = now;
      const po4 = {
        id:'po' + Date.now() + '4',
        code:code('PO', po4Date),
        date:po4Date,
        supplierId:'sup1',
        prId:'',
        prCode:'',
        paymentTerms:'30 hari',
        notes:'Draft pembelian karton box',
        status:'draft',
        items:[{ materialId:'mat4', qty:100, price:3309, receivedQty:0, returnedQty:0 }],
        subtotal:330900,
        total:330900,
        createdBy:'Admin',
        createdById:'u1',
        history:[{ action:'draft', ...actor('Admin','Admin'), at:po4Date, note:'' }],
        rejectReason:''
      };
      this.purchaseOrders.unshift(po4);

      const return1Date = d(-4);
      const return1 = {
        id:'prt' + Date.now() + '1',
        code:code('PRT', return1Date),
        date:return1Date,
        poId:po1.id,
        poCode:po1.code,
        supplierId:'sup1',
        warehouseId:'wh1',
        notes:'Cup penyok saat penerimaan',
        items:[{ materialId:'mat2', qty:100, price:132, condition:'damaged', action:'credit', note:'Cup penyok' }],
        total:13200,
        replaceTotal:0,
        creditTotal:13200,
        status:'posted',
        replacementStatus:'none',
        journalId:'',
        apAdjustments:[],
        createdBy:'Yanto',
        createdById:'u5',
        postedAt:return1Date,
        history:[{ action:'posted', ...actor('Yanto','Manager'), at:return1Date, note:'' }]
      };
      const po1Mat2 = po1.items.find(item => item.materialId === 'mat2');
      if (po1Mat2) po1Mat2.returnedQty = 100;
      addMaterialStock('mat2', 'wh1', -100, -13200, 'purchase-return', 'purchase-return', return1.id, return1.code, return1Date, 132);
      ap1.total = Math.max(0, ap1.total - 13200);
      ap1.unpaid = Math.max(0, ap1.unpaid - 13200);
      ap1.status = ap1.unpaid <= 0 ? 'paid' : 'partial';
      ap1.history.push({ action:'purchase-return-credit', ...actor('Yanto','Manager'), at:return1Date, note:return1.code });
      return1.apAdjustments.push({ payableId:ap1.id, payableCode:ap1.code, amount:13200 });
      return1.journalId = post(return1Date, 'Return pembelian ' + return1.code, 'purchase-return', return1.id, [
        { accountId:accId('2-1100'), debit:13200, credit:0, memo:'Potongan utang supplier' },
        { accountId:accId('1-1400'), debit:0, credit:13200, memo:'Persediaan keluar' }
      ]);
      this.purchaseReturns.unshift(return1);
      const return2Date = now;
      const return2 = {
        id:'prt' + Date.now() + '2',
        code:code('PRT', return2Date),
        date:return2Date,
        poId:po1.id,
        poCode:po1.code,
        supplierId:'sup1',
        warehouseId:'wh1',
        notes:'LID pecah, menunggu penggantian',
        items:[{ materialId:'mat5', qty:50, price:39, condition:'damaged', action:'replace', note:'LID pecah' }],
        total:1950,
        replaceTotal:1950,
        creditTotal:0,
        status:'posted',
        replacementStatus:'pending',
        journalId:'',
        apAdjustments:[],
        createdBy:'Yanto',
        createdById:'u5',
        postedAt:return2Date,
        history:[{ action:'posted', ...actor('Yanto','Manager'), at:return2Date, note:'' }]
      };
      const po1Mat5 = po1.items.find(item => item.materialId === 'mat5');
      if (po1Mat5) po1Mat5.returnedQty = 50;
      addMaterialStock('mat5', 'wh1', -50, -1950, 'purchase-return', 'purchase-return', return2.id, return2.code, return2Date, 39);
      return2.journalId = post(return2Date, 'Return pembelian ' + return2.code, 'purchase-return', return2.id, [
        { accountId:accId('1-1550'), debit:1950, credit:0, memo:'Klaim ganti barang' },
        { accountId:accId('1-1400'), debit:0, credit:1950, memo:'Persediaan keluar' }
      ]);
      this.purchaseReturns.unshift(return2);

      const makeProduction = (date, qty, overrides = {}, description = '', productId = 'p1') => {
        const product = this.product(productId);
        const rows = this.recipes.filter(recipe => recipe.productId === product.id).map(recipe => {
          const material = this.material(recipe.materialId);
          const standardQty = (Number(recipe.qtyPerUnit) || 0) * qty;
          const used = overrides[recipe.materialId] !== undefined ? overrides[recipe.materialId] : standardQty;
          return {
            materialId:recipe.materialId,
            standardQty,
            qty:used,
            price:this.materialBuyPrice(material),
            note:used !== standardQty ? 'Penyesuaian lapangan' : '',
            fromRecipe:true
          };
        });
        const totalCost = rows.reduce((sum, row) => sum + row.qty * row.price, 0);
        const prod = {
          id:'prd' + Date.now() + Math.random().toString(16).slice(2),
          code:productionCode(date),
          date,
          productId:product.id,
          warehouseId:'wh1',
          qty,
          description,
          status:'posted',
          materials:rows,
          totalCost,
          costPerUnit:qty > 0 ? totalCost / qty : 0,
          createdBy:'Yanto',
          createdById:'u5',
          createdByRole:'Manager',
          createdAt:date,
          updatedAt:date
        };
        product.stock = (Number(product.stock) || 0) + qty;
        rows.forEach(row => addMaterialStock(row.materialId, 'wh1', -row.qty, -(row.qty * row.price), 'production-usage', 'production', prod.id, prod.code, date, row.price));
        this.stockHistory.unshift({ id:'sh' + Date.now() + 'r' + productionSeq, code:prod.code, date, warehouseId:'wh1', description:'Produksi (hasil) ' + prod.code, by:'Yanto', byRole:'Manager', type:'production-result', refType:'production', refId:prod.id, refNumber:prod.code, items:[{ productId:product.id, qty }] });
        this.stockHistory.unshift({ id:'sh' + Date.now() + 'u' + productionSeq, code:prod.code, date, warehouseId:'wh1', description:'Produksi (pemakaian) ' + prod.code, by:'Yanto', byRole:'Manager', type:'production-usage', refType:'production', refId:prod.id, refNumber:prod.code, items:rows.map(row => ({ materialId:row.materialId, qty:-row.qty })) });
        this.productions.unshift(prod);
        this.productionLogs.unshift({ id:'plog' + Date.now() + Math.random().toString(16).slice(2), productionId:prod.id, at:date, user:'Yanto', role:'Manager', action:'buat', detail:'Produksi ' + prod.code + ' dibuat: ' + this.fmt(qty) + ' ' + product.unit + '.', reason:'' });
        return prod;
      };
      const prod1 = makeProduction(d(-7), 1250, {}, 'Batch produksi awal bulan', 'p1');
      const prod1b = makeProduction(d(-7), 1150, {}, 'Batch produksi awal bulan', 'p2');
      const prod1c = makeProduction(d(-7), 1350, {}, 'Batch produksi awal bulan', 'p3');
      const prod2 = makeProduction(d(-2), 1100, { mat2:9500 }, 'Batch produksi shift 2', 'p1');
      const prod2b = makeProduction(d(-2), 1200, {}, 'Batch produksi shift 2', 'p2');
      const prod2c = makeProduction(d(-2), 1050, {}, 'Batch produksi shift 2', 'p3');

      const prodToday = makeProduction(now, 1200, {}, 'Produksi hari ini', 'p1');
      const prodTodayB = makeProduction(now, 1150, {}, 'Produksi hari ini', 'p2');
      const prodTodayC = makeProduction(now, 1300, {}, 'Produksi hari ini', 'p3');
      this.seedDummyHppBulanan();
      const histMonth = previousMonthKey(now.slice(0, 7));
      const sepOrder1 = makeExcelOrder('c1', 'p1', 38288, 799001314, histMonth + '-15', 'Fahri');
      const sepOrder2 = makeExcelOrder('c2', 'p2', 423, 16111000, histMonth + '-20', 'Zainudin');
      const sepOrder3 = makeExcelOrder('c3', 'p3', 85, 3485000, histMonth + '-25', 'Fahri');

      const order1Date = d(-6);
      const order1 = makeOrder('c1', [['p1', 10], ['p2', 5]], 'pending', 'unpaid', order1Date, { orderBy:'Fahri' });
      const order2 = makeOrder('c2', [['p2', 20]], 'already', 'unpaid', d(-5), { orderBy:'Zainudin' });
      const order3 = makeOrder('c3', [['p1', 30], ['p3', 10]], 'shipping', 'partial', d(-4), { orderBy:'Fahri', radius:'offsite' });
      const order4 = makeOrder('c4', [['p3', 15]], 'success', 'paid', d(-3), { orderBy:'Zainudin' });
      const order5 = makeOrder('c5', [['p1', 25]], 'success', 'partial', d(-2), { orderBy:'Fahri' });
      const order6 = makeOrder('c6', [['p2', 8]], 'partial', 'partial', d(-1), { orderBy:'Zainudin' });
      const order7 = makeOrder('c7', [['p1', 12]], 'cancel', 'unpaid', d(-1), { orderBy:'Fahri' });
      const debtOrder = makeOrder('c9', [['p1', 6]], 'success', 'unpaid', d(-4), { orderBy:'Zainudin' });
      this.receivables.unshift({
        id:'rcdebt9', orderId:debtOrder.id, orderCode:debtOrder.code, customerId:'c9', sales:'Zainudin',
        schedule:debtOrder.schedule, due:debtOrder.dueDate || shiftISO(debtOrder.date, 14),
        total:debtOrder.total, cash:0, transfer:0, unpaid:debtOrder.total
      });
      const fundDate = d(-1);
      makeOrder('c1', [['p1', 4]], 'success', 'paid', fundDate, { orderBy:'Fahri', paymentMethod:'Tunai' });
      const fundFahriCredit = makeOrder('c3', [['p2', 3]], 'success', 'unpaid', fundDate, { orderBy:'Fahri', paymentMethod:'Kredit' });
      makeOrder('c2', [['p1', 2]], 'success', 'paid', fundDate, { orderBy:'Amri', paymentMethod:'Tunai' });
      const fundAmriCredit = makeOrder('c6', [['p2', 2]], 'success', 'unpaid', fundDate, { orderBy:'Amri', paymentMethod:'Kredit' });
      makeOrder('cNayla', [['p3', 2]], 'success', 'paid', fundDate, { orderBy:'Amri', paymentMethod:'Transfer' });
      makeOrder('c5', [['p1', 5]], 'success', 'paid', fundDate, { orderBy:'Admin', paymentMethod:'Tunai' });
      makeOrder('cHanif', [['p3', 3]], 'success', 'paid', fundDate, { orderBy:'Admin', paymentMethod:'Transfer' });
      const recFundFahri = makeReceivable(fundFahriCredit, 0, 0, shiftISO(fundDate, 14));
      const recFundAmri = makeReceivable(fundAmriCredit, 0, 0, shiftISO(fundDate, 14));
      makeCollection('Fahri', fundDate, 'processing', [recFundFahri], 250000);
      makeCollection('Amri', fundDate, 'processing', [recFundAmri], 350000);
      const todayCashOrder = makeOrder('c1', [['p1', 6]], 'success', 'paid', now, { orderBy:'Fahri', paymentMethod:'Tunai' });
      const todayTransferOrder = makeOrder('cNayla', [['p2', 3]], 'success', 'paid', now, { orderBy:'Amri', paymentMethod:'Transfer' });
      const todayCreditOrder = makeOrder('c3', [['p3', 2]], 'success', 'unpaid', now, { orderBy:'Fahri', paymentMethod:'Kredit' });
      this.orders.filter(order => order.paymentMethod === 'Transfer' && !order.transferAccountId).forEach(order => { order.transferAccountId = this.defaultBankAccountId; });
      const todayCollectionJournalId = post(now, 'Penagihan piutang ' + recFundAmri.orderCode, 'collection-payment', recFundAmri.id, [
        { accountId:accId('1-1100'), debit:400000, credit:0, memo:'Kas penagihan' },
        { accountId:accId('1-1300'), debit:0, credit:400000, memo:'Pelunasan piutang' }
      ]);
      recFundAmri.cash = (Number(recFundAmri.cash) || 0) + 400000;
      recFundAmri.unpaid = Math.max(0, (Number(recFundAmri.total) || 0) - recFundAmri.cash - (Number(recFundAmri.transfer) || 0));
      this.payments.unshift({ id:'pm' + Date.now() + 'today', orderId:recFundAmri.orderId, orderCode:recFundAmri.orderCode, customerId:recFundAmri.customerId, amount:400000, cash:400000, transfer:0, cashAccountId:accId('1-1100'), bankAccountId:'', journalId:todayCollectionJournalId, date:now, proof:'', by:'Admin' });
      makeCollection('Amri', now, 'processing', [recFundAmri], 400000);
      this.orders.filter(order => !['cancel','failed'].includes(order.status)).forEach(order => {
        const tax = Number(order.tax) || 0;
        const net = Math.max(0, (Number(order.total) || 0) - tax);
        const saleJournalId = post(order.date, 'Penjualan ' + order.code, 'order', order.id, [
          { accountId:accId('1-1300'), debit:Number(order.total) || 0, credit:0, memo:'Piutang penjualan' },
          { accountId:accId('4-1000'), debit:0, credit:net, memo:'Pendapatan penjualan' }
        ]);
        if (saleJournalId) order.saleJournalId = saleJournalId;
        const cogs = Number(order.costAtOrder) || (order.items || []).reduce((sum, item) => sum + (Number(this.product(item.productId).cost) || 0) * (Number(item.qty) || 0), 0);
        if (cogs > 0) {
          const cogsJournalId = post(order.date, 'HPP ' + order.code, 'order-cogs', order.id, [
            { accountId:accId('5-1000'), debit:cogs, credit:0, memo:'HPP penjualan' },
            { accountId:accId('1-1400'), debit:0, credit:cogs, memo:'Persediaan keluar' }
          ]);
          if (cogsJournalId) order.cogsJournalId = cogsJournalId;
        }
      });
      if (accId('5-1100') && accId('5-1700')) {
        const expensePeriod = previousMonthKey(now.slice(0, 7));
        const expenseDate = periodEndDate(expensePeriod);
        post(expenseDate, 'Beban operasional ' + monthLongLabel(expensePeriod), 'excel-monthly', 'excel-monthly-opex', [
          { accountId:accId('5-1100'), debit:135111770, credit:0, memo:'Beban operasional ' + expensePeriod },
          { accountId:accId('5-1700'), debit:11680000, credit:0, memo:'Biaya leasing ' + expensePeriod },
          { accountId:accId('1-1200'), debit:0, credit:146791770, memo:'Bank keluar' }
        ]);
      }
      this.seedDummyHppHarian();
      makeDelivery([order3], 'shipping', d(-3), 'Yanto');
      const dummyReturnDelivery = makeDelivery([order4, order5], 'success', d(-1), 'Sari');
      makeDelivery([order2], 'pending', now, 'Yanto');
      const todayDelivery = makeDelivery([todayCashOrder, todayTransferOrder, todayCreditOrder], 'success', now, 'Sari');
      const rec1 = makeReceivable(order5, 300000, 100000, shiftISO(order5.date, 14));
      const rec2 = makeReceivable(order4, order4.total, 0, shiftISO(order4.date, 14));
      const rec3 = makeReceivable(order6, 0, 0, shiftISO(order6.date, 14));
      const col1 = makeCollection('Fahri', d(-1), 'pending', [rec1], 400000);
      const col2 = makeCollection('Zainudin', d(-1), 'processing', [rec3], 0);
      const col3 = makeCollection('Zainudin', d(-1), 'success', [rec2], rec2.total);
      this.payments.unshift({ id:'pm' + Date.now() + '1', orderId:order4.id, orderCode:order4.code, customerId:order4.customerId, amount:rec2.total, cash:rec2.total, transfer:0, date:d(-1), proof:'', by:'Sari' });
      this.payments.unshift({ id:'pm' + Date.now() + '2', orderId:order5.id, orderCode:order5.code, customerId:order5.customerId, amount:400000, cash:300000, transfer:100000, date:d(-1), proof:'', by:'Fahri' });
      this.returns = (this.returns || []).filter(row => !row.isDummy);
      if (todayDelivery) {
        const todayReturn = {
          id:'rtoday' + Date.now(),
          code:code('RTN', now),
          orderId:todayCashOrder.id,
          deliveryId:todayDelivery.id,
          customerId:todayCashOrder.customerId,
          date:now,
          source:'delivery-check',
          status:'done',
          reason:'damaged',
          reasonNote:'Return hari ini dari Cek Pengiriman',
          items:[{
            productId:'p1',
            name:this.productName('p1'),
            qty:2, qtySales:2, qtyApproved:2, qtyReceived:2, qtyRestock:1, qtyReject:1,
            restockCause:'bocor', rejectCause:'lainnya', rejectReason:'Reject hari ini',
            resolution:'replace', photos:[]
          }],
          inspection:{ by:'Admin', at:now, warehouseId:'wh1', lines:[{ productId:'p1', name:this.productName('p1'), qtyApproved:2, qtyReceived:2, qtyRestock:1, qtyReject:1, restockCause:'bocor', rejectCause:'lainnya', rejectReason:'Reject hari ini' }] },
          history:[{ action:'done', by:'Admin', byRole:'Admin', at:now, note:'Return dummy hari ini' }],
          isDummy:true
        };
        this.returns.unshift(todayReturn);
        const returnedProduct = this.product('p1');
        if (returnedProduct.id) returnedProduct.stock = (Number(returnedProduct.stock) || 0) + 1;
      }
      this.returns.unshift({
        id:'r' + Date.now(),
        code:code('RTN', d(-1)),
        orderId:order5.id,
        deliveryId:dummyReturnDelivery ? dummyReturnDelivery.id : '',
        productId:'p1',
        name:this.productName('p1'),
        qty:1,
        price:this.productPrice(this.product('p1'), this.defaultPriceTypeId),
        type:'change',
        condition:'damaged',
        action:'discard',
        status:'pending',
        description:'Kemasan penyok saat diterima pelanggan',
        by:'Sari',
        date:d(-1)
      });
      this.returns.unshift({
        id:'rdummy' + Date.now(),
        code:code('RTN', d(-1)),
        orderId:order5.id,
        deliveryId:dummyReturnDelivery ? dummyReturnDelivery.id : '',
        customerId:order5.customerId,
        date:d(-1),
        source:'delivery-check',
        status:'done',
        items:[{
          productId:'p1',
          name:this.productName('p1'),
          qty:3,
          qtySales:3,
          qtyApproved:3,
          qtyReceived:3,
          qtyRestock:2,
          qtyReject:1,
          restockCause:'bocor',
          rejectCause:'lainnya',
          rejectReason:'Contoh reject dummy',
          photos:[]
        }],
        inspection:{ by:'Admin', at:d(-1), warehouseId:'wh1', lines:[{ productId:'p1', name:this.productName('p1'), qtyApproved:3, qtyReceived:3, qtyRestock:2, qtyReject:1, restockCause:'bocor', rejectCause:'lainnya', rejectReason:'Contoh reject dummy' }] },
        history:[{ action:'done', by:'Admin', byRole:'Admin', at:d(-1), note:'Contoh return untuk Laporan Harian' }],
        isDummy:true
      });
      this.opnames.unshift({ id:'op' + Date.now(), code:code('OP', d(-6)), date:d(-6), productId:'p2', warehouseId:'wh1', qty:-5, description:'Barang rusak di gudang', by:'Sari' });
      const todayOpnameProduct = this.product('p2');
      if (todayOpnameProduct.id) {
        todayOpnameProduct.stock = Math.max(0, (Number(todayOpnameProduct.stock) || 0) - 2);
        this.opnames.unshift({ id:'optoday' + Date.now(), code:code('OP', now), date:now, productId:'p2', warehouseId:'wh1', qty:-2, description:'Penyesuaian stok opname hari ini', by:'Sari' });
      }

      addFinance('income', 750000, d(-6), '4-9100', '1-1100', 'Pendapatan jasa pengiriman', 'Admin');
      addFinance('income', 2500000, d(-3), '4-9000', '1-1100', 'Pendapatan proyek distributor', 'Admin');
      addFinance('income', 1250000, d(-4), '4-9200', '1-1200', 'Komisi mitra distributor', 'Admin');
      addFinance('expense', 500000, d(-5), '5-1100', '1-1100', 'Operasional gudang', 'Admin');
      addFinance('expense', 4000000, d(-3), '5-1200', '1-1200', 'Gaji karyawan bulan ini', 'Admin');
      addFinance('expense', 350000, d(-2), '5-1300', '1-1100', 'BBM dan transportasi', 'Admin');
      [
        [d(-32), 14567560, '5-1600', 'Listrik produksi bulan lalu'],
        [d(-32), 2500000, '5-1610', 'Listrik operasional bulan lalu'],
        [d(-6), 15004587, '5-1600', 'Listrik produksi bulan berjalan'],
        [d(-6), 2600000, '5-1610', 'Listrik operasional bulan berjalan']
      ].forEach(([date, amount, accountCode, description]) => addFinance('expense', amount, date, accountCode, '1-1200', description, 'Admin'));
      addFinance('income', 450000, now, '4-9100', '1-1100', 'Pendapatan jasa kirim hari ini', 'Admin');
      addFinance('expense', 125000, now, '5-1100', '1-1110', 'Pengeluaran kas kecil hari ini', 'Admin');

      [
        { materialId:'mat14', date:d(-30), note:'Pemakaian mesin filling' },
        { materialId:'mat15', date:d(-10), note:'Pemakaian hand pallet' }
      ].forEach((item, index) => {
        const tool = this.material(item.materialId);
        if (!tool.id) return;
        const qty = 1;
        const price = Number(tool.avgCost) || Number(tool.purchasePrice) || 0;
        const total = qty * price;
        tool.stock = Math.max(0, (Number(tool.stock) || 0) - qty);
        tool.stockValue = Math.max(0, (Number(tool.stockValue) || 0) - total);
        tool.avgCost = tool.stock > 0 ? tool.stockValue / tool.stock : price;
        const id = 'ts' + Date.now() + index;
        const refNumber = code('TS', item.date, index + 1);
        const journalId = post(item.date, 'Pemakaian alat ' + tool.name, 'tool-spending', id, [
          { accountId:accId('5-1800'), debit:total, credit:0, memo:'Pemakaian alat ' + tool.name },
          { accountId:accId('1-1600'), debit:0, credit:total, memo:'Pemakaian alat ' + tool.name }
        ]);
        this.toolSpendings.unshift({ id, code:refNumber, date:item.date, materialId:tool.id, warehouseId:'wh1', qty, price, total, category:'Operasional Produksi', note:item.note, by:'Yanto', byRole:'Manager', createdAt:todayISO(), journalId });
        this.stockMovements.unshift({ id:'mv' + Date.now() + index, date:item.date, materialId:tool.id, warehouseId:'wh1', type:'tool-usage', qty:-qty, value:-total, unitCost:price, refType:'tool-spending', refId:id, refNumber, createdAt:todayISO() });
        this.stockHistory.unshift({ id:'sh' + Date.now() + 't' + index, code:refNumber, date:item.date, warehouseId:'wh1', description:'Pemakaian alat ' + tool.name + ' — ' + item.note, by:'Yanto', byRole:'Manager', type:'tool-usage', refType:'tool-spending', refId:id, refNumber, items:[{ materialId:tool.id, qty:-qty }] });
      });

      post(d(-2), 'Penyesuaian beban operasional', 'manual', '', [
        { accountId:accId('5-1100'), debit:150000, credit:0, memo:'Penyesuaian operasional' },
        { accountId:accId('1-1100'), debit:0, credit:150000, memo:'Kas keluar' }
      ]);

      this.reportFrom = now.slice(0, 8) + '01';
      this.reportTo = now;
      this.selectedOrderId = order3.id;
      this.selectedDeliveryId = this.deliveries[0]?.id || null;
      this.selectedCollectionId = col1.id;
      this.prSelectedId = pr2.id;
      this.poSelectedId = po2.id;
      this.receiptSelectedId = gr2.id;
      this.purchaseReturnSelectedId = return1.id;
      this.productionSelectedId = prod1.id;
      this.stockTab = 'production';
      this.materialStockTab = 'active';
      this.rebuildAllMaterialCosts();
      this.ensureAttendanceRecaps();
      this.ensureSalesReturnData();
      this.stockLedgerMigrated = false;
      this.ensureProductStockLedger();
      this.ensureDailyReportData();
      this.seedDummyDailyReports();
      this.seedDummyDailyFunds();
      this.ensureHppBulananPerProduct();
      this.ensurePayrollBpjsKes();
      this.ensureUserSalesTypes();
      this.persist();
      if (!this.canvasMode) this.notify('Data dummy berhasil diisi. Silakan jelajahi modul aplikasi.');
      this.go('dashboard');
    },
    resetDemo() {
      this.askConfirm('reset-data', null, 'Reset data demo?', 'Semua perubahan (order, pembayaran, stok, pengguna) akan dikembalikan ke data awal.');
    },
    settingsTab: 'profile',
    settingsForm: { name:'Admin', username:'admin', email:'admin@abimineral.com' },
    passwordForm: { current:'', next:'', confirmation:'' },
    saveProfile(confirmed = false) {
      const user = this.currentUserRecord;
      if (!user) { this.notify('Sesi login tidak ditemukan', 'error'); return; }
      if (!this.settingsForm.name || !this.settingsForm.username) { this.notify('Nama dan username wajib diisi', 'error'); return; }
      const username = String(this.settingsForm.username).trim().toLowerCase();
      if (this.users.some(u => u.id !== user.id && String(u.username).toLowerCase() === username)) {
        this.notify('Username sudah dipakai pengguna lain', 'error');
        return;
      }
      if (!confirmed) {
        this.askSave('save-profile', null, 'Profil ' + this.settingsForm.name + ' akan disimpan.', 'Simpan');
        return;
      }
      user.name = this.settingsForm.name;
      user.username = username;
      user.email = this.settingsForm.email;
      this.syncProfileForm();
      this.persist();
      this.notify('Profil berhasil disimpan');
    },
    savePassword(confirmed = false) {
      const user = this.currentUserRecord;
      if (!user) { this.notify('Sesi login tidak ditemukan', 'error'); return; }
      if (String(user.password || DEMO_PASSWORD) !== this.passwordForm.current) {
        this.notify('Kata sandi saat ini salah', 'error');
        return;
      }
      if (!this.passwordForm.next || this.passwordForm.next.length < 6) {
        this.notify('Kata sandi baru minimal 6 karakter', 'error');
        return;
      }
      if (this.passwordForm.next !== this.passwordForm.confirmation) {
        this.notify('Konfirmasi kata sandi tidak sama', 'error');
        return;
      }
      if (!confirmed) {
        this.askSave('save-password', null, 'Kata sandi akun akan diperbarui.', 'Simpan');
        return;
      }
      user.password = this.passwordForm.next;
      this.passwordForm = { current:'', next:'', confirmation:'' };
      this.persist();
      this.notify('Kata sandi berhasil diperbarui');
    }
  };
}
