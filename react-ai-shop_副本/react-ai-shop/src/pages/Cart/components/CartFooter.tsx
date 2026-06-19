import { useCartStore } from "@/store/useCartStore";
import '../styles/CartFooterStyle.scss'
import { useNavigate } from "react-router-dom";


export default function CartFooter() {
  const navigate = useNavigate()
  const cartIds = useCartStore((state) => state.cartIds);
  const cartItemsMap = useCartStore((state) => state.cartItemsMap);
  const totalNum = useCartStore((state) => state.totalNum);
  const totalPrice = useCartStore((state) => state.totalPrice);
  const toggleAllChecked = useCartStore((state) => state.toggleAllChecked);
  const clearCart = useCartStore((state) => state.clearCart);
  const toCheck = () => {
    if(!totalNum) return 
    navigate('/checkout?type=cart')
  }

  const isAllChecked =
    cartIds.length > 0 && cartIds.every((id) => cartItemsMap[id]?.checked);

  return (
    <div className="cart-footer">
      {/* 左侧：全选 */}
      <div className="cart-footer-left">
        <input
          type="checkbox"
          checked={isAllChecked}
          onChange={toggleAllChecked}
        />
        <span>全选</span>
      </div>

      {/* 右侧：金额 + 操作 */}
      <div className="cart-footer-right">
        <div className="cart-footer-price">
          <div>总数量：{totalNum}</div>
          <div>
            总价：<b>¥{totalPrice}</b>
          </div>
        </div>

        <div className="cart-footer-actions">
          <button className="btn-clear" onClick={clearCart}>
            清空购物车
          </button>
          <button className="btn-checkout" onClick={toCheck}>去结算</button>
        </div>
      </div>
    </div>
  );
}
