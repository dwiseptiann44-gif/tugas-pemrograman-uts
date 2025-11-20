// ==================================================
// 1. NAVBAR, HAMBURGER, SEARCH FORM POPUP
// ==================================================
const navbarNav = document.querySelector('.navbar-nav');
const hamburgerMenu = document.querySelector('#hamburger-menu');
const searchForm = document.querySelector('.search-form');
const searchBox = document.querySelector('#search-box');
const searchButton = document.querySelector('#search-button');
const cartButton = document.querySelector('#shopping-cart-button');
const shoppingCartSidebar = document.querySelector('#shopping-cart');

hamburgerMenu.onclick = (e) => {
  e.preventDefault();
  navbarNav.classList.toggle('active');
};

// buka / tutup search form
searchButton.onclick = (e) => {
  e.preventDefault();
  searchForm.classList.toggle('active');
  if (searchForm.classList.contains('active')) {
    searchBox.focus();
  }
};

// buka / tutup keranjang (sidebar)
cartButton.onclick = (e) => {
  e.preventDefault();
  shoppingCartSidebar.classList.toggle('active');
};

// klik di luar elemen untuk nutup menu, search, keranjang
document.addEventListener('click', (e) => {
  if (!hamburgerMenu.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove('active');
  }

  if (!searchButton.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove('active');
  }

  if (!cartButton.contains(e.target) && !shoppingCartSidebar.contains(e.target)) {
    shoppingCartSidebar.classList.remove('active');
  }
});


// ==================================================
// 2. MODAL DETAIL (kalau dipakai)
// ==================================================
const itemDetailModal = document.querySelector('#item-detail-modal');
const itemDetailButtons = document.querySelectorAll('.item-detail-button');

itemDetailButtons.forEach((btn) => {
  btn.onclick = (e) => {
    e.preventDefault();
    itemDetailModal.style.display = 'flex';
  };
});

if (itemDetailModal) {
  const closeIcon = document.querySelector('.modal .close-icon');
  if (closeIcon) {
    closeIcon.onclick = (e) => {
      e.preventDefault();
      itemDetailModal.style.display = 'none';
    };
  }

  window.onclick = (e) => {
    if (e.target === itemDetailModal) {
      itemDetailModal.style.display = 'none';
    }
  };
}


// ==================================================
// 3. KERANJANG BELANJA (SIDEBAR)
// ==================================================
const cartBtn = document.getElementById('shopping-cart-button');
const cartSidebar = document.getElementById('shopping-cart');
const cartCountEl = document.getElementById('cart-count');
const cartItemsContainer = document.querySelector('.cart-items');
const closeCartBtn = document.getElementById('close-cart');
const checkoutBtn = document.getElementById('checkout-btn');

let cartItems = []; // {id, name, price, img, qty}
let cartCount = 0;

function formatIDR(num) {
  return 'IDR ' + Number(num).toLocaleString('id-ID');
}

function toggleCart() {
  cartSidebar.classList.toggle('active');
}

cartBtn.addEventListener('click', function (e) {
  e.preventDefault();
  toggleCart();
});

closeCartBtn.addEventListener('click', toggleCart);

// tombol tambah ke keranjang (class .add-to-cart di HTML)
document.addEventListener('click', function (e) {
  const btn = e.target.closest('.add-to-cart');
  if (!btn) return;

  const id = btn.dataset.id;
  const name = btn.dataset.name;
  const price = parseInt(btn.dataset.price, 10) || 0;
  const img = btn.dataset.img;

  let item = cartItems.find(i => i.id === id);
  if (item) {
    item.qty += 1;
  } else {
    cartItems.push({ id, name, price, img, qty: 1 });
  }

  cartCount++;
  updateCartUI();
  cartSidebar.classList.add('active');
});

// hapus item di keranjang
cartItemsContainer.addEventListener('click', function (e) {
  const rem = e.target.closest('.remove-item');
  if (!rem) return;

  const id = rem.dataset.id;
  const idx = cartItems.findIndex(i => i.id === id);

  if (idx > -1) {
    cartCount -= cartItems[idx].qty;
    cartItems.splice(idx, 1);
    updateCartUI();
  }
});

// update tampilan keranjang
function updateCartUI() {
  cartCountEl.textContent = cartCount;
  cartItemsContainer.innerHTML = '';

  let total = 0;

  if (cartItems.length === 0) {
    cartItemsContainer.innerHTML = "<p class='empty'>Keranjang masih kosong.</p>";
    document.getElementById('cart-total').textContent = 'IDR 0';
    return;
  }

  cartItems.forEach(it => {
    total += it.price * it.qty;
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <img src="${it.img}" alt="${it.name}">
      <div class="item-detail">
        <h4>${it.name}</h4>
        <p>${formatIDR(it.price)} x ${it.qty}</p>
      </div>
      <button class="remove-item" data-id="${it.id}" aria-label="hapus item">&#128465;</button>
    `;
    cartItemsContainer.appendChild(itemEl);
  });

  document.getElementById('cart-total').textContent = formatIDR(total);
}

// tombol checkout
checkoutBtn.addEventListener('click', function () {
  if (cartItems.length === 0) {
    alert('Keranjang kosong.');
    return;
  }
  alert('Menuju checkout (contoh). Total: ' + document.getElementById('cart-total').textContent);
});


// ==================================================
// 4. SEARCH PRODUK (FILTER CARD DI SECTION #products)
// ==================================================
const productCards = document.querySelectorAll('.product-card');

function filterProducts(keyword) {
  const lower = keyword.toLowerCase();

  productCards.forEach(card => {
    const nameEl = card.querySelector('.product-name');
    const priceEl = card.querySelector('.price');
    const text =
      (nameEl ? nameEl.textContent : '') +
      ' ' +
      (priceEl ? priceEl.textContent : '');

    if (text.toLowerCase().includes(lower)) {
      card.style.display = '';   // tampil
    } else {
      card.style.display = 'none'; // sembunyi
    }
  });
}

// jalankan saat user mengetik di "search here..."
if (searchBox) {
  searchBox.addEventListener('input', function () {
    const val = this.value.trim();
    filterProducts(val);
  });

  // tekan Enter, jangan reload halaman
  searchBox.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      filterProducts(this.value.trim());
    }
  });
}
