import React from 'react'
import "../styles/HomeSearch.scss";
import { Link } from 'react-router-dom';

import { Input } from "antd";
const HomeSearch = () => {
  
  return (
    <div className="home-search">
      <Link to="/search" className="home-search-input">
        <div className="home-search-placeholder">搜索商品</div>
      </Link>
    </div>
  );
}

export default HomeSearch
