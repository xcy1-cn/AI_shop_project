import { LeftOutlined } from "@ant-design/icons";
import './CommonTitle.scss'
import { useNavigate } from 'react-router-dom';


type Props = {
  from: string | null;
  title: string | null;
  typeNum?: string | null;
}
const CommonTitle = ({from, title, typeNum}: Props) => {
  const navigate = useNavigate()
  const backTo = () => {
    if (from === 'home') {
      navigate('/')
    } else if (from === 'category') {
      navigate(`/category?typeNum=${typeNum}`);
    } else if (from === 'cart') {
      navigate("/cart");
    }
  }
  return (
    <div>
      <div className="detail-title">
        <LeftOutlined onClick={backTo} />
        {/* <LeftOutlined onClick={() => window.history.back()} /> */}
        <h2>{title}</h2>
      </div>
    </div>
  );
}

export default CommonTitle
