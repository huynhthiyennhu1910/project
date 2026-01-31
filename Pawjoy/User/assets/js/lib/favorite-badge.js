/**
 * Favorite Badge - Cập nhật số lượng yêu thích trên badge
 * Sử dụng chung cho tất cả các trang
 */

/**
 * Cập nhật badge yêu thích trong header
 */
function updateFavoriteBadge() {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  const badge = document.getElementById('favoritesBadge');
  if (badge) {
    if (favorites.length > 0) {
      badge.textContent = favorites.length > 99 ? '99+' : favorites.length;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }
}

/* Khởi tạo và theo dõi badge yêu thích */
function initFavoriteBadge() {
  // Cập nhật ngay lập tức
  updateFavoriteBadge();
  
  // Cập nhật lại sau một khoảng thời gian ngắn (phòng khi header chưa load xong)
  setTimeout(() => {
    updateFavoriteBadge();
  }, 100);
  
  // Cập nhật badge định kỳ mỗi 2 giây
  setInterval(updateFavoriteBadge, 2000);
  
  // Lắng nghe thay đổi storage (khi yêu thích được cập nhật ở tab khác)
  window.addEventListener('storage', () => {
    updateFavoriteBadge();
  });
}

// Chạy khi DOM sẵn sàng hoặc ngay lập tức nếu đã sẵn sàng
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFavoriteBadge);
} else {
  // DOM đã sẵn sàng
  initFavoriteBadge();
}

// Cập nhật khi localStorage thay đổi (cùng tab)
const originalSetItem = localStorage.setItem;
localStorage.setItem = function(key, value) {
  originalSetItem.apply(this, arguments);
  if (key === 'favorites') {
    updateFavoriteBadge();
  }
};

// Export function để sử dụng global
window.updateFavoriteBadge = updateFavoriteBadge;