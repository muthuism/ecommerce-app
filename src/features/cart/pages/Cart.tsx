import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAppDispatch, useAppSelector } from "@/app/hooks";

import {
  removeFromCart,
  decreaseQuantity,
  increaseQuantity,
} from "../store/cartSlice";

const Cart = () => {
  const items = useAppSelector((state) => state.cart.items);

  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const [couponCode, setCouponCode] = useState("");

  const [discount, setDiscount] = useState(0);

  const subtotal = useMemo(() => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [items]);

  const totalItems = useMemo(() => {
    return items.reduce((total, item) => total + item.quantity, 0);
  }, [items]);

  const shipping = subtotal > 5000 ? 0 : 100;

  const tax = subtotal * 0.18;

  const grandTotal = subtotal + shipping + tax;

  const finalTotal = grandTotal - discount;

  const applyCoupon = () => {
    switch (couponCode.toUpperCase()) {
      case "SAVE10":
        setDiscount(subtotal * 0.1);

        toast.success("SAVE10 Applied Successfully");

        break;

      case "SAVE20":
        setDiscount(subtotal * 0.2);

        toast.success("SAVE20 Applied Successfully");

        break;

      default:
        setDiscount(0);

        toast.error("Invalid Coupon");

        break;
    }
  };

  if (items.length === 0) {
    return (
      <div className="container-wrapper py-10">
        {" "}
        <div className="card text-center py-12">
          {" "}
          <h2 className="text-3xl font-bold">🛒 Your Cart Is Empty </h2>
          ```
          <p className="text-secondary mt-3">
            Add products and start shopping.
          </p>
          <button
            type="button"
            className="btn btn-primary mt-6"
            onClick={() => navigate("/products")}
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-wrapper py-10">
      {" "}
      <div className="mb-8">
        {" "}
        <h1 className="page-title">Shopping Cart </h1>
        <p className="text-secondary mt-2">
          Review your selected products before checkout.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Cart Items */}

        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="card cart-row">
              <img src={item.image} alt={item.title} className="cart-image" />

              <div className="cart-product-info">
                <h3 className="font-semibold">{item.title}</h3>

                <p className="price mt-2">₹ {item.price.toLocaleString()}</p>
              </div>

              <div className="cart-quantity">
                <button
                  type="button"
                  className="btn btn-secondary quantity-btn"
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                >
                  -
                </button>

                <span className="quantity-value">{item.quantity}</span>

                <button
                  type="button"
                  className="btn btn-secondary quantity-btn"
                  onClick={() => dispatch(increaseQuantity(item.id))}
                >
                  +
                </button>
              </div>

              <div className="cart-subtotal">
                ₹ {(item.price * item.quantity).toLocaleString()}
              </div>

              <button
                type="button"
                className="btn btn-danger"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}

        <div>
          <div className="card cart-total sticky top-24">
            <h2 className="mb-4 text-xl font-bold">Cart Summary</h2>

            <div className="space-y-3">
              <p>
                Items:
                <strong> {totalItems}</strong>
              </p>

              <p>
                Subtotal:
                <strong> ₹{subtotal.toLocaleString()}</strong>
              </p>

              <p>
                Shipping:
                <strong> ₹{shipping.toLocaleString()}</strong>
              </p>

              <p>
                Tax (18%):
                <strong> ₹{tax.toFixed(2)}</strong>
              </p>
            </div>

            <div className="mt-5">
              <input
                type="text"
                placeholder="Enter Coupon"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="input"
              />

              <button
                type="button"
                className="btn btn-primary mt-3 w-full"
                onClick={applyCoupon}
              >
                Apply Coupon
              </button>
            </div>

            <div className="mt-4">
              <p>
                Discount:
                <strong> ₹{discount.toFixed(2)}</strong>
              </p>
            </div>

            <hr className="my-5" />

            <h3
              className="
          text-3xl
          font-bold
          price
          "
            >
              ₹{finalTotal.toFixed(2)}
            </h3>

            <p className="text-secondary mt-1">Total Payable</p>

            <button
              type="button"
              className="btn btn-primary mt-6 w-full"
              onClick={() => navigate("/checkout")}
            >
              Proceed To Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
