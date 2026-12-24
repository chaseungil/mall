import products from "../products";
import { useState } from "react";
import List from "./List.jsx";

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
        <List result={result} />
      </div>
    </>
  );
}

export default Best;
