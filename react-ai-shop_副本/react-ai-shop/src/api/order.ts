import request from "@/utils/request";

export type ReqCreateOrderItem = {
  goodsId: number;
  goodsNum: number;
  price: number;
};

export type ReqCreateOrder = {
  type: "buy" | "cart";
  addressId: number;
  items: ReqCreateOrderItem[];
  totalPrice: number;
};

export type ResCreateOrder = {
  orderId: string;
  totalPrice: number;
  status: string;
};

export function createOrder(data: ReqCreateOrder) {
  return request.post<ResCreateOrder>("/order/submit", data);
}

export function getOrderDetail(orderId: string) {
  return request.get<{
    orderId: string;
    type: "buy" | "cart";
    addressId: number;
    items: ReqCreateOrderItem[];
    totalPrice: number;
    status: string;
    createTime: string;
  }>("/order/detail", {
    params: { orderId },
  });
}
