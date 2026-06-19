import { useEffect } from "react";
import { useCartStore } from "@/store/useCartStore";
import CartHeader from "./components/CartHeader";
import CartEmpty from "./components/CartEmpty";
import CartList from "./components/CartList";
import CartFooter from "./components/CartFooter";
import './index.scss'
import { useUserStore } from "@/store/useUserStore";

export default function CartPage() {
  const cartList = useCartStore((state) => state.cartIds);
  const loading = useCartStore((state) => state.loading);
  const fetchCartList = useCartStore((state) => state.fetchCartList);
  const fetchCartTotal = useCartStore((state) => state.fetchCartTotal);

  const token = useUserStore((state) => state.user?.token)
  useEffect(() => {
    fetchCartList();
    fetchCartTotal();
  }, [fetchCartList, fetchCartTotal]);

  return (
    <div className="cart">
      {loading ? (
        <div>加载中...</div>
      ) : !token ? (
        <CartEmpty type="not-login" />
      ) : cartList.length === 0 ? (
        <CartEmpty />
      ) : (
        <>
          <CartHeader />
          <CartList />
          <CartFooter />
        </>
      )}

      {/* {loading ? (
        <div>加载中...</div>
      ) : cartList.length === 0 ? (
        <CartEmpty type="not-login" />
      ) : (
        <>
          <CartHeader />
          <CartList />
          <CartFooter />
        </>
      )} */}
    </div>
  );
}
