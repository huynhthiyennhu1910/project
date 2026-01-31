// Orders data
const ordersData = [
  {
    id: '#BK20240001',
    customer: { name: 'Nguyễn Minh Anh', phone: '0901234567', avatar: 'A' },
    service: 'Tắm vệ sinh cắt tỉa',
    price: '380.000đ',
    status: 'completed',
    statusText: 'Hoàn thành',
    paymentStatus: 'paid',
    paymentText: 'Đã thanh toán',
    date: '13/12/2025 14:30',
    pet: { name: 'Lucky', type: 'Chó Golden Retriever' },
    notes: 'Chó hay sợ nước, cần nhẹ nhàng'
  },
  {
    id: '#BK20240002',
    customer: { name: 'Trần Thị Bích', phone: '0912345678', avatar: 'B' },
    service: 'Tắm vệ sinh cắt tỉa',
    price: '319.000đ',
    status: 'pending',
    statusText: 'Chờ xác nhận',
    paymentStatus: 'pending',
    paymentText: 'Chờ thanh toán',
    date: '14/12/2025 10:00',
    pet: { name: 'Mimi', type: 'Mèo Ba Tư' },
    notes: 'Cần chăm sóc lông kỹ'
  },
  {
    id: '#BK20240003',
    customer: { name: 'Lê Văn Cường', phone: '0923456789', avatar: 'C' },
    service: 'Tắm sấy + Triệt sản chó cái',
    price: '839.000đ',
    status: 'confirmed',
    statusText: 'Đã xác nhận',
    paymentStatus: 'paid',
    paymentText: 'Đã thanh toán',
    date: '14/12/2025 16:00',
    pet: { name: 'Max', type: 'Chó Poodle' },
    notes: 'Chó cần chăm sóc đặc biệt sau triệt sản'
  },
  {
    id: '#BK20240004',
    customer: { name: 'Phạm Thị Diệu', phone: '0934567890', avatar: 'D' },
    service: 'Tắm cạo + Nhuộm',
    price: '750.000đ',
    status: 'processing',
    statusText: 'Đang xử lý',
    paymentStatus: 'paid',
    paymentText: 'Đã thanh toán',
    date: '15/12/2025 09:30',
    pet: { name: 'Coco', type: 'Chó Pomeranian' },
    notes: 'Nhuộm màu hồng pastel'
  },
  {
    id: '#BK20240005',
    customer: { name: 'Hoàng Văn Đức', phone: '0945678901', avatar: 'Đ' },
    service: 'Nhuộm + Tắm vệ sinh',
    price: '650.000đ',
    status: 'cancelled',
    statusText: 'Đã hủy',
    paymentStatus: 'refunded',
    paymentText: 'Đã hoàn tiền',
    date: '15/12/2025 14:00',
    pet: { name: 'Rocky', type: 'Chó Husky' },
    notes: 'Khách hủy vì bận việc đột xuất'
  },
  {
    id: '#BK20240006',
    customer: { name: 'Võ Thị Phương', phone: '0956789012', avatar: 'P' },
    service: 'Tắm sấy',
    price: '280.000đ',
    status: 'completed',
    statusText: 'Hoàn thành',
    paymentStatus: 'paid',
    paymentText: 'Đã thanh toán',
    date: '16/12/2025 08:00',
    pet: { name: 'Bella', type: 'Chó Chihuahua' },
    notes: 'Thú cưng nhỏ, cần cẩn thận'
  },
  {
    id: '#BK20240007',
    customer: { name: 'Đặng Văn Giang', phone: '0967890123', avatar: 'G' },
    service: 'Cắt mài móng',
    price: '150.000đ',
    status: 'pending',
    statusText: 'Chờ xác nhận',
    paymentStatus: 'pending',
    paymentText: 'Chờ thanh toán',
    date: '16/12/2025 11:30',
    pet: { name: 'Charlie', type: 'Chó Beagle' },
    notes: ''
  },
  {
    id: '#BK20240008',
    customer: { name: 'Bùi Thị Hương', phone: '0978901234', avatar: 'H' },
    service: 'Tắm vệ sinh cắt tỉa + Nhuộm',
    price: '920.000đ',
    status: 'confirmed',
    statusText: 'Đã xác nhận',
    paymentStatus: 'paid',
    paymentText: 'Đã thanh toán',
    date: '16/12/2025 15:00',
    pet: { name: 'Daisy', type: 'Mèo Anh lông dài' },
    notes: 'Nhuộm màu xanh dương'
  },
  {
    id: '#BK20240009',
    customer: { name: 'Phan Văn Hùng', phone: '0989012345', avatar: 'H' },
    service: 'Vệ sinh, nhổ lông tai',
    price: '120.000đ',
    status: 'processing',
    statusText: 'Đang xử lý',
    paymentStatus: 'paid',
    paymentText: 'Đã thanh toán',
    date: '17/12/2025 09:00',
    pet: { name: 'Milo', type: 'Chó Corgi' },
    notes: 'Tai có mùi hôi, cần vệ sinh kỹ'
  },
  {
    id: '#BK20240010',
    customer: { name: 'Lý Thị Kim', phone: '0990123456', avatar: 'K' },
    service: 'Tắm cạo',
    price: '450.000đ',
    status: 'completed',
    statusText: 'Hoàn thành',
    paymentStatus: 'paid',
    paymentText: 'Đã thanh toán',
    date: '17/12/2025 13:30',
    pet: { name: 'Luna', type: 'Chó Shiba Inu' },
    notes: ''
  },
  {
    id: '#BK20240011',
    customer: { name: 'Ngô Văn Long', phone: '0901234568', avatar: 'L' },
    service: 'Tắm sấy + Cắt mài móng',
    price: '430.000đ',
    status: 'pending',
    statusText: 'Chờ xác nhận',
    paymentStatus: 'pending',
    paymentText: 'Chờ thanh toán',
    date: '18/12/2025 10:00',
    pet: { name: 'Oscar', type: 'Chó Bulldog' },
    notes: ''
  },
  {
    id: '#BK20240012',
    customer: { name: 'Trương Thị Mai', phone: '0912345679', avatar: 'M' },
    service: 'Triệt sản chó đực',
    price: '1.200.000đ',
    status: 'confirmed',
    statusText: 'Đã xác nhận',
    paymentStatus: 'paid',
    paymentText: 'Đã thanh toán',
    date: '18/12/2025 14:00',
    pet: { name: 'Max', type: 'Chó Labrador' },
    notes: 'Chó lớn, cần chuẩn bị đầy đủ'
  },
  {
    id: '#BK20240013',
    customer: { name: 'Đinh Văn Nam', phone: '0923456780', avatar: 'N' },
    service: 'Tắm vệ sinh',
    price: '250.000đ',
    status: 'processing',
    statusText: 'Đang xử lý',
    paymentStatus: 'paid',
    paymentText: 'Đã thanh toán',
    date: '19/12/2025 08:30',
    pet: { name: 'Ruby', type: 'Mèo Ba Tư' },
    notes: ''
  },
  {
    id: '#BK20240014',
    customer: { name: 'Hoàng Thị Oanh', phone: '0934567891', avatar: 'O' },
    service: 'Nhuộm',
    price: '580.000đ',
    status: 'completed',
    statusText: 'Hoàn thành',
    paymentStatus: 'paid',
    paymentText: 'Đã thanh toán',
    date: '19/12/2025 12:00',
    pet: { name: 'Teddy', type: 'Chó Poodle' },
    notes: 'Nhuộm màu vàng'
  },
  {
    id: '#BK20240015',
    customer: { name: 'Vũ Văn Phong', phone: '0945678902', avatar: 'P' },
    service: 'Tắm vệ sinh cắt tỉa + Vệ sinh tai',
    price: '500.000đ',
    status: 'cancelled',
    statusText: 'Đã hủy',
    paymentStatus: 'refunded',
    paymentText: 'Đã hoàn tiền',
    date: '19/12/2025 16:00',
    pet: { name: 'Zoe', type: 'Chó Husky' },
    notes: 'Khách đổi lịch'
  },
  {
    id: '#BK20240016',
    customer: { name: 'Lê Thị Quỳnh', phone: '0956789013', avatar: 'Q' },
    service: 'Tắm sấy',
    price: '280.000đ',
    status: 'pending',
    statusText: 'Chờ xác nhận',
    paymentStatus: 'pending',
    paymentText: 'Chờ thanh toán',
    date: '20/12/2025 09:00',
    pet: { name: 'Jack', type: 'Chó Golden Retriever' },
    notes: ''
  },
  {
    id: '#BK20240017',
    customer: { name: 'Phạm Văn Quang', phone: '0967890124', avatar: 'Q' },
    service: 'Tắm cạo + Nhuộm',
    price: '750.000đ',
    status: 'confirmed',
    statusText: 'Đã xác nhận',
    paymentStatus: 'paid',
    paymentText: 'Đã thanh toán',
    date: '20/12/2025 13:00',
    pet: { name: 'Sophie', type: 'Chó Pomeranian' },
    notes: 'Nhuộm màu hồng'
  },
  {
    id: '#BK20240018',
    customer: { name: 'Nguyễn Thị Sương', phone: '0978901235', avatar: 'S' },
    service: 'Cắt mài móng + Vệ sinh tai',
    price: '270.000đ',
    status: 'processing',
    statusText: 'Đang xử lý',
    paymentStatus: 'paid',
    paymentText: 'Đã thanh toán',
    date: '21/12/2025 10:30',
    pet: { name: 'Cooper', type: 'Chó Beagle' },
    notes: ''
  },
  {
    id: '#BK20240019',
    customer: { name: 'Trần Văn Tuấn', phone: '0989012346', avatar: 'T' },
    service: 'Tắm vệ sinh cắt tỉa',
    price: '380.000đ',
    status: 'completed',
    statusText: 'Hoàn thành',
    paymentStatus: 'paid',
    paymentText: 'Đã thanh toán',
    date: '21/12/2025 14:00',
    pet: { name: 'Mia', type: 'Mèo Anh lông ngắn' },
    notes: ''
  },
  {
    id: '#BK20240020',
    customer: { name: 'Lý Văn Uyên', phone: '0990123457', avatar: 'U' },
    service: 'Triệt sản mèo cái',
    price: '950.000đ',
    status: 'pending',
    statusText: 'Chờ xác nhận',
    paymentStatus: 'pending',
    paymentText: 'Chờ thanh toán',
    date: '22/12/2025 08:00',
    pet: { name: 'Oliver', type: 'Mèo Ba Tư' },
    notes: ''
  },
  {
    id: '#BK20240021',
    customer: { name: 'Võ Thị Vân', phone: '0901234569', avatar: 'V' },
    service: 'Tắm sấy + Nhuộm',
    price: '680.000đ',
    status: 'confirmed',
    statusText: 'Đã xác nhận',
    paymentStatus: 'paid',
    paymentText: 'Đã thanh toán',
    date: '22/12/2025 11:00',
    pet: { name: 'Lily', type: 'Chó Poodle' },
    notes: 'Nhuộm màu tím'
  },
  {
    id: '#BK20240022',
    customer: { name: 'Đặng Văn Xuân', phone: '0912345680', avatar: 'X' },
    service: 'Tắm vệ sinh',
    price: '250.000đ',
    status: 'processing',
    statusText: 'Đang xử lý',
    paymentStatus: 'paid',
    paymentText: 'Đã thanh toán',
    date: '22/12/2025 15:30',
    pet: { name: 'Finn', type: 'Chó Corgi' },
    notes: ''
  },
  {
    id: '#BK20240023',
    customer: { name: 'Bùi Thị Yến', phone: '0923456781', avatar: 'Y' },
    service: 'Tắm cạo',
    price: '450.000đ',
    status: 'completed',
    statusText: 'Hoàn thành',
    paymentStatus: 'paid',
    paymentText: 'Đã thanh toán',
    date: '23/12/2025 09:00',
    pet: { name: 'Chloe', type: 'Chó Shiba Inu' },
    notes: ''
  },
  {
    id: '#BK20240024',
    customer: { name: 'Phan Văn Dũng', phone: '0934567892', avatar: 'D' },
    service: 'Tắm vệ sinh cắt tỉa + Cắt mài móng',
    price: '530.000đ',
    status: 'cancelled',
    statusText: 'Đã hủy',
    paymentStatus: 'refunded',
    paymentText: 'Đã hoàn tiền',
    date: '23/12/2025 13:00',
    pet: { name: 'Bentley', type: 'Chó Bulldog' },
    notes: 'Khách không đến'
  }
];

// Pagination settings
let currentPage = 1;
const itemsPerPage = 5;
let selectedStatus = 'all';
let filteredOrders = [...ordersData];

// Status badge mapping
const statusBadgeMap = {
  'pending': { bg: 'bg-yellow-100', text: 'text-yellow-700' },
  'confirmed': { bg: 'bg-blue-100', text: 'text-blue-700' },
  'processing': { bg: 'bg-purple-100', text: 'text-purple-700' },
  'completed': { bg: 'bg-green-100', text: 'text-green-700' },
  'cancelled': { bg: 'bg-red-100', text: 'text-red-700' }
};

const paymentBadgeMap = {
  'paid': { bg: 'bg-green-100', text: 'text-green-700' },
  'pending': { bg: 'bg-yellow-100', text: 'text-yellow-700' },
  'refunded': { bg: 'bg-red-100', text: 'text-red-700' }
};

// Render table rows
function renderTable() {
  const tbody = document.getElementById('ordersTableBody');
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentOrders = filteredOrders.slice(startIndex, endIndex);

  tbody.innerHTML = currentOrders.map((order, index) => {
    const orderIndex = startIndex + index;
    const statusBadge = statusBadgeMap[order.status];
    const paymentBadge = paymentBadgeMap[order.paymentStatus];

    return `
      <tr class="hover:bg-cream transition-all duration-200">
        <td class="px-6 py-4">
          <span class="font-semibold text-brand transition-colors duration-200 hover:text-brandDark">${order.id}</span>
        </td>
        <td class="px-6 py-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-brand to-brandDark text-white flex items-center justify-center font-bold transition-transform duration-200 hover:scale-110">
              ${order.customer.avatar}
            </div>
            <div>
              <p class="font-semibold text-dark transition-colors duration-200 hover:text-brand">${order.customer.name}</p>
              <p class="text-sm text-gray-500 transition-colors duration-200 hover:text-gray-600">${order.customer.phone}</p>
            </div>
          </div>
        </td>
        <td class="px-6 py-4">
          <p class="text-dark transition-colors duration-200 hover:text-brand font-medium">${order.service}</p>
        </td>
        <td class="px-6 py-4">
          <p class="font-semibold text-dark transition-colors duration-200 hover:text-brand">${order.price}</p>
        </td>
        <td class="px-6 py-4">
          <span class="badge ${statusBadge.bg} ${statusBadge.text} transition-transform duration-200 hover:scale-105">${order.statusText}</span>
        </td>
        <td class="px-6 py-4">
          <span class="badge ${paymentBadge.bg} ${paymentBadge.text} transition-transform duration-200 hover:scale-105">${order.paymentText}</span>
        </td>
        <td class="px-6 py-4">
          <p class="text-sm text-gray-600 transition-colors duration-200 hover:text-gray-700">${order.date}</p>
        </td>
        <td class="px-6 py-4">
          <div class="flex items-center justify-center gap-2">
            <button onclick="showOrderModal(${orderIndex})"
              class="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition-all duration-200 hover:scale-110 active:scale-95"
              title="Xem chi tiết">
              <i class="fas fa-eye text-sm"></i>
            </button>
            <button onclick="openEditOrderModal(${orderIndex})"
              class="w-8 h-8 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition-all duration-200 hover:scale-110 active:scale-95"
              title="Chỉnh sửa trạng thái">
              <i class="fas fa-edit text-sm"></i>
            </button>
            <button onclick="openConfirmCancelModal(${orderIndex})"
              class="w-8 h-8 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-all duration-200 hover:scale-110 active:scale-95"
              title="Hủy đơn hàng">
              <i class="fas fa-times text-sm"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  renderPagination();
  updateStatsCards();
}

// Render pagination buttons
function renderPagination() {
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginationButtons = document.getElementById('paginationButtons');
  const paginationInfo = document.getElementById('paginationInfo');

  // Update info text
  const startIndex = (currentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(currentPage * itemsPerPage, filteredOrders.length);
  paginationInfo.innerHTML = `Hiển thị <span class="font-semibold">${startIndex}-${endIndex}</span> trong tổng số <span class="font-semibold">${filteredOrders.length}</span> đơn`;

  // Generate pagination buttons
  let buttonsHTML = '';

  // Previous button
  buttonsHTML += `
    <button onclick="goToPage(${currentPage - 1})" 
      ${currentPage === 1 ? 'disabled' : ''}
      class="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100">
      Trước
    </button>
  `;

  // Page number buttons
  const maxVisiblePages = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  if (endPage - startPage < maxVisiblePages - 1) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  if (startPage > 1) {
    buttonsHTML += `
      <button onclick="goToPage(1)" 
        class="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all duration-200 hover:scale-105 active:scale-95">
        1
      </button>
    `;
    if (startPage > 2) {
      buttonsHTML += `<span class="px-2 text-gray-400">...</span>`;
    }
  }

  for (let i = startPage; i <= endPage; i++) {
    buttonsHTML += `
      <button onclick="goToPage(${i})" 
        ${i === currentPage ? '' : ''}
        class="px-4 py-2 rounded-lg ${i === currentPage ? 'bg-brand text-white font-semibold' : 'border border-gray-200 text-gray-600 hover:bg-gray-50'} transition-all duration-200 hover:scale-105 active:scale-95">
        ${i}
      </button>
    `;
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      buttonsHTML += `<span class="px-2 text-gray-400">...</span>`;
    }
    buttonsHTML += `
      <button onclick="goToPage(${totalPages})" 
        class="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all duration-200 hover:scale-105 active:scale-95">
        ${totalPages}
      </button>
    `;
  }

  // Next button
  buttonsHTML += `
    <button onclick="goToPage(${currentPage + 1})" 
      ${currentPage === totalPages ? 'disabled' : ''}
      class="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100">
      Sau
    </button>
  `;

  paginationButtons.innerHTML = buttonsHTML;
}

// Go to specific page
function goToPage(page) {
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  if (page < 1 || page > totalPages) return;
  currentPage = page;
  renderTable();
}

// Filter function (from stats cards)
function filterByStatus(status) {
  selectedStatus = status;
  currentPage = 1; // Reset to first page when filtering

  // Update status dropdown
  const statusFilter = document.getElementById('statusFilter');
  if (statusFilter) {
    statusFilter.value = status;
  }

  // Update active state for stats cards
  document.querySelectorAll('[onclick^="filterByStatus"]').forEach(btn => {
    btn.classList.remove('ring-2', 'ring-brand', 'shadow-xl');
  });
  if (event && event.target) {
    event.target.closest('button').classList.add('ring-2', 'ring-brand', 'shadow-xl');
  }

  // Apply all filters (including search and service type)
  applyFilters();
}

// Update stats cards
function updateStatsCards() {
  const stats = {
    all: ordersData.length,
    pending: ordersData.filter(o => o.status === 'pending').length,
    confirmed: ordersData.filter(o => o.status === 'confirmed').length,
    processing: ordersData.filter(o => o.status === 'processing').length,
    completed: ordersData.filter(o => o.status === 'completed').length,
    cancelled: ordersData.filter(o => o.status === 'cancelled').length
  };

  // Update stats card numbers
  const cardButtons = document.querySelectorAll('[onclick^="filterByStatus"]');
  cardButtons.forEach(btn => {
    const status = btn.getAttribute('onclick').match(/'([^']+)'/)[1];
    const numberEl = btn.querySelector('.text-2xl');
    if (numberEl) {
      numberEl.textContent = stats[status] || 0;
    }
  });
}

// Order Modal Functions
function showOrderModal(orderIndex) {
  const order = ordersData[orderIndex];
  if (!order) return;

  const statusBadges = {
    pending: '<span class="badge bg-yellow-100 text-yellow-700">Chờ xác nhận</span>',
    confirmed: '<span class="badge bg-blue-100 text-blue-700">Đã xác nhận</span>',
    processing: '<span class="badge bg-purple-100 text-purple-700">Đang xử lý</span>',
    completed: '<span class="badge bg-green-100 text-green-700">Hoàn thành</span>',
    cancelled: '<span class="badge bg-red-100 text-red-700">Đã hủy</span>'
  };

  const paymentBadges = {
    paid: '<span class="badge bg-green-100 text-green-700">Đã thanh toán</span>',
    pending: '<span class="badge bg-yellow-100 text-yellow-700">Chờ thanh toán</span>',
    refunded: '<span class="badge bg-red-100 text-red-700">Đã hoàn tiền</span>'
  };

  const content = `
    <!-- Order Info -->
    <div class="flex items-center justify-between">
      <div>
        <p class="text-sm text-gray-500">Mã đơn hàng</p>
        <p class="text-xl font-bold text-brand">${order.id}</p>
      </div>
      <div class="text-right">
        ${statusBadges[order.status]}
        <div class="mt-2">${paymentBadges[order.paymentStatus]}</div>
      </div>
    </div>

    <!-- Customer Info -->
    <div class="card bg-cream">
      <h4 class="font-bold text-dark mb-4 flex items-center gap-2">
        <i class="fas fa-user text-brand"></i>
        Thông tin khách hàng
      </h4>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <p class="text-sm text-gray-500">Họ tên</p>
          <p class="font-semibold">${order.customer.name}</p>
        </div>
        <div>
          <p class="text-sm text-gray-500">Số điện thoại</p>
          <p class="font-semibold">${order.customer.phone}</p>
        </div>
      </div>
    </div>

    <!-- Pet Info -->
    <div class="card bg-cream">
      <h4 class="font-bold text-dark mb-4 flex items-center gap-2">
        <i class="fas fa-paw text-brand"></i>
        Thông tin thú cưng
      </h4>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <p class="text-sm text-gray-500">Tên thú cưng</p>
          <p class="font-semibold">${order.pet.name}</p>
        </div>
        <div>
          <p class="text-sm text-gray-500">Giống loài</p>
          <p class="font-semibold">${order.pet.type}</p>
        </div>
      </div>
      ${order.notes ? `
      <div class="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
        <p class="text-sm text-gray-700">
          <i class="fas fa-info-circle text-yellow-600 mr-2"></i>
          <strong>Ghi chú:</strong> ${order.notes}
        </p>
      </div>
      ` : ''}
    </div>

    <!-- Service Info -->
    <div class="card bg-cream">
      <h4 class="font-bold text-dark mb-4 flex items-center gap-2">
        <i class="fas fa-calendar text-brand"></i>
        Thông tin dịch vụ
      </h4>
        <div class="flex justify-between">
          <span class="text-gray-600">Dịch vụ</span>
          <span class="font-semibold">${order.service}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-gray-600">Thời gian</span>
          <span class="font-semibold">${order.date}</span>
        </div>
        <div class="border-t border-gray-200 pt-3 mt-3">
          <div class="flex justify-between text-lg">
            <span class="font-semibold">Tổng tiền</span>
            <span class="font-bold text-brand">${order.price}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Timeline -->
    <div class="card bg-cream">
      <h4 class="font-bold text-dark mb-4 flex items-center gap-2">
        <i class="fas fa-history text-brand"></i>
        Lịch sử cập nhật
      </h4>
      <div class="space-y-4">
        <div class="flex items-start gap-3">
          <div class="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
            <i class="fas fa-plus-circle text-xs"></i>
          </div>
          <div class="flex-1">
            <p class="font-semibold text-dark">Đơn được tạo</p>
            <p class="text-sm text-gray-500">${order.date}</p>
          </div>
        </div>
        <div class="flex items-start gap-3">
          <div class="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0">
            <i class="fas fa-check-circle text-xs"></i>
          </div>
          <div class="flex-1">
            <p class="font-semibold text-dark">Đối tác xác nhận</p>
            <p class="text-sm text-gray-500">${order.date}</p>
          </div>
        </div>
        ${order.paymentStatus === 'paid' || order.paymentStatus === 'refunded' ? `
        <div class="flex items-start gap-3">
          <div class="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0">
            <i class="fas fa-credit-card text-xs"></i>
          </div>
          <div class="flex-1">
            <p class="font-semibold text-dark">${order.paymentStatus === 'refunded' ? 'Đã hoàn tiền' : 'Thanh toán thành công'}</p>
            <p class="text-sm text-gray-500">${order.date}</p>
          </div>
        </div>
        ` : ''}
        ${order.status === 'completed' ? `
        <div class="flex items-start gap-3">
          <div class="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0">
            <i class="fas fa-flag-checkered text-xs"></i>
          </div>
          <div class="flex-1">
            <p class="font-semibold text-dark">Hoàn thành dịch vụ</p>
            <p class="text-sm text-gray-500">${order.date}</p>
          </div>
        </div>
        ` : ''}
      </div>
    </div>

    <!-- Actions -->
    <div class="flex gap-3">
      <button class="flex-1 px-6 py-3 bg-blue-100 text-blue-700 rounded-xl font-semibold hover:bg-blue-200 transition">
        <i class="fas fa-print mr-2"></i>In phiếu
      </button>
      <button class="flex-1 px-6 py-3 bg-brand text-white rounded-xl font-bold hover:bg-brandDark transition">
        <i class="fas fa-edit mr-2"></i>Cập nhật trạng thái
      </button>
    </div>
  `;

  document.getElementById('orderContent').innerHTML = content;
  document.getElementById('orderModal').classList.remove('hidden');
  document.getElementById('orderModal').classList.add('flex');
}

function hideOrderModal() {
  document.getElementById('orderModal').classList.add('hidden');
  document.getElementById('orderModal').classList.remove('flex');
}

// Apply filters function
function applyFilters() {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
  const serviceType = document.getElementById('serviceTypeFilter').value;
  const status = document.getElementById('statusFilter').value;
  const sortBy = document.getElementById('sortFilter').value;

  // Filter by search term
  let filtered = ordersData.filter(order => {
    const matchesSearch = !searchTerm || 
      order.id.toLowerCase().includes(searchTerm) ||
      order.customer.name.toLowerCase().includes(searchTerm) ||
      order.customer.phone.includes(searchTerm) ||
      order.service.toLowerCase().includes(searchTerm);

    // Filter by service type
    let matchesService = true;
    if (serviceType !== 'all') {
      if (serviceType.startsWith('spa-')) {
        matchesService = order.service.toLowerCase().includes('tắm') || 
                        order.service.toLowerCase().includes('nhuộm') ||
                        order.service.toLowerCase().includes('cắt') ||
                        order.service.toLowerCase().includes('vệ sinh');
      } else if (serviceType.startsWith('kham-')) {
        matchesService = order.service.toLowerCase().includes('khám') ||
                        order.service.toLowerCase().includes('triệt') ||
                        order.service.toLowerCase().includes('xét nghiệm') ||
                        order.service.toLowerCase().includes('siêu âm') ||
                        order.service.toLowerCase().includes('cạo vôi');
      } else {
        // Specific service matching
        const serviceMap = {
          'tam-say': 'tắm sấy',
          'tam-ve-sinh': 'tắm vệ sinh',
          'tam-cao': 'tắm cạo',
          'tam-ve-sinh-cat-tia': 'tắm vệ sinh cắt tỉa',
          'cat-mai-mong': 'cắt mài móng',
          've-sinh-tai': 'vệ sinh',
          'nhuom': 'nhuộm',
          'kham-co-ban': 'khám bệnh',
          'goi-kham': 'gói khám',
          'chuyen-khoa': 'chuyên khoa',
          'triet-san': 'triệt sản',
          'xet-nghiem': 'xét nghiệm',
          'sieu-am': 'siêu âm',
          'cao-voi-rang': 'cạo vôi'
        };
        const searchService = serviceMap[serviceType];
        if (searchService) {
          matchesService = order.service.toLowerCase().includes(searchService);
        }
      }
    }

    // Filter by status
    const matchesStatus = status === 'all' || order.status === status;

    return matchesSearch && matchesService && matchesStatus;
  });

  // Sort orders
  filtered.sort((a, b) => {
    switch (sortBy) {
      case 'date-desc':
        // Parse date strings (format: DD/MM/YYYY HH:mm)
        const dateA = new Date(a.date.split(' ')[0].split('/').reverse().join('-') + ' ' + a.date.split(' ')[1]);
        const dateB = new Date(b.date.split(' ')[0].split('/').reverse().join('-') + ' ' + b.date.split(' ')[1]);
        return dateB - dateA;
      case 'date-asc':
        const dateA2 = new Date(a.date.split(' ')[0].split('/').reverse().join('-') + ' ' + a.date.split(' ')[1]);
        const dateB2 = new Date(b.date.split(' ')[0].split('/').reverse().join('-') + ' ' + b.date.split(' ')[1]);
        return dateA2 - dateB2;
      case 'price-desc':
        const priceA = parseInt(a.price.replace(/[^\d]/g, ''));
        const priceB = parseInt(b.price.replace(/[^\d]/g, ''));
        return priceB - priceA;
      case 'price-asc':
        const priceA2 = parseInt(a.price.replace(/[^\d]/g, ''));
        const priceB2 = parseInt(b.price.replace(/[^\d]/g, ''));
        return priceA2 - priceB2;
      case 'name-asc':
        return a.customer.name.localeCompare(b.customer.name, 'vi');
      case 'name-desc':
        return b.customer.name.localeCompare(a.customer.name, 'vi');
      default:
        return 0;
    }
  });

  filteredOrders = filtered;
  currentPage = 1; // Reset to first page
  renderTable();
}

// Reset filters function
function resetFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('serviceTypeFilter').value = 'all';
  document.getElementById('statusFilter').value = 'all';
  document.getElementById('sortFilter').value = 'date-desc';
  
  filteredOrders = [...ordersData];
  currentPage = 1;
  selectedStatus = 'all';
  
  // Reset stats cards active state
  document.querySelectorAll('[onclick^="filterByStatus"]').forEach(btn => {
    btn.classList.remove('ring-2', 'ring-brand', 'shadow-xl');
  });
  
  renderTable();
}

// Edit Order Modal Functions
let currentEditOrderIndex = -1;

function openEditOrderModal(orderIndex) {
  const order = ordersData[orderIndex];
  if (!order) return;

  currentEditOrderIndex = orderIndex;
  
  document.getElementById('editOrderId').textContent = order.id;
  document.getElementById('editCurrentStatus').innerHTML = `<span class="badge ${statusBadgeMap[order.status].bg} ${statusBadgeMap[order.status].text}">${order.statusText}</span>`;
  document.getElementById('editStatusSelect').value = order.status;
  document.getElementById('editStatusNote').value = '';

  const modal = document.getElementById('editOrderModal');
  const modalContent = document.getElementById('editOrderModalContent');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  
  setTimeout(() => {
    modalContent.classList.remove('scale-95', 'opacity-0');
    modalContent.classList.add('scale-100', 'opacity-100');
  }, 10);
}

function closeEditOrderModal() {
  const modal = document.getElementById('editOrderModal');
  const modalContent = document.getElementById('editOrderModalContent');
  modalContent.classList.remove('scale-100', 'opacity-100');
  modalContent.classList.add('scale-95', 'opacity-0');
  
  setTimeout(() => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }, 300);
  
  currentEditOrderIndex = -1;
}

function saveOrderStatus() {
  if (currentEditOrderIndex === -1) return;

  const newStatus = document.getElementById('editStatusSelect').value;
  const note = document.getElementById('editStatusNote').value.trim();
  const order = ordersData[currentEditOrderIndex];

  if (newStatus === order.status) {
    alert('Trạng thái không thay đổi!');
    return;
  }

  // Update order status
  const statusMap = {
    'pending': 'Chờ xác nhận',
    'confirmed': 'Đã xác nhận',
    'processing': 'Đang xử lý',
    'completed': 'Hoàn thành',
    'cancelled': 'Đã hủy'
  };

  order.status = newStatus;
  order.statusText = statusMap[newStatus];

  // If cancelled, update payment status to refunded
  if (newStatus === 'cancelled' && order.paymentStatus === 'paid') {
    order.paymentStatus = 'refunded';
    order.paymentText = 'Đã hoàn tiền';
  }

  // Add note if provided
  if (note) {
    if (!order.notes) order.notes = '';
    order.notes += (order.notes ? '\n' : '') + `[${new Date().toLocaleString('vi-VN')}] ${note}`;
  }

  // Re-render table
  applyFilters();
  
  // Close modal
  closeEditOrderModal();

  // Show success message
  alert(`Đã cập nhật trạng thái đơn hàng ${order.id} thành "${order.statusText}"`);
}

// Cancel Order Modal Functions
let currentCancelOrderIndex = -1;

function openConfirmCancelModal(orderIndex) {
  const order = ordersData[orderIndex];
  if (!order) return;

  // Don't allow cancel if already cancelled or completed
  if (order.status === 'cancelled') {
    alert('Đơn hàng này đã bị hủy!');
    return;
  }

  if (order.status === 'completed') {
    alert('Không thể hủy đơn hàng đã hoàn thành!');
    return;
  }

  currentCancelOrderIndex = orderIndex;
  
  document.getElementById('cancelOrderId').textContent = order.id;
  document.getElementById('cancelReason').value = '';

  const modal = document.getElementById('confirmCancelModal');
  const modalContent = document.getElementById('confirmCancelModalContent');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  
  setTimeout(() => {
    modalContent.classList.remove('scale-95', 'opacity-0');
    modalContent.classList.add('scale-100', 'opacity-100');
  }, 10);
}

function closeConfirmCancelModal() {
  const modal = document.getElementById('confirmCancelModal');
  const modalContent = document.getElementById('confirmCancelModalContent');
  modalContent.classList.remove('scale-100', 'opacity-100');
  modalContent.classList.add('scale-95', 'opacity-0');
  
  setTimeout(() => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }, 300);
  
  currentCancelOrderIndex = -1;
}

function confirmCancelOrder() {
  if (currentCancelOrderIndex === -1) return;

  const order = ordersData[currentCancelOrderIndex];
  const reason = document.getElementById('cancelReason').value.trim();

  // Update order status to cancelled
  order.status = 'cancelled';
  order.statusText = 'Đã hủy';

  // Update payment status if paid
  if (order.paymentStatus === 'paid') {
    order.paymentStatus = 'refunded';
    order.paymentText = 'Đã hoàn tiền';
  }

  // Add cancellation reason to notes
  if (reason) {
    if (!order.notes) order.notes = '';
    order.notes += (order.notes ? '\n' : '') + `[Hủy đơn - ${new Date().toLocaleString('vi-VN')}] Lý do: ${reason}`;
  } else {
    if (!order.notes) order.notes = '';
    order.notes += (order.notes ? '\n' : '') + `[Hủy đơn - ${new Date().toLocaleString('vi-VN')}]`;
  }

  // Re-render table
  applyFilters();
  
  // Close modal
  closeConfirmCancelModal();

  // Show success message
  alert(`Đã hủy đơn hàng ${order.id}`);
}

// Allow Enter key to apply filters
document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        applyFilters();
      }
    });
  }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  renderTable();
});
