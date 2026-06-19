/*
  1.types需求
  2.初始state
  3.actions
  4.导出
*/

import { addCart, clearCart as clearCartApi, getCartList, getCartTotal, removeCartGoods, updateCartGoodsNum } from "@/api/cart";
import type { CartItem } from "@/types/cart";
import { calcCartTotal, normalizeCartList } from "@/utils/cart";
import { create } from "zustand";


interface CartState {
  //1. state
  cartIds: number[];
  cartItemsMap: Record<number, CartItem>;
  totalNum: number;
  totalPrice: number;
  loading: boolean;
  error: unknown;
  //2. actions
  fetchCartList: () => Promise<void>;
  fetchCartTotal: () => Promise<void>;
  addToCart: (params: { goodsId: number; goodsNum: number }) => Promise<void>;
  updateGoodsNum: (goodsId: number, goodsNum: number) => Promise<void>;
  removeGoods: (ids: number[]) => Promise<void>;
  clearCart: () => Promise<void>;

  //3. 组件内UI逻辑
  toggleChecked: (goodsId: number) => void;
  toggleAllChecked: () => void;

  //4. 处理高并发状态下的异步请求问题
  updatingMap: Record<number, boolean>;
}

export const useCartStore = create<CartState>((set, get) => ({
  //3. state
  cartIds: [],
  cartItemsMap: {},
  totalNum: 0,
  totalPrice: 0,
  error: null,
  loading: false,
  updatingMap: {},
  //4. actions
  fetchCartList: async () => {
    try {
      set({ loading: true, error: null });
      const res = await getCartList();
      const { cartIds, cartItemsMap } = normalizeCartList(res.list);
      const { totalNum, totalPrice } = calcCartTotal(cartItemsMap);

      set({
        cartIds,
        cartItemsMap,
        totalNum,
        totalPrice,
      });
    } catch (error) {
      set({ error: error });
    } finally {
      set({ loading: false });
    }
  },
  fetchCartTotal: async () => {
    try {
      // set({ loading: true, error: null });
      const res = await getCartTotal();
      set({ totalNum: res.totalNum, totalPrice: res.totalPrice });
    } catch (error) {
      set({ error: error });
    } finally {
      // set({ loading: false });
    }
  },
  addToCart: async (params) => {
    try {
      // set({ loading: true, error: null });
      await addCart(params);
      await get().fetchCartList();
      await get().fetchCartTotal();
    } catch (error) {
      set({ error: error });
      throw error;
    } finally {
      // set({ loading: false });
    }
  },
  updateGoodsNum: async (goodsId, goodsNum) => {
    const targetEntry = Object.entries(get().cartItemsMap).find(
      ([, item]) => item.goodsId === goodsId,
    );

    if (!targetEntry) return;

    const [idStr] = targetEntry;
    const id = Number(idStr);

    // 如果当前项正在更新，直接拦截
    if (get().updatingMap[id]) return;

    try {
      set((state) => ({
        updatingMap: {
          ...state.updatingMap,
          [id]: true,
        },
      }));

      await updateCartGoodsNum(goodsId, goodsNum);

      set((state) => {
        const current = state.cartItemsMap[id];
        if (!current) return state;

        const newMap = {
          ...state.cartItemsMap,
          [id]: {
            ...current,
            goodsNum,
          },
        };

        const { totalNum, totalPrice } = calcCartTotal(newMap);

        return {
          cartItemsMap: newMap,
          totalNum,
          totalPrice,
        };
      });
    } catch (error) {
      set({ error });
      throw error;
    } finally {
      set((state) => ({
        updatingMap: {
          ...state.updatingMap,
          [id]: false,
        },
      }));
    }
  },
  removeGoods: async (ids) => {
    try {
      // set({ loading: true, error: null });
      await removeCartGoods(ids);
      await get().fetchCartList();
      await get().fetchCartTotal();
    } catch (error) {
      set({ error: error });
      throw error;
    } finally {
      // set({ loading: false });
    }
  },
  clearCart: async () => {
    try {
      // set({ loading: true, error: null });
      await clearCartApi();
      set({
        cartIds: [],
        cartItemsMap: {},
        totalNum: 0,
        totalPrice: 0,
      });
    } catch (error) {
      set({ error: error });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  toggleChecked: (id) => {
    set((state) => {
      const target = state.cartItemsMap[id];
      if (!target) return state;

      const newMap = {
        ...state.cartItemsMap,
        [id]: {
          ...target,
          checked: !target.checked,
        },
      };

      const { totalNum, totalPrice } = calcCartTotal(newMap);

      return {
        cartItemsMap: newMap,
        totalNum,
        totalPrice,
      };
    });
  },

  toggleAllChecked: () => {
    set((state) => {
      const items = Object.values(state.cartItemsMap);
      const allChecked =
        items.length > 0 && items.every((item) => item.checked);

      const newMap = items.reduce<Record<number, CartItem>>((acc, item) => {
        acc[item.id] = {
          ...item,
          checked: !allChecked,
        };
        return acc;
      }, {});

      const { totalNum, totalPrice } = calcCartTotal(newMap);

      return {
        cartItemsMap: newMap,
        totalNum,
        totalPrice,
      };
    });
  },
}));