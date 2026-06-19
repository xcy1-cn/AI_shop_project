import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { message } from "antd";
import CommonTitle from "@/components/CommonTitle/CommonTitle";
import CheckoutItemCard from "./components/CheckoutItemCard";
import { getProductDetail } from "@/api/product";
import { createOrder } from "@/api/order";
import { useCartStore } from "@/store/useCartStore";
import type { ProductDetail } from "@/types/productApi";
import "./index.scss";

type CheckoutMode = "buy" | "cart";

type CheckoutItem = {
  id: number;
  goodsId: number;
  title: string;
  desc: string;
  cover: string;
  price: number;
  goodsNum: number;
};

type AddressInfo = {
  id: number;
  name: string;
  phone: string;
  region: string;
  detail: string;
  tag?: string;
};

const mockAddress: AddressInfo = {
  id: 1,
  name: "张三",
  phone: "138****8888",
  region: "广东省 深圳市 南山区",
  detail: "科技园科兴科学园 A 栋 1201",
  tag: "默认",
};

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const type = searchParams.get("type") as CheckoutMode | null;
  const goodsId = Number(searchParams.get("goodsId"));
  const goodsNum = Number(searchParams.get("goodsNum") || 1);

  const [buyProduct, setBuyProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const cartIds = useCartStore((state) => state.cartIds);
  const cartItemsMap = useCartStore((state) => state.cartItemsMap);
  const fetchCartList = useCartStore((state) => state.fetchCartList);
  const removeGoods = useCartStore((state) => state.removeGoods);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [type, goodsId]);

  useEffect(() => {
    const init = async () => {
      if (!type) {
        setError("结算类型缺失");
        return;
      }

      try {
        setLoading(true);
        setError("");

        if (type === "buy") {
          if (!goodsId) {
            setError("商品参数缺失");
            return;
          }

          const res = await getProductDetail({ goodsId });
          setBuyProduct(res);
        }

        if (type === "cart") {
          await fetchCartList();
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "加载结算页失败");
      } finally {
        setLoading(false);
      }
    };

    init();
  }, [type, goodsId, fetchCartList]);

  const checkedCartItems = useMemo(() => {
    return cartIds
      .map((id) => cartItemsMap[id])
      .filter((item) => item && item.checked);
  }, [cartIds, cartItemsMap]);

  const checkoutList = useMemo<CheckoutItem[]>(() => {
    if (type === "buy") {
      if (!buyProduct) return [];

      return [
        {
          id: buyProduct.id,
          goodsId: buyProduct.goodsId ?? buyProduct.id,
          title: buyProduct.title,
          desc: buyProduct.desc,
          cover: buyProduct.cover?.[0] || "",
          price: buyProduct.price,
          goodsNum: goodsNum || 1,
        },
      ];
    }

    if (type === "cart") {
      return checkedCartItems.map((item) => ({
        id: item.id,
        goodsId: item.goodsId,
        title: item.title,
        desc: item.desc,
        cover: Array.isArray(item.cover) ? item.cover[0] : item.cover,
        price: item.price,
        goodsNum: item.goodsNum,
      }));
    }

    return [];
  }, [type, buyProduct, goodsNum, checkedCartItems]);

  const totalNum = useMemo(() => {
    return checkoutList.reduce(
      (sum, item) => sum + Number(item.goodsNum || 0),
      0,
    );
  }, [checkoutList]);

  const totalPrice = useMemo(() => {
    return checkoutList.reduce((sum, item) => {
      return sum + Number(item.price || 0) * Number(item.goodsNum || 0);
    }, 0);
  }, [checkoutList]);

const checkedCartGoodsIds = useMemo(() => {
  return checkedCartItems.map((item) => item.goodsId);
}, [checkedCartItems]);

  const handleSubmitOrder = async () => {
    if (submitting) return;

    if (!type) {
      message.error("结算类型无效");
      return;
    }

    if (!checkoutList.length) {
      message.warning("暂无可结算商品");
      return;
    }

    try {
      setSubmitting(true);
      const hide = message.loading("正在提交订单...", 0);

      const orderPayload = {
        type,
        addressId: mockAddress.id,
        items: checkoutList.map((item) => ({
          goodsId: item.goodsId,
          goodsNum: item.goodsNum,
          price: item.price,
        })),
        totalPrice,
      };

      const res = await createOrder(orderPayload);
      if (type === "cart" && checkedCartGoodsIds.length) {
        await removeGoods(checkedCartGoodsIds);
      }

      hide();
      message.success("下单成功");

      navigate(`/checkout/result?orderId=${res.orderId}`, {
        replace: true,
      });
    } catch (err) {
      message.error(err instanceof Error ? err.message : "提交订单失败");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="checkout-page">
      <CommonTitle from="cart" title="确认订单" />

      {loading ? (
        <div className="checkout-page__status">订单加载中...</div>
      ) : error ? (
        <div className="checkout-page__status checkout-page__status--error">
          {error}
        </div>
      ) : !checkoutList.length ? (
        <div className="checkout-page__status">暂无可结算商品</div>
      ) : (
        <>
          <div className="checkout-page__section checkout-page__address">
            <div className="checkout-page__section-title">收货地址</div>

            <div className="checkout-page__address-top">
              <div className="checkout-page__address-user">
                <span>{mockAddress.name}</span>
                <span>{mockAddress.phone}</span>
              </div>

              {mockAddress.tag ? (
                <span className="checkout-page__address-tag">
                  {mockAddress.tag}
                </span>
              ) : null}
            </div>

            <div className="checkout-page__address-text">
              {mockAddress.region} {mockAddress.detail}
            </div>
          </div>

          <div className="checkout-page__section">
            <div className="checkout-page__section-title">商品信息</div>

            <div className="checkout-page__list">
              {checkoutList.map((item) => (
                <CheckoutItemCard
                  key={`${type}-${item.goodsId}`}
                  title={item.title}
                  desc={item.desc}
                  cover={item.cover}
                  price={item.price}
                  goodsNum={item.goodsNum}
                />
              ))}
            </div>
          </div>

          <div className="checkout-page__section checkout-page__summary">
            <div className="checkout-page__summary-row">
              <span>商品总数</span>
              <span>{totalNum}</span>
            </div>

            <div className="checkout-page__summary-row">
              <span>商品金额</span>
              <span>¥{totalPrice}</span>
            </div>

            <div className="checkout-page__summary-row">
              <span>运费</span>
              <span>¥0</span>
            </div>

            <div className="checkout-page__summary-row">
              <span>实付款</span>
              <span className="checkout-page__total-price">¥{totalPrice}</span>
            </div>
          </div>

          <div className="checkout-page__footer">
            <div className="checkout-page__footer-left">
              <div className="checkout-page__footer-top">共 {totalNum} 件</div>
              <div className="checkout-page__footer-price">
                实付款：<span>¥{totalPrice}</span>
              </div>
            </div>

            <button
              className="checkout-page__submit"
              onClick={handleSubmitOrder}
              disabled={submitting}
            >
              {submitting ? "提交中..." : "提交订单"}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CheckoutPage;
