import { useState } from "react";
import "./ProductCard.css";

function ProductCard({ image, title, description, price, onAddToCart }) {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
    if (onAddToCart) onAddToCart(title);
  };

  return (
    <div className="product-card">
      <img className="product-card__img" src={image} alt={title} />
      <h3 className="product-card__title">{title}</h3>
      <p className="product-card__desc">{description}</p>
      <div className="product-card__bottom">
        <span className="product-card__price">{price} руб</span>
        <button className="product-card__btn" onClick={handleClick}>
          В корзину
        </button>
      </div>
      {count > 0 && (
        <div className="product-card__counter">В корзине: {count} шт.</div>
      )}
    </div>
  );
}

export default ProductCard;
