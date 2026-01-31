// Xử lý đăng nhập trang Login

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
 * Xử lý submit form đăng nhập
 */
function handleLogin(event) {
  event.preventDefault();

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const rememberMe = document.getElementById('rememberMe').checked;

  // Kiểm tra dữ liệu đầu vào
  if (!email || !password) {
    showNotification('Vui lòng điền đầy đủ thông tin!', 'error');
    return;
  }

  // Disable nút submit và hiển thị trạng thái loading
  const submitButton = event.target.querySelector('button[type="submit"]');
  const originalText = submitButton.innerHTML;
  submitButton.disabled = true;
  submitButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Đang xử lý...';

  // Mô phỏng API call (trong thực tế sẽ gọi API thật)
  setTimeout(() => {
    // Lấy dữ liệu user từ localStorage
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    
    // Kiểm tra email và password (trong thực tế sẽ verify với server)
    const storedEmail = userData.email || '';
    const storedPassword = userData.password || '';

    // Xác thực đăng nhập
    if (email === storedEmail && password === storedPassword && storedEmail && storedPassword) {
      // Đăng nhập thành công - lưu trạng thái
      const loginData = {
        email: email,
        isLoggedIn: true,
        loginTime: new Date().toISOString()
      };
      
      // Lưu vào localStorage (nhớ đăng nhập) hoặc sessionStorage (không nhớ)
      if (rememberMe) {
        localStorage.setItem('loginData', JSON.stringify(loginData));
      } else {
        sessionStorage.setItem('loginData', JSON.stringify(loginData));
      }

      showNotification('Đăng nhập thành công!', 'success');
      
      // Chuyển hướng đến trang tài khoản
      setTimeout(() => {
        window.location.href = 'my-account.html';
      }, 1000);
    } else {
      // Đăng nhập thất bại
      showNotification('Email hoặc mật khẩu không chính xác!', 'error');
      submitButton.disabled = false;
      submitButton.innerHTML = originalText;
    }
  }, 1500);
}

/**
 * Hiển thị thông báo
 */
function showNotification(message, type = 'info') {
  // Xóa thông báo cũ nếu có
  const existing = document.getElementById('loginNotification');
  if (existing) existing.remove();

  // Tạo element thông báo mới
  const notification = document.createElement('div');
  notification.id = 'loginNotification';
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
  
  // Tự động ẩn sau 4 giây
  setTimeout(() => {
    notification.classList.add('translate-x-full');
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 4000);
}

// Export functions để sử dụng global
window.togglePassword = togglePassword;
window.handleLogin = handleLogin;