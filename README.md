# EyewearShop (Berkah Lens)

A modern eyewear e-commerce web application separated into a **React + Vite + Tailwind CSS** frontend and a **Node.js + Express** REST API backend, deployed on Vercel.

## Live Demo

- **Website**: [https://eyewear-shop-puce.vercel.app](https://eyewear-shop-puce.vercel.app)

## Preview

### Landing Page (Hero)
![Landing Page Hero](docs/screenshots/home-hero.png)

### Featured Products
![Featured Products](docs/screenshots/home-featured.png)

### Shop Catalog & Product Detail
| Shop Catalog | Product Detail |
| :---: | :---: |
| ![Shop Catalog](docs/screenshots/shop.png) | ![Product Detail](docs/screenshots/product-detail.png) |

## Project Structure

```text
EyewearShop/
├── backend/    # Node.js Express REST API
├── frontend/   # React + Vite + Tailwind CSS SPA
└── docs/       # Project screenshots & documentation
```

## Features

- **Storefront**: Hero video banner, featured products, collection filtering (`2026 Collection`, `Salon Collection`), product detail page, and live search overlay.
- **Shopping Cart & Checkout**: Persistent cart, quantity controls, checkout modal, and order confirmation.
- **User Accounts**: Registration, login (JWT), profile management, and order history.
- **Admin Panel**: Dashboard metrics, product CRUD, and order status management.

## Local Development

### 1. Backend
```bash
cd backend
npm install
npm run dev
```
Runs at `http://localhost:5000`.

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs at `http://localhost:5173`. Set `VITE_API_URL` in `frontend/.env` if needed.
