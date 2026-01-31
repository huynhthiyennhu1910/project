// Biến lưu trữ chart instances
let chart1Instance = null;
let chart2Instance = null;
let chart3Instance = null;
let chart5Instance = null;

// Dữ liệu mẫu cho các khoảng thời gian
const timeRangeData = {
  today: {
    kpi: {
      totalBookings: 12,
      bookingChange: '+8.3%',
      peakHours: '14:00-16:00',
      peakHoursDuration: '2 giờ',
      newCustomers: 3,
      customerChange: '+12.5%',
      revenue: '₫1.2M',
      revenueChange: '+15.0%',
      rating: '4.9/5.0',
      ratingChange: '+0.2'
    },
    chart1: {
      labels: ['6h', '8h', '10h', '12h', '14h', '16h', '18h'],
      data: [2, 4, 1, 3, 5, 4, 2],
      subtitle: 'Hôm nay'
    },
    chart2: {
      data: [0.6, 0.6],
      subtitle: 'Hôm nay'
    },
    chart3: {
      data: [8, 2, 1, 1],
      subtitle: 'Hôm nay'
    },
    chart5: {
      labels: ['Tuần trước', 'Hôm nay'],
      data: [2, 3],
      subtitle: '2 ngày gần nhất'
    }
  },
  week: {
    kpi: {
      totalBookings: 89,
      bookingChange: '+12.7%',
      peakHours: '15:00-17:00',
      peakHoursDuration: '2 giờ',
      newCustomers: 18,
      customerChange: '+20.0%',
      revenue: '₫7.8M',
      revenueChange: '+18.2%',
      rating: '4.8/5.0',
      ratingChange: '+0.1'
    },
    chart1: {
      labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
      data: [82, 96, 118, 104, 125, 130, 91],
      subtitle: '7 ngày qua'
    },
    chart2: {
      data: [3.5, 4.3],
      subtitle: 'Tuần này'
    },
    chart3: {
      data: [65, 12, 8, 4],
      subtitle: 'Tuần này'
    },
    chart5: {
      labels: ['Tuần trước', 'Tuần này'],
      data: [78, 89],
      subtitle: '2 tuần gần nhất'
    }
  },
  month: {
    kpi: {
      totalBookings: 109,
      bookingChange: '+15.0%',
      peakHours: '15:00-17:00',
      peakHoursDuration: '2 giờ',
      newCustomers: 43,
      customerChange: '+25.2%',
      revenue: '₫9.5M',
      revenueChange: '+21.3%',
      rating: '4.8/5.0',
      ratingChange: '+0.1'
    },
    chart1: {
      labels: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'],
      data: [245, 280, 265, 290],
      subtitle: '4 tuần qua'
    },
    chart2: {
      data: [4.5, 5.0],
      subtitle: 'Tháng này'
    },
    chart3: {
      data: [170, 30, 13, 3],
      subtitle: 'Tháng này'
    },
    chart5: {
      labels: ['Tháng trước', 'Tháng này'],
      data: [95, 109],
      subtitle: '2 tháng gần nhất'
    }
  },
  year: {
    kpi: {
      totalBookings: 1245,
      bookingChange: '+28.5%',
      peakHours: '15:00-17:00',
      peakHoursDuration: '2 giờ',
      newCustomers: 512,
      customerChange: '+35.8%',
      revenue: '₫108.5M',
      revenueChange: '+32.1%',
      rating: '4.8/5.0',
      ratingChange: '+0.2'
    },
    chart1: {
      labels: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
      data: [95, 102, 118, 125, 135, 142, 138, 145, 152, 148, 155, 109],
      subtitle: '12 tháng qua'
    },
    chart2: {
      data: [52.5, 56.0],
      subtitle: 'Năm nay'
    },
    chart3: {
      data: [1020, 150, 65, 10],
      subtitle: 'Năm nay'
    },
    chart5: {
      labels: ['Năm trước', 'Năm nay'],
      data: [968, 1245],
      subtitle: '2 năm gần nhất'
    }
  }
};

// Hàm cập nhật KPI
function updateKPI(data) {
  document.getElementById('totalBookings').textContent = data.totalBookings;
  document.getElementById('bookingChange').innerHTML = `<i class="fas fa-arrow-up mr-1"></i>${data.bookingChange}`;
  document.getElementById('peakHours').textContent = data.peakHours;
  document.getElementById('peakHoursDuration').textContent = data.peakHoursDuration;
  document.getElementById('newCustomers').textContent = data.newCustomers;
  document.getElementById('customerChange').innerHTML = `<i class="fas fa-arrow-up mr-1"></i>${data.customerChange}`;
  document.getElementById('revenue').textContent = data.revenue;
  document.getElementById('revenueChange').innerHTML = `<i class="fas fa-arrow-up mr-1"></i>${data.revenueChange}`;
  document.getElementById('rating').textContent = data.rating;
  document.getElementById('ratingChange').innerHTML = `<i class="fas fa-arrow-up mr-1"></i>${data.ratingChange}`;
}

// Hàm cập nhật charts
function updateCharts(timeRange) {
  const data = timeRangeData[timeRange];
  
  // Cập nhật Chart 1
  if (chart1Instance) {
    chart1Instance.data.labels = data.chart1.labels;
    chart1Instance.data.datasets[0].data = data.chart1.data;
    chart1Instance.update();
    document.getElementById('chart1Subtitle').textContent = data.chart1.subtitle;
  }
  
  // Cập nhật Chart 2
  if (chart2Instance) {
    chart2Instance.data.datasets[0].data = data.chart2.data;
    chart2Instance.update();
    document.getElementById('chart2Subtitle').textContent = data.chart2.subtitle;
  }
  
  // Cập nhật Chart 3
  if (chart3Instance) {
    chart3Instance.data.datasets[0].data = data.chart3.data;
    chart3Instance.update();
    document.getElementById('chart3Subtitle').textContent = data.chart3.subtitle;
  }
  
  // Cập nhật Chart 5
  if (chart5Instance) {
    chart5Instance.data.labels = data.chart5.labels;
    chart5Instance.data.datasets[0].data = data.chart5.data;
    chart5Instance.update();
    document.getElementById('chart5Subtitle').textContent = data.chart5.subtitle;
  }
}

// Hàm cập nhật toàn bộ dashboard
function updateDashboard(timeRange) {
  const data = timeRangeData[timeRange];
  updateKPI(data.kpi);
  updateCharts(timeRange);
}

// Hàm mở modal xác nhận xuất báo cáo
function openExportModal() {
  const timeRangeSelect = document.getElementById('timeRangeSelect');
  const rangeText = timeRangeSelect.options[timeRangeSelect.selectedIndex].text;
  
  document.getElementById('exportTimeRange').textContent = rangeText;
  
  const modal = document.getElementById('exportConfirmModal');
  const modalContent = document.getElementById('exportConfirmModalContent');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  
  setTimeout(() => {
    modalContent.classList.remove('scale-95', 'opacity-0');
    modalContent.classList.add('scale-100', 'opacity-100');
  }, 10);
}

// Hàm đóng modal xác nhận
function closeExportModal() {
  const modal = document.getElementById('exportConfirmModal');
  const modalContent = document.getElementById('exportConfirmModalContent');
  modalContent.classList.remove('scale-100', 'opacity-100');
  modalContent.classList.add('scale-95', 'opacity-0');
  
  setTimeout(() => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }, 300);
}

// Hàm xác nhận và xuất báo cáo
function confirmExportReport() {
  closeExportModal();
  exportReport();
}

// Hàm xuất báo cáo
function exportReport() {
  const timeRangeSelect = document.getElementById('timeRangeSelect');
  const selectedRange = timeRangeSelect.value;
  const rangeText = timeRangeSelect.options[timeRangeSelect.selectedIndex].text;
  const data = timeRangeData[selectedRange];
  
  // Tạo nội dung CSV
  const csvContent = [
    ['BÁO CÁO DASHBOARD - ' + rangeText.toUpperCase()],
    [''],
    ['KPI'],
    ['Tổng số booking', data.kpi.totalBookings],
    ['Thay đổi booking', data.kpi.bookingChange],
    ['Khung giờ cao điểm', data.kpi.peakHours],
    ['Khách hàng mới', data.kpi.newCustomers],
    ['Thay đổi khách hàng', data.kpi.customerChange],
    ['Doanh thu (Commission)', data.kpi.revenue],
    ['Thay đổi doanh thu', data.kpi.revenueChange],
    ['Rating trung bình', data.kpi.rating],
    ['Thay đổi rating', data.kpi.ratingChange],
    [''],
    ['Dữ liệu Chart 1 - Đơn đặt dịch vụ'],
    ['Nhãn', ...data.chart1.labels],
    ['Dữ liệu', ...data.chart1.data],
    [''],
    ['Dữ liệu Chart 2 - Doanh thu theo dịch vụ'],
    ['Spa', data.chart2.data[0] + ' triệu ₫'],
    ['Thăm khám', data.chart2.data[1] + ' triệu ₫'],
    [''],
    ['Dữ liệu Chart 3 - Trạng thái đơn'],
    ['Hoàn thành', data.chart3.data[0]],
    ['Đang xử lý', data.chart3.data[1]],
    ['Chờ xác nhận', data.chart3.data[2]],
    ['Đã hủy', data.chart3.data[3]],
    [''],
    ['Dữ liệu Chart 5 - Khách hàng mới'],
    ['Nhãn', ...data.chart5.labels],
    ['Dữ liệu', ...data.chart5.data],
    [''],
    ['Ngày xuất báo cáo', new Date().toLocaleString('vi-VN')]
  ].map(row => row.join(',')).join('\n');
  
  // Tạo file và download
  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `bao-cao-dashboard-${rangeText.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Hiển thị thông báo
  showNotification('Đã xuất báo cáo thành công!', 'success');
}

// Hàm hiển thị thông báo
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `fixed top-24 right-6 z-50 bg-white rounded-2xl shadow-xl border-l-4 ${
    type === 'success' ? 'border-green-500' : 'border-red-500'
  } p-4 flex items-center gap-3 animate-slide-in`;
  notification.innerHTML = `
    <div class="w-10 h-10 rounded-full ${type === 'success' ? 'bg-green-100' : 'bg-red-100'} flex items-center justify-center">
      <i class="fas ${type === 'success' ? 'fa-check' : 'fa-times'} ${type === 'success' ? 'text-green-600' : 'text-red-600'}"></i>
    </div>
    <div>
      <p class="font-semibold text-dark">${message}</p>
    </div>
  `;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Đợi DOM load xong mới khởi tạo charts
    document.addEventListener('DOMContentLoaded', function() {
      
      // Chart 1: Booking theo thời gian (Line Chart)
      const ctx1 = document.getElementById('chart1');
      if (ctx1) {
        chart1Instance = new Chart(ctx1, {
          type: 'line',
          data: {
            labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
            datasets: [{
              label: 'Số lượt booking',
              data: [82, 96, 118, 104, 125, 130, 91],
              borderColor: '#D97706',
              backgroundColor: 'rgba(217, 119, 6, 0.1)',
              tension: 0.4,
              fill: true,
              pointBackgroundColor: '#D97706',
              pointBorderColor: '#fff',
              pointBorderWidth: 2,
              pointRadius: 4
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: true,
                position: 'bottom',
                labels: {
                  font: { family: 'Plus Jakarta Sans', size: 12 },
                  padding: 15
                }
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                grid: { color: 'rgba(0, 0, 0, 0.05)' }
              },
              x: {
                grid: { display: false }
              }
            }
          }
        });
      }

      // Chart 2: Doanh thu theo dịch vụ (Bar Chart)
      const ctx2 = document.getElementById('chart2');
      if (ctx2) {
        chart2Instance = new Chart(ctx2, {
          type: 'bar',
          data: {
            labels: ['Spa', 'Thăm khám'],
            datasets: [{
              label: 'Doanh thu (triệu ₫)',
              data: [4.5, 5.0],
              backgroundColor: ['#D97706', '#059669'],
              borderRadius: 8,
              borderWidth: 0
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: true,
                position: 'bottom',
                labels: {
                  font: { family: 'Plus Jakarta Sans', size: 12 },
                  padding: 15
                }
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                grid: { color: 'rgba(0, 0, 0, 0.05)' }
              },
              x: {
                grid: { display: false }
              }
            }
          }
        });
      }

      // Chart 3: Trạng thái đơn (Doughnut Chart)
      const ctx3 = document.getElementById('chart3');
      if (ctx3) {
        chart3Instance = new Chart(ctx3, {
          type: 'doughnut',
          data: {
            labels: ['Hoàn thành', 'Đang xử lý', 'Chờ xác nhận', 'Đã hủy'],
            datasets: [{
              data: [170, 30, 13, 3],
              backgroundColor: ['#059669', '#3B82F6', '#F59E0B', '#EF4444'],
              borderWidth: 0
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: 'right',
                labels: {
                  font: { family: 'Plus Jakarta Sans', size: 12 },
                  padding: 15
                }
              }
            }
          }
        });
      }

      // Chart 4: Khách hàng mới theo tháng (Line/Area Chart)
      const ctx5 = document.getElementById('chart5');
      if (ctx5) {
        chart5Instance = new Chart(ctx5, {
          type: 'line',
          data: {
            labels: ['Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12', 'Tháng 1'],
            datasets: [{
              label: 'Khách hàng mới',
              data: [6, 8, 18, 15, 10, 6],
              borderColor: '#EC4899',
              backgroundColor: 'rgba(236, 72, 153, 0.1)',
              fill: true,
              tension: 0.4,
              borderWidth: 3,
              pointRadius: 5,
              pointBackgroundColor: '#EC4899',
              pointBorderColor: '#fff',
              pointBorderWidth: 2,
              pointHoverRadius: 7
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: true,
                position: 'bottom',
                labels: {
                  font: { family: 'Plus Jakarta Sans', size: 12 },
                  padding: 15
                }
              },
              tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                padding: 12,
                titleFont: { family: 'Plus Jakarta Sans', size: 14 },
                bodyFont: { family: 'Plus Jakarta Sans', size: 13 },
                borderColor: '#EC4899',
                borderWidth: 1
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                grid: { color: 'rgba(0, 0, 0, 0.05)' },
                ticks: {
                  font: { family: 'Plus Jakarta Sans' }
                }
              },
              x: {
                grid: { display: false },
                ticks: {
                  font: { family: 'Plus Jakarta Sans' }
                }
              }
            }
          }
        });
      }
      
      // Thêm event listener cho dropdown chọn thời gian
      const timeRangeSelect = document.getElementById('timeRangeSelect');
      if (timeRangeSelect) {
        timeRangeSelect.addEventListener('change', function() {
          updateDashboard(this.value);
        });
      }
      
    });