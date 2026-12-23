import products from "../products";
import { useParams } from "react-router-dom";
import { Routes, Route, Link } from "react-router-dom";

import info from "../info.js";

function Detail({ category }) {
  const { id } = useParams();
  const result = products.find((item) => {
    return item.id == id;
  });
  return (
    <>
      <h2>세부 설명</h2>
      <div className="des">
        <Link className="des_img" to={`/${category}`}>
          <img src={result.images} />
        </Link>
        <div className="des_txt">
          <h3> {result.name}</h3>
          <p>
            컬러 : {result.color} 중량 : {result.gsm}g
          </p>
          <p>
            <del>{result.price}원</del>
            회원가 10%
            <span> {result.price * 0.9}원</span>
          </p>
          <div className="inf">
            <ul>
              <li>적립</li>
              <li>
                <p>{info.point}</p>
                <p>{info.membership}</p>
              </li>
            </ul>
            <ul>
              <li>혜택</li>
              <li>
                <p>{info.benefit}</p>
              </li>
            </ul>
            <ul>
              <li>배송</li>
              <li>
                <p>
                  {info.ship}ㆍ{info.ship2}
                </p>
                <p>{info.ship3}</p>
                <p>
                  배송비 {info.ship3}원({info.ship4}원 이상 무료)
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <h4>{result.description}</h4>
    </>
  );
}
export default Detail;
