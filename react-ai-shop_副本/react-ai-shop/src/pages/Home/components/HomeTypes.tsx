import React, { useEffect, useState } from "react";
import "../styles/HomeTypes.scss";
import { Carousel } from "antd";
import { useHomeStore } from "@/store/useHomeStore";


const HomeTypes = () => {
  const [loading, setLoading] = useState(false)
  const swiper = useHomeStore((state) => state.fetchSwiperData);
  useEffect(() => {
    swiper();
  }, [swiper]);
  const swiperData = useHomeStore((state) => state.swiperList);
  return (
    <div className="home-types">
      <div className="home-types-swiper">
        {loading ? (
          <div>加载中...</div>
        ) : (
          <Carousel autoplay dots>
            {swiperData.map((item) => (
              <div key={item.id}>
                <img src={item.image} alt={item.image} />
              </div>
            ))}
          </Carousel>
        )}
      </div>
    </div>
  );
};

export default HomeTypes;
