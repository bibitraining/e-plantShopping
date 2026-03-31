# e-plantShopping

**Paradise Nursery** — A React + Redux shopping cart application for an online plant shop.

## About

Paradise Nursery is a single-page React application that allows users to browse and purchase a variety of houseplants. Built as the final project for the IBM "Developing Front-End Apps with React" course.

## Features

- 🌿 Landing page with background image and "Get Started" button
- 🛍️ Product listing page with 3 plant categories (6+ plants each)
- 🛒 Shopping cart with add, remove, increment, decrement functionality
- ⚡ Redux Toolkit for global state management
- 📱 Responsive design

## Tech Stack

- React 18 (Vite)
- Redux Toolkit
- React-Redux
- CSS3

## Getting Started

```bash
npm install
npm run dev
```

## Deployment

```bash
npm run deploy
```

## Project Structure

```
src/
├── App.jsx         # Main app + landing page
├── App.css         # Global styles
├── ProductList.jsx # Plant listing page
├── CartItem.jsx    # Shopping cart page
├── CartSlice.jsx   # Redux slice
├── store.js        # Redux store
└── main.jsx        # Entry point with Provider
```

## License

MIT
