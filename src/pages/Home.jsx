import { useMemo, useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home() {
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return products;

    return products.filter((product) =>
      `${product.title} ${product.category ?? ""}`
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [query]);

  return (
    <section>
      <div className="hero">
        <p className="eyebrow">React e-commerce project</p>
        <h1>Shop smarter with Flipkart Lite</h1>
        <p>Browse products, inspect details, and build a persistent cart.</p>
      </div>

      <div className="catalog-toolbar">
        <label htmlFor="product-search">Search products</label>
        <input
          id="product-search"
          type="search"
          placeholder="Search by product or category..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="empty-state">No products match “{query}”.</p>
      )}
    </section>
  );
}

export default Home;
