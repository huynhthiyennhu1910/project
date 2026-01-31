/**
 * Booking Dropdown Handler
 * Xử lý dropdown giỏ hàng booking và lưu dữ liệu vào localStorage
 */

/**
 * Load stores data từ JSON (nếu chưa có)
 */
let storesDataCache = null;

async function loadStoresDataForDropdown() {
  if (storesDataCache) return storesDataCache;
  
  try {
    // Xác định đường dẫn tương đối
    let path = '../../data/stores.json';
    const currentPath = window.location.pathname;
    if (currentPath.includes('/templates/pages/')) {
      path = '../../data/stores.json';
    } else if (currentPath.includes('/templates/')) {
      path = '../data/stores.json';
    } else {
      path = 'data/stores.json';
    }
    
    const response = await fetch(path);
    storesDataCache = await response.json();
    return storesDataCache;
  } catch (error) {
    console.error('Error loading stores data:', error);
    return null;
  }
}

/**
 * Lưu dữ liệu đơn hàng vào localStorage và chuyển đến trang booking-pending
 * Lấy dữ liệu TRỰC TIẾP từ DOM trong dropdown
 */
async function proceedToPayment() {
  try {
    const dropdown = document.getElementById('calendarDropdownMenu');
    if (!dropdown) {
      console.error('Dropdown not found');
      return;
    }
    
    // BƯỚC 1: Thu thập dữ liệu từ DOM trong dropdown
    
    // 1. Lấy tên Shop
    const shopNameEl = dropdown.querySelector('h4.font-bold.text-dark.text-sm');
    const shopName = shopNameEl ? shopNameEl.textContent.trim() : '';
    
    // 2. Lấy địa chỉ shop (nếu có)
    const shopAddressEl = dropdown.querySelector('p.text-xs.text-gray-500');
    const shopAddress = shopAddressEl ? shopAddressEl.textContent.trim() : '';
    
    // 3. Lấy logo shop (nếu có)
    const shopLogoEl = dropdown.querySelector('img');
    const shopLogo = shopLogoEl ? shopLogoEl.src : '';
    
    // 4. Lấy danh sách dịch vụ từ DOM
    const services = [];
    const serviceItems = dropdown.querySelectorAll('.space-y-3 > div, .space-y-3 > .flex.items-start');
    
    serviceItems.forEach((item) => {
      // Tìm tên dịch vụ
      const nameEl = item.querySelector('p.font-semibold.text-dark');
      const name = nameEl ? nameEl.textContent.trim() : '';
      
      // Tìm giá tiền (format: "170.000 VNĐ")
      const priceEl = item.querySelector('p.text-xs.font-bold.text-brand, span.font-serif');
      let priceText = '';
      if (priceEl) {
        priceText = priceEl.textContent.trim();
      } else {
        // Thử tìm trong các thẻ p khác
        const allP = item.querySelectorAll('p');
        for (const p of allP) {
          if (p.textContent.includes('VNĐ') || p.textContent.includes('VNĐ')) {
            priceText = p.textContent.trim();
            break;
          }
        }
      }
      
      // Parse giá tiền (loại bỏ "VNĐ" và dấu chấm, sau đó chuyển thành số)
      const price = priceText ? parseInt(priceText.replace(/[^\d]/g, '')) : 0;
      
      // Tìm thời lượng (nếu có)
      const durationEl = item.querySelector('p.text-xs.text-gray-500:not(.font-bold)');
      const duration = durationEl ? durationEl.textContent.trim() : '';
      
      if (name && price > 0) {
        services.push({
          name: name,
          price: price,
          quantity: 1, // Mặc định là 1
          duration: duration
        });
      }
    });
    
    // 5. Lấy tổng tạm tính
    const totalEl = dropdown.querySelector('span.font-serif.font-bold.text-brand');
    let totalAmount = 0;
    if (totalEl) {
      const totalText = totalEl.textContent.trim();
      totalAmount = totalText ? parseInt(totalText.replace(/[^\d]/g, '')) : 0;
    }
    
    // Kiểm tra dữ liệu hợp lệ
    if (!shopName || services.length === 0) {
      if (typeof showAlertModal === 'function') {
        showAlertModal('Không thể lấy dữ liệu đơn hàng. Vui lòng thử lại.', 'error', 'Thông báo');
      } else {
        alert('Không thể lấy dữ liệu đơn hàng. Vui lòng thử lại.');
      }
      return;
    }
    
    // Tạo object dữ liệu đơn hàng
    const bookingData = {
      shopName: shopName,
      shopAddress: shopAddress,
      shopLogo: shopLogo,
      services: services,
      totalAmount: totalAmount,
      timestamp: new Date().toISOString()
    };
    
    console.log('Dữ liệu đơn hàng lấy từ DOM:', bookingData);
    
    // BƯỚC 2: Lưu vào localStorage
    localStorage.setItem('booking_data', JSON.stringify(bookingData));
    
    // BƯỚC 3: Chuyển hướng đến trang booking-pending
    const currentPath = window.location.pathname;
    let redirectPath;
    
    if (currentPath.includes('/templates/pages/')) {
      redirectPath = 'booking-pending.html';
    } else if (currentPath.includes('/templates/')) {
      redirectPath = 'pages/booking-pending.html';
    } else if (currentPath.endsWith('/') || currentPath.endsWith('/index.html') || currentPath.endsWith('.html')) {
      redirectPath = 'templates/pages/booking-pending.html';
    } else {
      redirectPath = 'templates/pages/booking-pending.html';
    }
    
    window.location.href = redirectPath;
    
  } catch (error) {
    console.error('Error saving booking data:', error);
    if (typeof showAlertModal === 'function') {
      showAlertModal('Có lỗi xảy ra khi lưu dữ liệu đơn hàng. Vui lòng thử lại.', 'error', 'Lỗi');
    } else {
      alert('Có lỗi xảy ra khi lưu dữ liệu đơn hàng. Vui lòng thử lại.');
    }
  }
}

// Export function to global scope
if (typeof window !== 'undefined') {
  window.proceedToPayment = proceedToPayment;
}
