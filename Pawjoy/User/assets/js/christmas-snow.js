// Hiệu ứng tuyết rơi Giáng Sinh
let snowflakeCount = 0;
const MAX_SNOWFLAKES = 50; // Số lượng tuyết tối đa
let snowInterval;

// Khởi tạo hiệu ứng tuyết rơi
function initChristmasSnow() {
  const container = document.getElementById('snow-container');
  if (!container) {
    return;
  }
  
  // Chỉ chạy trên desktop (màn hình > 768px) và không phải mobile
  if (window.innerWidth > 768 && !isMobileDevice()) {
    // Tạo batch tuyết ban đầu ngay lập tức
    createInitialSnowBatch();
    // Tạo tuyết mới mỗi 300ms
    window.snowInterval = setInterval(createOptimizedSnow, 300);
    
    // Dừng tạo tuyết mới sau 60 giây (tuyết cũ vẫn tiếp tục rơi)
    setTimeout(() => {
      if (window.snowInterval) {
        clearInterval(window.snowInterval);
      }
    }, 60000);
  }
}

// Tạo một batch tuyết ban đầu để trang có nhiều tuyết ngay từ đầu
function createInitialSnowBatch() {
  // Tạo 15 bông tuyết với delay nhỏ để phân tán
  for (let i = 0; i < 15; i++) {
    setTimeout(() => createOptimizedSnow(), i * 50);
  }
}

// Tạo một bông tuyết mới
function createOptimizedSnow() {
  // Kiểm tra nếu đã đủ số lượng tuyết tối đa
  if (snowflakeCount >= MAX_SNOWFLAKES) {
    return;
  }
  
  const container = document.getElementById('snow-container');
  if (!container) return;
  
  const snowflake = document.createElement('div');
  // 30% cơ hội tạo tuyết lớn
  const isLarge = Math.random() > 0.7;
  
  snowflake.className = isLarge ? 'snowflake large' : 'snowflake';
  // Random chọn một trong 5 ký tự tuyết
  snowflake.innerHTML = ['❄️', '❅', '❆', '🌨️', '⭐'][Math.floor(Math.random() * 5)];
  
  // Vị trí ngẫu nhiên từ trái sang phải
  snowflake.style.left = Math.random() * 100 + '%';
  
  // Thiết lập kích thước và độ trong suốt
  if (isLarge) {
    // Tuyết lớn: 25-45px
    snowflake.style.fontSize = (Math.random() * 20 + 25) + 'px';
    // Độ mờ: 0.8-1.2
    snowflake.style.opacity = (Math.random() * 0.4 + 0.8).toString();
  } else {
    // Tuyết nhỏ: 12-27px
    snowflake.style.fontSize = (Math.random() * 15 + 12) + 'px';
    // Độ mờ: 0.6-1.1
    snowflake.style.opacity = (Math.random() * 0.5 + 0.6).toString();
  }
  
  // Thời gian rơi ngẫu nhiên (tuyết lớn rơi chậm hơn)
  const duration = isLarge ? Math.random() * 4 + 6 : Math.random() * 3 + 4;
  snowflake.style.animationDuration = duration + 's';
  
  // Thêm tuyết vào container
  container.appendChild(snowflake);
  snowflakeCount++;
  
  // Tự động xóa tuyết sau khi animation kết thúc
  setTimeout(() => {
    if (snowflake.parentNode) {
      snowflake.parentNode.removeChild(snowflake);
      snowflakeCount--;
    }
  }, duration * 1000);
}

// Kiểm tra xem có phải thiết bị di động không
function isMobileDevice() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Tạm dừng/tiếp tục tạo tuyết khi chuyển tab
document.addEventListener('visibilitychange', function() {
  if (document.hidden) {
    // Tab bị ẩn - dừng tạo tuyết
    if (window.snowInterval) {
      clearInterval(window.snowInterval);
    }
  } else {
    // Tab hiển thị lại - tiếp tục tạo tuyết (nếu là desktop)
    if (window.innerWidth > 768 && !isMobileDevice()) {
      window.snowInterval = setInterval(createOptimizedSnow, 300);
    }
  }
});

// Export functions ra window để có thể dùng từ nơi khác
if (typeof window !== 'undefined') {
  window.initChristmasSnow = initChristmasSnow;
  window.createOptimizedSnow = createOptimizedSnow;
}

// Tự động chạy khi DOM đã sẵn sàng
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initChristmasSnow);
} else {
  // DOM đã sẵn sàng, chạy ngay
  initChristmasSnow();
}