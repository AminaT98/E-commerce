# Google Sheet Setup Guide

This website loads all product data dynamically from a Google Sheet. This allows you to manage products without needing a backend or editing code.

## 📋 Step 1: Create Your Google Sheet

1. **Create a new Google Sheet** or use an existing one
2. **Set up the columns** in this exact order (Row 1 is headers):

   | id | name | price | originalPrice | category | gender | description | image | stock | status |
   |----|------|-------|---------------|----------|--------|-------------|-------|-------|--------|

### Column Descriptions:

- **id** (Number): Unique product ID (1, 2, 3, etc.)
- **name** (Text): Product name
- **price** (Number): Current price in MRU
- **originalPrice** (Number, Optional): Original price for discounts
- **category** (Text): perfume, lotion, skincare, powder, oil
- **gender** (Text): men, women, unisex
- **description** (Text): Product description
- **image** (URL): Direct image URL (optional)
- **stock** (Number): Available quantity
- **status** (Text): "available" or "out_of_stock"

### Example Row:

```
1 | Rose Velvet Perfume | 3500 | 4500 | perfume | women | A luxurious long-lasting floral perfume... | https://example.com/image.jpg | 10 | available
```

## 📤 Step 2: Publish Your Sheet

1. In your Google Sheet, click **File** → **Share** → **Publish to web**
2. OR click **File** → **Share** → **Get link** → Change to **Anyone with the link** → **Viewer**
3. Copy the Sheet ID from the URL:
   ```
   https://docs.google.com/spreadsheets/d/1IKUrYzJ7c8EUQkrlM6u-w-X0TC-oemWq0kXThtV-nto/edit
   ```
   The Sheet ID is: **`1IKUrYzJ7c8EUQkrlM6u-w-X0TC-oemWq0kXThtV-nto`** (the long string between `/d/` and `/edit`)

**Note:** Your Sheet ID has been automatically configured in `js/fetchSheet.js`.

## ⚙️ Step 3: Configure the Website

1. Open `js/fetchSheet.js` in your code editor
2. Find the `SHEET_CONFIG` object (around line 3)
3. Update with your Sheet ID:

```javascript
const SHEET_CONFIG = {
  sheetId: "YOUR_SHEET_ID_HERE", // Replace with your actual Sheet ID
  sheetName: "Sheet1", // Change if your sheet tab has a different name
  apiKey: "" // Leave empty for public sheets
};
```

4. **Save the file**

### Example:

If your sheet URL is:
```
https://docs.google.com/spreadsheets/d/1ABC123xyz789/edit
```

Then your Sheet ID is: `1ABC123xyz789`

Update the config to:
```javascript
const SHEET_CONFIG = {
  sheetId: "1ABC123xyz789",
  sheetName: "Sheet1",
  apiKey: ""
};
```

## ✅ Step 4: Test It

1. Open your website in a browser
2. Open browser console (F12)
3. You should see: `Loaded X products from Google Sheet`
4. Products should appear on your pages

## 🔒 Making Your Sheet Public (Required)

For the website to access your sheet, it must be publicly viewable:

1. Click **Share** button in Google Sheets
2. Click **Change to anyone with the link**
3. Set permission to **Viewer**
4. Click **Done**

**Important:** Only the data will be visible, not your Google account or other sheets.

## 📝 Stock Status Logic

### Available Products:
- `stock > 0` AND `status = "available"`
- Shows "Add to Cart" button
- Normal product card styling
- Green "In Stock" badge

### Out of Stock:
- `stock = 0` OR `status = "out_of_stock"`
- Shows "Out of Stock" button (disabled)
- Dimmed product card
- Red "Out of Stock" badge
- Hides WhatsApp order form

### Low Stock:
- `stock < 10` AND `stock > 0`
- Shows "Only X left" badge (orange)

## 🖼️ Adding Product Images

In the `image` column, use:
- **Direct image URLs** (recommended): `https://example.com/product.jpg`
- **Google Drive image URLs**: Share the image → Get shareable link → Change `?id=` to `?id=` and use the direct download link
- **Leave empty**: Website will use category emoji instead

### Google Drive Image Setup:
1. Upload image to Google Drive
2. Right-click → **Share** → **Anyone with the link**
3. Copy the file ID from the URL: `https://drive.google.com/file/d/[FILE_ID]/view`
4. Use this URL format: `https://drive.google.com/uc?export=view&id=[FILE_ID]`

## 🛠️ Troubleshooting

### Products not loading?

1. **Check Sheet ID** in `js/fetchSheet.js`
2. **Check Sheet is public** (Share → Anyone with link)
3. **Check browser console** for errors (F12)
4. **Check column headers** match exactly (case-sensitive for some fields)
5. **Verify data format** - numbers should be numbers, not text

### Fallback products showing?

If the sheet fails to load, the website uses fallback products. Check:
- Sheet ID is correct
- Sheet is published/public
- Column names are correct
- No empty rows at the top (headers should be row 1)

### Products showing but images not working?

- Verify image URLs are direct links (not Google Drive sharing links)
- Check images are accessible publicly
- Use the Google Drive direct link format above

## 📊 Sheet Template

Here's a ready-to-use template. Copy this into your Google Sheet:

| id | name | price | originalPrice | category | gender | description | image | stock | status |
|----|------|-------|---------------|----------|--------|-------------|-------|-------|--------|
| 1 | Rose Velvet Perfume | 3500 | 4500 | perfume | women | A luxurious long-lasting floral perfume with warm undertones... | https://example.com/rose.jpg | 10 | available |
| 2 | Ocean Breeze Perfume | 4000 | | perfume | unisex | Fresh and invigorating aquatic fragrance... | https://example.com/ocean.jpg | 5 | available |
| 3 | Lavender Body Lotion | 2800 | | lotion | women | Nourishing body lotion enriched with lavender... | | 0 | out_of_stock |

## 🎉 That's It!

Your website will now load products automatically from your Google Sheet. Just update the sheet to add, edit, or remove products - no code changes needed!

---

**Need Help?** Check the browser console (F12) for any error messages.

