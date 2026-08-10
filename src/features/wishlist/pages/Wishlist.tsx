import { useAppDispatch, useAppSelector } from "@/app/hooks";

import { removeFromWishlist } from "../store/wishlistSlice";

import { cartService } from "@/features/cart/service/cartService";

const Wishlist = () => {
  const dispatch = useAppDispatch();

  const items = useAppSelector((state) => state.wishlist.items);

  if (items.length === 0) {
    return (
      <div className="container-wrapper">
        <h1 className="page-title">Wishlist</h1>

        <p>No products in wishlist.</p>
      </div>
    );
  }

  return (
    <div className="container-wrapper">
      <h1 className="page-title">Wishlist</h1>

      <div className="product-grid">
        {items.map((product) => (
          <div key={product.id} className="card">
            <img
              src={product.image}
              alt={product.title}
              className="product-card-image"
            />

            <h3>{product.title}</h3>

            <p>₹ {product.price}</p>

            <div className="flex gap-2 mt-4">
              <button
                className="btn"
                onClick={() => cartService.addProductsToCart(dispatch, product)}
              >
                Move To Cart
              </button>

              <button
                className="btn btn-danger"
                onClick={() => dispatch(removeFromWishlist(product.id))}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
