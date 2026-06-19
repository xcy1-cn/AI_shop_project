import React from 'react'
import './CommonBtn.scss'

type Props = {
  actionType: "cart" | "buy" | null;
  toCart: () => void;
  toCheckout: () => void;
};
const CommonBtn = ({actionType, toCart, toCheckout}: Props) => {
  return (
    <div className="cart-actions">
      {actionType === "cart" ? (
        <button onClick={toCart} >
            加入购物车
        </button>
      ) : (
        <button onClick={toCheckout} >
            立即购买
        </button>
      )}
    </div>
  );
}

export default CommonBtn
