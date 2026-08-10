import {
  addToCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../store/cartSlice.ts";
import type { Product } from "../../products//model/product.types.ts";
import type { AppDispatch } from "@/app/store";

export const cartService = {
  addProductsToCart: (dispatch: AppDispatch, product: Product) => {
    dispatch(addToCart(product));
  },
  removeProductsFromCart: (dispatch: AppDispatch, productId: number) => {
    dispatch(removeFromCart(productId));
  },
  increase(dispatch: AppDispatch, productId: number) {
    dispatch(increaseQuantity(productId));
  },
  decrease(dispatch: AppDispatch, id: number) {
    dispatch(decreaseQuantity(id));
  },
};
