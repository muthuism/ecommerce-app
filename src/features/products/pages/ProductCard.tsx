import Button from "@/shared/components/common/Button";
import type { ProductCardProps } from "../model/ProductCard.types";

const ProductCard = ({
  product,
  onSelect,
  onAddToCart,
  onAddToWishlist,
}: ProductCardProps) => {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.title}
        className="product-card-image"
      />

      <div className="product-card-body">
        <h3 className="product-card-title">{product.title}</h3>

        <p className="product-card-category">{product.category}</p>

        <p className="product-card-rating">⭐ {product.rating}</p>

        <p className="product-card-price">₹ {product.price}</p>

        <Button
          variant="secondary"
          className="w-full"
          onClick={() => onSelect(product)}
        >
          View Details
        </Button>

        <Button
          variant="primary"
          className="w-full mt-3"
          onClick={() => onAddToCart(product)}
        >
          Add To Cart
        </Button>
        <Button
          variant="secondary"
          className="w-full mt-2"
          onClick={() => onAddToWishlist(product)}
        >
          ❤️ Wishlist
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
