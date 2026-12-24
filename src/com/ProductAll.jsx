import products from "../products";
import List from "./List.jsx";
import Visual from "./Visual.jsx";
import Best from "./Best.jsx";

function ProductAll() {
  const banner = [
    "/images/banner01.jpeg",
    "/images/banner02.jpeg",
    "/images/banner03.jpeg",
    "/images/banner04.jpeg",
  ];

  const total = banner.length;
  const random = Math.floor(Math.random() * total);

  let result = products;

  return (
    <>
      <Visual category={"main"} />
      <Best />
      <div className="banner">
        <img src={banner[random]} alt="배너이미지" />
      </div>

      <h2>전체상품</h2>
      <div className="wrap">
        <List result={result} />
      </div>
    </>
  );
}

export default ProductAll;
