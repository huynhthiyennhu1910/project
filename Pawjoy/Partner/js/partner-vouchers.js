// Modal Functions
function showCreateModal() {
  document.getElementById('createModal').classList.remove('hidden');
  document.getElementById('createModal').classList.add('flex');
}

function hideCreateModal() {
  document.getElementById('createModal').classList.add('hidden');
  document.getElementById('createModal').classList.remove('flex');
}

function showDetailModal(voucherId) {
  const vouchers = [
    {
      id: 1,
      code: 'PETWOW20',
      name: 'Chào mừng khách hàng mới Pet Wow',
      type: 'percentage',
      value: '20%',
      maxDiscount: '100K',
      minOrder: '200K',
      usage: 0,
      maxUsage: 1000,
      startDate: '01/01/2026',
      endDate: '31/01/2026',
      status: 'scheduled',
      services: ['Tất cả dịch vụ'],
      conditions: 'Áp dụng cho khách hàng mới đăng ký tại Pet Wow'
    },
    {
      id: 2,
      code: 'SPA50K',
      name: 'Giảm 50K dịch vụ Spa',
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
      conditions: 'Áp dụng cho đơn từ 300K tại Pet Wow'
    },
    {
      id: 3,
      code: 'KHAM25K',
      name: 'Giảm 25K dịch vụ thăm khám Pet Wow',
      type: 'fixed',
      value: '25K',
      maxDiscount: '25K',
      minOrder: '200K',
      usage: 156,
      maxUsage: 300,
      startDate: '10/11/2025',
      endDate: '30/11/2025',
      status: 'expired',
      services: ['Thăm khám'],
      conditions: 'Áp dụng cho dịch vụ thăm khám tại Pet Wow'
    },
    {
      id: 4,
      code: 'PETWOW100K',
      name: 'Pet Wow - Giảm 100K đơn từ 500K',
      type: 'fixed',
      value: '100K',
      maxDiscount: '100K',
      minOrder: '500K',
      usage: 450,
      maxUsage: 500,
      startDate: '01/11/2025',
      endDate: '15/11/2025',
      status: 'expired',
      services: ['Tất cả dịch vụ'],
      conditions: 'Áp dụng cho đơn từ 500K tại Pet Wow'
    },
    {
      id: 5,
      code: 'SPA30',
      name: 'Pet Wow - Giảm 30% dịch vụ Spa',
      type: 'percentage',
      value: '30%',
      maxDiscount: '200K',
      minOrder: '300K',
      usage: 0,
      maxUsage: 200,
      startDate: '01/02/2026',
      endDate: '28/02/2026',
      status: 'scheduled',
      services: ['Spa'],
      conditions: 'Chương trình khuyến mãi Spa tại Pet Wow'
    }
  ];

  const voucher = vouchers[voucherId];
  const usagePercent = (voucher.usage / voucher.maxUsage * 100).toFixed(1);

  const statusBadges = {
    active: '<span class="badge bg-green-100 text-green-700"><i class="fas fa-check-circle mr-1"></i>Đang hoạt động</span>',
    expired: '<span class="badge bg-red-100 text-red-700"><i class="fas fa-times-circle mr-1"></i>Đã hết hạn</span>',
    scheduled: '<span class="badge bg-blue-100 text-blue-700"><i class="fas fa-clock mr-1"></i>Sắp diễn ra</span>'
  };

  const content = `
    <div class="flex items-center justify-between mb-6">
      <div>
        <h4 class="text-2xl font-bold text-dark">${voucher.name}</h4>
        <p class="text-gray-600 mt-1">Mã: <span class="font-mono font-bold">${voucher.code}</span></p>
      </div>
      <div>${statusBadges[voucher.status]}</div>
    </div>

    <!-- Info Grid -->
    <div class="grid grid-cols-2 gap-6 mb-6">
      <div class="card bg-cream">
        <h5 class="font-bold text-dark mb-3">Giá trị giảm giá</h5>
        <p class="text-3xl font-bold text-brand">${voucher.value}</p>
        ${voucher.maxDiscount ? `<p class="text-sm text-gray-600 mt-1">Tối đa: ${voucher.maxDiscount}</p>` : ''}
      </div>

      <div class="card bg-cream">
        <h5 class="font-bold text-dark mb-3">Điều kiện</h5>
        <p class="text-lg font-semibold text-dark">Đơn tối thiểu: ${voucher.minOrder}</p>
        <p class="text-sm text-gray-600 mt-1">${voucher.conditions}</p>
      </div>
    </div>

    <!-- Usage Progress -->
    <div class="card bg-cream mb-6">
      <h5 class="font-bold text-dark mb-3">Tình trạng sử dụng</h5>
      <div class="flex items-center justify-between mb-2">
        <span class="text-sm text-gray-600">Đã sử dụng</span>
        <span class="text-sm font-semibold">${voucher.usage}/${voucher.maxUsage} (${usagePercent}%)</span>
      </div>
      <div class="w-full bg-gray-200 rounded-full h-3">
        <div class="bg-brand h-3 rounded-full transition-all" style="width: ${usagePercent}%"></div>
      </div>
    </div>

    <!-- Details -->
    <div class="card bg-cream mb-6">
      <h5 class="font-bold text-dark mb-4">Chi tiết</h5>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <p class="text-sm text-gray-600">Ngày bắt đầu</p>
          <p class="font-semibold text-dark">${voucher.startDate}</p>
        </div>
        <div>
          <p class="text-sm text-gray-600">Ngày kết thúc</p>
          <p class="font-semibold text-dark">${voucher.endDate}</p>
        </div>
        <div class="col-span-2">
          <p class="text-sm text-gray-600">Áp dụng cho dịch vụ</p>
          <div class="flex flex-wrap gap-2 mt-2">
            ${voucher.services.map(service => `
              <span class="badge bg-blue-100 text-blue-700">${service}</span>
            `).join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- Usage History -->
    <div class="card bg-cream mb-6">
      <h5 class="font-bold text-dark mb-4">Lịch sử sử dụng gần đây</h5>
      <div class="space-y-3">
        <div class="flex items-center justify-between py-2 border-b border-gray-200">
          <div>
            <p class="font-semibold text-dark">Nguyễn Văn A</p>
            <p class="text-sm text-gray-600">Đơn #12345 - Giảm ${voucher.type === 'fixed' ? voucher.value : `${voucher.value} (${voucher.maxDiscount})`}</p>
          </div>
          <span class="text-sm text-gray-500">2 giờ trước</span>
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div class="flex gap-3">
      ${voucher.status === 'active' ? `
        <button class="flex-1 px-6 py-3 bg-yellow-100 text-yellow-700 rounded-xl font-semibold hover:bg-yellow-200 transition">
          <i class="fas fa-pause mr-2"></i>Tạm dừng
        </button>
      ` : ''}
      <button class="flex-1 px-6 py-3 bg-brand text-white rounded-xl font-bold hover:bg-brandDark transition">
        <i class="fas fa-edit mr-2"></i>Chỉnh sửa
      </button>
      <button class="flex-1 px-6 py-3 bg-red-100 text-red-700 rounded-xl font-semibold hover:bg-red-200 transition">
        <i class="fas fa-trash mr-2"></i>Xóa
      </button>
    </div>
  `;

  document.getElementById('detailContent').innerHTML = content;
  document.getElementById('detailModal').classList.remove('hidden');
  document.getElementById('detailModal').classList.add('flex');
}

function hideDetailModal() {
  document.getElementById('detailModal').classList.add('hidden');
  document.getElementById('detailModal').classList.remove('flex');
}

// Filter vouchers by status
let currentFilter = 'all';

function filterVouchers(status) {
  currentFilter = status;
  
  // Remove active class from all stat cards
  document.querySelectorAll('[id^="stat"]').forEach(card => {
    card.classList.remove('ring-2', 'ring-brand', 'shadow-xl', 'bg-brand/5');
  });
  
  // Add active class to selected stat card
  const statIdMap = {
    'all': 'statAll',
    'active': 'statActive',
    'scheduled': 'statScheduled',
    'expired': 'statExpired'
  };
  
  const statCardId = statIdMap[status];
  if (statCardId) {
    const statCard = document.getElementById(statCardId);
    if (statCard) {
      statCard.classList.add('ring-2', 'ring-brand', 'shadow-xl', 'bg-brand/5');
    }
  }
  
  // Filter voucher cards
  const voucherCards = document.querySelectorAll('.voucher-card');
  let visibleCount = 0;
  
  voucherCards.forEach(card => {
    const cardStatus = card.getAttribute('data-status');
    
    if (status === 'all' || cardStatus === status) {
      card.style.display = '';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });
  
  // Show message if no vouchers found
  const vouchersGrid = document.getElementById('vouchersGrid');
  let noResultsMsg = document.getElementById('noResultsMessage');
  
  if (visibleCount === 0) {
    if (!noResultsMsg) {
      noResultsMsg = document.createElement('div');
      noResultsMsg.id = 'noResultsMessage';
      noResultsMsg.className = 'col-span-full text-center py-12';
      noResultsMsg.innerHTML = `
        <div class="flex flex-col items-center gap-4">
          <div class="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center">
            <i class="fas fa-inbox text-3xl text-gray-400"></i>
          </div>
          <p class="text-gray-600 text-lg">Không tìm thấy voucher nào</p>
          <p class="text-gray-500 text-sm">Thử chọn bộ lọc khác</p>
        </div>
      `;
      vouchersGrid.appendChild(noResultsMsg);
    }
    noResultsMsg.style.display = '';
  } else {
    if (noResultsMsg) {
      noResultsMsg.style.display = 'none';
    }
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
  // Set default filter to 'all'
  filterVouchers('all');
  
  // Update create button if exists
  const createBtn = document.querySelector('button.btn-primary');
  if (createBtn) {
    createBtn.setAttribute('onclick', 'showCreateModal()');
  }
});