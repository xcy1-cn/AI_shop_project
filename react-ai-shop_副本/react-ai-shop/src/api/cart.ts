import request from "@/utils/request";
import type {
  AddCartParams,
  GetCartListResponse,
  GetCartTotalResponse,
} from "@/types/cartApi";

export function getCartList(): Promise<GetCartListResponse> {
  return request.get("/cart/list");
}

export function getCartTotal(): Promise<GetCartTotalResponse> {
  return request.get("/cart/total");
}

export function addCart(params: AddCartParams): Promise<null> {
  return request.post("/cart/add", params);
}

export function updateCartGoodsNum(
  goodsId: string | number,
  goodsNum: number,
): Promise<null> {
  return request.post("/cart/update", {
    goodsId,
    goodsNum,
  });
}

export function removeCartGoods(
  goodsId: Array<string | number>,
): Promise<null> {
  return request.post("/cart/remove", {
    goodsId,
  });
}

export function clearCart(): Promise<null> {
  return request.post("/cart/clear");
}
