// Dữ liệu thông báo mẫu - Dùng chung cho tất cả các trang
const notifications = [
  {
    id: 1,
    type: 'success',
    icon: 'fa-check-circle',
    iconColor: 'text-green-600',
    iconBg: 'bg-green-100',
    title: 'Đơn đặt lịch mới',
    message: 'Bạn có 3 đơn đặt lịch mới cần xác nhận',
    time: '5 phút trước',
    read: false
  },
  {
    id: 2,
    type: 'info',
    icon: 'fa-info-circle',
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-100',
    title: 'Thanh toán thành công',
    message: 'Đơn hàng #BK20240015 đã thanh toán thành công - ₫380.000',
    time: '1 giờ trước',
    read: false
  },
  {
    id: 3,
    type: 'warning',
    icon: 'fa-exclamation-triangle',
    iconColor: 'text-yellow-600',
    iconBg: 'bg-yellow-100',
    title: 'Lịch hẹn sắp tới',
    message: 'Bạn có lịch hẹn vào lúc 14:30 hôm nay - Tắm vệ sinh cắt tỉa',
    time: '2 giờ trước',
    read: false
  },
  {
    id: 4,
    type: 'success',
    icon: 'fa-star',
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-100',
    title: 'Đánh giá mới',
    message: 'Khách hàng Nguyễn Văn A đã đánh giá 5 sao cho dịch vụ của bạn',
    time: '3 giờ trước',
    read: false
  },
  {
    id: 5,
    type: 'info',
    icon: 'fa-user-plus',
    iconColor: 'text-purple-600',
    iconBg: 'bg-purple-100',
    title: 'Khách hàng mới',
    message: 'Bạn có 5 khách hàng mới đăng ký trong tuần này',
    time: '5 giờ trước',
    read: true
  },
  {
    id: 6,
    type: 'warning',
    icon: 'fa-clock',
    iconColor: 'text-orange-600',
    iconBg: 'bg-orange-100',
    title: 'Nhắc nhở',
    message: 'Còn 2 đơn hàng chưa xác nhận. Vui lòng kiểm tra và xác nhận sớm',
    time: '1 ngày trước',
    read: true
  }
];

// Hàm render thông báo
function renderNotifications() {
  const notificationList = document.getElementById('notificationList');
  if (!notificationList) return;
  
  const unreadCount = notifications.filter(n => !n.read).length;
  updateNotificationBadge(unreadCount);
  
  notificationList.innerHTML = notifications.map(notification => `
    <div onclick="markAsRead(${notification.id})" class="px-4 py-3 border-b border-gray-100 hover:bg-cream transition-all duration-200 cursor-pointer ${!notification.read ? 'bg-blue-50/50' : ''}">
      <div class="flex items-start gap-3">
        <div class="flex-shrink-0 w-10 h-10 rounded-full ${notification.iconBg} ${notification.iconColor} flex items-center justify-center">
          <i class="fas ${notification.icon}"></i>
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-2">
            <h4 class="font-semibold text-dark text-sm ${!notification.read ? 'font-bold' : ''}">${notification.title}</h4>
            ${!notification.read ? '<span class="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-1"></span>' : ''}
          </div>
          <p class="text-sm text-gray-600 mt-1 line-clamp-2">${notification.message}</p>
          <p class="text-xs text-gray-400 mt-2">${notification.time}</p>
        </div>
      </div>
    </div>
  `).join('');
}

// Hàm cập nhật badge thông báo
function updateNotificationBadge(count) {
  const badge = document.getElementById('notificationBadge');
  if (badge) {
    if (count > 0) {
      badge.classList.remove('hidden');
      badge.textContent = count > 9 ? '9+' : count.toString();
    } else {
      badge.classList.add('hidden');
    }
  }
}

// Hàm toggle dropdown thông báo
function toggleNotificationDropdown() {
  const dropdown = document.getElementById('notificationDropdown');
  if (!dropdown) return;
  
  if (dropdown.classList.contains('hidden')) {
    dropdown.classList.remove('hidden', 'opacity-0', 'scale-95');
    dropdown.classList.add('opacity-100', 'scale-100');
    renderNotifications();
  } else {
    closeNotificationDropdown();
  }
}

// Hàm đóng dropdown thông báo
function closeNotificationDropdown() {
  const dropdown = document.getElementById('notificationDropdown');
  if (dropdown) {
    dropdown.classList.add('opacity-0', 'scale-95');
    setTimeout(() => {
      dropdown.classList.add('hidden');
    }, 300);
  }
}

// Hàm đánh dấu đã đọc một thông báo
function markAsRead(id) {
  const notification = notifications.find(n => n.id === id);
  if (notification && !notification.read) {
    notification.read = true;
    renderNotifications();
  }
}

// Hàm đánh dấu tất cả đã đọc
function markAllAsRead() {
  notifications.forEach(n => n.read = true);
  renderNotifications();
}

// Khởi tạo khi DOM load
document.addEventListener('DOMContentLoaded', function() {
  renderNotifications();
  
  // Đóng dropdown khi click bên ngoài
  document.addEventListener('click', function(event) {
    const notificationBtn = document.getElementById('notificationBtn');
    const dropdown = document.getElementById('notificationDropdown');
    
    if (notificationBtn && dropdown && 
        !notificationBtn.contains(event.target) && 
        !dropdown.contains(event.target)) {
      closeNotificationDropdown();
    }
  });
});

