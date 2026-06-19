import React from "react";
import { useCartStore } from "@/store/useCartStore";
import { Button } from "antd";
import "../styles/CartItemStyle.scss";

interface CartItemProps {
  id: number;
}

function CartItem({ id }: CartItemProps) {
  const item = useCartStore((state) => state.cartItemsMap[id]);
  const toggleChecked = useCartStore((state) => state.toggleChecked);
  const updateGoodsNum = useCartStore((state) => state.updateGoodsNum);
  const removeGoods = useCartStore((state) => state.removeGoods);

  //4. 处理高并发状态下的异步请求问题
  const updating = useCartStore((state) => state.updatingMap[id]);

  if (!item) return null;

  const handleCheckedChange = () => {
    toggleChecked(id);
  };

  const handleMinus = async () => {
    if (item.goodsNum <= 1) return;
    await updateGoodsNum(item.goodsId, item.goodsNum - 1);
  };

  const handleAdd = async () => {
    await updateGoodsNum(item.goodsId, item.goodsNum + 1);
  };

  const handleRemove = async () => {
    await removeGoods([item.goodsId]);
  };

  return (
    <div className="cart-item">
      <input
        type="checkbox"
        checked={item.checked}
        onChange={handleCheckedChange}
      />

      <img
        src={item.cover}
        alt={item.title}
        className="cart-item-cover"
        onError={(e) => {
          e.currentTarget.src = "/mockImg/default.jpg";
        }}
      />

      <div className="cart-item-content">
        <div className="cart-item-title">{item.title}</div>
        <div className="cart-item-price">
          <span>¥</span> {item.price}{" "}
        </div>

        <div className="cart-item-actions">
          <Button
            color="default"
            variant="outlined"
            value="medium"
            onClick={handleMinus}
            disabled={updating}
          >
            -
          </Button>
          <span className="cart-item-count">{item.goodsNum}</span>
          <Button
            color="default"
            variant="outlined"
            value="medium"
            onClick={handleAdd}
            disabled={updating}
          >
            +
          </Button>
        </div>
      </div>
      <Button
        color="danger"
        variant="solid"
        className="cart-item-remove"
        onClick={handleRemove}
      >
        删除
      </Button>
    </div>
  );
}

export default React.memo(CartItem);
