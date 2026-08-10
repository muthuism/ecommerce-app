import type { CheckoutFormData } from "../model/checkout.types";

export const checkoutService = {
  placeOrder: async (order: CheckoutFormData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(order);
      }, 2000);
    });
  },
};
