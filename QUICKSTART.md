# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Configure WhatsApp Number
Open `assets/script.js` and update line 3:
```javascript
whatsappNumber: "1234567890", // Replace with your WhatsApp number
```
**Format**: Country code + number (no + or spaces)
- Example: `1234567890` (US)
- Example: `447911123456` (UK)
- Example: `919876543210` (India)

### Step 2: Open in Browser
Simply double-click `index.html` to open in your browser!

Or use a local server:
```bash
# Python
python -m http.server 8000

# Node.js
npx http-server
```

Then visit: `http://localhost:8000`

### Step 3: Test Ordering
1. Click on any product
2. Click "Order via WhatsApp"
3. Fill in the form
4. Submit - WhatsApp opens with pre-filled message!

## ✨ Features Ready to Use

- ✅ Homepage with featured products
- ✅ Product listing with filters
- ✅ Product detail pages
- ✅ WhatsApp ordering system
- ✅ Pay on Delivery badges
- ✅ Responsive design (mobile-friendly)
- ✅ Search functionality
- ✅ Category & gender filters

## 📝 Adding Products

Edit `data/products.js` and add new products following the existing format:
```javascript
{
  id: 19, // Next available ID
  name: "Your Product Name",
  price: 35,
  category: "perfume", // or lotion, skincare, powder, oil
  gender: "women", // or men, unisex
  description: "Product description",
  image: "images/your-image.jpg", // Optional
  inStock: true
}
```

## 🎨 Customization

- **Colors**: Edit Tailwind config in each HTML file
- **Fonts**: Change font imports in HTML `<head>`
- **Content**: Edit text directly in HTML files
- **Styles**: Edit `assets/styles.css`

## 📦 File Structure

```
├── index.html          # Homepage
├── products.html       # Product listing
├── product.html        # Product details
├── contact.html        # Contact page
├── data/
│   └── products.js     # Product data
└── assets/
    ├── script.js       # JavaScript functions
    └── styles.css      # Custom styles
```

## ⚠️ Important Notes

- All product images currently use emoji placeholders
- To add real images: Create an `images/` folder and update `image` field in `products.js`
- WhatsApp number must be in international format (no + or spaces)
- No backend/server required - fully static!

## 🆘 Need Help?

Check the full `README.md` for detailed documentation.

---

**Happy Selling! 💄✨**

