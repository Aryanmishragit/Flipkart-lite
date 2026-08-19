import { Link, useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <section className="empty-state">
        <h1>Product not found</h1>
        <p>The product you're looking for does not exist.</p>
        <Link to="/">Back to products</Link>
      </section>
    );
  }

  return (
    <section className="details-card">
      <img src={product.image} alt={product.title} />
      <div>
        {product.category && <p className="eyebrow">{product.category}</p>}
        <h1>{product.title}</h1>
        <p className="product-price">₹ {product.price}</p>
        <p>Explore this product and add it to your cart when you're ready.</p>
        <div className="details-actions">
          <button type="button" onClick={() => addToCart(product)}>
            Add to cart
          </button>
          <Link to="/cart">View cart</Link>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
