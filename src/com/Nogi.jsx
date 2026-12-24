import products from "../products";
import List from "./List";
import Visual from "./Visual.jsx";

function Nogi() {
  let result = products.filter((item) => {
    return item.category == "nogi";
  });
  return (
    <>
      <Visual category={"nogi"} />
      <h2>NOGI (래쉬가드)</h2>
      <div className="wrap">
        <List result={result} />
      </div>
    </>
  );
}

export default Nogi;
