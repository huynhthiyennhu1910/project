/**
 * Custom Alert Modal - Thay thế alert() mặc định
 * Hiển thị modal giữa màn hình với overlay và animation nhẹ
 */

// Tạo modal element nếu chưa tồn tại
function createAlertModal() {
  // Kiểm tra xem modal đã tồn tại chưa
  if (document.getElementById('customAlertModal')) {
    return;
  }

  const modalHTML = `
    <div id="customAlertModal" class="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm hidden opacity-0 transition-opacity duration-300" onclick="closeAlertModal(event)">
      <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 transform scale-95 transition-transform duration-300 relative overflow-hidden" onclick="event.stopPropagation()">
        <!-- Background trang trí -->
        <div class="absolute -top-10 -right-10 w-32 h-32 bg-brand/10 rounded-full blur-2xl opacity-50"></div>
        <div class="absolute -bottom-10 -left-10 w-32 h-32 bg-accent/10 rounded-full blur-2xl opacity-50"></div>
        
        <!-- Nội dung modal -->
        <div class="relative z-10 p-6">
          <!-- Icon -->
          <div id="alertModalIcon" class="w-16 h-16 bg-brand/10 text-brand rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
            <i class="fas fa-info-circle"></i>
          </div>
          
          <!-- Tiêu đề -->
          <h3 id="alertModalTitle" class="text-xl font-bold text-dark text-center mb-3">
            Thông báo
          </h3>
          
          <!-- Nội dung -->
          <p id="alertModalMessage" class="text-gray-600 text-center mb-6 whitespace-pre-line">
          </p>
          
          <!-- Nút đóng -->
          <div class="flex justify-center">
            <button onclick="closeAlertModal()" id="alertModalButton" 
              class="px-6 py-3 bg-brand hover:bg-brandDark text-white font-semibold rounded-lg transition transform hover:scale-105 shadow-md">
              OK
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Thêm modal vào body
  document.body.insertAdjacentHTML('beforeend', modalHTML);
}

/**
 * Hiển thị alert modal
 * @param {string} message - Nội dung thông báo
 * @param {string} type - Loại thông báo: 'info', 'success', 'warning', 'error'
 * @param {string} title - Tiêu đề (tùy chọn)
 */
function showAlertModal(message, type = 'info', title = null) {
  // Tạo modal nếu chưa có
  createAlertModal();

  const modal = document.getElementById('customAlertModal');
  const modalContent = modal.querySelector('div');
  const iconEl = document.getElementById('alertModalIcon');
  const titleEl = document.getElementById('alertModalTitle');
  const messageEl = document.getElementById('alertModalMessage');
  const buttonEl = document.getElementById('alertModalButton');

  // Thiết lập nội dung
  messageEl.textContent = message;
  
  // Thiết lập tiêu đề
  if (title) {
    titleEl.textContent = title;
  } else {
    // Tiêu đề mặc định theo type
    const titles = {
      'info': 'Thông báo',
      'success': 'Thành công',
      'warning': 'Cảnh báo',
      'error': 'Lỗi'
    };
    titleEl.textContent = titles[type] || 'Thông báo';
  }

  // Thiết lập icon và màu sắc theo type
  const configs = {
    'info': {
      icon: 'fa-info-circle',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      buttonBg: 'bg-brand hover:bg-brandDark'
    },
    'success': {
      icon: 'fa-check-circle',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      buttonBg: 'bg-green-600 hover:bg-green-700'
    },
    'warning': {
      icon: 'fa-exclamation-triangle',
      iconBg: 'bg-yellow-100',
      iconColor: 'text-yellow-600',
      buttonBg: 'bg-yellow-600 hover:bg-yellow-700'
    },
    'error': {
      icon: 'fa-times-circle',
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600',
      buttonBg: 'bg-red-600 hover:bg-red-700'
    }
  };

  const config = configs[type] || configs['info'];
  
  // Cập nhật icon
  iconEl.className = `w-16 h-16 ${config.iconBg} ${config.iconColor} rounded-full flex items-center justify-center text-3xl mx-auto mb-4`;
  iconEl.innerHTML = `<i class="fas ${config.icon}"></i>`;
  
  // Cập nhật button
  buttonEl.className = `px-6 py-3 ${config.buttonBg} text-white font-semibold rounded-lg transition transform hover:scale-105 shadow-md`;

  // Hiển thị modal với animation
  modal.classList.remove('hidden');
  requestAnimationFrame(() => {
    modal.classList.remove('opacity-0');
    modalContent.classList.remove('scale-95');
  });
}

/**
 * Đóng alert modal
 */
function closeAlertModal(event = null) {
  // Nếu click vào overlay thì đóng
  if (event && event.target.id !== 'customAlertModal') {
    return;
  }

  const modal = document.getElementById('customAlertModal');
  if (!modal) return;

  const modalContent = modal.querySelector('div');
  
  // Animation đóng
  modal.classList.add('opacity-0');
  modalContent.classList.add('scale-95');
  
  setTimeout(() => {
    modal.classList.add('hidden');
  }, 300);
}

/**
 * Tạo confirm modal element nếu chưa tồn tại
 */
function createConfirmModal() {
  if (document.getElementById('customConfirmModal')) {
    return;
  }

  const modalHTML = `
    <div id="customConfirmModal" class="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm hidden opacity-0 transition-opacity duration-300" onclick="closeConfirmModal(event)">
      <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 transform scale-95 transition-transform duration-300 relative overflow-hidden" onclick="event.stopPropagation()">
        <!-- Background trang trí -->
        <div class="absolute -top-10 -right-10 w-32 h-32 bg-brand/10 rounded-full blur-2xl opacity-50"></div>
        <div class="absolute -bottom-10 -left-10 w-32 h-32 bg-accent/10 rounded-full blur-2xl opacity-50"></div>
        
        <!-- Nội dung modal -->
        <div class="relative z-10 p-6">
          <!-- Icon -->
          <div id="confirmModalIcon" class="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
            <i class="fas fa-exclamation-triangle"></i>
          </div>
          
          <!-- Tiêu đề -->
          <h3 id="confirmModalTitle" class="text-xl font-bold text-dark text-center mb-3">
            Xác nhận
          </h3>
          
          <!-- Nội dung -->
          <p id="confirmModalMessage" class="text-gray-600 text-center mb-6 whitespace-pre-line">
          </p>
          
          <!-- Nút hành động -->
          <div class="flex gap-3 justify-center">
            <button onclick="closeConfirmModal()" id="confirmModalCancelBtn" 
              class="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg transition shadow-md">
              Hủy
            </button>
            <button onclick="executeConfirmAction()" id="confirmModalOkBtn" 
              class="px-6 py-3 bg-brand hover:bg-brandDark text-white font-semibold rounded-lg transition shadow-md">
              OK
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Lưu callback function để execute khi confirm
let confirmCallback = null;

/**
 * Hiển thị confirm modal
 * @param {string} message - Nội dung thông báo
 * @param {Function} onConfirm - Callback function khi người dùng click OK
 * @param {string} title - Tiêu đề (tùy chọn)
 */
function showConfirmModal(message, onConfirm, title = 'Xác nhận') {
  // Tạo modal nếu chưa có
  createConfirmModal();

  // Lưu callback
  confirmCallback = onConfirm;

  const modal = document.getElementById('customConfirmModal');
  const modalContent = modal.querySelector('div');
  const iconEl = document.getElementById('confirmModalIcon');
  const titleEl = document.getElementById('confirmModalTitle');
  const messageEl = document.getElementById('confirmModalMessage');

  // Thiết lập nội dung
  messageEl.textContent = message;
  titleEl.textContent = title;

  // Hiển thị modal với animation
  modal.classList.remove('hidden');
  requestAnimationFrame(() => {
    modal.classList.remove('opacity-0');
    modalContent.classList.remove('scale-95');
  });
}

/**
 * Thực thi hành động khi người dùng xác nhận
 */
function executeConfirmAction() {
  if (confirmCallback && typeof confirmCallback === 'function') {
    confirmCallback();
  }
  closeConfirmModal();
}

/**
 * Đóng confirm modal
 */
function closeConfirmModal(event = null) {
  if (event && event.target.id !== 'customConfirmModal') {
    return;
  }

  const modal = document.getElementById('customConfirmModal');
  if (!modal) return;

  const modalContent = modal.querySelector('div');
  
  // Animation đóng
  modal.classList.add('opacity-0');
  modalContent.classList.add('scale-95');
  
  setTimeout(() => {
    modal.classList.add('hidden');
    confirmCallback = null; // Reset callback
  }, 300);
}

// Export functions để sử dụng trong modules
if (typeof window !== 'undefined') {
  window.showAlertModal = showAlertModal;
  window.closeAlertModal = closeAlertModal;
  window.showConfirmModal = showConfirmModal;
  window.closeConfirmModal = closeConfirmModal;
  window.executeConfirmAction = executeConfirmAction;
}

// Tự động tạo modal khi script load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    createAlertModal();
    createConfirmModal();
  });
} else {
  createAlertModal();
  createConfirmModal();
}

