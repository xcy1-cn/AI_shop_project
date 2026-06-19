import type { HomeMainResponse, HomeModuleItem, HomeSwiperItem, } from "@/types/homeApi";
import request from "@/utils/request";

export const getHomeSwiper = () => {
  return request.get<{data: HomeSwiperItem[]}>("/home/swiper");
}

export const getHomeMain = () => {
  return request.get<{ data: HomeMainResponse }>("/home/main");
}

export const getHomeModules = () => {
  return request.get<{ data: HomeModuleItem[] }>("/home/modules");
}