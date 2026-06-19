import type { ProductCommentsData, ProductDetail } from "@/types/productApi";
import request from "@/utils/request";

export interface ReqProductId {
  goodsId: number | null;
}

export interface ReqProductType {
  typeNum: number;
}

export function getProductDetail(params: ReqProductId) {
  return request.get<ProductDetail>("/product/detail", { params });
}

export function getProductComments(params: ReqProductId) {
  return request.get<ProductCommentsData>("/product/comments", { params });
}

export function getAllProduct(params: ReqProductType) {
  return request.get<ProductDetail[]>("/product/allProduct", { params });
}