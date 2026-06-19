type Props = {
  title?: string;
  desc?: string;
  cover?: string;
  price?: number;
  goodsNum: number;
};

export default function CheckoutItemCard({
  title,
  desc,
  cover,
  price,
  goodsNum,
}: Props) {
  return (
    <div className="checkout-item-card">
      <div className="checkout-item-card__image-wrap">
        <img
          className="checkout-item-card__image"
          src={cover || ""}
          alt={title || "商品图片"}
        />
      </div>

      <div className="checkout-item-card__content">
        <div className="checkout-item-card__title">{title || "未知商品"}</div>
        <div className="checkout-item-card__desc">{desc || "暂无描述"}</div>

        <div className="checkout-item-card__bottom">
          <div className="checkout-item-card__price">¥{price || 0}</div>
          <div className="checkout-item-card__num">x {goodsNum}</div>
        </div>
      </div>
    </div>
  );
}
