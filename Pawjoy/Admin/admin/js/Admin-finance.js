// Finance Stats Data - Quy mô thực tế: 30-40 triệu
const financeStats = {
  currentMonth: {
    gmv: 37450000,         // Tổng giá trị giao dịch: 37.45 triệu (95 đơn x ~394k/đơn)
    commission: 2996000,   // Phí hoa hồng (8% của GMV): 2.996 triệu
    serviceFee: 1498000,  // Phí dịch vụ: 1.498 triệu (4% của GMV)
    revenue: 4494000      // Doanh thu hệ thống (commission + serviceFee): 4.494 triệu
  },
  previousMonth: {
    gmv: 31250000,         // 31.25 triệu
    commission: 2500000,   // 2.5 triệu
    serviceFee: 1250000,  // 1.25 triệu
    revenue: 3750000      // 3.75 triệu
  }
};

// Format currency
function formatCurrency(amount) {
  if (amount >= 1000000000) {
    return `₫${(amount / 1000000000).toFixed(2)}B`;
  } else if (amount >= 1000000) {
    return `₫${(amount / 1000000).toFixed(1)}M`;
  } else if (amount >= 1000) {
    return `₫${(amount / 1000).toFixed(0)}K`;
  }
  return `₫${amount.toLocaleString('vi-VN')}`;
}

// Calculate percentage change
function calculateChange(current, previous) {
  if (previous === 0) return { value: 0, isPositive: true };
  const change = ((current - previous) / previous) * 100;
  return {
    value: Math.abs(change).toFixed(1),
    isPositive: change >= 0
  };
}

// Update Finance Stats
function updateFinanceStats() {
  const stats = financeStats.currentMonth;
  const prevStats = financeStats.previousMonth;
  
  // GMV
  const gmvChange = calculateChange(stats.gmv, prevStats.gmv);
  document.getElementById('totalGMV').textContent = formatCurrency(stats.gmv);
  document.getElementById('gmvChange').innerHTML = 
    `<i class="fas fa-arrow-${gmvChange.isPositive ? 'up' : 'down'} mr-1"></i>${gmvChange.isPositive ? '+' : '-'}${gmvChange.value}%`;
  document.getElementById('gmvChange').className = `text-sm font-semibold ${gmvChange.isPositive ? 'text-accent' : 'text-red-600'}`;
  
  // Revenue
  const revenueChange = calculateChange(stats.revenue, prevStats.revenue);
  document.getElementById('totalRevenue').textContent = formatCurrency(stats.revenue);
  document.getElementById('revenueChange').innerHTML = 
    `<i class="fas fa-arrow-${revenueChange.isPositive ? 'up' : 'down'} mr-1"></i>${revenueChange.isPositive ? '+' : '-'}${revenueChange.value}%`;
  document.getElementById('revenueChange').className = `text-sm font-semibold ${revenueChange.isPositive ? 'text-accent' : 'text-red-600'}`;
  
  // Commission
  const commissionChange = calculateChange(stats.commission, prevStats.commission);
  document.getElementById('totalCommission').textContent = formatCurrency(stats.commission);
  document.getElementById('commissionChange').innerHTML = 
    `<i class="fas fa-arrow-${commissionChange.isPositive ? 'up' : 'down'} mr-1"></i>${commissionChange.isPositive ? '+' : '-'}${commissionChange.value}%`;
  document.getElementById('commissionChange').className = `text-sm font-semibold ${commissionChange.isPositive ? 'text-accent' : 'text-red-600'}`;
  
  // Service Fee
  const serviceFeeChange = calculateChange(stats.serviceFee, prevStats.serviceFee);
  document.getElementById('totalServiceFee').textContent = formatCurrency(stats.serviceFee);
  document.getElementById('serviceFeeChange').innerHTML = 
    `<i class="fas fa-arrow-${serviceFeeChange.isPositive ? 'up' : 'down'} mr-1"></i>${serviceFeeChange.isPositive ? '+' : '-'}${serviceFeeChange.value}%`;
  document.getElementById('serviceFeeChange').className = `text-sm font-semibold ${serviceFeeChange.isPositive ? 'text-accent' : 'text-red-600'}`;
  
  // Available Balance = GMV - Total Paid to Shops
  const totalPaidToShops = payoutsData
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amountValue, 0);
  const availableBalance = stats.gmv - totalPaidToShops;
  document.getElementById('availableBalance').textContent = formatCurrency(availableBalance);
}

// Helper function to parse price string to number
function parsePrice(priceStr) {
  return parseInt(priceStr.replace(/[^\d]/g, ''));
}

// Helper function to parse commission string to number
function parseCommission(commissionStr) {
  return parseInt(commissionStr.replace(/[^\d]/g, ''));
}

// Helper function to calculate payout data from order list
function calculatePayoutFromOrders(orderList) {
  const totalCustomerPayment = orderList.reduce((sum, order) => sum + order.customerPayment, 0);
  const totalCommission = orderList.reduce((sum, order) => sum + order.commission, 0);
  const amountValue = totalCustomerPayment - totalCommission;
  const amount = amountValue >= 1000000 
    ? `₫${(amountValue / 1000000).toFixed(1)}M` 
    : `₫${(amountValue / 1000).toFixed(0)}K`;
  return { totalCustomerPayment, totalCommission, amountValue, amount };
}

// Payouts data - Số tiền = Số tiền khách trả - 8% hoa hồng
// Tổng GMV: ₫37.45M (95 đơn), Tổng hoa hồng: ₫2.996M (8%), Tổng phí dịch vụ: ₫1.498M
// AOV: ~394k/đơn (nằm trong 250k-500k)
const payoutsData = [
  {
    id: 1,
    partner: 'Pet Wow',
    bankAccount: 'VCB - 1234567890',
    orderList: [
      // Tổng: 11,235,000 GMV, 898,800 commission (30% của tổng)
      { orderId: 'BK20250001', date: '15/01/2025', customerPayment: 385000, commission: 30800 },
      { orderId: 'BK20250006', date: '18/01/2025', customerPayment: 420000, commission: 33600 },
      { orderId: 'BK20250015', date: '22/01/2025', customerPayment: 395000, commission: 31600 },
      { orderId: 'BK20250021', date: '25/01/2025', customerPayment: 450000, commission: 36000 },
      { orderId: 'BK20250030', date: '30/01/2025', customerPayment: 386500, commission: 30920 },
      { orderId: 'BK20250035', date: '02/02/2025', customerPayment: 320000, commission: 25600 },
      { orderId: 'BK20250042', date: '05/02/2025', customerPayment: 410000, commission: 32800 },
      { orderId: 'BK20250048', date: '08/02/2025', customerPayment: 375000, commission: 30000 },
      { orderId: 'BK20250055', date: '12/02/2025', customerPayment: 395000, commission: 31600 },
      { orderId: 'BK20250061', date: '15/02/2025', customerPayment: 425000, commission: 34000 },
      { orderId: 'BK20250068', date: '18/02/2025', customerPayment: 380000, commission: 30400 },
      { orderId: 'BK20250072', date: '20/02/2025', customerPayment: 365000, commission: 29200 },
      { orderId: 'BK20250078', date: '23/02/2025', customerPayment: 400000, commission: 32000 },
      { orderId: 'BK20250085', date: '26/02/2025', customerPayment: 390000, commission: 31200 },
      { orderId: 'BK20250091', date: '28/02/2025', customerPayment: 415000, commission: 33200 },
      { orderId: 'BK20250095', date: '01/03/2025', customerPayment: 385000, commission: 30800 },
      { orderId: 'BK20250102', date: '03/03/2025', customerPayment: 405000, commission: 32400 },
      { orderId: 'BK20250108', date: '06/03/2025', customerPayment: 370000, commission: 29600 },
      { orderId: 'BK20250115', date: '09/03/2025', customerPayment: 395000, commission: 31600 },
      { orderId: 'BK20250122', date: '12/03/2025', customerPayment: 410000, commission: 32800 },
      { orderId: 'BK20250128', date: '15/03/2025', customerPayment: 380000, commission: 30400 },
      { orderId: 'BK20250135', date: '18/03/2025', customerPayment: 425000, commission: 34000 },
      { orderId: 'BK20250142', date: '21/03/2025', customerPayment: 400000, commission: 32000 },
      { orderId: 'BK20250148', date: '24/03/2025', customerPayment: 390000, commission: 31200 },
      { orderId: 'BK20250155', date: '27/03/2025', customerPayment: 415000, commission: 33200 },
      { orderId: 'BK20250162', date: '30/03/2025', customerPayment: 385000, commission: 30800 },
      { orderId: 'BK20250168', date: '02/04/2025', customerPayment: 405000, commission: 32400 },
      { orderId: 'BK20250175', date: '05/04/2025', customerPayment: 370000, commission: 29600 }
    ],
    date: '15/01/2025',
    dateValue: '2025-01-15',
    method: 'Chuyển khoản',
    status: 'completed'
  },
  {
    id: 2,
    partner: 'PAO PET',
    bankAccount: 'TCB - 0987654321',
    orderList: [
      // Tổng: 7,490,000 GMV, 599,200 commission (20% của tổng)
      { orderId: 'BK20250007', date: '18/01/2025', customerPayment: 350000, commission: 28000 },
      { orderId: 'BK20250018', date: '24/01/2025', customerPayment: 320000, commission: 25600 },
      { orderId: 'BK20250027', date: '28/01/2025', customerPayment: 365000, commission: 29200 },
      { orderId: 'BK20250031', date: '31/01/2025', customerPayment: 380000, commission: 30400 },
      { orderId: 'BK20250038', date: '03/02/2025', customerPayment: 395000, commission: 31600 },
      { orderId: 'BK20250044', date: '06/02/2025', customerPayment: 340000, commission: 27200 },
      { orderId: 'BK20250051', date: '09/02/2025', customerPayment: 375000, commission: 30000 },
      { orderId: 'BK20250057', date: '12/02/2025', customerPayment: 360000, commission: 28800 },
      { orderId: 'BK20250064', date: '15/02/2025', customerPayment: 385000, commission: 30800 },
      { orderId: 'BK20250070', date: '18/02/2025', customerPayment: 410000, commission: 32800 },
      { orderId: 'BK20250076', date: '21/02/2025', customerPayment: 350000, commission: 28000 },
      { orderId: 'BK20250083', date: '24/02/2025', customerPayment: 365000, commission: 29200 },
      { orderId: 'BK20250089', date: '27/02/2025', customerPayment: 380000, commission: 30400 },
      { orderId: 'BK20250096', date: '01/03/2025', customerPayment: 395000, commission: 31600 },
      { orderId: 'BK20250103', date: '04/03/2025', customerPayment: 340000, commission: 27200 },
      { orderId: 'BK20250109', date: '07/03/2025', customerPayment: 375000, commission: 30000 },
      { orderId: 'BK20250116', date: '10/03/2025', customerPayment: 360000, commission: 28800 },
      { orderId: 'BK20250123', date: '13/03/2025', customerPayment: 385000, commission: 30800 },
      { orderId: 'BK20250129', date: '16/03/2025', customerPayment: 410000, commission: 32800 }
    ],
    date: '14/01/2025',
    dateValue: '2025-01-14',
    method: 'Chuyển khoản',
    status: 'completed'
  },
  {
    id: 3,
    partner: '2VET',
    bankAccount: 'ACB - 1122334455',
    orderList: [
      // Tổng: 9,362,500 GMV, 749,000 commission (25% của tổng)
      { orderId: 'BK20250003', date: '16/01/2025', customerPayment: 450000, commission: 36000 },
      { orderId: 'BK20250011', date: '20/01/2025', customerPayment: 420000, commission: 33600 },
      { orderId: 'BK20250019', date: '24/01/2025', customerPayment: 395000, commission: 31600 },
      { orderId: 'BK20250028', date: '29/01/2025', customerPayment: 380000, commission: 30400 },
      { orderId: 'BK20250034', date: '02/02/2025', customerPayment: 410000, commission: 32800 },
      { orderId: 'BK20250041', date: '05/02/2025', customerPayment: 365000, commission: 29200 },
      { orderId: 'BK20250047', date: '08/02/2025', customerPayment: 425000, commission: 34000 },
      { orderId: 'BK20250054', date: '11/02/2025', customerPayment: 350000, commission: 28000 },
      { orderId: 'BK20250060', date: '14/02/2025', customerPayment: 380000, commission: 30400 },
      { orderId: 'BK20250067', date: '17/02/2025', customerPayment: 405000, commission: 32400 },
      { orderId: 'BK20250073', date: '20/02/2025', customerPayment: 370000, commission: 29600 },
      { orderId: 'BK20250080', date: '23/02/2025', customerPayment: 390000, commission: 31200 },
      { orderId: 'BK20250086', date: '26/02/2025', customerPayment: 415000, commission: 33200 },
      { orderId: 'BK20250093', date: '28/02/2025', customerPayment: 385000, commission: 30800 },
      { orderId: 'BK20250100', date: '02/03/2025', customerPayment: 400000, commission: 32000 },
      { orderId: 'BK20250106', date: '05/03/2025', customerPayment: 365000, commission: 29200 },
      { orderId: 'BK20250113', date: '08/03/2025', customerPayment: 420000, commission: 33600 },
      { orderId: 'BK20250120', date: '11/03/2025', customerPayment: 350000, commission: 28000 },
      { orderId: 'BK20250126', date: '14/03/2025', customerPayment: 380000, commission: 30400 },
      { orderId: 'BK20250133', date: '17/03/2025', customerPayment: 405000, commission: 32400 },
      { orderId: 'BK20250140', date: '20/03/2025', customerPayment: 370000, commission: 29600 },
      { orderId: 'BK20250147', date: '23/03/2025', customerPayment: 390000, commission: 31200 },
      { orderId: 'BK20250154', date: '26/03/2025', customerPayment: 415000, commission: 33200 },
      { orderId: 'BK20250161', date: '29/03/2025', customerPayment: 385000, commission: 30800 },
      { orderId: 'BK20250167', date: '01/04/2025', customerPayment: 400000, commission: 32000 }
    ],
    date: '16/01/2025',
    dateValue: '2025-01-16',
    method: 'Chuyển khoản',
    status: 'processing'
  },
  {
    id: 4,
    partner: 'Tiệm nhà Sâu',
    bankAccount: 'MB - 9988776655',
    orderList: [
      // Tổng: 5,617,500 GMV, 449,400 commission (15% của tổng)
      { orderId: 'BK20250004', date: '17/01/2025', customerPayment: 375000, commission: 30000 },
      { orderId: 'BK20250012', date: '21/01/2025', customerPayment: 340000, commission: 27200 },
      { orderId: 'BK20250020', date: '25/01/2025', customerPayment: 320000, commission: 25600 },
      { orderId: 'BK20250026', date: '27/01/2025', customerPayment: 410000, commission: 32800 },
      { orderId: 'BK20250033', date: '01/02/2025', customerPayment: 365000, commission: 29200 },
      { orderId: 'BK20250039', date: '04/02/2025', customerPayment: 380000, commission: 30400 },
      { orderId: 'BK20250046', date: '07/02/2025', customerPayment: 350000, commission: 28000 },
      { orderId: 'BK20250052', date: '10/02/2025', customerPayment: 395000, commission: 31600 },
      { orderId: 'BK20250058', date: '13/02/2025', customerPayment: 360000, commission: 28800 },
      { orderId: 'BK20250065', date: '16/02/2025', customerPayment: 385000, commission: 30800 },
      { orderId: 'BK20250071', date: '19/02/2025', customerPayment: 420000, commission: 33600 },
      { orderId: 'BK20250077', date: '22/02/2025', customerPayment: 340000, commission: 27200 },
      { orderId: 'BK20250084', date: '25/02/2025', customerPayment: 375000, commission: 30000 },
      { orderId: 'BK20250090', date: '28/02/2025', customerPayment: 360000, commission: 28800 }
    ],
    date: '17/01/2025',
    dateValue: '2025-01-17',
    method: 'Chuyển khoản',
    status: 'processing'
  },
  {
    id: 5,
    partner: 'Lumi Pet Shop',
    bankAccount: 'VP - 5544332211',
    orderList: [
      // Tổng: 3,745,000 GMV, 299,600 commission (10% của tổng)
      { orderId: 'BK20250014', date: '22/01/2025', customerPayment: 280000, commission: 22400 },
      { orderId: 'BK20250023', date: '26/01/2025', customerPayment: 450000, commission: 36000 },
      { orderId: 'BK20250032', date: '01/02/2025', customerPayment: 320000, commission: 25600 },
      { orderId: 'BK20250037', date: '03/02/2025', customerPayment: 385000, commission: 30800 },
      { orderId: 'BK20250043', date: '06/02/2025', customerPayment: 350000, commission: 28000 },
      { orderId: 'BK20250050', date: '09/02/2025', customerPayment: 410000, commission: 32800 },
      { orderId: 'BK20250056', date: '12/02/2025', customerPayment: 365000, commission: 29200 },
      { orderId: 'BK20250063', date: '15/02/2025', customerPayment: 340000, commission: 27200 },
      { orderId: 'BK20250069', date: '18/02/2025', customerPayment: 380000, commission: 30400 },
      { orderId: 'BK20250075', date: '21/02/2025', customerPayment: 395000, commission: 31600 }
    ],
    date: '18/01/2025',
    dateValue: '2025-01-18',
    method: 'Chuyển khoản',
    status: 'requested'
  }
];

// Calculate and populate payout data from orderList
payoutsData.forEach(payout => {
  const calculated = calculatePayoutFromOrders(payout.orderList);
  payout.amount = calculated.amount;
  payout.amountValue = calculated.amountValue;
  payout.totalCustomerPayment = calculated.totalCustomerPayment;
  payout.totalCommission = calculated.totalCommission;
  payout.orders = payout.orderList.length;
});

// Transactions data - Cập nhật để khớp với dữ liệu mới
const transactionsData = [
  {
    id: 1,
    type: 'payout',
    title: 'Thanh toán cho đối tác',
    partner: 'Pet Wow',
    amount: '₫10.3M',
    amountValue: -10336200, // 11,235,000 - 898,800
    date: '15/01/2025 14:30',
    dateValue: '2025-01-15'
  },
  {
    id: 2,
    type: 'commission',
    title: 'Hoa hồng: Tắm vệ sinh cắt tỉa',
    partner: 'Pet Wow',
    orderId: 'BK20250001',
    amount: '₫30.8K',
    amountValue: 30800,
    date: '15/01/2025 10:20',
    dateValue: '2025-01-15'
  },
  {
    id: 3,
    type: 'refund',
    title: 'Hoàn tiền khách hàng',
    partner: 'Hệ thống',
    orderId: 'BK20250005',
    amount: '₫385K',
    amountValue: -385000,
    date: '13/01/2025 09:15',
    dateValue: '2025-01-13'
  },
  {
    id: 4,
    type: 'payout',
    title: 'Thanh toán cho đối tác',
    partner: 'PAO PET',
    amount: '₫6.9M',
    amountValue: -6900800, // 7,490,000 - 599,200
    date: '14/01/2025 16:45',
    dateValue: '2025-01-14'
  },
  {
    id: 5,
    type: 'commission',
    title: 'Hoa hồng: Tắm vệ sinh cắt tỉa',
    partner: 'PAO PET',
    orderId: 'BK20250007',
    amount: '₫28K',
    amountValue: 28000,
    date: '14/01/2025 11:30',
    dateValue: '2025-01-14'
  },
  {
    id: 6,
    type: 'commission',
    title: 'Hoa hồng: Khám bệnh cơ bản',
    partner: '2VET',
    orderId: 'BK20250003',
    amount: '₫36K',
    amountValue: 36000,
    date: '16/01/2025 09:15',
    dateValue: '2025-01-16'
  },
  {
    id: 7,
    type: 'service',
    title: 'Phí dịch vụ: Đặt lịch',
    partner: 'Hệ thống',
    amount: '₫15K',
    amountValue: 15000,
    date: '15/01/2025 08:00',
    dateValue: '2025-01-15'
  },
  {
    id: 8,
    type: 'commission',
    title: 'Hoa hồng: Tắm sấy',
    partner: 'Tiệm nhà Sâu',
    orderId: 'BK20250004',
    amount: '₫30K',
    amountValue: 30000,
    date: '17/01/2025 10:45',
    dateValue: '2025-01-17'
  },
  {
    id: 9,
    type: 'commission',
    title: 'Hoa hồng: Nhuộm + Tắm',
    partner: 'Lumi Pet Shop',
    orderId: 'BK20250023',
    amount: '₫36K',
    amountValue: 36000,
    date: '26/01/2025 14:20',
    dateValue: '2025-01-26'
  },
  {
    id: 10,
    type: 'service',
    title: 'Phí dịch vụ: Đặt lịch',
    partner: 'Hệ thống',
    amount: '₫15K',
    amountValue: 15000,
    date: '18/01/2025 09:30',
    dateValue: '2025-01-18'
  }
];

let currentPayoutFilter = { search: '', status: '', sort: 'newest' };
let currentTransactionFilter = { type: '' };
let currentDateRange = 'week'; // Mặc định: Tuần này

// Khởi tạo biểu đồ
function initCharts() {
  // Đợi Chart.js load xong
  if (typeof Chart === 'undefined') {
    console.warn('Chart.js chưa được load, đang thử lại...');
    setTimeout(initCharts, 200); // Thử lại sau 200ms
    return;
  }
  
  console.log('Chart.js đã sẵn sàng, bắt đầu khởi tạo biểu đồ...');
  
  // Revenue Chart - Doanh thu theo tháng
  const revenueCtx = document.getElementById('revenueChart');
  if (!revenueCtx) {
    console.error('Không tìm thấy element revenueChart');
  } else {
    // Xóa biểu đồ cũ nếu có
    if (window.revenueChartInstance) {
      window.revenueChartInstance.destroy();
    }
    try {
      window.revenueChartInstance = new Chart(revenueCtx, {
      type: 'line',
      data: {
        labels: ['T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
        datasets: [{
          label: 'Doanh thu hệ thống (triệu ₫)',
          data: [3.2, 3.5, 3.8, 4.2, 4.4, 4.5],
          borderColor: '#D97706',
          backgroundColor: 'rgba(217, 119, 6, 0.1)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#D97706',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 5
        }, {
          label: 'Hoa hồng (triệu ₫)',
          data: [2.1, 2.3, 2.5, 2.7, 2.9, 3.0],
          borderColor: '#059669',
          backgroundColor: 'rgba(5, 150, 105, 0.1)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#059669',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'bottom',
            labels: {
              font: { family: 'Plus Jakarta Sans', size: 12 },
              padding: 15
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(0, 0, 0, 0.05)' }
          },
          x: {
            grid: { display: false }
          }
        }
      }
    });
      console.log('Revenue Chart đã được khởi tạo thành công');
    } catch (error) {
      console.error('Lỗi khởi tạo Revenue Chart:', error);
    }
  }

  // Service Chart - Dòng tiền theo dịch vụ
  const serviceCtx = document.getElementById('serviceChart');
  if (!serviceCtx) {
    console.error('Không tìm thấy element serviceChart');
  } else {
    // Xóa biểu đồ cũ nếu có
    if (window.serviceChartInstance) {
      window.serviceChartInstance.destroy();
    }
    try {
      window.serviceChartInstance = new Chart(serviceCtx, {
      type: 'bar',
      data: {
        labels: ['Spa', 'Thăm khám'],
        datasets: [{
          label: 'Hoa hồng (triệu ₫)',
          data: [1.8, 1.2],
          backgroundColor: ['#D97706', '#059669'],
          borderRadius: 8,
          borderWidth: 0
        }, {
          label: 'Phí dịch vụ (triệu ₫)',
          data: [0.9, 0.6],
          backgroundColor: ['#F59E0B', '#10B981'],
          borderRadius: 8,
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'bottom',
            labels: {
              font: { family: 'Plus Jakarta Sans', size: 12 },
              padding: 15
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(0, 0, 0, 0.05)' }
          },
          x: {
            grid: { display: false }
          }
        }
      }
    });
      console.log('Service Chart đã được khởi tạo thành công');
    } catch (error) {
      console.error('Lỗi khởi tạo Service Chart:', error);
    }
  }
}

// Đợi DOM load xong mới khởi tạo charts
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM đã load xong');
  
  // Update finance stats
  updateFinanceStats();
  
  renderPayouts();
  renderTransactions();
  
  // Event listeners removed - filters now apply manually via "Áp dụng" button
  
  // Khởi tạo biểu đồ - thử ngay và nếu Chart.js chưa sẵn sàng thì sẽ retry
  initCharts();
});

// Backup: Nếu DOMContentLoaded không đủ, thử lại khi window load xong
window.addEventListener('load', function() {
  console.log('Window đã load xong');
  // Nếu biểu đồ chưa được khởi tạo, thử lại
  if (!window.revenueChartInstance || !window.serviceChartInstance) {
    console.log('Biểu đồ chưa được khởi tạo, đang thử lại...');
    setTimeout(initCharts, 500);
  }
});

// Render Payouts Table
function renderPayouts() {
  let filtered = [...payoutsData];
  
  // Search filter
  if (currentPayoutFilter.search) {
    const search = currentPayoutFilter.search.toLowerCase();
    filtered = filtered.filter(payout =>
      payout.partner.toLowerCase().includes(search) ||
      payout.bankAccount.toLowerCase().includes(search)
    );
  }
  
  // Status filter
  if (currentPayoutFilter.status) {
    filtered = filtered.filter(payout => payout.status === currentPayoutFilter.status);
  }
  
  // Sort
  switch (currentPayoutFilter.sort) {
    case 'newest':
      filtered.sort((a, b) => new Date(b.dateValue) - new Date(a.dateValue));
      break;
    case 'oldest':
      filtered.sort((a, b) => new Date(a.dateValue) - new Date(b.dateValue));
      break;
    case 'amount_desc':
      filtered.sort((a, b) => b.amountValue - a.amountValue);
      break;
    case 'amount_asc':
      filtered.sort((a, b) => a.amountValue - b.amountValue);
      break;
  }
  
  const statusBadges = {
    completed: '<span class="badge bg-green-100 text-green-700">Đã thanh toán</span>',
    processing: '<span class="badge bg-yellow-100 text-yellow-700">Đang xử lý</span>',
    requested: '<span class="badge bg-blue-100 text-blue-700">Yêu cầu rút tiền</span>'
  };
  
  const html = filtered.map(payout => `
    <tr class="hover:bg-cream transition">
      <td class="px-6 py-4">
        <p class="font-semibold text-dark">${payout.partner}</p>
        <p class="text-sm text-gray-500">${payout.bankAccount}</p>
      </td>
      <td class="px-6 py-4">
        <p class="text-lg font-bold text-dark">${payout.amount}</p>
      </td>
      <td class="px-6 py-4">
        <p class="font-semibold text-gray-600">${payout.orders} đơn</p>
      </td>
      <td class="px-6 py-4">
        <p class="text-gray-600">${payout.date}</p>
      </td>
      <td class="px-6 py-4">
        <span class="badge bg-blue-100 text-blue-700">
          <i class="fas fa-university mr-1"></i>${payout.method}
        </span>
      </td>
      <td class="px-6 py-4">
        ${statusBadges[payout.status]}
      </td>
      <td class="px-6 py-4">
        <div class="flex items-center justify-center gap-2">
          <button onclick="showPayoutModal(${payout.id})" class="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition" title="Xem chi tiết">
            <i class="fas fa-eye text-sm"></i>
          </button>
          ${payout.status === 'processing' || payout.status === 'requested' ? `
          <button onclick="approvePayout(${payout.id})" class="w-8 h-8 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition" title="Xác nhận thanh toán">
            <i class="fas fa-check text-sm"></i>
          </button>
          ` : ''}
        </div>
      </td>
    </tr>
  `).join('');
  
  document.getElementById('payoutsTableBody').innerHTML = html;
}

// Apply Payout Filters
function applyPayoutFilters() {
  currentPayoutFilter.search = document.getElementById('payoutSearch').value;
  currentPayoutFilter.status = document.getElementById('payoutStatusFilter').value;
  currentPayoutFilter.sort = document.getElementById('payoutSort').value;
  renderPayouts();
}

// Reset Payout Filters
function resetPayoutFilters() {
  currentPayoutFilter = { search: '', status: '', sort: 'newest' };
  document.getElementById('payoutSearch').value = '';
  document.getElementById('payoutStatusFilter').selectedIndex = 0;
  document.getElementById('payoutSort').selectedIndex = 0;
  renderPayouts();
}

// Render Transactions
function renderTransactions() {
  let filtered = [...transactionsData];
  
  // Type filter
  if (currentTransactionFilter.type) {
    filtered = filtered.filter(transaction => transaction.type === currentTransactionFilter.type);
  }
  
  // Sort by date (newest first)
  filtered.sort((a, b) => new Date(b.dateValue) - new Date(a.dateValue));
  
  const html = filtered.map(transaction => {
    // Xác định màu sắc và icon dựa trên loại giao dịch
    let iconClass, bgClass, textColor, amountColor, amountPrefix;
    
    if (transaction.type === 'commission' || transaction.type === 'service') {
      // Hoa hồng và Phí dịch vụ: màu xanh lá, dấu +, icon mũi tên lên
      iconClass = 'fa-arrow-up';
      bgClass = 'bg-green-100';
      textColor = 'text-green-600';
      amountColor = 'text-green-600';
      amountPrefix = '+';
    } else {
      // Thanh toán và Hoàn tiền: màu đỏ, dấu -, icon mũi tên xuống
      iconClass = 'fa-arrow-down';
      bgClass = 'bg-red-100';
      textColor = 'text-red-600';
      amountColor = 'text-red-600';
      amountPrefix = '-';
    }
    
    // Format số tiền
    const amountDisplay = transaction.amount.startsWith('+') || transaction.amount.startsWith('-') 
      ? transaction.amount 
      : `${amountPrefix}${transaction.amount}`;
    
    // Hiển thị mã đơn hàng cho hoa hồng
    const orderIdDisplay = transaction.orderId ? ` - ${transaction.orderId}` : '';
    
    // Hiển thị tên Shop rõ ràng cho thanh toán
    const partnerDisplay = transaction.type === 'payout' 
      ? `Shop: ${transaction.partner}` 
      : transaction.partner;
    
    return `
      <div class="flex items-center justify-between p-5 mb-3 hover:bg-cream rounded-xl transition border border-gray-100">
        <div class="flex items-center gap-4 flex-1">
          <div class="w-12 h-12 rounded-xl ${bgClass} ${textColor} flex items-center justify-center flex-shrink-0">
            <i class="fas ${iconClass}"></i>
          </div>
          <div class="flex-1">
            <p class="font-semibold text-dark mb-1">${transaction.title}${orderIdDisplay}</p>
            <p class="text-sm text-gray-600 mb-1">${partnerDisplay}</p>
            <p class="text-xs text-gray-400">${transaction.date}</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <i class="fas ${iconClass} ${amountColor} text-sm"></i>
          <p class="text-xl font-bold ${amountColor}">${amountDisplay}</p>
        </div>
      </div>
    `;
  }).join('');
  
  document.getElementById('transactionsList').innerHTML = html;
}

// Filter Transactions
function filterTransactions() {
  currentTransactionFilter.type = document.getElementById('transactionTypeFilter').value;
  renderTransactions();
}

// Show Approve Payout Confirm Modal
function showApprovePayoutConfirmModal(payoutId) {
  const payout = payoutsData.find(p => p.id === payoutId);
  if (!payout) {
    alert('Không tìm thấy thanh toán!');
    return;
  }
  
  const content = `
    <div class="text-center">
      <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
        <i class="fas fa-check-circle text-green-600 text-3xl"></i>
      </div>
      <h4 class="text-lg font-bold text-dark mb-2">Xác nhận thanh toán</h4>
      <p class="text-gray-600 mb-6">
        Bạn có chắc chắn muốn thanh toán <strong class="text-brand">${payout.amount}</strong> cho <strong>${payout.partner}</strong>?
      </p>
      <div class="flex gap-3">
        <button onclick="hideApprovePayoutConfirmModal()"
          class="btn-cancel flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold">
          <i class="fas fa-times mr-2"></i>Hủy
        </button>
        <button onclick="confirmApprovePayout(${payoutId})"
          class="flex-1 px-6 py-3 bg-brand text-white rounded-xl font-bold hover:bg-brandDark transition">
          <i class="fas fa-check mr-2"></i>Xác nhận
        </button>
      </div>
    </div>
  `;
  
  document.getElementById('approvePayoutConfirmContent').innerHTML = content;
  document.getElementById('approvePayoutConfirmModal').classList.remove('hidden');
  document.getElementById('approvePayoutConfirmModal').classList.add('flex');
}

// Hide Approve Payout Confirm Modal
function hideApprovePayoutConfirmModal() {
  document.getElementById('approvePayoutConfirmModal').classList.add('hidden');
  document.getElementById('approvePayoutConfirmModal').classList.remove('flex');
}

// Confirm Approve Payout
function confirmApprovePayout(payoutId) {
  const payout = payoutsData.find(p => p.id === payoutId);
  if (!payout) {
    alert('Không tìm thấy thanh toán!');
    return;
  }
  
  const now = new Date();
  const dateStr = now.toLocaleDateString('vi-VN');
  const dateTimeStr = `${dateStr} ${now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}`;
  const dateValue = now.toISOString().split('T')[0];
  
  payout.status = 'completed';
  payout.date = dateStr;
  payout.dateValue = dateValue;
  
  // Thêm transaction mới - Tự động sinh ra khi thanh toán
  transactionsData.unshift({
    id: transactionsData.length + 1,
    type: 'payout',
    title: 'Thanh toán cho đối tác',
    partner: payout.partner,
    amount: payout.amount, // Không có dấu +/-, sẽ được format trong renderTransactions
    amountValue: -payout.amountValue,
    date: dateTimeStr,
    dateValue: dateValue
  });
  
  renderPayouts();
  renderTransactions();
  updateFinanceStats(); // Cập nhật số dư khả dụng
  hidePayoutModal();
  hideApprovePayoutConfirmModal();
  
  // Hiển thị thông báo thành công
  showSuccessMessage('Đã xác nhận thanh toán thành công!');
}

// Approve Payout (giữ lại để tương thích)
function approvePayout(payoutId) {
  showApprovePayoutConfirmModal(payoutId);
}

// Reject Payout
function rejectPayout(payoutId) {
  const payout = payoutsData.find(p => p.id === payoutId);
  if (!payout) {
    alert('Không tìm thấy thanh toán!');
    return;
  }
  
  if (confirm(`Từ chối yêu cầu rút tiền ${payout.amount} của ${payout.partner}?`)) {
    payout.status = 'pending';
    renderPayouts();
    hidePayoutModal();
    alert('Đã từ chối yêu cầu rút tiền!');
  }
}

// Print Receipt
function printReceipt(payoutId) {
  const payout = payoutsData.find(p => p.id === payoutId);
  if (!payout) {
    alert('Không tìm thấy thanh toán!');
    return;
  }
  
  // Tạo nội dung biên nhận
  const receiptContent = `
    <div style="padding: 20px; font-family: Arial, sans-serif;">
      <h2 style="text-align: center; margin-bottom: 20px;">BIÊN NHẬN THANH TOÁN</h2>
      <div style="margin-bottom: 15px;">
        <strong>Đối tác:</strong> ${payout.partner}
      </div>
      <div style="margin-bottom: 15px;">
        <strong>Số tiền:</strong> ${payout.amount}
      </div>
      <div style="margin-bottom: 15px;">
        <strong>Ngày thanh toán:</strong> ${payout.date}
      </div>
      <div style="margin-bottom: 15px;">
        <strong>Phương thức:</strong> ${payout.method}
      </div>
      <div style="margin-bottom: 15px;">
        <strong>Tài khoản:</strong> ${payout.bankAccount}
      </div>
      <div style="margin-bottom: 15px;">
        <strong>Số đơn hàng:</strong> ${payout.orders}
      </div>
      <div style="margin-bottom: 15px;">
        <strong>Phí xử lý:</strong> ₫25,000
      </div>
    </div>
  `;
  
  // Mở cửa sổ in
  const printWindow = window.open('', '_blank');
  printWindow.document.write(`
    <html>
      <head>
        <title>Biên nhận thanh toán - ${payout.partner}</title>
      </head>
      <body>
        ${receiptContent}
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.print();
}

// Process Batch Payment - Show Modal
function processBatchPayment() {
  const pendingPayouts = payoutsData.filter(p => p.status === 'pending' || p.status === 'requested');
  if (pendingPayouts.length === 0) {
    alert('Không có thanh toán nào đang chờ xử lý!');
    return;
  }
  
  // Tính tổng số tiền
  const totalAmount = pendingPayouts.reduce((sum, p) => sum + p.amountValue, 0);
  const totalAmountFormatted = totalAmount >= 1000000 
    ? `₫${(totalAmount / 1000000).toFixed(1)}M` 
    : `₫${(totalAmount / 1000).toFixed(0)}K`;
  
  // Tính tổng số đơn
  const totalOrders = pendingPayouts.reduce((sum, p) => sum + p.orders, 0);
  
  const content = `
    <div class="text-center">
      <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-brand/10 flex items-center justify-center">
        <i class="fas fa-money-bill-wave text-brand text-3xl"></i>
      </div>
      <h4 class="text-xl font-bold text-dark mb-4">Xác nhận thanh toán hàng loạt</h4>
      
      <!-- Thông tin tổng quan -->
      <div class="card bg-cream mb-6">
        <div class="grid grid-cols-3 gap-4 text-center">
          <div>
            <p class="text-sm text-gray-600 mb-1">Số đối tác</p>
            <p class="text-2xl font-bold text-dark">${pendingPayouts.length}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600 mb-1">Tổng số tiền thực trả</p>
            <p class="text-2xl font-bold text-brand">${totalAmountFormatted}</p>
            <p class="text-xs text-gray-500 mt-1">(Đã trừ 8% hoa hồng)</p>
          </div>
          <div>
            <p class="text-sm text-gray-600 mb-1">Tổng số đơn</p>
            <p class="text-2xl font-bold text-dark">${totalOrders}</p>
          </div>
        </div>
      </div>
      
      <!-- Danh sách đối tác -->
      <div class="mb-6">
        <p class="text-sm font-semibold text-gray-700 mb-3 text-left">Danh sách đối tác sẽ được thanh toán:</p>
        <div class="space-y-2 max-h-60 overflow-y-auto">
          ${pendingPayouts.map(payout => `
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div class="flex-1">
                <p class="font-semibold text-dark">${payout.partner}</p>
                <p class="text-sm text-gray-500">${payout.orders} đơn hàng</p>
              </div>
              <div class="text-right">
                <p class="font-bold text-brand">${payout.amount}</p>
                <p class="text-xs text-gray-500">Thực trả</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      
      <p class="text-gray-600 mb-6 text-sm">
        Bạn có chắc chắn muốn thanh toán cho <strong>${pendingPayouts.length} đối tác</strong> với tổng số tiền <strong>${totalAmountFormatted}</strong>?<br>
        Hành động này sẽ cập nhật trạng thái tất cả các thanh toán thành "Đã thanh toán".
      </p>
      
      <div class="flex gap-3">
        <button onclick="hideBatchPaymentConfirmModal()"
          class="btn-cancel flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold">
          <i class="fas fa-times mr-2"></i>Hủy
        </button>
        <button onclick="confirmBatchPayment()"
          class="flex-1 px-6 py-3 bg-brand text-white rounded-xl font-bold hover:bg-brandDark transition">
          <i class="fas fa-check mr-2"></i>Xác nhận thanh toán
        </button>
      </div>
    </div>
  `;
  
  document.getElementById('batchPaymentConfirmContent').innerHTML = content;
  document.getElementById('batchPaymentConfirmModal').classList.remove('hidden');
  document.getElementById('batchPaymentConfirmModal').classList.add('flex');
}

// Hide Batch Payment Confirm Modal
function hideBatchPaymentConfirmModal() {
  document.getElementById('batchPaymentConfirmModal').classList.add('hidden');
  document.getElementById('batchPaymentConfirmModal').classList.remove('flex');
}

// Confirm Batch Payment
function confirmBatchPayment() {
  const pendingPayouts = payoutsData.filter(p => p.status === 'pending' || p.status === 'requested');
  if (pendingPayouts.length === 0) {
    alert('Không có thanh toán nào đang chờ xử lý!');
    hideBatchPaymentConfirmModal();
    return;
  }
  
  // Tính tổng số tiền
  const totalAmount = pendingPayouts.reduce((sum, p) => sum + p.amountValue, 0);
  const totalAmountFormatted = totalAmount >= 1000000 
    ? `₫${(totalAmount / 1000000).toFixed(1)}M` 
    : `₫${(totalAmount / 1000).toFixed(0)}K`;
  
  const now = new Date();
  const dateStr = now.toLocaleDateString('vi-VN');
  const dateTimeStr = `${dateStr} ${now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}`;
  const dateValue = now.toISOString().split('T')[0];
  
  // Cập nhật status và ngày cho tất cả pending payouts
  pendingPayouts.forEach(payout => {
    payout.status = 'completed';
    payout.date = dateStr;
    payout.dateValue = dateValue;
    
    // Thêm transaction mới vào danh sách - Tự động sinh ra khi thanh toán
    transactionsData.unshift({
      id: transactionsData.length + 1,
      type: 'payout',
      title: 'Thanh toán cho đối tác',
      partner: payout.partner,
      amount: payout.amount, // Không có dấu +/-, sẽ được format trong renderTransactions
      amountValue: -payout.amountValue,
      date: dateTimeStr,
      dateValue: dateValue
    });
  });
  
  // Render lại cả payouts và transactions
  updateFinanceStats(); // Cập nhật số dư khả dụng
  renderPayouts();
  renderTransactions();
  hideBatchPaymentConfirmModal();
  
  alert(`Đã thanh toán thành công cho ${pendingPayouts.length} đối tác!\nTổng số tiền: ${totalAmountFormatted}`);
}

// Payout Modal Functions
function showPayoutModal(payoutId) {
  const payout = payoutsData.find(p => p.id === payoutId);
  if (!payout) {
    alert('Không tìm thấy thanh toán!');
    return;
  }
  
  const statusBadges = {
    completed: '<span class="badge bg-green-100 text-green-700">Đã thanh toán</span>',
    processing: '<span class="badge bg-yellow-100 text-yellow-700">Đang xử lý</span>',
    requested: '<span class="badge bg-blue-100 text-blue-700">Yêu cầu rút tiền</span>',
    failed: '<span class="badge bg-red-100 text-red-700">Thất bại</span>'
  };

  // Format currency helper
  const formatOrderCurrency = (amount) => {
    if (amount >= 1000000) {
      return `₫${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `₫${(amount / 1000).toFixed(0)}K`;
    }
    return `₫${amount.toLocaleString('vi-VN')}`;
  };

  const orderListHTML = payout.orderList && payout.orderList.length > 0 ? `
    <div class="mt-6">
      <h4 class="text-lg font-bold text-dark mb-4">Danh sách đơn hàng</h4>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-cream">
            <tr>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Mã đơn</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Ngày đặt</th>
              <th class="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Tiền khách trả</th>
              <th class="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Hoa hồng (8%)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            ${payout.orderList.map(order => `
              <tr class="hover:bg-cream transition">
                <td class="px-4 py-3">
                  <span class="font-semibold text-dark">${order.orderId}</span>
                </td>
                <td class="px-4 py-3 text-gray-600">${order.date}</td>
                <td class="px-4 py-3 text-right font-semibold text-dark">${formatOrderCurrency(order.customerPayment)}</td>
                <td class="px-4 py-3 text-right font-semibold text-brand">-${formatOrderCurrency(order.commission)}</td>
              </tr>
            `).join('')}
            <tr class="bg-cream font-bold">
              <td colspan="2" class="px-4 py-3 text-dark">Tổng cộng</td>
              <td class="px-4 py-3 text-right text-dark">${formatOrderCurrency(payout.totalCustomerPayment)}</td>
              <td class="px-4 py-3 text-right text-brand">-${formatOrderCurrency(payout.totalCommission)}</td>
            </tr>
            <tr class="bg-brand/5 font-bold">
              <td colspan="3" class="px-4 py-3 text-dark">Số tiền thực trả cho shop</td>
              <td class="px-4 py-3 text-right text-brand text-lg">${payout.amount}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  ` : '';

  const content = `
    <div class="card bg-cream">
      <div class="grid grid-cols-2 gap-6">
        <!-- Cột trái -->
        <div class="space-y-4">
        <div>
            <p class="text-sm text-gray-600 mb-1">Đối tác</p>
          <p class="font-bold text-dark text-lg">${payout.partner}</p>
        </div>
        <div>
            <p class="text-sm text-gray-600 mb-1">Ngày yêu cầu</p>
          <p class="font-semibold text-dark">${payout.date}</p>
        </div>
        <div>
            <p class="text-sm text-gray-600 mb-1">Phương thức</p>
          <p class="font-semibold text-dark">${payout.method}</p>
        </div>
        <div>
            <p class="text-sm text-gray-600 mb-1">Số đơn hàng</p>
            <p class="font-semibold text-dark">${payout.orders} đơn</p>
          </div>
        </div>
        
        <!-- Cột phải -->
        <div class="space-y-4">
          <div>
            <p class="text-sm text-gray-600 mb-1">Số tiền thực trả</p>
            <p class="font-bold text-brand text-lg">${payout.amount}</p>
            <p class="text-xs text-gray-500 mt-1">(Đã trừ 8% hoa hồng)</p>
        </div>
        <div>
            <p class="text-sm text-gray-600 mb-1">Trạng thái</p>
            <div class="mt-1">${statusBadges[payout.status]}</div>
        </div>
        <div>
            <p class="text-sm text-gray-600 mb-1">Tài khoản</p>
            <p class="font-semibold text-dark">${payout.bankAccount}</p>
          </div>
        </div>
      </div>
    </div>

    ${orderListHTML}

    <div class="flex gap-3 mt-6">
    ${payout.status === 'requested' ? `
        <button onclick="rejectPayout(${payout.id})" class="flex-1 px-6 py-3 bg-red-100 text-red-700 rounded-xl font-semibold hover:bg-red-200 transition">
        <i class="fas fa-times mr-2"></i>Từ chối
      </button>
        <button onclick="approvePayout(${payout.id})" class="flex-1 px-6 py-3 bg-brand text-white rounded-xl font-bold hover:bg-brandDark transition">
        <i class="fas fa-check mr-2"></i>Phê duyệt
      </button>
      ` : payout.status === 'processing' ? `
        <button onclick="hidePayoutModal()" class="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition btn-cancel">
          <i class="fas fa-times mr-2"></i>Hủy
        </button>
        <button onclick="approvePayout(${payout.id})" class="flex-1 px-6 py-3 bg-brand text-white rounded-xl font-bold hover:bg-brandDark transition">
          <i class="fas fa-check mr-2"></i>Xác nhận thanh toán
        </button>
      ` : `
        <button onclick="hidePayoutModal()" class="w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition btn-cancel">
          <i class="fas fa-times mr-2"></i>Đóng
        </button>
    ${payout.status === 'completed' ? `
          <button onclick="printReceipt(${payout.id})" class="w-full px-6 py-3 bg-blue-100 text-blue-700 rounded-xl font-semibold hover:bg-blue-200 transition">
      <i class="fas fa-print mr-2"></i>In biên nhận
    </button>
    ` : ''}
      `}
    </div>
  `;

  document.getElementById('payoutContent').innerHTML = content;
  document.getElementById('payoutModal').classList.remove('hidden');
  document.getElementById('payoutModal').classList.add('flex');
}

function hidePayoutModal() {
  document.getElementById('payoutModal').classList.add('hidden');
  document.getElementById('payoutModal').classList.remove('flex');
}

// Filter by Date Range
function filterByDateRange() {
  const dateRange = document.getElementById('dateRangeFilter').value;
  currentDateRange = dateRange;
  
  const now = new Date();
  let startDate = new Date();
  
  switch (dateRange) {
    case 'today':
      startDate.setHours(0, 0, 0, 0);
      break;
    case 'week':
      startDate.setDate(now.getDate() - 7);
      break;
    case 'month':
      startDate.setMonth(now.getMonth() - 1);
      break;
    case 'year':
      startDate.setFullYear(now.getFullYear() - 1);
      break;
    case 'all':
      startDate = null; // Không giới hạn
      break;
  }
  
  // Lọc payouts
  renderPayouts();
  
  // Lọc transactions
  renderTransactions();
  
  // Cập nhật stats (có thể tính toán lại dựa trên date range)
  // updateFinanceStats();
}

// Export Report - Hiển thị modal xác nhận trước
function exportReport() {
  const dateRange = document.getElementById('dateRangeFilter').value;
  const dateRangeText = {
    'today': 'Hôm nay',
    'week': 'Tuần này',
    'month': 'Tháng này',
    'year': 'Năm nay',
    'all': 'Tất cả'
  }[dateRange] || 'Tất cả';
  
  // Hiển thị modal xác nhận
  showExportReportConfirmModal(dateRangeText);
}

// Show Export Report Confirm Modal
function showExportReportConfirmModal(dateRangeText) {
  const content = `
    <div class="text-center">
      <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-brand/10 flex items-center justify-center">
        <i class="fas fa-file-download text-brand text-3xl"></i>
      </div>
      <h4 class="text-lg font-bold text-dark mb-2">Xác nhận xuất báo cáo</h4>
      <p class="text-gray-600 mb-6">
        Bạn có muốn xuất báo cáo tài chính cho khoảng thời gian <strong>${dateRangeText}</strong> không?
      </p>
      <div class="flex gap-3">
        <button onclick="hideExportReportConfirmModal()"
          class="btn-cancel flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold">
          <i class="fas fa-times mr-2"></i>Không
        </button>
        <button onclick="confirmExportReport()"
          class="flex-1 px-6 py-3 bg-brand text-white rounded-xl font-bold hover:bg-brandDark transition">
          <i class="fas fa-check mr-2"></i>Có
        </button>
      </div>
    </div>
  `;
  
  document.getElementById('exportReportConfirmContent').innerHTML = content;
  document.getElementById('exportReportConfirmModal').classList.remove('hidden');
  document.getElementById('exportReportConfirmModal').classList.add('flex');
}

// Hide Export Report Confirm Modal
function hideExportReportConfirmModal() {
  document.getElementById('exportReportConfirmModal').classList.add('hidden');
  document.getElementById('exportReportConfirmModal').classList.remove('flex');
}

// Confirm Export Report - Thực hiện xuất báo cáo
function confirmExportReport() {
  const dateRange = document.getElementById('dateRangeFilter').value;
  const dateRangeText = {
    'today': 'Hôm nay',
    'week': 'Tuần này',
    'month': 'Tháng này',
    'year': 'Năm nay',
    'all': 'Tất cả'
  }[dateRange] || 'Tất cả';
  
  // Lấy dữ liệu hiện tại
  const stats = financeStats.currentMonth;
  const filteredPayouts = [...payoutsData];
  const filteredTransactions = [...transactionsData];
  
  // Tạo nội dung CSV
  let csvContent = '\uFEFF'; // UTF-8 BOM để hiển thị tiếng Việt đúng
  
  // Header
  csvContent += `BÁO CÁO TÀI CHÍNH PAWJOY - ${dateRangeText}\n`;
  csvContent += `Ngày xuất: ${new Date().toLocaleDateString('vi-VN')}\n\n`;
  
  // Tổng quan
  csvContent += `=== TỔNG QUAN ===\n`;
  csvContent += `Tổng giá trị giao dịch (GMV),${formatCurrency(stats.gmv).replace('₫', '').replace('M', ' triệu').replace('K', ' nghìn')}\n`;
  csvContent += `Tổng doanh thu hệ thống,${formatCurrency(stats.revenue).replace('₫', '').replace('M', ' triệu').replace('K', ' nghìn')}\n`;
  csvContent += `Tổng phí hoa hồng,${formatCurrency(stats.commission).replace('₫', '').replace('M', ' triệu').replace('K', ' nghìn')}\n`;
  csvContent += `Tổng phí dịch vụ,${formatCurrency(stats.serviceFee).replace('₫', '').replace('M', ' triệu').replace('K', ' nghìn')}\n\n`;
  
  // Lịch sử thanh toán cho shop
  csvContent += `=== LỊCH SỬ THANH TOÁN CHO SHOP ===\n`;
  csvContent += `Đối tác,Số tiền,Số đơn,Ngày thanh toán,Phương thức,Trạng thái\n`;
  filteredPayouts.forEach(payout => {
    csvContent += `${payout.partner},${payout.amount.replace('₫', '')},${payout.orders},${payout.date},${payout.method},${payout.status === 'completed' ? 'Đã thanh toán' : payout.status === 'processing' ? 'Đang xử lý' : 'Yêu cầu rút tiền'}\n`;
  });
  csvContent += `\n`;
  
  // Lịch sử giao dịch
  csvContent += `=== LỊCH SỬ GIAO DỊCH ===\n`;
  csvContent += `Loại,Tiêu đề,Đối tác/Mã đơn,Số tiền,Ngày giờ\n`;
  filteredTransactions.forEach(transaction => {
    const typeText = {
      'payout': 'Thanh toán cho đối tác',
      'commission': 'Hoa hồng',
      'service': 'Phí dịch vụ',
      'refund': 'Hoàn tiền'
    }[transaction.type] || transaction.type;
    
    const partnerInfo = transaction.orderId 
      ? `${transaction.partner} - ${transaction.orderId}`
      : transaction.partner;
    
    csvContent += `${typeText},${transaction.title},${partnerInfo},${transaction.amount.replace('₫', '')},${transaction.date}\n`;
  });
  
  // Tạo file và download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  const fileName = `BaoCaoTaiChinh_PawJoy_${dateRangeText}_${new Date().toISOString().split('T')[0]}.csv`;
  link.setAttribute('download', fileName);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Đóng modal xác nhận
  hideExportReportConfirmModal();
  
  // Hiển thị modal thông báo thành công
  showExportReportSuccessModal(dateRangeText, fileName);
}

// Show Export Report Success Modal
function showExportReportSuccessModal(dateRangeText, fileName) {
  const content = `
    <div class="text-center">
      <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
        <i class="fas fa-check-circle text-green-600 text-3xl"></i>
      </div>
      <h4 class="text-lg font-bold text-dark mb-2">Xuất báo cáo thành công</h4>
      <p class="text-gray-600 mb-2">
        Đã xuất báo cáo <strong>${dateRangeText}</strong> thành công!
      </p>
      <p class="text-sm text-gray-500 mb-6">
        Tên file: <span class="font-mono text-xs">${fileName}</span>
      </p>
      <button onclick="hideExportReportSuccessModal()"
        class="w-full px-6 py-3 bg-brand text-white rounded-xl font-bold hover:bg-brandDark transition">
        <i class="fas fa-check mr-2"></i>Đóng
      </button>
    </div>
  `;
  
  document.getElementById('exportReportSuccessContent').innerHTML = content;
  document.getElementById('exportReportSuccessModal').classList.remove('hidden');
  document.getElementById('exportReportSuccessModal').classList.add('flex');
}

// Hide Export Report Success Modal
function hideExportReportSuccessModal() {
  document.getElementById('exportReportSuccessModal').classList.add('hidden');
  document.getElementById('exportReportSuccessModal').classList.remove('flex');
}

// Show Success Message (helper function)
function showSuccessMessage(message) {
  // Tạo một thông báo tạm thời
  const notification = document.createElement('div');
  notification.className = 'fixed top-20 right-6 bg-green-500 text-white px-6 py-4 rounded-xl shadow-lg z-50 flex items-center gap-3';
  notification.innerHTML = `
    <i class="fas fa-check-circle"></i>
    <span>${message}</span>
  `;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transition = 'opacity 0.3s';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}