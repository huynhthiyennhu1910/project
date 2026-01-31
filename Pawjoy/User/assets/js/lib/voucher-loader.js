/**
 * Voucher Loader - Load và filter voucher từ admin
 */

// Vouchers Data từ Admin-vouchers.js
const adminVouchersData = [
  {
    id: 1,
    code: 'WELCOMEPAW',
    name: 'Chào mừng khách hàng mới',
    voucherType: 'pawjoy',
    type: 'percentage',
    value: '20%',
    maxDiscount: '100K',
    minOrder: '200K',
    usage: 245,
    maxUsage: 1000,
    startDate: '01/01/2025',
    endDate: '31/12/2026',
    status: 'active',
    services: ['Tất cả dịch vụ'],
    conditions: 'Áp dụng cho khách hàng mới đăng ký',
    applicableShops: 'Toàn sàn'
  },
  {
    id: 2,
    code: 'SPA50K',
    name: 'Giảm 50K dịch vụ Spa',
    voucherType: 'shop',
    shopName: 'Pet Wow',
    type: 'fixed',
    value: '50K',
    maxDiscount: '50K',
    minOrder: '300K',
    usage: 189,
    maxUsage: 500,
    startDate: '15/12/2025',
    endDate: '31/12/2025',
    status: 'active',
    services: ['Spa'],
    conditions: 'Áp dụng cho đơn từ 300K'
  },
  {
    id: 3,
    code: 'VET30',
    name: 'Giảm 30% dịch vụ thăm khám',
    voucherType: 'shop',
    shopName: '2VET',
    type: 'percentage',
    value: '30%',
    maxDiscount: '150K',
    minOrder: '250K',
    usage: 156,
    maxUsage: 300,
    startDate: '01/12/2025',
    endDate: '31/12/2025',
    status: 'active',
    services: ['Thăm khám'],
    conditions: 'Áp dụng cho dịch vụ thăm khám'
  },
  {
    id: 6,
    code: 'PAO20',
    name: 'Giảm 20% dịch vụ Spa',
    voucherType: 'shop',
    shopName: 'PAO PET',
    type: 'percentage',
    value: '20%',
    maxDiscount: '80K',
    minOrder: '350K',
    usage: 89,
    maxUsage: 200,
    startDate: '01/12/2025',
    endDate: '31/12/2025',
    status: 'active',
    services: ['Spa'],
    conditions: 'Áp dụng cho dịch vụ Spa tại PAO PET'
  }
];

/**
 * Parse date từ format DD/MM/YYYY
 */
function parseDate(dateStr) {
  if (!dateStr) return null;
  const parts = dateStr.split('/');
  if (parts.length !== 3) return null;
  return new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
}

/**
 * Kiểm tra voucher có đang hoạt động không
 */
function isVoucherActive(voucher) {
  if (voucher.status !== 'active') return false;
  
  const now = new Date();
  const startDate = parseDate(voucher.startDate);
  const endDate = parseDate(voucher.endDate);
  
  if (!startDate || !endDate) return false;
  
  // Set endDate đến cuối ngày
  endDate.setHours(23, 59, 59, 999);
  
  return now >= startDate && now <= endDate;
}

/**
 * Kiểm tra voucher có áp dụng cho cửa hàng không
 */
function isVoucherApplicableToStore(voucher, storeName) {
  if (!storeName) return false;
  
  // Nếu là shop voucher, kiểm tra shopName
  if (voucher.voucherType === 'shop') {
    return voucher.shopName === storeName;
  }
  
  // Nếu là pawjoy voucher, kiểm tra applicableShops
  if (voucher.voucherType === 'pawjoy') {
    if (!voucher.applicableShops || voucher.applicableShops === 'Toàn sàn') {
      return true;
    }
    const shops = voucher.applicableShops.split(',').map(s => s.trim());
    return shops.includes(storeName);
  }
  
  return false;
}

/**
 * Lấy voucher đang hoạt động cho một cửa hàng
 */
function getActiveVouchersForStore(storeName) {
  return adminVouchersData.filter(voucher => {
    return isVoucherActive(voucher) && isVoucherApplicableToStore(voucher, storeName);
  });
}

/**
 * Lấy tất cả voucher đang hoạt động
 */
function getAllActiveVouchers() {
  return adminVouchersData.filter(voucher => isVoucherActive(voucher));
}

/**
 * Lấy voucher riêng của shop (không bao gồm PawJoy voucher)
 */
function getShopSpecificVouchers(storeName) {
  return adminVouchersData.filter(voucher => {
    return isVoucherActive(voucher) && 
           voucher.voucherType === 'shop' && 
           voucher.shopName === storeName;
  });
}

// Export functions
if (typeof window !== 'undefined') {
  window.getActiveVouchersForStore = getActiveVouchersForStore;
  window.getAllActiveVouchers = getAllActiveVouchers;
  window.getShopSpecificVouchers = getShopSpecificVouchers;
  window.adminVouchersData = adminVouchersData;
}

