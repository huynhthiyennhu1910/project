// Vouchers Data
const vouchersData = [
    {
      id: 1,
    code: 'WELCOMEPAW',
      name: 'Chào mừng khách hàng mới',
    voucherType: 'pawjoy', // PawJoy Voucher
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
    voucherType: 'shop', // Shop Voucher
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
    voucherType: 'shop', // Shop Voucher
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
      id: 4,
    code: 'TET2025',
      name: 'Khuyến mãi Tết Nguyên Đán',
    voucherType: 'pawjoy', // PawJoy Voucher
      type: 'percentage',
      value: '15%',
      maxDiscount: '200K',
      minOrder: '500K',
    usage: 450,
      maxUsage: 2000,
      startDate: '20/01/2025',
      endDate: '05/02/2025',
      status: 'expired',
      services: ['Tất cả dịch vụ'],
    conditions: 'Chương trình Tết Nguyên Đán',
    applicableShops: 'Toàn sàn'
    },
    {
      id: 5,
      code: 'SPRING26',
      name: 'Chào xuân 2026',
    voucherType: 'pawjoy', // PawJoy Voucher
      type: 'fixed',
      value: '75K',
      maxDiscount: '75K',
      minOrder: '400K',
      usage: 0,
      maxUsage: 800,
    startDate: '01/02/2026',
    endDate: '28/02/2026',
      status: 'scheduled',
      services: ['Spa', 'Thăm khám'],
    conditions: 'Chương trình chào xuân',
    applicableShops: 'Pet Wow, 2VET, PAO PET'
  },
  {
    id: 6,
    code: 'PAO20',
    name: 'Giảm 20% dịch vụ Spa',
    voucherType: 'shop', // Shop Voucher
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

let currentVoucherFilter = { search: '', type: '', status: '' };
let selectedVoucherType = ''; // 'pawjoy' or 'shop'

// Render Vouchers
function renderVouchers() {
  let filtered = [...vouchersData];
  
  // Search filter
  if (currentVoucherFilter.search) {
    const search = currentVoucherFilter.search.toLowerCase();
    filtered = filtered.filter(voucher =>
      voucher.code.toLowerCase().includes(search) ||
      voucher.name.toLowerCase().includes(search) ||
      (voucher.shopName && voucher.shopName.toLowerCase().includes(search))
    );
  }
  
  // Type filter
  if (currentVoucherFilter.type) {
    filtered = filtered.filter(voucher => voucher.voucherType === currentVoucherFilter.type);
  }
  
  // Status filter
  if (currentVoucherFilter.status) {
    filtered = filtered.filter(voucher => voucher.status === currentVoucherFilter.status);
  }
  
  const statusBadges = {
    active: '<span class="badge bg-green-100 text-green-700"><i class="fas fa-check-circle mr-1"></i>Đang hoạt động</span>',
    expired: '<span class="badge bg-red-100 text-red-700"><i class="fas fa-times-circle mr-1"></i>Đã hết hạn</span>',
    scheduled: '<span class="badge bg-blue-100 text-blue-700"><i class="fas fa-clock mr-1"></i>Sắp diễn ra</span>',
    paused: '<span class="badge bg-yellow-100 text-yellow-700"><i class="fas fa-pause mr-1"></i>Đã tạm dừng</span>'
  };
  
  const typeBadges = {
    pawjoy: '<span class="badge bg-gradient-to-r from-brand to-brandDark text-white absolute top-3 left-3 z-10 text-xs font-medium px-2 py-1"><i class="fas fa-paw mr-1 text-xs"></i>PawJoy Voucher</span>',
    shop: '<span class="badge bg-gradient-to-r from-green-500 to-green-600 text-white absolute top-3 left-3 z-10 text-xs font-medium px-2 py-1"><i class="fas fa-store mr-1 text-xs"></i>Shop Voucher</span>'
  };
  
  const html = filtered.map(voucher => {
    const usagePercent = voucher.maxUsage > 0 ? (voucher.usage / voucher.maxUsage * 100).toFixed(1) : 0;
    const progressColor = voucher.status === 'active' ? 'bg-green-500' : voucher.status === 'expired' ? 'bg-red-500' : 'bg-blue-500';
    
    // Thông tin áp dụng
    const applyInfo = voucher.voucherType === 'shop' 
      ? `<p class="text-sm text-gray-500 mb-3"><i class="fas fa-store mr-1.5 text-xs"></i>Phát hành bởi: <span class="font-medium text-gray-600">${voucher.shopName}</span></p>`
      : `<p class="text-sm text-gray-500 mb-3"><i class="fas fa-globe mr-1.5 text-xs"></i>Áp dụng: <span class="font-medium text-gray-600">${voucher.applicableShops || 'Toàn sàn'}</span></p>`;
    
    // Kiểm tra nếu value có % thì dùng font-serif và màu dịu hơn
    const isPercentage = voucher.value.includes('%');
    const valueClass = isPercentage 
      ? 'text-3xl font-serif font-semibold text-brand/90' 
      : 'text-3xl font-bold text-brand';
    
    return `
      <div class="card hover:shadow-xl transition relative overflow-hidden cursor-pointer p-6"
        onclick="showDetailModal(${voucher.id - 1})">
        <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand/10 to-accent/10 rounded-full -mr-16 -mt-16">
        </div>
        
        ${typeBadges[voucher.voucherType]}
        
        <div class="flex items-start justify-between mb-5 relative pt-8">
          <div class="inline-flex items-center gap-2 px-3 py-1 bg-brand text-white rounded-lg font-mono font-bold text-sm mb-2">
            <i class="fas fa-ticket"></i>
            ${voucher.code}
          </div>
          ${statusBadges[voucher.status]}
        </div>
        
        <h3 class="font-bold text-lg text-dark mb-4">${voucher.name}</h3>
        
        ${applyInfo}
        
        <div class="flex items-center gap-3 mb-5">
          <div class="flex-1">
            <p class="text-sm text-gray-500 mb-1">Giá trị giảm</p>
            <p class="${valueClass}">${voucher.value}</p>
          </div>
          <div class="flex-1">
            <p class="text-sm text-gray-500 mb-1">Đơn tối thiểu</p>
            <p class="text-lg font-semibold text-dark">${voucher.minOrder}</p>
          </div>
        </div>
        
        <div class="mb-5">
          <div class="flex items-center justify-between text-sm mb-2">
            <span class="text-gray-600">Đã sử dụng</span>
            <span class="font-semibold text-dark">${voucher.usage}/${voucher.maxUsage}</span>
          </div>
          <div class="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div class="h-full rounded-full ${progressColor} transition-all" style="width: ${usagePercent}%"></div>
          </div>
        </div>
        
        <div class="flex items-center gap-2 text-sm text-gray-500 mb-5">
          <i class="fas fa-calendar-alt text-xs"></i>
          <span>${voucher.startDate}</span>
          <i class="fas fa-arrow-right text-xs"></i>
          <span>${voucher.endDate}</span>
        </div>
        
        <div class="flex flex-wrap gap-2 mb-5">
          ${voucher.services.map(service => `
            <span class="badge bg-purple-100 text-purple-700 text-xs">${service}</span>
          `).join('')}
        </div>
        
        <div class="flex gap-2 pt-4 border-t border-gray-100">
          <button onclick="event.stopPropagation(); showDetailModal(${voucher.id - 1})"
            class="flex-1 px-4 py-2 bg-brand/10 text-brand rounded-lg hover:bg-brand/20 transition text-sm font-semibold">
            <i class="fas fa-eye mr-1"></i>Chi tiết
          </button>
          <button onclick="event.stopPropagation()"
            class="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition">
            <i class="fas fa-ellipsis-h"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');
  
  document.getElementById('vouchersGrid').innerHTML = html;
}

// Apply Voucher Filters
function applyVoucherFilters() {
  currentVoucherFilter.search = document.getElementById('voucherSearch').value;
  currentVoucherFilter.type = document.getElementById('voucherTypeFilter').value;
  currentVoucherFilter.status = document.getElementById('voucherStatusFilter').value;
  renderVouchers();
  updateStatsCards();
}

// Reset Voucher Filters
function resetVoucherFilters() {
  currentVoucherFilter = { search: '', type: '', status: '' };
  document.getElementById('voucherSearch').value = '';
  document.getElementById('voucherTypeFilter').selectedIndex = 0;
  document.getElementById('voucherStatusFilter').selectedIndex = 0;
  renderVouchers();
  updateStatsCards();
}

// Filter by Stats Card Click
function filterByStats(status) {
  if (status === 'all') {
    currentVoucherFilter.status = '';
    document.getElementById('voucherStatusFilter').selectedIndex = 0;
  } else {
    currentVoucherFilter.status = status;
    document.getElementById('voucherStatusFilter').value = status;
  }
  renderVouchers();
  updateStatsCards();
}

// Update Stats Cards
function updateStatsCards() {
  const filtered = vouchersData.filter(voucher => {
    if (currentVoucherFilter.search) {
      const search = currentVoucherFilter.search.toLowerCase();
      if (!voucher.code.toLowerCase().includes(search) && 
          !voucher.name.toLowerCase().includes(search) &&
          !(voucher.shopName && voucher.shopName.toLowerCase().includes(search))) {
        return false;
      }
    }
    if (currentVoucherFilter.type && voucher.voucherType !== currentVoucherFilter.type) return false;
    if (currentVoucherFilter.status && voucher.status !== currentVoucherFilter.status) return false;
    return true;
  });
  
  const total = filtered.length;
  const active = filtered.filter(v => v.status === 'active').length;
  const scheduled = filtered.filter(v => v.status === 'scheduled').length;
  const totalUsage = filtered.reduce((sum, v) => sum + v.usage, 0);
  
  // Update stats using IDs
  const totalEl = document.getElementById('statTotal');
  const activeEl = document.getElementById('statActive');
  const scheduledEl = document.getElementById('statScheduled');
  const usageEl = document.getElementById('statUsage');
  
  if (totalEl) totalEl.textContent = total;
  if (activeEl) activeEl.textContent = active;
  if (scheduledEl) scheduledEl.textContent = scheduled;
  if (usageEl) usageEl.textContent = totalUsage.toLocaleString('vi-VN');
}

// Select Voucher Type in Create Modal
function selectVoucherType(type) {
  selectedVoucherType = type;
  document.getElementById('voucherTypeInput').value = type;
  
  // Update button styles
  document.querySelectorAll('.voucher-type-btn').forEach(btn => {
    btn.classList.remove('border-brand', 'border-green-500', 'bg-brand/5', 'bg-green-50');
    btn.classList.add('border-gray-200');
  });
  
  if (type === 'pawjoy') {
    document.getElementById('btnPawJoyType').classList.add('border-brand', 'bg-brand/5');
    document.getElementById('shopSelectContainer').classList.add('hidden');
    document.getElementById('pawjoyShopsContainer').classList.remove('hidden');
  } else {
    document.getElementById('btnShopType').classList.add('border-green-500', 'bg-green-50');
    document.getElementById('pawjoyShopsContainer').classList.add('hidden');
    document.getElementById('shopSelectContainer').classList.remove('hidden');
  }
}

// Create Voucher
function createVoucher() {
  const type = selectedVoucherType || document.getElementById('voucherTypeInput').value;
  if (!type) {
    alert('Vui lòng chọn loại voucher!');
    return;
  }
  
  const name = document.getElementById('voucherName').value;
  const code = document.getElementById('voucherCode').value;
  
  if (!name || !code) {
    alert('Vui lòng điền đầy đủ thông tin!');
    return;
  }
  
  // Tạo voucher mới
  const newVoucher = {
    id: vouchersData.length + 1,
    code: code.toUpperCase(),
    name: name,
    voucherType: type,
    type: document.getElementById('discountType').value,
    value: '20%', // Sẽ lấy từ form
    maxDiscount: '100K',
    minOrder: '200K',
    usage: 0,
    maxUsage: 1000,
    startDate: new Date().toLocaleDateString('vi-VN'),
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('vi-VN'),
    status: 'active',
    services: ['Tất cả dịch vụ'],
    conditions: ''
  };
  
  if (type === 'shop') {
    const shopName = document.getElementById('voucherShop').value;
    if (!shopName) {
      alert('Vui lòng chọn shop!');
      return;
    }
    newVoucher.shopName = shopName;
  } else {
    const shops = Array.from(document.getElementById('pawjoyShops').selectedOptions).map(opt => opt.value);
    newVoucher.applicableShops = shops.includes('all') ? 'Toàn sàn' : shops.join(', ');
  }
  
  vouchersData.unshift(newVoucher);
  renderVouchers();
  updateStatsCards();
  hideCreateModal();
  alert('Đã tạo voucher thành công!');
}

// Modal Functions
function showCreateModal() {
  selectedVoucherType = '';
  document.getElementById('voucherTypeInput').value = '';
  document.getElementById('voucherName').value = '';
  document.getElementById('voucherCode').value = '';
  document.getElementById('discountType').selectedIndex = 0;
  document.getElementById('voucherShop').selectedIndex = 0;
  document.getElementById('pawjoyShops').selectedIndex = 0;
  document.getElementById('shopSelectContainer').classList.add('hidden');
  document.getElementById('pawjoyShopsContainer').classList.add('hidden');
  document.querySelectorAll('.voucher-type-btn').forEach(btn => {
    btn.classList.remove('border-brand', 'border-green-500', 'bg-brand/5', 'bg-green-50');
    btn.classList.add('border-gray-200');
  });
  
  document.getElementById('createModal').classList.remove('hidden');
  document.getElementById('createModal').classList.add('flex');
}

function hideCreateModal() {
  document.getElementById('createModal').classList.add('hidden');
  document.getElementById('createModal').classList.remove('flex');
}

function showDetailModal(voucherId) {
  const voucher = vouchersData.find(v => v.id === voucherId + 1) || vouchersData[voucherId];
  if (!voucher) return;
  
  const usagePercent = voucher.maxUsage > 0 ? (voucher.usage / voucher.maxUsage * 100).toFixed(1) : 0;

  const statusBadges = {
    active: '<span class="badge bg-green-100 text-green-700"><i class="fas fa-check-circle mr-1"></i>Đang hoạt động</span>',
    expired: '<span class="badge bg-red-100 text-red-700"><i class="fas fa-times-circle mr-1"></i>Đã hết hạn</span>',
    scheduled: '<span class="badge bg-blue-100 text-blue-700"><i class="fas fa-clock mr-1"></i>Sắp diễn ra</span>',
    paused: '<span class="badge bg-yellow-100 text-yellow-700"><i class="fas fa-pause mr-1"></i>Đã tạm dừng</span>'
  };
  
  const typeBadge = voucher.voucherType === 'pawjoy'
    ? '<span class="badge bg-gradient-to-r from-brand to-brandDark text-white"><i class="fas fa-paw mr-1"></i>PawJoy Voucher</span>'
    : '<span class="badge bg-gradient-to-r from-green-500 to-green-600 text-white"><i class="fas fa-store mr-1"></i>Shop Voucher</span>';
  
  const applyInfo = voucher.voucherType === 'shop'
    ? `<div class="mb-4">
        <p class="text-sm text-gray-600 mb-1">Phát hành bởi</p>
        <p class="font-semibold text-dark"><i class="fas fa-store mr-2"></i>${voucher.shopName}</p>
      </div>`
    : `<div class="mb-4">
        <p class="text-sm text-gray-600 mb-1">Áp dụng</p>
        <p class="font-semibold text-dark"><i class="fas fa-globe mr-2"></i>${voucher.applicableShops || 'Toàn sàn'}</p>
      </div>`;

  const content = `
    <div class="flex items-center justify-between mb-6">
      <div>
        <div class="flex items-center gap-3 mb-2">
          ${typeBadge}
        </div>
        <h4 class="text-2xl font-bold text-dark">${voucher.name}</h4>
        <p class="text-gray-600 mt-1">Mã: <span class="font-mono font-bold">${voucher.code}</span></p>
      </div>
      <div>${statusBadges[voucher.status]}</div>
    </div>

    ${applyInfo}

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

    <!-- Actions -->
    <div class="flex gap-3">
      ${voucher.status === 'active' ? `
        <button onclick="pauseVoucher(${voucher.id})" class="flex-1 px-6 py-3 bg-yellow-100 text-yellow-700 rounded-xl font-semibold hover:bg-yellow-200 transition">
          <i class="fas fa-pause mr-2"></i>Tạm dừng
        </button>
      ` : voucher.status === 'paused' ? `
        <button onclick="resumeVoucher(${voucher.id})" class="flex-1 px-6 py-3 bg-green-100 text-green-700 rounded-xl font-semibold hover:bg-green-200 transition">
          <i class="fas fa-play mr-2"></i>Tiếp tục
        </button>
      ` : ''}
      <button onclick="editVoucher(${voucher.id})" class="flex-1 px-6 py-3 bg-brand text-white rounded-xl font-bold hover:bg-brandDark transition">
        <i class="fas fa-edit mr-2"></i>Chỉnh sửa
      </button>
      <button onclick="showDeleteVoucherConfirm(${voucher.id})" class="flex-1 px-6 py-3 bg-red-100 text-red-700 rounded-xl font-semibold hover:bg-red-200 transition">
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

// Pause Voucher
function pauseVoucher(voucherId) {
  const voucher = vouchersData.find(v => v.id === voucherId);
  if (!voucher) return;
  
  voucher.status = 'paused';
  renderVouchers();
  updateStatsCards();
  hideDetailModal();
  alert('Đã tạm dừng voucher thành công!');
}

// Resume Voucher
function resumeVoucher(voucherId) {
  const voucher = vouchersData.find(v => v.id === voucherId);
  if (!voucher) return;
  
  voucher.status = 'active';
  renderVouchers();
  updateStatsCards();
  hideDetailModal();
  alert('Đã tiếp tục voucher thành công!');
}

// Edit Voucher Functions
function editVoucher(voucherId) {
  const voucher = vouchersData.find(v => v.id === voucherId);
  if (!voucher) return;
  
  // Set voucher ID
  document.getElementById('editVoucherId').value = voucher.id;
  
  // Set voucher type (read-only)
  document.getElementById('editVoucherTypeInput').value = voucher.voucherType;
  document.getElementById('editVoucherTypeDisplay').textContent = 
    voucher.voucherType === 'pawjoy' ? 'PawJoy Voucher' : 'Shop Voucher';
  
  // Show/hide shop selection based on type
  if (voucher.voucherType === 'shop') {
    document.getElementById('editShopSelectContainer').classList.remove('hidden');
    document.getElementById('editPawjoyShopsContainer').classList.add('hidden');
    document.getElementById('editVoucherShop').value = voucher.shopName || '';
  } else {
    document.getElementById('editPawjoyShopsContainer').classList.remove('hidden');
    document.getElementById('editShopSelectContainer').classList.add('hidden');
    // Set selected shops for PawJoy voucher
    const shops = voucher.applicableShops || 'Toàn sàn';
    const shopSelect = document.getElementById('editPawjoyShops');
    Array.from(shopSelect.options).forEach(option => {
      option.selected = shops === 'Toàn sàn' ? option.value === 'all' : 
        shops.split(', ').includes(option.value);
    });
  }
  
  // Fill basic info
  document.getElementById('editVoucherName').value = voucher.name || '';
  document.getElementById('editVoucherCode').value = voucher.code || '';
  document.getElementById('editDiscountType').value = voucher.type || 'percentage';
  
  // Fill discount values
  document.getElementById('editDiscountValue').value = voucher.value || '';
  document.getElementById('editMaxDiscount').value = voucher.maxDiscount || '';
  document.getElementById('editMinOrder').value = voucher.minOrder || '';
  
  // Fill usage limits
  document.getElementById('editMaxUsage').value = voucher.maxUsage || '';
  
  // Fill dates (convert DD/MM/YYYY to YYYY-MM-DD)
  if (voucher.startDate) {
    const startParts = voucher.startDate.split('/');
    if (startParts.length === 3) {
      document.getElementById('editStartDate').value = `${startParts[2]}-${startParts[1].padStart(2, '0')}-${startParts[0].padStart(2, '0')}`;
    }
  }
  if (voucher.endDate) {
    const endParts = voucher.endDate.split('/');
    if (endParts.length === 3) {
      document.getElementById('editEndDate').value = `${endParts[2]}-${endParts[1].padStart(2, '0')}-${endParts[0].padStart(2, '0')}`;
    }
  }
  
  // Fill services
  const servicesSelect = document.getElementById('editServices');
  Array.from(servicesSelect.options).forEach(option => {
    option.selected = voucher.services && voucher.services.includes(option.value);
  });
  
  // Fill conditions
  document.getElementById('editConditions').value = voucher.conditions || '';
  
  // Show modal
  document.getElementById('editModal').classList.remove('hidden');
  document.getElementById('editModal').classList.add('flex');
}

function hideEditModal() {
  document.getElementById('editModal').classList.add('hidden');
  document.getElementById('editModal').classList.remove('flex');
}

function saveVoucherChanges() {
  const voucherId = parseInt(document.getElementById('editVoucherId').value);
  const voucher = vouchersData.find(v => v.id === voucherId);
  if (!voucher) return;
  
  // Validate required fields
  const name = document.getElementById('editVoucherName').value;
  const code = document.getElementById('editVoucherCode').value;
  
  if (!name || !code) {
    alert('Vui lòng điền đầy đủ thông tin bắt buộc!');
    return;
  }
  
  // Update voucher data
  voucher.name = name;
  voucher.code = code.toUpperCase();
  voucher.type = document.getElementById('editDiscountType').value;
  voucher.value = document.getElementById('editDiscountValue').value;
  voucher.maxDiscount = document.getElementById('editMaxDiscount').value;
  voucher.minOrder = document.getElementById('editMinOrder').value;
  voucher.maxUsage = parseInt(document.getElementById('editMaxUsage').value) || voucher.maxUsage;
  
  // Update dates (convert YYYY-MM-DD to DD/MM/YYYY)
  const startDate = document.getElementById('editStartDate').value;
  if (startDate) {
    const parts = startDate.split('-');
    voucher.startDate = `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  const endDate = document.getElementById('editEndDate').value;
  if (endDate) {
    const parts = endDate.split('-');
    voucher.endDate = `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  
  // Update shop info
  if (voucher.voucherType === 'shop') {
    voucher.shopName = document.getElementById('editVoucherShop').value;
  } else {
    const shops = Array.from(document.getElementById('editPawjoyShops').selectedOptions).map(opt => opt.value);
    voucher.applicableShops = shops.includes('all') ? 'Toàn sàn' : shops.join(', ');
  }
  
  // Update services
  const selectedServices = Array.from(document.getElementById('editServices').selectedOptions).map(opt => opt.value);
  voucher.services = selectedServices.length > 0 ? selectedServices : ['Tất cả dịch vụ'];
  
  // Update conditions
  voucher.conditions = document.getElementById('editConditions').value;
  
  // Refresh display
  renderVouchers();
  updateStatsCards();
  hideEditModal();
  hideDetailModal();
  alert('Đã cập nhật voucher thành công!');
}

// Delete Voucher Functions
let voucherToDelete = null;

function showDeleteVoucherConfirm(voucherId) {
  const voucher = vouchersData.find(v => v.id === voucherId);
  if (!voucher) return;
  
  voucherToDelete = voucherId;
  document.getElementById('deleteVoucherMessage').textContent = 
    `Bạn có chắc chắn muốn xóa voucher "${voucher.code}"? Hành động này không thể hoàn tác.`;
  document.getElementById('deleteVoucherConfirmModal').classList.remove('hidden');
  document.getElementById('deleteVoucherConfirmModal').classList.add('flex');
}

function hideDeleteVoucherConfirm() {
  voucherToDelete = null;
  document.getElementById('deleteVoucherConfirmModal').classList.add('hidden');
  document.getElementById('deleteVoucherConfirmModal').classList.remove('flex');
}

function confirmDeleteVoucher() {
  if (!voucherToDelete) return;
  
  const index = vouchersData.findIndex(v => v.id === voucherToDelete);
  if (index !== -1) {
    vouchersData.splice(index, 1);
    renderVouchers();
    updateStatsCards();
    hideDeleteVoucherConfirm();
    hideDetailModal();
    alert('Đã xóa voucher thành công!');
  }
  
  voucherToDelete = null;
}

// Initialize
document.addEventListener('DOMContentLoaded', function () {
  renderVouchers();
  updateStatsCards();
});
