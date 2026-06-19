import React, { useEffect, useState } from "react";
import "../styles/HomeRecommend.scss";
import { useHomeStore } from "@/store/useHomeStore";
import { Link } from "react-router-dom";
import { Carousel } from "antd";

const HomeRecommend = () => {
  const [loading, setLoading] = useState(false)
  const main = useHomeStore((state) => state.fetchMainData);
  useEffect(() => {
    main();
  }, [main]);
  const typesData = useHomeStore((state) => state.typesList);
  const recommendData = useHomeStore((state) => state.recommendList);
  return (
    <div className="home-recommend">
      <h3>商品分类</h3>
      <div className="home-recommend-types">
        <div className="home-recommend-types-top">
          {typesData.slice(0, 4).map((item) => (
            <div key={item.id} className="icon">
              <Link to={`${item.link}?typeNum=${item.id}`}>
                <img src={item.icon} alt={item.icon} />
              </Link>
            </div>
          ))}
        </div>
        <div className="home-recommend-types-bottom">
          {typesData.slice(4).map((item) => (
            <div key={item.id} className="icon">
              <Link to={`${item.link}?typeNum=${item.id}`}>
                <img src={item.icon} alt={item.icon} />
              </Link>
            </div>
          ))}
        </div>
      </div>
      <div className="home-recommend-recommend">
        <h3>每日推荐</h3>
        {loading ? (
          <div>加载中...</div>
        ) : (
          <Carousel autoplay dots>
            {recommendData.map((item) => (
              <div key={item.id}>
                <Link to={item.link}>
                  <img src={item.image} alt={item.image} />
                </Link>
              </div>
            ))}
          </Carousel>
        )}
      </div>
    </div>
  );
};

export default HomeRecommend;
