# CarryCraft — Frontend

A React (Vite + Tailwind) storefront for the CarryCraft bag shop, wired up to
your Express/MongoDB backend.

## What's included

- **Shopper side:** browse & search bags, product detail pages, cart,
  checkout, order history, register/login.
- **Admin side:** separate login (`/admin/login`), dashboard to add/edit/delete
  products (with image upload) and view/update order statuses.

## Setup

```bash
npm install
cp .env.example .env   # edit VITE_API_URL if your backend isn't on localhost:3000
npm run dev
```

Opens at `http://localhost:5173`. Make sure the backend (see the
`CarryCraft` repo's `README-SETUP.md`) is running first - the backend's CORS
config expects the frontend on `http://localhost:5173`.

## Admin access

Go to `/admin/register` once to create the admin account (you'll need the
`ADMIN_SECRET` set in the backend's `config/development.json`). After that,
use `/admin/login`.

## Project structure

```
src/
  api/axios.js          - configured axios instance (baseURL + cookies)
  context/               - AuthContext (shopper + admin sessions), CartContext
  components/             - Navbar, Footer, ProductCard, route guards
  pages/                  - Home, Shop, ProductDetail, Cart, Checkout, Orders, Login, Register
  pages/admin/            - AdminLogin, AdminRegister, AdminDashboard, ProductFormModal
```

## Building for production

```bash
npm run build
```

Outputs to `dist/`. Deploy behind any static host, and update `VITE_API_URL`
to point at your deployed backend.
