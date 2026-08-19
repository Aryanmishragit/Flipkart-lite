import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link className="product-link" to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} loading="lazy" />
        <div className="product-info">
          <h2>{product.title}</h2>
          {product.category && <p className="product-category">{product.category}</p>}
          <p className="product-price">₹ {product.price}</p>
        </div>
      </Link>

      <button type="button" onClick={() => addToCart(product)}>
        Add to cart
      </button>
    </article>
  );
}

export default ProductCard;
