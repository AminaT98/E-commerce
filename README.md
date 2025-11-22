# Luxe Beauty Shop - Static E-Commerce Website

A beautiful, fully responsive, static e-commerce website for a premium beauty shop. Built with vanilla HTML, CSS, JavaScript, and TailwindCSS. No backend required - all product data is stored locally.

## 🌟 Features

- **Fully Static** - No backend, no server required. Runs entirely in the browser
- **Responsive Design** - Mobile-first design that works on all devices
- **WhatsApp Ordering** - Direct WhatsApp integration for easy order placement
- **Pay on Delivery** - No online payment required
- **Product Filtering** - Filter by category, gender, and search functionality
- **Elegant UI** - High-end beauty aesthetic with soft colors and modern design
- **Fast Loading** - Optimized for performance

## 📁 File Structure

```
├── index.html          # Homepage with hero, categories, and featured products
├── products.html       # Product listing page with filters and search
├── product.html        # Single product detail page
├── contact.html        # Contact page with WhatsApp integration
├── README.md          # This file
├── data/
│   └── products.js    # Product data (JavaScript array)
└── assets/
    ├── script.js      # Shared JavaScript utilities
    └── styles.css     # Custom CSS styles
```

## 🚀 Getting Started

### Installation

1. **Clone or Download** the project files to your computer

2. **Open in Browser** - Simply open `index.html` in your web browser. No build step required!

   - Double-click `index.html` to open in your default browser
   - Or use a local server for better development experience:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (with http-server)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```

3. **Configure WhatsApp Number** - Edit `assets/script.js` and update the WhatsApp number:
   ```javascript
   const CONFIG = {
     whatsappNumber: "1234567890", // Replace with your actual WhatsApp number
     currency: "$"
   };
   ```
   **Important**: Use format: country code + number (no + or spaces)
   - Example: `1234567890` (for US number)
   - Example: `447911123456` (for UK number)

## 📱 Pages Overview

### Homepage (`index.html`)
- Hero section with call-to-action
- Category highlights
- Featured products carousel
- Benefits section

### Products Page (`products.html`)
- Complete product grid
- Category filters (Perfume, Lotion, Skincare, Powder, Oils)
- Gender filters (Men, Women, Unisex)
- Search functionality
- Sort by price or name
- Responsive grid layout

### Product Detail Page (`product.html`)
- Large product image
- Product information
- Price display
- Order via WhatsApp button
- Pay on Delivery badge

### Contact Page (`contact.html`)
- WhatsApp contact button
- Store information
- How to order instructions
- Business hours

## 🎨 Customization

### Adding Products

Edit `data/products.js` and add new products to the array:

```javascript
{
  id: 19, // Unique ID
  name: "Product Name",
  price: 35,
  originalPrice: 45, // Optional - for discount
  category: "perfume", // perfume, lotion, skincare, powder, oil
  gender: "women", // men, women, unisex
  description: "Product description here",
  image: "images/product-image.jpg", // Path to image (optional)
  inStock: true
}
```

### Styling

The design uses TailwindCSS via CDN. Custom colors and fonts are defined in each HTML file's Tailwind config:

```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        'soft-pink': '#F7E8EE',
        'warm-neutral': '#FAF7F3',
        'rose-beige': '#E5D2CE',
        'muted-rose': '#C199A0',
      }
    }
  }
}
```

### Custom Styles

Edit `assets/styles.css` to add custom animations, transitions, or styles.

## 💬 WhatsApp Order System

### How It Works

1. Customer clicks "Order via WhatsApp" button
2. A modal form appears asking for:
   - Name
   - Phone
   - Address
   - Quantity
   - Notes (optional)
3. On submission, WhatsApp opens with a pre-filled message:
   ```
   New Order
   Name: John Doe
   Phone: +1234567890
   Address: 123 Main St, City
   Product: Rose Velvet Perfume
   Quantity: 2
   Price: $35
   Notes: Please deliver before 5 PM
   ```

### Configuration

The WhatsApp number is configured in `assets/script.js`:

```javascript
const CONFIG = {
  whatsappNumber: "1234567890", // Your WhatsApp number
  currency: "$"
};
```

**Format**: Country code + number (no + or spaces)
- Example: `1234567890` (US)
- Example: `447911123456` (UK)
- Example: `919876543210` (India)

### Testing

To test WhatsApp ordering:
1. Update the WhatsApp number in `assets/script.js`
2. Open the site in your browser
3. Click "Order via WhatsApp" on any product
4. Fill in the form
5. Submit - it will open WhatsApp Web/app with pre-filled message

## 📦 Product Categories

- **Perfumes** - Long-lasting fragrances for all occasions
- **Lotions** - Nourishing body lotions and moisturizers
- **Skincare** - Serums, creams, and treatments
- **Powders** - Body powders for smooth, silky skin
- **Oils** - Beauty oils for face, hair, and body

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Notes

- **Images**: Product images use emoji placeholders. Replace with actual product images by updating the `image` field in `products.js` and adding image files to an `images/` directory.
- **No Backend**: This is a fully static site. All product data is loaded from `data/products.js`.
- **SEO**: Meta tags are included in each HTML file for better SEO.
- **Performance**: Uses CDN for TailwindCSS and Google Fonts. All scripts are optimized for fast loading.

## 🔧 Troubleshooting

### WhatsApp link not working
- Check that the phone number in `assets/script.js` is correct
- Format should be: country code + number (no + or spaces)
- Make sure WhatsApp is installed on your device

### Products not loading
- Check browser console for JavaScript errors
- Ensure `data/products.js` is loaded correctly
- Verify file paths are correct

### Styles not applying
- Check internet connection (TailwindCSS loads from CDN)
- Verify TailwindCSS CDN link is present in HTML `<head>`

## 📄 License

This project is free to use and modify for personal or commercial purposes.

## 🎨 Color Palette

- Soft Pink: `#F7E8EE`
- Warm Neutral: `#FAF7F3`
- Rose Beige: `#E5D2CE`
- Muted Rose: `#C199A0`
- Dark Text: `#111111`

## 📧 Support

For questions or support, contact via WhatsApp using the contact page.

---

**Built with ❤️ for premium beauty shops**

