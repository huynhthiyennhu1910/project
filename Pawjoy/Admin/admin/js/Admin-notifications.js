// Admin Notifications System - Dùng chung cho tất cả trang admin

// Dữ liệu thông báo mẫu
const notificationsData = [
  {
    id: 1,
    type: 'order',
    title: 'Đơn đặt lịch mới',
    message: 'Nguyễn Văn A vừa đặt lịch spa cho chó Golden tại Pet Wow',
    time: '2 phút trước',
    icon: 'fa-calendar-check',
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-100',
    read: false
  },
  {
    id: 2,
    type: 'partner',
    title: 'Đối tác mới đăng ký',
    message: 'Bệnh Viện Thú Y Pet Pro Cộng Hòa vừa hoàn tất đăng ký và chờ duyệt',
    time: '15 phút trước',
    icon: 'fa-store',
    iconColor: 'text-stone-600',
    iconBg: 'bg-stone-100',
    read: false
  },
  {
    id: 3,
    type: 'review',
    title: 'Đánh giá mới',
    message: 'Trần Thị B vừa đánh giá 5 sao cho Tiệm nhà Sâu',
    time: '1 giờ trước',
    icon: 'fa-star',
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-50',
    read: false
  },
  {
    id: 4,
    type: 'payment',
    title: 'Thanh toán thành công',
    message: 'Lumi Pet Shop đã nhận được thanh toán ₫2.5M',
    time: '3 giờ trước',
    icon: 'fa-wallet',
    iconColor: 'text-brand',
    iconBg: 'bg-brand/10',
    read: true
  },
  {
    id: 5,
    type: 'voucher',
    title: 'Voucher sắp hết hạn',
    message: 'Voucher "Chào xuân 2026" sẽ hết hạn sau 2 ngày',
    time: '5 giờ trước',
    icon: 'fa-ticket',
    iconColor: 'text-red-600',
    iconBg: 'bg-red-50',
    read: true
  },
  {
    id: 6,
    type: 'customer',
    title: 'Khách hàng VIP mới',
    message: 'Lê Thị C đã đạt cấp độ VIP sau 10 đơn hàng',
    time: '1 ngày trước',
    icon: 'fa-crown',
    iconColor: 'text-purple-600',
    iconBg: 'bg-purple-100',
    read: true
  },
  {
    id: 7,
    type: 'system',
    title: 'Bảo trì hệ thống',
    message: 'Hệ thống sẽ bảo trì vào 02:00 - 04:00 ngày mai',
    time: '2 ngày trước',
    icon: 'fa-tools',
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-100',
    read: true
  }
];

// Lấy số thông báo chưa đọc
function getUnreadCount() {
  return notificationsData.filter(n => !n.read).length;
}

// Hiển thị dropdown thông báo
function toggleNotifications() {
  const dropdown = document.getElementById('notificationsDropdown');
  if (dropdown) {
    dropdown.classList.toggle('hidden');
    if (!dropdown.classList.contains('hidden')) {
      renderNotifications();
    }
  }
}

// Render danh sách thông báo
function renderNotifications() {
  const container = document.getElementById('notificationsList');
  if (!container) return;

  const unreadCount = getUnreadCount();
  const unreadNotifications = notificationsData.filter(n => !n.read);
  const readNotifications = notificationsData.filter(n => n.read);

  let html = '';

  // Thông báo chưa đọc
  if (unreadNotifications.length > 0) {
    html += '<div class="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Chưa đọc</div>';
    unreadNotifications.forEach(notification => {
      html += createNotificationItem(notification);
    });
  }

  // Thông báo đã đọc
  if (readNotifications.length > 0) {
    if (unreadNotifications.length > 0) {
      html += '<div class="border-t border-gray-100 my-2"></div>';
    }
    html += '<div class="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Đã đọc</div>';
    readNotifications.forEach(notification => {
      html += createNotificationItem(notification);
    });
  }

  // Nếu không có thông báo
  if (notificationsData.length === 0) {
    html = `
      <div class="px-6 py-12 text-center">
        <i class="far fa-bell text-gray-300 text-4xl mb-3"></i>
        <p class="text-gray-500 text-sm">Không có thông báo nào</p>
      </div>
    `;
  }

  container.innerHTML = html;

  // Cập nhật badge số lượng
  updateNotificationBadge();
}

// Tạo HTML cho một thông báo
function createNotificationItem(notification) {
  return `
    <div class="px-4 py-3 hover:bg-cream transition cursor-pointer ${!notification.read ? 'bg-cream/50' : ''}" 
         onclick="markAsRead(${notification.id})">
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-xl ${notification.iconBg} ${notification.iconColor} flex items-center justify-center flex-shrink-0">
          <i class="fas ${notification.icon}"></i>
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-2">
            <h4 class="font-semibold text-dark text-sm mb-1">${notification.title}</h4>
            ${!notification.read ? '<span class="w-2 h-2 bg-brand rounded-full flex-shrink-0 mt-1"></span>' : ''}
          </div>
          <p class="text-sm text-gray-600 mb-1 line-clamp-2">${notification.message}</p>
          <span class="text-xs text-gray-500">${notification.time}</span>
        </div>
      </div>
    </div>
  `;
}

// Đánh dấu thông báo là đã đọc
function markAsRead(notificationId) {
  const notification = notificationsData.find(n => n.id === notificationId);
  if (notification && !notification.read) {
    notification.read = true;
    renderNotifications();
    updateNotificationBadge();
  }
}

// Đánh dấu tất cả là đã đọc
function markAllAsRead() {
  notificationsData.forEach(n => {
    n.read = true;
  });
  renderNotifications();
  updateNotificationBadge();
}

// Cập nhật badge số lượng thông báo chưa đọc
function updateNotificationBadge() {
  const badge = document.getElementById('notificationBadge');
  const unreadCount = getUnreadCount();
  
  if (badge) {
    if (unreadCount > 0) {
      badge.textContent = unreadCount > 99 ? '99+' : unreadCount;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }

  // Cập nhật nút "Đánh dấu tất cả đã đọc"
  const markAllBtn = document.getElementById('markAllReadBtn');
  if (markAllBtn) {
    markAllBtn.style.display = unreadCount > 0 ? 'block' : 'none';
  }
}

// Đóng dropdown khi click bên ngoài
document.addEventListener('click', function(event) {
  const dropdown = document.getElementById('notificationsDropdown');
  const button = document.querySelector('[onclick="toggleNotifications()"]');
  
  if (dropdown && button && !dropdown.contains(event.target) && !button.contains(event.target)) {
    dropdown.classList.add('hidden');
  }
});

// Khởi tạo khi DOM load
document.addEventListener('DOMContentLoaded', function() {
  updateNotificationBadge();
});

