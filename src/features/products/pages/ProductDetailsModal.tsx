import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
} from "@/features/cart/store/cartSlice";

import type { Product } from "../model/product.types";

interface ProductDetailsModalProps {
  product: Product;
  onClose: () => void;
}

const ProductDetailsModal = ({
  product,
  onClose,
}: ProductDetailsModalProps) => {
  const dispatch = useAppDispatch();

  const cartItem = useAppSelector((state) =>
    state.cart.items.find((item) => item.id === product.id),
  );

  return (
    <div className="modal-overlay">
      <div className="modal-content card">
        <button type="button" className="modal-close" onClick={onClose}>
          ✕
        </button>

        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />

        <h2 className="page-title">{product.title}</h2>

        <p className="price">₹ {product.price}</p>

        {product.description && (
          <p className="text-secondary">{product.description}</p>
        )}

        <div style={{ marginTop: "1rem" }}>
          {cartItem ? (
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="btn"
                onClick={() => dispatch(decreaseQuantity(product.id))}
              >
                -
              </button>

              <span>{cartItem.quantity}</span>

              <button
                type="button"
                className="btn"
                onClick={() => dispatch(increaseQuantity(product.id))}
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => dispatch(addToCart(product))}
            >
              Add To Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsModal;
