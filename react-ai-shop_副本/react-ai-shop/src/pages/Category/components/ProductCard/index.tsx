import { useNavigate } from "react-router-dom";
import type { ProductDetail } from "@/types/productApi";
import "./index.scss";

type Props = {
  item: ProductDetail;
};

export default function ProductCard({ item }: Props) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/goodDetail?goodsId=${item.goodsId}&from=category&typeNum=${item.typeNum}`);
  };

  return (
    <div className="product-card" onClick={handleClick}>
      <div className="product-card__image-wrap">
        <img
          className="product-card__image"
          src={item.cover?.[0] || ""}
          alt={item.title}
        />
      </div>

      <div className="product-card__content">
        <div className="product-card__title">{item.title}</div>
        <div className="product-card__desc">{item.desc}</div>

        <div className="product-card__bottom">
          <div className="product-card__price-wrap">
            <span className="product-card__price">¥{item.price}</span>
            <span className="product-card__origin-price">
              ¥{item.originPrice}
            </span>
          </div>

          <div className="product-card__sales">已售 {item.sales}</div>
        </div>
      </div>
    </div>
  );
}
