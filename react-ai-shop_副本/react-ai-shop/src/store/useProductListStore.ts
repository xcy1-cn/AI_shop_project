import { create } from "zustand";
import { getAllProduct } from "@/api/product";
import type { ProductDetail, ProductListStore } from "@/types/productApi";

const initialState: {
  typeNum: number | null;
  productList: ProductDetail[];
  loading: boolean;
  error: string | null;
} = {
  typeNum: null,
  productList: [],
  loading: false,
  error: null,
};

export const useProductListStore = create<ProductListStore>((set) => ({
  ...initialState,

  setTypeNum: (typeNum) => {
    set({ typeNum });
  },

  fetchProductList: async (typeNum) => {
    try {
      set({
        loading: true,
        error: null,
        typeNum,
        productList: [],
      });

      const res = await getAllProduct({ typeNum });

      set({
        productList: Array.isArray(res) ? res : [],
        loading: false,
      });
    } catch (error: unknown) {
      set({
        loading: false,
        error: error instanceof Error ? error.message : "获取商品列表失败",
      });
    }
  },

  resetProductListState: () => {
    set({ ...initialState });
  },
}));
