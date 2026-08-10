import { useAppSelector } from "@/app/hooks";
import { useMemo } from "react";

const OrderSummary = () => {
  const items = useAppSelector((state) => state.cart.items);

  const subtotal = useMemo(() => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [items]);

  const shipping = subtotal > 5000 ? 0 : 100;

  const tax = subtotal * 0.18;

  const total = subtotal + shipping + tax;

  return (
    <div className="card">
      <h2>Order Summary</h2>

      <p>Items: {items.length}</p>

      <p>Subtotal: ₹{subtotal.toFixed(2)}</p>

      <p>Shipping: ₹{shipping.toFixed(2)}</p>

      <p>Tax: ₹{tax.toFixed(2)}</p>

      <hr />

      <h3>Total: ₹{total.toFixed(2)}</h3>
    </div>
  );
};

export default OrderSummary;
