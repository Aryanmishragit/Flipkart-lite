import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import { useCart } from "./context/CartContext";

function App() {
  const { cart } = useCart();
  const cartCount = cart.reduce((total, item) => total + item.qty, 0);

  return (
    <BrowserRouter>
      <header className="site-header">
        <Link className="brand" to="/">Flipkart Lite</Link>
        <nav aria-label="Main navigation">
          <Link to="/">Products</Link>
          <Link to="/cart">Cart ({cartCount})</Link>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<h2>Page not found</h2>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
