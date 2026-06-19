import { useSearchParams, useNavigate } from "react-router-dom";
import CommonTitle from "@/components/CommonTitle/CommonTitle";
import "./index.scss";

export default function CheckoutResultPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const orderId = searchParams.get("orderId");

  return (
    <div className="checkout-result-page">
      <CommonTitle from="home" title="下单成功" />

      <div className="checkout-result-page__card">
        <div className="checkout-result-page__icon">✓</div>
        <div className="checkout-result-page__title">订单提交成功</div>
        <div className="checkout-result-page__desc">
          订单号：{orderId || "暂无订单号"}
        </div>

        <div className="checkout-result-page__actions">
          <button onClick={() => navigate("/")}>返回首页</button>
          <button onClick={() => navigate("/cart")}>查看购物车</button>
        </div>
      </div>
    </div>
  );
}
