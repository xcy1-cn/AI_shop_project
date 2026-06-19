export type UserResponse = {
  user: User;
  assets: Assets;
  counts: Counts;
};

export interface Assets {
  balance: string;
  goods: string;
  coupon: number;
  point: number;
}

export interface Counts {
  delivery: number;
  payment: number;
  received: number;
  refund: number;
}

export interface User {
  id: number;
  nickname: string;
  avatar: string;
  mobile: string;
  token: string;
}
