import HomeTitle from "./components/HomeTitle";
import HomeTypes from "./components/HomeTypes";
import HomeRecommend from "./components/HomeRecommend";
import HomeModules from "./components/HomeModules";
import { useEffect } from "react";

export default function HomePage() {
    // ✅ 关键：进入页面滚动到顶部
    useEffect(() => {
      window.scrollTo(0, 0);
    }, []); // 用 goodsId 作为依赖更合理
  return (
    <div className="home">
      <HomeTitle />
      {/* <HomeSearch /> */}
      <HomeTypes></HomeTypes>
      <HomeRecommend></HomeRecommend>
      <HomeModules></HomeModules>
    </div>
  );
}
