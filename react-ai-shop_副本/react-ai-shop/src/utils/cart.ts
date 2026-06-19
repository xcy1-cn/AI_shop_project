import type { CartItem } from "@/types/cart";
export function normalizeCartList(cartList: CartItem[]) {
  const cartIds = cartList.map((item) => item.id);

  const cartItemsMap = cartList.reduce<Record<number, CartItem>>(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {},
  );

  return {
    cartIds,
    cartItemsMap,
  };
}

export function calcCartTotal(cartItemsMap: Record<number, CartItem>) {
  const checkedItems = Object.values(cartItemsMap).filter(
    (item) => item.checked,
  );

  const totalNum = checkedItems.reduce((sum, item) => sum + item.goodsNum, 0);
  const totalPrice = checkedItems.reduce(
    (sum, item) => sum + item.price * item.goodsNum,
    0,
  );

  return {
    totalNum,
    totalPrice,
  };
}
