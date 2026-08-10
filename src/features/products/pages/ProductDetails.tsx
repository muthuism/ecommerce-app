import { useParams } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
} from "@/features/cart/store/cartSlice";

import { useProduct } from "../hooks/useProducts";

const ProductDetails = () => {
  const { id = "" } = useParams();

  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  // NEW: Check if current product already exists in cart
  const cartItem = cartItems.find((item) => String(item.id) === id);

  const { data: product, isLoading, isError } = useProduct(id);

  if (isLoading) {
    return (
      <div className="container-wrapper">
        <h1>Loading Product...</h1>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="container-wrapper">
        <h1>Product Not Found</h1>
      </div>
    );
  }

  return (
    <div className="container-wrapper">
      <div className="card">
        <h1 className="page-title">{product.title}</h1>

        <p className="price">₹ {product.price}</p>
        <img
          src={product.image}
          alt={product.title}
          className="my-4 h-64 w-full rounded-lg object-contain"
        />

        {product.description && (
          <p className="text-secondary">{product.description}</p>
        )}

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
  );
};

export default ProductDetails;
