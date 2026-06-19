import { addCart } from "@/api/cart";
import { getProductComments, getProductDetail } from "@/api/product";
import type {
  ProductCommentsData,
  ProductDetail,
  ProductDetailStore,
} from "@/types/product";
import { create } from "zustand";

const initialState: {
  goodsId: number | null;
  product: ProductDetail | null;
  stock: number;
  comments: ProductCommentsData | null;

  goodsNum: number;
  selectedSkuId: number | null;

  loading: boolean;
  error: string | null;
} = {
  goodsId: null,
  product: null,
  stock: 0,
  comments: null,

  goodsNum: 1,
  selectedSkuId: null,

  loading: false,
  error: null,
};

export const useProductDetailStore = create<ProductDetailStore>((set, get) => ({
  ...initialState,

  setGoodsId: (goodsId) => {
    set({ goodsId });
  },

  setSelectedSkuId: (skuId) => {
    set({ selectedSkuId: skuId });
  },

  fetchProductDetail: async (goodsId) => {
    try {
      set({
        loading: true,
        error: null,
        goodsId,
        product: null,
        comments: null,
        stock: 0,
        goodsNum: 1,
        selectedSkuId: null,
      });

      const product = await getProductDetail({ goodsId });
      const stock = product?.stock ?? 0;

      set({
        product,
        stock,
        goodsNum: stock > 0 ? 1 : 0,
        loading: false,
      });
    } catch (error: unknown) {
      set({
        loading: false,
        error: error instanceof Error ? error.message : "获取商品详情失败",
      });
    }
  },

  fetchProductComments: async (goodsId) => {
    try {
      const res = await getProductComments({ goodsId });
      set({
        comments: res.list,
      });
    } catch (error: unknown) {
      set({
        error: error instanceof Error ? error.message : "获取商品评论失败",
      });
    }
  },

  increaseGoodsNum: () => {
    const { goodsNum, stock } = get();
    if (stock <= 0) return;
    if (goodsNum >= stock) return;

    set({ goodsNum: goodsNum + 1 });
  },

  decreaseGoodsNum: () => {
    const { goodsNum } = get();
    if (goodsNum <= 1) return;

    set({ goodsNum: goodsNum - 1 });
  },

  setGoodsNum: (goodsNum) => {
    const { stock } = get();

    if (stock <= 0) {
      set({ goodsNum: 0 });
      return;
    }

    const safeGoodsNum = Math.max(1, Math.min(goodsNum, stock));
    set({ goodsNum: safeGoodsNum });
  },

  resetGoodsNum: () => {
    const { stock } = get();
    set({ goodsNum: stock > 0 ? 1 : 0 });
  },

  getSubmitPayload: (type) => {
    const { goodsId, goodsNum, selectedSkuId } = get();

    if (!goodsId || goodsNum <= 0) return null;

    return {
      type,
      goodsId,
      goodsNum,
      selectedSkuId,
    };
  },

  // addProductToCart: async (goodsId, goodsNum) => {
  //   try {
  //     const res = await addCart({ goodsId, goodsNum });
  //   } catch (error) {
  //     console.log(error);
  //   }
  // },
  addProductToCart: async (goodsId, goodsNum) => {
    // eslint-disable-next-line no-useless-catch
    try {
      const res = await addCart({ goodsId, goodsNum });
      return res; // ✅ 返回结果
    } catch (error) {
      throw error; // ✅ 抛出去给 UI 处理
    }
  },

  resetDetailState: () => {
    set({ ...initialState });
  },
}));
