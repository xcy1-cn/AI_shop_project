import { useState } from "react";
import DetailDrawer from "./DetailDrawer";
import { useCartStore } from "@/store/useCartStore";
import CommonActionBar from "@/components/CommonActionBar/CommonActionBar";

type Props = {
  goodsId: number | null;
};

export default function DetailFooter({ goodsId }: Props) {
  const [open, setOpen] = useState(false);
  const [actionType, setActionType] = useState<"cart" | "buy" | null>(null);
  const cartTotal = useCartStore((state) => state.totalNum);

  const openBuyDrawer = () => {
    setActionType("buy");
    setOpen(true);
  };

  const openCartDrawer = () => {
    setActionType("cart");
    setOpen(true);
  };

  const closeDrawer = () => {
    setOpen(false);
  };

  return (
    <>
      <div className="detail-footer">
        <div className="detail-footer-left">
          <CommonActionBar cartTotal={cartTotal} openCartDrawer={openCartDrawer} openBuyDrawer={openBuyDrawer} />
        </div>
      </div>

      <DetailDrawer
        open={open}
        actionType={actionType}
        onClose={closeDrawer}
        goodsId={goodsId}
      />
    </>
  );
}
