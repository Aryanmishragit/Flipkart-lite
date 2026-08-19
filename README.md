# Flipkart Lite

A responsive e-commerce frontend built with React and Vite. The project demonstrates reusable components, client-side routing, searchable product discovery, and persistent cart state.

## Features

- Responsive product catalogue
- Product search by name or category
- Product detail pages with route-based navigation
- Add products to cart
- Increase and decrease cart quantities
- Cart persistence with `localStorage`
- Shared cart state with React Context
- Accessible navigation and semantic product cards
- ESLint checks and automated CI build validation

## Tech Stack

- React 19
- React Router
- Vite
- JavaScript (ES modules)
- CSS
- GitHub Actions

## Project Structure

```text
src/
├── components/   # Reusable UI components
├── context/      # Shared cart state
├── data/         # Product catalogue
├── pages/        # Route-level pages
├── App.jsx       # Application routes and navigation
└── main.jsx      # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Engineering Notes

Cart state is managed with React Context so product and cart pages share state without prop drilling. The state is synchronized to `localStorage`, allowing the cart to survive page refreshes.

The GitHub Actions workflow runs dependency installation, linting, and a production Vite build on pull requests and pushes to `main`.

## Roadmap

- Add category filters and sorting
- Add automated component and integration tests
- Replace local product data with a backend/API
- Add authentication and order history
- Add production deployment

## Author

**Aryanmishragit**

Built as a practical React project while developing frontend and software-engineering skills.
