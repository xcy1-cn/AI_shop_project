import React from 'react'
import "@/components/CommonBtn/CommonBtnNav.scss"

type Props = {
  content: string | null;
  toWhere: () => void
};
const CommonBtnNav = ({content, toWhere}: Props) => {
  return (
    <div className="btn-actions">
      { (
        <button onClick={toWhere} >
            {content}
        </button>
      )}
    </div>
  );
}

export default CommonBtnNav
