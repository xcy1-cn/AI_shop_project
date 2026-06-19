import type { UserResponse } from "@/types/user";
import request from "@/utils/request";

export interface ReqUser {
  id?: number;
  mobile?: string
}

export function getUserInfo(params: ReqUser) {
  return request.get<UserResponse>("/user/info", { params });
}
