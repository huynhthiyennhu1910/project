/**
 * Helper script để thay thế alert() trong admin files
 * Sử dụng custom modal thay vì alert() mặc định
 */

// Override alert() function globally cho admin pages
if (typeof window !== 'undefined') {
  const originalAlert = window.alert;
  
  window.alert = function(message) {
    // Nếu đã có showAlertModal thì dùng nó
    if (typeof showAlertModal === 'function') {
      // Xác định type dựa trên nội dung message
      let type = 'info';
      if (message.includes('thành công') || message.includes('Đã') || message.includes('thêm') || message.includes('cập nhật')) {
        type = 'success';
      } else if (message.includes('không tìm thấy') || message.includes('lỗi') || message.includes('Lỗi')) {
        type = 'error';
      } else if (message.includes('Vui lòng') || message.includes('yêu cầu')) {
        type = 'warning';
      }
      
      showAlertModal(message, type);
    } else {
      // Fallback về alert() mặc định
      originalAlert.call(window, message);
    }
  };
}

