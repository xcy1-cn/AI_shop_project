/** 商品详情（完全对应后端） */
export interface ProductDetail {
  id: number;
  typeNum: number;
  title: string;
  desc: string;

  price: number;
  originPrice: number;

  cover: string;

  sales: number;
  stock: number;

  serviceList: string[];

  detailImages: string[];
}

export interface ProductCommentItem {
  id: number;
  username: string;
  content: string;
  star?: number;
  createTime?: string;
  avatar?: string;
  [key: string]: any;
}

export interface ProductCommentsData {
  total: number;
  list: ProductCommentItem[];
}

export interface ReqProductId {
  goodsId: number;
}

export interface ProductDetail {
  id: number;
  goodsId: number;
  title: string;
  desc: string;
  price: number;
  originPrice: number;
  cover: string[];
  sales: number;
  stock: number;
  serviceList: string[];
  detailImages: string[];
  typeNum?: number;
  productType?: string;
}

export interface ProductCommentItem {
  id: number;
  username: string;
  content: string;
  star?: number;
  createTime?: string;
  avatar?: string;
}

export interface ProductCommentsData {
  total: number;
  list: ProductCommentItem[];
}

export interface ProductListStore {
  typeNum: number | null;
  productList: ProductDetail[];
  loading: boolean;
  error: string | null;

  setTypeNum: (typeNum: number) => void;
  fetchProductList: (typeNum: number) => Promise<void>;
  resetProductListState: () => void;
}