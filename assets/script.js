// Configuration
const CONFIG = {
  whatsappNumber: "22220850006", // WhatsApp number (format: country code + number, no + or spaces)
  currency: "MRU" // Mauritanian Ouguiya
};

// Utility Functions
function formatPrice(price) {
  return `${price.toFixed(0)} ${CONFIG.currency}`;
}

function getProductById(id) {
  // Use global products array (populated from Google Sheet or fallback)
  const productsArray = window.products || products || [];
  return productsArray.find(p => p.id === parseInt(id));
}

function filterProducts(filters = {}) {
  let filtered = [...products];
  
  // Category filter
  if (filters.category && filters.category !== "all") {
    filtered = filtered.filter(p => p.category === filters.category);
  }
  
  // Gender filter
  if (filters.gender && filters.gender !== "all") {
    filtered = filtered.filter(p => 
      p.gender === filters.gender || p.gender === "unisex"
    );
  }
  
  // Search filter
  if (filters.search) {
    const searchTerm = filters.search.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(searchTerm) ||
      p.description.toLowerCase().includes(searchTerm) ||
      p.category.toLowerCase().includes(searchTerm)
    );
  }
  
  // Sort
  if (filters.sort) {
    switch(filters.sort) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
  }
  
  return filtered;
}

// Cart Management Functions
function getCart() {
  const cartJson = localStorage.getItem('luxeBeautyCart');
  return cartJson ? JSON.parse(cartJson) : [];
}

function saveCart(cart) {
  localStorage.setItem('luxeBeautyCart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, quantity = 1) {
  const cart = getCart();
  const product = getProductById(productId);
  
  if (!product || !product.inStock) {
    alert('Product not available or out of stock!');
    return false;
  }
  
  const existingItem = cart.find(item => item.productId === productId);
  
  if (existingItem) {
    existingItem.quantity += parseInt(quantity);
  } else {
    cart.push({
      productId: productId,
      quantity: parseInt(quantity),
      product: product // Store product data for quick access
    });
  }
  
  saveCart(cart);
  return true;
}

function removeFromCart(productId) {
  const cart = getCart();
  const filteredCart = cart.filter(item => item.productId !== productId);
  saveCart(filteredCart);
  return filteredCart;
}

function updateCartQuantity(productId, quantity) {
  const cart = getCart();
  const item = cart.find(item => item.productId === productId);
  
  if (item) {
    if (quantity <= 0) {
      return removeFromCart(productId);
    }
    item.quantity = parseInt(quantity);
    saveCart(cart);
  }
  
  return cart;
}

function clearCart() {
  localStorage.removeItem('luxeBeautyCart');
  updateCartBadge();
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => {
    const product = item.product || getProductById(item.productId);
    if (!product) return total;
    return total + (product.price * item.quantity);
  }, 0);
}

function getCartItemCount() {
  const cart = getCart();
  return cart.reduce((count, item) => count + item.quantity, 0);
}

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  const count = getCartItemCount();
  
  if (badge) {
    if (count > 0) {
      badge.textContent = count;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }
}

// WhatsApp Order Function (Single Product)
function openWhatsAppOrder(product, orderData) {
  const {
    name: customerName,
    phone: customerPhone,
    address: customerAddress,
    quantity,
    notes = ""
  } = orderData;
  
  const message = `طلب جديد
الاسم: ${customerName}
الهاتف: ${customerPhone}
العنوان: ${customerAddress}
المنتج: ${product.name}
الكمية: ${quantity}
السعر: ${formatPrice(product.price)}
${notes ? `ملاحظات: ${notes}` : ''}`;
  
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;
  
  window.open(whatsappUrl, '_blank');
}

// WhatsApp Order Function (Cart - Multiple Products)
function openWhatsAppOrderFromCart(orderData) {
  const {
    name: customerName,
    phone: customerPhone,
    address: customerAddress,
    notes = ""
  } = orderData;
  
  const cart = getCart();
  
  if (cart.length === 0) {
    alert('سلة التسوق فارغة!');
    return;
  }
  
  const itemWord = cart.length === 1 ? 'منتج' : 'منتجات';
  let message = `طلب جديد (${cart.length} ${itemWord})
الاسم: ${customerName}
الهاتف: ${customerPhone}
العنوان: ${customerAddress}

المنتجات:`;
  
  let total = 0;
  cart.forEach(item => {
    const product = item.product || getProductById(item.productId);
    if (!product) return;
    
    const itemTotal = product.price * item.quantity;
    total += itemTotal;
    
    message += `\n- ${product.name} (الكمية: ${item.quantity}) - ${formatPrice(itemTotal)}`;
  });
  
  message += `\n\nالمجموع: ${formatPrice(total)}`;
  
  if (notes) {
    message += `\nملاحظات: ${notes}`;
  }
  
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;
  
  window.open(whatsappUrl, '_blank');
}

// Order Modal Functions
function showOrderModal(product) {
  const modal = document.getElementById('orderModal');
  if (!modal) return;
  
  // Set product info in modal
  document.getElementById('modalProductName').textContent = product.name;
  document.getElementById('modalProductPrice').textContent = formatPrice(product.price);
  document.getElementById('orderProductId').value = product.id;
  
  // Reset form
  document.getElementById('orderForm').reset();
  
  // Show modal
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function hideOrderModal() {
  const modal = document.getElementById('orderModal');
  if (!modal) return;
  
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// Handle order form submission
function handleOrderSubmit(e) {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const productId = parseInt(formData.get('productId'));
  const product = getProductById(productId);
  
  if (!product) {
    alert('Product not found!');
    return;
  }
  
  const orderData = {
    name: formData.get('customerName').trim(),
    phone: formData.get('customerPhone').trim(),
    address: formData.get('customerAddress').trim(),
    quantity: formData.get('quantity') || '1',
    notes: formData.get('notes') || ''
  };
  
  // Validation
  if (!orderData.name || !orderData.phone || !orderData.address) {
    alert('Please fill in all required fields (Name, Phone, Address)');
    return;
  }
  
  // Open WhatsApp
  openWhatsAppOrder(product, orderData);
  
  // Hide modal
  hideOrderModal();
  
  // Show success message (optional)
  // alert('Opening WhatsApp... Please complete your order there!');
}

// Cart Modal Functions
function showCartModal() {
  const modal = document.getElementById('cartModal');
  if (!modal) {
    alert('Cart modal not found. Please refresh the page.');
    return;
  }
  
  renderCart();
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function hideCartModal() {
  const modal = document.getElementById('cartModal');
  if (!modal) return;
  
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function renderCart() {
  const cartContainer = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  const cartEmpty = document.getElementById('cartEmpty');
  
  if (!cartContainer) return;
  
  const cart = getCart();
  
  if (cart.length === 0) {
    if (cartEmpty) cartEmpty.classList.remove('hidden');
    cartContainer.innerHTML = '';
    if (cartTotal) cartTotal.textContent = formatPrice(0);
    return;
  }
  
  if (cartEmpty) cartEmpty.classList.add('hidden');
  
  cartContainer.innerHTML = cart.map(item => {
    const product = item.product || getProductById(item.productId);
    if (!product) return '';
    
    const itemTotal = product.price * item.quantity;
    
    return `
      <div class="cart-item bg-white rounded-lg p-4 shadow-sm border border-gray-200" data-product-id="${product.id}">
        <div class="flex gap-4">
          <div class="flex-shrink-0 w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center text-3xl">
            ${product.category === 'perfume' ? '🌸' : 
              product.category === 'lotion' ? '🧴' : 
              product.category === 'skincare' ? '✨' : 
              product.category === 'powder' ? '💫' : '💧'}
          </div>
          <div class="flex-1 min-w-0">
            <h4 class="font-semibold text-gray-800 mb-1 truncate">${product.name}</h4>
            <p class="text-muted-rose font-bold mb-2">${formatPrice(product.price)} each</p>
            <div class="flex items-center gap-3">
              <div class="flex items-center border border-gray-300 rounded-lg">
                <button onclick="updateCartItemQuantity(${product.id}, ${item.quantity - 1})" class="px-3 py-1 hover:bg-gray-100 transition-colors">-</button>
                <input type="number" value="${item.quantity}" min="1" onchange="updateCartItemQuantity(${product.id}, this.value)" class="w-12 text-center border-0 focus:ring-0 px-0">
                <button onclick="updateCartItemQuantity(${product.id}, ${item.quantity + 1})" class="px-3 py-1 hover:bg-gray-100 transition-colors">+</button>
              </div>
              <button onclick="removeCartItem(${product.id})" class="text-red-500 hover:text-red-700 text-sm font-medium">Remove</button>
            </div>
          </div>
          <div class="text-right">
            <p class="font-bold text-lg text-gray-800">${formatPrice(itemTotal)}</p>
          </div>
        </div>
      </div>
    `;
  }).join('');
  
  if (cartTotal) {
    cartTotal.textContent = formatPrice(getCartTotal());
  }
}

function updateCartItemQuantity(productId, quantity) {
  updateCartQuantity(productId, quantity);
  renderCart();
  updateCartBadge();
}

function removeCartItem(productId) {
  if (confirm('Remove this item from cart?')) {
    removeFromCart(productId);
    renderCart();
    updateCartBadge();
  }
}

function handleCartOrderSubmit(e) {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const cart = getCart();
  
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  
  const orderData = {
    name: formData.get('customerName').trim(),
    phone: formData.get('customerPhone').trim(),
    address: formData.get('customerAddress').trim(),
    notes: formData.get('notes') || ''
  };
  
  // Validation
  if (!orderData.name || !orderData.phone || !orderData.address) {
    alert('Please fill in all required fields (Name, Phone, Address)');
    return;
  }
  
  // Open WhatsApp with cart items
  openWhatsAppOrderFromCart(orderData);
  
  // Clear cart after order
  clearCart();
  
  // Hide cart modal
  hideCartModal();
  
  // Hide order form modal if exists
  hideOrderModal();
}

// Initialize order modal and cart
document.addEventListener('DOMContentLoaded', function() {
  // Initialize cart badge
  updateCartBadge();
  
  const orderModal = document.getElementById('orderModal');
  const orderForm = document.getElementById('orderForm');
  
  if (orderForm) {
    orderForm.addEventListener('submit', handleOrderSubmit);
  }
  
  // Cart order form
  const cartOrderForm = document.getElementById('cartOrderForm');
  if (cartOrderForm) {
    cartOrderForm.addEventListener('submit', handleCartOrderSubmit);
  }
  
  // Close modals on backdrop click
  if (orderModal) {
    orderModal.addEventListener('click', function(e) {
      if (e.target === orderModal) {
        hideOrderModal();
      }
    });
  }
  
  const cartModal = document.getElementById('cartModal');
  if (cartModal) {
    cartModal.addEventListener('click', function(e) {
      if (e.target === cartModal) {
        hideCartModal();
      }
    });
  }
  
  // Close modals on escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      if (orderModal && !orderModal.classList.contains('hidden')) {
        hideOrderModal();
      }
      if (cartModal && !cartModal.classList.contains('hidden')) {
        hideCartModal();
      }
    }
  });
});

// Smooth scroll
function smoothScrollTo(element) {
  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Mobile menu toggle
function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu) {
    mobileMenu.classList.toggle('hidden');
  }
}

