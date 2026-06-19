import { getHomeMain, getHomeModules, getHomeSwiper } from "@/api/home";
import type {
  HomeSwiperItem,
  HomeTypeItem,
  HomeRecommendItem,
  HomeModuleItem,
} from "@/types/homeApi";
import { create } from "zustand";

interface HomeState {
  swiperList: HomeSwiperItem[];
  typesList: HomeTypeItem[];
  recommendList: HomeRecommendItem[];
  moduleList: HomeModuleItem[];
  
  loadingSwiper: boolean;
  loadingMain: boolean;
  loadingModules: boolean;
  error: string | null;

  fetchSwiperData: () => Promise<void>;
  fetchMainData: () => Promise<void>;
  fetchModulesData: () => Promise<void>;
}

export const useHomeStore = create<HomeState>((set, get) => ({
  // 3. 初始 state
  swiperList: [],
  typesList: [],
  recommendList: [],
  moduleList: [],
  loadingSwiper: false,
  loadingMain: false,
  loadingModules: false,
  error: null,
  // 4. actions
  fetchSwiperData: async () => {
    try {
      set({ loadingSwiper: true, error: null });
      const res = await getHomeSwiper();
      set({
        swiperList: res.data,
      });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "未知错误" });
    } finally {
      set({ loadingSwiper: false });
    }
  },
  fetchMainData: async () => {
    try {
      set({ loadingMain: true, error: null });
      const res = await getHomeMain();
      set({
        typesList: res.data.types,
        recommendList: res.data.recommend,
      });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "未知错误" });
    } finally {
      set({ loadingMain: false });
    }
  },
  fetchModulesData: async () => {
    try {
      set({ loadingModules: true, error: null });
      const res = await getHomeModules();
      set({
        moduleList: res.data,
      });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "未知错误" });
    } finally {
      set({ loadingModules: false });
    }
  },
}));
