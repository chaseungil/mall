import products from "../products";
import { Routes, Route, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruck } from "@fortawesome/free-regular-svg-icons";

function List({ category }) {
  let result;
  if (category === "전체") {
    result = products;
  } else {
    result = products.filter((item) => {
      return item.category == category;
    });
  }

  return (
    <ul className="list">
      {result.map((item, i) => {
        return (
          <li key={i}>
            <Link to={`/detail/${item.id}`} className="imgBox">
              <img src={item.images} />
            </Link>
            <h3>{item.name}</h3>
            <p>
              <del>{item.price}원</del>
            </p>
            <p className="membership">회원가</p>
            <p>
              {item.price * 0.9}원
              <span>
                <FontAwesomeIcon icon={faTruck} />
                3000원
              </span>
            </p>

            <div className="num">{i + 1}</div>
          </li>
        );
      })}
    </ul>
  );
}

export default List;
