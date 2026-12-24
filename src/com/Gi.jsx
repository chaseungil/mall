import products from "../products";
import List from "./List";
import Visual from "./Visual.jsx";

function Gi() {
  let result = products.filter((item) => {
    return item.category == "gi";
  });

  return (
    <>
      <Visual category={"gi"} />
      <h2>GI (도복)</h2>
      <div className="wrap">
        <List result={result} />
      </div>
    </>
  );
}

export default Gi;
