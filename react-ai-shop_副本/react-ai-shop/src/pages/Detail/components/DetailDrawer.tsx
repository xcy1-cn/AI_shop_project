import { useProductDetailStore } from "@/store/useProductStore";
import { Drawer } from "antd";
import { useNavigate } from "react-router-dom";
import CommonCard from "@/components/CommonCard/CommonCard";
import CommonBtn from "@/components/CommonBtn/CommonBtn";
import { message } from "antd";
import { useState } from "react";
import { useUserStore } from "@/store/useUserStore";
type Props = {
  open: boolean;
  actionType: "cart" | "buy" | null;
  onClose: () => void;
  goodsId: number | null;
};

const DetailDrawer = ({ open, actionType, onClose, goodsId }: Props) => {
  const title =
    actionType === "cart"
      ? "加入购物车"
      : actionType === "buy"
        ? "立即购买"
        : "";
  const goodNum = useProductDetailStore((state) => state.goodsNum);
  const product = useProductDetailStore((state) => state.product);
  const token = useUserStore((state) => state.user?.token)

  const onIncrease = useProductDetailStore((state) => state.increaseGoodsNum);
  const onDecrease = useProductDetailStore((state) => state.decreaseGoodsNum);
  const onSubmitPayload = useProductDetailStore(
    (state) => state.getSubmitPayload,
  );
  const onAddToCart = useProductDetailStore((state) => state.addProductToCart);
  const navigate = useNavigate();
const [submitting, setSubmitting] = useState(false);

const toCart = async () => {
  if(!token) return alert('请先登录')
  if (submitting) return;

  const payload = onSubmitPayload("cart");
  if (!payload) {
    message.warning("请选择商品");
    return;
  }

  setSubmitting(true);

  const { goodsId, goodsNum } = payload;

  try {
    const hide = message.loading("加入购物车中...", 0);

    await onAddToCart(goodsId, goodsNum);

    hide();
    message.success("已加入购物车");
    onClose();
  } catch (error) {
    message.error("加入购物车失败");
  } finally {
    setSubmitting(false);
  }
};
  const toCheckout = () => {
    if (!token) return alert("请先登录");

    const payload = onSubmitPayload("buy");
    if (!payload) {
      message.warning("请选择商品");
      return;
    }

    const { goodsId, goodsNum } = payload;
    navigate(`/checkout?goodsId=${goodsId}&type=buy&goodsNum=${goodsNum}`);
  };

  return (
    <div className="actions">
      <Drawer
        title={title}
        placement="bottom"
        closable={false}
        onClose={onClose}
        open={open}
        key="bottom"
        size={250}
      >
        <CommonCard
          goodNum={goodNum}
          title={product?.title}
          stock={product?.stock}
          cover={product?.cover[0]}
          onDecrease={onDecrease}
          onIncrease={onIncrease}
        />

        <CommonBtn actionType={actionType} toCart={toCart} toCheckout={toCheckout} />
      </Drawer>
    </div>
  );
};

export default DetailDrawer;
