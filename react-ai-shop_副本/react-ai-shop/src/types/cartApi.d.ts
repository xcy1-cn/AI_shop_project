export interface CartItem {
  id: number;
  goodsId: number;
  title: string;
  price: number;
  goodsNum: number;
  checked: boolean;
  cover: string;
}

export interface GetCartListResponse {
  list: CartItem[];
}

export interface GetCartTotalResponse {
  totalNum: number;
  totalPrice: number;
}

export interface AddCartParams {
  goodsId: string | number;
  goodsNum: number;
  goodsSkuId?: string | number;
}
