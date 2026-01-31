// ===== CHRISTMAS THEME UTILITIES =====
// Performance-optimized Christmas effects

/* 
 * Class quản lý theme Giáng Sinh cho website
 * Tự động phát hiện thiết bị và điều chỉnh hiệu suất
 * Thêm các hiệu ứng trang trí Giáng Sinh (sparkles, buttons, glow effects)
 */
class ChristmasTheme {
  constructor() {
    this.isActive = true;
    this.performanceMode = this.detectPerformanceMode();
    this.init();
  }

  /* Phát hiện thiết bị có khả năng xử lý animation hay không */
  detectPerformanceMode() {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isLowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    return isMobile || isLowEnd || prefersReducedMotion;
  }

  /* Khởi tạo theme - chọn chế độ tĩnh hoặc đầy đủ animation */
  init() {
    if (this.performanceMode) {
      console.log('Christmas theme: Performance mode enabled');
      this.enableStaticDecorations();
    } else {
      this.enableFullAnimations();
    }
    
    this.addEventListeners();
  }

  /* Bật trang trí tĩnh cho thiết bị yếu (không có animation) */
  enableStaticDecorations() {
    document.documentElement.style.setProperty('--christmas-animation-duration', '0s');
    
    const cards = document.querySelectorAll('.card, .service-card, .store-card');
    cards.forEach(card => {
      card.style.borderLeft = '3px solid #dc2626';
    });
  }

  /* Bật đầy đủ animation cho thiết bị mạnh */
  enableFullAnimations() {
    this.addChristmasSparkles();
    this.enhanceButtons();
    this.addHoverEffects();
  }

  /* Thêm hiệu ứng sparkle (lấp lánh) cho các card */
  addChristmasSparkles() {
    const cards = document.querySelectorAll('.card, .service-card');
    cards.forEach(card => {
      if (!card.classList.contains('christmas-sparkle')) {
        card.classList.add('christmas-sparkle');
      }
    });
  }

  /* Thêm style Giáng Sinh cho các button */
  enhanceButtons() {
    const buttons = document.querySelectorAll('.bg-brand, .bg-dark');
    buttons.forEach(btn => {
      if (!btn.classList.contains('christmas-btn')) {
        btn.classList.add('christmas-btn');
      }
    });
  }

  /* Thêm hiệu ứng glow khi hover vào các phần quan trọng */
  addHoverEffects() {
    const importantElements = document.querySelectorAll('.hero-section, .promo-section');
    importantElements.forEach(el => {
      el.addEventListener('mouseenter', this.addChristmasGlow);
      el.addEventListener('mouseleave', this.removeChristmasGlow);
    });
  }

  addChristmasGlow(event) {
    if (!this.performanceMode) {
      event.target.style.boxShadow = '0 0 30px rgba(220, 38, 38, 0.3)';
    }
  }

  removeChristmasGlow(event) {
    event.target.style.boxShadow = '';
  }

  /* Thêm event listeners để tối ưu hiệu suất */
  addEventListeners() {
    // Tạm dừng animation khi tab không hiển thị
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pauseAnimations();
      } else {
        this.resumeAnimations();
      }
    });

    // Điều chỉnh lại khi thay đổi kích thước cửa sổ
    window.addEventListener('resize', this.debounce(() => {
      this.performanceMode = this.detectPerformanceMode();
      this.init();
    }, 250));
  }

  /* Tạm dừng tất cả animation */
  pauseAnimations() {
    document.documentElement.style.setProperty('--christmas-animation-play-state', 'paused');
  }

  /* Tiếp tục animation */
  resumeAnimations() {
    document.documentElement.style.setProperty('--christmas-animation-play-state', 'running');
  }

  /* Hàm debounce để tối ưu sự kiện resize */
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  /* Bật/tắt theme Giáng Sinh */
  toggle() {
    this.isActive = !this.isActive;
    if (this.isActive) {
      document.body.classList.add('christmas-theme');
      this.init();
    } else {
      document.body.classList.remove('christmas-theme');
      this.cleanup();
    }
  }

  /* Xóa tất cả hiệu ứng Giáng Sinh */
  cleanup() {
    const elements = document.querySelectorAll('.christmas-sparkle, .christmas-btn, .christmas-glow');
    elements.forEach(el => {
      el.classList.remove('christmas-sparkle', 'christmas-btn', 'christmas-glow');
    });
  }
}

// Khởi tạo theme khi DOM sẵn sàng
document.addEventListener('DOMContentLoaded', () => {
  window.christmasTheme = new ChristmasTheme();
});

// Export class để sử dụng global
window.ChristmasTheme = ChristmasTheme;