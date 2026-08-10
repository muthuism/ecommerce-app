import { Route, Routes } from "react-router-dom";

import MainLayout from "@/shared/components/layout/MainLayout";

import Home from "@pages/Home/Home";
import Products from "@/features/products/pages/Products";
import ProductDetails from "@/features/products/pages/ProductDetails";
import Cart from "@/features/cart/pages/Cart";
import Login from "@/features/auth/pages/Login/Login";
import Register from "@/features/auth/pages/Register/Register";
import NotFound from "@pages/NotFound/NotFound";
import Checkout from "@/features/checkout/pages/Checkout";
import OrderSuccess from "@/features/order/pages/OrderSuccess";
import ProtectedRoute from "@/features/auth/ProtectedRoute";
import Wishlist from "@/features/wishlist/pages/Wishlist";
const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

        <Route path="/products/:id" element={<ProductDetails />} />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
