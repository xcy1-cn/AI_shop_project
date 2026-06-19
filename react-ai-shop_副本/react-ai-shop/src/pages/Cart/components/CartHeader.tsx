import "../styles/CartHeaderStyle.scss";
import { useCartStore } from "@/store/useCartStore";

export default function CartHeader() {
  const total = useCartStore((state) => state.totalNum)
  return (
    <div className="cart-header">
      <div className="cart-header-title">
        <h2>购物车</h2>
      </div>
      
      <div className="cart-header-display">
        <div className="cart-header-left">
          <p>共<span> {total} </span>件商品</p>
        </div>
      </div>
    </div>
  );
}
