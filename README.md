# 🛍️ Live E-Commerce Product Explorer

> Real products. Real data. Zero backend.  
> A dynamic product explorer that fetches live data from an API and lets you search and filter instantly.

---

## ✨ Key Features

- **Live API Integration** — Fetches real product data from [FakeStore API](https://fakestoreapi.com) using `async/await` and the Fetch API.
- **Skeleton Loading Screens** — YouTube-style shimmer placeholders appear while data loads — no boring spinners.
- **Live Search** — Type anything in the search bar and the product grid filters instantly in real-time.
- **Category Filters** — One-click filter buttons for All, Electronics, Jewelery, Men's, and Women's clothing.
- **Combined Filtering** — Search and category filters work together simultaneously.
- **LocalStorage Caching** — API response is cached for 10 minutes. Page refreshes load instantly without hitting the API again.
- **Error Handling** — If the API fails or there's no internet, a clean error state appears with a "Try Again" retry button.
- **Smooth Animations** — Product cards fade in with a staggered animation on load.
- **Mobile-First Responsive** — CSS Grid layout adapts perfectly from mobile to desktop.

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Semantic structure and layout |
| CSS3 | CSS Grid, skeleton shimmer, hover effects, animations |
| JavaScript ES6 | Fetch API, async/await, LocalStorage cache, DOM rendering |

---

## 🚀 How to Run Locally

1. Clone the repository:
```bash
   git clone https://github.com/babluverse/product_explorer.git
```

2. Open the project folder:
```bash
   cd product_explorer
```

3. Open `index.html` directly in your browser — no setup, no dependencies needed.

> ⚠️ Requires an active internet connection to fetch products from FakeStore API.

---

## 📁 Project Structure

product_explorer/

│

├── index.html       # App structure, skeleton loaders, error state

├── style.css        # Grid layout, skeleton shimmer, card hover effects

└── script.js        # API fetch, cache logic, search and filter logic

---

## 🌐 Live Demo

🔗 [View Live on GitHub Pages](https://babluverse.github.io/product_explorer)

---

*Built with vanilla HTML, CSS, and JavaScript — no frameworks, no libraries.*