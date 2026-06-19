import {
  HomeOutlined,
  ShoppingCartOutlined,
  CustomerServiceOutlined,
} from "@ant-design/icons";
import React from "react";
import { Link } from "react-router-dom";
import "./CommonActionBar.scss";
import { useUserStore } from "@/store/useUserStore";

type Props = {
  cartTotal: number;
  openCartDrawer: () => void;
  openBuyDrawer: () => void;
};
const CommonActionBar = ({ cartTotal, openCartDrawer, openBuyDrawer}: Props) => {

  const token = useUserStore((state) => state.user?.token)
  return (
    <div className="action-bar">
      <Link className="action-bar-icon" to="/">
        <HomeOutlined />
        首页
      </Link>
      <Link className="action-bar-icon" to="/cart">
        <ShoppingCartOutlined />
        购物车
        {token && cartTotal > 0 ? <span className="badge">{cartTotal}</span> : null}
      </Link>
      <Link className="action-bar-icon" to="/service">
        <CustomerServiceOutlined />
        客服
      </Link>

      <div className="action-bar-btn">
        <button className="btn-cart warning" onClick={openCartDrawer}>加入购物车</button>
        <button className="btn-checkout danger" onClick={openBuyDrawer}>立即购买</button>
      </div>
    </div>
  );
};

export default CommonActionBar;
