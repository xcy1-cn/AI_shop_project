import { Carousel } from "antd";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./CommonSwiper.scss";

type Props = {
  data: string[] | undefined;
};

const CommonSwiper = ({ data }: Props) => {
  const [loading, setLoading] = useState(false);
  return (
    <div className="recommend-recommend">
      {loading ? (
        <div>加载中...</div>
      ) : (
        <Carousel autoplay dots>
          {data?.map((item) => (
            <div key={item}>
              <img src={item} alt={item} />
            </div>
          ))}
        </Carousel>
      )}
    </div>
  );
};

export default CommonSwiper;
