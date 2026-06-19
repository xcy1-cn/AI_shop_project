import React, { useEffect } from 'react'
import DetailComment from './DetailComment'
import { useProductDetailStore } from '@/store/useProductStore';
import CommonSwiper from '@/components/CommonSwiper/CommonSwiper';
import '../styles/DetailDesc.scss'
import AiDesc from '@/components/AiDesc';

type Props = {
  goodsId: number | null;
};

const DetailDesc = ({ goodsId }: Props) => {
  const fetchProductDetail = useProductDetailStore(
    (state) => state.fetchProductDetail,
  );

  useEffect(() => {
    if (!goodsId) return;
    fetchProductDetail(goodsId);
  }, [fetchProductDetail, goodsId]);

  const product = useProductDetailStore((state) => state.product)
  console.log(product);
  
  
  return (
    <div className="detail-desc">
      <CommonSwiper data={product?.cover} />
      <div className="detail-desc-info">
        <div className="detail-desc-detail">{product?.title}</div>
        <div className="detail-desc-bar">
          <div className="stock">剩余库存：{product?.stock}</div>
          <div>
            <span className="origin">原价：¥ {product?.originPrice}</span>
            <span className="now">现价：¥ {product?.price}</span>
          </div>
        </div>
      </div>

    {/* AI */}
    <AiDesc />
      
      <DetailComment goodsId={goodsId} />
      <div className="detail-description">
        <h3>商品描述</h3>
        {product?.detailImages.map((item, index) => (
          <div key={index}>
            <img src={`${item}`} alt={`${item}`}/>
          </div>
        ))}
      </div>
    </div>
  );
};;

export default DetailDesc
