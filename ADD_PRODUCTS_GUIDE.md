# How to Add Products to Your Google Sheet

This guide will help you add products to your Google Sheet so they appear on your website.

## 📝 Quick Steps

1. **Open your Google Sheet**: [Click here](https://docs.google.com/spreadsheets/d/1IKUrYzJ7c8EUQkrlM6u-w-X0TC-oemWq0kXThtV-nto/edit)

2. **Make sure your sheet is public** (if not done already):
   - Click **Share** button (top right)
   - Click **Change to anyone with the link**
   - Set permission to **Viewer**
   - Click **Done**

3. **Add products starting from Row 2** (Row 1 is the header row)

## 📋 Column Format

Your sheet should have these columns in this exact order:

| Column | Description | Example | Required |
|--------|-------------|---------|----------|
| **id** | Unique number (1, 2, 3, ...) | `1` | ✅ Yes |
| **name** | Product name | `Rose Velvet Perfume` | ✅ Yes |
| **price** | Price in MRU (number) | `3500` | ✅ Yes |
| **originalPrice** | Original price for discounts | `4500` or leave empty | ❌ Optional |
| **category** | perfume, lotion, skincare, powder, oil | `perfume` | ✅ Yes |
| **gender** | men, women, unisex | `women` | ✅ Yes |
| **description** | Product description | `A luxurious perfume...` | ✅ Yes |
| **image** | Image URL or leave empty | `https://example.com/image.jpg` | ❌ Optional |
| **stock** | Available quantity (number) | `10` | ✅ Yes |
| **status** | available or out_of_stock | `available` | ✅ Yes |

## 📝 Example Product Rows

Copy these examples and fill in your own products:

### Example 1: Perfume (with discount)
```
id: 1
name: Rose Velvet Perfume
price: 3500
originalPrice: 4500
category: perfume
gender: women
description: A luxurious long-lasting floral perfume with warm undertones of rose, jasmine, and vanilla. Perfect for daytime elegance.
image: (leave empty or add image URL)
stock: 10
status: available
```

### Example 2: Body Lotion (no discount)
```
id: 2
name: Lavender Dream Body Lotion
price: 2800
originalPrice: (leave empty)
category: lotion
gender: women
description: Nourishing body lotion enriched with lavender essential oils and shea butter. Leaves skin soft and delicately scented.
image: (leave empty or add image URL)
stock: 15
status: available
```

### Example 3: Skincare Serum
```
id: 3
name: Vitamin C Brightening Serum
price: 4200
originalPrice: (leave empty)
category: skincare
gender: unisex
description: Powerful antioxidant serum with 20% vitamin C to brighten, even skin tone, and reduce dark spots. Suitable for all skin types.
image: (leave empty or add image URL)
stock: 8
status: available
```

### Example 4: Body Powder
```
id: 4
name: Silk Body Powder
price: 2500
originalPrice: (leave empty)
category: powder
gender: women
description: Ultra-fine talc-free body powder with a soft, silky finish. Absorbs moisture and leaves skin feeling smooth.
image: (leave empty or add image URL)
stock: 5
status: available
```

### Example 5: Beauty Oil
```
id: 5
name: Argan Beauty Oil
price: 3800
originalPrice: (leave empty)
category: oil
gender: unisex
description: 100% pure argan oil for face, hair, and body. Rich in vitamin E and essential fatty acids. A true beauty multitasker.
image: (leave empty or add image URL)
stock: 0
status: out_of_stock
```

## ✅ Step-by-Step: Adding Your First Product

1. **Open Row 2** (the first data row below headers)

2. **Fill in each column**:

   - **Column A (id)**: Type `1`
   - **Column B (name)**: Type your product name, e.g., `Rose Velvet Perfume`
   - **Column C (price)**: Type the price in MRU, e.g., `3500` (no decimal points)
   - **Column D (originalPrice)**: Type original price if on sale, or leave empty
   - **Column E (category)**: Type one of: `perfume`, `lotion`, `skincare`, `powder`, `oil`
   - **Column F (gender)**: Type one of: `men`, `women`, `unisex`
   - **Column G (description)**: Type product description
   - **Column H (image)**: Leave empty or paste an image URL
   - **Column I (stock)**: Type the quantity, e.g., `10`
   - **Column J (status)**: Type `available` or `out_of_stock`

3. **Save** - Google Sheets auto-saves

4. **Test**: Open your website and check if the product appears

## 🖼️ Adding Product Images (Optional)

You have three options:

### Option 1: Direct Image URL (Easiest)
- Upload image to any image hosting service (Imgur, Cloudinary, etc.)
- Copy the direct image URL
- Paste in the `image` column

### Option 2: Google Drive Image
1. Upload image to Google Drive
2. Right-click → **Share** → **Anyone with the link** → **Viewer**
3. Copy the file ID from URL: `https://drive.google.com/file/d/[FILE_ID]/view`
4. Use this format: `https://drive.google.com/uc?export=view&id=[FILE_ID]`
5. Paste in the `image` column

### Option 3: Leave Empty
- If you leave the `image` column empty, the website will show a category emoji (🌸 for perfume, 🧴 for lotion, etc.)

## 📊 Stock Status Guide

### Available Products
- **stock**: Any number greater than 0 (e.g., `10`, `5`, `1`)
- **status**: `available`
- Result: ✅ Product shows "Add to Cart" button, green "In Stock" badge

### Out of Stock Products
- **stock**: `0` OR
- **status**: `out_of_stock`
- Result: ❌ Product shows "Out of Stock" button (disabled), red badge

### Low Stock Warning
- **stock**: Less than 10 but greater than 0 (e.g., `5`, `3`, `1`)
- **status**: `available`
- Result: ⚠️ Product shows "Only X left" orange badge

## 💡 Tips

1. **IDs should be unique**: Each product needs a different ID number (1, 2, 3, 4...)

2. **Prices in MRU**: Use whole numbers only (3500, not 3500.50)

3. **Categories must match exactly**: 
   - Use lowercase: `perfume`, `lotion`, `skincare`, `powder`, `oil`
   - No spaces or typos

4. **Status values**:
   - Use: `available` or `out_of_stock`
   - Case-sensitive (lowercase)

5. **Original Price**: 
   - Leave empty if no discount
   - Must be higher than current price for discount to show

6. **Stock numbers**: 
   - Use whole numbers only (10, not 10.5)
   - 0 = out of stock

## 🔄 Updating Products

- **Edit**: Just click on any cell and change the value
- **Delete**: Right-click the row number → Delete row
- **Add more**: Add a new row below existing products
- Changes appear on your website immediately (may need to refresh)

## ✅ Checklist Before Testing

- [ ] Sheet is set to "Anyone with the link" → "Viewer"
- [ ] Headers are in Row 1 (id, name, price, etc.)
- [ ] Products start from Row 2
- [ ] All required columns are filled
- [ ] IDs are unique numbers (1, 2, 3...)
- [ ] Prices are numbers only (no currency symbols)
- [ ] Status is either `available` or `out_of_stock`
- [ ] Stock is a number (0 or higher)

## 🚀 Test Your Products

1. Add at least one product to your sheet
2. Make sure sheet is public
3. Open your website: `index.html`
4. Open browser console (F12)
5. Look for: `Loaded X products from Google Sheet`
6. Your products should appear!

## ❓ Troubleshooting

**Products not showing?**
- Check sheet is public (Share → Anyone with link)
- Check browser console for errors (F12)
- Verify column headers match exactly
- Make sure Row 1 is headers, Row 2+ has products

**Wrong prices or data?**
- Check numbers are actual numbers (not text)
- Verify no currency symbols (just numbers)
- Check MRU format (whole numbers only)

**Images not showing?**
- Verify image URLs are direct links
- Check images are publicly accessible
- Use the Google Drive format if needed

---

**Need help?** Check `GOOGLE_SHEET_SETUP.md` for more detailed setup instructions.

