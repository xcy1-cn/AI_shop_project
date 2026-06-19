import type { Assets, Counts, User } from "@/types/user";
import { getUserInfo, type ReqUser } from "@/api/user";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type UserStore = {
  user: User | null;
  assets: Assets | null;
  counts: Counts | null;

  loading: boolean;
  error: string | null;

  setUser: (user: User) => void;
  delUser: () => void;

  setAssets: (assets: Assets) => void;
  delAssets: () => void;

  setCounts: (counts: Counts) => void;
  delCounts: () => void;

  fetchUserState: (params: ReqUser) => Promise<void>;
  clearUserState: () => void;
};

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,
      assets: null,
      counts: null,

      loading: false,
      error: null,

      setUser: (user) => set({ user }),
      delUser: () => set({ user: null }),

      setAssets: (assets) => set({ assets }),
      delAssets: () => set({ assets: null }),

      setCounts: (counts) => set({ counts }),
      delCounts: () => set({ counts: null }),

      fetchUserState: async (params) => {
        try {
          set({ loading: true, error: null });

          const res = await getUserInfo(params);
          
          set({
            user: res.user,
            assets: res.assets,
            counts: res.counts,
            loading: false,
          });
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : "获取用户信息失败",
          });
          throw error
        }
      },

      clearUserState: () =>
        set({
          user: null,
          assets: null,
          counts: null,
          loading: false,
          error: null,
        }),
    }),
    {
      name: "user",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
