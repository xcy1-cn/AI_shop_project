import React from 'react'
import './CommonComment.scss'
import { Rate } from 'antd';

type Props = {
  avatar: string | null;
  username: string | null;
  createTime: string | null;
  score: number | undefined;
  content: string | null;
};

const CommonComment = ({avatar, username, createTime, score, content}: Props) => {
  return (
    <div className="comment">
      <div className="comment-card">
        <div className="comment-avatar">
          <img src={`${avatar}`} alt={`${avatar}`} />
        </div>
        <div className="comment-info">
          <div className="comment-username">{username}</div>
          <div className="comment-create-time">{createTime}</div>
        </div>
        <div className="comment-score">
          <Rate size='small' value={score} />
        </div>
      </div>
      <div className="comment-content">{content}</div>
    </div>
  );
}

export default CommonComment
