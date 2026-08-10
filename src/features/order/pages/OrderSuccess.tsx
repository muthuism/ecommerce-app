import { Link } from "react-router-dom";

const OrderSuccess = () => {
  return (
    <div className="container-wrapper text-center">
      <h1 className="page-title">Order Placed Successfully 🎉</h1>

      <p className="mt-4">Thank you for your purchase.</p>

      <Link to="/products" className="btn btn-primary mt-6">
        Continue Shopping
      </Link>
    </div>
  );
};

export default OrderSuccess;
