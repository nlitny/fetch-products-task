import axios from "axios";
import {
  Product,
  ProductsResponse,
  ProductsQueryParams,
} from "@/types/product";

const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
});

export const productsApi = {
  getProducts: async (
    params: ProductsQueryParams = {}
  ): Promise<ProductsResponse> => {
    const { limit = 10, skip = 0, search } = params;
    let url = `/products?limit=${limit}&skip=${skip}`;

    if (search) {
      url = `/products/search?q=${search}&limit=${limit}&skip=${skip}`;
    }

    const { data } = await api.get<ProductsResponse>(url);
    return data;
  },

  getProduct: async (id: number): Promise<Product> => {
    const { data } = await api.get<Product>(`/products/${id}`);
    return data;
  },

  getCategories: async (): Promise<string[]> => {
    const { data } = await api.get<string[]>("/products/categories");
    return data;
  },
};
