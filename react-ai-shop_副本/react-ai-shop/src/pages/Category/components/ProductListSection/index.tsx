import ProductCard from "../ProductCard/index";
import type { ProductDetail } from "@/types/productApi";
import "./index.scss";

type Props = {
  list: ProductDetail[];
};

export default function ProductListSection({ list }: Props) {
  if (!list.length) {
    return <div className="product-list-section__empty">当前分类暂无商品</div>;
  }

  return (
    <div className="product-list-section">
      {list.map((item) => (
        <ProductCard key={item.goodsId} item={item} />
      ))}
    </div>
  );
}
