import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import CommonTitle from "@/components/CommonTitle/CommonTitle";
import ProductListSection from "./components/ProductListSection";
import { useProductListStore } from "@/store/useProductListStore";

const typeTitleMap: Record<number, string> = {
  1: "家电商品",
  2: "电脑商品",
  3: "手机商品",
  4: "数码商品",
  5: "生活用品",
  6: "食品商品",
  7: "服饰商品",
  8: "家居商品",
};

const Index = () => {
  const [searchParams] = useSearchParams();
  const typeNum = Number(searchParams.get("typeNum"));

  const productList = useProductListStore((state) => state.productList);
  const loading = useProductListStore((state) => state.loading);
  const error = useProductListStore((state) => state.error);
  const fetchProductList = useProductListStore(
    (state) => state.fetchProductList,
  );

  useEffect(() => {
    if (!typeNum) return;
    fetchProductList(typeNum);
  }, [typeNum, fetchProductList]);

  const title = useMemo(() => {
    return typeTitleMap[typeNum] || "商品列表";
  }, [typeNum]);

  return (
    <div>
      <CommonTitle from="home" title={title} />

      {loading ? (
        <div style={{ padding: "20px", textAlign: "center" }}>加载中...</div>
      ) : error ? (
        <div style={{ padding: "20px", textAlign: "center", color: "red" }}>
          {error}
        </div>
      ) : (
        <ProductListSection list={productList} />
      )}
    </div>
  );
};

export default Index;
