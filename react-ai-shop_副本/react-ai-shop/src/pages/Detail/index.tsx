import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

// component
import DetailDesc from "./components/DetailDesc";
import DetailFooter from "./components/DetailFooter";
import CommonTitle from "@/components/CommonTitle/CommonTitle";

const Index = () => {
  const [searchParams] = useSearchParams();

  const goodsIdStr = searchParams.get("goodsId");
  const goodsId = goodsIdStr ? Number(goodsIdStr) : null;
  const from = searchParams.get("from");
  const typeNum = searchParams.get("typeNum")

  // ✅ 关键：进入页面滚动到顶部
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [goodsId]); // 用 goodsId 作为依赖更合理

  return (
    <>
      <CommonTitle from={from} title={"智慧电商-商品详情"} typeNum={typeNum} />
      <DetailDesc goodsId={goodsId} />
      <DetailFooter goodsId={goodsId} />
    </>
  );
};

export default Index;
