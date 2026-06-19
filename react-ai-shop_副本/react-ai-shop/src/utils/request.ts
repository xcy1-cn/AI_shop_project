import { useUserStore } from "@/store/useUserStore";
import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL;
// console.log(import.meta.env.VITE_API_BASE_URL);

interface ApiResponse<T = any> {
  code: number;
  message?: string;
  data: T;
}

const request = axios.create({
  baseURL: baseURL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    platform: "H5",
  },
});

request.interceptors.request.use(
  (config) => {
    const token = useUserStore.getState().user?.token;

    if (token) {
      config.headers["Access-Token"] = token;
    }
    
    return config;
  },
  (error) => Promise.reject(error),
);

request.interceptors.response.use(
  (response) => {
    const res = response.data;
    // const res = response.data as ApiResponse;
     if (res.code !== 200) {
      console.log(res.message);
       return Promise.reject(new Error(res.message || "请求失败"));
     }
    
    return res.data;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default request;
