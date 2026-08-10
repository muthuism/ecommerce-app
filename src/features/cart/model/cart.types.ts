import type { Product } from "../../products/model/product.types";

export interface CartItem extends Product {
  quantity: number;
}
