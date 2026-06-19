export type ActionType = "cart" | "buy" | null;

export interface ProductDetail {
  id: number;
  typeNum: number;
  title: string;
  desc: string;
  price: number;
  originPrice: number;
  cover: string [];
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

export interface SubmitResult {
  type?: ActionType;
  goodsId: number;
  goodsNum: number;
  selectedSkuId?: number | null;
}

export interface ProductDetailStore {
  goodsId: number | null;
  product: ProductDetail | null;
  stock: number;
  comments: ProductCommentsData | null;

  goodsNum: number;
  selectedSkuId: number | null;

  loading: boolean;
  error: string | null;

  setGoodsId: (goodsId: number) => void;
  setSelectedSkuId: (skuId: number | null) => void;

  fetchProductDetail: (goodsId: number) => Promise<void>;
  fetchProductComments: (goodsId: number | null) => Promise<void>;

  increaseGoodsNum: () => void;
  decreaseGoodsNum: () => void;
  setGoodsNum: (goodsNum: number) => void;
  resetGoodsNum: () => void;

  getSubmitPayload: (type: Exclude<ActionType, null>) => SubmitResult | null;

  addProductToCart: (goodsId: number, goodsNum: number) => void;

  resetDetailState: () => void;
}
