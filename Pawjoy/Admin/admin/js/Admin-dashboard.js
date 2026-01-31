// Đợi DOM load xong mới khởi tạo charts
    document.addEventListener('DOMContentLoaded', function() {
      
      // Chart 1: Booking theo thời gian (Line Chart)
      const ctx1 = document.getElementById('chart1');
      if (ctx1) {
        new Chart(ctx1, {
          type: 'line',
          data: {
            labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
            datasets: [{
              label: 'Số lượt booking',
              data: [320, 385, 420, 398, 450, 520, 380],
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
        new Chart(ctx2, {
          type: 'bar',
          data: {
            labels: ['Spa', 'Thăm khám'],
            datasets: [{
              label: 'Doanh thu (triệu ₫)',
              data: [28.5, 15.2],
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
        new Chart(ctx3, {
          type: 'doughnut',
          data: {
            labels: ['Hoàn thành', 'Đang xử lý', 'Chờ xác nhận', 'Đã hủy'],
            datasets: [{
              data: [65, 20, 10, 5],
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

      // Chart 4: Top 5 Shop (Horizontal Bar)
      const ctx4 = document.getElementById('chart4');
      if (ctx4) {
        new Chart(ctx4, {
          type: 'bar',
          data: {
            labels: ['Pet Wow', 'GẤU SPA THÚ CƯNG', '2VET', 'Tiệm nhà Sâu', 'Lumi Pet Shop'],
            datasets: [{
              label: 'Số đơn',
              data: [245, 167, 198, 289, 223],
              backgroundColor: '#D97706',
              borderRadius: 8,
              borderWidth: 0
            }]
          },
          options: {
            indexAxis: 'y',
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
              x: {
                beginAtZero: true,
                grid: { color: 'rgba(0, 0, 0, 0.05)' }
              },
              y: {
                grid: { display: false }
              }
            }
          }
        });
      }

      // Chart 5: Khách hàng mới theo tháng (Line/Area Chart)
      const ctx5 = document.getElementById('chart5');
      if (ctx5) {
        new Chart(ctx5, {
          type: 'line',
          data: {
            labels: ['Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12', 'Tháng 1'],
            datasets: [{
              label: 'Khách hàng mới',
              data: [320, 380, 425, 468, 512, 567],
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
    });

// Dashboard Data - Đồng bộ với Admin-finance
const dashboardStats = {
  currentMonth: {
    commission: 2996000,  // 2.996 triệu ≈ ₫3.0M
    partners: 11
  },
  previousMonth: {
    commission: 2500000,  // 2.5 triệu
    partners: 4
  }
};

// Format currency
function formatCurrency(amount) {
  if (amount >= 1000000000) {
    return `₫${(amount / 1000000000).toFixed(2)}B`;
  } else if (amount >= 1000000) {
    return `₫${(amount / 1000000).toFixed(1)}M`;
  } else if (amount >= 1000) {
    return `₫${(amount / 1000).toFixed(0)}K`;
  }
  return `₫${amount.toLocaleString('vi-VN')}`;
}

// Calculate percentage change
function calculateChange(current, previous) {
  if (previous === 0) return { value: 0, isPositive: true };
  const change = ((current - previous) / previous) * 100;
  return {
    value: Math.abs(change).toFixed(1),
    isPositive: change >= 0
  };
}

// Update Dashboard Stats
function updateDashboardStats() {
  const stats = dashboardStats.currentMonth;
  const prevStats = dashboardStats.previousMonth;
  
  // Commission
  const commissionChange = calculateChange(stats.commission, prevStats.commission);
  document.getElementById('dashboardCommission').textContent = formatCurrency(stats.commission);
  document.getElementById('dashboardCommissionChange').innerHTML = 
    `<i class="fas fa-arrow-${commissionChange.isPositive ? 'up' : 'down'} mr-1"></i>${commissionChange.isPositive ? '+' : '-'}${commissionChange.value}%`;
  document.getElementById('dashboardCommissionChange').className = `text-sm font-semibold ${commissionChange.isPositive ? 'text-green-600' : 'text-red-600'}`;
  
  // Partners
  const partnersChange = calculateChange(stats.partners, prevStats.partners);
  document.getElementById('totalPartners').textContent = stats.partners;
}

// Filter Dashboard by Date Range
function filterDashboardByDateRange() {
  const dateRange = document.getElementById('dateRangeFilter').value;
  
  // Có thể thêm logic lọc dữ liệu theo khoảng thời gian ở đây
  // Hiện tại chỉ cập nhật UI để người dùng biết đã chọn khoảng thời gian
  console.log('Filtering dashboard by date range:', dateRange);
  
  // Có thể reload charts hoặc cập nhật dữ liệu theo dateRange
  // Tạm thời chỉ log để biết đã chọn
}

// Export Dashboard Report
function exportDashboardReport() {
  const dateRange = document.getElementById('dateRangeFilter').value;
  const dateRangeText = {
    'today': 'Hôm nay',
    'week': 'Tuần này',
    'month': 'Tháng này',
    'year': 'Năm nay'
  }[dateRange] || 'Tháng này';
  
  // Hiển thị modal xác nhận
  showExportReportConfirmModal(dateRangeText);
}

// Show Export Report Confirm Modal
function showExportReportConfirmModal(dateRangeText) {
  const content = `
    <div class="text-center">
      <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-brand/10 flex items-center justify-center">
        <i class="fas fa-file-download text-brand text-3xl"></i>
      </div>
      <h4 class="text-lg font-bold text-dark mb-2">Xác nhận xuất báo cáo</h4>
      <p class="text-gray-600 mb-6">
        Bạn có muốn xuất báo cáo dashboard cho khoảng thời gian <strong>${dateRangeText}</strong> không?
      </p>
      <div class="flex gap-3">
        <button onclick="hideExportReportConfirmModal()"
          class="btn-cancel flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold">
          <i class="fas fa-times mr-2"></i>Không
        </button>
        <button onclick="confirmExportDashboardReport()"
          class="flex-1 px-6 py-3 bg-brand text-white rounded-xl font-bold hover:bg-brandDark transition">
          <i class="fas fa-check mr-2"></i>Có
        </button>
      </div>
    </div>
  `;
  
  document.getElementById('exportReportConfirmContent').innerHTML = content;
  document.getElementById('exportReportConfirmModal').classList.remove('hidden');
  document.getElementById('exportReportConfirmModal').classList.add('flex');
}

// Hide Export Report Confirm Modal
function hideExportReportConfirmModal() {
  document.getElementById('exportReportConfirmModal').classList.add('hidden');
  document.getElementById('exportReportConfirmModal').classList.remove('flex');
}

// Confirm Export Dashboard Report
function confirmExportDashboardReport() {
  const dateRange = document.getElementById('dateRangeFilter').value;
  const dateRangeText = {
    'today': 'Hôm nay',
    'week': 'Tuần này',
    'month': 'Tháng này',
    'year': 'Năm nay'
  }[dateRange] || 'Tháng này';
  
  const stats = dashboardStats.currentMonth;
  
  // Tạo nội dung CSV
  let csvContent = '\uFEFF'; // UTF-8 BOM để hiển thị tiếng Việt đúng
  
  // Header
  csvContent += `BÁO CÁO DASHBOARD PAWJOY - ${dateRangeText}\n`;
  csvContent += `Ngày xuất: ${new Date().toLocaleDateString('vi-VN')}\n\n`;
  
  // Tổng quan
  csvContent += `=== TỔNG QUAN ===\n`;
  csvContent += `Tổng số booking,2,847\n`;
  csvContent += `Khung giờ cao điểm,14:00-17:00\n`;
  csvContent += `Cửa hàng đối tác,${stats.partners}\n`;
  csvContent += `Khách hàng mới,1,234\n`;
  csvContent += `Doanh thu (Commission),${formatCurrency(stats.commission).replace('₫', '').replace('M', ' triệu').replace('K', ' nghìn')}\n`;
  csvContent += `Rating trung bình,4.8/5.0\n\n`;
  
  // Tạo file và download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `PawJoy_Dashboard_Report_${dateRangeText}_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Hiển thị modal thành công
  hideExportReportConfirmModal();
  showExportReportSuccessModal();
}

// Show Export Report Success Modal
function showExportReportSuccessModal() {
  const content = `
    <div class="text-center">
      <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
        <i class="fas fa-check-circle text-green-600 text-3xl"></i>
      </div>
      <h4 class="text-lg font-bold text-dark mb-2">Xuất báo cáo thành công!</h4>
      <p class="text-gray-600 mb-6">
        Báo cáo dashboard đã được tải xuống thành công.
      </p>
      <button onclick="hideExportReportSuccessModal()"
        class="px-6 py-3 bg-brand text-white rounded-xl font-bold hover:bg-brandDark transition">
        <i class="fas fa-check mr-2"></i>Đóng
      </button>
    </div>
  `;
  
  document.getElementById('exportReportSuccessContent').innerHTML = content;
  document.getElementById('exportReportSuccessModal').classList.remove('hidden');
  document.getElementById('exportReportSuccessModal').classList.add('flex');
}

// Hide Export Report Success Modal
function hideExportReportSuccessModal() {
  document.getElementById('exportReportSuccessModal').classList.add('hidden');
  document.getElementById('exportReportSuccessModal').classList.remove('flex');
}

// Initialize dashboard stats on load
document.addEventListener('DOMContentLoaded', function() {
  updateDashboardStats();
});