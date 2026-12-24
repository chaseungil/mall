import products from "../products";
import { useState } from "react";
import List from "./List.jsx";
import { Routes, Route, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruck } from "@fortawesome/free-regular-svg-icons";

function Best() {
  const [menu, setMenu] = useState("주간");
  const menuList = ["실시간", "일간", "주간", "월간"];
  const bestList = {
    실시간: [1, 2, 11, 12],
    일간: [3, 4, 13, 14],
    주간: [5, 6, 15, 16],
    월간: [7, 8, 17, 18],
  };

  let result = products.filter((item) => {
    return bestList[menu].includes(item.id);
  });

  return (
    <>
      <h2>베스트 상품</h2>
      <ul className="bestMenu">
        {menuList.map((item, i) => {
          return (
            <li key={i}>
              <button
                className={menu == item ? "active" : ""}
                onClick={() => {
                  setMenu(item);
                }}
              >
                {item}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="wrap">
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
      </div>
    </>
  );
}

export default Best;
