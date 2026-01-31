let currentView = 'grid';

// Dữ liệu 11 đối tác từ stores.html
const partnersData = [
  {
    id: 1,
    name: "Pet Wow",
    type: "Spa",
    address: "294 Lê Quang Định, Phường 11, Bình Thạnh, Hồ Chí Minh",
    phone: "0901234567",
    email: "petwow@gmail.com",
    rating: 4.8,
    orders: 245,
    revenue: "125.5M",
    completion: 98,
    status: "active",
    image: "https://i.pinimg.com/1200x/7d/f8/a0/7df8a08453e5693180b175d3fab741f9.jpg",
    services: ["Spa"],
    priceRange: "40.000 VNĐ - 400.000 VNĐ",
    description: "Chuyên spa cho thú cưng với đội ngũ chuyên nghiệp",
    openTime: "8:00 - 20:00",
    website: "pet-wow-detail.html",
    detailedServices: {
      "Spa": [
        { name: "Tắm sấy", price: "170.000 VNĐ" },
        { name: "Tắm vệ sinh", price: "220.000 VNĐ" },
        { name: "Tắm cạo", price: "350.000 VNĐ" },
        { name: "Tắm vệ sinh cắt tỉa", price: "380.000 VNĐ" },
        { name: "Cắt mài móng", price: "40.000 VNĐ" },
        { name: "Vệ sinh, nhổ lông tai", price: "40.000 VNĐ" },
        { name: "Nhuộm", price: "400.000 VNĐ" }
      ]
    }
  },

  {
    id: 2,
    name: "2VET",
    type: "Spa & Thăm khám",
    address: "128 Chu Văn An, Bình Thạnh, Hồ Chí Minh",
    phone: "0903456789",
    email: "2vet@gmail.com",
    rating: 4.7,
    orders: 198,
    revenue: "142.8M",
    completion: 97,
    status: "active",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?q=80&w=600",
    services: ["Spa", "Thăm khám"],
    priceRange: "49.000 VNĐ - 899.000 VNĐ",
    description: "Dịch vụ spa và chăm sóc sức khỏe toàn diện cho thú cưng",
    openTime: "8:00 - 21:00",
    website: "https://2vet.vn/thu-y-binh-thanh-uy-tin/",
    detailedServices: {
      "Spa": [
        { name: "Tắm sấy", price: "120.000 VNĐ" },
        { name: "Tắm vệ sinh", price: "200.000 VNĐ" },
        { name: "Tắm cạo", price: "329.000 VNĐ" },
        { name: "Tắm vệ sinh cắt tỉa", price: "299.000 VNĐ" },
        { name: "Cắt mài móng", price: "39.000 VNĐ" },
        { name: "Vệ sinh, nhổ lông tai", price: "30.000 VNĐ" },
        { name: "Nhuộm", price: "429.000 VNĐ" }
      ],
      "Thăm khám": [
        { name: "Khám bệnh cơ bản", price: "159.000 VNĐ" },
        { name: "Gói khám sức khoẻ tổng quát", price: "899.000 VNĐ" },
        { name: "Triệt sản mèo đực", price: "299.000 VNĐ" },
        { name: "Triệt sản mèo cái", price: "499.000 VNĐ" },
        { name: "Triệt sản chó đực", price: "799.000 VNĐ" },
        { name: "Triệt sản chó cái", price: "719.000 VNĐ" },
        { name: "Xét nghiệm máu cơ bản", price: "299.000 VNĐ" },
        { name: "Siêu âm bụng", price: "230.000 VNĐ" },
        { name: "Cạo vôi răng", price: "499.000 VNĐ" },
        { name: "Test nhanh bệnh truyền nhiễm", price: "300.000 VNĐ" }
      ]
    }
  },
  {
    id: 3,
    name: "GẤU SPA THÚ CƯNG",
    type: "Spa",
    address: "290 Lý Thái Tổ, Phường 1, Quận 3, Thành phố Hồ Chí Minh",
    phone: "0904567890",
    email: "gauspa@gmail.com",
    rating: 4.6,
    orders: 167,
    revenue: "98.5M",
    completion: 96,
    status: "active",
    image: "https://i.pinimg.com/736x/00/4d/26/004d260c5c2ef5b01ff9faea1542ae17.jpg",
    services: ["Spa"],
    priceRange: "39.000 VNĐ - 399.000 VNĐ",
    description: "Spa thú cưng với không gian thoải mái và dịch vụ chất lượng",
    openTime: "9:00 - 19:00",
    website: "https://share.google/yspjafbHeT0ybzVjN",
    detailedServices: {
      "Spa": [
        { name: "Tắm sấy", price: "100.000 VNĐ" },
        { name: "Tắm vệ sinh", price: "219.000 VNĐ" },
        { name: "Tắm cạo", price: "349.000 VNĐ" },
        { name: "Tắm vệ sinh cắt tỉa", price: "319.000 VNĐ" },
        { name: "Cắt mài móng", price: "39.000 VNĐ" },
        { name: "Vệ sinh, nhổ lông tai", price: "39.000 VNĐ" },
        { name: "Nhuộm", price: "399.000 VNĐ" }
      ]
    }
  },
  {
    id: 4,
    name: "PAO PET",
    type: "Spa",
    address: "10 Bàu Cát 1, Phường 14, Quận Tân Bình, TPHCM",
    phone: "0905678901",
    email: "paopet@gmail.com",
    rating: 4.5,
    orders: 145,
    revenue: "87.3M",
    completion: 95,
    status: "active",
    image: "https://i.pinimg.com/736x/4a/c7/51/4ac751877f038753f4bee1734fa2770f.jpg",
    services: ["Spa"],
    priceRange: "40.000 VNĐ - 420.000 VNĐ",
    description: "Dịch vụ spa giá cả hợp lý, chất lượng tốt",
    openTime: "8:30 - 20:00",
    website: "https://www.facebook.com/PaoPet.Tanbinh/",
    detailedServices: {
      "Spa": [
        { name: "Tắm sấy", price: "99.000 VNĐ" },
        { name: "Tắm vệ sinh", price: "239.000 VNĐ" },
        { name: "Tắm cạo", price: "350.000 VNĐ" },
        { name: "Tắm vệ sinh cắt tỉa", price: "339.000 VNĐ" },
        { name: "Cắt mài móng", price: "40.000 VNĐ" },
        { name: "Vệ sinh, nhổ lông tai", price: "45.000 VNĐ" },
        { name: "Nhuộm", price: "420.000 VNĐ" }
      ]
    }
  },
  {
    id: 5,
    name: "Lumi Pet Shop",
    type: "Spa",
    address: "27 Võ Trường Toản, Phường 2, Bình Thạnh, Thành phố Hồ Chí Minh",
    phone: "0906789012",
    email: "lumipet@gmail.com",
    rating: 4.8,
    orders: 223,
    revenue: "115.7M",
    completion: 98,
    status: "active",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?q=80&w=600",
    services: ["Spa"],
    priceRange: "79.000 VNĐ - 450.000 VNĐ",
    description: "Pet shop kết hợp spa, đầy đủ tiện nghi",
    openTime: "8:00 - 20:00",
    website: "https://share.google/ZqneYMeeuSNZidjH9",
    detailedServices: {
      "Spa": [
        { name: "Gói tắm sấy cơ bản", price: "79.000 VNĐ" },
        { name: "Tắm vệ sinh", price: "200.000 VNĐ" },
        { name: "Tắm cạo", price: "350.000 VNĐ" },
        { name: "Tắm vệ sinh cắt tỉa", price: "379.000 VNĐ" },
        { name: "Nhuộm", price: "450.000 VNĐ" }
      ]
    }
  },
  {
    id: 6,
    name: "Tiệm nhà Sâu",
    type: "Spa",
    address: "330/12 Đ. Phan Đình Phùng, Phường 1, Phú Nhuận, Thành phố Hồ Chí Minh",
    phone: "0907890123",
    email: "nhasau@gmail.com",
    rating: 4.9,
    orders: 289,
    revenue: "156.2M",
    completion: 99,
    status: "active",
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=600",
    services: ["Spa"],
    priceRange: "50.000 VNĐ - 450.000 VNĐ",
    description: "Tiệm spa uy tín, được nhiều khách hàng tin tưởng",
    openTime: "8:00 - 19:00",
    website: "https://share.google/uWGzHGeuREaLaXjGx",
    detailedServices: {
      "Spa": [
        { name: "Tắm sấy", price: "100.000 VNĐ" },
        { name: "Tắm vệ sinh", price: "250.000 VNĐ" },
        { name: "Tắm cạo", price: "300.000 VNĐ" },
        { name: "Tắm vệ sinh cắt tỉa", price: "359.000 VNĐ" },
        { name: "Cắt mài móng", price: "50.000 VNĐ" },
        { name: "Vệ sinh, nhổ lông tai", price: "50.000 VNĐ" },
        { name: "Nhuộm", price: "450.000 VNĐ" }
      ]
    }
  },
  {
    id: 7,
    name: "PetGrocer",
    type: "Spa",
    address: "9 Số 3, Hiệp Bình Chánh, Thủ Đức, Thành phố Hồ Chí Minh",
    phone: "0908901234",
    email: "petgrocer@gmail.com",
    rating: 4.7,
    orders: 178,
    revenue: "102.4M",
    completion: 96,
    status: "active",
    image: "https://images.unsplash.com/photo-1551717743-49959800b1f6?q=80&w=600",
    services: ["Spa"],
    priceRange: "90.000 VNĐ - 239.000 VNĐ",
    description: "Dịch vụ chăm sóc thú cưng chuyên nghiệp tại Thủ Đức",
    openTime: "9:00 - 20:00",
    website: "https://share.google/B1Y5UXuU3WqN5iTrr",
    detailedServices: {
      "Spa": [
        { name: "Tắm sấy", price: "100.000 VNĐ" },
        { name: "Tắm vệ sinh", price: "200.000 VNĐ" },
        { name: "Tắm cạo", price: "239.000 VNĐ" },
        { name: "Vệ sinh, nhổ lông tai, cắt mài móng", price: "90.000 VNĐ" }
      ]
    }
  },
  {
    id: 8,
    name: "Bệnh Viện Thú Y C.well Pet",
    type: "Spa & Thăm khám",
    address: "78 Trịnh Đình Trọng, Phú Trung, Tân Phú, Thành phố Hồ Chí Minh",
    phone: "0909012345",
    email: "cwellpet@gmail.com",
    rating: 4.6,
    orders: 156,
    revenue: "95.8M",
    completion: 95,
    status: "active",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?q=80&w=600",
    services: ["Spa", "Thăm khám"],
    priceRange: "70.000 VNĐ - 899.000 VNĐ",
    description: "Bệnh viện thú y với đội ngũ bác sĩ giàu kinh nghiệm",
    openTime: "7:00 - 22:00",
    website: "https://benhvienthuycwellpet.com.vn/",
    detailedServices: {
      "Spa": [
        { name: "Tắm sấy", price: "100.000 VNĐ" },
        { name: "Tắm vệ sinh", price: "200.000 VNĐ" },
        { name: "Tắm cạo", price: "239.000 VNĐ" },
        { name: "Vệ sinh, nhổ lông tai, cắt mài móng", price: "90.000 VNĐ" }
      ],
      "Thăm khám": [
        { name: "Khám bệnh cơ bản", price: "179.000 VNĐ" },
        { name: "Gói khám sức khoẻ tổng quát", price: "899.000 VNĐ" },
        { name: "Triệt sản mèo đực", price: "299.000 VNĐ" },
        { name: "Triệt sản mèo cái", price: "499.000 VNĐ" },
        { name: "Triệt sản chó đực", price: "799.000 VNĐ" },
        { name: "Triệt sản chó cái", price: "729.000 VNĐ" },
        { name: "Xét nghiệm máu cơ bản", price: "300.000 VNĐ" }
      ]
    }
  },
  {
    id: 9,
    name: "Phòng Khám Thú Y Pets & Min",
    type: "Spa & Thăm khám",
    address: "181/102 Âu Dương Lân, Phường Rạch Ông, Quận 8, Thành phố Hồ Chí Minh",
    phone: "0900123456",
    email: "petsmin@gmail.com",
    rating: 4.8,
    orders: 234,
    revenue: "128.6M",
    completion: 98,
    status: "active",
    image: "https://i.pinimg.com/1200x/a3/41/33/a3413388f4a7b9b6ee88139e7dc8a036.jpg",
    services: ["Spa", "Thăm khám"],
    priceRange: "50.000 VNĐ - 859.000 VNĐ",
    description: "Phòng khám chuyên nghiệp với giá cả phải chăng",
    openTime: "8:00 - 21:00",
    website: "https://www.facebook.com/phongkhamthuypetsmin",
    detailedServices: {
      "Spa": [
        { name: "Tắm sấy", price: "150.000 VNĐ" },
        { name: "Tắm vệ sinh", price: "300.000 VNĐ" },
        { name: "Tắm cạo", price: "219.000 VNĐ" },
        { name: "Vệ sinh, nhổ lông tai", price: "50.000 VNĐ" }
      ],
      "Thăm khám": [
        { name: "Khám bệnh cơ bản", price: "179.000 VNĐ" },
        { name: "Gói khám sức khoẻ tổng quát", price: "859.000 VNĐ" },
        { name: "Triệt sản mèo đực", price: "299.000 VNĐ" },
        { name: "Triệt sản mèo cái", price: "499.000 VNĐ" },
        { name: "Triệt sản chó đực", price: "780.000 VNĐ" },
        { name: "Triệt sản chó cái", price: "700.000 VNĐ" },
        { name: "Xét nghiệm máu cơ bản", price: "270.000 VNĐ" },
        { name: "Siêu âm bụng", price: "250.000 VNĐ" },
        { name: "Cạo vôi răng", price: "500.000 VNĐ" },
        { name: "Test nhanh bệnh truyền nhiễm", price: "300.000 VNĐ" }
      ]
    }
  },
  {
    id: 10,
    name: "PHÒNG KHÁM THÚ Y NASA PET",
    type: "Spa & Thăm khám",
    address: "3 Ông Ích Khiêm, Phường 10, Quận 11, Thành phố Hồ Chí Minh",
    phone: "0901234560",
    email: "nasapet@gmail.com",
    rating: 4.7,
    orders: 189,
    revenue: "108.9M",
    completion: 97,
    status: "active",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=600",
    services: ["Spa", "Thăm khám"],
    priceRange: "70.000 VNĐ - 880.000 VNĐ",
    description: "Phòng khám uy tín với nhiều năm kinh nghiệm",
    openTime: "8:00 - 20:00",
    website: "https://nasapet.vn/",
    detailedServices: {
      "Spa": [
        { name: "Tắm sấy", price: "190.000 VNĐ" },
        { name: "Tắm vệ sinh", price: "320.000 VNĐ" },
        { name: "Tắm cạo", price: "230.000 VNĐ" },
        { name: "Vệ sinh, nhổ lông tai, cắt mài móng", price: "70.000 VNĐ" }
      ],
      "Thăm khám": [
        { name: "Khám bệnh cơ bản", price: "199.000 VNĐ" },
        { name: "Gói khám sức khoẻ tổng quát", price: "880.000 VNĐ" },
        { name: "Triệt sản mèo đực", price: "289.000 VNĐ" },
        { name: "Triệt sản mèo cái", price: "489.000 VNĐ" },
        { name: "Triệt sản chó đực", price: "790.000 VNĐ" },
        { name: "Triệt sản chó cái", price: "720.000 VNĐ" },
        { name: "Xét nghiệm máu cơ bản", price: "270.000 VNĐ" }
      ]
    }
  },
  {
    id: 11,
    name: "Bệnh Viện Thú Y Pet Pro Cộng Hòa",
    type: "Thăm khám",
    address: "389 Cộng Hòa, Phường Tân Bình, Tân Bình, Thành phố Hồ Chí Minh",
    phone: "0902345670",
    email: "petpro@gmail.com",
    rating: 4.6,
    orders: 167,
    revenue: "92.3M",
    completion: 96,
    status: "active",
    image: "https://i.pinimg.com/736x/00/4d/26/004d260c5c2ef5b01ff9faea1542ae17.jpg",
    services: ["Thăm khám"],
    priceRange: "250.000 VNĐ - 900.000 VNĐ",
    description: "Bệnh viện thú y với trang thiết bị hiện đại nhất",
    openTime: "7:00 - 21:00",
    website: "https://petpro.com.vn/",
    detailedServices: {
      "Thăm khám": [
        { name: "Khám bệnh cơ bản", price: "169.000 VNĐ" },
        { name: "Gói khám sức khoẻ tổng quát", price: "900.000 VNĐ" },
        { name: "Triệt sản mèo đực", price: "300.000 VNĐ" },
        { name: "Triệt sản mèo cái", price: "480.000 VNĐ" },
        { name: "Triệt sản chó đực", price: "750.000 VNĐ" },
        { name: "Triệt sản chó cái", price: "700.000 VNĐ" },
        { name: "Xét nghiệm máu cơ bản", price: "339.000 VNĐ" },
        { name: "Siêu âm bụng", price: "250.000 VNĐ" },
        { name: "Cạo vôi răng", price: "499.000 VNĐ" },
        { name: "Test nhanh bệnh truyền nhiễm", price: "300.000 VNĐ" }
      ]
    }
  }
];

// Render Grid View
function renderGridView() {
  const gridContainer = document.getElementById('partnersGrid');
  gridContainer.innerHTML = '';
  
  partnersData.forEach((partner, index) => {
    const statusBadge = partner.status === 'active' 
      ? 'bg-green-100 text-green-700">Đang hoạt động' 
      : 'bg-yellow-100 text-yellow-700">Chờ duyệt';
    
    const card = `
      <div class="card hover:shadow-xl transition cursor-pointer" onclick="showPartnerModal(${index})">
        <div class="h-32 rounded-xl mb-4 overflow-hidden">
          <img src="${partner.image}" alt="${partner.name}" class="w-full h-full object-cover">
        </div>
        <div class="space-y-3">
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <h3 class="font-bold text-lg text-dark mb-1">${partner.name}</h3>
              <p class="text-sm text-gray-600">${partner.type}</p>
            </div>
            <span class="badge ${statusBadge}</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="flex items-center gap-1 text-yellow-500">
              <i class="fas fa-star"></i>
              <span class="font-bold text-dark">${partner.rating}</span>
            </div>
            <span class="text-gray-400">•</span>
            <span class="text-sm text-gray-600">${partner.orders} đơn</span>
          </div>
          <div class="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100">
            <div>
              <p class="text-xs text-gray-500">Doanh thu</p>
              <p class="font-bold text-dark">₫${partner.revenue}</p>
            </div>
            <div>
              <p class="text-xs text-gray-500">Hoàn thành</p>
              <p class="font-bold text-dark">${partner.completion}%</p>
            </div>
          </div>
          <div class="flex items-start gap-2 text-sm text-gray-600">
            <i class="fas fa-map-marker-alt text-brand mt-0.5"></i>
            <span class="line-clamp-2">${partner.address}</span>
          </div>
          <div class="flex gap-2 pt-3">
            <button onclick="event.stopPropagation(); showPartnerModal(${index})"
              class="flex-1 px-4 py-2 bg-brand/10 text-brand rounded-lg hover:bg-brand/20 transition text-sm font-semibold">
              Xem chi tiết
            </button>
            <button onclick="event.stopPropagation()"
              class="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition">
              <i class="fas fa-ellipsis-h"></i>
            </button>
          </div>
        </div>
      </div>
    `;
    gridContainer.innerHTML += card;
  });
}

// Switch View
function switchView(view) {
  currentView = view;
  const gridView = document.getElementById('partnersGrid');
  const listView = document.getElementById('partnersList');
  const gridBtn = document.getElementById('gridViewBtn');
  const listBtn = document.getElementById('listViewBtn');

  if (view === 'grid') {
    gridView.classList.remove('hidden');
    listView.classList.add('hidden');
    gridBtn.classList.add('bg-brand', 'text-white');
    gridBtn.classList.remove('text-gray-600', 'hover:bg-gray-100');
    listBtn.classList.remove('bg-brand', 'text-white');
    listBtn.classList.add('text-gray-600', 'hover:bg-gray-100');
    renderGridView();
  } else {
    gridView.classList.add('hidden');
    listView.classList.remove('hidden');
    renderTableView();
    listBtn.classList.add('bg-brand', 'text-white');
    listBtn.classList.remove('text-gray-600', 'hover:bg-gray-100');
    gridBtn.classList.remove('bg-brand', 'text-white');
    gridBtn.classList.add('text-gray-600', 'hover:bg-gray-100');
  }
}

// Render Table View
function renderTableView() {
  const tableBody = document.getElementById('partnersTableBody');
  
  tableBody.innerHTML = partnersData.map((partner, index) => {
    const statusClass = partner.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700';
    const statusText = partner.status === 'active' ? 'Đang hoạt động' : 'Chờ duyệt';
    
    return `
    <tr class="hover:bg-gray-50 transition cursor-pointer" onclick="showPartnerModal(${index})">
      <td class="px-6 py-4">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-xl overflow-hidden">
            <img src="${partner.image}" alt="${partner.name}" class="w-full h-full object-cover">
          </div>
          <div>
            <p class="font-bold text-dark">${partner.name}</p>
            <p class="text-xs text-gray-500">${partner.type}</p>
          </div>
        </div>
      </td>
      <td class="px-6 py-4 text-sm text-gray-600">${partner.type}</td>
      <td class="px-6 py-4">
        <div class="text-sm text-gray-600">
          <p>${partner.phone}</p>
          <p class="text-xs">${partner.email}</p>
        </div>
      </td>
      <td class="px-6 py-4">
        <div class="flex items-center gap-1 text-yellow-500">
          <i class="fas fa-star"></i>
          <span class="font-bold text-dark">${partner.rating}</span>
        </div>
      </td>
      <td class="px-6 py-4 text-sm text-gray-600">${partner.orders}</td>
      <td class="px-6 py-4 font-bold text-dark">₫${partner.revenue}</td>
      <td class="px-6 py-4">
        <span class="badge ${statusClass}">${statusText}</span>
      </td>
      <td class="px-6 py-4">
        <div class="flex items-center justify-center gap-2">
          <button onclick="event.stopPropagation(); showPartnerModal(${index})" class="w-8 h-8 rounded-lg bg-brand/10 text-brand hover:bg-brand/20 transition flex items-center justify-center">
            <i class="fas fa-eye text-sm"></i>
          </button>
          <button onclick="event.stopPropagation()" class="w-8 h-8 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition flex items-center justify-center">
            <i class="fas fa-edit text-sm"></i>
          </button>
          <button onclick="event.stopPropagation()" class="w-8 h-8 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition flex items-center justify-center">
            <i class="fas fa-trash text-sm"></i>
          </button>
        </div>
      </td>
    </tr>
  `;
  }).join('');
}

// Show Partner Modal
function showPartnerModal(index) {
  const partner = partnersData[index];
  const modal = document.getElementById('partnerModal');
  const content = document.getElementById('partnerContent');
  
  const isActive = partner.status === 'active';

  // Generate stars for rating
  const fullStars = Math.floor(partner.rating);
  const hasHalfStar = partner.rating % 1 >= 0.5;
  const starsHTML = Array(5).fill(0).map((_, i) => {
    if (i < fullStars) return '<i class="fas fa-star text-brand"></i>';
    if (i === fullStars && hasHalfStar) return '<i class="fas fa-star-half-alt text-brand"></i>';
    return '<i class="far fa-star text-gray-300"></i>';
  }).join('');
  
  content.innerHTML = `
    <!-- Header with Image -->
    <div class="flex gap-6 mb-6">
      <div class="w-40 h-40 rounded-2xl overflow-hidden flex-shrink-0 shadow-md">
        <img src="${partner.image}" alt="${partner.name}" class="w-full h-full object-cover">
      </div>
      <div class="flex-1">
        <div class="flex items-start justify-between mb-3">
          <div>
            <h3 class="text-2xl font-bold text-dark mb-1">${partner.name}</h3>
            <p class="text-gray-500">${partner.type}</p>
          </div>
          <span class="px-3 py-1.5 rounded-full text-sm font-medium ${isActive ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'}">
            ${isActive ? 'Đang hoạt động' : 'Chờ duyệt'}
          </span>
        </div>
        
        <div class="flex items-center gap-1 mb-3">
          ${starsHTML}
          <span class="ml-2 font-bold text-dark">${partner.rating}</span>
          <span class="text-gray-400 text-sm">(${partner.orders} đánh giá)</span>
        </div>
        
        <p class="text-gray-600 text-sm leading-relaxed">${partner.description}</p>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-4 gap-4 mb-6">
      <div class="bg-cream rounded-xl p-4 text-center">
        <p class="text-2xl font-bold text-dark">${partner.orders}</p>
        <p class="text-xs text-gray-500 mt-1">Đơn hàng</p>
      </div>
      <div class="bg-cream rounded-xl p-4 text-center">
        <p class="text-2xl font-bold text-dark">₫${partner.revenue}</p>
        <p class="text-xs text-gray-500 mt-1">Doanh thu</p>
      </div>
      <div class="bg-cream rounded-xl p-4 text-center">
        <p class="text-2xl font-bold text-dark">${partner.completion}%</p>
        <p class="text-xs text-gray-500 mt-1">Hoàn thành</p>
      </div>
      <div class="bg-cream rounded-xl p-4 text-center">
        <p class="text-2xl font-bold text-brand">${partner.priceRange.split(' - ')[0]}</p>
        <p class="text-xs text-gray-500 mt-1">Giá từ</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <!-- Contact Info -->
      <div class="bg-white rounded-xl border border-gray-100 p-5">
        <h4 class="font-semibold text-dark mb-4 text-sm uppercase tracking-wide">Thông tin liên hệ</h4>
        <div class="space-y-3">
          <div class="flex items-start gap-3">
            <i class="fas fa-map-marker-alt text-brand mt-0.5 w-4"></i>
            <p class="text-gray-600 text-sm flex-1">${partner.address}</p>
          </div>
          <div class="flex items-center gap-3">
            <i class="fas fa-phone text-brand w-4"></i>
            <p class="text-gray-700 font-medium">${partner.phone}</p>
          </div>
          <div class="flex items-center gap-3">
            <i class="fas fa-envelope text-brand w-4"></i>
            <p class="text-gray-600 text-sm">${partner.email}</p>
          </div>
          <div class="flex items-center gap-3">
            <i class="fas fa-clock text-brand w-4"></i>
            <p class="text-gray-600 text-sm">${partner.openTime}</p>
          </div>
          <div class="flex items-center gap-3">
            <i class="fas fa-globe text-brand w-4"></i>
            <a href="${partner.website}" target="_blank" class="text-brand text-sm hover:underline truncate">${partner.website.length > 40 ? partner.website.substring(0, 40) + '...' : partner.website}</a>
          </div>
        </div>
      </div>

      <!-- Services -->
      <div class="bg-white rounded-xl border border-gray-100 p-5">
        <h4 class="font-semibold text-dark mb-4 text-sm uppercase tracking-wide">Dịch vụ cung cấp</h4>
        <div class="flex flex-wrap gap-2 mb-4">
          ${partner.services.map(service => `
            <span class="px-3 py-1.5 bg-brand/10 text-brand rounded-lg text-sm font-medium">
              ${service}
            </span>
          `).join('')}
        </div>
        <div class="pt-3 border-t border-gray-100">
          <p class="text-xs text-gray-500 mb-1">Khoảng giá</p>
          <p class="font-semibold text-dark">${partner.priceRange}</p>
        </div>
      </div>
    </div>
    
    <!-- Pricing Table -->
    <div class="bg-white rounded-xl border border-gray-100 p-5 mb-6">
      <h4 class="font-semibold text-dark mb-4 text-sm uppercase tracking-wide">Bảng giá chi tiết</h4>
      ${partner.detailedServices ? Object.keys(partner.detailedServices).map(serviceType => `
        <div class="mb-5 last:mb-0">
          <div class="flex items-center gap-2 mb-3">
            <span class="w-2 h-2 rounded-full bg-brand"></span>
            <h5 class="font-medium text-dark">${serviceType}</h5>
            <span class="text-xs text-gray-400">(${partner.detailedServices[serviceType].length} dịch vụ)</span>
          </div>
          <div class="space-y-2">
            ${partner.detailedServices[serviceType].map(service => `
              <div class="flex items-center justify-between py-2.5 px-4 bg-cream rounded-lg hover:bg-brand/5 transition">
                <span class="text-gray-700 text-sm">${service.name}</span>
                <span class="font-semibold text-dark text-sm">${service.price}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('') : `
        <p class="text-gray-500 text-sm">Chưa có thông tin bảng giá chi tiết</p>
      `}
    </div>
    
    <!-- Actions -->
    <div class="flex gap-3 pt-4 border-t border-gray-100">
      <button class="flex-1 px-5 py-3 bg-brand text-white rounded-xl font-semibold hover:bg-brandDark transition">
        <i class="fas fa-edit mr-2"></i>Chỉnh sửa
      </button>
      <button class="flex-1 px-5 py-3 border border-gray-200 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition">
        <i class="fas fa-pause mr-2"></i>Tạm khóa
      </button>
      <button class="px-5 py-3 border border-red-200 text-red-500 rounded-xl font-semibold hover:bg-red-50 transition">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `;
  
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

// Hide Partner Modal
function hidePartnerModal() {
  const modal = document.getElementById('partnerModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  renderGridView();
});
