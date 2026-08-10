import api from "@/shared/api/api";

import type { CartItem } from "../model/cart.types";

export const cartApi = {
  getCartItems: async (): Promise<CartItem[]> => {
    const response = await api.get("/cartItems");
    return response.data;
  },

  addCartItem: async (item: CartItem): Promise<CartItem> => {
    const response = await api.post("/cartItems", item);
    return response.data;
  },
};
