import { useProductDetailStore } from '@/store/useProductStore'
import React, { useEffect } from 'react'
import CommonComment from '@/components/CommonComment/CommonComment'
import '../styles/DetailComment.scss'
import { DoubleRightOutlined } from '@ant-design/icons'

type Props = {
  goodsId: number | null
}
const DetailComment = ({goodsId} : Props) => {
  const comments = useProductDetailStore((state) => state.fetchProductComments)
  useEffect(() => {
    comments(goodsId)
  }, [comments])
  const commentData = useProductDetailStore(
    (state) => state.comments,
  );
  console.log(commentData);
  
  return (
    <div>
      <div className="comment-more">
        <div className='title'>用户评价</div>
        <div className='more'>
          <div>更多</div>
          <DoubleRightOutlined />
        </div>
      </div>

      {commentData?.map((item) => (
        <CommonComment
          avatar={item.avatar}
          username={item.username}
          createTime={item.createTime}
          score={item.score}
          content={item.content}
        />
      ))}
    </div>
  );
}

export default DetailComment
