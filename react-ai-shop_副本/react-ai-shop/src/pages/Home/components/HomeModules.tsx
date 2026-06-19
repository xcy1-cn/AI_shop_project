import React, { useEffect } from "react";
import "../styles/HomeModules.scss";
import { useHomeStore } from "@/store/useHomeStore";
import { Link } from "react-router-dom";

const HomeModules = () => {
  const module = useHomeStore((state) => state.fetchModulesData);
  useEffect(() => {
    module();
  }, [module]);
  const hotModule = useHomeStore((state) =>
    state.moduleList.find((item) => item.type === "hot"),
  );

  const digitModule = useHomeStore((state) =>
    state.moduleList.find((item) => item.type === "digit"),
  );

  const modulesHotData = hotModule?.goodsList ?? [];
  const modulesDigitData = digitModule?.goodsList ?? [];

  return (
    <div className="home-modules">
      <h3>推荐好物</h3>
      <div className="home-modules-hot">
        {modulesHotData.map((item) => {
          return (
            <Link
              to={`/goodDetail?goodsId=${item.goodsId}&from=home`}
              key={item.id}
            >
              <div className="module-item" key={item.id}>
                <img
                  src={item.cover}
                  alt={item.title}
                  className="module-item-cover"
                  onError={(e) => {
                    e.currentTarget.src = "/mockImg/default.jpg";
                  }}
                />

                <div className="module-item-content">
                  <div className="module-item-title">{item.title}</div>
                  <div className="module-item-origin-price">
                    <span>¥ </span>
                    {item.originPrice}
                  </div>
                  <div className="module-item-price">
                    <span>¥</span> {item.price}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
      <div className="home-modules-suits">
        {modulesDigitData.map((item) => {
          return (
            <Link to={`/goodDetail?goodsId=${item.goodsId}&from=home`} key={item.id}>
              <div className="module-item" key={item.id}>
                <img
                  src={item.cover}
                  alt={item.title}
                  className="module-item-cover"
                  onError={(e) => {
                    e.currentTarget.src = "/mockImg/default.jpg";
                  }}
                />

                <div className="module-item-content">
                  <div className="module-item-title">{item.title}</div>
                  <div className="module-item-origin-price">
                    <span>¥ </span>
                    {item.originPrice}
                  </div>
                  <div className="module-item-price">
                    <span>¥</span> {item.price}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default HomeModules;
