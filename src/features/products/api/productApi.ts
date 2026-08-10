import api from "../../../shared/api/api";
import { ENDPOINTS } from "../../../shared/api/endpoints";

import type { Product } from "../model/product.types";

export const productApi = {
  getProducts: async (): Promise<Product[]> => {
    const response = await api.get(ENDPOINTS.PRODUCTS);
    console.log("API Response:", response.data); // Debugging log
    return response.data;
  },
  getProductById: async (id: string): Promise<Product> => {
    const response = await api.get(`${ENDPOINTS.PRODUCTS}/${id}`);
    return response.data;
  },
};
