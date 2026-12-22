import products from "../products";
import { useParams } from "react-router-dom";
import { Routes, Route, Link } from "react-router-dom";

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
          <p>컬러 : {result.color}</p>
          <p>중량 : {result.gsm}g</p>
          <p>
            <del>{result.price}원</del>
          </p>
          <p>
            <span> 회원가</span>
            {result.price * 0.9}원
          </p>
          <p>{result.description}</p>
        </div>
      </div>
    </>
  );
}
export default Detail;
