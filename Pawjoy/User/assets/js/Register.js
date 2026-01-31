/**
 * Register Page - Xử lý đăng ký
 */

/**
 * Hiển thị/ẩn mật khẩu
 */
function togglePassword(inputId) {
  const input = document.getElementById(inputId);
  const icon = document.getElementById(inputId + 'Icon');
  if (input && icon) {
    if (input.type === 'password') {
      input.type = 'text';
      icon.classList.remove('fa-eye');
      icon.classList.add('fa-eye-slash');
    } else {
      input.type = 'password';
      icon.classList.remove('fa-eye-slash');
      icon.classList.add('fa-eye');
    }
  }
}

/**
 * Xác thực mật khẩu khớp theo thời gian thực
 */
function validatePasswordMatch() {
  const password = document.getElementById('registerPassword')?.value || '';
  const confirmPassword = document.getElementById('registerConfirmPassword')?.value || '';
  const errorElement = document.getElementById('passwordMatchError');

  if (confirmPassword && password !== confirmPassword) {
    if (errorElement) {
      errorElement.classList.remove('hidden');
    }
    return false;
  } else {
    if (errorElement) {
      errorElement.classList.add('hidden');
    }
    return true;
  }
}

/**
 * Xử lý submit form đăng ký
 */
function handleRegister(event) {
  event.preventDefault();

  const name = document.getElementById('registerName').value.trim();
  const email = document.getElementById('registerEmail').value.trim();
  const phone = document.getElementById('registerPhone').value.trim();
  const password = document.getElementById('registerPassword').value;
  const confirmPassword = document.getElementById('registerConfirmPassword').value;
  const agreeTerms = document.getElementById('agreeTerms').checked;

  // Kiểm tra tất cả trường đã điền
  if (!name || !email || !phone || !password || !confirmPassword) {
    showNotification('Vui lòng điền đầy đủ thông tin!', 'error');
    return;
  }

  // Kiểm tra định dạng email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showNotification('Email không hợp lệ!', 'error');
    document.getElementById('registerEmail').focus();
    return;
  }

  // Kiểm tra định dạng số điện thoại
  const phoneRegex = /^[0-9]{10,11}$/;
  if (!phoneRegex.test(phone)) {
    showNotification('Số điện thoại không hợp lệ!', 'error');
    document.getElementById('registerPhone').focus();
    return;
  }

  // Kiểm tra độ dài mật khẩu
  if (password.length < 6) {
    showNotification('Mật khẩu phải có ít nhất 6 ký tự!', 'error');
    document.getElementById('registerPassword').focus();
    return;
  }

  // Kiểm tra mật khẩu khớp
  if (password !== confirmPassword) {
    showNotification('Mật khẩu xác nhận không khớp!', 'error');
    document.getElementById('registerConfirmPassword').focus();
    return;
  }

  // Kiểm tra đồng ý điều khoản
  if (!agreeTerms) {
    showNotification('Vui lòng đồng ý với điều khoản sử dụng!', 'error');
    return;
  }

  // Lấy nút submit
  const submitButton = event.target.querySelector('button[type="submit"]');
  const originalText = submitButton.innerHTML;
  submitButton.disabled = true;
  submitButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Đang xử lý...';

  // Mô phỏng API call
  setTimeout(() => {
    // Kiểm tra email đã tồn tại chưa
    const existingUser = JSON.parse(localStorage.getItem('userData') || '{}');
    if (existingUser.email === email) {
      showNotification('Email này đã được sử dụng!', 'error');
      submitButton.disabled = false;
      submitButton.innerHTML = originalText;
      return;
    }

    // Lưu dữ liệu người dùng (trong app thực, nên gửi lên server)
    const userData = {
      name: name,
      email: email,
      phone: phone,
      password: password, // Trong app thực, nên hash mật khẩu
      createdAt: new Date().toISOString()
    };
    
    localStorage.setItem('userData', JSON.stringify(userData));

    // Tự động đăng nhập sau khi đăng ký
    const loginData = {
      email: email,
      isLoggedIn: true,
      loginTime: new Date().toISOString()
    };
    sessionStorage.setItem('loginData', JSON.stringify(loginData));

    showNotification('Đăng ký thành công! Đang chuyển hướng...', 'success');
    
    // Chuyển hướng đến trang tài khoản sau 1.5 giây
    setTimeout(() => {
      window.location.href = 'my-account.html';
    }, 1500);
  }, 1500);
}

/**
 * Hiển thị thông báo
 */
function showNotification(message, type = 'info') {
  // Xóa thông báo hiện có
  const existing = document.getElementById('registerNotification');
  if (existing) existing.remove();

  // Tạo element thông báo
  const notification = document.createElement('div');
  notification.id = 'registerNotification';
  notification.className = `fixed top-24 right-6 bg-white border-l-4 ${
    type === 'success' ? 'border-green-500' : type === 'error' ? 'border-red-500' : 'border-blue-500'
  } rounded-lg shadow-lg p-4 z-50 transform transition-all duration-300 translate-x-full max-w-md`;
  
  notification.innerHTML = `
    <div class="flex items-center gap-3">
      <i class="fas ${
        type === 'success' ? 'fa-check-circle text-green-500' : 
        type === 'error' ? 'fa-exclamation-circle text-red-500' : 
        'fa-info-circle text-blue-500'
      } text-xl"></i>
      <p class="text-sm font-semibold text-dark flex-1">${message}</p>
      <button onclick="this.parentElement.parentElement.remove()" class="text-gray-400 hover:text-gray-600 transition">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `;
  
  document.body.appendChild(notification);
  
  // Animation hiện vào
  setTimeout(() => {
    notification.classList.remove('translate-x-full');
  }, 10);
  
  // Xóa sau 4 giây
  setTimeout(() => {
    notification.classList.add('translate-x-full');
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 4000);
}

// Thêm event listeners cho xác thực mật khẩu theo thời gian thực
document.addEventListener('DOMContentLoaded', () => {
  const passwordInput = document.getElementById('registerPassword');
  const confirmPasswordInput = document.getElementById('registerConfirmPassword');
  
  if (passwordInput) {
    passwordInput.addEventListener('input', validatePasswordMatch);
  }
  
  if (confirmPasswordInput) {
    confirmPasswordInput.addEventListener('input', validatePasswordMatch);
    confirmPasswordInput.addEventListener('blur', validatePasswordMatch);
  }
});

// Export các function để sử dụng global
window.togglePassword = togglePassword;
window.handleRegister = handleRegister;
window.validatePasswordMatch = validatePasswordMatch;

