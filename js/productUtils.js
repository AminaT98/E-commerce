// Product Utility Functions for Rendering

// Get category emoji
function getCategoryEmoji(category) {
  const emojis = {
    'perfume': '🌸',
    'lotion': '🧴',
    'skincare': '✨',
    'powder': '💫',
    'oil': '💧'
  };
  return emojis[category?.toLowerCase()] || '✨';
}

// Check if product is in stock
function isProductInStock(product) {
  if (!product) return false;
  return product.inStock === true || 
         (product.stock > 0 && (product.status === 'available' || !product.status));
}

// Format stock status badge
function getStockBadge(product) {
  if (!isProductInStock(product)) {
    return '<span class="badge-out-of-stock px-2 py-1 text-xs font-semibold rounded-full">Out of Stock</span>';
  }
  
  if (product.stock && product.stock < 10) {
    return `<span class="badge-low-stock px-2 py-1 text-xs font-semibold rounded-full">Only ${product.stock} left</span>`;
  }
  
  return '<span class="badge-in-stock px-2 py-1 text-xs font-semibold rounded-full">In Stock</span>';
}

// Render product card HTML
function renderProductCard(product) {
  const isInStock = isProductInStock(product);
  const emoji = getCategoryEmoji(product.category);
  const stockBadge = getStockBadge(product);
  const discountBadge = product.originalPrice ? `
    <span class="badge-discount absolute top-2 right-2 text-xs px-2 py-1">
      ${Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
    </span>
  ` : '';
  
  const outOfStockOverlay = !isInStock ? `
    <div class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-2xl">
      <span class="text-white font-semibold">Out of Stock</span>
    </div>
  ` : '';
  
  return `
    <div class="product-card bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl ${!isInStock ? 'opacity-75' : ''}">
      <a href="product.html?id=${product.id}">
        <div class="aspect-square bg-gray-100 relative overflow-hidden">
          ${product.image ? `
            <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover" loading="lazy" onerror="this.parentElement.innerHTML='<div class=\\'w-full h-full flex items-center justify-center text-6xl\\'>${emoji}</div>'">
          ` : `
            <div class="w-full h-full flex items-center justify-center text-6xl">
              ${emoji}
            </div>
          `}
          ${discountBadge}
          ${outOfStockOverlay}
        </div>
        <div class="p-4">
          <div class="flex items-start justify-between mb-2">
            <h3 class="font-semibold text-gray-800 line-clamp-1 flex-1 mr-2">${product.name}</h3>
            ${stockBadge}
          </div>
          <p class="text-sm text-gray-600 mb-3 line-clamp-2">${product.description}</p>
          <div class="flex items-center justify-between mb-3">
            <div>
              ${product.originalPrice ? `
                <span class="text-lg font-bold text-muted-rose">${formatPrice(product.price)}</span>
                <span class="text-sm text-gray-500 line-through ml-2">${formatPrice(product.originalPrice)}</span>
              ` : `
                <span class="text-lg font-bold text-muted-rose">${formatPrice(product.price)}</span>
              `}
            </div>
            <span class="text-xs text-gray-500 capitalize bg-soft-pink px-2 py-1 rounded-full">${product.category}</span>
          </div>
          <button 
            onclick="event.preventDefault(); ${isInStock ? `if(addToCart(${product.id}, 1)) { alert('Added to cart!'); updateCartBadge(); }` : `alert('This product is out of stock.');`}"
            class="w-full bg-soft-pink hover:bg-muted-rose text-gray-700 hover:text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm ${!isInStock ? 'opacity-50 cursor-not-allowed' : ''}"
            ${!isInStock ? 'disabled' : ''}
          >
            ${isInStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </a>
    </div>
  `;
}

// Render product grid
function renderProductGrid(products, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  if (products.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-12">
        <div class="text-6xl mb-4">🔍</div>
        <h3 class="text-2xl font-display mb-2">No products found</h3>
        <p class="text-gray-600">Try adjusting your filters</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = products.map(product => renderProductCard(product)).join('');
}

// Render loading skeleton
function renderLoadingSkeleton(count = 8, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = Array(count).fill(0).map(() => `
    <div class="product-card bg-white rounded-2xl overflow-hidden shadow-md">
      <div class="aspect-square bg-gray-200 skeleton rounded-t-2xl"></div>
      <div class="p-4">
        <div class="h-4 bg-gray-200 skeleton rounded mb-2"></div>
        <div class="h-3 bg-gray-200 skeleton rounded mb-2 w-3/4"></div>
        <div class="h-3 bg-gray-200 skeleton rounded mb-4 w-1/2"></div>
        <div class="h-8 bg-gray-200 skeleton rounded"></div>
      </div>
    </div>
  `).join('');
}

// Wait for products to load
function waitForProducts(callback) {
  if (window.products && window.products.length > 0) {
    callback(window.products);
    return;
  }
  
  window.addEventListener('productsLoaded', function(event) {
    callback(event.detail);
  }, { once: true });
}

