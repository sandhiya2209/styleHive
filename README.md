# StyleHive Fashion 🛍️

A fully functional, production-grade women's fashion e-commerce website built with pure HTML, CSS, and JavaScript — inspired by Nykaa Fashion. No frameworks, no dependencies, no build tools required.

---

## 📸 Overview

StyleHive Fashion is a single-page e-commerce storefront for women's clothing. It replicates the core shopping experience of a real-world fashion platform including product browsing, filtering, quick view, cart management, and more — all in a single `.html` file.

---

## ✨ Features

### 🧭 Navigation & Layout
- Promotional top bar with offer announcements
- Sticky header with logo, live search bar, account, wishlist, and cart icon with item count badge
- Category navigation bar (All Women, Tops, Dresses, Ethnic Wear, Bottoms, Co-ords, Activewear, Lingerie, Accessories, Footwear, Sale)
- Breadcrumb trail showing current category and total item count

### 🗂️ Sidebar Filters
- **Category** — multi-select with item counts
- **Price Range** — interactive slider with live label update
- **Brand** — multi-select checkboxes (H&M, Zara, AND, W for Woman, Biba, Mango, Forever 21)
- **Size Grid** — toggle buttons (XS–4XL)
- **Color Swatches** — visual dot pickers with active highlight
- **Ratings** — filter by star rating threshold
- **Occasion** — Casual, Party & Festive, Formal, Wedding, Beach & Resort
- Active filter tags displayed above the grid with individual remove buttons and "Clear All"

### 🛒 Product Grid
- 40 products across 4 pages (16 per page)
- 4-column default layout, switchable to 3-column
- Sort by: Most Popular, What's New, Price Low→High, Price High→Low, Customer Rating, Best Discount
- Each product card includes:
  - Product image with smooth hover zoom
  - Badges: `NEW`, `TRENDING`, `BESTSELLER`, `SALE`
  - Discount percentage pill
  - Color variant dots (with overflow count)
  - Brand name, product title (2-line clamp)
  - Star rating + review count
  - Current price, original price (strikethrough), % savings
  - Wishlist toggle button (heart icon, appears on hover)
  - Quick View overlay button (appears on hover)
  - Add to Bag button

### 🔍 Quick View Modal
- Slides up with product image, brand, full name
- Price breakdown with discount pill
- Star rating and review count
- Size selector (toggleable buttons)
- Color swatch selector
- Add to Bag + Wishlist action buttons
- Click outside to dismiss

### 🛍️ Cart Drawer
- Slides in from the right
- Displays all added items with image, name, brand, size, price
- Quantity increment / decrement controls
- Individual item removal
- Running total price
- Proceed to Checkout button
- Click overlay to close

### 🔔 UI Feedback
- Toast notifications for: Add to Bag, Wishlist toggle, filter clear
- Smooth CSS animations on modal open, card hover, button interactions

### 📄 Pagination
- 4 pages with previous/next navigation
- Active page highlight
- Smooth scroll to top on page change

### 🦶 Footer
- Brand description and social media icons
- Quick Links, Customer Care, and Company columns
- Payment method icons (Visa, Mastercard, UPI, Net Banking, COD)
- Copyright line

---

## 🗂️ File Structure

```
stylehive-fashion/
└── nykaa-fashion.html     # Complete single-file application
└── README.md              # Project documentation
```

All HTML, CSS, and JavaScript are contained within `nykaa-fashion.html`. No external files, bundlers, or servers are needed.

---

## 🚀 Getting Started

### Option 1 — Open Directly
Just double-click `nykaa-fashion.html` to open it in any modern browser. No setup required.

### Option 2 — Local Server (recommended for best experience)
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .
```
Then open `http://localhost:8000/nykaa-fashion.html` in your browser.

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Layout, animations, responsive design |
| Vanilla JavaScript | All interactivity and state management |
| Google Fonts | Cormorant Garamond (display) + DM Sans (body) |
| Unsplash | Product imagery (CDN, no download needed) |

No npm, no webpack, no React, no jQuery — zero dependencies.

---

## 🎨 Design System

### Typography
- **Display / Logo:** Cormorant Garamond (serif) — elegant, editorial
- **Body / UI:** DM Sans (sans-serif) — clean, modern

### Color Palette

| Token | Value | Usage |
|---|---|---|
| `--primary` | `#e8144d` | Brand red, buttons, highlights |
| `--primary-dark` | `#c0103f` | Hover states |
| `--black` | `#111111` | Headings, prices |
| `--gray` | `#666666` | Secondary text |
| `--border` | `#e8e8e8` | Card and input borders |
| `--green` | `#27ae60` | Discount savings text |
| `--star` | `#f5a623` | Star ratings |
| `--sale` | `#ff4500` | Sale nav item |

### Badges
| Badge | Color |
|---|---|
| NEW | Purple `#6c3ac7` |
| SALE | Red `#e8144d` |
| TRENDING | Green `#0a8a4b` |
| BESTSELLER | Orange `#e07b00` |

---

## 📱 Responsive Design

| Breakpoint | Behavior |
|---|---|
| `> 1100px` | 4-column product grid, full sidebar |
| `768px – 1100px` | 3-column product grid |
| `< 768px` | 2-column grid, sidebar hidden, modal stacks vertically, footer 2-column |

---

## ⚙️ Customisation Guide

### Changing Brand Colors
Edit the CSS variables at the top of the `<style>` block:
```css
:root {
  --primary: #e8144d;       /* Change to your brand color */
  --primary-dark: #c0103f;  /* Darker shade for hover */
}
```

### Adding / Editing Products
Products are defined in the `PRODUCTS` array in the `<script>` block:
```javascript
{
  id: 1,
  brand: "H&M",
  name: "Ribbed Jersey Midi Dress",
  price: 1299,          // Current price in ₹
  old: 2499,            // Original price in ₹
  colors: ["#e8144d", "#1a1a2e", "#f5f5dc"],
  sizes: ["XS","S","M","L","XL"],
  rating: 4.5,
  reviews: 1204,
  badge: "new",         // "new" | "sale" | "trending" | "bestseller"
  img: "https://..."    // Product image URL
}
```

### Changing Items Per Page
```javascript
const PER_PAGE = 16;  // Increase or decrease as needed
```

### Switching Currency
Search for `₹` in the script block and replace with your preferred currency symbol.

---

## 🔮 Potential Enhancements

- Backend integration (Node.js / Django / Firebase) for real product data
- User authentication (login, signup, order history)
- Persistent cart using `localStorage` or a database
- Real payment gateway (Razorpay, Stripe)
- Product detail page with image gallery
- Search with live results / autocomplete
- Infinite scroll instead of pagination
- Product reviews and Q&A section
- Size guide modal
- Recently viewed / recommended products
- PWA support (offline-capable, installable)

---

## 📄 License

This project is open-source and free to use for personal and commercial projects. Product images are sourced from [Unsplash](https://unsplash.com) and are subject to the Unsplash License.

---

## 🙏 Acknowledgements

- Design inspired by [Nykaa Fashion](https://nykaafashion.com)
- Product images via [Unsplash](https://unsplash.com)
- Fonts via [Google Fonts](https://fonts.google.com)

---

*Built with ❤️ as a single-file frontend project.*
