export type HomeSwiperItem = {
  id: number;
  image: string;
  link: string;
};

export type HomeSwiperResponse = HomeSwiperItem[];

export type HomeTypeItem = {
  id: number;
  name: string;
  icon: string;
  link: string;
};

export type HomeRecommendItem = {
  id: number;
  image: string;
  link: string;
};

export type HomeMainResponse = {
  types: HomeTypeItem[];
  recommend: HomeRecommendItem[];
};

export type HomeGoodsItem = {
  goodsId: any;
  id: number;
  title: string;
  desc?: string;
  price: number;
  originPrice?: number;
  cover: string;
  sales?: number;
};

export type HomeModuleItem = {
  type: string;
  id: number;
  title: string;
  subtitle?: string;
  goodsList: HomeGoodsItem[];
};

export type HomeModulesResponse = HomeModuleItem[];