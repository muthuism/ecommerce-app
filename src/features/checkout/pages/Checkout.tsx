import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import OrderSummary from "../components/OrderSummary";
import type { CheckoutFormData } from "../model/checkout.types";
import { checkoutSchema } from "../model/checkout.schema";
import toast from "react-hot-toast";
import { useState } from "react";
import { clearCart } from "@/features/cart/store/cartSlice";
import { checkoutService } from "../service/checkoutService";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/app/hooks";
const Checkout = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = async (data: CheckoutFormData) => {
    try {
      setIsSubmitting(true);

      await checkoutService.placeOrder(data);

      toast.success("Order Placed Successfully");
      dispatch(clearCart());
      navigate("/order-success");
    } catch {
      toast.error("Failed To Place Order");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="container-wrapper">
      <h1 className="page-title mb-6">Checkout</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input {...register("name")} placeholder="Name" className="input" />

          <p className="text-sm text-red-500">{errors.name?.message}</p>

          <input {...register("email")} placeholder="Email" className="input" />

          <p>{errors.email?.message}</p>

          <input {...register("phone")} placeholder="Phone" className="input" />

          <p>{errors.phone?.message}</p>

          <textarea
            {...register("address")}
            placeholder="Address"
            className="input"
          />

          <p>{errors.address?.message}</p>

          <input {...register("city")} placeholder="City" className="input" />
          <p>{errors.city?.message}</p>
          <input {...register("state")} placeholder="State" className="input" />
          <p>{errors.state?.message}</p>
          <input
            {...register("pincode")}
            placeholder="Pincode"
            className="input"
          />
          <p>{errors.pincode?.message}</p>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Placing Order..." : "Place Order"}
          </button>
        </form>
        <OrderSummary />
      </div>
    </div>
  );
};

export default Checkout;
