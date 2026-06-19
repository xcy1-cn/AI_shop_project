import { Button } from 'antd';
import React from 'react'
import './CommonCard.scss'

type Props = {
    goodNum: number | null;
    title: string | undefined;
    stock: number | undefined;
    cover: string | undefined;
    onDecrease: () => void;
    onIncrease: () => void
}

const CommonCard = ({goodNum, title, stock, cover, onIncrease, onDecrease}: Props) => {
    function handleMinus(): void {
      onDecrease();
    }

    function handleAdd(): void {
      onIncrease();
    }
  return (
    <div className="card">
      {!cover ? (
        <img src={`@/assets/img_1768217060232.jpg`} alt="" />
      ) : (
        <img src={cover} alt={cover} />
      )}
      <div className="card-info">
        <div className="card-title">{title}</div>
        <div className="card-count">
          <div className="card-stock">库存： {stock} 件</div>
          <div className="card-btn">
            <Button
              color="default"
              variant="outlined"
              value="medium"
              onClick={handleMinus}
            >
              -
            </Button>
            <span className="cart-item-count">{goodNum}</span>
            <Button
              color="default"
              variant="outlined"
              value="medium"
              onClick={handleAdd}
            >
              +
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CommonCard
