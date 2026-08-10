import { useQuery } from "@tanstack/react-query";

import { productApi } from "../api/productApi";

export const useProducts = () => {
  console.log("Is useProducts a function?", typeof useProducts);
  return useQuery({
    queryKey: ["products"],
    queryFn: productApi.getProducts,
  });
};

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => productApi.getProductById(id),
    enabled: !!id,
  });
};
