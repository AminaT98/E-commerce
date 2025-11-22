// Google Sheets Product Data Fetcher
// Configuration
const SHEET_CONFIG = {
  // Your Google Sheet ID (from the sheet URL)
  sheetId: "1IKUrYzJ7c8EUQkrlM6u-w-X0TC-oemWq0kXThtV-nto",
  // Sheet name/tab name (default is usually "Sheet1" or the first sheet)
  sheetName: "Sheet1",
  // API key (optional, for private sheets - leave empty for public sheets)
  apiKey: ""
};

// Fallback products (used if sheet fails to load)
const FALLBACK_PRODUCTS = [
  {
    id: 1,
    name: "Rose Velvet Perfume",
    price: 35,
    originalPrice: 45,
    category: "perfume",
    gender: "women",
    description: "A luxurious long-lasting floral perfume with warm undertones of rose, jasmine, and vanilla.",
    image: "",
    stock: 10,
    status: "available",
    inStock: true
  }
];

// Parse Google Sheets gviz JSON format
function parseSheetData(gvizData) {
  try {
    const table = gvizData.table;
    const rows = table.rows;
    
    if (!rows || rows.length === 0) {
      console.warn('No rows found in sheet');
      return [];
    }
    
    // Get headers from first row
    const cols = table.cols || [];
    const headers = cols.map(col => col.label || col.id);
    
    // Map column names to indices (case-insensitive)
    const getColumnIndex = (name) => {
      const lowerName = name.toLowerCase();
      return headers.findIndex(h => h.toLowerCase() === lowerName);
    };
    
    const idIndex = getColumnIndex('id');
    const nameIndex = getColumnIndex('name');
    const priceIndex = getColumnIndex('price');
    const originalPriceIndex = getColumnIndex('originalPrice');
    const categoryIndex = getColumnIndex('category');
    const genderIndex = getColumnIndex('gender');
    const descriptionIndex = getColumnIndex('description');
    const imageIndex = getColumnIndex('image');
    const stockIndex = getColumnIndex('stock');
    const statusIndex = getColumnIndex('status');
    
    const products = [];
    
    rows.forEach((row, rowIndex) => {
      try {
        // Skip header row if data starts from row 2
        if (rowIndex === 0 && isNaN(parseInt(row.c[idIndex]?.v))) {
          return; // Skip header row
        }
        
        const getValue = (index) => {
          return row.c && row.c[index] ? (row.c[index].v || row.c[index].f || '') : '';
        };
        
        const id = parseInt(getValue(idIndex)) || rowIndex + 1;
        const name = String(getValue(nameIndex) || '').trim();
        const price = parseFloat(getValue(priceIndex)) || 0;
        const originalPrice = parseFloat(getValue(originalPriceIndex)) || null;
        const category = String(getValue(categoryIndex) || '').toLowerCase().trim();
        const gender = String(getValue(genderIndex) || 'unisex').toLowerCase().trim();
        const description = String(getValue(descriptionIndex) || '').trim();
        const image = String(getValue(imageIndex) || '').trim();
        const stock = parseInt(getValue(stockIndex)) || 0;
        const status = String(getValue(statusIndex) || 'available').toLowerCase().trim();
        
        // Skip if essential fields are missing
        if (!name || price <= 0) {
          console.warn(`Skipping row ${rowIndex + 1}: missing name or price`);
          return;
        }
        
        // Determine if product is in stock
        const inStock = stock > 0 && (status === 'available' || status === '');
        
        // Validate originalPrice - must be higher than price to show discount
        let validOriginalPrice = originalPrice || null;
        if (validOriginalPrice && validOriginalPrice <= price) {
          validOriginalPrice = null; // Don't show discount if original price is not higher
        }
        
        products.push({
          id: id,
          name: name,
          price: price,
          originalPrice: validOriginalPrice,
          category: category,
          gender: gender,
          description: description,
          image: image,
          stock: stock,
          status: status,
          inStock: inStock
        });
      } catch (error) {
        console.error(`Error parsing row ${rowIndex + 1}:`, error);
      }
    });
    
    return products;
  } catch (error) {
    console.error('Error parsing sheet data:', error);
    return [];
  }
}

// Fetch products from Google Sheet
async function fetchProductsFromSheet() {
  try {
    const { sheetId, sheetName, apiKey } = SHEET_CONFIG;
    
    if (!sheetId || sheetId === 'YOUR_SHEET_ID_HERE') {
      console.warn('Sheet ID not configured. Using fallback products.');
      return FALLBACK_PRODUCTS;
    }
    
    // Construct URL
    let url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(sheetName)}`;
    
    if (apiKey) {
      url += `&key=${apiKey}`;
    }
    
    // Fetch data
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const text = await response.text();
    
    // Remove the prefix that Google adds: "google.visualization.Query.setResponse("
    const jsonText = text.replace(/^.*?\(/, '').replace(/\);?\s*$/, '');
    const data = JSON.parse(jsonText);
    
    const products = parseSheetData(data);
    
    if (products.length === 0) {
      console.warn('No products found in sheet. Using fallback.');
      return FALLBACK_PRODUCTS;
    }
    
    console.log(`Loaded ${products.length} products from Google Sheet`);
    return products;
  } catch (error) {
    console.error('Error fetching products from sheet:', error);
    console.log('Using fallback products');
    return FALLBACK_PRODUCTS;
  }
}

// Global products variable (will be populated after fetch)
let products = [];

// Initialize products on page load
async function initializeProducts() {
  const loadingElement = document.getElementById('productsLoading');
  if (loadingElement) {
    loadingElement.classList.remove('hidden');
  }
  
  try {
    products = await fetchProductsFromSheet();
    
    // Dispatch custom event that products are loaded
    window.dispatchEvent(new CustomEvent('productsLoaded', { detail: products }));
    
    // Update global products variable for backward compatibility
    window.products = products;
    
    return products;
  } catch (error) {
    console.error('Error initializing products:', error);
    products = FALLBACK_PRODUCTS;
    window.products = products;
    return products;
  } finally {
    if (loadingElement) {
      loadingElement.classList.add('hidden');
    }
  }
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeProducts);
} else {
  initializeProducts();
}

