/* ============================================
   WANDERLUST HOSTELS — APP.JS
   Vanilla JavaScript — DOM Manipulation
   Nền tảng đặt chỗ Hostel cho Backpackers
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  // =============================================
  // 1. DỮ LIỆU JSON — Tối thiểu 06 Hostel
  //    (02 hostel có biến thể - variants)
  // =============================================
  const hostelsData = [
    {
      id: 1,
      name: 'Old Quarter Dorm',
      city: 'Hà Nội',
      image: 'assets/images/hostel-hanoi.png',
      rating: 4.8,
      description: 'Hostel ngay trung tâm phố cổ Hà Nội. Đi bộ đến Hồ Hoàn Kiếm chỉ 5 phút, trải nghiệm ẩm thực đường phố và văn hóa.',
      priceVND: 250000,
      salePriceVND: 180000,
      bedsAvailable: 3,
      totalBeds: 20,
      amenities: ['WiFi', 'Điều hòa', 'Tủ khóa', 'Bếp chung', 'Bar'],
      variants: [
        { type: 'Dorm 4 giường', priceVND: 220000 },
        { type: 'Dorm 8 giường', priceVND: 180000 },
        { type: 'Phòng riêng', priceVND: 450000 }
      ]
    },
    {
      id: 2,
      name: 'Beachfront Vibes',
      city: 'Đà Nẵng',
      image: 'assets/images/hostel-danang.png',
      rating: 4.6,
      description: 'Hostel sát biển Mỹ Khê, sân thượng view biển tuyệt đẹp. Cho thuê surf board và xe đạp miễn phí.',
      priceVND: 200000,
      salePriceVND: 150000,
      bedsAvailable: 7,
      totalBeds: 24,
      amenities: ['WiFi', 'Sân thượng', 'Surf Board', 'Xe đạp', 'Giặt ủi'],
      variants: [
        { type: 'Dorm 6 giường', priceVND: 150000 },
        { type: 'Dorm 10 giường', priceVND: 120000 },
        { type: 'Phòng đôi', priceVND: 380000 }
      ]
    },
    {
      id: 3,
      name: 'Lantern House',
      city: 'Hội An',
      image: 'assets/images/hostel-hoian.png',
      rating: 4.9,
      description: 'Hostel phong cách cổ điển giữa phố cổ Hội An. Không gian yên bình với vườn nhiệt đới và lớp nấu ăn địa phương.',
      priceVND: 180000,
      salePriceVND: 140000,
      bedsAvailable: 2,
      totalBeds: 16,
      amenities: ['WiFi', 'Vườn', 'Nấu ăn', 'Xe đạp', 'Tour'],
      variants: null
    },
    {
      id: 4,
      name: 'Saigon Social Hub',
      city: 'TP. Hồ Chí Minh',
      image: 'assets/images/hostel-saigon.png',
      rating: 4.5,
      description: 'Hostel sôi động nhất Sài Gòn với quầy bar trên sân thượng. Gần chợ Bến Thành, khu phố Tây Bùi Viện.',
      priceVND: 220000,
      salePriceVND: 160000,
      bedsAvailable: 10,
      totalBeds: 30,
      amenities: ['WiFi', 'Rooftop Bar', 'Pool Table', 'Tủ khóa', 'Tour'],
      variants: null
    },
    {
      id: 5,
      name: 'Mountain Retreat',
      city: 'Đà Lạt',
      image: 'assets/images/hostel-dalat.png',
      rating: 4.7,
      description: 'Hostel giữa rừng thông Đà Lạt, không gian lãng mạn với lửa trại đêm. Hoàn hảo cho trekking và cà phê.',
      priceVND: 160000,
      salePriceVND: 130000,
      bedsAvailable: 5,
      totalBeds: 18,
      amenities: ['WiFi', 'Lửa trại', 'Trekking', 'Cà phê', 'BBQ'],
      variants: null
    },
    {
      id: 6,
      name: 'Cave Explorer Base',
      city: 'Phong Nha',
      image: 'assets/images/hostel-phongnha.png',
      rating: 4.8,
      description: 'Hostel sinh thái gần Vườn quốc gia Phong Nha-Kẻ Bàng. Tổ chức tour hang động, kayak và xe đạp khám phá.',
      priceVND: 140000,
      salePriceVND: 110000,
      bedsAvailable: 8,
      totalBeds: 22,
      amenities: ['WiFi', 'Tour hang', 'Kayak', 'Xe đạp', 'Bếp chung'],
      variants: null
    },
    {
      id: 7,
      name: 'Party Beach Hostel',
      city: 'Nha Trang',
      image: 'assets/images/hostel-nhatrang.png',
      rating: 4.4,
      description: 'Hostel tiệc tùng với hồ bơi và DJ mỗi tối. Nằm ngay bãi biển Nha Trang, lặn biển và island hopping.',
      priceVND: 190000,
      salePriceVND: 145000,
      bedsAvailable: 12,
      totalBeds: 36,
      amenities: ['WiFi', 'Hồ bơi', 'DJ', 'Lặn biển', 'Happy Hour'],
      variants: null
    }
  ];


  // =============================================
  // 2. TỶ GIÁ NGOẠI TỆ (Giả lập)
  // =============================================
  const baseExchangeRates = {
    VND: 1,
    USD: 25500,
    EUR: 27800,
    JPY: 170,
    KRW: 18.5,
    THB: 710
  };

  const currencySymbols = {
    VND: '₫',
    USD: '$',
    EUR: '€',
    JPY: '¥',
    KRW: '₩',
    THB: '฿'
  };

  let currentCurrency = 'VND';
  let currentRates = { ...baseExchangeRates };


  // =============================================
  // 3. GIỎ HÀNG — Load từ localStorage
  // =============================================
  let cart = JSON.parse(localStorage.getItem('wanderlust_cart')) || [];


  // =============================================
  // 4. DOM REFERENCES
  // =============================================
  const hostelGrid = document.getElementById('hostel-grid');
  const currencySelect = document.getElementById('currency-select');
  const cartButton = document.getElementById('cart-button');
  const cartCount = document.getElementById('cart-count');
  const cartModal = document.getElementById('cart-modal');
  const cartClose = document.getElementById('cart-close');
  const cartItems = document.getElementById('cart-items');
  const cartTotalPrice = document.getElementById('cart-total-price');
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const bookingForm = document.getElementById('booking-form');
  const bookingHostel = document.getElementById('booking-hostel');
  const bookingBedType = document.getElementById('booking-bed-type');
  const bookingGuests = document.getElementById('booking-guests');
  const bookingCheckin = document.getElementById('booking-checkin');
  const bookingCheckout = document.getElementById('booking-checkout');
  const unitPriceEl = document.getElementById('unit-price');
  const numNightsEl = document.getElementById('num-nights');
  const numGuestsDisplay = document.getElementById('num-guests-display');
  const discountRow = document.getElementById('discount-row');
  const discountPercent = document.getElementById('discount-percent');
  const totalPriceEl = document.getElementById('total-price');
  const promoCounter = document.getElementById('promo-counter');
  const tickerContent = document.getElementById('ticker-content');
  const socialProofGlobal = document.getElementById('social-proof-global');
  const successModal = document.getElementById('booking-success-modal');
  const modalMessage = document.getElementById('modal-message');
  const modalClose = document.getElementById('modal-close');


  // =============================================
  // 5. TIỆN ÍCH FORMAT
  // =============================================

  /** Quy đổi VND sang currency hiện tại */
  function convertPrice(priceVND) {
    if (currentCurrency === 'VND') return priceVND;
    return priceVND / currentRates[currentCurrency];
  }

  /** Format tiền tệ */
  function formatPrice(priceVND) {
    const converted = convertPrice(priceVND);
    const symbol = currencySymbols[currentCurrency];

    if (currentCurrency === 'VND') {
      return converted.toLocaleString('vi-VN') + ' ' + symbol;
    }
    if (currentCurrency === 'JPY' || currentCurrency === 'KRW') {
      return symbol + Math.round(converted).toLocaleString();
    }
    return symbol + converted.toFixed(2);
  }


  // =============================================
  // 6. HÀM renderTours() — Template Literals
  //    Render hostel cards từ mảng JSON
  // =============================================
  function renderTours() {
    // Xóa nội dung cũ
    hostelGrid.innerHTML = '';

    hostelsData.forEach(function (hostel) {
      // Tính % giường đã đặt
      const bedPercent = ((hostel.totalBeds - hostel.bedsAvailable) / hostel.totalBeds) * 100;
      let bedBarClass = 'high';
      if (hostel.bedsAvailable <= 3) bedBarClass = 'low';
      else if (hostel.bedsAvailable <= 6) bedBarClass = 'medium';

      // Tính % giảm giá
      const discountPct = Math.round((1 - hostel.salePriceVND / hostel.priceVND) * 100);

      // Amenities HTML
      const amenitiesHTML = hostel.amenities
        .map(function (a) { return `<span class="amenity-tag">${a}</span>`; })
        .join('');

      // Scarcity badge
      const scarcityHTML = hostel.bedsAvailable <= 3
        ? `<span class="scarcity-badge">🔥 Chỉ còn ${hostel.bedsAvailable} giường!</span>`
        : '';

      // Variant info
      let variantText = '';
      if (hostel.variants && hostel.variants.length > 0) {
        const minPrice = Math.min(...hostel.variants.map(function (v) { return v.priceVND; }));
        variantText = `<span class="price-unit">từ ${formatPrice(minPrice)}/đêm</span>`;
      } else {
        variantText = `<span class="price-unit">/đêm</span>`;
      }

      // Tạo card bằng createElement + innerHTML (Template Literals)
      const card = document.createElement('article');
      card.className = 'hostel-card';
      card.setAttribute('data-id', hostel.id);

      card.innerHTML = `
        <div class="card-image-wrapper">
          <img src="${hostel.image}" 
               alt="Hostel ${hostel.name} tại ${hostel.city} — phòng dorm cho backpackers" 
               loading="lazy">
          ${scarcityHTML}
          <span class="rating-badge">⭐ ${hostel.rating}</span>
          ${discountPct > 0 ? `<span class="sale-badge">-${discountPct}%</span>` : ''}
        </div>
        <div class="card-body">
          <span class="card-city">📍 ${hostel.city}</span>
          <h3 class="card-title">${hostel.name}</h3>
          <p class="card-description">${hostel.description}</p>
          <div class="card-amenities">${amenitiesHTML}</div>
          <div class="bed-availability">
            <div class="bed-bar-label">
              <span>Giường trống</span>
              <span>${hostel.bedsAvailable}/${hostel.totalBeds}</span>
            </div>
            <div class="bed-bar-track">
              <div class="bed-bar-fill ${bedBarClass}" style="width: ${bedPercent}%"></div>
            </div>
          </div>
          <div class="card-price-section">
            <span class="price-original">${formatPrice(hostel.priceVND)}</span>
            <span class="price-sale">${formatPrice(hostel.salePriceVND)}</span>
            ${variantText}
          </div>
          <div class="card-social-proof" id="social-proof-${hostel.id}"></div>
          <div class="card-actions">
            <a href="#booking" class="btn-book" data-hostel-id="${hostel.id}">Đặt ngay</a>
            <button class="btn-cart" data-hostel-id="${hostel.id}" aria-label="Thêm ${hostel.name} vào giỏ hàng">🛒 Thêm</button>
          </div>
        </div>
      `;

      hostelGrid.appendChild(card);
    });

    // Gắn sự kiện sau render
    attachCardEvents();
  }


  // =============================================
  // 7. SỰ KIỆN THẺ HOSTEL
  // =============================================
  function attachCardEvents() {
    // Nút "Đặt ngay" — Scroll tới form + chọn hostel
    const bookButtons = document.querySelectorAll('.btn-book');
    bookButtons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const hostelId = parseInt(this.getAttribute('data-hostel-id'));
        bookingHostel.value = hostelId;
        // Trigger change để cập nhật bed types
        bookingHostel.dispatchEvent(new Event('change'));
        // Scroll tới section booking
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Nút "Thêm vào giỏ hàng"
    const cartButtons = document.querySelectorAll('.btn-cart');
    cartButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const hostelId = parseInt(this.getAttribute('data-hostel-id'));
        addToCart(hostelId);
      });
    });
  }


  // =============================================
  // 8. GIỎ HÀNG — CRUD + localStorage
  // =============================================

  /** Thêm vào giỏ hàng */
  function addToCart(hostelId) {
    const hostel = hostelsData.find(function (h) { return h.id === hostelId; });
    if (!hostel) return;

    // Kiểm tra đã có trong giỏ chưa
    const existingIndex = cart.findIndex(function (item) { return item.id === hostelId; });
    if (existingIndex >= 0) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({
        id: hostel.id,
        name: hostel.name,
        city: hostel.city,
        priceVND: hostel.salePriceVND,
        quantity: 1
      });
    }

    // Lưu vào localStorage
    saveCart();
    updateCartUI();
    showToast(`✅ Đã thêm "${hostel.name}" vào giỏ hàng!`);
  }

  /** Xóa item khỏi giỏ */
  function removeFromCart(hostelId) {
    cart = cart.filter(function (item) { return item.id !== hostelId; });
    saveCart();
    updateCartUI();
    renderCartItems();
  }

  /** Lưu giỏ hàng vào localStorage */
  function saveCart() {
    localStorage.setItem('wanderlust_cart', JSON.stringify(cart));
  }

  /** Cập nhật UI giỏ hàng (số lượng badge) */
  function updateCartUI() {
    const totalItems = cart.reduce(function (sum, item) { return sum + item.quantity; }, 0);
    cartCount.textContent = totalItems;
  }

  /** Render items trong cart modal */
  function renderCartItems() {
    if (cart.length === 0) {
      cartItems.innerHTML = '<p class="cart-empty">🎒 Giỏ hàng trống. Hãy chọn hostel yêu thích!</p>';
      cartTotalPrice.textContent = formatPrice(0);
      return;
    }

    let html = '';
    let total = 0;

    cart.forEach(function (item) {
      const itemTotal = item.priceVND * item.quantity;
      total += itemTotal;

      html += `
        <div class="cart-item">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-detail">📍 ${item.city} · x${item.quantity} đêm</div>
          </div>
          <span class="cart-item-price">${formatPrice(itemTotal)}</span>
          <button class="cart-item-remove" data-id="${item.id}" aria-label="Xóa ${item.name}">✕</button>
        </div>
      `;
    });

    cartItems.innerHTML = html;
    cartTotalPrice.textContent = formatPrice(total);

    // Gắn sự kiện xóa
    const removeButtons = cartItems.querySelectorAll('.cart-item-remove');
    removeButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = parseInt(this.getAttribute('data-id'));
        removeFromCart(id);
      });
    });
  }


  // =============================================
  // 9. FORM ĐẶT CHỖ — Tính tổng tiền + giảm giá
  // =============================================

  /** Populate hostel options */
  function populateHostelOptions() {
    hostelsData.forEach(function (hostel) {
      const option = document.createElement('option');
      option.value = hostel.id;
      option.textContent = `${hostel.name} — ${hostel.city}`;
      bookingHostel.appendChild(option);
    });
  }

  /** Cập nhật bed type khi chọn hostel */
  function updateBedTypes() {
    const hostelId = parseInt(bookingHostel.value);
    bookingBedType.innerHTML = '<option value="">— Chọn loại giường —</option>';

    if (!hostelId) return;

    const hostel = hostelsData.find(function (h) { return h.id === hostelId; });
    if (!hostel) return;

    if (hostel.variants && hostel.variants.length > 0) {
      hostel.variants.forEach(function (v, idx) {
        const opt = document.createElement('option');
        opt.value = idx;
        opt.textContent = `${v.type} — ${formatPrice(v.priceVND)}/đêm`;
        opt.setAttribute('data-price', v.priceVND);
        bookingBedType.appendChild(opt);
      });
    } else {
      const opt = document.createElement('option');
      opt.value = 0;
      opt.textContent = `Giường Dorm tiêu chuẩn — ${formatPrice(hostel.salePriceVND)}/đêm`;
      opt.setAttribute('data-price', hostel.salePriceVND);
      bookingBedType.appendChild(opt);
    }
  }

  /** Tính tổng tiền */
  function calculateTotal() {
    const hostelId = parseInt(bookingHostel.value);
    const bedIdx = bookingBedType.value;
    const guests = parseInt(bookingGuests.value) || 1;
    const checkin = bookingCheckin.value;
    const checkout = bookingCheckout.value;

    if (!hostelId || bedIdx === '' || !checkin || !checkout) {
      unitPriceEl.textContent = '—';
      numNightsEl.textContent = '—';
      numGuestsDisplay.textContent = guests;
      totalPriceEl.textContent = formatPrice(0);
      discountRow.style.display = 'none';
      return 0;
    }

    // Tìm giá
    const hostel = hostelsData.find(function (h) { return h.id === hostelId; });
    let unitPrice = hostel.salePriceVND;

    if (hostel.variants && hostel.variants.length > 0) {
      const variant = hostel.variants[parseInt(bedIdx)];
      if (variant) unitPrice = variant.priceVND;
    }

    // Tính số đêm
    const dateIn = new Date(checkin);
    const dateOut = new Date(checkout);
    let nights = Math.ceil((dateOut - dateIn) / (1000 * 60 * 60 * 24));
    if (nights < 1) nights = 1;

    // Tính giảm giá nhóm
    let discount = 0;
    if (guests >= 10) {
      discount = 0.15; // 15%
    } else if (guests >= 5) {
      discount = 0.10; // 10%
    }

    // Tổng
    let total = unitPrice * nights * guests;
    total = total * (1 - discount);

    // Cập nhật UI
    unitPriceEl.textContent = formatPrice(unitPrice);
    numNightsEl.textContent = nights + ' đêm';
    numGuestsDisplay.textContent = guests;

    if (discount > 0) {
      discountRow.style.display = 'flex';
      discountPercent.textContent = '-' + (discount * 100) + '%';
    } else {
      discountRow.style.display = 'none';
    }

    totalPriceEl.textContent = formatPrice(Math.round(total));
    return Math.round(total);
  }

  // Lắng nghe sự kiện thay đổi form
  bookingHostel.addEventListener('change', function () {
    updateBedTypes();
    calculateTotal();
  });

  bookingBedType.addEventListener('change', calculateTotal);
  bookingGuests.addEventListener('input', calculateTotal);
  bookingCheckin.addEventListener('change', calculateTotal);
  bookingCheckout.addEventListener('change', calculateTotal);

  // Bắt sự kiện Submit form
  bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Validate
    const name = document.getElementById('booking-name').value.trim();
    const email = document.getElementById('booking-email').value.trim();
    const hostelId = parseInt(bookingHostel.value);
    const bedIdx = bookingBedType.value;
    const guests = parseInt(bookingGuests.value);
    const checkin = bookingCheckin.value;
    const checkout = bookingCheckout.value;

    if (!name || !email || !hostelId || bedIdx === '' || !checkin || !checkout) {
      showToast('⚠️ Vui lòng điền đầy đủ thông tin!');
      return;
    }

    const total = calculateTotal();
    const hostel = hostelsData.find(function (h) { return h.id === hostelId; });

    // Hiển thị modal thành công
    modalMessage.textContent = `${name}, bạn đã đặt ${guests} giường tại ${hostel.name} (${hostel.city}) từ ${checkin} đến ${checkout}. Tổng: ${formatPrice(total)}`;
    successModal.classList.add('active');

    // Reset form
    bookingForm.reset();
    unitPriceEl.textContent = '—';
    numNightsEl.textContent = '—';
    numGuestsDisplay.textContent = '1';
    totalPriceEl.textContent = formatPrice(0);
    discountRow.style.display = 'none';
  });


  // =============================================
  // 10. BẰNG CHỨNG XÃ HỘI (Social Proof)
  //     createElement + insertBefore
  // =============================================
  const sysMinCount = 12;
  const sysMaxCount = 35;

  function initSocialProof() {
    // Social proof toàn cục
    const globalProofElement = document.createElement('div');
    globalProofElement.className = 'social-proof-module';
    globalProofElement.style.color = '#D62828';
    globalProofElement.style.fontWeight = '600';

    // insertBefore: chèn trước hostel-grid
    const targetRef = document.getElementById('hostel-grid');
    if (targetRef && targetRef.parentNode) {
      targetRef.parentNode.insertBefore(globalProofElement, targetRef);
    }

    function processGlobalViewCount() {
      const genCount = Math.floor(Math.random() * (sysMaxCount - sysMinCount + 1)) + sysMinCount;
      globalProofElement.innerHTML = `👀 Hiện có ${genCount} người đang tham khảo hostels.`;
    }

    processGlobalViewCount();
    setInterval(processGlobalViewCount, 5000);

    // Social proof cho từng card
    hostelsData.forEach(function (hostel) {
      const cardProofEl = document.getElementById('social-proof-' + hostel.id);
      if (cardProofEl) {
        function updateCardProof() {
          const count = Math.floor(Math.random() * 15) + 3;
          cardProofEl.innerHTML = `👁️ ${count} người đang xem`;
        }
        updateCardProof();
        setInterval(updateCardProof, 7000 + Math.random() * 3000);
      }
    });
  }


  // =============================================
  // 11. COUNTDOWN TIMER — FOMO
  //     setInterval + clearInterval
  // =============================================
  function initCountdown() {
    if (!promoCounter) return;

    // Quy đổi 15 phút ra đơn vị giây
    let allocatedSeconds = 15 * 60;

    const countdownEngine = setInterval(function () {
      // Quy đổi mô hình dữ liệu
      let evalMins = Math.floor(allocatedSeconds / 60);
      let evalSecs = allocatedSeconds % 60;

      // Xử lý chuỗi định dạng (bổ sung số 0)
      let formatMins = evalMins < 10 ? '0' + evalMins : evalMins;
      let formatSecs = evalSecs < 10 ? '0' + evalSecs : evalSecs;

      promoCounter.innerHTML = formatMins + ':' + formatSecs;

      // Cấu trúc điều kiện giới hạn
      if (allocatedSeconds <= 0) {
        clearInterval(countdownEngine); // Giải phóng tài nguyên
        promoCounter.innerHTML = 'Hết hạn!';
        const promoBanner = document.getElementById('promo-banner');
        if (promoBanner) {
          promoBanner.style.background = 'rgba(100, 100, 100, 0.8)';
        }
      } else {
        allocatedSeconds--;
      }
    }, 1000); // Nhịp đồng hồ 1000ms
  }


  // =============================================
  // 12. QUY ĐỔI TỶ GIÁ NGOẠI TỆ
  // =============================================

  /** Cập nhật tỷ giá ngẫu nhiên ±2% */
  function fluctuateRates() {
    Object.keys(baseExchangeRates).forEach(function (key) {
      if (key === 'VND') return;
      const fluctuation = 1 + (Math.random() * 0.04 - 0.02); // ±2%
      currentRates[key] = Math.round(baseExchangeRates[key] * fluctuation * 100) / 100;
    });
  }

  /** Render exchange rate ticker */
  function renderTicker() {
    const currencies = ['USD', 'EUR', 'JPY', 'KRW', 'THB'];
    let tickerHTML = '';

    // Duplicate for seamless scroll
    for (let i = 0; i < 2; i++) {
      currencies.forEach(function (cur) {
        const rate = currentRates[cur];
        tickerHTML += `
          <span class="ticker-item">
            ${currencySymbols[cur]} 1 ${cur} = <span class="ticker-rate">${rate.toLocaleString('vi-VN')} ₫</span>
          </span>
        `;
      });
    }

    tickerContent.innerHTML = tickerHTML;
  }

  /** Xử lý chọn currency */
  currencySelect.addEventListener('change', function () {
    currentCurrency = this.value;
    renderTours();
    initSocialProof();
    calculateTotal();
    updateBedTypes();
    renderCartItems();
  });

  // Cập nhật tỷ giá mỗi 30s
  setInterval(function () {
    fluctuateRates();
    renderTicker();
    // Re-render prices nếu đang hiển thị ngoại tệ
    if (currentCurrency !== 'VND') {
      renderTours();
      initSocialProof();
    }
  }, 30000);


  // =============================================
  // 13. MOBILE MENU TOGGLE
  // =============================================
  menuToggle.addEventListener('click', function () {
    this.classList.toggle('active');
    mainNav.classList.toggle('active');
  });

  // Đóng menu khi click link
  document.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      menuToggle.classList.remove('active');
      mainNav.classList.remove('active');
    });
  });


  // =============================================
  // 14. CART MODAL TOGGLE
  // =============================================
  cartButton.addEventListener('click', function () {
    renderCartItems();
    cartModal.classList.add('active');
  });

  cartClose.addEventListener('click', function () {
    cartModal.classList.remove('active');
  });

  // Checkout button
  document.getElementById('btn-checkout').addEventListener('click', function () {
    if (cart.length === 0) {
      showToast('⚠️ Giỏ hàng trống!');
      return;
    }
    showToast('🎉 Thanh toán thành công! Cảm ơn bạn!');
    cart = [];
    saveCart();
    updateCartUI();
    renderCartItems();
    cartModal.classList.remove('active');
  });


  // =============================================
  // 15. SUCCESS MODAL CLOSE
  // =============================================
  modalClose.addEventListener('click', function () {
    successModal.classList.remove('active');
  });

  successModal.addEventListener('click', function (e) {
    if (e.target === successModal) {
      successModal.classList.remove('active');
    }
  });


  // =============================================
  // 16. TOAST NOTIFICATION
  // =============================================
  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(function () {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 3000);
  }


  // =============================================
  // 17. SET DEFAULT DATES
  // =============================================
  function setDefaultDates() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dayAfter = new Date(today);
    dayAfter.setDate(dayAfter.getDate() + 3);

    bookingCheckin.min = today.toISOString().split('T')[0];
    bookingCheckin.value = tomorrow.toISOString().split('T')[0];
    bookingCheckout.min = tomorrow.toISOString().split('T')[0];
    bookingCheckout.value = dayAfter.toISOString().split('T')[0];
  }


  // =============================================
  // 18. KHỞI TẠO ỨNG DỤNG
  // =============================================
  function init() {
    renderTours();
    populateHostelOptions();
    initSocialProof();
    initCountdown();
    fluctuateRates();
    renderTicker();
    updateCartUI();
    setDefaultDates();
    calculateTotal();
  }

  init();

}); // END DOMContentLoaded
