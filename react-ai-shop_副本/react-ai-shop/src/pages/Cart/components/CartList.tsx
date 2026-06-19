import { useCartStore } from "@/store/useCartStore";
import CartItem from "./CartItem";

export default function CartList() {
  const cartIds = useCartStore((state) => state.cartIds);

  return (
    <div className="cart-list">
      {cartIds.map((id) => (
        <CartItem key={id} id={id} />
      ))}
    </div>
  );
}
